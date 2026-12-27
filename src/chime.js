import {bank,duration,gust,resonance,wrap} from './gust.js'

// Modal synthesis. See the listening notes in README for the reference windows.
// Frequencies (Hz), relative amplitude and approximate decay (seconds to -60 dB).
// These are overlapping sets of partials from the 72–80 s and 0–25 s passages.
const profiles=[
  [
    [1134,.305,2.42],[1136.6,.09,1.67],[1654,.18,1.58],[2134,.22,.99],
    [2175.4,.84,1.42],[2178,.21,1.12],[2227.8,.72,.87],[2244.8,1,1.17],
    [2389,.21,1.11],[2529,.105,1.09],[2563,.13,1.16],[3424,.12,.97],
    [3997,.11,.52],[4055,.10,.37],[4443,.10,.34],[5815,.08,.28],[6175,.12,.32],[3017,.12,.71],[3533,.14,.61]
  ],[
    [1134,.36,1.92],[1173.8,.66,2.13],[1176,.16,1.72],[1273,.19,.96],
    [1590,.26,1.02],[1628,.66,1.72],[1631.8,.19,1.41],[2135,.58,1.05],
    [2175,.41,1.14],[2227.6,1,1.25],[2246,.51,1.09],[2377,.29,.97],
    [2976,.18,.8],[3998,.12,.37],[4055,.25,.41],[6217,.11,.19]
  ],[
    [380,.09,.71],[788,.08,1.78],[1346,.3,1.62],[1744,.34,1.21],
    [1774,.31,1.11],[1852,.85,1.45],[1855.7,.30,1.19],[2026,.68,1.41],
    [2062,.24,.82],[2548,.37,.93],[2884,.19,.87],[3000,.44,1.03],
    [3005,.11,.65],[4570,.13,.32],[5840,.09,.13]
  ]
]

// Two excitations per profile, with additional low shell modes. One second
// after contact the body still rings while the short iron click has gone.
const body=[
  [[576,.46,5.42],[819,.12,3.11],[1132,.13,3.05]],
  [[480,.44,5.24],[731,.19,3.39],[1171,.12,3.08]],
  [[384,.44,5.46],[785,.21,3.48],[887,.15,2.71]]
]
const rate=16000
const excitation=strength=>Number(strength>.29)
function voice(ctx,tone,hard,random){
  const size=rate*resonance,buffer=ctx.createBuffer(1,size,rate)
  const dry=buffer.getChannelData(0)
  const contact=Array.from({length:35},()=>[
    1260+random()*5300, .06+.17*random(), .047+random()*.19
  ])
  for(const [hz,weight,tail] of [...profiles[tone],...body[tone],...contact]){
    const w=2*Math.PI*hz/rate,d=Math.pow(.001,1/(rate*tail))
    const a=2*d*Math.cos(w),b=d*d,phase=hz*(hard ? .43 : .27)
    // A glancing blow excites the shell more than the bright upper modes.
    const gain=weight*Math.min(1.12,((hard?1780:1050)/hz)**(hard?1.34:1.85))
    let x=gain*Math.sin(phase),y=gain*Math.sin(phase+w)*d
    const end=Math.min(size,Math.ceil(rate*tail*1.2))
    for(let i=0;i<end;i++){
      dry[i]+=y
      const next=a*y-b*x
      x=y;y=next
    }
  }
  // Short iron impact and unequal, diffuse returns from the eaves.
  let low=0
  for(let i=0;i<rate*.055;i++){
    const noise=2*random()-1
    low+=.52*(noise-low)
    dry[i]+=(noise+.4*low)*Math.exp(-i/(hard?177:113))*(hard ? .71 : .12)
  }
  for(let i=0;i<rate*.12;i++){
    dry[i]*=Math.min(1,i/(hard?35:252))
    dry[size-1-i]*=i/(rate*.12)
  }
  const samples=dry.slice()
  for(let k=0;k<25;k++){
    const lag=Math.round(rate*(.005+k*.009+random()*.006))
    const level=(k===0?.21:(random()-.5)*.36)*Math.exp(-k*.097)
    for(let i=lag;i<size;i++)dry[i]+=level*samples[i-lag]
  }
  const volume=hard ? .237 : .338
  for(let i=0;i<size;i++)dry[i]*=volume*Math.min(1,(size-i-1)/480)
  return buffer
}

// Pitch each casting once. Circular overlap-add includes tails from the
// previous cycle even on the very first sample. No per-hit Web Audio nodes
// are needed to sustain all 96 bells while geometry is being streamed.
function mixBell(track,bell,voices){
  const {contacts,rate:speed,tone}=bell
  for(let hard=0;hard<2;hard++){
    const source=voices[tone][hard].getChannelData(0)
    const n=Math.floor((source.length-1)/speed),sound=new Float32Array(n)
    for(let j=0;j<n;j++){
      const p=j*speed,i=Math.floor(p)
      sound[j]=source[i]+(source[i+1]-source[i])*(p-i)
    }
    for(const {time,strength} of contacts){
      if(excitation(strength)!==hard)continue
      const start=Math.round(time*rate),first=Math.min(n,track.length-start)
      for(let j=0;j<first;j++)track[start+j]+=strength*sound[j]
      for(let j=first;j<n;j++)track[j-first]+=strength*sound[j]
    }
  }
}

