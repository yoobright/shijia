import {DoubleSide,Plane,ShaderChunk,Vector4} from 'three'

// Same PCF kernel and nearest-filtered depth map as Three's PCFShadowMap.
// Keep one comparison inside the loop instead of emitting 17 copies of
// the packed-depth decoder into every wood, stone and tile program.
const shadow=ShaderChunk.shadowmap_pars_fragment.replace(
  /#if defined\( SHADOWMAP_TYPE_PCF \)[\s\S]*?(?=#elif defined\( SHADOWMAP_TYPE_PCF_SOFT \))/,
  `#if defined( SHADOWMAP_TYPE_PCF )
    vec2 stride=(1./shadowMapSize)*shadowRadius;
    shadow=0.;
    for(int k=0;k<towerTaps;k++){
      shadow+=texture2DCompare(shadowMap,shadowCoord.xy+taps[k]*stride,shadowCoord.z);
    }
    shadow*=1./17.;
  `)
// Keep offsets in uniform storage. A variable index into a constant
// vector array can expand into a chain of selects on mobile compilers.
const taps={value:17}
const kernel={value:new Float32Array([
  -1,-1, 0,-1, 1,-1,
  -.5,-.5, 0,-.5, .5,-.5,
  -1,0, -.5,0, 0,0, .5,0, 1,0,
  -.5,.5, 0,.5, .5,.5,
  -1,1, 0,1, 1,1
])}
const directional='getDirectionalLightInfo( directionalLight, directLight );'

// The tower's base, roughness and normal maps use a single chart. Do
// not coalesce unrelated glTF channels or independently transformed maps.
function sameUV(a,b){
  return a.channel===b.channel&&a.matrixAutoUpdate===b.matrixAutoUpdate&&
    (a.matrixAutoUpdate?a.offset.equals(b.offset)&&a.repeat.equals(b.repeat)&&
      a.center.equals(b.center)&&a.rotation===b.rotation:a.matrix.equals(b.matrix))
}

// The shared program has a view-space plane, just like Three's clipping
// chunk. A zero normal disables the cut. Front/back raster culling still
// follows material.side on every draw, including after returning outside.
export function prepareSectionMaterial(m,plane){
  const key=m.customProgramCacheKey(),prior=m.onBeforeCompile
  const joint=m.metalness===0&&m.map&&m.normalMap&&m.roughnessMap&&
    sameUV(m.map,m.normalMap)&&sameUV(m.map,m.roughnessMap)
  m.customProgramCacheKey=()=>key+'-section'+(m.metalness===0?'-nonmetal':'')+(joint?'-uv':'')
  m.onBeforeCompile=function(s,r){
    prior.call(this,s,r)
    s.doubleSided=true
    s.uniforms.towerPlane=plane
    s.uniforms.towerTaps=taps
    s.uniforms.taps=kernel
    s.fragmentShader='uniform vec4 towerPlane;\nuniform int towerTaps;uniform vec2 taps[17];\n'+s.fragmentShader
      .replace('#include <clipping_planes_fragment>','if(dot(vViewPosition,towerPlane.xyz)>towerPlane.w) discard;')
      .replace('#include <shadowmap_pars_fragment>',shadow)
      .replace('#include <lights_fragment_begin>',ShaderChunk.lights_fragment_begin)
      // RE_Direct_Physical multiplies by saturate(dot(N,L)). Back-lit
      // wood receives the same bounce but needs no direct shadow sample.
      .replace(directional,directional+'\n directLight.visible=dot(geometryNormal,directLight.direction)>0.;')
    // Avoid handing the GLSL translator inactive transmission, iridescence
    // and environment chunks on every standard, directly lit material.
    if(m.isMeshStandardMaterial&&!m.isMeshPhysicalMaterial&&!m.envMap&&!s.envMap){
      // With no environment both IBL inputs are zero. Omit the split-sum
      // integration without touching direct GGX, hemispherical diffuse
      // or explicit additions to reflectedLight from custom finishes.
      // Wind bells inject a nonzero radiance without an environment map.
      if(!s.uniforms.bellDaylight)s.fragmentShader=s.fragmentShader.replace('#include <lights_physical_pars_fragment>',
        '#include <lights_physical_pars_fragment>\n#ifndef USE_ENVMAP\n#undef RE_IndirectSpecular\n#endif')
      s.fragmentShader=s.fragmentShader.replace(/#include <(?:iridescence_fragment|cube_uv_reflection_fragment|envmap_common_pars_fragment|envmap_physical_pars_fragment|transmission_pars_fragment|transmission_fragment|iridescence_pars_fragment)>/g,'')
    }
    // A single live interpolator, with all three texture fetches and
    // derivatives intact. Fired tiles already remap their own coordinates.
    if(joint&&!s.fragmentShader.includes('#define vNormalMapUv')){
      s.fragmentShader=s.fragmentShader.replace('#include <uv_pars_fragment>',
        '#include <uv_pars_fragment>\n#define vNormalMapUv vMapUv\n#define vRoughnessMapUv vMapUv\n')
    }
    if(m.metalness===0)s.fragmentShader=s.fragmentShader.replace('#include <metalnessmap_fragment>','float metalnessFactor=0.;')
  }
}

export function sectionPass(looks,crop){
  const plane={value:new Vector4(0,0,0,1)},view=new Plane(),planes=[crop]
  const sides=new Map()
  let active=false
  function register(m){
    if(sides.has(m))return
    sides.set(m,m.side)
    prepareSectionMaterial(m,plane)
  }
  for(const {mesh,original,plaster,sectionable} of looks){
    if(!sectionable)continue
    for(const material of [original,plaster]){
      if(Array.isArray(material))material.forEach(register)
      else register(material)
    }
    // Keep Three's native depth clipping for both standard and custom
    // pan shadows. The previous callback selects the instance prefix.
    const previous=mesh.onBeforeShadow
    mesh.onBeforeShadow=function(renderer,object,camera,light,geometry,depth,group){
      previous.call(this,renderer,object,camera,light,geometry,depth,group)
      depth.clippingPlanes=active?planes:null
      // Opaque depth packing has no colour contribution. Alpha-tested
      // ironwork keeps its exact silhouette and texture coordinates.
      if(depth.isMeshDepthMaterial&&!depth.alphaTest&&!depth.alphaHash)depth.map=null
    }
  }
  return function update(camera,cut){
    if(cut!==active){
      active=cut
      for(const [m,side] of sides)m.side=cut?DoubleSide:side
    }
    if(!cut){plane.value.set(0,0,0,1);return}
    camera.updateMatrixWorld()
    view.copy(crop).applyMatrix4(camera.matrixWorldInverse)
    const {x,y,z}=view.normal
    plane.value.set(x,y,z,view.constant)
  }
}
