import assert from 'node:assert/strict'
import {Vector3} from 'three'
// Source the actual indexed members, including the decimated rafter body.
// No scene, renderer, images or network required by the offline checks.
import {doc,overview,detail} from './bearing-fixtures.mjs'
import {fitStreamPart} from '../src/stream.js'
import {rafterLayout} from '../src/rafter-layout.js'
import {courses} from '../src/eave-boards.js'
import {headFrames} from '../src/flying-seats.js'

const roots=[128,166,245,350,471,594]
const rows=new Map(doc.meshes.flatMap(m=>m.primitives).map(f=>[f.extras.sid,f]))
const stock=process.argv.includes('--stock')
const lining=process.argv.includes('--lining')
// Check the final surface, including the triangles cut across the
// oblique crease. Other cedar stock shares this buffer in the overview.
function checkFrames(g,sid){
  const {normal:n,tangent:t,position:p,eavePart:mark}=g.attributes
  const rail=roots.some(r=>sid===r+2)
  assert(mark?.normalized&&mark.count===p.count,sid+' missing joinery tags')
  const q=g.index.array,a=new Vector3(),b=new Vector3(),c=new Vector3()
  let count=0
  for(let j=0;j<q.length;j+=3){
    if(rail){
      for(let k=j;k<j+3;k++)assert.equal(Math.round(mark.getZ(q[k])*255),64,sid+' rail')
    }else if(mark.getY(q[j])<.59||mark.getZ(q[j])>0)continue
    a.fromBufferAttribute(p,q[j])
    b.fromBufferAttribute(p,q[j+1])
    c.fromBufferAttribute(p,q[j+2])
    b.sub(a).cross(c.sub(a)).normalize()
    a.fromBufferAttribute(n,q[j])
    assert(a.dot(b)>.90,sid+' reversed or folded seat at '+j/3)
    assert(Math.abs(a.dot(c.fromBufferAttribute(t,q[j])))<.001,sid+' tangent at '+j/3)
    count++
  }
  assert(count>0,sid+' no flying timber checked')
}
function installed(sid,high){
  const f=rows.get(sid)
  const g=overview(f).clone()
  Object.assign(g.userData,f.extras,{mat:f.material})
  const out=high&&f.extras.chunk?detail(f):g
  fitStreamPart(out,g,sid)
  if(roots.some(r=>sid===r+1||sid===r+2))checkFrames(out,sid)
  const p=out.attributes.position,verts=[]
  const mark=out.attributes.eavePart
  for(const i of out.index.array){
    verts.push(p.getX(i),p.getY(i),p.getZ(i))
    if(lining)verts.push(mark&&mark.getZ(i)<.5?Math.round(mark.getY(i)*255):0)
  }
  return verts
}
function setup(level){
  const tips=[...new Set(rafterLayout(level,courses)[0].flat())].filter(p=>p?.i===3)
  return headFrames(level,courses).map(({head,c,u,v})=>{
    const side=c.x<0?-1:1,end=tips.find(t=>t.station===head.station)
    return [[side*head.X,head.Y,head.Z],c.toArray(),u.toArray(),v.toArray(),[side*end.X,end.Y,end.Z]]
  })
}
const data=roots.map((id,i)=>{
  if(lining){
    // In the first storey the short lining and the backing of the
    // porch share one primitive. The deck itself still has its own id.
    const deck=i===1?165:id-3
    return [true,false].map(high=>[id+1,id+2,deck].map(s=>installed(s,high)))
  }
  const shafts=id+(i===0?5:i===1?3:4)
  const result=[true,false].map(high=>{
    const row=[installed(shafts,high)]
    if(!stock)row.push(installed(id+1,high),installed(id+2,high),installed(i<2?131:id+3,high))
    return row
  })
  return [setup(i),...result]
})
process.stdout.write(JSON.stringify(data))
