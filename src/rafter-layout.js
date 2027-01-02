// One half of a slope, mirrored at the bay centre. Coordinates in metres.
// The control sections below describe the *source* GLB. Each triple is
// depth from the fascia, centreline elevation, fraction of hip lift.
// Keeping the same sections in both LODs lets a separate end-grain chart
// follow the shaft without a second model download or a change of topology.
const cuts=[
  [[[0.018,9.0517506,0.9953195],[0.027,9.0561296,0.9929732],[0.65,9.3653433,0.8226291],[1.01,9.403093,0.7197098]],
   [[0.65,9.1953433,0.8226291],[1.7025,9.5976431,0.5216683],[3.87875,10.5381043,0.0501857],[6.055,11.625,0.0]]],
  [[[0.018,13.8393053,0.9936011],[0.027,13.8429611,0.9903903],[0.7,14.1223468,0.7351282],[1.06,14.1739806,0.5937189]],
   [[0.7,13.9523468,0.7351282],[2.1875,14.5843287,0.1983221],[3.146736,15.0226124,0.0124533],[4.1059719,15.485,0.0]]],
  [[[0.018,22.5856316,0.9931414],[0.027,22.5894507,0.9896992],[0.52,22.8020413,0.7909879],[0.88,22.8703292,0.6395291]],
   [[0.52,22.6320413,0.7909879],[1.873,23.2678795,0.2524364],[2.790218,23.7274246,0.0286965],[3.7074359,24.21,0.0]]],
  [[[0.018,31.3360731,0.9925353],[0.027,31.3396122,0.9887876],[0.73,31.6212956,0.6756294],[1.09,31.6878519,0.5121136]],
   [[0.73,31.4512956,0.6756294],[1.8465,31.9642906,0.2082427],[2.6217533,32.3358516,0.0209637],[3.3970066,32.72,0.0]]],
  [[[0.018,39.6188895,0.9927087],[0.027,39.6228378,0.9890485],[0.56,39.8609698,0.7594928],[0.92,39.9803695,0.5984262]],
   [[0.56,39.6909698,0.7594928],[1.9595,40.55,0.1857206],[2.5610594,40.8701135,0.0383699],[3.1626188,41.2010047,0.0]]],
  [[[0.018,47.2225153,0.9933491],[0.027,47.2272729,0.9900115],[0.63,47.5460345,0.7528859],[0.99,47.6049113,0.6058795]],
   [[0.63,47.3760345,0.7528859],[2.04015,47.9827,0.2179383]]],
]
// Margin flare at the same seven transverse stations as the roof grid.
const flare=[
  [0,0,8,85,280,581,1000],[0,0,3,24,120,443,1000],
  [0,0,11,70,226,525,1000],[0,0,17,88,240,533,1000],
  [0,0,13,73,213,580,1000],[0,0,8,65,226,510,1000]
]
const outward=[.227,.198,.309,.240,.193,.208]
const stops=[0,.4,.6,.75,.85,.93,1],sample=[0,2,4,6,8,10,13]
const K=Math.tan(Math.PI/8),deg=Math.PI/180
// Pairs per slope, heads per wing, terminal plan angles (square, round),
// rake, tip roll, correction to the last bay in mm. The two yaw series
// follow Wang et al. (2024). Actual counts and the roll use photo checks.
const rows=[
  [52,11,20.49,21.53,.307,14, 2],
  [47,11,20.82,21.88,.309,14, 9],
  [43,11,21.26,22.12,.232,12, 0],
  [41,12,20.39,21.53,.358,12,-15],
  [39, 9,20.92,22.09,.350,12.83,10],
  [36, 8,21.29,22.25,.308,13,14]
]
function curve(v){
  const s=v.slice(1).map((y,i)=>(y-v[i])/(stops[i+1]-stops[i]))
  const m=[0,...s.slice(1).map((a,i)=>a*s[i]>0?2*a*s[i]/(a+s[i]):0),s.at(-1)]
  return u=>{
    let i=0
    while(i<5&&u>stops[i+1])i++
    const d=stops[i+1]-stops[i],f=Math.min(1,Math.max(0,(u-stops[i])/d))
    return (v[i]+(v[i+1]-v[i])*f*f*(3-2*f)+d*f*(1-f)*((1-f)*m[i]-f*m[i+1]))*.001
  }
}

