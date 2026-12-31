import {weatherField} from './weather.js'
import {ShaderChunk,Texture} from 'three'

// Linear reflectance, not a colour plate. Left and right occupy separate
// halves. Keep an empty sampler until the south doorway is in view.
export const southJambs={value:new Texture()}
southJambs.value.flipY=false
southJambs.value.anisotropy=4
export const jambURL='assets/details/south-jambs.webp?v=1'

function tablet(m){
  // The two small side boards are pale timber, not the same ochre as
  // the main tablet. Keep the original relief and all three inscriptions.
  if(m.name==='photo_s4l'||m.name==='photo_s4r'){
    m.color.multiplyScalar(.89)
    m.color.b*=.87
    m.roughness=.87
  }
  if(!m.normalMap)return
  // Retain one program across the photographic normal-map layout.
  m.customProgramCacheKey=()=> 'relief-photo'
  m.onBeforeCompile=s=>{
    s.uniforms.southTablet={value:m.name==='photo_s4'}
    s.fragmentShader='uniform bool southTablet;\n'+s.fragmentShader
      .replace('#include <map_fragment>',`
        #include <map_fragment>
        float inkWear=0.;
        if(southTablet){
          // 20–22 s and plates b4 / c4. UV origin is the top left.
          // The cool return survives on the scroll ends, but the bottom
          // lip is worn through to timber. Follow the photographed grain.
          vec3 board=diffuseColor.rgb;
          float value=dot(board,vec3(.30,.56,.14));
          float paper=smoothstep(.037,.145,value);
          float scroll=smoothstep(.418,.446,abs(vMapUv.x-.5));
          float lower=smoothstep(.875,.920,vMapUv.y);
          float blue=smoothstep(.0,.056,board.b-board.r+.012);
          float worn=blue*max(.34*scroll,.87*lower);
          vec3 primed=board*mix(vec3(.77,.81,.79),vec3(.96,1.01,.818),paper);
          diffuseColor.rgb=mix(primed,value*vec3(1.09,1.,.813),worn);
          inkWear=mix(-.059,.071,paper)+.046*worn;
        }
      `).replace('#include <roughnessmap_fragment>',`
        #include <roughnessmap_fragment>
        roughnessFactor+=inkWear;
      `)
  }
}

// Attenuate the ground bounce and sky together. The directional sun still
// casts the moving edge of the eave on the plaster.
const sample='getDirectionalLightInfo( directionalLight, directLight );'
const light=ShaderChunk.lights_fragment_begin.replace(sample,`
  ${sample}
  #if UNROLLED_LOOP_INDEX >= NUM_DIR_LIGHT_SHADOWS
    directLight.color *= access;
  #endif
`)
function sheltered(shader){
  shader.fragmentShader=shader.fragmentShader
    .replace('#include <lights_fragment_begin>',light)
    .replace('#include <lights_fragment_end>',`
      #include <lights_fragment_end>
      reflectedLight.indirectDiffuse*=access;
      reflectedLight.indirectSpecular*=access;
    `)
}
// The red wash has a shallower relief than the uncoated mud panels.
// Some vertices in the mud batch are the infill below the second and third hips.
// Keep the gain local so those returns match the red drum in raking light.
const renderedNormals=ShaderChunk.normal_fragment_maps.replace(
  'mapN.xy *= normalScale;', 'mapN.xy *= normalScale * ((drumRender || pocket) ? .42 : 1.);')
