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
      float foot=mix(.59,1.,smoothstep(.0,.075,toDado));
      vec3 access=mix(vec3(1.),foot*mix(vec3(.36,.32,.38),vec3(1.02,1.,.98),depth),exposed);
    `)
    sheltered(shader)
  }
}
const screens=new Set(['post_red61','red_red62','cedar_wood63','timber_wood64','edge_wood65','postlit_red66'])
function windowWood(m){
  const lattice=m.name==='edge_wood65'
  m.customProgramCacheKey=()=> 'window-wood'
  m.onBeforeCompile=shader=>{
    const vary='varying vec4 vReveal;\n'
    shader.vertexShader=vary+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      vec4 level=position.y<24.?vec4(19.37,20.493,20.70,11.16)
        :position.y<32.?vec4(28.17,29.275,29.48,10.73)
        :position.y<41.?vec4(36.91,37.991,38.20,10.25)
        :vec4(44.738,45.746,45.941,9.71);
      float recess=level.w-position.z;
      float ends=min(position.y-level.x,level.y-position.y);
      // Top surfaces collect light. Sides turn away from the opening.
      float sky=.65+.35*max(normal.z,0.)+.51*max(normal.y,0.);
      vReveal=vec4(sky,recess,ends,level.z-position.y);
    `)
    shader.uniforms.isLattice={value:lattice}
    shader.fragmentShader='uniform bool isLattice;\n'+vary+shader.fragmentShader.replace('#include <map_fragment>',`
      #include <map_fragment>
      float lintel=mix(.48,1.,smoothstep(-.01,.44,vReveal.w));
      float reveal=mix(1.,.48,smoothstep(.02,.29,vReveal.y));
      float entry=vReveal.x*reveal*lintel;
      if(isLattice){
        entry*=mix(.54,1.,smoothstep(-.01,.058,vReveal.z));
        diffuseColor.rgb*=vec3(1.12,1.048,.947);
      }else{
        entry*=mix(.75,1.,smoothstep(-.03,.095,-vReveal.z));
      }
      vec3 access=vec3(entry);
    `)
    sheltered(shader)
  }
}
export function facadeFinish(m){
  if(!m.map)return
  if(m.name==='wall'&&m.userData.surface==='render')plaster(m)
  else if(screens.has(m.name))windowWood(m)
}
