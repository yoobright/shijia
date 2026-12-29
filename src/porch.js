import {stock} from './upper-corners.js'

// Liang Sicheng, 副阶斗拱（乙）. At the 135° corner a wall arm passes
// the column to become the projecting arm of the OTHER elevation.
// The first jump has no transverse arm. Only the second has crossed
// linggong. All dimensions in metres. Xiao, tables 5–9 (Chen survey):
// the two jumps together measure .850 normal to the facade. The split,
// the curved ends and the bearing under the raised eaves are estimates.
const r=14.9825,angle=Math.PI/8,c=Math.cos(angle),s=Math.sin(angle)
const cx=r*s/c,base=8.012,first=base+.200,arm=.255,step=arm+.110
const second=first+step,head=second+step,top=head+arm,seat=top+.110
const d1=.505,d2=.850,axis1=d1/c,axis2=d2/c
const side1=d1*Math.SQRT2,side2=d2*Math.SQRT2
const axial=.180,side=.170,wing=.184
const at=(u,v)=>[cx+c*u+s*v,r-s*u+c*v]
const axis=v=>at(0,v)
const done=new WeakSet()
const near=(a,b)=>Math.abs(a-b)<.00002

// Split a horizontal ear around the actual directions of all the
// intersecting timbers. The acute corners left by oblique slots are
// not the four rectangular ears of an orthogonal cross.
function outside(points,a,b,gap){
  const out=[]
  let last=points.at(-1),p=a*last[0]+b*last[1]-gap
  for(const q of points){
    const h=a*q[0]+b*q[1]-gap
    if((h>0)!==(p>0)){
      const f=p/(p-h)
      out.push([last[0]+f*(q[0]-last[0]),last[1]+f*(q[1]-last[1])])
    }
    if(h>0)out.push(q)
    last=q;p=h
  }
  return out
}

