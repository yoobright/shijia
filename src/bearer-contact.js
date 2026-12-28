import {courses} from './infill-geometry.js'

// c3 and beam, the two outer-column arms on each face. In the source
// bearer profile the projecting head starts 15 mm above its socket.
// Match the cross arm's underside, leaving the end and the block fixed.
const heads=[
  {x:1.899, w:.1600, z:11.838500, seat:31.243689},
  {x:1.8245,w:.1697, z:10.299858, seat:47.218100}
]
const near=(a,b)=>Math.abs(a-b)<.00002
const run=.109,rise=.091,len=Math.hypot(run,rise)

// Porch, e1, e2 and beam: the wall arm has its own narrow shelf ahead
// of the horizontal boarding. In both LODs the arm stops at 85.5 mm
// while the sole above reaches 95–95.6 mm. Allow a modest exposed edge
// (inferred, not surveyed). Move the whole front including the underside
// roll. Keep the 2 mm vertical engagement and the hip sets unchanged.
function fitWallArms(p,min,max){
  if(min.x>=0||max.x<=0)return
  const level=courses.find(({base})=>near(min.y,base))
  if(!level)return
  const {base,r}=level
  for(let i=0;i<p.count;i++){
    if(!near(p.getZ(i),r+.0855)||Math.abs(p.getX(i))>3.26)continue
    const h=p.getY(i)-base
    if(h>=.19&&h<=1.17)p.setZ(i,r+.108)
  }
}

export function fitBearerContact(g,m){
  if(m!==31&&m?.name!=='timber_wood31')return
  if(!g.boundingBox)g.computeBoundingBox()
  const {position:p,normal:n,tangent:t}=g.attributes
  const {min,max}=g.boundingBox
  fitWallArms(p,min,max)
  for(const {x,w,z,seat} of heads){
    if(min.y>seat||max.y<seat+.091||max.x<x||min.x>-x||max.z<z+.328)continue
    for(let i=0;i<p.count;i++){
      const y=p.getY(i)
      if(!near(y,seat+.015)&&!near(y,seat+rise))continue
      if(!near(Math.abs(Math.abs(p.getX(i))-x),w/2))continue
      const v=p.getZ(i)-z
      if(near(y,seat+.015)&&(near(v,-.260)||near(v,.220)))p.setY(i,seat)
      else if(!near(y,seat+rise)||!near(v,.329))continue
      // Only the slant changes pitch. Preserve the end grain and sides.
      if(n&&n.getY(i)<-.8&&n.getZ(i)>.56&&n.getZ(i)<.59){
        n.setXYZ(i,0,-run/len,rise/len)
        if(t)t.setXYZW(i,0,rise/len,run/len,t.getW(i))
      }
    }
  }
}
