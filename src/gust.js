// Steady contact intervals and irregular gusts. Times are on the Web Audio
// clock, so a slow frame or a streamed geometry swap cannot replay the sound.
export const stops=[[.110,.087],[.115,.092],[.103,.112],[.111,.089],[.114,.090],[.095,.090]]
const pitch=[1,.989,1.012,.984,1.008,1.021]

// A travelling gust reaches the six roofs and the eight corners at different
// times. Silent motion stays short of the rim. Only a scheduled impact can
// take the crossbar to its physical limit. This field needs no AudioContext.
export function breeze(time,angles,bodies,gain=1){
  const {sin,cos}=Math
  const bearing=.7+.48*sin(.21*time)
  for(let corner=0;corner<8;corner++){
    const exposure=cos(corner*Math.PI/4+Math.PI/8-bearing)
    for(let tier=0;tier<6;tier++){
      const pair=tier*8+corner
      const front=time-exposure*(.87-.052*tier)-.19*tier
      const air=gain*(.83+.15*exposure)*(.78+.19*sin(1.83*front)+.12*sin(3.14*front))
      for(let side=0;side<2;side++){
        const k=4*pair+side,t=front-.096*side
        // The short chain and plate rock faster than the casting itself.
        // Nearby leaves share a wind front but not a single pendulum phase.
        const phase=(side?6.86:7.23)*t+.44*sin(2.15*t+tier)+.36*corner
        angles[k]=air*stops[tier][side]*(.65*sin(phase)+.11*sin(4.94*t))
        angles[k+2]=air*(.43*sin(phase+.41)+.075*sin(5.24*t+.56*tier))
        bodies[2*pair+side]=air*(.027*sin(4.84*t+.28*tier)+.011*sin(phase-.72))
      }
    }
  }
}

// Each roof has two opposing half-rings. Turn their dividing line on
// successive floors so that the stereo field survives a quarter orbit.
export const duration=48
export const bank=index=>2*(index>>3)+(((index+2*(index>>3))&7)>>2)
export const wrap=t=>t-duration*Math.floor(t/duration)
const tau=2*Math.PI

// A common wave of air, delayed by bearing and height. Whole cycles keep
// the wind continuous through the end of the 48-second sound field.
export function gust(t,index){
  const phase=tau*t/duration,level=index>>3
  const bearing=.8+.9*Math.sin(2*phase)
  const delay=.14*level+.83*Math.cos((index%8+.5)*tau/8-bearing)
  const p=phase-delay*tau/duration
  return .55+.235*Math.sin(4*p+.33)+.145*Math.sin(7*p+1.2)+.07*Math.sin(13*p-.6)
}

// Make the motion and sound from the same list of physical contacts.
// Most bells brush the lip every second swing. Stronger winds sometimes
// carry the rod back to the other side and on to a second full stroke.
export function gusts(){
  let seed=1056
  const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
  const bells=Array.from({length:96},(_,id)=>{
    const index=id>>1,inner=id&1,tier=index>>3
    const tone=inner?2:(index+tier)%3===1?1:0
    const rate=pitch[tier]*(.96+.08*random())
    const contacts=[]
    const count=28+Math.floor(random()*6)-inner
    const step=duration/count,offset=random()
    const sign=random()<.5?-1:1
    const add=(t,strength,direction)=>{
      contacts.push({time:wrap(t),strength,direction})
    }
    for(let i=0;i<count;i++){
      const t=step*(i+offset+.19*(random()-.5))
      const wind=gust(t,index),period=.76+.12*random()+.03*inner
      // A few nearby clear attacks stand out over softer, more distant
      // resonances. The emphasis travels between individual castings.
      const accent=random()**10
      const strength=(.096+.088*random()+.81*accent)*(.21+.79*wind)
      add(t,strength,sign)
      if(random()<.13*wind+.55*accent)
        add(t+period*(.44+.04*random()),strength*(.31+.23*random()),-sign)
      if(random()<.14*wind+.68*accent)
        add(t+period,strength*(.56+.29*random()),sign)
    }
    contacts.sort((a,b)=>a.time-b.time)
    return {index,inner,rate,tone,contacts}
  })

  // Look up the local phase directly, including the strike on the far
  // side of the loop seam. Slow frames never queue or replay old hits.
  function pose(time,angles,gain=1,fade=1){
    const now=wrap(time)
    let tilt=0,weight=0
    for(const {index,inner,contacts} of bells){
      const i=4*index+inner,limit=stops[index>>3][inner]
      const next=contacts.findIndex(e=>e.time>now)
      const last=next>0?contacts[next-1]:contacts.at(-1)
      const future=contacts[next<0?0:next]
      const age=wrap(now-last.time),until=wrap(future.time-now)
      const omega=inner?6.89:7.24
      const hit=last.direction*Math.exp(-3.5*age)*Math.cos(omega*age)
      const approach=Math.max(0,1-until/.2)**2
      const rod=hit*(1-approach)+future.direction*approach
      angles[i]+=fade*(limit*rod-angles[i]*Math.abs(rod))
      const sail=Math.exp(-1.95*age)*(1-approach)
      const leaf=sail*last.direction*(.24+.36*last.strength)*Math.cos(omega*age-.09)
        +approach*future.direction*(.24+.36*future.strength)
      angles[i+2]+=fade*(gain*leaf-angles[i+2]*(sail+approach))
      const w=(sail*last.strength+approach*future.strength)**3
      tilt+=angles[i+2]*w
      weight+=w
    }
    return tilt/Math.max(.01,weight)
  }
  return {bells,pose}
}
