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

// Three and five use the same iron scale and the same open eye
// topology. At a change of direction the circular end sections are
// normal to their own stem. Connect the two half rings around the eye.
function eyeStay(start,finish,radius,turn=null){
  const axis=finish.clone().sub(start)
  const len=axis.length()
  axis.normalize()
  const side=new Vector3(-axis.z,0,axis.x).normalize()
  // The eyes read as openings from the front. Set each eye in
  // the plane of the board and lead both stems out of that plane.
  const normal=turn&&new Vector3(0,-s,c)
  const run=turn&&axis.clone().projectOnPlane(normal).normalize()
  const lift=turn&&normal.clone().cross(run)
  const up=side.clone().cross(axis)
  const pos=[],faces=[],uv=[],color=[]
  const forward=turn&&turn.clone().sub(start).normalize()
  const back=turn&&finish.clone().sub(turn).normalize()
  const centre=turn&&turn.clone().sub(start).dot(axis)
  let last
  // Each section consists of the upper and lower halves of the same
  // octagon. At the eye they separate, with a real transverse hole.
  function row(s,bent=0,half=radius,opening=0){
    const tip=start.clone().addScaledVector(axis,s).addScaledVector(up,-bent)
    const vertical=up.clone(),lateral=side.clone()
    if(turn){
      const delta=s-centre
      if(Math.abs(delta)<.015){
        tip.copy(turn).addScaledVector(run,delta)
        lateral.copy(normal)
        vertical.copy(lift)
      }else{
        const before=delta<0
        const anchor=before?start:finish
        const f=before?s/centre:(len-s)/(len-centre)
        const stem=before?forward:back
        const bend=Math.abs(delta)<.04
        if(bend){
          tip.copy(turn).addScaledVector(run,Math.sign(delta)*.025)
            .addScaledVector(normal,before ? .008 : -.008)
        }else tip.lerpVectors(anchor,turn,f)
        const q=new Quaternion().setFromUnitVectors(run,bend?run.clone().add(stem).normalize():stem)
        vertical.copy(lift).applyQuaternion(q)
        lateral.copy(normal).applyQuaternion(q)
      }
    }
    const section=[]
    for(let i=0;i<10;i++){
      if(!opening&&(i===5||i===9)){section.push(section[i===5?4:0]);continue}
      const theta=(i<5?i:i-1)*Math.PI/4
      const y=half*Math.sin(theta)+(i<5?opening:-opening)
      const p=tip.clone().addScaledVector(vertical,y).addScaledVector(lateral,radius*Math.cos(theta))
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
  if(turn){
    eye(centre/len,0,.014,.010)
  }else if(start.x>0){
    eye(.149,.005,.013,.008)
    eye(.615,.024,.014,.009)
  }else eye(.184,.033,.017,.011)
  row(len-(turn ? .048 : .086))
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

// b3 and c3 show a slight change of direction and an open eye in the
// right stay. e3 resolves only the loop by the left edge of the sign.
// Keep one closed rod on each side, sharing the original iron batch.
// Eye radii and the unseen backs are estimates at the image resolution.
function upperStay(hand){
  const start=new Vector3(hand*.826,30.508,12.159)
  return eyeStay(start,new Vector3(hand*1.844,30.783,11.498),.005)
}

// East, fifth storey. The inscription and frame share their 34° pitch.
// Views 60/215 constrain the height relative to the door studs. The
// two long lines at each side turn back into the timber above the
// infill. The elbows are inferred from their visible projections.
function eastTies(g){
  const stays=[]
  for(const hand of [-1,1]){
    const p=(x,y,z)=>new Vector3(hand*x,y,z)
    // No long bar across the face of the purlin in either view.
    // Keep the two upper attachments behind the frame. Their
    // inboard landing and the hidden shank length are inferred.
    if(!seat(g,p(1.11,47.609392,10.29985),p(.351,47.672,10.362),
             0,p(.370,47.391,10.646)))continue
    remove(g,(x,y,z)=>hand*x>.35 && y>46.38 && y<47.05 && z>9.79 && z<10.5)
    // Right lower eye is nearer the upright. It is resolved in the
    // frontal plate. The opposite side is visible in both views.
    const low=hand>0 ? p(.543,47.142,9.876) : p(.636,47.126,9.876)
    const foot=hand>0 ? p(.547,47.205,9.728) : p(.643,47.187,9.728)
    stays.push(
      eyeStay(p(.37,47.150,10.490),p(.823,47.657,9.758),.004,p(.622,47.292,10.193)),
      eyeStay(p(.37,46.615,10.129),foot,.004,low))
  }
  if(!stays.length)return false
  replaceStock(g,...stays)
  return true
}

// SE0. The lower edge sits above a painted square on the narrow plate.
// E0 shows its slant, the shadow below and two tongues over the edge.
// Dimensions behind the face are inferred. Change the panel, its facing,
// the two heels and both rods together. No other plaque shares this pose.
const angle=34*Math.PI/180,c=Math.cos(angle),s=Math.sin(angle)
const seatX=-4.118,edgeY=8.001,edgeZ=15.252
const facePoint=(along,out)=>[edgeY+c*along-s*out,edgeZ+s*along+c*out]
const latchX=[seatX-.49,seatX+.437]
const rodFoot=facePoint(.644,-.020)
function cant(g,block){
  // The input panel is 1840 by 710, inclination 30 degrees. Retain
  // the 8 mm bevel and the original lettering chart.
  const p=g.attributes.position
  for(let i=0;i<p.count;i++){
    const x=p.getX(i),y=p.getY(i),z=p.getZ(i)
    if(block){
      // Only a short tongue is visible below each catch. Its
      // surrounding stock reads like the narrow timber behind it.
      const right=x>-4.03,mid=right ? -3.5792 : -4.4808
      const gx=latchX[Number(right)]+Math.sign(x-mid)*.014
      p.setXYZ(i,gx,y<7.90?7.950:7.973,z<15.2?15.1485:15.183)
      const a=g.attributes.color
      if(a)a.setXYZ(i,a.getX(i)*.50,a.getY(i)*.76,a.getZ(i)*.75)
    }else{
      const Y=y-7.79956,Z=z-15.34234
      const u=.5*Z+Math.sqrt(.75)*Y,n=Math.sqrt(.75)*Z-.5*Y
      const [h,d]=facePoint(u-(u>.355 ? .025 : 0),n)
      p.setXYZ(i,seatX+x+4.03-Math.sign(x+4.03)*.056,h,d)
    }
  }
  g.computeVertexNormals()
  if(g.attributes.tangent)g.computeTangents()
}

// Two rectangular straps returning over the front, measured separately
// from the hanger above. The outside arris bears on the small heel.
function catches(){
  const p=[],t=[],uv=[],shade=[]
  const sections=[
    [[7.983,15.144],[7.973,15.144]],
    [[7.983,15.188],[7.973,15.193]],
    [facePoint(0,-.04),facePoint(-.010,-.04)],
    [facePoint(0,.004),facePoint(-.010,.013)],
    [facePoint(.036,.004),facePoint(.036,.013)]
  ]
  function quad(a,b,c,d){
    const i=p.length/3
    p.push(...a,...b,...c,...d)
    t.push(i,i+1,i+2,i,i+2,i+3)
    uv.push(0,0,.02,0,.02,.02,0,.02)
    for(let j=0;j<4;j++)shade.push(121,121,121,255)
  }
  for(const x of latchX){
    const rows=sections.map(([a,b])=>[[x-.008,...a],[x+.008,...a],[x+.008,...b],[x-.008,...b]])
    for(let i=1;i<rows.length;i++){
      const prev=rows[i-1],next=rows[i]
      for(let j=0;j<4;j++){
        const k=(j+1)%4
        quad(prev[j],next[j],next[k],prev[k])
      }
    }
    quad(...rows[0])
    quad(...rows.at(-1).reverse())
  }
  const g=new BufferGeometry()
  g.setAttribute('position',new BufferAttribute(new Float32Array(p),3))
  g.setAttribute('uv',new BufferAttribute(new Float32Array(uv),2))
  g.setAttribute('color',new BufferAttribute(new Uint8Array(shade),4,true))
  g.setIndex(t)
  g.computeVertexNormals()
  return g
}

// Median of the visible ear against the top field, evaluated per view.
// Keep the scanned field, the pale arrises and the central lettering.
// Multipliers are linear. No cross-fade into the adjacent north sign.
function earWear(g){
  const {position:p,color:a}=g.attributes
  if(!a)return
  for(let i=0;i<p.count;i++){
    const x=p.getX(i),span=Math.abs(x)
    const v=c*p.getY(i)+s*p.getZ(i)-44.5
    if(v<.62)continue
    const f=Math.max(0,Math.min(1,(span-.465)*13))
    const cornice=(1-f)*Math.min(1,(v-.62)*11)
    const edge=Math.max(0,1-Math.abs(v-.812)*40)
    const scuff=Math.max(0,1-Math.abs(x-.666)*39)
    const rub=edge*scuff
    a.setXYZ(i,a.getX(i)*(1-.092*cornice-f*(.38-.30*rub)),
      a.getY(i)*(1+.041*cornice-f*(.32-.33*rub)),a.getZ(i)*(1+.083*cornice-f*(.115-.17*rub)))
  }
}

export function fitPlaqueTies(g,material){
  if(fitted.has(g)||!g.index)return
  const name=material?.name,rod=material===52||name==='iron'
  if(!rod&&name!=='post'&&name!=='board'&&name!=='photo_se0'&&
     name!=='board_wood89'&&name!=='photo_e5')return
  if(!g.boundingBox)g.computeBoundingBox()
  const {min,max}=g.boundingBox
  if(max.x<-5||min.x>5||max.z<9.8||min.z>16)return
  if(!rod){
    const block=name==='post'
    const near=(x,y)=>Math.abs(min.x-x)<.0002&&Math.abs(min.y-y)<.0002
    if(block?near(-.403,46.0695):near(-.7,45.8728)){
      // Include both hidden feet, keep the door frame independent.
      if(!block)earWear(g)
      g.translate(0,.136,0)
    }else if(block?near(-4.5298,7.85263):near(-4.95,7.79956)){
      cant(g,block)
    }else return
    g.computeBoundingBox()
    g.computeBoundingSphere()
    fitted.add(g)
    return
  }
  let changed=false
  const tie=(x,y,z,u,v,w)=>{
    if(y<min.y-.002||y>max.y+.002)return
    for(const side of [-1,1]){
      if(side*x<min.x-.002||side*x>max.x+.002)continue
      if(seat(g,new Vector3(side*x,y,z),new Vector3(side*u,v,w)))changed=true
    }
  }
  // The two main rods on the southeast board enter different timbers.
  if(min.y<8.34&&max.y>9.32&&min.x<-4.7&&max.x<-3.1){
    const V=(...p)=>new Vector3(...p)
    const inside=V(-3.220037,9.322293,15.832684)
    const a=seat(g,V(-4.71,9.137,15.0815),V(-4.71,9.272,15.043),0,V(seatX-.58752,...rodFoot))
    const b=seat(g,inside,inside,0,V(seatX+.58752,...rodFoot))
    if(a&&b){
      replaceStock(g,catches())
      changed=true
    }
  }else tie(4.710,9.137,15.0815,4.710,9.272,15.043)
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
  // Keep east and south separate even where their old tips were close.
  if(min.y>46.39&&min.y<46.41&&max.x<1.20&&max.x>1.18&&max.y>47.60){
    if(eastTies(g))changed=true
  }
  // Fifth storey south. Seat the lower side ties in the backboard.
  // Their former ends passed through the lettering face.
  tie(2.067526,46.551322,10.064695,1.849596,46.458628,9.913077)
  // Seat each upper diagonal on the first solid arm before the
  // purlin. Stay outboard of the steeper, independent main tie.
  if(max.x>1.5)tie(1.050,47.605802,10.299850,1.334889,47.510867,10.392785)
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