function build(g,arms){
  const far=g.userData.sid!=null
  const {wood,timber,finish}=stock(g,{r},false,far)
  function block(origin,dir,y,slots,large=false,skew=0){
    const {polygon}=wood(origin,dir,y,large?212:228,true)
    const h=large?.200:.110,ear=large?.120:.085
    const ring=(l,w)=>[[-l,-w],[l,-w],[l,w],[-l,w]]
    // A skew shoulder is a parallelogram in plan. Its acute edge
    // follows the crossing arm (Wang 31207), not an axis-aligned box.
    const bearing=(l,w)=>ring(l,w).map(([x,z])=>[x-skew*z,z])
    const cap=large?ring(.310,.310):skew?bearing(.218,.14):ring(.140,.150)
    const sole=large?ring(.235,.235):skew?bearing(.155,.088):ring(.095,.105)
    const layer=(shape,z)=>shape.map(([l,w])=>[l,z,w])
    function sides(low,high,ear=false){
      for(let i=0;i<low.length;i++){
        const j=(i+1)%low.length
        // A cut face buried in the matching timber cannot be
        // seen from outside. Retain the outer cheeks and upper rim.
        if(ear&&slots.some(([theta,w])=>{
          const dist=q=>-Math.sin(theta)*q[0]+Math.cos(theta)*q[2]
          return Math.abs(Math.abs(dist(low[i]))-w/2)<1e-7 &&
            Math.abs(dist(low[i])-dist(low[j]))<1e-7
        }))continue
        const end=Math.abs(low[i][0]-low[j][0])<Math.abs(low[i][2]-low[j][2])
        polygon([low[i],high[i],high[j],low[j]],end)
      }
    }
    const foot=layer(sole,0),neck=layer(cap,h-(large?.070:.030)),bed=layer(cap,h)
    if(!large)polygon(foot,false,true) // angle block retains its original lower cap
    if(far&&!large)sides(foot,bed)
    else {sides(foot,neck);sides(neck,bed)}
    polygon(bed.reverse(),false,true)
    if(far&&!large&&slots.length===3&&origin[1]===r)return // inside the wall
    let parts=[cap]
    for(const [theta,width] of slots){
      const a=-Math.sin(theta),b=Math.cos(theta)
      const next=[]
      for(const p of parts)for(const j of [-1,1]){
        const q=outside(p,j*a,j*b,width/2)
        if(q.length>=3)next.push(q)
      }
      parts=next
    }
    for(const part of parts){
      const lid=layer(part,h+ear)
      sides(layer(part,h),lid,true)
      polygon(lid.reverse(),false,true)
    }
  }
  const fork=3*angle
  const centre=(v,y,cross=false)=>block(axis(v),axis(v+1),y,
    cross?[[0,axial],[fork,wing],[-fork,wing]]:[[0,axial]])
  if(arms){
    timber(axis(-.630),axis(axis1+.11),first,axial,arm,.260,202,null,true)
    // The first return sits on the straight run, clear of the roll.
    timber(axis(-.975),axis(axis2+.11),second,axial,arm,.285,203,null,true)
    timber(axis(-.164),axis(1.335),head,axial,arm,.135,180)
  }else{
    block(axis(0),axis(1),base,[[0,axial],[fork,side],[-fork,side]],true)
    for(const y of [first+arm,second+arm])
      block(axis(0),axis(1),y,[[0,axial],[fork,side],[-fork,side]])
    centre(axis1,first+arm)
    centre(axis2,second+arm,true)
    centre(1.117,top)
    timber(axis(.75),axis(1.373),seat,axial,.231,.147,152)
  }
  for(const j of [-1,1]){
    const line=l=>at(j*c*l,s*l)
    const cross=t=>at(j*c*t,axis2-s*t)
    if(arms){
      // The oblique run and the adjacent wall return are one piece.
      // A second pair across the first jump used to hide the red wall.
      timber(line(-.65),line(side1+.248),first,side,arm,.328,189,null,true)
      timber(line(-1.28),line(side2+.308),second,side,arm,.366,174,null,true)
      // The shuatou is a horizontal continuation with the TOP cut
      // back at its end (Wang et al. 31167/8). No sloping lower ang.
      timber(line(-1.27),line(2.044),head,side,.192,0,166,[0,.023,.365,2.76])
    }else{
      for(const [l,y] of [[-.54,first+arm],[-1.134,second+arm]])
        block(line(l),line(l+1),y,[[0,side]])
      block(line(side1),line(side1+1),first+arm,[[0,side]],false,j)
      block(line(side2),line(side2+1),second+arm,[[0,side],[-j*2*angle,wing]],false,j)
      // Wang 31178/9. Each long arm crosses the bisector, returning
      // under the bell on the opposite side. Both share one course.
      timber(cross(-.619),cross(1.828),head,wing,arm,.335,147,null,true)
      // The second skew socket directly above the crossing bears the
      // short supporting timber, bridging the opening to the fascia.
      block(line(side2),line(side2+1),top,[[-j*2*angle,wing]],false,j)
      for(const t of [-.504,.572,1.712])
        block(cross(t),cross(t+1),top,[[0,wing]])
      // Bearing piece under the rising purlin. The soffit rises
      // towards the hip. Do not increase either inter-arm height.
      const {length:L,polygon}=wood(cross(-.642),cross(1.86),seat,160)
      const profile=[[0,.067],[.085,0],[L-.11,0],[L,.023],[L,far?.025:.032],
        [1.87,far?.061:.069],[1.47,.100],[1.055,.161],[.642,.231],[0,.231]]
      const cheek=w=>profile.map(([l,h])=>[l,h,w])
      const lo=cheek(-wing/2),hi=cheek(wing/2)
      polygon([...hi.slice(1),hi[0]]);polygon([lo[1],lo[0],...lo.slice(2).reverse()])
      for(let n=0;n<lo.length;n++){
        const k=(n+1)%lo.length
        polygon([lo[n],lo[k],hi[k],hi[n]],n===3||k===0,true)
      }
    }
  }
  finish()
  // In e0 and se0 the protected undersides retain a trace of red.
  // Use the existing vertex colours. Keep the cut ends and cheeks
  // neutral and do not tint the infill behind them.
  if(arms){
    const {position:p,normal:n,color}=g.attributes
    for(let i=0;i<p.count;i++){
      const y=p.getY(i)
      if(n.getY(i)>-.96||(!near(y,head)&&!near(y,second)))continue
      const x=p.getX(i)-cx,z=p.getZ(i)-r
      if(Math.abs(c*x-s*z)<.12||s*x+c*z>.62)continue
      const a=color.getX(i),mix=near(y,head)?1:.51
      color.setXYZ(i,Math.min(1,a*(1+.68*mix)),a*(1-.56*mix),a*(1-.59*mix))
    }
  }
}

// The small blocks' old bottom caps and one axial nose are part of a
// shared storey-wide batch. Keep its other bays and the base at 8.012.
function trimUnderside(g){
  const p=g.attributes.position,ix=g.index.array,keep=[]
  for(let i=0;i<ix.length;i+=3){
    const a=ix[i],x=p.getX(a)-cx,z=p.getZ(a)-r,y=p.getY(a)
    if(y>8.48&&y<9.43&&Math.abs(c*x-s*z)<1.65&&s*x+c*z>.08)continue
    keep.push(a,ix[i+1],ix[i+2])
  }
  if(keep.length!==ix.length)g.setIndex(keep)
}

export function fitPorch(g,m){
  const id=typeof m==='number'?m:m?.name==='timber_wood31'?31:m?.name==='cedar_wood32'?32:m?.name==='puzuoUnder'?133:0
  if((id!==31&&id!==32&&id!==133)||done.has(g))return
  if(!g.boundingBox)g.computeBoundingBox()
  const {min,max}=g.boundingBox
  if(max.z<14.7||min.y>8.43||min.y<8)return
  done.add(g)
  if(id===133)trimUnderside(g)
  else if(min.x>4&&min.z>14.1&&max.y<9.7&&near(min.y,id===31?base:8.235))
    build(g,id===32)
  else if(id===31&&near(min.y,8.012)&&min.x<0&&min.z>14.7){
    const p=g.attributes.position
    for(let i=0;i<p.count;i++)
      if(Math.abs(p.getZ(i)-15.068)<.0002&&p.getY(i)<8.84)p.setZ(i,15.095)
    g.computeBoundingBox()
    g.computeBoundingSphere()
  }
}
