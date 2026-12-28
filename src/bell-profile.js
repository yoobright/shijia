import {Vector3} from 'three'

// The source castings are described in scripts/rebuild-bells.py. Each
// outer/inner pair shares its mount locations with all eight instances.
// Match the shoulder, lip and piercings in the #13, #25, #56, #69, #73, #88 and #217
// photographs. These are estimates in the casting frame, not survey data.
// Per bell: source scale, yaw correction (rad), free link extension (m).
// Piercings and fittings vary. All shells use one normalised casting.
const profiles=[
  [[.82,-.43,0],[1.05,-.06,0]],
  [[.80,-.12,0],[1,.06,0]],
  [[.82,.08,0],[.99,.17,0]],
  [[.94,.45,0],[1.11,1.03,0]],
  [[.82,-.54,.021],[1.005,-.42,.023]],
  [[.84,-.29,0],[1,-.05,0]]
]
export const bellScales=profiles.flat().map(v=>v[0])
export function bellPivots(pins){
  return pins.map((pair,l)=>pair.map(([x,y,z,a],j)=>{
    const [,yaw,link]=profiles[l][j]
    return [x,y-link,z,a+yaw]
  }))
}

// Half an arch, from its crown to the vertical arris. Each foot ends
// on the same plane. Never build the foreshortening of a view into a lip.
const angles=[0,.157,.314,.458,.602,Math.PI/4]
const rise=[1,.96,.79,.44,.145,0]
const foot=.355,archHeight=.069,halfDiagonal=.135
// Tip radius relative to the source cross, checked at both angular
// stops against the full casting and the simplified inside return.
const tipRadii=[[.93,.954],[.925,.85],[.845,.93],[.93,.85],[.826,.946],[.908,.937]]
const fitted=new WeakMap()
const ids={windMount:130,windShell:131,windTongue:132}
const clamp=t=>Math.min(1,Math.max(0,t))