function plaster(m){
  const drum=m.name==='wall'
  m.customProgramCacheKey=()=> 'porch-plaster'
  m.onBeforeCompile=shader=>{
    weatherField(shader)
    shader.uniforms.drumRender={value:drum}
    shader.fragmentShader='uniform bool drumRender;\n'+shader.fragmentShader
    shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
      #include <map_fragment>
      vec3 p=vLocalPoint;
      vec2 q=vec2(vTowerPoint.x+.63*vTowerPoint.z,p.y);
      // The small returns under the second- and third-storey hips use the same
      // earthen render, on their own board. Local coordinates keep the
      // grain scale constant even when viewed along the octagon.
      bool upperReturn=!drumRender&&p.y>31.53&&p.y<31.86&&p.z>11.99;
      bool pocket=upperReturn||(!drumRender&&p.y>22.46&&p.y<23.2&&p.z>12.7);
      float exposed=drumRender?smoothstep(11.68,12.13,p.z):float(pocket);
      vec3 baseRender=drumRender?diffuse:vec3(.637204,.217295,.200271);
      vec2 seam=vec2(.92387953*p.x-.38268343*p.z,.38268343*p.x+.92387953*p.z-11.946363);
      if(pocket){
        // Align only the local weathering coordinates of the higher pocket.
        if(upperReturn)seam.y+=1.138;
        // Use the orientation of the octant, constant across the return.
        // A changing world position sheared the lime into diagonal streaks.
        vec2 azimuth=vec2(dot(p.xz,vTowerPoint.xz),dot(vec2(p.z,-p.x),vTowerPoint.xz))/dot(p.xz,p.xz);
        float offset=dot(azimuth,vec2(3.147,5.281));
        // Unwrap the front continuously onto both cheeks.
        float around=.171*atan(seam.x,seam.y-2.329);
        q=vec2(around+offset,p.y+.813*offset);
      }
      // The battered octagon ends at z=12.6963. The projecting south
      // doorway sits on a separate, lower brick foot from z=12.72 out.
      float reveal=1.-smoothstep(.001,.006,abs(abs(p.x)-1.745));
      // Only the south entrance projects. A local x test alone copied
      // its jamb shadows as two dotted seams across every other wall.
      reveal*=step(12.159,vTowerPoint.z);
      float portal=max(smoothstep(12.6963,12.72,p.z),reveal);
      float depth=1.-smoothstep(4.82,7.87,p.y);
      float toDado=p.y-mix(4.455,4.215,portal);
      float lime=mottling(q*vec2(1.01,1.73));
      float grain=stain(q*93.);
      float flake=mottling(q*vec2(23.,16.));
      // Narrow mineral runs descend through the older, broader wash.
      // A metre along the battered wall has the same scale on every
      // octant. Vary the field by azimuth without tying it to the eye.
      float bay=dot(vLocalPoint.xz,vTowerPoint.xz)/max(dot(p.xz,p.xz),1.);
      vec2 tracks=vec2(p.x+7.23*bay+.039*lime,p.y+2.3*bay);
      float rain,vein;
      stains(tracks*vec2(9.5,.93)+.044*flake,tracks*vec2(59.,3.1)+.11*flake,rain,vein);
      float powder=1.-smoothstep(-.025,.31,toDado+.14*lime+.045*flake);
      float chips=smoothstep(.35,.67,flake+.26*grain+.27*powder);
      float streak=smoothstep(.155,.48,rain+.13*flake-.37*lime);
      float salt=streak*smoothstep(.092,.37,vein+.17*grain+.16*flake);
      // The original UV axes rotate at the gate and on the return.
      // Preserve the fine plaster and suppress its grid-sized colour drift.
      vec3 old=sampledDiffuseColor.rgb;
      vec3 broad=textureLod(map,vMapUv,max(0.,log2(float(textureSize(map,0).x)/18.))).rgb;
      // The drum and portal share the same scan. Remove the broad grid
      // of the substrate without erasing runs of lime at the reveals.
      vec3 paint=vec3(.505,.510,.458)+(.21+.29*powder)*(old-broad);
      float rubbed=smoothstep(.04,.58,flake+.54*rain+.46*lime);
      paint*=1.+.145*lime+.061*flake+.079*grain-.124*rain;
      paint*=vec3(1.02,.946,.915);
      paint+=vec3(.012,.058,.061)*rubbed*(.31+.69*depth);
      paint+=vec3(.029,.046,.055)*(powder+.43*streak);
      paint+=vec3(.08,.19,.22)*chips*(.46+powder);
      paint+=vec3(.035,.142,.164)*salt;
      diffuseColor.rgb=mix(diffuseColor.rgb,baseRender*paint,exposed);
      // Pale vertical wear close to the north casing and the two front
      // corners of the south porch. Keep the lime visible in diffuse light.
      float northEdge=step(11.8,-vTowerPoint.z)*(1.-smoothstep(.015,.25,abs(abs(p.x)-1.91)));
      float southEdge=1.-smoothstep(.014,.24,length(vec2(abs(p.x)-2.575,p.z-15.09)));
      float innerWall=reveal*portal*(1.-smoothstep(15.05,15.09,p.z));
      float shoulder=(northEdge+.66*southEdge+.42*innerWall)*(1.-smoothstep(6.6,7.2,p.y));
      float worn=shoulder*smoothstep(.05,.46,rain+.52*flake+.23*grain+.19*powder);
      vec3 ground=vec3(.39,.289,.214)*(1.+.32*grain+.18*lime);
      diffuseColor.rgb=mix(diffuseColor.rgb,ground,max(.59*worn,.24*exposed*salt));
      // Wear wraps around the arris at the north passage. Measure the
      // setback of the sloped wall before continuing onto the reveal.
      if(drumRender&&northEdge>0.&&p.y<7.3){
        float edge=abs(p.x)-1.91;
        float inset=12.6963-.10870*(p.y-4.455)-p.z;
        float across=edge-max(0.,inset);
        float openSide=1.-step(0.,vTowerPoint.x);
        float fall=abs(p.y-mix(5.84,5.51,openSide));
        float exposure=1.-smoothstep(.37,1.31,fall+.22*lime+.17*flake);
        float revealDepth=smoothstep(-.126,.011,across);
        float reach=mix(.103,.148,openSide);
        // Old red wash still clings between the runs. Break the edge
        // across two scales, and keep stray grains above the main loss.
        float rimWidth=reach*(.49+.51*exposure)+.077*rain+.086*vein+.074*flake;
        float sweep=1.-smoothstep(rimWidth-.073,rimWidth+.016,across);
        float track=vein+.31*grain+.31*rain;
        float wind=mix(.131,.539,openSide)*exposure+.22*sweep;
        float grit=stain(vec2(147.*across+.79*flake,38.*p.y+.26*grain));
        float thin=wind+3.13*(.59*track+.32*flake+.52*grit+.21*grain);
        float skin=mix(.028,1.,revealDepth);
        float scuff=smoothstep(.11,.985,thin);
        float edgeFade=1.-smoothstep(.177,.249,edge);
        float broken=smoothstep(.45,.92,thin+.37*grit)*.48;
        float feather=mix(broken,1.,sweep);
        float loss=feather*skin*mix(.31*exposure*openSide,1.,scuff);
        loss*=edgeFade*(1.-smoothstep(6.70,7.16,p.y));
        vec3 limeBase=vec3(.511,.466,.466*.79)*(1.+.29*grain+.13*flake+.14*lime);
        diffuseColor.rgb=mix(diffuseColor.rgb,limeBase,loss);
      }
      float skirt=exposed*max(portal,smoothstep(12.55,12.68,p.z));
      float footing=toDado+.019*flake+.013*grain+.026*lime;
      float rim=skirt*(1.-smoothstep(.002,.031,footing));
      float peels=smoothstep(.02,.55,.66*grain+flake+.35*rain);
      float trickle=skirt*(1.-smoothstep(.0,.36,toDado+.14*lime))*streak;
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.24,.151,.107)*
        (1.+.52*grain+.26*lime),rim*(.28+.63*peels));
      diffuseColor.rgb*=1.-.22*trickle;
      float foot=mix(.59,1.,smoothstep(.0,.075,toDado));
      // Scattered light from the paving reaches the middle of the wall
      // before the sun does. Preserve the separate directional shadow.
      float returnLight=mix(depth,smoothstep(.02,.69,depth),.77);
      vec3 access=mix(vec3(1.),foot*mix(vec3(.35,.30,.36),vec3(1.02,1.,.98),returnLight),exposed);
      access*=1.-innerWall*(.25+.32*smoothstep(.0,1.7,15.09-p.z));
      if(pocket){
        // Material loss concentrates on the returns. No wood axis, knots
        // or end grain: use the same friable ground as the wall reveals.
        float lift=mottling(q*vec2(63.,54.)+.25*grain);
        float grit=stain(q*231.);
        float arris=smoothstep(.056,.088,abs(seam.x)+.021*grain);
        float gritBed=.39*grain+.30*grit+.14*flake+.45*lift;
        float rel=p.y-(upperReturn?30.319:21.272);
        float toe=1.-smoothstep(1.248,1.312,rel);
        float nose=smoothstep(2.453,2.49,seam.y);
        float cheek=1.-smoothstep(.044,.097,abs(seam.x));
        float roughToe=1.-smoothstep(1.306,1.506,rel+.113*flake+.091*grit+.064*lift);
        float west=upperReturn?.41:step(12.,vTowerPoint.z)*step(2.,-vTowerPoint.x);
        float lowerCheek=nose*(.22+.78*cheek)*roughToe*(.13+1.2*west);
        float peel=1.-smoothstep(1.244,1.281,rel+.039*lift);
        float edge=smoothstep(.161,.585,gritBed+.168*arris+.085*toe+.49*lowerCheek+.11*peel);
        diffuseColor.rgb=mix(baseRender*paint,ground*vec3(1.38,1.13,.931),edge*.84)*(1.+.22*grit+.14*lift);
        access=vec3(.37+.42*smoothstep(2.25,2.48,seam.y));
        if(upperReturn)access*=.55-.34*abs(rel-1.34);
      }
    `).replace('#include <roughnessmap_fragment>',`
      #include <roughnessmap_fragment>
      roughnessFactor=mix(roughnessFactor,.905+.038*grain+.042*powder+.049*salt,exposed);
    `).replace('#include <normal_fragment_maps>',renderedNormals)
    sheltered(shader)
  }
}
const screens=new Set(['post_red61','red_red62','cedar_wood63','timber_wood64','edge_wood65','postlit_red66'])
function windowWood(m){
  const leaf=['cedar_wood63','timber_wood64','edge_wood65'].includes(m.name)
  m.customProgramCacheKey=()=>leaf?'screen-joinery':'screen-surround'
  m.onBeforeCompile=shader=>{
    weatherField(shader)
    const vary='varying vec3 vRebate;\n'+(leaf?'varying vec4 vCuts;varying vec4 vStock;\n':'varying vec3 vJamb;\n')
    if(!leaf){
      shader.uniforms.jambInk=southJambs
      shader.uniforms.inscribedJamb={value:m.name==='postlit_red66'}
      shader.vertexShader='uniform bool inscribedJamb;\n'+shader.vertexShader
      shader.fragmentShader='uniform sampler2D jambInk;\n'+shader.fragmentShader
    }
    shader.vertexShader=vary+(leaf?'attribute vec4 joinery;attribute vec4 member;\n':'')+
      shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      vec3 level=position.y<24.?vec3(20.700,11.0621,.06256)
        :position.y<32.?vec3(29.482,10.6719,.03516)
        :position.y<41.?vec3(38.198,10.2315,.01592)
        :vec3(45.941,9.6521,.03784);
      float drop=level.x-position.y;
      float depth=level.y+drop*level.z-position.z;
      vRebate=vec3(.65+.35*max(normal.z,0.)+.45*max(normal.y,0.),depth,drop);
      ${leaf?'vCuts=joinery;vStock=member;':`
        // Follow the taper of the two 135 mm uprights. The face flag is
        // constant per quad. Never mirror characters or paint the cheeks.
        float start=.968+.0053*drop;
        float u=(abs(position.x)-start)/(.135+.0008*drop);
        vJamb=vec3(position.x<0.?1.-u:u,drop,
          inscribedJamb && position.y>35.8 && position.y<38.21 &&
          normal.z>.98?1.:0.);
      `}
    `)
    shader.fragmentShader=vary+shader.fragmentShader.replace('#include <map_fragment>',`
      #include <map_fragment>
      float lintel=mix(.42,1.,smoothstep(-.014,.46,vRebate.z));
      float reveal=mix(1.,.45,smoothstep(.025,.285,vRebate.y));
      vec3 access=vec3(vRebate.x*reveal*lintel);
    `+(leaf?woodDetail:`
      // Suppress chalky patches on the sheltered red boards. Keep a
      // lightly abraded surface and the dark rebate just below the header.
      float pigment=dot(diffuseColor.rgb,vec3(.29,.59,.12));
      vec3 redOxide=vec3(1.37,.88,.80);
      // The tall boards beside the leaves retain a dull red wash. Soften
      // the light streaks in the scan without filling its dark checks.
      float washBack=.45+.24*smoothstep(.12,.34,pigment);
      diffuseColor.rgb=mix(diffuseColor.rgb,redOxide*(.47*pigment+.056),washBack);
      access*=mix(.62,1.,smoothstep(.0,.082,vRebate.z));
    `))
    if(leaf)shader.fragmentShader=shader.fragmentShader.replace('#include <roughnessmap_fragment>',`
      #include <roughnessmap_fragment>
      roughnessFactor=clamp(roughnessFactor+.058*crease-.091*clean+.034*sideWood,.55,.985);
    `).replace('#include <normal_fragment_maps>',`
      #include <normal_fragment_maps>
      // Derivatives in view space give the fillet a light-facing edge,
      // even on a hinged door. Fade the grooves once smaller than a pixel.
      vec3 ax=-dFdx(vViewPosition),ay=-dFdy(vViewPosition);
      vec3 tx=cross(ay,normal),ty=cross(normal,ax);
      float detN=dot(ax,tx);
      vec3 filletSlope=(dFdx(bevel)*tx+dFdy(bevel)*ty)*sign(detN)/max(abs(detN),1e-10);
      // Limit the tilt, not its three camera-dependent components.
      normal=normalize(normal-filletSlope*detail*(1.-sideWood)*
        min(1.,.39/max(1e-6,length(filletSlope))));
    `)
    sheltered(shader)
  }
}

