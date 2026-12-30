import {missingBell} from './bell-vane.js'

// Steady contact intervals and irregular gusts. Times are on the Web Audio
// clock, so a slow frame or a streamed geometry swap cannot replay the sound.
// The smaller of the first two opposing contacts in the mounted mesh,
// rounded down in radians. Both levels of detail retain the same stop.
export const stops=[[.1277,.1158],[.1302,.1686],[.1712,.1277],[.1277,.1686],[.1408,.1093],[.1388,.1242]]
const pitch=[1,.998,1.002,.997,1.001,1.003]

// A travelling gust reaches the six roofs and the eight corners at different
// times. Silent motion stays short of the rim. Only a scheduled impact can
// take the crossbar to its physical limit. This field needs no AudioContext.
export function breeze(time,angles,bodies,gain=1){
  const {sin,cos}=Math
  // A gentle breeze. One full free swing takes roughly 1.6 seconds.
  time*=.56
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
  return .50+.235*Math.sin(2*p+.33)+.145*Math.sin(3*p+1.2)+.07*Math.sin(5*p-.6)
}

// Make the motion and sound from the same list of physical contacts.
// A soft brush lets the casting resonate through several silent swings.
// Stagger these across all roofs. Then let only a few rods reach the
// lip hard, with room for a decay even across the circular boundary.
export const resonance=3.75
export function gusts(){
  let seed=1056
  const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
  const bells=Array.from({length:96},(_,id)=>{
    const index=id>>1,inner=id&1,tier=index>>3
    const tone=inner?2:(index+tier)%3===1?1:0
    const rate=pitch[tier]*(.997+.006*random())
    const contacts=[]
    const period=duration/8,offset=(37*id%96)/96
    for(let i=0;i<8;i++){
      const time=wrap(period*(i+offset)+1.24*(random()-.5))
      const strength=(.042+.084*random())*(.42+.83*gust(time,index))
      contacts.push({time,strength,direction:random()<.5?-1:1})
    }
    contacts.sort((a,b)=>a.time-b.time)
    return {index,inner,rate,tone,contacts}
  // Retain the stable pivot IDs and random sequence of all other corners.
  }).filter(({index,inner})=>!(missingBell(index>>3,inner)&(1<<(index&7))))
  const events=bells.flatMap(b=>b.contacts.map(hit=>({hit,index:b.index})))
  events.sort((a,b)=>a.hit.time-b.hit.time)
  let next=.28
  for(const {hit,index} of events){
    if(hit.time<next||hit.time>duration-1.2)continue
    const wind=gust(hit.time,index)
    if(random()>.1+.46*wind)continue
    hit.strength=(.57+.31*random())*(.52+.54*wind)
    next=hit.time+1.03+.93*(1-wind)+random()*.66
  }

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
      const omega=inner?3.86:4.05
      const hit=last.direction*Math.exp(-1.86*age)*Math.cos(omega*age)
      const p=Math.max(0,1-until/.46)
      const approach=p*p*(3-2*p)
      const rod=hit*(1-approach)+future.direction*approach
      angles[i]+=fade*(limit*rod-angles[i]*Math.abs(rod))
      const sail=Math.exp(-1.34*age)*(1-approach)
      const leaf=sail*last.direction*(.24+.36*last.strength)*Math.cos(omega*age)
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
