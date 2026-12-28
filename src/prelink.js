import {BufferAttribute,BufferGeometry,DoubleSide,Group,InstancedMesh,MeshStandardMaterial,Texture} from 'three'
import {prepareSectionMaterial} from './section.js'
import {palette} from './finishes.js'

// Submit links only. No draws, GPU buffers, texture uploads or camera changes.
// Keep the references until compile() on the real meshes has acquired them.
// Missing variants (e.g. geometry-dependent spire finishes) compile normally.
export function prelink(renderer,world,camera){
  if(typeof OVERVIEW_LAYOUTS==='undefined'||!renderer.extensions.has('KHR_parallel_shader_compile'))return
  const scene=new Group(),finish=palette(),texture=new Texture()
  const base=new BufferGeometry(),tangent=new BufferGeometry()
  for(const g of [base,tangent]){
    g.setAttribute('color',new BufferAttribute(new Uint8Array(0),4))
  }
  tangent.setAttribute('tangent',new BufferAttribute(new Float32Array(0),4))
  const keys=new Set()
  for(const [name,surface,flags,nominalRepeatMetres] of OVERVIEW_LAYOUTS){
    const m=new MeshStandardMaterial({name,vertexColors:true})
    m.userData={prelink:true,surface,nominalRepeatMetres,geometryMaterial:name}
    if(flags&1)m.map=texture
    if(flags&2)m.normalMap=texture
    if(flags&4)m.roughnessMap=m.metalnessMap=texture
    if(!(flags&8))m.metalness=1
    if(flags&32)m.side=DoubleSide
    finish(m)
    prepareSectionMaterial(m,{value:null})
    const key=m.customProgramCacheKey()+'-'+flags
    if(keys.has(key))continue
    keys.add(key)
    scene.add(new InstancedMesh(flags&16?tangent:base,m,1))
  }
  const compiled=renderer.compile(scene,camera,world)
  return ()=>{for(const m of compiled)m.dispose()}
}
