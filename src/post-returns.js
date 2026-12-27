import {courses} from './infill-geometry.js'

// Projected widths measured against the neighbouring shaft in e0,
// corner/e2, e3/b3 and e4/wing4. These estimates locate the exposed
// ends only. The first clear storey is hidden behind the porch roof,
// and e5 cuts off the ends, so leave those two returns alone.
const reach=[.765,0,.652,.562,.584,0]
// e2, e3/b3, e4 and beam/e5 show a longer roll below the flat seat.
// Do not change the diameter, the post axis or the bearing elevation.
const roll=[1,1,1.24,1.16,1.17,1.25]
const K=Math.SQRT2-1
const fitted=new WeakSet()
const near=(a,b)=>Math.abs(a-b)<.0001

function shoulders({position:p,normal:n,tangent:t},head,scale){
  // In the compact model a mix of the cap and the 6 mm ring survives.
  // The lintels in that batch also reach head, even if a whole post stops
  // short. Check for the three complete 32-sided caps, ignoring lintels.
  let atSeat=0
  for(let i=0;i<p.count;i++){
    if(near(p.getY(i),head)&&(!n||n.getY(i)>.9))atSeat++
  }
  const compact=atSeat<3*32
  let changed=false
  for(let i=0;i<p.count;i++){
    const drop=head-p.getY(i)
    if(compact&&near(drop,.006)){
      p.setY(i,head)
      changed=true
      continue
    }
    if(scale===1)continue
    // The compact mesh also holds the straight lintels. Match just the
    // turning rings, including the duplicates along the UV seam.
    if(!near(drop,.006)&&!near(drop,.021)&&!near(drop,.048)&&!near(drop,.085)&&!near(drop,.150))continue
    p.setY(i,head-drop*scale)
    if(n){
      const x=n.getX(i),y=n.getY(i)/scale,z=n.getZ(i)
      const len=Math.hypot(x,y,z)
      n.setXYZ(i,x/len,y/len,z/len)
    }
    if(t){
      const x=t.getX(i),y=t.getY(i)*scale,z=t.getZ(i)
      const len=Math.hypot(x,y,z)
      t.setXYZ(i,x/len,y/len,z/len)
    }
    changed=true
  }
  return changed
}

function returns(g,{base,r},length,four){
  const {position:p,uv,normal:n}=g.attributes
  const ends=[],anchors=[]
  const corner=r*K,front=.185*K
  for(let i=0;i<p.count;i++){
    const z=p.getZ(i)-r,x=p.getX(i),y=p.getY(i)
    if(near(y,base)&&near(z,.185)&&n?.getZ(i)>.999)anchors[+(x>0)]=i
    if(!near(y,base-.003)&&!near(y,base-.167))continue
    if(z<.18||z>.532||Math.abs(Math.abs(x)-corner)>.56)continue
    ends.push(i)
  }
  if(ends.length!==(four?60:48))return false
  // Continue each plate straight past the corner. The neighbouring
  // octant supplies the second arm. Its outer face is x+z=.185*sqrt(2)
  // relative to the post, so scribe the root to that plane. Keep the
  // existing 3 mm relief at the top and bottom and the fourth-floor
  // clipped corner. Accept both the raw and fitUpperCorners profiles.
  for(const i of ends){
    const hand=Math.sign(p.getX(i)),x=Math.abs(p.getX(i))-corner,z=p.getZ(i)-r
    let a,b
    if(near(z,.182)){
      a=x<.16?front+.370-.002:length-(four?.032:0)
      b=-.185
    }else if(four&&x>.5&&z<.28){
      a=length
      b=-.153
    }else{
      a=x<.16?front:length
      b=.185
    }
    p.setX(i,hand*(corner+a))
    p.setZ(i,r+b)
  }
  g.computeVertexNormals()
  if(uv){
    // Carry the face grain past the joint at the original texel density.
    // Unwrap the ends and the underside independently of the diagonal.
    const normal=g.attributes.normal
    for(const i of ends){
      const x=p.getX(i),z=p.getZ(i)-r
      const j=anchors[+(x>0)]
      const u=j===undefined?x/2.58:uv.getX(j)+(x-p.getX(j))/2.58
      const v=j===undefined?0:uv.getY(j)
      if(Math.abs(normal.getY(i))>.99)uv.setXY(i,u,v+(z-.185)/1.29)
      else{
        // At the clipped arris X and Z advance at the same rate.
        // Unroll the end from one fixed corner to avoid cancelling them.
        const nx=normal.getX(i),edge=nx*x>0?length:front
        const run=Math.abs(nx)>.01?corner+edge-Math.abs(x)+.185-z:0
        uv.setXY(i,u+Math.sign(x)*run/2.58,v+(base-p.getY(i))/1.29)
      }
    }
    g.computeTangents()
  }
  return true
}

export function fitPostReturns(g,m){
  const name=typeof m==='string'?m:m?.name
  const id=typeof m==='number'?m:name==='post'?22:name==='red'?23:name==='timber_porch29'?29:0
  if((id!==22&&id!==23&&id!==29)||fitted.has(g))return
  fitted.add(g)
  if(!g.boundingBox)g.computeBoundingBox()
  const {min,max}=g.boundingBox
  if(max.x-min.x<6)return
  let changed=false
  for(const [i,level] of courses.entries()){
    const head=level.base-.17
    if(((id===22&&roll[i]>1)||(id===29&&i===0))&&near(max.y,head)&&max.z>level.r+.2){
      changed=shoulders(g.attributes,head,roll[i])
    }else if(id===23&&reach[i]&&min.y<=head+.0001&&max.y>=level.base-.0001){
      if(returns(g,level,reach[i],i===4))changed=true
    }
  }
  if(changed){
    g.computeBoundingBox()
    g.computeBoundingSphere()
  }
}
