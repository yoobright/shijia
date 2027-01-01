import {BufferAttribute,BufferGeometry,Quaternion,Vector3} from 'three'
import {remove,replaceStock} from './paired-seats.js'

// A strap is an octagonal rod with separate vertices for the end, faces
// and UV seams. In the packed model several plaques can share the same
// iron primitive. Find the two actual rings before touching a vertex.
const fitted=new WeakSet()
function seat(g,oldEnd,newEnd,setback=0,otherEnd=null){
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
  const from=otherEnd??fixed
  const rotation=new Quaternion().setFromUnitVectors(
    oldEnd.clone().sub(fixed).normalize(),newEnd.clone().sub(from).normalize())
  for(let i=0;i<p.count;i++){
    const moving=near(i,oldEnd)
    if(!moving&&!near(i,fixed))continue
    v.sub(moving?oldEnd:fixed).applyQuaternion(rotation).add(moving?newEnd:from)
    p.setXYZ(i,v.x,v.y,v.z)
    v.fromBufferAttribute(n,i).applyQuaternion(rotation)
    n.setXYZ(i,v.x,v.y,v.z)
  }
  return true
}

// b3 and c3 show a slight change of direction and an open eye in the
// right stay. e3 resolves only the loop by the left edge of the sign.
// Keep one closed rod on each side, sharing the original iron batch.
// Eye radii and the unseen backs are estimates at the image resolution.
function upperStay(hand){
  const start=new Vector3(hand*.826,30.508,12.159)
  const axis=new Vector3(hand*1.844,30.783,11.498).sub(start)
  const len=axis.length()
  axis.normalize()
  const side=new Vector3(-axis.z,0,axis.x).normalize()
  const up=side.clone().cross(axis)
  const pos=[],faces=[],uv=[],color=[]
  const radius=.005
  let last
  // Each section consists of the upper and lower halves of the same
  // octagon. At the eye they separate, with a real transverse hole.
  function row(s,bent=0,half=radius,opening=0){
    const tip=start.clone().addScaledVector(axis,s).addScaledVector(up,-bent)
    const section=[]
    for(let i=0;i<10;i++){
      if(!opening&&(i===5||i===9)){section.push(section[i===5?4:0]);continue}
      const theta=(i<5?i:i-1)*Math.PI/4
      const y=half*Math.sin(theta)+(i<5?opening:-opening)
      const p=tip.clone().addScaledVector(up,y).addScaledVector(side,radius*Math.cos(theta))
      section.push(pos.length/3)
      pos.push(p.x,p.y,p.z)
      uv.push(s,(i<5?i:i-1)*.125)
      const v=Math.round(177+32*Math.sin(theta))
      color.push(v,v,v,255)
    }
    if(last){
      const join=(i,j,inside=false)=>{
        const a=last[i],b=section[i],c=section[j],d=last[j]
        if(inside&&a===last[9-i]&&b===section[9-i])return
        faces.push(a,b,c,a,c,d)
      }
      for(let i=0;i<4;i++){join(i,i+1);join(5+i,6+i)}
      join(4,0,true)
      join(9,5,true)
    }else{
      const r=[...section.slice(0,5),...section.slice(6,9)]
      for(let i=1;i<7;i++)faces.push(r[0],r[i],r[i+1])
    }
    last=section
  }
  function eye(f,drop,run,lift){
    const s=f*len
    row(s-run-.013,drop)
    row(s-run,drop,.009)
    for(const t of [-.66,0,.66])row(s+t*run,drop,.0085,lift*Math.sqrt(1-t*t))
    row(s+run,drop,.009)
    row(s+run+.013,drop)
  }
  row(0)
  row(.066)
  if(hand>0){
    eye(.149,.005,.013,.008)
    eye(.615,.024,.014,.009)
  }else eye(.184,.033,.017,.011)
  row(len-.086)
  row(len)
  const end=[...last.slice(0,5),...last.slice(6,9)]
  for(let i=1;i<7;i++)faces.push(end[0],end[i+1],end[i])
  const g=new BufferGeometry()
  g.setAttribute('position',new BufferAttribute(new Float32Array(pos),3))
  g.setAttribute('uv',new BufferAttribute(new Float32Array(uv),2))
  g.setAttribute('color',new BufferAttribute(new Uint8Array(color),4,true))
  g.setIndex(faces)
  g.computeVertexNormals()
  return g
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
  // Third storey, south. In b3 and c3 the upper side stays rise to
  // the second arm. In e3 the lower pair end at the edge below the
  // mural. Keep both pairs distinct from the two vertical hangers.
  const upper=[]
  if(min.y<30.37&&max.y>29.58)for(const hand of [-1,1]){
    const point=(x,y,z)=>new Vector3(hand*x,y,z)
    const a=point(.842,30.3661,11.9833),b=point(1.648,29.950,10.8235)
    const vertex=new Vector3()
    if(remove(g,(x,y,z)=>{
      vertex.set(x,y,z)
      return vertex.distanceToSquared(a)<.009**2||vertex.distanceToSquared(b)<.009**2
    })){
      upper.push(upperStay(hand))
      changed=true
    }
    if(seat(g,point(1.420,29.813,10.7295),point(1.267,30.003,10.820),
            0,point(.826,29.635,11.213)))changed=true
  }
  if(upper.length)replaceStock(g,...upper)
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
