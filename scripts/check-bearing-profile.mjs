import assert from 'node:assert/strict'
import {Vector3} from 'three'
import {doc,overview,detail} from './bearing-fixtures.mjs'
import {fitGalleryBeds} from '../src/balcony-seats.js'
import {fitBaseDou} from '../src/third-dou.js'

function* stock(){
  for(const [j,mesh] of doc.meshes.entries())for(const f of mesh.primitives){
    if(!/(brackets|corners)$/.test(f.extras?.chunk)||![31,32].includes(f.material))continue
    const {chunk,sid}=f.extras
    const n=doc.nodes.find(n=>n.mesh===j)
    const copies=doc.accessors[Object.values(n.extensions.EXT_mesh_gpu_instancing.attributes)[0]].count
    yield {sid,chunk,g:overview(f),full:detail(f),copies,mat:f.material}
  }
}

const at=(a,i)=>new Vector3().fromBufferAttribute(a,i)
let total=0
const gallery=new Set()
for(const {sid,chunk,g,full,copies,mat} of stock()){
  const n=g.attributes.position.count,indices=g.index.count
  const before=g.attributes.position.clone()
  fitGalleryBeds(g,mat)
  const pos=g.attributes.position
  const exact=full.attributes.position
  const levels=new Set(Array.from({length:exact.count},(_,i)=>exact.getY(i)))
  const changed=new Set()
  for(let i=0;i<n;i++){
    if(before.getY(i)===pos.getY(i))continue
    assert(chunk.includes('balcony'))
    assert([...levels].some(y=>Math.abs(y-pos.getY(i))<.000006),'missing real bed '+sid)
    assert(pos.getY(i)<before.getY(i)&&pos.getY(i)>before.getY(i)-.054)
    changed.add(i)
  }
  if(changed.size){
    gallery.add(sid)
    for(let j=0;j<indices;j+=3){
      const t=g.index.array.subarray(j,j+3)
      if(!t.some(i=>changed.has(i)))continue
      const area=p=>{
        const [a,b,c]=Array.from(t,i=>at(p,i))
        return b.sub(a).cross(c.sub(a))
      }
      assert(area(before).dot(area(pos))>0,'inverted or flat '+sid+' '+j)
    }
  }
  assert.equal(indices,g.index.count)
  if(mat!==31)continue
  fitBaseDou(g,31)
  const expected=[338,340,460,584].includes(sid)?0:
    chunk.endsWith('corners')||sid===374||sid===385?1:sid===119?5:sid===326?2:3
  if(chunk.includes('balcony')){
    // A second lowering of an intact shoulder flattens its bevel. Check
    // the installed vertices and triangle indices against the real stream.
    assert.equal(changed.size,0,'modified full bed '+sid)
    assert.deepEqual(g.index.array,full.index.array,'modified full shoulder '+sid)
    for(const [key,a] of Object.entries(full.attributes)){
      assert.deepEqual(g.attributes[key].array,a.array,'modified '+key+' '+sid)
    }
    total+=expected*copies
    continue
  }
  assert.equal(g.index.count-indices,expected*24,'profile count '+sid)
  const count=g.attributes.position.count
  assert.equal(count,n+expected*16)
  const p=full.attributes
  const near=(x,y)=>Math.abs(x-y)<.00001
  const same=(x,i,y,j)=>near(x.getX(i),y.getX(j))&&near(x.getY(i),y.getY(j))&&near(x.getZ(i),y.getZ(j))
  const a=g.attributes
  for(let i=n;i<count;i++){
    let ok=false
    for(let j=0;j<p.position.count;j++){
      if(!same(a.position,i,p.position,j))continue
      if(at(a.normal,i).normalize().dot(at(p.normal,j).normalize())<.9999)continue
      if(at(a.tangent,i).normalize().dot(at(p.tangent,j).normalize())<.9999)continue
      if(a.tangent.getW(i)!==p.tangent.getW(j))continue
      if(Math.abs(a.uv.getX(i)-p.uv.getX(j))>.001||Math.abs(a.uv.getY(i)-p.uv.getY(j))>.001)continue
      ok=true;break
    }
    assert(ok,'mismatch at '+sid+' '+i+' '+at(a.position,i).toArray())
  }
  for(let k=0;k<g.index.count;k+=3){
    const tri=g.index.array.subarray(k,k+3)
    if(tri.every(i=>i<n))continue
    const [A,B,C]=Array.from(tri,i=>at(a.position,i))
    const normal=B.sub(A).cross(C.sub(A)).normalize()
    for(const i of tri)assert(normal.dot(at(a.normal,i).normalize())>.9999,'normal mismatch '+sid)
  }
  const after=g.index
  fitBaseDou(g,31)
  assert.equal(after,g.index)
  total+=expected*copies
}
assert.equal(total,288)
console.log('Matched '+total+' hip, column and intermediate base profiles to streamed meshes')

assert.deepEqual(gallery,new Set([222,224,327,376,387,451,453,571,573]))
console.log('Verified arm beds against the detail heights on four galleries')
