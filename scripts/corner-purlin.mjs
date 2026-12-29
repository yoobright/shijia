// Extract the inner surface against which the eight pads are scribed.
// Hip coordinates are transverse, radial and up, in millimetres. Preserve
// facet order so that every rebuild gets the same contour and diagonals.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {fitEaveBoards} from '../src/eave-boards.js'
import {doc,overview,detail} from './bearing-fixtures.mjs'

const pieces=doc.meshes.flatMap(m=>m.primitives)
const source=sid=>pieces.find(f=>f.extras?.sid===sid)
const angle=Math.PI/8,c=Math.cos(angle),s=Math.sin(angle)
const origin=11.037*Math.tan(angle)
function hipPoint(p,i){
  const x=p.getX(i)-origin,z=p.getZ(i)-11.037
  return [c*x-s*z,s*x+c*z,p.getY(i)-21.272].map(v=>Math.round(1e6*v)*.001)
}

function purlin(){
  const geom=detail(source(237)),p=geom.attributes.position
  const points=new Map(),faces=[]
  for(let i=0;i<384;i++){
    const face=[]
    for(let k=0;k<3;k++){
      const v=hipPoint(p,geom.index.getX(i*3+k))
      const key=v.join()
      points.set(key,v)
      face.push(key)
    }
    faces.push(face)
  }
  assert.equal(points.size,198)
  const vertices=Array.from(points.values()).sort((a,b)=>a[0]-b[0]||a[1]-b[1]||a[2]-b[2])
  const index=new Map(vertices.map((p,i)=>[p.join(),i]))
  return [vertices,faces.map(f=>f.map(k=>index.get(k)))]
}

// Resample along the purlin only in the straight, unmodified middle.
// The first seven stations include all six side seats and the two
// shoulder joints. Save both UVs at an arris, preserving the islands.
function rail(sid){
  const f=source(sid)
  const g=detail(f),{position:p,uv:t,color:c}=g.attributes
  const rings=[123,160,342,462,586].includes(sid)?Array.from({length:33},(_,i)=>i):sid===237?[2,3,4,5,6,7,8,9,10,11,12,16,20,21,22,23,24,25,26,27,28,29,30]:Array.from({length:11},(_,i)=>i)
  const uv=j=>[Math.round(t.getX(j)*1e5),Math.round(t.getY(j)*1e5),Math.round(c.getX(j)*255)]
  const pos=j=>[p.getX(j),p.getY(j),p.getZ(j)].map(v=>Math.round(v*1e6))
  const a=g.index.array
  const data=[]
  for(const r of rings){
    for(let side=0;side<6;side++){
      const j=Math.min(r,sid===249?9:31),i=36*j+6*side
      const [l,m,n,o,u,v]=a.slice(i,i+6)
      assert.deepEqual(pos(l),pos(o));assert.deepEqual(pos(n),pos(u))
      const x=r===j?l:v,y=r===j?m:n
      assert.deepEqual(pos(y),pos(a[36*j+6*((side+1)%6)+(r===j?0:5)]))
      data.push(...pos(x),...uv(x),...uv(y))
    }
  }
  if(sid===249){
    for(const j of a.slice(360,372)){
      const k=Array.from({length:6},(_,i)=>i).find(i=>pos(j).join()===data.slice(540+9*i,543+9*i).join())
      assert.notEqual(k,undefined)
      data.push(k,...uv(j))
    }
  }
  return data
}

// Include the actual rafter and the first three round rafters. The
// lower skin of each is the cutting surface for one side of the lap.
function rafters(){
  // The splay is applied to the shafts as well as the tips. Cut
  // against the full resolution underside and check both results.
  const g=detail(source(249))
  fitEaveBoards(g,26)
  return [[0,124],[3404,82],[3486,82],[3568,82]].map(([start,n])=>
    Array.from({length:n},(_,i)=>[0,1,2].map(k=>hipPoint(g.attributes.position,g.index.getX((i+start)*3+k)))))
}
function crop(g){
  const pts=Array.from({length:g.attributes.position.count},(_,i)=>hipPoint(g.attributes.position,i))
  const tris=[]
  for(let i=0;i<g.index.count;i+=3){
    const t=[0,1,2].map(j=>pts[g.index.getX(i+j)])
    if([0,1,2].every(j=>t.some(q=>q[j]>[-2500,200,200][j])&&t.some(q=>q[j]<[2500,3400,2500][j])))
      tris.push(t)
  }
  return tris
}
async function light(){
  const {default:stock}=await import('../src/corner-stock.json',{with:{type:'json'}})
  stock.profiles=JSON.parse(readFileSync(0,'utf8'))
  stock.access={}
  const {cornerBlanks,fitEaveJoints}=await import('../src/corner-dou.js')
  const {prepareCorner}=await import('./corner-parts.mjs')
  const query={}
  for(const [key,g] of Object.entries(cornerBlanks())){
    const {position,normal}=g.attributes
    query[key]=[Array.from(position.array),Array.from(normal.array),Array.from(g.index.array)]
  }
  const geometry={}
  for(const sid of [212,235,236,237,242,246,249]){
    const f=source(sid)
    const g=f.extras.chunk?detail(f):overview(f)
    prepareCorner(g,f.material)
    fitEaveJoints(g,f.material,sid)
    if(sid===249)fitEaveBoards(g,f.material)
    geometry[sid]=crop(g)
  }
  return {query,geometry}
}
const output=process.argv[2]==='rail'?rail(Number(process.argv[3])):process.argv[2]==='fifth'?rail(586):process.argv[2]==='light'?await light():
  {beam:purlin(),roof:rafters(),rings:[rail(237),rail(249)]}
console.log(JSON.stringify(output))
