import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {BufferAttribute,BufferGeometry,InterleavedBuffer,InterleavedBufferAttribute,Vector3} from 'three'
import {fitIronwork} from '../src/ironwork.js'

const load=file=>gunzipSync(readFileSync(new URL('../'+file,import.meta.url)))
const glb=load('assets/overview.glb.gz'),size=glb.readUInt32LE(12)
const doc=JSON.parse(glb.toString('utf8',20,20+size))
const {chunks}=doc.scenes[0].extras.stream
const types={5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array}
function attribute(id,width){
  const a=doc.accessors[id],v=doc.bufferViews[a.bufferView],Type=types[a.componentType]
  const offset=glb.byteOffset+size+28+(v.byteOffset||0)+(a.byteOffset||0)
  const stride=v.byteStride?v.byteStride/Type.BYTES_PER_ELEMENT:width
  const data=new Type(glb.buffer,offset,stride*a.count).slice()
  if(stride!==width)return new InterleavedBufferAttribute(new InterleavedBuffer(data,stride),width,0,a.normalized)
  return new BufferAttribute(data,width,a.normalized)
}

const counts={}
function check(g,mat,label,chain){
  const level=label.split(' ')[0]
  const tally=counts[level]??={original:0,fitted:0,vertices:0}
  const snapshot=()=>[g.index,...Object.values(g.attributes)].map(a=>a.array.slice())
  const original=chain&&snapshot()
  g.computeBoundingBox()
  if(!chain)tally.original+=g.index.count/3
  const role=fitIronwork(g,mat)
  if(chain){
    assert.deepEqual(snapshot(),original,label+' chain changed')
    return
  }
  assert.equal(typeof role,'string',label)
  const {position:p}=g.attributes,idx=g.index.array
  tally.fitted+=idx.length/3
  tally.vertices+=p.count
  assert(idx.length>0&&idx.length%3===0&&idx.every(i=>i<p.count),label)
  for(const attr of Object.values(g.attributes)){
    assert.equal(attr.count,p.count)
    assert(attr.array.every(Number.isFinite),label)
  }
  let low=Infinity,high=-Infinity,shoulder=-Infinity
  const radii=Array(5).fill(0),heights=Array(5).fill(0)
  for(let k=0;k<idx.length;k+=3){
    const [a,b,c]=[0,1,2].map(i=>new Vector3().fromBufferAttribute(p,idx[k+i]))
    const y0=Math.min(a.y,b.y,c.y),y1=Math.max(a.y,b.y,c.y)
    low=Math.min(low,y0)
    high=Math.max(high,y1)
    if(mat===53||mat===68)assert(b.clone().sub(a).cross(c.clone().sub(a)).lengthSq()>1e-18,label+' degenerate triangle')
    if(mat!==53)continue
    if(y1<58.70){shoulder=Math.max(shoulder,y1);continue}
    const row=Math.floor((y0-58.802+.002)/.304),start=58.802+.304*row
    assert(row>=0&&row<5&&y0>=start-.002&&y1<=start+.212,label+' blocked wheel gap at '+y0+'–'+y1)
    radii[row]=Math.max(radii[row],...[a,b,c].map(v=>Math.hypot(v.x,v.z)))
    heights[row]=Math.max(heights[row],y1-start)
  }
  if(mat===52||mat===54)assert(low>=60.25,label+' stock shell remains')
  if(mat===52)assert(Math.abs(high-65.77)<.001,label+' lost tip')
  if(mat===53){
    // The bowl bottom touches the top annulus of the iron lotus.
    assert(Math.abs(low-56.711)<.0001&&Math.abs(shoulder-58.626)<.0001,label+' vessel limits')
    const seams=new Set(),rows=new Set()
    const uv=g.attributes.uv
    for(let j=0;j<p.count;j++){
      const h=p.getY(j)
      if(h>58.7)continue
      const edge=Math.abs(uv.getX(j)*2-Math.round(uv.getX(j)*2))
      const course=uv.getY(j)*4%1
      if(Math.abs(course-.964)<.0001)rows.add(Math.round(h*1e4))
      if(edge>.021)continue
      const a=Math.atan2(p.getX(j),p.getZ(j))
      const u=(a*180/Math.PI+6.13)/22.5
      assert(Math.abs(u-Math.round(u))<.0001,label+' seam off rib')
      seams.add(Math.round(u))
    }
    assert.equal(seams.size,16)
    assert.equal(rows.size,10)
    assert.equal([...rows].filter(h=>h<575490).length,5)
    for(let i=0;i<5;i++){
      assert(Math.abs(radii[i]-(1.08-.031*i))<.04,label+' wheel radius '+i)
      assert(Math.abs(heights[i]-.21)<.01,label+' wheel height '+i)
    }
  }
  if(mat===68){
    // Count actual flanks at the waist, not the meridian loop constant.
    const ribs=new Set(),sides=new Set()
    for(let j=0;j<p.count;j++){
      if(Math.abs(p.getY(j)-57.549)>.0001)continue
      const x=p.getX(j),z=p.getZ(j)
      if(Math.abs(Math.hypot(x,z)-1.25)>.0002)continue
      const a=Math.atan2(x,z),u=(a*180/Math.PI+6.13)/22.5
      const k=Math.round(u),err=(u-k)*Math.PI/8
      assert(Math.abs(Math.abs(err)-Math.atan(.013/1.25))<.00001)
      ribs.add(k)
      sides.add([k,Math.sign(err)].join())
    }
    assert.equal(ribs.size,16)
    assert.equal(sides.size,32)
  }
  const once=snapshot()
  fitIronwork(g,mat)
  assert.deepEqual(snapshot(),once,label+' changed on second fit')
}

