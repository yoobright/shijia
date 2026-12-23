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

function voice(ctx,profile,hard){
  const rate=24000,size=rate*2.5,dry=new Float32Array(size)
  // Fixed phases for each casting. A harder contact excites the upper modes.
  // Excitation of the rim starts as a broad, brief cluster. Its attack
  // decays well before the dominant narrow bands in the recording.
  const contact=Array.from({length:42},()=>[
    1320+Math.random()*5600, .08+.19*Math.random(), .052+Math.random()*.23
  ])
  for(const [hz,weight,tail] of [...profile,...contact]){
    const w=2*Math.PI*hz/rate,d=Math.pow(.001,1/(rate*tail))
    const a=2*d*Math.cos(w),b=d*d,phase=hz*(hard ? .43 : .27)
    const gain=weight*(hard?1:Math.min(1.1,2390/hz))
    let x=gain*Math.sin(phase),y=gain*Math.sin(phase+w)*d
    const end=Math.min(size,Math.ceil(rate*tail*1.3))
    for(let i=0;i<end;i++){
      dry[i]+=y
      const next=a*y-b*x
      x=y;y=next
    }
  }
  // A short, irregular iron contact before the casting rings freely.
  let prev=0,low=0
  for(let i=0;i<rate*.065;i++){
    const noise=2*Math.random()-1
    low+=.55*(noise-low)
    dry[i]+=(noise-prev+1.15*low)*Math.exp(-i/(hard?248:187))*(hard?1.42:.83)
    prev=noise
  }
  for(let i=0;i<rate*.03;i++){
    dry[i]*=Math.min(1,i/(hard?17:37))
    dry[size-1-i]*=i/(rate*.03)
  }
  const buffer=ctx.createBuffer(2,size,rate)
  for(let side=0;side<2;side++){
    const channel=buffer.getChannelData(side)
    // Unequal returns from the soffit and surrounding timber. Diffuse later
    // reflections stay quieter than the direct sound even between strikes.
    const taps=side?[[.0081,.21],[.016,-.14],[.041,.12]]:[[.0054,.19],[.021,.15],[.035,-.11]]
    for(let j=0;j<43;j++)taps.push([.035+j*.007+Math.random()*.006,(Math.random()-.5)*.22*Math.exp(-j*.058)])
    channel.set(dry)
    for(const [delay,level] of taps){
      const lag=Math.round(delay*rate)
      for(let i=lag;i<size;i++)channel[i]+=level*dry[i-lag]
    }
    for(let i=0;i<size;i++)channel[i]*=.072
  }
  return buffer
}

// A quiet band of air follows the same gust, without a loop seam or a
// background track. Remove DC and the harsh top of white noise.
function air(ctx){
  const rate=16000,buf=ctx.createBuffer(2,rate*4,rate)
  for(let side=0;side<2;side++){
    const y=buf.getChannelData(side)
    let fast=0,slow=0
    for(let i=0;i<y.length;i++){
      const t=i/rate
      fast+=.124*(2*Math.random()-1-fast)
      slow+=.041*(fast-slow)
      y[i]=(fast-slow)*Math.min(1,t*3)*(1-.25*t)**1.38*(.73+.17*Math.sin(6*t)+.10*Math.sin(11*t+side))
    }
  }
  return buf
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
    out.gain.setTargetAtTime(0,ctx.currentTime,.009)
    setTimeout(close,80)
  }
  async function enable(){
    let s,timer
    try{
      const Audio=globalThis.AudioContext||globalThis.webkitAudioContext
      if(!Audio)return false
      const ctx=new Audio()
      session=s={ctx}
      await Promise.race([ctx.resume(),new Promise(done=>{timer=setTimeout(done,2000)})])
      if(session!==s)return false
      if(ctx.state==='running'){
        s.voices=profiles.map(p=>[voice(ctx,p,false),voice(ctx,p,true)])
        s.air=air(ctx)
        s.out=ctx.createGain()
        s.out.connect(ctx.destination)
        return true
      }
    }catch{}finally{clearTimeout(timer)}
    if(session===s)disable()
    return false
  }
  function strike({tone,strength,rate,time,pan,distance,breath}){
    if(!active())return
    const {ctx,out,voices}=session
    if(breath){
      const flow=ctx.createBufferSource(),level=ctx.createGain()
      flow.buffer=session.air
      flow.playbackRate.value=.9+Math.random()*.22
      level.gain.value=.023*strength
      flow.connect(level).connect(out)
      flow.start(Math.max(ctx.currentTime,time-.2))
    }
    const hit=ctx.createBufferSource(),level=ctx.createGain(),filter=ctx.createBiquadFilter()
    hit.buffer=voices[tone][Number(strength>.58)]
    hit.playbackRate.value=rate
    level.gain.value=strength*(.93-.38*distance)
    filter.type='lowpass'
    filter.Q.value=-2
    filter.frequency.value=(5800+strength*5600)/(1+distance*1.35)
    hit.connect(filter).connect(level)
    if(ctx.createStereoPanner){
      const panner=ctx.createStereoPanner()
      panner.pan.value=pan
      level.connect(panner).connect(out)
    }else level.connect(out)
    hit.start(time)
  }
  return {enable,strike,disable,get active(){return active()},get now(){return session?.ctx.currentTime??0}}
}
