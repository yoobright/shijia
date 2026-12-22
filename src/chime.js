// Synthesized study sound, not a recording or a measurement of the pagoda.
// Mode ratio for each bell, relative level and time to decay by 60 dB.
const modes=[
  [.496,.512,.51,2.85],
  [1,1,1,2.55],
  [1.0042,1.0051,.37,2.34],
  [1.216,1.193,.52,1.71],
  [1.538,1.494,.23,1.31],
  [2.058,2.081,.54,1.04],
  [2.067,2.094,.18,.82],
  [2.753,2.697,.28,.53],
  [3.487,3.644,.23,.26],
  [4.858,4.711,.17,.14],
  [6.321,6.179,.12,.065],
  [8.087,8.435,.1,.036]
]

function voice(ctx,front){
  const rate=24000,size=rate*3,base=front?724:551
  const dry=new Float32Array(size)
  // Precompute each damped sine by recurrence. Paired modes produce a
  // slow beat on the main pitch and a faster shimmer on the short partials.
  for(const [small,large,weight,tail] of modes){
    const omega=2*Math.PI*base*(front?small:large)/rate
    const decay=Math.pow(.001,1/(rate*tail*(front ? .87 : 1)))
    const a=2*decay*Math.cos(omega),b=decay*decay
    const end=Math.min(size,Math.ceil(rate*tail*1.3))
    let x=0,y=weight*Math.sin(omega)
    for(let i=1;i<end;i++){
      dry[i]+=y
      const next=a*y-b*x
      x=y;y=next
    }
  }
  // Soften contact and return two quiet early reflections from the eaves.
  for(let i=0;i<36;i++)dry[i]*=i/36
  for(let i=0;i<2400;i++)dry[size-1-i]*=i/2400
  const buffer=ctx.createBuffer(2,size,rate)
  for(let side=0;side<2;side++){
    const channel=buffer.getChannelData(side)
    const direct=(front===Boolean(side) ? .86 : .67)*(front ? .09 : .102)
    const early=side?493:317,late=side?857:976
    for(let i=0;i<size;i++){
      channel[i]=direct*dry[i]+(i>=early ? .011*dry[i-early] : 0)-(i>=late ? .006*dry[i-late] : 0)
    }
  }
  return buffer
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
    let s=session,timer
    try{
      if(!s){
        const Audio=globalThis.AudioContext||globalThis.webkitAudioContext
        if(!Audio)return false
        s=session={ctx:new Audio(),last:[-1,-1]}
      }
      const {ctx}=s
      // An embedded browser may leave resume pending if autoplay is blocked.
      await Promise.race([ctx.resume(),new Promise(done=>{timer=setTimeout(done,2000)})])
      if(session!==s)return false
      if(ctx.state==='running'){
        if(!s.out){
          s.voices=[voice(ctx,false),voice(ctx,true)]
          s.out=ctx.createGain()
          s.out.connect(ctx.destination)
        }
        return true
      }
    }catch{}finally{clearTimeout(timer)}
    if(session===s)disable()
    return false
  }
  function strike(front,strength=1){
    if(!active()||!Number.isFinite(strength)||strength<=0)return
    const {ctx,out,voices,last}=session
    const index=front?1:0,time=ctx.currentTime
    if(time-last[index]<.12)return
    last[index]=time
    const hit=ctx.createBufferSource(),level=ctx.createGain()
    hit.buffer=voices[index]
    hit.playbackRate.value=.998+.004*Math.random()
    level.gain.value=Math.pow(Math.min(1,strength),.72)
    hit.connect(level).connect(out)
    hit.start()
  }
  return {enable,strike,disable,get active(){return active()}}
}
