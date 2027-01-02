import {BufferAttribute,Vector3} from 'three'
import {addVanes,fitBellMask,bellTurns,vaneSeat} from './bell-vane.js'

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
// Drop the entire outer fitting to meet the lower of the two assembled
// soffits, within 0.25 mm. The fourth outer eye takes up 13 of its 21 mm
// of extra link instead, keeping the photographed shell and its pivot.
const eyeDrop=[.007,.009,.0075,.010,.013,.0075]
const bodyDrop=(level,side)=>level===4||side?0:eyeDrop[level]
export const bellScales=profiles.flat().map(v=>v[0])
export function bellPivots(pins){
  return pins.map((pair,l)=>pair.map(([x,y,z,a],j)=>{
    const [,yaw,link]=profiles[l][j]
    return [x,y-link-bodyDrop(l,j),z,a+yaw]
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
// Source depth (mm) -> fitted depth, radius, squareness, normal Y.
// The inner surface turns down into the hollow shell below the seat.
const crown={
  77:[.077,.023,0,.987],
  81:[.079,.036,.07,.962],
  90:[.088,.061,.46,.80],
  107:[.1055,.079,.915,.425],
  85:[.083,.049,.21,.895],
  96:[.096,.071,.74,.62],
  89:[.089,.022,0,-.98],
  101:[.103,.056,.75,-.72]
}
// The fourth tier has a canted striker. Keep just the two contact
// arcs at full resolution in the overview as well as in the detail.
export const strikeArc=(a,tier)=>Math.abs(Math.sin(a))<(tier===4?.61:.36)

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
  const sparse=faceted&&Boolean(g.attributes.normal?.normalized)
  const corners=faceted?rimCorners(g,pair):0
  const rolled=[]
  let ends=0
  if(faceted&&!sparse)roundCap(g,level,pair)
  const faces=faceted?splitArrises(g,pair):null
  const cap=[]
  const {position:p,normal:n,tangent:t,color:c}=g.attributes
  const reshape=id===ids.windTongue
  const rigid=reshape?new Float32Array(3*p.count):null
  const mid=(pair[0][2]+pair[1][2])*.5
  for(let i=0;i<p.count;i++){
    const j=Number(p.getZ(i)<mid)
    const [x,y,z,axis]=pair[j]
    const [size,yaw,link]=profiles[level][j]
    const u=p.getX(i)-x,v=p.getZ(i)-z
    const h=.096+(y-p.getY(i))/size
    if(id===ids.windMount){
      // Translate each fixed eye with its pin. On the fourth outer
      // fitting only, keep the lower collar and pad seated on the cap.
      const short=level===4&&!j
      let drop=j||short&&h>.063?0:eyeDrop[level]
      let shift=-link*clamp((h-.03)/.035)
      // The two crown rings interlock. The lower eye uses the 21 mm
      // half-length chart, the upper eye the 18 mm chart. Their shared
      // stations 0 and 6 are separated in height.
      if(h>.024&&h<.080){
        const uv=g.attributes.uv,V=uv.getY(i)
        const t=(uv.getX(i)-(level*3%8)/8-.24)*.71*12/(Math.PI*2*.021)
        const k=Math.round(t)
        if(V>.21&&V<.33&&k>=-1&&k<12&&Math.abs(k-t)<.001&&(k%6!==0||h>.04)){
          if(short){
            // Keep both bearing arcs rigid. Only shorten the two free
            // sides, with half the displacement at their midpoints.
            const station=(k+12)%12
            drop=eyeDrop[level]*(station%6===0?.5:station<6?1:0)
          }
          shift+=size*(level===4?(j?.002525:.00264):.00153)
        }
      }
      if(shift||drop)p.setY(i,p.getY(i)+shift-drop)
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
      let diagonal,blend=1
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
          if(sparse&&!strikeArc(a-Math.PI/4,level)&&sourceRadius<.117)diagonal-=.002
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
        if(sparse){
          // Long diagonals across missing stations cut inside the outer arris.
          // Recess the inside shoulder and widen the adjacent outside waist.
          if(inside)diagonal-=.011*clamp((.212-h-lower)/.095)
          if(h>.211&&!strikeArc(a-Math.PI/4,level)){
            if(inside&&Math.abs(phase)>.78)diagonal-=.002
            if(!inside&&Math.abs(Math.abs(phase)-Math.PI/5)<.001)diagonal+=.007
          }
          // The decimated gourd loses a vertex along the neck.
          if(j&&Math.abs(h-.136)<.0001&&Math.abs(Math.abs(phase)-.124)<.001)turn-=.05*phase
        }
      }else if(r>.001){
        // The round seat flows into a dome, then into four cheeks.
        // Reuse the source rings. Depth and semi-diagonal below refer
        // to the unscaled casting, before the individual bell turn.
        const ring=Math.round(1000*h)
        const [depth,reach,amount,up]=crown[ring]
        diagonal=reach
        lower=depth-h
        blend=amount
        const az=axis+yaw-Math.PI/4+(faces[i]-1)*Math.PI/2
        const radial=Math.atan2(u,v)+yaw
        const side=up<0?-1:1
        const horizontal=side*Math.sqrt(1-up*up)
        const angle=radial+amount*Math.atan2(Math.sin(az-radial),Math.cos(az-radial))
        cap.push(i,horizontal*Math.sin(angle),up,horizontal*Math.cos(angle))
      }
      if(diagonal){
        const b=phase+turn-yaw
        const side=Math.max(Math.abs(Math.cos(b)),Math.abs(Math.sin(b)))
        const square=(1+.024*(1+Math.cos(4*b)))/(Math.SQRT2*side)
        radius=diagonal*(1+blend*(square-1))/r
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
        // The source hook on this tier sits lower after fitting.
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
    const fall=link+bodyDrop(level,j)
    if(rigid){
      rigid[3*i]=x+u*cs+v*sn
      rigid[3*i+1]=p.getY(i)-fall
      rigid[3*i+2]=z+v*cs-u*sn
    }
    p.setXYZ(i,x+radius*(u*cs+v*sn),p.getY(i)-fall-lower*size,z+radius*(v*cs-u*sn))
    if(reshape&&level!==4&&h>.34){
      const uv=g.attributes.uv
      const U=uv.getX(i)-(level*3%8)/8,V=uv.getY(i)
      const [linkDrop,vaneDrop]=vaneSeat[2*level+j]
      if(U>.22&&U<.4&&V>.22&&V<.29&&h<.396){
        fitLink(p,i,x,y-fall-size*linkDrop*.001,z,axis+yaw-Math.PI/4-bellTurns[2*level+j],size,U,V)
      }else if(U>.62)p.setY(i,p.getY(i)-size*(linkDrop+vaneDrop)*.001)
    }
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
      p.setXYZ(i,x+(p.getX(i)-x)*120/122,y-link-bodyDrop(level,j)-size*(foot-.096),z+(p.getZ(i)-z)*120/122)
    }
    g.computeVertexNormals()
    // The shoulder has no horizontal crease at the old lid seam.
    for(let k=0;k<cap.length;k+=4)n.setXYZ(cap[k],cap[k+1],cap[k+2],cap[k+3])
    if(t)g.computeTangents()
  }else if(rigid)relight(g,rigid)
  if(id===ids.windTongue){
    addVanes(g,level,bellPivots(pins)[level],bellScales)
  }
  fitBellMask(g,level,mid)
  g.computeBoundingBox()
  g.computeBoundingSphere()
}

// Decode the ten stations and five wire samples in rebuild-bells.py
// (oval). The lower chord crosses the eye of the vane at depth 389 mm.
// Match the added links, retaining the source faces, UVs and seams.
function fitLink(p,i,x,y,z,angle,size,u,v){
  const tau=Math.PI*2
  const a=Math.round((u-.24)*.71*10/(tau*.018))*tau/10
  const b=Math.round((v-.24)*.34*5/(tau*.0032))*tau/5
  const width=.016,length=.022/Math.cos(Math.PI/10),r=.0024
  const ca=Math.cos(a),sa=Math.sin(a)
  const d=r*Math.cos(b)/Math.hypot(length*ca,width*sa)
  const dx=-r*Math.sin(b),dy=(length+d*width)*sa-.271,dz=(width+d*length)*ca
  const c=Math.cos(angle),s=Math.sin(angle)
  p.setXYZ(i,x+size*(dx*c+dz*s),y+size*dy,z+size*(dz*c-dx*s))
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
// Replace the three broad outer strips with six curved ones in the
// detailed casting. At the small end fewer angular samples are needed.
// The shoulder boundary (40 intervals), through-cuts and inside stay put.
function roundCap(g,level,pair){
  const {position:p,uv,color}=g.attributes,ix=g.index.array
  const mid=(pair[0][2]+pair[1][2])*.5
  const strips=pair.map(()=>({pool:[],rim:[],slots:[],colors:{}}))
  const labels=new Uint8Array(p.count)
  for(let i=0;i<p.count;i++){
    const j=Number(p.getZ(i)<mid),s=strips[j]
    const [x,y,z]=pair[j],scale=profiles[level][j][0]
    const ring=Math.round(96+(y-p.getY(i))*1000/scale)
    if(ring===117){
      const u=Math.round(40*(uv.getX(i)-(level*3%8)/8-j*.375))
      if(color.getX(i)>.14)s.rim[u]=i
    }
    if(ring!==77&&ring!==85&&ring!==96)continue
    labels[i]=j+1
    if(Math.hypot(p.getX(i)-x,p.getZ(i)-z)<.01)s.center=i
    else s.pool.push(i)
    s.colors[ring]=[color.getX(i),color.getY(i),color.getZ(i)]
  }
  for(let k=0;k<ix.length;k+=3){
    const id=labels[ix[k]]||labels[ix[k+1]]||labels[ix[k+2]]
    if(id)strips[id-1].slots.push(k)
  }
  const output=[]
  for(let j=0;j<2;j++){
    const {pool,rim,slots,colors,center}=strips[j]
    if(slots.length!==280||rim.length!==41||rim.includes(undefined)||pool.length<102){
      throw Error('Unexpected bell shoulder layout')
    }
    const [x,y,z,axis]=pair[j],scale=profiles[level][j][0]
    const patch=[]
    let last
    for(const [ring,count] of [[77,8],[81,12],[85,16],[90,16],[96,20],[107,24],[117,40]]){
      const row=ring===117?rim:[]
      if(ring!==117)for(let i=0;i<=count;i++){
        const n=pool.pop(),a=axis-Math.PI/2+i*Math.PI*2/count
        // The common fitting pass below places the radius and the normal.
        p.setXYZ(n,x+.05*scale*Math.sin(a),y+(.096-ring*.001)*scale,z+.05*scale*Math.cos(a))
        const v=(ring*.001-.056)/.34
        uv.setXY(n,(level*3%8)/8+j*.375+i/count,v)
        const lo=ring<=85?77:85,hi=lo===77?85:96
        const t=clamp((ring-lo)/(hi-lo))
        for(let c=0;c<3;c++)color.setComponent(n,c,colors[lo][c]*(1-t)+colors[hi][c]*t)
        row.push(n)
      }
      if(!last){
        for(let i=0;i<count;i++)patch.push(center,row[i],row[i+1])
      }else{
        // Join intervals in angle order, ending each quadrant on an arris.
        const m=last.length-1
        let a=0,b=0
        while(a<m||b<count){
          if(a===m||(b<count&&(b+1)*m<=(a+1)*count)){
            patch.push(last[a],row[b],row[b+1]);b++
          }else{
            patch.push(last[a],row[b],last[a+1]);a++
          }
        }
      }
      last=row
    }
    output.push(...patch)
  }
  // Compact in place. Leave every unrelated triangle and its UVs intact.
  let write=0
  for(let k=0;k<ix.length;k+=3){
    if(labels[ix[k]]||labels[ix[k+1]]||labels[ix[k+2]])continue
    ix[write++]=ix[k];ix[write++]=ix[k+1];ix[write++]=ix[k+2]
  }
  ix.set(output,write)
  g.index.array=ix.subarray(0,write+output.length)
  g.index.count=g.index.array.length
}

// Pack only referenced vertices. Give the two sides of a ridge separate
// shading normals while keeping the rim, cuts and cap position-welded.
function splitArrises(g,pair){
  const p=g.attributes.position,ix=g.index.array
  const mid=(pair[0][2]+pair[1][2])*.5
  const table=new Int32Array(4*p.count).fill(-1),source=[],faces=[]
  for(let i=0;i<ix.length;i+=3){
    const j=Number(p.getZ(ix[i])<mid)
    const [x,,z,axis]=pair[j]
    let u=0,v=0
    for(let k=i;k<i+3;k++){
      u+=p.getX(ix[k])-x
      v+=p.getZ(ix[k])-z
    }
    const face=Math.round((Math.atan2(u,v)-axis+Math.PI/4)*2/Math.PI)&3
    for(let k=i;k<i+3;k++){
      const key=ix[k]*4+face
      if(table[key]<0){
        table[key]=source.length
        source.push(ix[k])
        faces.push(face+1)
      }
      ix[k]=table[key]
    }
  }
  for(const [name,attr] of Object.entries(g.attributes)){
    // The overview stores three normal components and a padding word.
    // Read the actual stride and replace the attribute, not its getter.
    const {array,itemSize,normalized}=attr
    const stride=attr.isInterleavedBufferAttribute?attr.data.stride:itemSize
    const data=new array.constructor(source.length*itemSize)
    let cursor=0
    for(const id of source){
      const start=id*stride+(attr.offset||0)
      for(let k=0;k<itemSize;k++)data[cursor++]=array[start+k]
    }
    g.setAttribute(name,new BufferAttribute(data,itemSize,normalized))
  }
  return faces
}