// Distances to all four arrises, in metres on the actual cut piece. Used
// for small rebates and half-lap joints, never to mask a lattice opening.
const woodDetail=`
  vec2 rim=min(vCuts.xz,vCuts.yw);
  float tag=vStock.x,stepSize=max(vStock.y,.001);
  float depthWood=min(rim.x,rim.y);
  float scaleWood=max(fwidth(vCuts.x),fwidth(vCuts.z));
  // On a return one cutting distance is zero all the way back, making the
  // old edge mask bleach the entire cheek. The area ratio of the cutting
  // plane to the real surface identifies the return on open doors too.
  vec2 duWood=dFdx(vCuts.xz),dvWood=dFdy(vCuts.xz);
  float areaWood=length(cross(dFdx(vLocalPoint),dFdy(vLocalPoint)));
  float sideWood=1.-smoothstep(.09,.86,abs(duWood.x*dvWood.y-duWood.y*dvWood.x)/max(1e-12,areaWood));
  float detail=1.-smoothstep(.003,.013,scaleWood);
  float scratched,rub;
  stains(vMapUv*vec2(85.,360.),vMapUv*vec2(11.,68.),scratched,rub);
  float edgeWood=depthWood+.0009*scratched;
  float radiusWood=tag>5.5?.0019:tag<2.5?.0045:.0035;
  float clean=(1.-smoothstep(.0002,radiusWood,edgeWood))*detail*(1.-.78*sideWood);
  // Differentiate only a continuous height. Apply pixel/side masks
  // afterwards, never differentiate fwidth or the projected face area.
  float bevel=0.;
  float crease=0.;
  float bleach=clean*(.43+.63*scratched+.51*rub);
  float exposed=1.;
  float timberShade=1.;
  // The slight return below the lintel gets reflected light. Keep the
  // backing above the leaf in shadow, and the worn field below distinct.
  float atHead=1.-smoothstep(.105,.285,vRebate.z);
  access*=1.+.44*atHead*smoothstep(.0,.018,vStock.w);
  if(tag<2.5){
    // The recessed fields meet one rolled arris. Its true normal
    // determines the light band. Occlude only the lattice notch and
    // the seam between leaves, leaving the flat land uninterrupted.
    float root=1.-smoothstep(.030,.040,vStock.w);
    float groove=1.-smoothstep(.001,.012,abs(vStock.y+.012));
    // On a shut leaf the meeting edge is relieved by 1.5 mm up to
    // the shoulder. At either 23 or 87 degrees the free edge swings
    // in past the back of the fixed frame. Its 77 mm cheek is exposed
    // wood, even though the distance to the cut is zero all along it.
    float freeEdge=smoothstep(.060,.135,vRebate.y);
    float seam=(1.-smoothstep(.0006,.0058,rim.x+.00065*scratched))*step(tag,1.5);
    exposed=(1.-.74*root*groove)*(1.-.68*seam*(1.-freeEdge));
    // Hand wear follows the two arrises, leaving the face between them
    // matte. The rear arris has no moulding.
    float cornerDist=min(.034-vStock.w,vStock.w+.038);
    float polish=freeEdge*seam*sideWood*(1.-smoothstep(.001,.010,cornerDist));
    clean+=polish*(.49+.25*rub);
    bleach+=polish*(.22+.17*scratched);
    timberShade=1.+.12*rub;
  }else if(tag<4.5){
    // The lip screens the sky over the top of the recessed panel.
    // Allow reflected light across the field below it. No painted line
    // on the wood or second bevel under the physical fillet.
    // Measure the rear panel from the rear of the stile. For example,
    // the back of a skirt is recessed 14 mm, not 63 mm.
    float setback=max(.0,min(.039-vStock.w,vStock.w+.038));
    float overhead=1.-smoothstep(.002,.86*setback+.004,vCuts.w);
    float jamb=1.-smoothstep(.001,.64*setback+.002,rim.x);
    float foot=1.-smoothstep(.001,.36*setback+.002,vCuts.z);
    exposed=(1.-.78*overhead)*(1.-.54*jamb)*(1.-.21*foot);
    // Keep more of the red wash at the waist than on the thin head
    // panel. The sheltered backs do not carry the same pale abrasion.
    float frontWood=smoothstep(-.010,.009,vStock.w);
    timberShade+=tag<3.5?mix(.065,.14+.14*atHead,frontWood):.0;
    bleach=0.;
    if(tag>3.5){
      float spanWood=vCuts.x+vCuts.y;
      // Recover the plank origin from the UV along the grain. The
      // board joint then stays registered on both faces of each leaf.
      float blank=sin(7.6*(2.26*vMapUv.x-vCuts.z-.29*vStock.w));
      float offsetWood=vCuts.x-spanWood*(.49+.028*sin(27.*spanWood)+.024*blank)+.0009*scratched;
      float joint=1.-smoothstep(.0003,.0021,abs(offsetWood));
      crease+=(.33+.19*rub)*joint*detail;
      bevel-=joint*.00082;
      // Keep the slight plank-to-plank colour change inside the real join.
      timberShade*=1.+.031*blank*(2.*smoothstep(-.002-scaleWood,.002+scaleWood,offsetWood)-1.);
    }
    diffuseColor.rgb*=vec3(1.13,1.02,.96);
  }else{
    bool rise=tag<6.5;
    float run=rise?vCuts.z-.002:vCuts.x-.002;
    float contact=abs(fract(run/stepSize+.5)-.5)*stepSize;
    float shoulder=vStock.z;
    // The first and last half cells terminate in the frame. Repeating
    // the half-lap there engraved an extra black notch in every muntin.
    float endDist=rise?rim.y:rim.x;
    float insideGrid=step(.5*stepSize,endDist-.002);
    float socket=insideGrid*(1.-smoothstep(shoulder-.001,shoulder+.009,contact+.001*scratched));
    float lap=insideGrid*(1.-smoothstep(.0003,.0027,abs(contact-shoulder+.0006*scratched)));
    // A housed joint is sheltered from rubbing at the crossing.
    bleach*=.48*(1.-.81*socket);
    bevel=-.0015*(1.-smoothstep(.0002,radiusWood,edgeWood))*(1.-.59*socket);
    // Only ease the two exposed arrises. Keep the lap shoulder square.
    float across=rise?rim.x:rim.y;
    float roll=1.-smoothstep(0.,.0031,across);
    bevel-=.00063*roll*(1.-socket);
    crease+=(rise?.16:.27)*lap*detail;
    bevel-=.0007*lap;
    exposed=mix(.64,1.,smoothstep(.002,.022,endDist))*(1.-(rise?.08:.24)*socket);
    timberShade=.96-.26*sideWood;
  }
  float oldLacquer=dot(diffuseColor.rgb,vec3(.30,.58,.12));
  vec3 fadedWash=vec3(1.22,.94,.82)*(.69*oldLacquer+.069);
  diffuseColor.rgb=mix(diffuseColor.rgb,fadedWash,.37+.16*rub);
  diffuseColor.rgb*=timberShade*(1.-crease)*(1.+.38*bleach);
  access*=exposed;
`

