import {ShaderChunk} from 'three'
import {railCourses} from './rail-bearings.js'

// Resolve the local horizon at the panel, including under a low sun.
// This piece is narrower than the building's directional-shadow bias
// plus the PCF footprint. The building shadow can still occlude it.
const directional='getDirectionalLightInfo( directionalLight, directLight );'
const baffle=ShaderChunk.lights_fragment_begin.replace(directional,`
  ${directional}
  {
    float facing=dot(railNormal,directLight.direction);
    float up=dot(mat3(viewMatrix)[1],directLight.direction);
    float height=up*lipDepth;
    float dist=height-lipDrop*facing;
    float blur=.0032+.67*fwidth(lipDrop)*abs(facing);
    float cut=smoothstep(-blur,blur,dist)*smoothstep(.0,.065,facing)*smoothstep(.0,.075,up);
    directLight.color*=1.-cut*outerPanel;

    // Trace from the fascia towards the sun, as far as the top
    // of a projecting end or its face, whichever comes first.
    float pad=.004+.66*fwidth(vRail.x);
    if(fascia&&facing>.0&&up>.0){
      vec3 tangent=mat3(viewMatrix)*vec3(dir.y,0.,-dir.x);
      float run=min(head.z/facing,(-.12-vRail.z)/up);
      float halfSpan=.5*dot(tangent,directLight.direction)*run;
      float mid=abs(vRail.x+halfSpan);
      float edge=head.y+abs(halfSpan)-min(mid,abs(mid-vRail.w));
      float shadow=smoothstep(-pad,pad,edge)*smoothstep(.0,.09,facing)*smoothstep(.0,.06,up);
      directLight.color*=1.-shadow;
    }
  }
`)

const heads=railCourses.map(({edge,head,projection})=>
  `vec3(${(edge-.012).toFixed(3)},${(head*.5).toFixed(4)},${projection})`
)
const stations=railCourses.map(({deck,bay,r})=>
  `vec4(${(deck+.98).toFixed(3)},${bay},${(r*(Math.SQRT2-1)).toFixed(6)},${deck.toFixed(3)})`
)

