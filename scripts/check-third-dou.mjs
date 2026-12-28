import assert from 'node:assert/strict'
import {gunzipSync} from 'node:zlib'
import {readFileSync} from 'node:fs'
import {BufferGeometry,BufferAttribute,InterleavedBuffer,InterleavedBufferAttribute,Vector3} from 'three'
import {fitUpperCorners} from '../src/upper-corners.js'
import {fitThirdDou} from '../src/third-dou.js'

const asset=file=>gunzipSync(readFileSync(new URL('../assets/'+file,import.meta.url)))
const bytes=asset('overview.glb.gz'),size=bytes.readUInt32LE(12)
const doc=JSON.parse(bytes.toString('utf8',20,20+size))
function read(id){
  const a=doc.accessors[id],v=doc.bufferViews[a.bufferView]
  const Type={5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5126:Float32Array}[a.componentType]
  const width={SCALAR:1,VEC2:2,VEC3:3,VEC4:4}[a.type],stride=v.byteStride/Type.BYTES_PER_ELEMENT||width
  const start=bytes.byteOffset+28+size+(v.byteOffset||0)+(a.byteOffset||0)
  const array=new Type(bytes.buffer,start,a.count*stride)
  return stride===width?new BufferAttribute(array,width,a.normalized):
    new InterleavedBufferAttribute(new InterleavedBuffer(array,stride),width,0,a.normalized)
}

// Match each rebuilt shoulder against the actual streamed primitive.
// Its individual cuts have their own grain directions and atlas islands.
function resident(f){
  const file=doc.scenes[0].extras.stream.chunks[f.extras.chunk]
  const chunk=asset(file.slice(7))
  assert.equal(chunk.readUInt32LE(8),f.extras.sid)
  const count=chunk.readUInt32LE(12)
  assert(chunk.readUInt32LE(20)&1)
  const field=(offset,width)=>new BufferAttribute(new Float32Array(
    chunk.buffer,chunk.byteOffset+24+offset*count,width*count),width)
  const part=new BufferGeometry()
  for(const [name,offset,width] of [['position',0,3],['normal',12,3],['uv',24,2],['tangent',36,4]]){
    part.setAttribute(name,field(offset,width))
  }
  const original=part.attributes.position
  fitThirdDou(part,31)
  assert.equal(part.attributes.position,original)
  return part.attributes
}
const point=(a,i)=>new Vector3().fromBufferAttribute(a,i)
let checked=0
for(const f of doc.meshes.flatMap(m=>m.primitives)){
  const sid=f.extras?.sid
  if(sid!==338&&sid!==340)continue
  const g=new BufferGeometry()
  g.userData=f.extras
  for(const [key,sem] of Object.entries({position:'POSITION',normal:'NORMAL',tangent:'TANGENT',uv:'TEXCOORD_0',color:'COLOR_0'}))
    g.setAttribute(key,read(f.attributes[sem]))
  g.setIndex(read(f.indices))
  const old=g.attributes.position.count,indices=g.index.count,blocks=sid===338?3:7
  g.computeBoundingBox()
  const bounds=g.boundingBox
  const installed=g.clone()
  fitUpperCorners(installed,doc.materials[f.material])
  const p1=installed.attributes.position
  const endIndex=installed.index
  fitUpperCorners(installed,doc.materials[f.material])
  assert.equal(installed.index,endIndex)
  const added=sid===340?4*(28+36):0
  assert.equal(endIndex.count-indices,3*(8*blocks+added))
  // Both faces of the hip, with the same two end seats as on the post.
  for(const hand of [-1,1]){
    const corner=10.6585*(Math.SQRT2-1)
    for(const [reach,sole] of [[.475,.440325],[.815,.776888]]){
      const t=reach-.105
      const [x,z]=sid===338?[hand*(1.899+t),10.6585+.095]:
        hand<0?[corner-t,10.6585+.095]:
          [corner+(t+.095)*Math.SQRT1_2,10.6585+(.095-t)*Math.SQRT1_2]
      const seat=new Vector3(x,30.034+sole,z)
      let found=false
      for(let j=0;j<p1.count;j++)if(point(p1,j).distanceTo(seat)<.00001)found=true
      assert(found,'missing block sole '+sid+' '+seat.toArray())
    }
  }
  const a=installed.attributes
  for(let i=indices;i<endIndex.count;i+=3){
    const [v0,v1,v2]=Array.from(endIndex.array.subarray(i,i+3),j=>point(p1,j))
    assert(v1.sub(v0).cross(v2.sub(v0)).lengthSq()>1e-15)
  }
  for(let i=old;i<p1.count;i++){
    const n=point(a.normal,i),t=point(a.tangent,i)
    assert(Math.abs(n.length()-1)<.001&&Math.abs(t.length()-1)<.001)
    assert(Math.abs(n.dot(t))<.001)
  }
  fitThirdDou(g,doc.materials[f.material])
  assert.equal(g.index.count,indices+24*blocks)
  for(const a of Object.values(g.attributes))assert.equal(a.count,old+16*blocks)
  const {position:p,normal:n,tangent:t,uv}=g.attributes
  const full=resident(f)
  for(let i=old;i<p.count;i++){
    const P=point(p,i),N=point(n,i).normalize(),T=point(t,i).normalize()
    assert(bounds.containsPoint(P))
    assert(Math.abs(T.dot(N))<.001)
    let match=false
    for(let j=0;j<full.position.count;j++){
      if(P.distanceTo(point(full.position,j))>.00001||N.dot(point(full.normal,j).normalize())<.9999)continue
      if(T.dot(point(full.tangent,j).normalize())<.9999||t.getW(i)!==full.tangent.getW(j))continue
      if(Math.abs(uv.getX(i)-full.uv.getX(j))<.001&&Math.abs(uv.getY(i)-full.uv.getY(j))<.001)match=true
    }
    assert(match,'position/normal/tangent/UV mismatch at '+sid+' '+i+' '+P.toArray())
  }
  for(let i=0;i<g.index.count;i+=3){
    const tri=g.index.array.subarray(i,i+3)
    if(tri.every(j=>j<old))continue
    const [a,b,c]=Array.from(tri,j=>point(p,j))
    const normal=b.sub(a).cross(c.sub(a)).normalize()
    for(const j of tri)assert(normal.dot(point(n,j).normalize())>.9999)
  }
  const once=g.index
  fitThirdDou(g,31)
  assert.equal(g.index,once)
  checked+=blocks
}
assert.equal(checked,10)
console.log('Verified third-eave column, intermediate, corner and oblique block profiles against both streamed parts')
