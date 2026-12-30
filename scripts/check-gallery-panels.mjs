// Probe all mounted faces from both sides. The instanced mesh can have
// shared backing geometry. One photograph must never open seven other bays.
import assert from 'node:assert/strict'
import {DoubleSide,Group,InstancedMesh,Mesh,MeshStandardMaterial,Matrix4,Quaternion,Raycaster,Vector3} from 'three'
import {doc,overview,read} from './bearing-fixtures.mjs'
import {prepareCorner} from './corner-parts.mjs'
import {fitGallery} from '../src/gallery.js'
import {recessSouth} from '../src/balcony-seats.js'
import {separateGalleryLights} from '../src/gallery-panels.js'
const levels=[[11.249028,16.720,2.135],[10.762564,25.500,1.9475],[10.257993,34.210,1.8975],[9.712381,42.375,1.851]]
const nearly=(a,b)=>Math.abs(a-b)<.00001
let rays=0
for(const batch of [true,false]){
  const root=new Group(),directions=[]
  const sample=new Mesh(undefined,new MeshStandardMaterial({name:'timber',side:DoubleSide}))
  root.add(sample)
  for(const node of doc.nodes){
    for(const f of doc.meshes[node.mesh]?.primitives||[]){
      const i=[216,321,445,565].indexOf(f.extras.sid)
      if(i<0)continue
      const g=overview(f).clone(),m=new MeshStandardMaterial({name:'under',side:DoubleSide})
      const rot=read(node.extensions.EXT_mesh_gpu_instancing.attributes.ROTATION)
      const group=new InstancedMesh(g,m,rot.count)
      if(batch)root.add(group)
      for(let j=0;j<rot.count;j++){
        const q=new Quaternion().fromBufferAttribute(rot,j)
        const a=new Matrix4().makeRotationFromQuaternion(q)
        directions.push([i,a])
        if(batch)group.setMatrixAt(j,a)
        else{
          const solo=new Mesh(g,m)
          solo.quaternion.copy(q)
          root.add(solo)
        }
      }
    }
  }
  assert.equal(directions.length,32)
  root.updateMatrixWorld(true)
  for(let i=0;i<2;i++){
    recessSouth(root)
    separateGalleryLights(root)
  }
  root.remove(sample)
  const seen=new Set()
  for(const {geometry:g,material:m} of root.children){
    if(seen.has(g))continue
    seen.add(g)
    prepareCorner(g,m)
    fitGallery(g,m)
    for(const attr of Object.values(g.attributes))assert.ok(attr.array.every(Number.isFinite))
    assert.ok(g.index.array.every(j=>j<g.attributes.position.count))
  }
  assert.equal(seen.size,15)
  assert.equal(root.children.reduce((n,o)=>n+(o.count??1),0),36)
  for(const [i,a] of directions){
    const [r,base,p]=levels[i],{8:X,10:Z}=a.elements
    const westSlot=i===0&&nearly(X,-1)
    const northwestSlot=i===0&&nearly(X,-Math.SQRT1_2)&&nearly(Z,-Math.SQRT1_2)
    const se=i===2&&nearly(X,Math.SQRT1_2)&&nearly(Z,Math.SQRT1_2)
    const nw=i===2&&nearly(X,-Math.SQRT1_2)&&nearly(Z,-Math.SQRT1_2)
    const north=i===2&&nearly(Z,-1)
    const w=i===2&&nearly(X,-1)
    const south=i===3&&nearly(Z,1),face=south?-.088:.043,back=south?-.2:-.097
    for(const sign of [1,-1]){
      function ray(x,h,front=null,rear=null){
        const origin=new Vector3(x,base+h,r+.29*sign).applyMatrix4(a)
        const dir=new Vector3(0,0,-sign).transformDirection(a)
        const hits=new Raycaster(origin,dir,0,.56).intersectObjects(root.children)
        const label=[i,X,Z,x,h,sign,hits[0]?.distance].join(' ')
        rays++
        if(front===null)assert.equal(hits.length,0,label)
        else{
          assert.ok(hits.length>=2,label)
          assert.ok(nearly(hits[0].distance,.29-(sign===1?front:-rear)),label)
        }
      }
      for(const s of [1,-1]){
        for(const h of [.016,.1,.18]){
          for(const x of [0,p,p-.171,p+.171,r*(Math.SQRT2-1)-.107])ray(x*s,h)
          if(se&&s>0){
            for(const x of [2.322,3.625])ray(x,h,.038,-.078)
            for(const x of [2.531,2.617,2.691,2.839,2.913,2.987,3.209,3.370])
              ray(x,h,h===.1?.036:-.009,-.054)
            for(const x of [2.412,2.778,3.117,3.51])h===.1?ray(x,h,.036,-.009):ray(x,h)
            continue
          }
          const slot=s<0?westSlot:northwestSlot
          ray((p+.55)*s,h,slot&&h>.112?-.063:face,back)
          ray(3.51*s,h,slot&&h>.112?-.063:face,back)
          if(i===0)ray(3.86*s,h,face,back)
        }
      }
      for(const h of [.03,.101,.171]){
        if(north){
          for(const x of [.34,-.34,-1.44,1.52])ray(x,h,h>.081?.038:face,back)
          for(const x of [.735,-.86,-1.54,1.30,1.59])ray(x,h,h>.081?-.063:face,back)
          continue
        }
        if(nw){
          for(const x of [-.353,-1.545])ray(x,h,.038,-.078)
          for(const x of [-.564,-1.253])h===.101?ray(x,h,.036,-.009):ray(x,h)
        }else ray(-.86,h,face,back)
        if(w)ray(.735,h)
        else ray(.735,h,face,back)
      }
      if(w)for(let j=0;j<4;j++){
        const x=1.072+.145*j
        ray(x,.026,.061-.004*j,-.086)
        ray(x,.058)
      }
    }
  }
}
console.log('32 gallery faces, instanced and individual,',rays,'exterior/interior probes OK')
