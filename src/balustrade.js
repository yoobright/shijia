// Distances are in the local frame of a single balcony face. Each tier
// gives the rail crown, post offset, corner and deck height in metres.
// Sample contact only on the receiving piece. The sun keeps its own shadows.
const inputs='varying vec4 vRail;\nvarying vec2 vRailEnds;\n'
export function railFinish(material){
  if(material.userData.surface!=='balustrade'||!material.map)return
  material.customProgramCacheKey=()=> 'balustrade-joints'
  material.onBeforeCompile=shader=>{
    shader.vertexShader=inputs+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      vec4 course = position.y<23. ? vec4(19.405,2.135,5.14453,18.375)
        : position.y<32. ? vec4(28.148,1.9475,4.98506,27.128)
        : position.y<40. ? vec4(36.879,1.8975,4.76139,35.869)
        : vec4(44.690,1.851,4.51079,43.690);
      vRail=vec4(position.x,course.x-position.y,position.y-course.w,course.y);
      vRailEnds=vec2(course.z,uv.y*2304.);
    `)
    shader.fragmentShader=inputs+shader.fragmentShader.replace('#include <map_fragment>',`
      #include <map_fragment>
      float woodBand=vRailEnds.y;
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
        edgeBand=abs(footY-.3+.005*(step(23.,vLocalPoint.y)+step(32.,vLocalPoint.y)+step(40.,vLocalPoint.y)));
      }else if(woodBand<928.){
        edgeBand=abs(vRailEnds.x-abs(vRail.x)-.11);
      }else if(woodBand<1232.){
        float cap=min(abs(vRail.y-.108),abs(vRail.y-.185));
        float seat=min(abs(vRail.y-.354),abs(vRail.y-.4465));
        edgeBand=min(min(cap,seat),min(abs(footY-.105),abs(footY+.005)));
      }else if(woodBand<1584.){
        // Match the fitted half widths in gallery.js, including the
        // short collar copies either side of the corner.
        vec2 halfPost=footY<.54?vec2(.095,.076):vec2(.067,.054);
        postX=min(postX,abs(vRailEnds.x-.178-abs(vRail.x)));
        // The octagonal rail ends at radius * tan(pi/8). Measure both
        // distances so the entire return face cannot become a white strip.
        float postZ=abs(vLocalPoint.z-2.41421356*vRailEnds.x);
        edgeBand=length(vec2(postX,postZ)-halfPost);
      }else{
        edgeBand=min(abs(footY+.12),abs(footY+.378));
      }
      float rubEdge=(1.-smoothstep(.001,.012,edgeBand+.006*fray))*
        (1.-smoothstep(.005,.022,fwidth(footY)+fwidth(vRail.x)));
      float rubValue=dot(diffuseColor.rgb,vec3(.30,.55,.15));
      vec3 exposedWood=rubValue*vec3(1.39,1.02,.78)+vec3(.058,.041,.027);
      diffuseColor.rgb=mix(diffuseColor.rgb,exposedWood,rubEdge*(.49+.32*fray));
      roughnessFactor=mix(roughnessFactor,.75+.15*fray,rubEdge*.68);
    `).replace('#include <normal_fragment_maps>',`
      #include <normal_fragment_maps>
      normal=normalize(mix(normal,nonPerturbedNormal,.64*railSeam+.15*rubEdge));
    `).replace('#include <lights_fragment_end>',`
      #include <lights_fragment_end>
      float x=abs(vRail.x), below=vRail.y, above=vRail.z;
      float shortPost=min(x,abs(x-vRail.w));
      float corner=vRailEnds.x-x;
      float contact=1.;
      if(woodBand<480.) {
        // Screens sit behind the uprights and between the two face rails.
        float lateral=min(shortPost-.095,corner-.110);
        float vertical=min(below-.557,above-.105);
        contact*=mix(.51,1.,smoothstep(-.005,.048,lateral));
        contact*=mix(.62,1.,smoothstep(-.003,.033,vertical));
      } else if(woodBand<928.) {
        float rest=1.-smoothstep(.071,.135,shortPost);
        contact*=1.-.42*rest*smoothstep(.057,.116,below);
        contact*=mix(.48,1.,smoothstep(.10,.161,corner));
      } else if(woodBand<1232.) {
        float root=1.-smoothstep(.088,.150,shortPost);
        contact*=1.-.33*root*(1.-smoothstep(.0,.048,abs(below-.445)));
        contact*=mix(.55,1.,smoothstep(.10,.15,corner));
        contact*=mix(.64,1.,smoothstep(.105,.17,below));
      } else if(woodBand<1584.) {
        float gap=max(min(below-.185,.354-below),min(below-.557,above-.105));
        contact*=1.-.50*smoothstep(.143,.206,corner)*(1.-smoothstep(-.003,.032,gap));
      } else if(woodBand>=1584. && above<0.) {
        float joint=1.-smoothstep(.0,.043,abs(above+.12));
        float block=1.-smoothstep(.088,.166,shortPost);
        contact*=1.-.37*joint;
        contact*=1.-.25*block*(1.-smoothstep(1855.,1970.,woodBand));
        contact*=mix(.61,1.,smoothstep(.0,.055,corner));
      }
      reflectedLight.indirectDiffuse*=contact;
      reflectedLight.indirectSpecular*=contact;
    `)
  }
}
