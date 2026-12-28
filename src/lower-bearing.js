import {BufferGeometry} from 'three'
import {sideSlots} from './mid-bearing.js'
import {stock,append,carveCrossArm} from './upper-corners.js'

const fitted=new WeakSet()
const near=(a,b)=>Math.abs(a-b)<.000012
const porch=14.9825,first=11.5375
// Absolute beds in metres copied from the actual sockets, including the
// two stepped outer intercolumnar sets. The first-floor centre uses a
// thin plate over a cantilever instead, so it has no detached nose.
const heads=[
  [0,.850,8.928235,.083], [2.226,.850,8.930611,.085], [4.215977,.851827,8.946449,.083],
  [2.114,1.795,13.797952,.091]
]
// The overview reduction usually retained the first roll sample (9.8%
// of the height) instead of the flat seat. Use the same height as the
// detail stock. Do not alter the sloped sides of any dou.
const flats=[
  [8.212,.255],[8.234,.249925],[8.492,.163602],
  [8.571305,.255],[8.581118,.249925],[8.719225,.163602],
  [12.731,.255],[13.059,.255],[13.086,.255],[13.414,.255]
]
// A few compact arms lost both corners of the same edge. A height
// adjustment alone would leave a triangular hole across the socket.
function replace(g,cut,extra){
  const ix=g.index.array,keep=[]
  for(let i=0;i<ix.length;i+=3)if(!cut.has(ix[i]))keep.push(ix[i],ix[i+1],ix[i+2])
  g.setIndex(keep)
  append(g,extra)
}
function wall(g,r){
  const {position:p,normal:n,tangent:t}=g.attributes
  const reduced=g.userData.sid!=null
  const cut=reduced&&r===porch?new Set():null
  for(let i=0;i<p.count;i++){
    const z=p.getZ(i)-r,y=p.getY(i)
    if(cut){
      if(near(Math.abs(p.getX(i)),.3)&&near(Math.abs(z),.1275)&&y<8.055)cut.add(i)
      if(Math.abs(p.getX(i))>3.26&&(near(z,-.0845)||near(z,.0855)||near(z,.1125))&&y<8.884)cut.add(i)
    }
    if(z>.58){
      for(const [x,depth,bed,w] of heads){
        if(!near(Math.abs(Math.abs(p.getX(i))-x),w))continue
        if(near(y,bed+.015)&&(near(z,depth-.26)||near(z,depth+.22)))p.setY(i,bed)
        else if(!(near(y,bed+.091)&&near(z,depth+.329)))continue
        // The worn tip stays put. Only the slope below it changes.
        if(n.getY(i)<-.8&&n.getZ(i)>.56&&n.getZ(i)<.59){
          const len=Math.hypot(.109,.091)
          n.setXYZ(i,0,-.109/len,.091/len)
          if(t)t.setXYZW(i,0,.091/len,.109/len,t.getW(i))
        }
      }
    }else if(reduced&&Math.abs(z)<.12){
      for(const [foot,h] of flats)if(near(y,foot+.098*h))p.setY(i,foot)
    }
    // Outer intercolumnar arms were beyond the centre timber's previous
    // correction. Continue their front edge beneath the full sole.
    if(r===porch&&near(z,.0855)&&y<8.884&&Math.abs(p.getX(i))>3.26)p.setZ(i,r+.1125)
  }
  if(!cut?.size)return
  const extra=new BufferGeometry()
  const {timber,finish}=stock(extra,{r},false,true)
  timber([-.3,r],[.3,r],8.012,.255,.042,.015,134,null,true)
  for(const x of [-4.215977,4.215977]){
    for(const [bed,reach] of [[8.492,.49106],[8.719225,.78948]]){
      timber([x-reach,r+.014],[x+reach,r+.014],bed,.197,.163602,.25,161,null,true)
    }
  }
  finish()
  replace(g,cut,extra)
}

// Remaining axial timber samples are at 6.6% or 22.1% of the depth
// of their rolls. Retain the curved tip, flatten only the bearing.
function axial(g){
  const p=g.attributes.position
  for(let i=0;i<p.count;i++){
    const y=p.getY(i)
    for(const [foot,h] of flats){
      if(near(y,foot+.066*h)||near(y,foot+.221*h))p.setY(i,foot)
    }
    if(near(y,8.941755))p.setY(i,8.928235)
    if(near(y,8.959969))p.setY(i,8.946449)
  }
  // Drop the two now-collinear side triangles per flattened second arm.
  const ix=g.index.array,keep=[]
  for(let i=0;i<ix.length;i+=3){
    const a=ix[i],b=ix[i+1],d=ix[i+2]
    if(p.getX(a)===p.getX(b)&&p.getX(a)===p.getX(d)&&
      p.getY(a)===p.getY(b)&&p.getY(a)===p.getY(d))continue
    keep.push(a,b,d)
  }
  g.setIndex(keep)
}

