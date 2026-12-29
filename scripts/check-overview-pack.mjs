// Keep a small deterministic transport fixture with out-of-order accessors.
// Large models include both re-used topology and storey-specific differences.
import assert from 'node:assert/strict'
import {gunzipSync} from 'node:zlib'
import {packOverview} from './pack-overview.mjs'
import {restoreOverview} from '../src/transport.js'

const n=4096, first=28, raw=Buffer.alloc(first+4*n)
raw.write('glTF')
raw.writeUInt32LE(2,4)
raw.writeUInt32LE(raw.length,8)
let seed=19
for(let i=0;i<n;i++){
  seed=(Math.imul(1664525,seed)+1013904223)>>>0
  raw[first+i]=seed>>>24
}
raw.copy(raw,first+n,first,first+n)
raw[first+n+71]^=151
raw.copy(raw,first+2*n,first+n,first+2*n)
for(let i=0;i<n;i++)raw[first+3*n+i]=(i%4===0?i/4:0)
const desc={
  bufferViews:Array.from({length:4},(_,i)=>({byteOffset:i*n,byteLength:n,target:34962})),
  accessors:[3,2,0,1,2].map(bufferView=>({bufferView,count:n/4,componentType:5126,type:'SCALAR'}))
}
const expected=Buffer.from(raw)
const data=gunzipSync(packOverview(raw,desc))
assert.deepEqual(raw,expected)
function restore(bytes){
  return restoreOverview(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length))
}
function assertRestored(encoded){
  assert.deepEqual(Buffer.from(restore(encoded),0,expected.length),expected)
}
assertRestored(expected)
assertRestored(data)
const entries=new Map()
for(let at=raw.length;at<data.length;at+=12){
  const start=data.readUInt32LE(at)
  assert.ok(!entries.has(start))
  entries.set(start,data.readUInt32LE(at+8))
}
assert.equal(entries.get(first+n),0x80000000+first)
assert.equal(entries.get(first+2*n),0x40000000+first+n)
assert.equal(data[first+n+71],151)
assert.ok(data.subarray(first+2*n,first+3*n).every(x=>!x))

// A repeated low-cardinality colour attribute must not be re-encoded
// just because the dictionary would beat a local delta predictor.
const colours=Buffer.from(raw)
for(let i=0;i<n;i+=4)colours.writeUInt32LE(Math.imul(raw[first+i]&63,0x01691253)>>>0,first+i)
colours.copy(colours,first+n,first,first+n)
const colourPack=gunzipSync(packOverview(colours,{
  bufferViews:desc.bufferViews,
  accessors:desc.accessors.map(a=>({...a,componentType:5121,type:'VEC4'}))
}))
const commands=new Map()
for(let i=colours.length;i<colourPack.length;i+=12)
  commands.set(colourPack.readUInt32LE(i),colourPack.readUInt32LE(i+8))
assert.equal(commands.get(first+n),0x40000000+first)
assert.deepEqual(Buffer.from(restore(colourPack),0,colours.length),colours)

// Old files and builds still use the six independent local modes.
for(let mode=0;mode<=5;mode++){
  const legacy=Buffer.concat([raw,Buffer.alloc(12)])
  const stride=4, group=mode&1?stride:1
  let cursor=first
  for(let lane=0;lane<group;lane++)for(let i=lane;i<n;i+=group){
    const sample=raw[first+i],prev=i<stride?0:raw[first+i-stride]
    legacy[cursor++]=mode&4?sample^prev:mode&2?sample-prev:sample
  }
  legacy.writeUInt32LE(first,raw.length)
  legacy.writeUInt32LE(n,raw.length+4)
  legacy.writeUInt32LE(mode*65536+stride,raw.length+8)
  assertRestored(legacy)
}
assert.throws(()=>restore(data.subarray(0,7)),/不完整/)
assert.throws(()=>restore(data.subarray(0,-1)),/不完整/)
for(const [dst,length,code] of [
  [27,n,1],[first,n+raw.length,1],[first,0,1],[first,n,0],
  [first,n,3],[first,n,6*65536+4],
  [first+n,n,0x80000000+27],[first+n,n,0x80000000+first+1],
  [first+n,n,0x80000000+first+2*n],
  [first+n,n,0x40000000+27],[first+n,n,0x40000000+first+1]
]){
  const bad=Buffer.concat([raw,Buffer.alloc(12)])
  bad.writeUInt32LE(dst,raw.length)
  bad.writeUInt32LE(length,raw.length+4)
  bad.writeUInt32LE(code,raw.length+8)
  assert.throws(()=>restore(bad),/无效/)
}
// Decoding must preserve a padded signed normal, UVs that repeat only
// one component and split corners whose position repeats as a triple.
function paletteFixture(stride,word,flags,indices){
  const dict=Buffer.from([0,0,0,128,37,253,255,255,129,72,13,217,255,254,241,0,
                          147,223,249,123,128,32,218,153,113,3,2,0,1,0,0,0])
  const n=indices.length*word,size=first+n,rows=indices.length*word/stride
  const data=Buffer.alloc(size+12)
  data.writeUInt32LE(size,8)
  data.writeUInt32LE(first,size)
  data.writeUInt32LE(n,size+4)
  data.writeUInt32LE(8*65536+stride,size+8)
  data.writeUInt16LE(2,first)
  data[first+2]=word
  data[first+3]=flags
  const delta=Buffer.from(dict)
  const unit=flags&~1
  if(unit){
    for(let i=unit;i<word*2;i+=unit){
      const diff=dict.readUIntLE(i,unit)-dict.readUIntLE(i-unit,unit)
      for(let j=0;j<unit;j++)delta[i+j]=diff>>>(8*j)
    }
  }
  let offset=first+4
  for(let j=0;j<word;j++)for(let i=j;i<2*word;i+=word)data[offset++]=delta[i]
  for(let lane=0;lane<stride/word;lane++){
    let prev=0
    for(let row=0;row<rows;row++){
      const id=indices[lane+stride/word*row]
      const value=id-prev
      data[offset+row]=value
      data[offset+row+rows]=value>>>8
      if(flags&1)prev=id
    }
    offset+=2*rows
  }
  assert.ok(offset<=size)
  const decoded=Buffer.from(restore(data),first,n)
  assert.deepEqual(decoded,Buffer.concat(indices.map(i=>dict.subarray(i*word,(i+1)*word))))
  return data
}
const ids=Array.from({length:48},(_,i)=>i%3?1:0)
for(const [stride,word,flags] of [[8,8,2],[8,4,4],[12,12,1],[12,4,5],[16,16,0],[16,16,3]]){
  const fixture=paletteFixture(stride,word,flags,ids)
  for(const [offset,value] of [[0,0],[1,255],[2,0],[2,3],[2,24],[3,6],[4+2*word,2]]){
    const bad=Buffer.from(fixture)
    bad[first+offset]=value
    assert.throws(()=>restore(bad),/无效/)
  }
}
console.log('Verified exact attribute dictionaries, byte filters, ordered copies and malformed references')
