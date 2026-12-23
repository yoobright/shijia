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

export function gusts(random=Math.random){
  let next=0,lead=null
  const queue=[],events=[]
  function begin(now,pick){
    const first=!lead
    lead=pick()
    if(!lead){next=now+.75;return}
    const {index,inner}=lead
    const sign=random()<.5?1:-1
    const period=.747+.17*random()+(inner ? .04 : 0)
    const count=first?3:1+Math.floor(random()*3.85)
    const start=Math.max(next,now+.21)
    const strength=.65+.31*random()
    function push(pair,i,time,direction,gain,returning=false){
      const tier=pair.index>>3
      const tone=returning?1:i?2:0
      const rate=pitch[tier]*(1+.009*Math.sin(pair.index*13+i)+.002*(random()-.5))
      queue.push({...pair,inner:i,time,direction,rate,tone,strength:gain,breath:time===start})
    }
    let t=start
    for(let k=0;k<count;k++){
      const energy=strength*(.8+.2*random())*(k===count-1&&k ? .72 : 1)
      push(lead,inner,t,sign,energy)
      // The opposite side of the mouth often answers considerably softer.
      if((first&&k===0)||random()<.67)
        push(lead,inner,t+period*(.43+.09*random()),-sign,energy*(.26+.2*random()),true)
      t+=period*(.95+random()*.10)
    }
    // A neighbouring bell joins part-way through, sometimes outlasting the first.
    const other=pick(index,inner)
    if(other){
      const t2=start+.43+random()*.32
      const j=other.inner
      push(other,j,t2,-sign,strength*(.46+random()*.24))
      if(count>1&&random()<.65)push(other,j,t2+.87+.08*random(),sign,strength*.46,true)
    }
    queue.sort((a,b)=>a.time-b.time)
    next=Math.max(t,queue.at(-1).time+.5)+.38+2.5*random()**1.6
  }
  function schedule(now,pick,strike){
    // Drop stale events after a long task. Never play them as a chord.
    while(queue.length&&queue[0].time<now-.03)queue.shift()
    if(!queue.length&&now+.36>=next)begin(now,pick)
    while(queue.length&&queue[0].time<=now+.35){
      const event=queue.shift()
      events.push(event)
      strike(event)
    }
    while(events.length&&events[0].time<now-2.1)events.shift()
  }
  // Blend events in time order over the ambient motion. At contact the
  // latest strike owns the rod, regardless of the phase of the prior gust.
  function pose(time,angles,gain=1,fade=1){
    let tilt=0
    for(const e of events){
      const t=time-e.time
      if(t<-.2||t>=2)continue
      const i=e.index*4+e.inner
      const omega=e.inner?6.89:7.24
      const limit=stops[e.index>>3][e.inner]
      const dt=Math.max(0,t)
      const attack=fade*(t<0?(1+t/.2)**2:1)
      const rod=attack*Math.exp(-3.5*dt)
      const sail=attack*Math.exp(-1.95*dt)*(1-.25*dt*dt)
      angles[i]+=rod*(e.direction*limit*Math.cos(omega*dt)-angles[i])
      angles[i+2]+=sail*(gain*e.direction*(.21+.37*e.strength)*Math.cos(omega*dt-.09)-angles[i+2])
      // Let only audible strokes influence the toolbar instead of switching
      // to an unrelated corner every time a different leaf swings further.
      tilt+=sail*(angles[i+2]-tilt)
    }
    return tilt
  }
  // Retain the ringing tails and resolve the next gust at the new viewpoint.
  function refocus(now){
    queue.length=0
    next=Math.max(now+.23,(events.at(-1)?.time??0)+.46)
  }
  return {schedule,pose,refocus}
}
