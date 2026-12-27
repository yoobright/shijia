import assert from 'node:assert/strict'
import {bank,breeze,duration,gust,gusts,stops,wrap} from '../src/gust.js'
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

// Every impact must drive the corresponding rod to its stop, including in
// reduced motion. The sail still scales with the reduced-motion setting.
assert.equal(duration,48)
const player=gusts()
const groups=Array(12).fill(0)
const hangers=new Set(),onsets=new Set()
const events=[],ringing=Array(96).fill(0)
let loud=0,soft=0
for(const {index,inner,rate,tone,contacts} of player.bells){
  assert(Number.isInteger(index)&&index>=0&&index<48&&(inner===0||inner===1))
  const id=2*index+inner,j=4*index+inner,tier=index>>3
  assert(!hangers.has(id))
  hangers.add(id)
  assert.equal(bank(index)>>1,tier)
  assert.notEqual(bank(index),bank(index^4))
  groups[bank(index)]++
  assert(rate>.9&&rate<1.1&&[0,1,2].includes(tone))
  assert(contacts.length>0)
  let previous=contacts.at(-1).time-duration
  for(const {time,strength,direction} of contacts){
    assert(time>=0&&time<duration&&time-previous>.3,'Rod needs time to cross the mouth')
    previous=time
    assert(strength>0&&strength<=1&&Math.abs(direction)===1)
    if(strength>.6)loud++
    if(strength<.1)soft++
    onsets.add(time)
    let leaf
    for(const gain of [1,.4]){
      breeze(time,angles,bodies,gain)
      const tilt=player.pose(time,angles,gain)
      assert(Number.isFinite(tilt)&&Math.abs(tilt)<.63)
      assert(Math.abs(angles[j]-direction*stops[tier][inner])<1e-6)
      if(gain===1)leaf=angles[j+2]
      else assert(Math.abs(angles[j+2]-.4*leaf)<1e-6)
    }
    // The count of distinct bells struck in (t-1,t] can change only at
    // a strike or its expiry. Carry the final second across the loop seam.
    events.push([time,id,1],[wrap(time+1),id,-1])
    if(time+1>=duration)ringing[id]++
  }
}
assert.equal(hangers.size,96)
assert(groups.every(n=>n===8))
assert(loud>0&&soft>loud)
assert.equal(onsets.size,events.length/2,'Avoid simultaneous mass attacks')

events.sort((a,b)=>a[0]-b[0])
const initial=ringing.slice()
let min=96,max=0
for(let i=0;i<events.length;){
  const t=events[i][0]
  do{
    const [,id,change]=events[i++]
    ringing[id]+=change
    assert(ringing[id]>=0)
  }while(i<events.length&&events[i][0]===t)
  const count=ringing.filter(n=>n>0).length
  min=Math.min(min,count)
  max=Math.max(max,count)
}
assert.deepEqual(ringing,initial)
assert(min>=48,'Every rolling second must include at least half the bells')

// Use a fixed ambient pose to isolate the audio-driven part from the
// free-running breeze. Seeking or dropping frames cannot alter the result.
function sample(t,fade=1){
  breeze(.23,angles,bodies)
  const tilt=player.pose(t,angles,1,fade)
  return [tilt,...angles]
}
for(const t of [0,.27,13.5,47.93]){
  const original=sample(t)
  for(const other of [t+duration*99,t-duration]){
    assert(sample(other).every((v,i)=>Math.abs(v-original[i])<1e-6))
    for(let j=0;j<48;j++)assert(Math.abs(gust(t,j)-gust(other,j))<1e-10)
  }
}
const end=sample(duration-1e-7)
assert(sample(1e-7).every((v,i)=>Math.abs(v-end[i])<1e-5))
breeze(.23,angles,bodies)
const ambient=angles.slice()
sample(23,0)
assert.deepEqual(angles,ambient)
console.log('Verified',duration,'s loop, 96 hangers,',onsets.size,'contacts,',min+'–'+max,
  'distinct bells per rolling second, silent motion, reduced motion, seams and skipped frames')