// Raise the short outer end only. The east porch photo places the
// square head 0.95 bay below the antefix centre, the round one 1.32.
// The latter and the inner bearing were already within the image error.
// This is an inferred correction in metres, not a measured dimension.
export const porchSeat=.09
// Fit the return on the straight run only. Preserve the mitred
// corners and their pitched seats at the outer control stations.
export function porchNose(u){
  const x=Math.max(0,Math.min(1,(Math.abs(u)-.40)/.35))
  return .045*(1-x*x*(3-2*x))
}
const cache=[]
export function rafterLayout(level,courses){
  if(cache[level])return cache[level]
  const [,R,,profile]=courses[level],lift=curve(sample.map(i=>profile[i])),lip=curve(flare[level])
  const [count,wing,square,round,rake,roll,pitch]=rows[level],half=(count-1)/2
  // The supplied fifth slope includes a central pair. Keep its 18
  // source intervals for matching the two GLBs. The visible row has
  // 18 pairs on each side, centred either side of the axis.
  const sourceHalf=level===5?18:half
  const width=R*K-.305
  const [fly,timber]=cuts[level],buckets=[[],[]]
  const tail=timber.at(-1)[0],height=[.097,.104,.106,.016]
  // The radius test below matches a complete wire section even when
  // the decimator removed a side face or split its UV coordinates.
  for(let j=0;j<=half;j++){
    const ratio=1-j/sourceHalf,fan=Math.max(0,1-j/wing)
    const oldSlope=ratio*(.30+.70*ratio**.52)*K
    function position([d,y,fall],base){
      const u=base/((R-d)*K),z=R-d+outward[level]*fall*lip(u)
      return [u*K*z,y+lift(u)*fall,z]
    }
    const original=q=>position(q,ratio*width-oldSlope*q[0])
    // Resample the entire roof curve, including the purlin seat. Solving
    // for x in the flared section avoids lowering the outer rafters.
    function atX(q,x){
      let a=x,v
      for(let i=0;i<5;i++){
        v=position(q,a)
        a+=x-v[0]
      }
      return [x,v[1],v[2]]
    }
    const old=original(fly[0])
    // Ease the outer spacing back into the straight run.
    // Thirteen measured centres in e2 constrain a broader middle
    // interval. Smooth both ends so the next bay has no spacing jump.
    const offset=level===2?fan*fan*(.045*(3-2*fan)+.96*(1-fan)**2):-pitch*.001*j*fan*fan
    // Twenty central heads and eight on each wing. At the corner
    // the rolled end centre is 8.5 mm outside the top edge on plan.
    // Photo observations and survey limits in docs/fifth-eave.md.
    const station=half-j
    // Spread the last two heads slightly to clear the section at
    // radius 10.55 m. Hold both the straight row and the end point.
    const ease=.10*fan**4*(1-fan)
    const top=fan?2.5175+fan*(2.259+.0675*fan)-ease:.265*station
    const start=atX(fly[0],level===5?top:old[0]+offset)
    function along(q,origin,slope){
      let z=original(q)[2],p
      for(let k=0;k<3;k++){
        p=atX(q,origin[0]-(origin[2]-z)*slope)
        z=p[2]
      }
      return p
    }
    const f=Math.tan(square*deg)*fan
    const toe=along(timber[0],start,f)
    // Long porch tails have to fit a narrower octagon. Enforce a
    // minimum heel spacing, rather than intersect neighbouring shafts.
    const lastX=width-K*tail+.012
    const slope=Math.max(Math.tan(round*deg)*fan,
      level===5?0:(toe[0]-lastX+.14*j)/(toe[2]-R+tail))
    const seat=along(timber[1],toe,slope)
    if(level===5){
      // Follow the same plan axis to the first inner purlin, 663.3 mm
      // further in and 304.3 mm up (Xiao, Table 17). The public streams
      // omit different vertices on its dressed edge.
      const radius=9.63655,source=original([R-radius,0,.037])
      const X=toe[0]-(toe[2]-source[2])*slope
      const x=ratio*width-oldSlope*(R-radius)
      // Beyond the first bearing the old hip cuts fix the other end.
      // Interpolate the lateral correction over the intervening purlins.
      const stop=Math.max(1.4,x/K+.155/Math.sin(Math.PI/8)+.08)
      const landing={x:source[0],dx:X-source[0],stop,centre:x}
      const bearings=buckets.bearings??=[]
      for(let k=Math.floor((landing.x-.072)*5);k<=Math.floor((landing.x+.072)*5);k++)
        (bearings[k]??=[]).push(landing)
    }
    const yaw=Math.atan2(toe[0]-seat[0],toe[2]-seat[2])
    for(const kind of [0,1]){
      const rings=kind?timber:fly
      const project=(q,i)=>{
        if(!kind)return i===0?start:i<3?along(q,start,f):along(q,toe,slope)
        if(i===0)return toe
        if(i===1)return seat
        return along(q,toe,slope)
      }
      const was=rings.map(original),now=rings.map(project)
      for(let i=0;i<rings.length;i++){
        const [x,y,z]=was[i],v=now[i],h=kind?0:height[i]
        const w=i===0?.093:i===3?.092:.101
        const a=kind?Math.atan2(was[0][0]-was[1][0],was[0][2]-was[1][2]):Math.atan(oldSlope)
        const b=kind?yaw:Math.atan(f)
        const section={i,station:half-j,x,y:y-h/2,z,X:v[0],Y:v[1]-h/2+(!kind&&level===0&&i<2?porchSeat:0),Z:v[2]+(!kind&&level===0&&i<2?porchNose(ratio):0),sin:Math.sin(b-a),cos:Math.cos(b-a),
          radius:kind?.061**2:(h*h+w*w)/4,roll:roll*deg*fan,rake:rake*fan}
        for(let k=Math.floor((x-.078)*5);k<=Math.floor((x+.078)*5);k++)
          (buckets[kind][k]??=[]).push(section)
      }
    }
  }
  return cache[level]=buckets
}

// Sweep of the first roof purlin above the fifth eave in metres.
export function purlinRise(x){
  if(x<1.99)return x*.004/1.99
  if(x<3.01)return .004+(x-1.99)*.006/1.02
  if(x<3.53)return .010+(x-3.01)*.006/.52
  return .016+(Math.min(x,4.1)-3.53)*.011/.57
}