// Low, filtered air swells with the same travelling gust as the rods.
function air(track,index,random){
  // Wind energy is concentrated below 500 Hz. Filter at a quarter
  // of the bell sample rate, then interpolate back to the main bus.
  let fast=0,slow=0,last=0,seed=random()*2147483647|0
  for(let start=0;start<track.length;start+=rate/8){
    const level=.017*gust(start/rate,index)
    for(let i=start;i<start+rate/8;i+=4){
      seed=Math.imul(seed,1664525)+1013904223|0
      fast+=.42*(seed/2147483648-fast)
      slow+=.13*(fast-slow)
      const v=(fast-slow)*level*Math.min(1,i/512,(track.length-i-4)/512)
      const d=(v-last)*.25
      track[i]=last+d
      track[i+1]=last+2*d
      track[i+2]=last+3*d
      track[i+3]=last=v
    }
  }
}

function output(ctx){
  // Soft knee leaves the quiet passages linear, with headroom even when
  // a close pair strikes together and both are panned to the same side.
  const guard=ctx.createWaveShaper()
  guard.curve=Float32Array.from({length:2049},(_,i)=>.94*Math.tanh((i/1024-1)/.94))
  const out=ctx.createGain()
  out.gain.value=0
  guard.connect(out).connect(ctx.destination)
  return {guard,out}
}

export function createChime(){
  let session=null
  const active=()=>!!session?.out&&session.ctx.state==='running'
  function disable(){
    const old=session
    if(!old)return
    session=null
    const {ctx,out}=old
    const close=()=>ctx.close().catch(()=>{})
    if(ctx.state!=='running'||!out)return close()
    out.gain.cancelScheduledValues(ctx.currentTime)
    out.gain.setTargetAtTime(0,ctx.currentTime,.012)
    setTimeout(close,100)
  }
  async function enable(pattern){
    let s,timer
    try{
      const Audio=globalThis.AudioContext||globalThis.webkitAudioContext
      if(!Audio)return false
      const ctx=new Audio()
      session=s={ctx}
      await Promise.race([ctx.resume(),new Promise(done=>{timer=setTimeout(done,2000)})])
      if(session!==s)return false
      if(ctx.state==='running'){
        let seed=13071
        const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
        const voices=profiles.map((_,tone)=>[voice(ctx,tone,false,random),voice(ctx,tone,true,random)])
        const {out,guard}=output(ctx)
        const groups=[]
        // Prepare one half-ring at a time, yielding on slow devices.
        let slice=performance.now()
        for(let id=0;id<12;id++){
          const source=ctx.createBufferSource(),level=ctx.createGain()
          const buffer=ctx.createBuffer(1,duration*rate,rate),track=buffer.getChannelData(0)
          const bells=pattern.bells.filter(b=>bank(b.index)===id)
          air(track,bells[0].index,random)
          for(const b of bells)mixBell(track,b,voices)
          source.buffer=buffer
          source.loop=true
          level.gain.value=0
          const pan=ctx.createStereoPanner?.()
          source.connect(level)
          if(pan)level.connect(pan).connect(guard)
          else level.connect(guard)
          groups.push({source,level,pan,bells})
          if(performance.now()-slice>22){
            await new Promise(done=>setTimeout(done,0))
            if(session!==s)return false
            slice=performance.now()
          }
        }
        if(ctx.state!=='running'){disable();return false}
        const start=ctx.currentTime+.025
        Object.assign(s,{out,guard,groups,voices,start,through:0})
        for(const {source} of groups)source.start(start)
        out.gain.setTargetAtTime(1,start,.024)
        return true
      }
    }catch{}finally{clearTimeout(timer)}
    if(session===s)disable()
    return false
  }
  function update(positions){
    if(!active())return
    const {ctx,start,groups,voices,guard,through}=session
    const now=ctx.currentTime,from=Math.max(now-start,through),until=now-start+.23
    for(const {bells,level,pan} of groups){
      let count=0,direction=0,power=0
      for(const {index,inner,tone,rate,contacts} of bells){
        const pos=positions[2*index+inner]
        if(!pos)continue
        count++
        direction+=pos.pan
        power+=pos.gain
        // At arm's length reinforce only the actual nearby rod. Its direct
        // sound shares the very same onset and pitch as the distant field.
        if(!pos.close)continue
        for(const hit of contacts){
          const when=from+wrap(hit.time-from)
          if(when>=until)continue
          const source=ctx.createBufferSource(),gain=ctx.createGain()
          source.buffer=voices[tone][excitation(hit.strength)]
          source.playbackRate.value=rate
          gain.gain.value=pos.close*(.08+.75*hit.strength)
          source.connect(gain)
          if(ctx.createStereoPanner){
            const stereo=ctx.createStereoPanner()
            stereo.pan.value=pos.pan
            gain.connect(stereo).connect(guard)
          }else gain.connect(guard)
          source.start(start+when)
        }
      }
      level.gain.setTargetAtTime(power/bells.length,now,.064)
      if(pan&&count)pan.pan.setTargetAtTime(Math.max(-.92,Math.min(.92,1.46*direction/count)),now,.06)
    }
    session.through=until
  }
  return {enable,update,disable,get active(){return active()},
    get now(){return session?.out?Math.max(0,session.ctx.currentTime-session.start):0}}
}
