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
assert.equal(entries.get(first+2*n),0x80000000+first+n)
assert.equal(data[first+n+71],151)
assert.ok(data.subarray(first+2*n,first+3*n).every(x=>!x))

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
  [first+n,n,0x80000000+first+2*n]
]){
  const bad=Buffer.concat([raw,Buffer.alloc(12)])
  bad.writeUInt32LE(dst,raw.length)
  bad.writeUInt32LE(length,raw.length+4)
  bad.writeUInt32LE(code,raw.length+8)
  assert.throws(()=>restore(bad),/无效/)
}
console.log('Verified lossless overview filters, ordered sibling deltas, copies and malformed references')
