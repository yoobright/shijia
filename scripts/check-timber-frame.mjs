// Regression against the library path, including the vertices left over
// from clipping. No rendered-image tolerance on normals, UVs or handedness.
import assert from 'node:assert/strict'
import {BufferAttribute,BufferGeometry,InterleavedBuffer,InterleavedBufferAttribute} from 'three'
import {finishTimber} from '../src/timber-frame.js'
import {remove,replaceStock} from '../src/paired-seats.js'

const equal=(a,b)=>assert.deepEqual(new Uint8Array(a.buffer,a.byteOffset,a.byteLength),
  new Uint8Array(b.buffer,b.byteOffset,b.byteLength))
const attr=(values,size)=>new BufferAttribute(new Float32Array(values),size)
function stock(Index){
  const g=new BufferGeometry()
  g.setAttribute('position',attr([.03,0,0, 2.46,0,.08, -1,1,.04, 3,1,-.2,
    3,0,1, 3,2,1, 1,0,0, -1,1,0, 2.46,0,.08, -.1,.2,0],3))
  // Reversed UV island, singular Jacobian, shared edges, zero-length
  // geometry, split vertex 8 and a vertex unused by any triangle.
  g.setAttribute('uv',attr([0,0, 1,.03, .01,1, 1,.9, 0,.03, 1,.9,
    0,0, 0,0, .04,.3, 1,1],2))
  g.setIndex(new BufferAttribute(new Index([0,1,2, 1,3,2, 3,1,4, 3,4,5, 0,6,7, 8,2,1, 8,1,1]),1))
  return g
}
for(const Index of [Uint16Array,Uint32Array])for(const tangents of [true,false]){
  const ref=stock(Index),cut=stock(Index)
  ref.computeVertexNormals()
  if(tangents)ref.computeTangents()
  finishTimber(cut,tangents)
  assert.deepEqual(Object.keys(cut.attributes),Object.keys(ref.attributes))
  for(const key of Object.keys(ref.attributes))equal(ref.attributes[key].array,cut.attributes[key].array)
  if(tangents){
    const signs=[...ref.attributes.tangent.array].filter((_,i)=>i%4===3)
    assert.deepEqual(new Set(signs),new Set([-1,1,0]))
  }
}
for(const Index of [Uint16Array,Uint32Array]){
  const g=new BufferGeometry()
  const src=new InterleavedBuffer(Float32Array.from({length:60},(_,i)=>i/4),4)
  g.setAttribute('position',new InterleavedBufferAttribute(src,3,1))
  const make=(T,n,count=15)=>new BufferAttribute(T.from({length:count*n},(_,i)=>i*7),n,true)
  g.setAttribute('color',make(Uint8Array,4))
  g.setAttribute('normal',make(Int16Array,3))
  g.setAttribute('tangent',make(Int16Array,4))
  g.setIndex(new BufferAttribute(Index.from({length:15},(_,i)=>i),1))
  const before={...g.attributes}
  const all=g.index
  assert.equal(remove(g,()=>false),false)
  assert.equal(g.index,all)
  assert.equal(remove(g,x=>x>2.5&&x<6||x>8.5&&x<12),true)
  assert.deepEqual([...g.index.array],[0,1,2,6,7,8,12,13,14])
  const patch=stock(Index)
  patch.computeVertexNormals()
  patch.computeTangents()
  patch.setAttribute('color',make(Uint8Array,4,10))
  assert.equal(replaceStock(g,patch,patch),9)
  assert.deepEqual([...g.index.array],[...Array(9).keys(),...[9,19].flatMap(start=>[...patch.index.array].map(j=>j+start))])
  for(const [key,a] of Object.entries(g.attributes)){
    const out=new BufferAttribute(new a.array.constructor(a.array.length),a.itemSize,a.normalized)
    const indices=[0,1,2,6,7,8,12,13,14]
    for(let i=0;i<29;i++){
      const item=i<9?before[key]:patch.attributes[key],j=i<9?indices[i]:(i-9)%10
      for(let k=0;k<a.itemSize;k++)out.setComponent(i,k,item.getComponent(j,k))
    }
    equal(a.array,out.array)
  }
  assert.equal(remove(g,()=>true),true)
  assert.equal(g.index.count,0)
}
console.log('Timber frames match Three.js bytes, including mirrored UVs, SNORM16 and interleaved stock')
