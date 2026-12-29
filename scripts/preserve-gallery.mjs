// Keep the two inclined ends in the third gallery in both streams.
// Their upper corners disappear in the decimated GLB. Reuse only
// these two complete pieces, including their original grain and normals.
import assert from 'node:assert/strict'
import {readFileSync,writeFileSync} from 'node:fs'
import {doc,detail} from './bearing-fixtures.mjs'
import {prepareCorner} from './corner-parts.mjs'
const f=doc.meshes.flatMap(m=>m.primitives).find(p=>p.extras.sid===376)
const g=detail(f)
prepareCorner(g,f.material)
const row=g.attributes,ids=new Map(),indices=[]
const {position:p}=row
for(let j=0;j<g.index.count;j+=3){
  const ix=Array.from(g.index.array.subarray(j,j+3))
  if(!ix.every(k=>p.getY(k)>26.355&&p.getY(k)<26.583&&p.getZ(k)>10.873&&p.getZ(k)<11.695))continue
  if(![-1,1].some(sign=>ix.every(k=>Math.abs(Math.abs(
        (sign*p.getX(k)-.853)*Math.cos(.918275)-(p.getZ(k)-11.567564)*Math.sin(.918275))-.08025)<.00002)))continue
  for(const k of ix){
    if(!ids.has(k))ids.set(k,ids.size)
    indices.push(ids.get(k))
  }
}
assert.equal(indices.length,56*3)
assert(ids.size<256)
const data={}
for(const [name,a] of Object.entries(row)){
  const chunk=new a.array.constructor(ids.size*a.itemSize)
  for(const [src,i] of ids)chunk.set(a.array.subarray(a.itemSize*src,a.itemSize*(src+1)),i*a.itemSize)
  data[name]=[a.itemSize,Buffer.from(chunk.buffer).toString('base64')]
}
data.index=[1,Buffer.from(indices).toString('base64')]
const path=new URL('../src/gallery-fork.json',import.meta.url)
const out=JSON.stringify(data)+'\n'
if(process.argv.includes('--check')){
  assert.equal(readFileSync(path,'utf8'),out)
  console.log('Matched both oblique arm heads against the full detail stream')
}else writeFileSync(path,out)