// Distances are in the local frame of a single balcony face. Each tier
// gives the rail crown, post offset, corner and deck height in metres.
// Sample contact only on the receiving piece. The sun keeps its own shadows.
const inputs='varying vec4 vRail;\nvarying vec2 vRailEnds;\n'
export function railFinish(material){
  if(material.userData.surface!=='balustrade'||!material.map)return
  material.customProgramCacheKey=()=> 'balustrade-lip'
  material.onBeforeCompile=shader=>{
    shader.vertexShader=inputs+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      vec4 course = position.y<23. ? ${stations[0]}
        : position.y<32. ? ${stations[1]}
        : position.y<40. ? ${stations[2]}
        : ${stations[3]};
      vRail=vec4(position.x,course.x-position.y,position.y-course.w,course.y);
      vRailEnds=vec2(course.z,uv.y*2304.);
    `)
    shader.fragmentShader=inputs+shader.fragmentShader.replace('#include <map_fragment>',`
      float woodBand=vRailEnds.y;
      bool planks=woodBand<480.;
      bool bars=woodBand>=928.&&woodBand<1232.;
      // Only the four infill boards end at the uprights. The lip and
      // sill each run through all three posts on a single piece of wood.
      vec2 railChart=vMapUv;
      float bay=planks?sign(vRail.x)*(1.+step(vRail.w,abs(vRail.x))):0.;
      float cut=fract(.381966*bay+.153*(vLocalPoint.y-vRail.z));
      float railField=0.;
      if(planks||bars){
        railChart.x+=cut;
        // The planks and narrow frames on five show exposed honey
        // wood on both sides of the sun line. Sample the unpainted
        // face strip without borrowing the white losses in the red one.
        if(vLocalPoint.y>41.){
          railChart.y=(planks?1620.+.61*woodBand:1770.+.93*(woodBand-1080.))/2304.;
        }
        // Follow the timber on each bay, never the view. Nearby
        // courses retain the colour to quite different extents.
        railField=stain(vec2(.88*vRail.x+17.*cut+vSeason.x*.39,
                              6.7*vRail.z+.77*vSeason.y+vLocalPoint.y));
      }
      #define vMapUv railChart
      #include <map_fragment>
      // The handrail unwraps to rows 518…890. Both rows meet underneath.
      // Cross-fade their margins, preserving the scanned long grain at U.
      float railSeam=0.;
      if(woodBand>=480.&&woodBand<928.){
        float sideV=woodBand-704.;
        railSeam=smoothstep(163.,186.,abs(sideV));
        vec2 adjacent=vMapUv-vec2(0.,2.*sideV/2304.);
        diffuseColor.rgb=mix(diffuseColor.rgb,diffuse*texture2D(map,adjacent).rgb,.5*railSeam);
      }
      // Distinguish the sun-bleached rim from the darker projecting end grain.
      if(woodBand>=1584.){
        float endCut=smoothstep(1910.,1960.,woodBand);
        float grain=dot(diffuseColor.rgb,vec3(.28,.57,.15));
        vec3 seasoned=(grain+.04)*vec3(1.24,1.0,.79);
        float sill=1.-smoothstep(-.028,.007,vRail.z);
        vec3 base=mix(diffuseColor.rgb,seasoned,.59)*mix(1.07,.79,endCut);
        diffuseColor.rgb=mix(diffuseColor.rgb*vec3(.96,1.09,1.17),base,sill);
      }else{
        diffuseColor.rgb*=vec3(.96,1.09,1.17);
      }
    `).replace('#include <roughnessmap_fragment>',`
      #include <roughnessmap_fragment>
      // Locate the post and collar edges from the balcony grid. A common
      // wear field follows the return even where the end chart changes.
      vec2 grainPoint=vec2(vTowerPoint.x+.68*vTowerPoint.z,vRail.z);
      float fray=stain(grainPoint*vec2(86.,128.));
      float postX=min(abs(vRail.x),abs(abs(vRail.x)-vRail.w));
      float edgeBand=0.;
      float footY=vRail.z;
      if(woodBand<480.){
        edgeBand=min(abs(footY-.422),abs(footY-.002));
      }else if(woodBand<928.){
        edgeBand=abs(vRailEnds.x-abs(vRail.x)-.11);
      }else if(woodBand<1232.){
        float rim=min(abs(vRail.y-.436),abs(vRail.y-.558));
        edgeBand=min(rim,min(abs(footY-.002),abs(footY+.120)));
      }else if(woodBand<1584.){
        vec2 halfPost=footY<.54?vec2(.11809,.059885):vec2(.091,.054);
        postX=min(postX,abs(vRailEnds.x-.155-abs(vRail.x)));
        // The octagonal rail ends at radius * tan(pi/8). Measure both
        // distances so the entire return face cannot become a white strip.
        float postZ=abs(vLocalPoint.z-2.41421356*vRailEnds.x);
        edgeBand=length(vec2(postX,postZ)-halfPost);
      }else{
        edgeBand=min(abs(footY+.12),abs(footY+.378));
      }
      float railDetail=1.-smoothstep(.005,.022,fwidth(footY)+fwidth(vRail.x));
      float rubEdge=(1.-smoothstep(.001,.012,edgeBand+.006*fray))*railDetail;
      if(woodBand>=928. && woodBand<1232. && footY<.14){
        // The narrow ledge below the infill retains long unbroken
        // patches. Interrupt the pale strip where the paint reaches it.
        rubEdge*=smoothstep(-.15,.28,railField+.53*flank+.26*fray);
      }
      float rubValue=dot(diffuseColor.rgb,vec3(.30,.55,.15));
      vec3 exposedWood=rubValue*vec3(1.39,1.02,.78)+vec3(.058,.041,.027);
      diffuseColor.rgb=mix(diffuseColor.rgb,exposedWood,rubEdge*(.49+.32*fray));
      roughnessFactor=mix(roughnessFactor,.75+.15*fray,rubEdge*.68);

      // railphoto, fourth-floor west and the return at 01:00. Work on
      // the existing grain and filtered wear fields. No filmed shadows.
      bool highRail=vLocalPoint.y>41.;
      float middleRail=step(23.,vLocalPoint.y)-step(41.,vLocalPoint.y);
      float stripped=smoothstep(-.23,.42,flank+.48*agePatch+.35*scuff+.23*fray);
      float wear=0.;
      if(woodBand<480.){
        // The edges are rubbed, not all of the lower plank. The
        // chipped area also drives roughness and residual film above.
        float edgeLoss=1.-smoothstep(.003,.026,edgeBand+.016*flank);
        wear=edgeLoss*(.04+.35*stripped);
      }else if(woodBand<928.){
        // The broad silver crown rolls into the darker lacquer below.
        float polish=1.-smoothstep(.023,.048,vRail.y+.014*flank+.011*scuff);
        wear=polish*(.44+.30*middleRail+.17*stripped-.22*step(32.,vLocalPoint.y)*middleRail);
        diffuseColor.rgb*=.81+.24*polish;
        roughnessFactor=mix(roughnessFactor,.45+.088*stripped,.81*polish);
      }else if(woodBand<1232.){
        // The atlas also covers the much thinner projecting deck trim.
        // Its stretched, bright pink grain should read as worn red wood.
        if(footY<0.&&vLocalPoint.z>2.41421356*vRailEnds.x+.20){
          wear=.025+.18*stripped*smoothstep(-.11,.18,railField+.33*fray);
        }else{
          float shoulder=1.-smoothstep(.002,.025,edgeBand+.01*flank);
          wear=(.10+.54*stripped)*max(shoulder,.13*middleRail);
          // The short collar directly below the round grip loses more
          // colour than the long bar, particularly on its front cheek.
          if(vRail.y<.19)wear=max(wear,.30+.42*stripped);
          wear*=1.-.83*step(32.,vLocalPoint.y)*middleRail*(1.-smoothstep(.38,.55,vRail.y));
          if(footY<.14)wear*=.13+.87*smoothstep(-.21,.26,railField+.27*fray+.25*scuff);
        }
      }else if(woodBand<1584.){
        // Pale short balusters flank the darker, rain-streaked corner.
        float cornerPost=smoothstep(-.169,-.065,abs(vRail.x)-vRailEnds.x);
        float neck=smoothstep(.52,.66,footY);
        wear=(.07+.34*neck+.26*stripped)*(.46+.54*middleRail);
        wear*=1.-.72*smoothstep(.50,.60,footY)*step(32.,vLocalPoint.y)*middleRail;
        diffuseColor.rgb*=1.-.30*cornerPost*middleRail;
      }else if(footY<-.12&&woodBand<1940.){
        // A closing check runs along the lower arris of the fascia
        // (railphoto). Fade its width and relief before it turns subpixel.
        float line=footY+.318+.016*bloom+.010*agePatch+.004*fray;
        float opening=railDetail*middleRail*smoothstep(-.16,.24,bloom+.32*stock)*
          (1.-smoothstep(.001,.008,abs(line)));
        diffuseColor.rgb*=1.-.68*opening;
        roughnessFactor=mix(roughnessFactor,.96,opening);
      }else if(woodBand>=1940.&&footY<-.12){
        // The front cuts on the three joists are free of red paint.
        // The diagonal at the outer return remains the darker of the two.
        float joist=1.-smoothstep(.09,.14,postX);
        diffuseColor.rgb*=mix(vec3(1.),vec3(1.065,1.035,1.012),joist);
      }
      vec3 paleWood=rubValue*vec3(1.32,1.11,.96)+vec3(.035,.031,.026);
      diffuseColor.rgb=mix(diffuseColor.rgb,paleWood,wear);
      // Under the 156.88 mm lip, the 22.22 mm plank is flush on
      // the centre plane at its back. The outer edge is 56.22 mm out.
      float outerPanel=planks&&vLocalPoint.z>vRailEnds.x*2.41421356+.018?1.:0.;
      float lipDepth=.05622;
      float lipDrop=max(0.,.422-vRail.z);
      vec2 p=vLocalPoint.xz,q=vTowerPoint.xz;
      vec2 dir=vec2(dot(q,vec2(p.y,-p.x)),dot(p,q))/max(.001,dot(p,p));
      vec3 railNormal=mat3(viewMatrix)*vec3(dir.x,0.,dir.y);
      vec3 head=vLocalPoint.y<23. ? ${heads[0]}
        : vLocalPoint.y<32. ? ${heads[1]}
        : vLocalPoint.y<40. ? ${heads[2]}
        : ${heads[3]};
      bool fascia=woodBand>=1584.&&abs(vLocalPoint.z-head.x)<.0005&&vRail.z<-.12;
      // Behind a lip there is less sun bleaching and water striking
      // the face at a slant. Use a broad, worn transition across fibres.
      float weatherHeight=.031*railField+.017*agePatch+.011*flank+.006*fray;
      // ea1 and ne1 show worn, pale boards around the lower gallery.
      // On e5 a wider band of finish survives just below the lip.
      // A corner belongs to both runs. Weather the wood by its position
      // around the tower, keeping the face normal for real shadows only.
      float east=smoothstep(0.,1.,normalize(q).x);
      float upper=smoothstep(39.,43.,vLocalPoint.y);
      float low=1.-smoothstep(20.,23.,vLocalPoint.y);
      // Keep the wide sheltered strip on two and five independent of
      // pigment loss. The eastern boards on two already have exposed
      // fibres in the scan, and five uses bare wood across the octagon.
      // The pale lower run is visible behind the east and northeast
      // openings. The boards below the southeast diagonal still carry
      // red paint. Blend the two along the gallery, including its mitre.
      float eastReturn=east*(1.-smoothstep(.19,.83,normalize(q).y));
      float fade=.21*low*eastReturn+.085*east;
      float exposed=east*(.87*low+.13+.70*upper);
      float shelter=1.-smoothstep(.70,1.12,(lipDrop+weatherHeight)/(.060+exposed*(.120+upper*.138)));
      if(outerPanel>.5){
        float zone=(.06+.94*exposed)*shelter*(.72+.16*upper);
        float field=1.62*fade*(1.-shelter)*(.92+.24*stripped+.078*railField);
        vec3 sunDried=vec3(.139,.122,.092)+rubValue*vec3(1.07,.94,.80);
        diffuseColor.rgb=mix(diffuseColor.rgb,sunDried,min(.78,field*.415));
        diffuseColor.rgb*=mix(1.+field*.46,1.-mix(.49,.35,upper)*zone,shelter);
        roughnessFactor=mix(roughnessFactor,.626,zone*.73);
      }else if(bars&&footY>-.13){
        float dry=fade*1.86*(.81+.232*stripped+.061*railField);
        diffuseColor.rgb=mix(diffuseColor.rgb,paleWood,.31*dry);
        diffuseColor.rgb*=1.+.79*dry;
      }else if(woodBand>=1232.&&woodBand<1584.){
        float loss=(.59+.61*stripped)*fade;
        diffuseColor.rgb=mix(diffuseColor.rgb,paleWood,.36*loss);
        diffuseColor.rgb*=1.+.61*loss;
      }
    `).replace('#include <normal_fragment_maps>',`
      #include <normal_fragment_maps>
      normal=normalize(mix(normal,nonPerturbedNormal,.64*railSeam+.15*rubEdge));
    `).replace('#include <lights_fragment_begin>',`
      ${baffle}
    `).replace('#include <lights_fragment_end>',`
      #include <lights_fragment_end>
      float x=abs(vRail.x), below=vRail.y, above=vRail.z;
      float shortPost=min(x,abs(x-vRail.w));
      float corner=vRailEnds.x-x;
      float contact=1.;
      if(woodBand<480.) {
        // Screens sit behind the uprights and between the two face rails.
        float lateral=min(shortPost-.11809,corner-.2168);
        float vertical=min(below-.558,above-.002);
        contact*=mix(.51,1.,smoothstep(-.005,.048,lateral));
        contact*=mix(.39+.21*exposed,1.,smoothstep(-.003,.040,vertical));
      } else if(woodBand<928.) {
        float rest=1.-smoothstep(.071,.135,shortPost);
        contact*=1.-.42*rest*smoothstep(.057,.116,below);
        contact*=mix(.48,1.,smoothstep(.10,.161,corner));
      } else if(woodBand<1232.) {
        float root=1.-smoothstep(.088,.150,shortPost);
        contact*=1.-.33*root*(1.-smoothstep(.0,.048,abs(below-.436)));
        contact*=mix(.55,1.,smoothstep(.10,.15,corner));
        contact*=mix(.64,1.,smoothstep(.105,.17,below));
      } else if(woodBand<1584.) {
        float gap=max(min(below-.096,.436-below),min(below-.558,above-.002));
        contact*=1.-.50*smoothstep(.143,.206,corner)*(1.-smoothstep(-.003,.032,gap));
      } else if(woodBand>=1584. && above<0.) {
        float joint=1.-smoothstep(.0,.043,abs(above+.12));
        float block=1.-smoothstep(.088,.166,shortPost);
        contact*=1.-.37*joint;
        contact*=1.-.25*block*(1.-smoothstep(1855.,1970.,woodBand));
        contact*=mix(.61,1.,smoothstep(.0,.055,corner));
      }
      // A projecting lip shades the panel from the sky. Keep this
      // in the incident light so a low sun can still enter below it.
      if(woodBand<480.) {
        float sky=lipDrop*inversesqrt(lipDrop*lipDrop+lipDepth*lipDepth);
        contact*=mix(.36,1.,sky);
        contact*=1.-.105*outerPanel*shelter*(.06+.94*exposed);
      }
      reflectedLight.indirectDiffuse*=contact;
      reflectedLight.indirectSpecular*=contact;
    `)
  }
}
