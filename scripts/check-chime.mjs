// Use the actual PCM renderer. Stub only the browser audio graph and
// clock, so the test needs neither a sound device nor real-time waits.
import assert from 'node:assert/strict'
import {createChime} from '../src/chime.js'
import {duration,gusts} from '../src/gust.js'

const started=[]
let clock
const node=()=>({connect(next){return next}})
const param=()=>({setTargetAtTime(value){this.value=value},cancelScheduledValues(){}})
globalThis.AudioContext=class{
  constructor(){clock=this;this.currentTime=0;this.state='running'}
  async resume(){}
  async close(){this.state='closed'}
  createBuffer(channels,length,sampleRate){
    assert.equal(channels,1)
    const data=new Float32Array(length)
    return {getChannelData:()=>data,sampleRate,length}
  }
  createGain(){return {...node(),gain:param()}}
  createStereoPanner(){return {...node(),pan:param()}}
  createWaveShaper(){return node()}
  createBufferSource(){
    return {...node(),playbackRate:{},start(time){started.push({time,source:this})}}
  }
}
const score=gusts(),audio=createChime()
assert.equal(audio.active,false)
assert(await audio.enable(score))
const epoch=started[0].time
assert.equal(started.length,12)
for(const {time,source} of started){
  assert.equal(time,epoch)
  assert(source.loop)
  const {length,sampleRate}=source.buffer
  assert.equal(length,duration*sampleRate)
  const data=source.buffer.getChannelData(0)
  for(let i=0;i<length;i+=sampleRate){
    let energy=0
    for(let j=i;j<i+sampleRate;j++)energy+=data[j]**2
    assert(energy/sampleRate>1e-6,'Empty or invalid group')
  }
  // A partial around 2.2 kHz can change substantially in one sample.
  // Compare against the adjacent 20 ms on each side of the splice.
  const n=Math.round(.02*sampleRate)
  let slopes=0
  for(let i=-n;i<=n;i++)if(i)slopes+=(data.at(i)-data.at(i-1))**2
  assert(Math.abs(data[0]-data.at(-1))<4*Math.sqrt(slopes/(2*n)),'Abrupt loop boundary')
}

// Foreground goes through a separate path. Check its scheduled instants
// through the repeat, even with uneven ticks, then jump past several loops.
const positions=Array(96)
for(const {index,inner} of score.bells)positions[2*index+inner]={pan:0,gain:1,close:0}
assert.equal(positions.filter(Boolean).length,94)
positions[0].close=.9
for(let tick=0;tick<=duration*10;tick++){
  clock.currentTime=epoch+tick*.1
  audio.update(positions)
}
const expected=score.bells[0].contacts.map(e=>e.time)
const actual=started.slice(12).map(e=>e.time-epoch).filter(t=>t<duration)
assert.equal(actual.length,expected.length)
actual.forEach((t,i)=>assert(Math.abs(t-expected[i])<1e-9))
const previous=started.length
clock.currentTime+=duration*3
audio.update(positions)
assert(started.length<=previous+1)
for(const hit of started.slice(previous))assert(hit.time>=clock.currentTime)
audio.disable()
assert(!audio.active)
console.log('Verified twelve synchronised 48 s PCM loops, energy, transitions and close-up timing')