for(const chunk of ['L6-spire','L6-chains']){
  const chain=chunk==='L6-chains',rows=new Map()
  for(const mesh of doc.meshes)for(const p of mesh.primitives){
    if(p.extras?.chunk!==chunk)continue
    rows.set(p.extras.sid,p.material)
    const g=new BufferGeometry().setIndex(attribute(p.indices,1))
    g.userData={...p.extras}
    for(const [name,key,w] of [['position','POSITION',3],['normal','NORMAL',3],['uv','TEXCOORD_0',2],['color','COLOR_0',4]])
      g.setAttribute(name,attribute(p.attributes[key],w))
    check(g,p.material,'overview '+p.extras.sid,chain)
  }
  assert.deepEqual([...rows.values()].sort(),chain?[52]:[52,53,54,68])
  const blob=load(chunks[chunk])
  let pos=0
  function read(Type,n){
    const data=new Type(blob.buffer,blob.byteOffset+pos,n)
    pos+=data.byteLength
    return data
  }
  const [magic,count]=read(Uint32Array,2)
  assert.equal(magic,0x31505859)
  assert.equal(count,rows.size)
  for(let i=0;i<count;i++){
    const [sid,n,len,flags]=read(Uint32Array,4),mat=rows.get(sid)
    assert(rows.delete(sid))
    const g=new BufferGeometry()
    for(const [name,w] of [['position',3],['normal',3],['uv',2],['color',4]]){
      const color=name==='color'
      g.setAttribute(name,new BufferAttribute(read(color?Uint8Array:Float32Array,n*w),w,color))
    }
    if(flags&1)g.setAttribute('tangent',new BufferAttribute(read(Float32Array,n*4),4))
    g.setIndex(new BufferAttribute(read(flags&2?Uint32Array:Uint16Array,len),1))
    pos=(pos+3)&~3
    check(g,mat,'detail '+sid,chain)
  }
  assert.equal(pos,blob.length)
}
for(const [level,tally] of Object.entries(counts)){
  console.log(level,'ironwork triangles',tally.original,'→',tally.fitted,'vertices',tally.vertices)
}
console.log('Verified the vessel, five separated wheels, retained tip and untouched chains at both resolutions')
