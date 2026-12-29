// Exercise the real first and second assembly paths. Input IDs come from
// the packed overview, including all rotations of the two neighbouring faces.
import {doc,read,overview,detail} from './bearing-fixtures.mjs'
import {fitStreamPart} from '../src/stream.js'
import {assembleTower} from '../src/assemble.js'
import {Matrix4,Quaternion,Mesh,InstancedMesh,MeshStandardMaterial,Group} from 'three'
import stock from '../src/eave-stock.json' with {type:'json'}
import {decodeReturns} from '../src/return-codec.js'

const [,second,fifth]=decodeReturns(stock)
export const cuts={...second,...fifth}
const extra=new Set([212,249,587,614,652,654,656,657,660])
export function testAssembly(high){
  const root=new Group(),rows=new Map()
  for(const node of doc.nodes)for(const f of doc.meshes[node.mesh]?.primitives??[]){
    const {sid,chunk}=f.extras
    if(!(sid in cuts)&&!extra.has(sid))continue
    const g=overview(f).clone()
    rows.set(sid,f)
    Object.assign(g.userData,f.extras,{mat:f.material})
    const mat=new MeshStandardMaterial()
    mat.name=doc.materials[f.material].name
    const rotation=node.extensions?.EXT_mesh_gpu_instancing?.attributes.ROTATION
    const r=rotation==null?null:read(rotation)
    const m=r?new InstancedMesh(g,mat,r.count):new Mesh(g,mat)
    if(r){
      const q=new Quaternion(),t=new Matrix4()
      for(let i=0;i<r.count;i++)m.setMatrixAt(i,t.makeRotationFromQuaternion(q.fromBufferAttribute(r,i)))
    }else if(node.rotation)m.quaternion.fromArray(node.rotation)
    m.name=node.name
    root.add(m)
  }
  const list=Array.from(assembleTower(root))
  if(high)for(const m of list){
    const base=m.geometry,{sid,chunk,roofFrame}=base.userData
    if(!chunk||roofFrame)continue
    const g=detail(rows.get(sid))
    fitStreamPart(g,base,sid)
    Object.assign(g.userData,{sid,chunk,mat:base.userData.mat})
    m.geometry=g
  }
  return list
}
export function matrices(m){
  m.updateWorldMatrix(true,false)
  const t=new Matrix4()
  return Array.from({length:m.isInstancedMesh?m.count:1},(_,i)=>{
    if(m.isInstancedMesh){
      m.getMatrixAt(i,t)
      t.premultiply(m.matrixWorld)
    }else t.copy(m.matrixWorld)
    return t.toArray()
  })
}
