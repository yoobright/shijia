import {weatherField} from './weather.js'
import {ShaderChunk} from 'three'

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
function plaster(m){
  m.customProgramCacheKey=()=> 'porch-plaster'
  m.onBeforeCompile=shader=>{
    weatherField(shader)
    shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
      #include <map_fragment>
      vec3 p=vLocalPoint;
      vec2 q=vec2(vTowerPoint.x+.63*vTowerPoint.z,p.y);
      float exposed=smoothstep(11.68,12.13,p.z);
      float portal=smoothstep(12.74,13.10,p.z);
      float depth=1.-smoothstep(4.82,7.87,p.y);
      float toDado=p.y-mix(4.455,3.635,portal);
      float lime=mottling(q*vec2(1.01,1.73));
      float grain=stain(q*93.);
      float flake=mottling(q*vec2(23.,16.));
      float rain=stain(q*vec2(12.,.85)+.024*flake);
      float powder=1.-smoothstep(-.02,.46,toDado+.20*lime+.072*flake);
      float chips=smoothstep(.46,.77,flake+.19*grain+.32*powder);
      float streak=smoothstep(.29,.59,rain+.12*flake-.21*lime);
      // The original UV axes rotate at the gate and on the return.
      // Preserve the fine plaster and suppress its grid-sized colour drift.
      vec3 old=sampledDiffuseColor.rgb;
      vec3 broad=textureLod(map,vMapUv,max(0.,log2(float(textureSize(map,0).x)/18.))).rgb;
      vec3 paint=mix(old,vec3(.61,.552,.455)+old-broad,.87);
      paint*=vec3(1.,.94,1.02)*(1.+.135*lime+.055*flake+.04*grain);
      paint+=vec3(.029,.046,.055)*(powder+.43*streak);
      paint+=vec3(.08,.19,.22)*chips*(.25+powder);
      diffuseColor.rgb=mix(diffuseColor.rgb,diffuse*paint,exposed);
      // Keep the broken edge of the red render just above the external
      // coping. No continuation around the gate or into the inner chamber.
      float skirt=exposed*(1.-smoothstep(12.74,12.78,p.z));
      float footing=toDado+.019*flake+.013*grain+.026*lime;
      float rim=skirt*(1.-smoothstep(.002,.031,footing));
      float peels=smoothstep(.02,.55,.66*grain+flake+.35*rain);
      float trickle=skirt*(1.-smoothstep(.0,.36,toDado+.14*lime))*streak;
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.24,.151,.107)*
        (1.+.52*grain+.26*lime),rim*(.28+.63*peels));
      diffuseColor.rgb*=1.-.22*trickle;
      float foot=mix(.59,1.,smoothstep(.0,.075,toDado));
      vec3 access=mix(vec3(1.),foot*mix(vec3(.36,.32,.38),vec3(1.02,1.,.98),depth),exposed);
    `)
    sheltered(shader)
  }
}
const screens=new Set(['post_red61','red_red62','cedar_wood63','timber_wood64','edge_wood65','postlit_red66'])
function windowWood(m){
  const leaf=['cedar_wood63','timber_wood64','edge_wood65'].includes(m.name)
  m.customProgramCacheKey=()=>leaf?'screen-joinery':'screen-surround'
  m.onBeforeCompile=shader=>{
    weatherField(shader)
    const vary='varying vec3 vRebate;\n'+(leaf?'varying vec4 vCuts;varying vec4 vStock;\n':'')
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
      ${leaf?'vCuts=joinery;vStock=member;':''}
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
      diffuseColor.rgb=mix(diffuseColor.rgb,redOxide*(.47*pigment+.056),.45);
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
      normal=normalize(normal-filletSlope*min(1.,.39/max(1e-6,length(filletSlope))));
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
  float scratched=stain(vMapUv*vec2(85.,360.));
  float rub=stain(vMapUv*vec2(11.,68.));
  float edgeWood=depthWood+.0009*scratched;
  float radiusWood=tag>5.5?.0019:tag<2.5?.0045:.0035;
  float clean=(1.-smoothstep(.0002,radiusWood,edgeWood))*detail*(1.-.78*sideWood);
  float bevel=-.0017*clean;
  float crease=0.;
  float bleach=clean*(.43+.63*scratched+.51*rub);
  float exposed=1.;
  float timberShade=1.;
  // The slight return below the lintel gets reflected light. Keep the
  // backing above the leaf in shadow, and the worn field below distinct.
  float atHead=1.-smoothstep(.105,.285,vRebate.z);
  access*=1.+.44*atHead*smoothstep(.0,.018,vStock.w);
  if(tag<2.5){
    // Signed distance across the moulding. The horizontal and vertical
    // cuts meet on the same mitre, even when a leaf pivots. Reserve the
    // fine quirk for the foot of the roll, away from its rounded crest.
    float profile=abs(vStock.y);
    if(profile>.0005){
      float foot=abs(profile-(vStock.y<0.?.012:.003));
      float root=1.-smoothstep(.001,.005+min(.003,scaleWood),foot+.0005*scratched);
      float lip=(1.-smoothstep(.001,.009,abs(profile-(vStock.y<0.?.021:.012))))*(1.-sideWood);
      float quirk=root*(1.-sideWood)*smoothstep(.026,.034,vStock.w)*smoothstep(.0,.003,profile);
      crease=quirk*(vStock.y<0.?.63:.32);
      bevel-=.0014*quirk*detail;
      bleach+=.12*lip;
      exposed=mix(.65,1.,smoothstep(.012,.031,vStock.w));
    }
    // Bound the sky seen at the root by the actual recess depth.
    // Keep the contact at the meeting stile out of the worn front face.
    float cavity=(1.-smoothstep(.032,.040,vStock.w))*
      (1.-smoothstep(.001,.011,abs(profile-.012)))*step(vStock.y,-.00001);
    float seam=(1.-smoothstep(.001,.008,rim.x))*step(tag,1.5);
    exposed*=(1.-.68*cavity)*(1.-.81*seam);
    timberShade=1.+.12*rub;
  }else if(tag<4.5){
    // Narrow horizontal panels and the skirt sit back from the rails.
    float shallow=(1.-step(3.5,tag))*smoothstep(.001,.017,vStock.w);
    exposed=mix(.32,1.,smoothstep(.0,mix(.044,.017,shallow),vCuts.w))*
      mix(.57,1.,smoothstep(.0,.015,min(rim.x,vCuts.z)));
    // Short panel, narrow rebate. Leave the upper groove dark, but
    // let reflected light reach the field below it.
    float inner=(1.-smoothstep(.003,.012,abs(vCuts.w-.007)))*shallow;
    float shoulderShadow=1.-smoothstep(.001,.012,rim.x);
    exposed*=(1.-.32*inner)*(1.-.38*shoulderShadow*shallow);
    timberShade+=shallow*.37;
    // The rail catches a little earth at its junction with the panel.
    // Avoid baking a black border just above that exposed surface.
    exposed=mix(exposed,1.,.89*shallow*(1.-smoothstep(0.,.017,vCuts.z))*smoothstep(.002,.018,rim.x));
    bevel-=.0014*inner*detail;
    float bead=1.-smoothstep(.003,.012,edgeWood);
    bevel-=.002*bead;
    if(tag>3.5){
      float spanWood=vCuts.x+vCuts.y;
      float offsetWood=vCuts.x-spanWood*(.49+.036*sin(27.*spanWood))+.0013*scratched;
      float joint=(1.-smoothstep(.0005,.0038,abs(offsetWood)))*detail;
      crease+=.57*joint;
      bevel-=joint*.002;
      // Keep the slight plank-to-plank colour change inside the real join.
      timberShade*=mix(.95,1.08,smoothstep(-.003-scaleWood,.003+scaleWood,offsetWood));
    }
    diffuseColor.rgb*=vec3(1.13,1.02,.96);
  }else{
    bool rise=tag<6.5;
    float run=rise?vCuts.z-.002:vCuts.x-.002;
    float contact=abs(fract(run/stepSize+.5)-.5)*stepSize;
    float shoulder=vStock.z;
    float socket=1.-smoothstep(shoulder-.001,shoulder+.009,contact+.001*scratched);
    float lap=1.-smoothstep(.0003,.0027,abs(contact-shoulder+.0006*scratched));
    // A housed joint is sheltered from rubbing at the crossing.
    bleach*=1.-.81*socket;
    bevel*=1.-.59*socket;
    // Only ease the two exposed arrises. Keep the lap shoulder square.
    float across=rise?rim.x:rim.y;
    float roll=1.-smoothstep(0.,.0031,across);
    bevel-=.00063*roll*detail*(1.-sideWood)*(1.-socket);
    crease+=(rise?.16:.27)*lap*detail;
    bevel-=.0007*lap*detail;
    exposed=mix(.60,1.,smoothstep(.001,.029,rise?rim.y:rim.x))*(1.-(rise?.08:.24)*socket);
    timberShade=1.045-.32*sideWood;
  }
  float oldLacquer=dot(diffuseColor.rgb,vec3(.30,.58,.12));
  vec3 fadedWash=vec3(1.22,.94,.82)*(.69*oldLacquer+.069);
  diffuseColor.rgb=mix(diffuseColor.rgb,fadedWash,.37+.16*rub);
  diffuseColor.rgb*=timberShade*(1.-crease)*(1.+.38*bleach);
  access*=exposed;
`