// se0, ea0, ne0 and we0 show neighbouring shafts ageing together. Sample
// aspect once around the full ring. Across a shaft the outward face loses
// coating before the courtyard face, independently of the moving shadow.
function porch(m){
  m.customProgramCacheKey=()=> 'porch-posts'
  m.onBeforeCompile=shader=>{
    weatherField(shader)
    shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
      #include <map_fragment>
      float h=vLocalPoint.y-3.635;
      vec2 aspect=normalize(vTowerPoint.xz);
      // Retained wash is strongest around the north gate (08:16:22).
      // A broad, continuous lobe reaches the adjacent corner posts.
      float north=max(-aspect.y,0.);
      float gate=max(0.,dot(aspect,vec2(.48,-.877268)));
      float coat=.572*north*north+.424*gate*gate;
      float front=smoothstep(14.97,15.30,vLocalPoint.z);
      // Circumferential UVs split at the back and at the taper. Project the
      // paint wear along the shaft in two horizontal directions instead.
      // This also avoids a stretched patch where one projection is tangent.
      vec2 postPlane=vTowerPoint.xz;
      float flakes=mottling(postPlane*12.+h*vec2(2.5,-2.1));
      float streak,fine;
      stains(postPlane*61.+h*vec2(.91,1.02),postPlane*194.+h*vec2(6.3,3.9),streak,fine);
      // Broad surviving sheets follow the fibres. Weather through the
      // outer face first. Thin streaks erode just the perimeter.
      float sheetWear=stain(postPlane*4.1+h*vec2(.76,-.38));
      float age=.383+.115*front+.014*aspect.x-.292*coat+.130*sheetWear+
        .099*flakes+.104*streak+.053*fine;
      float bare=smoothstep(.10,.645,age);
      float base=1.-smoothstep(.02,.39,h+.13*flakes+.10*streak);
      vec3 paint=diffuseColor.rgb*vec3(.88,.94,1.);
      float lightness=dot(paint,vec3(.26,.59,.15));
      vec3 faded=(.82*lightness+.066)*vec3(1.093,1.,.947);
      diffuseColor.rgb=mix(paint,faded,bare)*(.98+.17*streak+.11*fine+.10*flakes);
      diffuseColor.rgb*=mix(vec3(1.),vec3(.64,.69,.73),base);
      float head=smoothstep(3.49,4.21,h);
      // The wide porch screens the upper sky along the whole shaft.
      // Integrate the opening in elevation from each point to the drip.
      float drop=max(0.,9.31-vLocalPoint.y);
      float reach=max(.1,17.785-vLocalPoint.z);
      float court=drop*inversesqrt(drop*drop+reach*reach);
      vec3 access=vec3((.34+.43*court)*(1.-.51*head)*(1.-.53*exp(-max(h,0.)*18.)));
    `)
    sheltered(shader)
  }
}
export function facadeFinish(m){
  if(!m.map)return
  if(m.userData.surface==='photo')tablet(m)
  else if((m.name==='wall'||m.name==='mud')&&m.userData.surface==='render')plaster(m)
  else if(m.userData.surface==='porch')porch(m)
  else if(screens.has(m.name))windowWood(m)
}
