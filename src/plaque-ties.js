import {Quaternion,Vector3} from 'three'

// A strap is an octagonal rod with separate vertices for the end, faces
// and UV seams. In the packed model several plaques can share the same
// iron primitive. Find the two actual rings before touching a vertex.
const fitted=new WeakSet()
function seat(g,oldEnd,newEnd,setback=0){
  const {position:p,normal:n}=g.attributes
  const v=new Vector3(),indices=g.index.array
  const near=(i,c)=>v.fromBufferAttribute(p,i).distanceToSquared(c)<.03**2
  let opposite
  for(let i=0;i<indices.length&&!opposite;i+=3){
    for(let j=0;j<3;j++){
      if(!near(indices[i+j],oldEnd))continue
      for(let k=0;k<3;k++){
        if(!near(indices[i+k],oldEnd))opposite=v.clone()
      }
      break
    }
  }
  if(!opposite)return false
  // Diametrically opposite vertices cancel even if some edges have
  // more normal or texture splits than their neighbours.
  const lo=opposite.clone(),hi=lo.clone()
  for(let i=0;i<p.count;i++){
    if(!near(i,opposite))continue
    lo.min(v)
    hi.max(v)
  }
  const fixed=lo.add(hi).multiplyScalar(.5)
  if(setback){
    const direction=fixed.clone().sub(oldEnd).normalize()
    newEnd=oldEnd.clone().addScaledVector(direction,setback)
  }
  const rotation=new Quaternion().setFromUnitVectors(
    oldEnd.clone().sub(fixed).normalize(),newEnd.clone().sub(fixed).normalize())
  for(let i=0;i<p.count;i++){
    const moving=near(i,oldEnd)
    if(!moving&&!near(i,fixed))continue
    v.sub(moving?oldEnd:fixed).applyQuaternion(rotation).add(moving?newEnd:fixed)
    p.setXYZ(i,v.x,v.y,v.z)
    v.fromBufferAttribute(n,i).applyQuaternion(rotation)
    n.setXYZ(i,v.x,v.y,v.z)
  }
  return true
}

export function fitPlaqueTies(g,material){
  if((material!==52&&material?.name!=='iron')||fitted.has(g)||!g.index)return
  if(!g.boundingBox)g.computeBoundingBox()
  const {min,max}=g.boundingBox
  if(max.x<-5||min.x>5||max.z<9.8||min.z>16)return
  let changed=false
  const tie=(x,y,z,u,v,w)=>{
    if(y<min.y-.002||y>max.y+.002)return
    for(const side of [-1,1]){
      if(side*x<min.x-.002||side*x>max.x+.002)continue
      if(seat(g,new Vector3(side*x,y,z),new Vector3(side*u,v,w)))changed=true
    }
  }
  // The porch rods clear the outer arm and enter the underside of
  // the frame. The two mirror-image signs each need one new landing.
  tie(4.710,9.137,15.0815,4.710,9.272,15.043)
  // The second storey needs the rising end of the bracket on each
  // side, not the opening between the two tips.
  tie(1.120,22.562,11.867,1.200,22.627,11.867)
  // Fifth storey south. Seat the lower side ties in the backboard.
  // Their former ends passed through the lettering face.
  tie(2.067526,46.551322,10.064695,1.849596,46.458628,9.913077)
  // Seat each upper diagonal on the first solid arm before the
  // purlin. Stay outboard of the steeper, independent main tie.
  tie(1.050,47.605802,10.299850,1.334889,47.510867,10.392785)
  // The backs of the two royal plaques have bevelled sides. A
  // centre inside a bevel still leaves the edge of an oblique cut
  // exposed. Stop all eight vertices inside the backing. Measure
  // each setback along the rod to preserve its direction and diameter.
  // The fourth plaque sits 25 mm off the axis.
  for(const side of [-1,1]){
    const trim=(x,y,z,delta)=>{
      if(y<min.y-.002||y>max.y+.002||x<min.x-.002||x>max.x+.002)return
      if(seat(g,new Vector3(x,y,z),null,delta))changed=true
    }
    trim(.025+side*1.928669,39.439880,11.300193,.116)
    trim(.025+side*1.928669,38.757528,10.663888,.170)
    trim(side*2.067526,47.030822,10.862718,.080)
  }
  if(!changed)return
  g.computeBoundingBox()
  g.computeBoundingSphere()
  fitted.add(g)
}