// Apply once per primitive, before upload. A streamed replacement inherits
// the original datum from its low-resolution counterpart.
export function fitBell(g,material,source){
  const id=typeof material==='number'?material:ids[material.userData?.surface]
  if(!(id>=130&&id<=132)||fitted.has(g))return
  const pins=Array.isArray(source)?source:fitted.get(source)
  if(!pins)return
  if(!g.boundingBox)g.computeBoundingBox()
  const level=pins.findIndex(pair=>Math.abs(g.boundingBox.max.y-pair[0][1])<.25)
  if(level<0)return
  fitted.set(g,pins)
  const pair=pins[level]
  const faceted=id===ids.windShell
  const corners=faceted?rimCorners(g,pair):0
  const rolled=[]
  let ends=0
  if(faceted)splitArrises(g,pair)
  const {position:p,normal:n,tangent:t,color:c}=g.attributes
  const reshape=level===4&&id===ids.windTongue
  const rigid=reshape?new Float32Array(3*p.count):null
  const mid=(pair[0][2]+pair[1][2])*.5
  for(let i=0;i<p.count;i++){
    const j=Number(p.getZ(i)<mid)
    const [x,y,z,axis]=pair[j]
    const [size,yaw,link]=profiles[level][j]
    const u=p.getX(i)-x,v=p.getZ(i)-z
    const h=.096+(y-p.getY(i))/size
    if(id===ids.windMount){
      // Keep the pin and upper eye fixed. Lengthen only the free link.
      if(link&&h>.03)p.setY(i,p.getY(i)-link*clamp((h-.03)/.035))
      continue
    }
    let radius=1,lower=0,shade=1,turn=yaw
    if(faceted){
      // Work in the local frame with zero on a face and ±45° on its
      // bounding edges. Decode the old round casting only to identify
      // the original rings and the inner/outer sides of the through-cuts.
      const a=Math.atan2(u,v)-axis+Math.PI/4
      const phase=a-Math.round(a/(Math.PI/2))*Math.PI/2
      const narrow=j&&level!==2
      const r=Math.hypot(u,v)/size
      const sourceRadius=r/(1-(narrow?.046:.067)*Math.cos(4*a)+.006*Math.sin(3*a+level)+.004*Math.cos(7*a-.4*level))
      let diagonal
      if(h>.25){
        const d=Math.abs(phase)
        const old=(narrow?.377:.357)-(narrow?.089:.074)*Math.max(0,1-(d/(narrow?.774:.594))**2)**.58
          +.0038*Math.sin(5*a+level)+.0021*Math.sin(11*a-level)-(d>.75?.003:0)
        const offset=Math.round(1000*(h-old))*.001
        // The overview sometimes omits a whole corner. Place its next
        // surviving edge there before evaluating the shared profile.
        const corner=(Math.floor(2*a/Math.PI)&3)+4*j
        const missing=!(corners&(1<<corner))
        const k=missing&&phase<-.6?5:Math.round(d*20/Math.PI)
        turn+=angles[k]*Math.sign(phase)-phase
        lower=foot-archHeight*rise[k]+offset-h
        diagonal=halfDiagonal*Math.round(1000*sourceRadius)/120
        if(k===5){
          if(offset===0)ends|=1<<corner
          if(offset===-.003)rolled.push(i,corner)
        }
      }else if(h>.112){
        // The pierced panel tapers linearly from the shoulder to the
        // waist. Both edges of each hole move together, across its depth.
        const shoulder=narrow?.074:.079
        const original=shoulder+((narrow?.098:.100)-shoulder)*(h-.117)/.095
        const inside=sourceRadius<original-.0035
        if(h>.119&&h<.21){
          if(level===4){
            lower=j?.013:.018+(h-.154)*.30
            const da=Math.atan2(Math.sin(a),Math.cos(a))
            turn+=.14*da*clamp((.64-Math.abs(da))/.34)
          }else if(level===0||level===2)lower=.005
        }
        diagonal=.085+.021*(h+lower-.117)/.095-(inside?.0075:0)
      }else if(r>.04){
        // Hip of the cap, top of the cheek, inside shoulder.
        const ring=Math.round(1000*h)
        diagonal=ring===85?.072:ring===96?.080:.0725
        lower=(ring===85?.083:ring===96?.091:.098)-h
      }
      if(diagonal){
        const b=phase+turn-yaw
        const side=Math.max(Math.abs(Math.cos(b)),Math.abs(Math.sin(b)))
        radius=diagonal*(1+.024*(1+Math.cos(4*b)))/(Math.SQRT2*side*r)
      }
      // Deep oxidised interior, soft glint on the worn bevel only.
      if(c){
        shade=c.getX(i)<.16?.47:h>.25&&c.getX(i)>.62?.64:level===4?.76:.91
        if(level===4){
          c.setXYZ(i,c.getX(i)*shade*.84,c.getY(i)*shade*.94,c.getZ(i)*shade*(j?1.35:1.18))
          shade=1
        }
      }
    }else{
      // The short striker and wire lie in the dark casting. Retain the
      // lighter patina on the vane below it.
      if(level===4){
        // This pair has exposed clappers with a bare hook and no vane.
        turn+=j?.345:-.46
        const tip=h>.245&&Math.hypot(u,v)>.052*size
        if(h>.245){
          lower=.046+(tip?(j?.018:-.003):0)+.028*clamp((h-.316)/.032)
          if(h>.318)radius=1.28
        }
        if(tip)radius=tipRadii[level][j]
        if(c&&h>.245){
          const metal=c.getX(i)>.3?.61:.42
          c.setXYZ(i,metal*.88,metal,metal*1.11)
        }
      }else{
        // Keep the striker tips inside both sampled versions of the lip.
        if(h>.25&&h<.29&&Math.hypot(u,v)>.052*size){
          radius=tipRadii[level][j]
        }
        shade=h<.318?.46:h<.362?.7:.96
      }
    }
    const cs=Math.cos(turn),sn=Math.sin(turn)
    if(rigid){
      rigid[3*i]=x+u*cs+v*sn
      rigid[3*i+1]=p.getY(i)-link
      rigid[3*i+2]=z+v*cs-u*sn
    }
    p.setXYZ(i,x+radius*(u*cs+v*sn),p.getY(i)-link-lower*size,z+radius*(v*cs-u*sn))
    for(const a of [n,t]){
      if(!a)continue
      const ax=a.getX(i),az=a.getZ(i)
      a.setX(i,ax*cs+az*sn)
      a.setZ(i,az*cs-ax*sn)
    }
    if(c)c.setXYZ(i,c.getX(i)*shade,c.getY(i)*shade,c.getZ(i)*shade)
  }
  if(faceted){
    // A rolled rim reduced to a single station still reaches the common
    // foot plane. Keep every UV split on that station coincident.
    for(let k=0;k<rolled.length;k+=2){
      const i=rolled[k],corner=rolled[k+1],j=corner>>2
      if(ends&(1<<corner))continue
      const [x,y,z]=pair[j],[size,,link]=profiles[level][j]
      p.setXYZ(i,x+(p.getX(i)-x)*120/122,y-link-size*(foot-.096),z+(p.getZ(i)-z)*120/122)
    }
    g.computeVertexNormals()
    if(t)g.computeTangents()
  }else if(rigid)relight(g,rigid)
  g.computeBoundingBox()
  g.computeBoundingSphere()
}