// e1, no1 and Wang et al. (2024), fig. 21. The rear arms run along each
// wall, behind the existing four oblique jumps. Use the axes of the two
// diagonal seats and the neighbouring post profile, not an extra hip set.
function returns(g){
  const extra=new BufferGeometry()
  const {x,timber,dou,finish}=stock(extra,{r:first,width:.168,block:[.2795,.2953,.19,.21]},false,g.userData.sid!=null)
  for(const hand of [-1,1]){
    const at=(t,d)=>hand<0?[x-t,first+d]:[x+(t+d)*Math.SQRT1_2,first+(d-t)*Math.SQRT1_2]
    // Restore the two unblocked ears lost in the compact mesh.
    // The existing sole and neck are turned by sideSlots.
    if(g.userData.sid===158)
      dou(at(.804,.850),at(2,.850),13.36331,.10069,false,true,0,.168,.192,0,hand)
    for(const [origin,u,bed] of [[12.754,.457,13.109],[13.109,.804,13.467]]){
      timber(at(.015,.024),at(u+.105,.024),origin,.168,.255,.255,156)
      // The lower dou takes the 168 mm wall arm 24 mm out from the
      // column line. Above, the backing board (-107 to +77 mm, sid 160)
      // crosses the 192 mm projecting arm. Centre each slot on its timber.
      if(u<.8)dou(at(u,.024),at(2,.024),origin+.253,bed-origin-.253)
      else dou(at(u,-.015),at(2,-.015),origin+.253,bed-origin-.253,false,true,0,.184,.192)
    }
  }
  finish()
  append(g,extra)
}

export function fitLowerBearing(g,m){
  const id=typeof m==='number'?m:m?.name==='timber_wood31'?31:m?.name==='cedar_wood32'?32:m?.name==='puzuoUnder'?133:0
  if((id!==31&&id!==32&&id!==133)||fitted.has(g))return
  if(!g.boundingBox)g.computeBoundingBox()
  const {min,max}=g.boundingBox
  if(id===133&&min.y<13.364&&max.y>13.363&&max.z>12.2){
    sideSlots(g,1)
    fitted.add(g)
  }
  if(max.z<11.4||min.y>12.76||min.y<8)return
  fitted.add(g)
  if(id===31&&near(min.y,12.531)&&min.x>2.7){
    sideSlots(g,1)
    returns(g)
    // The reduced profile retained a sample 13 mm up the roll
    // across the entire bed, leaving the lower arms above their ears.
    if(g.userData.sid===158){
      const p=g.attributes.position
      for(let i=0;i<p.count;i++){
        const y=p.getY(i)
        for(const bed of [13.462,13.466,13.815,13.819]){
          if(near(y,bed+.013052))p.setY(i,bed)
        }
      }
    }
    carveCrossArm(g,first,.934,13.464,.251,.265,.228,.102)
    return
  }
  if(id===31&&min.x<0&&(near(min.y,8.012)||near(min.y,12.531)))wall(g,min.y<10?porch:first)
  else if(id===32&&(g.userData.sid===120||g.userData.sid===157))axial(g)
  else if(id===32&&near(min.y,12.754)&&min.x>2.8)behind(g)
  else return
  g.computeBoundingBox()
  g.computeBoundingSphere()
}

// The rear roll of the projecting arm started ahead of the second seat.
// Carry just that roll back into the wall. The exposed end is unchanged.
function behind(g){
  const p=g.attributes.position
  const cut=g.userData.sid!=null?new Set():null
  for(let i=0;i<p.count;i++){
    if(p.getY(i)<13.46699||p.getY(i)>13.71401)continue
    const x=p.getX(i),z=p.getZ(i),dx=x-first*(Math.SQRT2-1),dz=z-first
    const t=dx<0?-dx:(dx-dz)*Math.SQRT1_2
    const d=dx<0?dz:(dx+dz)*Math.SQRT1_2
    if(!near(Math.abs(t-.804),.096))continue
    if(cut){cut.add(i);continue}
    if(d>.269)continue
    if(dx<0)p.setZ(i,z-.373)
    else p.setXYZ(i,x-.373*Math.SQRT1_2,p.getY(i),z-.373*Math.SQRT1_2)
  }
  // The decimator replaced the flat underside with a diagonal. Recut
  // just these two arms, retaining the existing material and batch.
  if(!cut?.size)return
  const extra=new BufferGeometry()
  const {x,timber,finish}=stock(extra,{r:first},false,true)
  for(const hand of [-1,1]){
    const at=d=>hand<0?[x-.804,first+d]:[x+(.804+d)*Math.SQRT1_2,first+(d-.804)*Math.SQRT1_2]
    timber(at(-.463),at(1.421),13.467,.192,.247,.358,172,null,true)
  }
  finish()
  replace(g,cut,extra)
}
