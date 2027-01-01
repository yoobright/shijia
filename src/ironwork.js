import {fitCrown} from './spire-crown.js'
import {BufferAttribute,Vector3} from 'three'

// L6 has two layouts. In the resident mesh the crown and the bowl share
// batches. In the source model the cap, bowl and upper jewels are separate.
// Both layouts meet the same collar on the roof of the canopy.
const ids={iron:52,bronze:54,patina:53,black:68}
const fitted=new WeakMap()
// Liang records sixteen meridians in the bowl and eighteen petals in
// its supporting lotus. Neither number establishes the wheel pattern.
// Phase of the waist fasteners estimated from the south-west photograph.
const tau=2*Math.PI, bays=18, step=tau/bays
const ribs=16,phase=-6.13*tau/360
const at=(a,y,r,t=0)=>[r*Math.sin(a)+t*Math.cos(a),y,r*Math.cos(a)-t*Math.sin(a)]
const bands=Array.from({length:5},(_,i)=>[58.802+.304*i,1.08-.031*i])
// Stations through the broad waist, then into the shoulder under the spokes.
const vessel=[
  // Start on the iron collar, not inside it. Five panels per half
  // along the same curved profile. Split the turn at the top once.
  [56.711,1.0356],[56.87,1.1047],[57.034,1.1606],[57.203,1.2021],
  [57.375,1.2283],[57.549,1.238],[57.78687,1.22354],[58.02104,1.17919],
  [58.24564,1.09994],[58.4529,.98209],[58.54547,.90730],[58.626,.819]
]
// Two asymmetric repairs visible in the SW ironwork crop. The one
// above the waist and its high neighbour stop at different meridians.
// Estimate their extent from the ribs. Leave the slots open behind.
const repairBay=ribs-2, repairTop=57.934
const slope=vessel.map((_,i)=>{
  const a=vessel[Math.max(i-1,0)],b=vessel[Math.min(i+1,vessel.length-1)]
  return (b[1]-a[1])/(b[0]-a[0])
})

function mesh(g){
  // The resident overview has two arcs per plate. The streamed close-up
  // and full source model use four. Both share ribs, openings and UV seams.
  const arcs=g.userData.chunk==='L6-spire'?2:4
  const points=[],normal=[],uv=[],color=[],indices=[]
  function add(p,n,u,v,tone){
    points.push(...p)
    normal.push(...n)
    uv.push(u,v)
    const c=Math.round(255*tone)
    color.push(c,c,c,255)
    return points.length/3-1
  }
  function quad(a,b,c,d){indices.push(a,b,d,b,c,d)}
  // Join two rings with independent normals at a folded edge. The textures
  // stop inside the atlas border so the mip filter cannot nick a seam.
  function skin(lo,hi,panel,light,da,db,v0=0,v1=1){
    const [y,r]=lo,[z,s]=hi,dy=z-y,dr=s-r
    // Share vertices all the way around a plain rim. Only break the
    // pierced surface where adjacent plates need independent atlas UVs.
    const bowl=y<58.70,parts=bowl?ribs:bays,start=bowl?phase:0
    const segments=arcs*parts,count=panel?parts:1,steps=segments/count
    function direction(d){
      const up=d===undefined?-dr:-d,radial=d===undefined?dy:1
      const k=1/Math.hypot(up,radial)
      return [up*k,radial*k]
    }
    const low=direction(da),high=direction(db)
    for(let i=0;i<count;i++){
      const j=panel?panel(i):0
      const repair=panel&&bowl&&i===repairBay
      if(repair&&y===vessel[5][0])continue
      if(panel&&bowl&&i===repairBay+1&&y>=vessel[8][0])continue
      const trim=repair&&y===vessel[6][0]?(repairTop-y)/dy:0
      const tone=light*(1-.045*(j%4))
      const v=(Math.floor(j/2)+.5)/4
      for(let k=0;k<=steps;k++){
        const a=start+tau*(i*steps+k)/segments,u=((j%2)+.02+.96*k/steps)/2
        const n=add(at(a,y+dy*trim,r+dr*trim),at(a,...low),u,v+.116-.232*(trim||v0),tone)
        add(at(a,z,s),at(a,...high),u,v+.116-.232*v1,tone)
        if(k)quad(n-2,n,n+1,n-1)
      }
    }
  }
  function facet(a,b,c,d,tone){
    const n=new Vector3().subVectors(new Vector3(...b),new Vector3(...a))
      .cross(new Vector3().subVectors(new Vector3(...c),new Vector3(...a))).normalize().toArray()
    const i=add(a,n,0,0,tone)
    add(b,n,1,0,tone);add(c,n,1,1,tone)
    if(d){add(d,n,0,1,tone);quad(i,i+1,i+2,i+3)}
    else indices.push(i,i+1,i+2)
  }
  // A thin square-section strap, radial stays and wrought cross ties.
  function bar(p,q,w,tone){
    const a=new Vector3(...p),b=new Vector3(...q),t=b.clone().sub(a).normalize()
    const x=new Vector3(0,1,0)
    if(Math.abs(t.y)>.95)x.set(1,0,0)
    x.cross(t).setLength(w/2)
    const y=t.clone().cross(x)
    function ring(o){
      return [x,y,x.clone().negate(),y.clone().negate()].map(v=>o.clone().add(v).toArray())
    }
    const u=ring(a),v=ring(b)
    for(let i=0;i<4;i++){
      const k=(i+1)%4
      facet(u[i],u[k],v[k],v[i],tone)
    }
  }
  function finish(){
    for(const key of Object.keys(g.attributes))g.deleteAttribute(key)
    g.setAttribute('position',new BufferAttribute(new Float32Array(points),3))
    g.setAttribute('normal',new BufferAttribute(new Float32Array(normal),3))
    g.setAttribute('color',new BufferAttribute(new Uint8Array(color),4,true))
    g.setAttribute('uv',new BufferAttribute(new Float32Array(uv),2))
    g.setIndex(indices)
  }
  return {skin,facet,bar,finish}
}