// Preserve smoothing across the striker and hook as their lengths change.
function relight(g,before){
  const {position:p,normal:n,tangent:t}=g.attributes,ix=g.index.array
  const delta=new Float32Array(before.length),weight=new Uint8Array(p.count)
  const a=new Vector3(),b=new Vector3(),d=new Vector3(),old=new Vector3()
  function face(points,i,j,k){
    a.fromArray(points,i*3)
    b.fromArray(points,j*3).sub(a)
    d.fromArray(points,k*3).sub(a)
    return b.cross(d).normalize()
  }
  for(let i=0;i<ix.length;i+=3){
    const x=ix[i],y=ix[i+1],z=ix[i+2]
    old.copy(face(before,x,y,z))
    const v=face(p.array,x,y,z).sub(old)
    for(let k=i;k<i+3;k++){
      const j=ix[k]
      weight[j]++
      delta[3*j]+=v.x
      delta[3*j+1]+=v.y
      delta[3*j+2]+=v.z
    }
  }
  for(let i=0;i<p.count;i++)if(weight[i]){
    a.fromBufferAttribute(n,i).addScaledVector(b.fromArray(delta,i*3),1/weight[i]).normalize()
    n.setXYZ(i,a.x,a.y,a.z)
    if(t){
      b.fromBufferAttribute(t,i).projectOnPlane(a).normalize()
      t.setXYZ(i,b.x,b.y,b.z)
    }
  }
}

function rimCorners(g,pair){
  const p=g.attributes.position
  const mid=(pair[0][2]+pair[1][2])*.5
  let corners=0
  for(let i=0;i<p.count;i++){
    const j=Number(p.getZ(i)<mid)
    const [x,y,z,axis]=pair[j]
    if(y-p.getY(i)<.13)continue
    const a=(Math.atan2(p.getX(i)-x,p.getZ(i)-z)-axis)*2/Math.PI
    if(Math.abs(a-Math.round(a))<.001)corners|=1<<((Math.round(a)&3)+4*j)
  }
  return corners
}
// Split shading at the cap and four arrises along existing edges.
// Only duplicate the shared vertices, keeping all triangles and UV seams.
function splitArrises(g,pair){
  const p=g.attributes.position,ix=g.index.array
  const mid=(pair[0][2]+pair[1][2])*.5
  const ids=new Uint8Array(p.count),copies=[],split=new Map()
  for(let i=0;i<ix.length;i+=3){
    const j=Number(p.getZ(ix[i])<mid)
    const [x,y,z,axis]=pair[j]
    let u=0,v=0,h=0
    for(let k=i;k<i+3;k++){
      const n=ix[k]
      u+=p.getX(n)-x
      v+=p.getZ(n)-z
      h+=y-p.getY(n)
    }
    // Cap meets the sloping cheek at the ring at pin height.
    const face=h<-.00002?5:1+(Math.round((Math.atan2(u,v)-axis+Math.PI/4)*2/Math.PI)&3)
    for(let k=i;k<i+3;k++){
      const n=ix[k]
      if(!ids[n])ids[n]=face
      if(ids[n]===face)continue
      const key=6*n+face
      if(!split.has(key))split.set(key,p.count+copies.push(n)-1)
      ix[k]=split.get(key)
    }
  }
  for(const attr of Object.values(g.attributes)){
    const {array,itemSize}=attr
    const data=new array.constructor(array.length+copies.length*itemSize)
    data.set(array)
    let cursor=array.length
    for(const id of copies)for(let k=0;k<itemSize;k++)data[cursor++]=array[id*itemSize+k]
    attr.array=data
    attr.count+=copies.length
  }
}