// East porch photograph and the north doorway show different amounts of
// surviving paint. Use the outer column face, not the camera, for exposure.
function porch(m){
  m.customProgramCacheKey=()=> 'porch-posts'
  m.onBeforeCompile=shader=>{
    weatherField(shader)
    shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
      #include <map_fragment>
      float h=vLocalPoint.y-3.635;
      vec2 outward=normalize(vTowerPoint.xz);
      float east=smoothstep(.43,.97,outward.x);
      float front=smoothstep(14.97,15.30,vLocalPoint.z);
      // Circumferential UVs split at the back and at the taper. Project the
      // paint wear along the shaft in two horizontal directions instead.
      // This also avoids a stretched patch where one projection is tangent.
      vec2 postPlane=vTowerPoint.xz;
      float flakes=mottling(postPlane*12.+h*vec2(2.5,-2.1));
      float streak=stain(postPlane*61.+h*vec2(.91,1.02));
      float fine=stain(postPlane*194.+h*vec2(6.3,3.9));
      float age=.20*front+.57*east+.23*flakes+.17*streak+.07*fine;
      float bare=smoothstep(.25,.72,age);
      float base=1.-smoothstep(.02,.39,h+.13*flakes+.10*streak);
      vec3 paint=diffuseColor.rgb*vec3(.88,.94,1.);
      float lightness=dot(paint,vec3(.26,.59,.15));
      vec3 faded=(.84*lightness+.085)*vec3(1.24,1.,.85);
      diffuseColor.rgb=mix(paint,faded,bare)*(.98+.17*streak+.11*fine+.10*flakes);
      diffuseColor.rgb*=mix(vec3(1.),vec3(.64,.69,.73),base);
      float head=smoothstep(3.49,4.21,h);
      vec3 access=vec3((1.-.51*head)*(1.-.53*exp(-max(h,0.)*18.)));
    `)
    sheltered(shader)
  }
}
export function facadeFinish(m){
  if(!m.map)return
  if(m.name==='wall'&&m.userData.surface==='render')plaster(m)
  else if(m.userData.surface==='porch')porch(m)
  else if(screens.has(m.name))windowWood(m)
}
