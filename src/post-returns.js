import {courses} from './infill-geometry.js'

import {lapPlates} from './plate-joints.js'

// e2, e3/b3, e4 and beam/e5 show a longer roll below the flat seat.
// Do not change the diameter, the post axis or the bearing elevation.
const roll=[1,1,1.24,1.16,1.17,1.25]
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

export function fitPostReturns(g,m){
  const name=typeof m==='string'?m:m?.name
  const id=typeof m==='number'?m:name==='post'?22:name==='red'?23:name==='timber_porch29'?29:0
  if((id!==22&&id!==23&&id!==29)||fitted.has(g))return
  fitted.add(g)
  if(!g.boundingBox)g.computeBoundingBox()
  const {min,max}=g.boundingBox
  if(max.x-min.x<6)return
  let changed=id===23&&lapPlates(g)
  if(id!==23)for(const [i,level] of courses.entries()){
    const head=level.base-.17
    if(((id===22&&roll[i]>1)||(id===29&&i===0))&&near(max.y,head)&&max.z>level.r+.2){
      changed=shoulders(g.attributes,head,roll[i])
    }
  }
  if(changed){
    g.computeBoundingBox()
    g.computeBoundingSphere()
  }
}
