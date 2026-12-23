import assert from 'node:assert/strict'
import {gusts,stops} from '../src/gust.js'
import {bellCameras,bellLevel} from '../src/wind.js'

// A repeatable run on the audio clock with no animation frames. Each strike
// must arrive at the limit of the same clapper in the rendered pose.
let seed=0x6721
const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
const angles=new Float32Array(48*4),selected=new Set()
const views=Object.keys(bellCameras)
assert.deepEqual(Array.from(new Set(views.map(bellLevel))),[0,1,2,3,4,5])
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
      assert(player.pose(time,angles))
      const j=4*index+inner
      assert(Math.abs(angles[j]-direction*stops[index>>3][inner])<1e-6)
      assert.ok(angles.every((value,k)=>Number.isFinite(value)&&((k>>2)===index||value===0)))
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
  assert.equal(player.pose(55,angles),false)
  assert(angles.every(value=>value===0))
}
assert.equal(selected.size,96)
console.log('Verified',notes,'scheduled contacts at 96 clapper pivots, view changes, silent gaps and late frames')