function panels(g){
  const {skin,finish}=mesh(g)
  // Rosettes under the canopy. Mixed diaper and scrolling cutwork below.
  const motifs=[[5,4,3,5],[0,2,4,7],[3,6,0,7],[4,5,4,4],[4,2,5,1]]
  bands.forEach(([y,r],i)=>{
    skin([y,r],[y+.21,r-.007],k=>motifs[i][k%4],i===4?.75:.98)
  })
  const field=[6,2,1,0,3,6,7,0,3,2,1,5]
  for(let i=0;i<vessel.length-1;i++){
    const row=Math.min(i,9)
    skin(vessel[i],vessel[i+1],k=>field[(row*3+k*5+Math.floor(k/3))%field.length],
      i===0?.69:i>8?.97:.91,slope[i],slope[i+1],i===10?.5:0,i===9?.5:1)
  }
  finish()
}

function frame(g){
  const {skin,bar,facet,finish}=mesh(g)
  function rim(y,r,h,w,tone){
    const a=[y-h/2,r-w],b=[y-h/2,r],c=[y+h/2,r],d=[y+h/2,r-w]
    skin(a,b,null,tone*.51);skin(b,c,null,tone);skin(c,d,null,tone)
  }
  // Keep the repair in the solid iron batch. Four slightly uneven laths
  // seat under both meridians. The narrow transverse ties span the gaps.
  const steps=g.userData.chunk==='L6-spire'?2:4
  function repair(bay,levels,gap){
    function plate(u,h,d=0){
      const j=vessel.findIndex(([y])=>y>=h)
      const [y,r]=vessel[j-1],[z,s]=vessel[j]
      const angle=phase+tau*(bay+u)/ribs
      return at(angle,h,r+(s-r)*(h-y)/(z-y)+.004+d)
    }
    for(let i=0;i<4;i++){
      const lo=levels[i],hi=levels[i+1]-(i===3?0:gap)
      for(let k=0;k<steps;k++){
        const a=k/steps,b=(k+1)/steps
        facet(plate(a,lo),plate(b,lo),plate(b,hi),plate(a,hi),.87)
        // Fold back the exposed edges. The first sits on the lower seam.
        if(i)facet(plate(a,lo,-.007),plate(b,lo,-.007),plate(b,lo),plate(a,lo),.51)
      }
    }
    if(bay!==repairBay)return
    // The short ties alternate across the three gaps. Anchor their
    // turned ends in the chords of the laths at each mesh resolution.
    for(const [u,i] of [[.30,0],[.69,1],[.30,2]]){
      function strap(v,dh,d){
        const k=Math.floor(v*steps),h=levels[i+1]+dh
        const a=plate(k/steps,h,d),b=plate((k+1)/steps,h,d)
        return a.map((x,j)=>x+(b[j]-x)*(v*steps-k))
      }
      let prev
      for(const [h,d] of [[-.048,-.003],[-.04,.006],[.024,.006],[.032,-.003]]){
        const pair=[strap(u-.082,h,d),strap(u+.082,h,d)]
        if(prev)facet(...prev,pair[1],pair[0],.92)
        prev=pair
      }
    }
  }
  repair(repairBay,[57.566,57.661,57.755,57.849,repairTop+.002],.014)
  repair(repairBay+1,[vessel[8][0],58.345,58.4529,58.54547,58.607],.018)
  // Hollow wheel edges and radial stays, with daylight all the way through
  // the four gaps. No horizontal disk or opaque sleeve between bands.
  // Liang records a square, 100 mm iron mast. Continue the lower
  // tenon from the top frame, clear both lotus caps and stop on the
  // underside of the solid canopy. The split follows the storey joint.
  const corners=[[-.05,.05],[.05,.05],[.05,-.05],[-.05,-.05]]
  const pts=y=>corners.map(([x,z])=>[x,y,z])
  const foot=pts(53.17),head=pts(60.312752)
  for(let i=0;i<4;i++){
    const j=(i+1)%4
    facet(foot[i],foot[j],head[j],head[i],.42)
  }
  facet(...foot.reverse(),.28)
  facet(...head,.41)
  bands.forEach(([y,r],i)=>{
    rim(y+.004,r+.006,.016,.035,.79)
    rim(y+.206,r,.014,.029,.91)
    for(let j=0;j<9;j++){
      const a=2*j*step
      const seat=.05/Math.max(Math.abs(Math.cos(a)),Math.abs(Math.sin(a)))
      bar(at(a,y+.013,seat),at(a,y+.013,r-.013),.029,.47)
      if(i===0)bar(at(a,y+.009,.38),at(a+step*2,y+.009,r-.014),.021,.41)
      if(i<4)bar(at(a,y+.204,r-.019),at(a,y+.318,r-.047),.024,.55)
      else bar(at(a,y+.19,r-.02),at(a,60.39,r-.02),.029,.68)
      if(!i)bar(at(a,58.611,.782),at(a,y+.012,.851),.035,.61)
    }
  })
  rim(60.337,1.017,.053,.045,.83)
  rim(58.61,.839,.046,.071,.79)
  rim(57.549,1.253,.051,.029,.95)
  rim(56.731,1.065,.04,.046,.77)
  // Narrow cast meridians, following the changing pitch of the shoulder.
  for(let j=0;j<ribs;j++){
    const a=phase+tau*j/ribs
    for(let i=1;i<vessel.length;i++){
      const [y,r]=vessel[i-1],[z,s]=vessel[i]
      const section=(h,r)=>[at(a,h,r-.003,-.024),at(a,h,r+.012,-.013),
        at(a,h,r+.012,.013),at(a,h,r-.003,.024)]
      const b=section(y,r),t=section(z,s)
      for(let k=0;k<3;k++)facet(b[k],b[k+1],t[k+1],t[k],k===1?.97:.76)
    }
  }
  for(let j=0;j<bays;j++){
    const a=step*j
    // The cap overhangs the top band. Leaf points hang from the rim.
    const u=at(a,60.356,1.019,-.126),v=at(a,60.356,1.019,.126)
    const l=at(a,60.294,1.026,-.065),r=at(a,60.294,1.026,.065)
    facet(l,r,v,u,.92)
    facet(l,at(a,60.239,1.033),r,null,.88)
  }
  finish()
}

