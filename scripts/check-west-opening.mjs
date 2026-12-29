// The only confirmed grille belongs to the western first-storey infill.
// Exercise the instanced file and the one-panel fallback, in both directions.
import assert from 'node:assert/strict'
import {DoubleSide,Group,InstancedMesh,Mesh,MeshStandardMaterial,Matrix4,Quaternion,Raycaster,Vector3} from 'three'
import {doc,overview,read} from './bearing-fixtures.mjs'
import {fitInfill,courses} from '../src/infill-geometry.js'
import {openWest} from '../src/west-opening.js'

for(const instanced of [true,false]){
  const root=new Group()
  const wood=new MeshStandardMaterial({name:'timber',side:DoubleSide})
  const sample=new Mesh(undefined,wood)
  root.add(sample)
  let panels=0,original=0
  const orientations=[]
  for(const node of doc.nodes){
    for(const f of doc.meshes[node.mesh]?.primitives||[]){
      if(!(f.extras.sid>=191&&f.extras.sid<=193))continue
      const g=overview(f)
      const m=new MeshStandardMaterial({name:doc.materials[f.material].name,side:DoubleSide})
      const rot=read(node.extensions.EXT_mesh_gpu_instancing.attributes.ROTATION)
      const batch=new InstancedMesh(g,m,rot.count)
      if(instanced)root.add(batch)
      for(let j=0;j<rot.count;j++){
        original+=g.index.count/3
        const q=new Quaternion().fromBufferAttribute(rot,j)
        const mat=new Matrix4().makeRotationFromQuaternion(q)
        orientations.push(mat)
        if(instanced)batch.setMatrixAt(j,mat)
        else{
          const wall=new Mesh(g,m)
          wall.quaternion.copy(q)
          root.add(wall)
        }
      }
    }
  }
  root.updateMatrixWorld(true)
  openWest(root)
  root.remove(sample)
  root.updateMatrixWorld(true)
  let faces=0
  const cut=root.children.filter(c=>c.geometry.userData.westOpening)
  const frame=root.children.filter(c=>c.geometry.userData.westStiles)
  assert.equal(cut.length,1)
  assert.equal(frame.length,1)
  assert.equal(frame[0].material,wood)
  assert.equal(frame[0].geometry.userData.mat,26)
  assert.ok(doc.scenes[0].extras.stream.murals[cut[0].geometry.userData.sid])
  for(const o of root.children){
    const g=o.geometry
    fitInfill(g,o.material)
    const n=o.isInstancedMesh?o.count:1
    faces+=n*g.index.count/3
    if(o.material!==wood)panels+=n
    if(!g.userData.westOpening&&!g.userData.westStiles)assert.equal(g.index.count,36)
    for(const a of Object.values(g.attributes))assert.ok(a.array.every(Number.isFinite))
    assert.equal(g.index.count%3,0)
    assert.ok(g.index.array.every(i=>i<g.attributes.position.count))
  }
  assert.equal(panels,8)
  assert.equal(faces-original,116)
  const {r,base,h,front}=courses[1]
  for(const orient of orientations){
    const west=orient.elements[8]<-.999
    function shoot(x,y,inward=true){
      const origin=new Vector3(x,base+y,r+(inward?.3:-.4)).applyMatrix4(orient)
      const dir=new Vector3(0,0,inward?-1:1).transformDirection(orient)
      const hits=new Raycaster(origin,dir,0,.85).intersectObjects(root.children)
      return hits
    }
    for(const sense of [true,false]){
      for(let j=0;j<5;j++){
        const x=.6825+(j+.5)*.1542
        const hits=shoot(x,h*.5,sense)
        if(west)assert.equal(hits.length,0,'Opening blocked')
        else{
          assert.ok(hits.length>=2)
          assert.ok(hits.every(k=>k.object.material!==wood))
        }
      }
      for(let j=0;j<6;j++){
        const hits=shoot(.6825+j*.1542,h*.5,sense)
        assert.ok(hits.length>=2)
        if(west){
          assert.ok(hits.every(k=>k.object===frame[0]))
          if(sense)assert.ok(Math.abs(hits[0].distance-(.3-front+.017))<.00002)
        }else assert.ok(hits.every(k=>k.object.material!==wood))
      }
      for(const x of [.62,1.53,-1.06])assert.ok(shoot(x,h*.5,sense).length>=2)
      for(const y of [.028,h-.028])assert.equal(shoot(1.07,y,sense)[0].object.material===wood,west)
    }
  }
  console.log(instanced?'instanced':'single',panels,'panels, four inner stiles, five clear western lights,',faces-original,'additional triangles')
}
