// Ray cuts through the assembled second-storey return. Contact at the
// horizontal seat, clear of the round rafters and the existing centre.
import assert from 'node:assert/strict'
import {Mesh,MeshBasicMaterial,DoubleSide,Raycaster,Vector3} from 'three'
import {untextured} from './untextured.mjs'
import {assembleTower} from '../src/assemble.js'
import {fitBayPacking} from '../src/bay-packing.js'
import {detail} from './bearing-fixtures.mjs'
import {fitStreamPart} from '../src/stream.js'

const testMat=new MeshBasicMaterial({side:DoubleSide})
const root=await untextured('overview')
const all=[...assembleTower(root)]
fitBayPacking(root)
const patches=[]
root.traverse(o=>{if(o.geometry?.userData.bayPacking)patches.push(o)})
assert.equal(patches.length,1)
const g=patches[0].geometry
assert(all.includes(patches[0]))
assert.equal(g.index.count,29*36)
assert.equal(g.attributes.position.count,29*24)
for(const name of ['position','normal','uv','tangent'])
  assert(g.attributes[name].array.every(Number.isFinite))
for(const hi of [false,true]){
  function member(sid){
    const base=all.find(o=>o.geometry.userData.sid===sid).geometry
    const installed=hi&&base.userData.chunk?detail({extras:base.userData}):base
    if(installed!==base)fitStreamPart(installed,base,sid)
    return new Mesh(installed,testMat)
  }
  const beam=member(237),post=member(233),roof=[member(249),member(242)]
  const groups=Array.from({length:8},()=>[])
  let min=Infinity
  for(let j=0;j<g.attributes.position.count;j+=24){
    const p=Array.from({length:8},(_,k)=>new Vector3().fromBufferAttribute(g.attributes.position,j+k))
    const i=Math.round(Math.atan2(p[0].x,p[0].z)*4/Math.PI+8)%8
    for(const v of p)v.applyAxisAngle(new Vector3(0,1,0),-i*Math.PI/4)
    const prev=groups[i].at(-1)
    if(prev)assert(p[0].x>prev[1].x&&p[3].x>prev[2].x,'adjacent boards intersect')
    groups[i].push(p)
    assert(p.every(v=>Math.abs(v.x)>.095),'centre post')
    for(const t of [.05,.5,.95])for(const d of [.06,.54,.94]){
      const cut=(a,b,c,e)=>p[a].clone().lerp(p[b],t).lerp(p[c].clone().lerp(p[e],t),d)
      const foot=cut(0,1,7,6),head=cut(3,2,4,5)
      const ray=new Raycaster(foot.clone().add(new Vector3(0,.01,0)),new Vector3(0,-1,0))
      const [hit]=ray.intersectObject(beam,false)
      assert(hit&&Math.abs(hit.distance-.01)<.00001,'unsupported edge '+foot.toArray())
      const up=new Raycaster(foot.clone().add(new Vector3(0,.0001,0)),new Vector3(0,1,0))
      const [above]=up.intersectObjects([...roof,post],false)
      assert(above&&above.point.y-head.y>.0005,'head interference '+head.toArray())
      min=Math.min(min,above.point.y-head.y)
    }
  }
  assert.deepEqual(groups.map(row=>row.length),[0,12,11,0,6,0,0,0])
  console.log(hi?'detail':'overview','29 boards, 261 seats, minimum overhead clearance (mm)',(min*1000).toFixed(1))
}