export function fitIronwork(g,m){
  const id=typeof m==='number'?m:ids[m?.name]
  if(!id)return
  if(fitted.has(g))return fitted.get(g)
  if(!g.boundingBox)g.computeBoundingBox()
  const {min,max}=g.boundingBox
  if(min.y>60.36){
    if(!fitCrown(g,id,false))return
    fitted.set(g,'crown')
    return 'crown'
  }
  if(min.y<56.55||max.y<58.5||max.x<.98)return
  let role
  if(id===53){panels(g);role='pierced'}
  else if(id===68){frame(g);role='stays'}
  else{
    // Keep the cap under the three pierced half wheels. The drum, rods
    // and old solid wheels are replaced by the other two existing batches.
    const p=g.attributes.position,idx=g.index.array,keep=[]
    for(let k=0;k<idx.length;k+=3){
      const a=idx[k],b=idx[k+1],c=idx[k+2]
      if(Math.min(p.getY(a),p.getY(b),p.getY(c))>=60.25)keep.push(a,b,c)
    }
    for(let i=0;i<p.count;i++){
      const y=p.getY(i)
      if(y<60.25||y>60.68)continue
      const x=p.getX(i),z=p.getZ(i),r=Math.hypot(x,z)
      if(r>.14){
        const s=1-.094*(r-.14)/r
        p.setXYZ(i,x*s,y+Math.max(0,60.36-y)*.55,z*s)
      }
    }
    g.setIndex(keep)
    if(max.y>65.)fitCrown(g,id,true)
    role='canopy'
  }
  g.computeBoundingBox()
  g.computeBoundingSphere()
  fitted.set(g,role)
  return role
}
