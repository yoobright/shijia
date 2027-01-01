// Physical doorway coverage independent of browser lighting. Compare with
// the full GLB along the axis from both courts and just off the axis.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {BufferGeometry,BufferAttribute,DoubleSide,Mesh,Raycaster,Vector3} from 'three'
import {seatOutline} from '../src/seat-outline.js'
import {chamberLight} from '../src/chamber.js'

const glb=readFileSync(new URL('../assets/buddha.glb',import.meta.url))
const end=20+glb.readUInt32LE(12),doc=JSON.parse(glb.subarray(20,end))
function attribute(k){
  const a=doc.accessors[k],view=doc.bufferViews[a.bufferView]
  assert(!view.byteStride)
  const Format=a.componentType===5126?Float32Array:Uint16Array
  const width=a.type==='VEC3'?3:1
  return new BufferAttribute(new Format(glb.buffer,glb.byteOffset+end+8+
    (view.byteOffset||0)+(a.byteOffset||0),a.count*width),width)
}
const original=doc.meshes.flatMap(m=>m.primitives.map(f=>{
  const g=new BufferGeometry()
  g.setAttribute('position',attribute(f.attributes.POSITION))
  g.setIndex(attribute(f.indices))
  const mesh=new Mesh(g)
  mesh.material.side=DoubleSide
  mesh.position.fromArray(doc.nodes[0].translation)
  mesh.updateMatrixWorld()
  return mesh
}))
const proxy=seatOutline()
proxy.updateMatrixWorld()
assert.equal(proxy.visible,false)
assert(proxy.geometry.index.count<=2100)
const chamber=chamberLight()
chamber.register(proxy.material)
chamber.expose({position:new Vector3(0,7,30)},false,true)
assert(proxy.material.color.r<.01)
const ray=new Raycaster()
let rays=0
for(const sign of [-1,1])for(const deg of [-10,-5,0,5,10]){
  const s=sign*Math.sin(deg*Math.PI/180),c=sign*Math.cos(deg*Math.PI/180)
  for(let i=-3;i<=3;i++)for(const h of [.09,.23,.44,.73,1.05,1.44,1.77,2.08,2.5,2.82,3.18]){
    ray.set(new Vector3(s*30+i*.36,3.635+h,c*30),new Vector3(-s,0,-c))
    const a=ray.intersectObjects(original)[0],b=ray.intersectObject(proxy)[0]
    assert(a&&b&&Math.abs(a.distance-b.distance)<1.1,'lost axial cover '+[sign,deg,i,h])
    rays++
  }
  ray.set(new Vector3(s*30+4,4.5,c*30),new Vector3(-s,0,-c))
  assert(!ray.intersectObject(proxy).length)
}
console.log('Seat coverage',rays,'axial rays, 10 outside rays,',proxy.geometry.index.count/3,'triangles')
