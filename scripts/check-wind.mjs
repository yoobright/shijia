import assert from 'node:assert/strict'
import {breeze,gusts,stops} from '../src/gust.js'
import {bellCameras,bellLevel} from '../src/wind.js'

const angles=new Float32Array(48*4),bodies=new Float32Array(48*2)
const views=Object.keys(bellCameras)
assert.deepEqual(Array.from(new Set(views.map(bellLevel))),[0,1,2,3,4,5])

// Test all roofs and corner pairs with no sound or audio clock. The body,
// rod and leaf must all move, with the rod remaining clear of the rim.
const spans=Array.from({length:96},()=>[0,0,0].map(()=>({min:Infinity,max:-Infinity})))
for(let i=0;i<240;i++){
  breeze(i*.05,angles,bodies)
  for(let j=0;j<96;j++){
    const k=(j>>1)*4+j%2
    const pose=[bodies[j],angles[k],angles[k+2]]
    assert(Math.abs(pose[0])<.045&&Math.abs(pose[1])<stops[j>>4][j%2]&&Math.abs(pose[2])<.6)
    pose.forEach((v,n)=>{
      const s=spans[j][n]
      s.min=Math.min(s.min,v)
      s.max=Math.max(s.max,v)
    })
  }
}
for(const group of spans)group.forEach(({max,min},i)=>assert(max-min>[.02,.05,.3][i]))
assert.equal(new Set(bodies).size,96,'Adjacent bells must not move in lockstep')
breeze(1,angles,bodies,0)
assert(angles.every(v=>v===0)&&bodies.every(v=>v===0))

// A repeatable run on the audio clock with no animation frames. Each strike
// must arrive at the limit of the same clapper in the rendered pose.
let seed=0x6721
const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
const selected=new Set()
let notes=0
for(let index=0;index<48;index++){
  const player=gusts(random)
  const pick=(_,other)=>({index,inner:other===undefined?index%2:1-other,pan:.1,distance:.25})
  let last=0
  for(let i=0;i<400;i++){
    const now=i*.075
    player.schedule(now,pick,hit=>{
      const {strength,rate,index:id,inner,direction,time}=hit
      assert.ok(time>=now && time>=last && time-last<5)
      assert.ok(strength>0 && strength<=1 && rate>.9 && rate<1.1)
      assert.equal(id,index)
      const j=4*index+inner
      for(const gain of [1,.4]){
        breeze(time,angles,bodies,gain)
        const ambient=angles.slice()
        player.pose(time,angles,gain)
        assert(Math.abs(angles[j]-direction*stops[index>>3][inner])<1e-6)
        assert.ok(angles.every((value,k)=>Number.isFinite(value)&&((k>>2)===index||value===ambient[k])))
      }
      selected.add(2*id+inner)
      last=time
      notes++
    })
    if(i===97)player.refocus(now)
  }
  assert(last>25)
  const next=[]
  player.schedule(50,pick,hit=>next.push(hit))
  assert.equal(next.length,1,'A long pause must not queue a backlog')
  breeze(55,angles,bodies)
  const ambient=angles.slice()
  player.pose(55,angles)
  assert.deepEqual(angles,ambient)
}
assert.equal(selected.size,96)
console.log('Verified silent motion at 96 hangers,',notes,'scheduled contacts, view changes, reduced motion and late frames')
