// Steady contact intervals and irregular gusts. Times are on the Web Audio
// clock, so a slow frame or a streamed geometry swap cannot replay the sound.
export const stops=[[.110,.087],[.115,.092],[.103,.112],[.111,.089],[.114,.090],[.095,.090]]
const pitch=[1,.989,1.012,.984,1.008,1.021]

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
  function pose(time,angles){
    angles.fill(0)
    let moving=false
    for(const e of events){
      const t=time-e.time
      if(t<-.2||t>2)continue
      moving=true
      const i=e.index*4+e.inner
      const omega=e.inner?6.89:7.24
      // Ease into contact, then a damped rebound. The leaf continues to
      // turn on its own eye after the crossbar has struck the rim.
      const stroke=t<0?Math.cos(t*Math.PI/.4)**2:Math.exp(-3.5*t)*Math.cos(omega*t)
      const limit=stops[e.index>>3][e.inner]
      const rod=e.direction*stroke*limit
      if(Math.abs(rod)>Math.abs(angles[i]))angles[i]=rod
      const tail=t<0?stroke:Math.exp(-1.95*t)*Math.cos(omega*t-.09)
      angles[i+2]+=e.direction*tail*(.21+.37*e.strength)
    }
    return moving
  }
  const moving=time=>events.some(e=>time>=e.time-.2&&time<=e.time+2)
  // Retain the ringing tails and resolve the next gust at the new viewpoint.
  function refocus(now){
    queue.length=0
    next=Math.max(now+.23,(events.at(-1)?.time??0)+.46)
  }
  return {schedule,pose,moving,refocus}
}
