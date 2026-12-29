// One axial structure spans all eight sides. Preserve the original
// geometry slot in L5-interior for validation of old component files.
import {Mesh,Matrix4} from 'three'
import layout from './roof-frame.json' with {type:'json'}
import {decodeReturns} from './return-codec.js'
import {registerContacts} from './return-seats.js'
import {member} from './eave-joints.js'

export function roofStock(){
  const arms={},iron={}
  for(const [k,row] of Object.entries(decodeReturns(layout)))
    (k.startsWith('rod')?iron:arms)[k]=row
  function build(name,stock,mat){
    const g=member(name,{level:5,stock,mat,frame:true})
    registerContacts(g,[g.userData.contacts])
    g.userData.mat=mat
    g.userData.roofFrame=true
    g.computeBoundingBox()
    g.computeBoundingSphere()
    return g
  }
  return {attic:build('attic',arms,28),mast:build('mast',iron,68)}
}
const done=new WeakSet()
export function installRoofFrame(root){
  if(done.has(root))return
  done.add(root)
  let row,metal
  const omit=[],matrix=new Matrix4()
  root.updateMatrixWorld(true)
  root.traverse(o=>{
    if(!o.isMesh)return
    const g=o.geometry
    if(o.material.name==='black')metal=o.material
    if(g.userData.sid!=null){
      if(g.userData.sid!==614)return
    }else{
      if(o.material.name!=='cedar'||g.index?.count!==336*3)return
      if(!g.boundingBox)g.computeBoundingBox()
      const {min,max}=g.boundingBox
      if(min.y<47.9||max.y<53.1||max.y>53.2)return
    }
    for(let i=0;i<(o.isInstancedMesh?o.count:1);i++){
      if(o.isInstancedMesh){o.getMatrixAt(i,matrix);matrix.premultiply(o.matrixWorld)}
      else matrix.copy(o.matrixWorld)
      if(matrix.elements[10]<.99999)continue
      if(o.isInstancedMesh){
        o.instanceMatrix.array.copyWithin(0,16*i,16*i+16)
        o.instanceMatrix.needsUpdate=true
        o.boundingBox=o.boundingSphere=null
        o.count=1
      }
      row=o
      return
    }
    omit.push(o)
  })
  if(!row)return
  for(const o of omit)o.removeFromParent()
  const {attic,mast}=roofStock()
  const {sid,chunk}=row.geometry.userData
  Object.assign(attic.userData,{sid,chunk})
  row.geometry=attic
  row.name='五层屋架与斗八藻井'
  if(metal){
    const foot=new Mesh(mast,metal)
    foot.name='刹柱下脚'
    foot.position.copy(row.position)
    foot.quaternion.copy(row.quaternion)
    foot.scale.copy(row.scale)
    row.parent.add(foot)
    foot.updateMatrixWorld(true)
  }
}
