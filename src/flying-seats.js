// Local axes in metres. The small eaves rail runs across the round heads,
// beneath the square flying rafters. Scribe the bearing along the swept
// heads of each wing, with both levels of detail meeting the same caps.
import {BufferAttribute,BufferGeometry,Vector3} from 'three'
import {replaceStock} from './paired-seats.js'
import {rafterLayout} from './rafter-layout.js'
import beds from './fillet-beds.json' with {type:'json'}

const up=new Vector3(0,1,0),down=new Vector3(0,-1,0),along=new Vector3(1,0,0)
const empty=[],done=new WeakSet(),bank=[],rails=[]
// The same projected axis, toe and first bearing as the corresponding round
// rafter. Its head retains the pitch of the source (both resolutions).
export function headFrames(level,courses){
  const rings=[...new Set(rafterLayout(level,courses)[1].flat())].filter(Boolean)
  const count=rings.filter(v=>v.i===0).reduce((n,v)=>n+(v.station?2:1),0)
  const list=[]
  for(const head of rings){
    if(head.i)continue
    const a=rings.find(x=>x.i===1&&x.station===head.station)
    const pitch=Math.atan2(a.y-head.y,Math.hypot(a.x-head.x,a.z-head.z))
    for(const side of head.station?[-1,1]:[1]){
      const index=(count-1)*.5+side*head.station
      const code=192+Math.ceil(side*head.station)
      const az=Math.atan2(side*(head.X-a.X),head.Z-a.Z)
      const u=new Vector3(Math.cos(az),0,-Math.sin(az))
      const v=new Vector3(-Math.sin(az),0,-Math.cos(az))
      const c=new Vector3(side*head.X,head.Y,head.Z)
      const forward=.061*Math.sin(pitch)
      c.y+=.061*Math.cos(pitch)
      c.addScaledVector(v,-forward)
      list[index]={u,v,c,code,pitch,forward,head}
    }
  }
  return list
}

// Preserve the interior bearing and head cut. Over the porch the
// break above the round head meets the upper plane of the short tail.
// Ease toward the hip to keep a rising outer wing at the corner beam.
function shoulderRise(level,head){
  if(level)return 0
  const t=Math.min(1,Math.max(0,(head.station-14.5)/11))
  return .03165-.01565*t*t
}

function planes(level,courses,coarse){
  const id=level*2+Number(coarse)
  if(bank[id])return bank[id]
  return bank[id]=headFrames(level,courses).map((item,index)=>{
    const {c,u,v,pitch}=item
    // Both LODs share one upper seat. The two sloping flanks below it
    // follow their own triangulation and meet along the actual crown.
    const pos=(x,y,z)=>c.clone().addScaledVector(u,x).addScaledVector(v,z).addScaledVector(up,y)
    // Rows contain the inner depth, then a triple per LOD (two flank
    // slopes and heel rise). Lengths and slopes are stored in 1e-5 units.
    const b=beds[level][index],i=coarse?4:1
    const pitchY=(b[1]+b[2])*.5e-5,tail=b[0]*1e-5,heel=b[i+2]*1e-5
    const va=b[i]*1e-5,vb=b[i+1]*1e-5
    const h=.061*(1-Math.cos(Math.PI/6))
    const sa=h*(Math.cos(pitch)+va*Math.sin(pitch))/.0305
    const sb=h*(Math.cos(pitch)+vb*Math.sin(pitch))/.0305
    const slide=(vb-va)/(sa+sb)
    function slice(z){
      const ridge=z*slide,top=.033+pitchY*z
      return [
        pos(-.051,va*z-.051*sa,z),pos(ridge,va*z+sa*ridge,z),pos(.051,vb*z-.051*sb,z),
        pos(-.051,top,z),pos(.051,top,z)
      ]
    }
    const relief=coarse&&b.length>7?b.slice(7):null
    return {...item,pos,heel,tail,pitchY,relief,front:slice(-.006),back:slice(.054)}
  })
}

export function topRows(level,courses,far){
  const tips=[...new Set(rafterLayout(level,courses)[0].flat())].filter(Boolean)
  const upper=[],saddle=[],foot=[]
  for(const {head,forward,pos,c,tail,heel} of planes(level,courses,far)){
    const sg=Math.sign(c.x)||1
    const m=tips.find(m=>m.i===(far?0:1)&&m.station===head.station)
    const t=tips.find(m=>!m.i&&m.station===head.station)
    const a=Math.atan2(t.X-head.X,t.Z-head.Z)
    const front=new Vector3(sg*m.X,m.Y+(far?.0485:.052)+(level<2?.006:0),m.Z)
    const across=new Vector3(Math.cos(a)*Math.cos(m.roll),sg*Math.sin(m.roll),-sg*Math.sin(a)*Math.cos(m.roll))
    for(const side of [-1,1]){
      upper.push(front.clone().addScaledVector(across,side*(far?.0465:.0505)))
      saddle.push(pos(side*.0505,head.Y+.162+shoulderRise(level,head)-c.y,forward))
      foot.push(pos(side*.046,heel+.013,tail))
    }
  }
  return {upper,saddle,foot}
}

function faces(rail=false){
  const p=[],t=[],n=[],uv=[],a=[],m=[],ix=[]
  const normal=new Vector3(),tangent=new Vector3(),edge=new Vector3()
  // Retain a hard normal on each return and keep the first texture axis
  // parallel to the fibre. UV seams stay separate from the contact faces.
  function face(pts,out,fibre,tones,code=0,marks=empty){
    const count=p.length/3
    normal.subVectors(pts[1],pts[0]).cross(edge.subVectors(pts[2],pts[0])).normalize()
    const flip=normal.dot(out)<0
    if(flip)normal.negate()
    tangent.copy(fibre).addScaledVector(normal,-normal.dot(fibre)).normalize()
    edge.crossVectors(tangent,normal)
    for(let i=0;i<pts.length;i++){
      const q=pts[i],b=tones[i]??tones
      p.push(q.x,q.y,q.z)
      n.push(normal.x,normal.y,normal.z)
      uv.push(q.dot(fibre)*.51,q.dot(edge)*.92)
      t.push(tangent.x,tangent.y,tangent.z,-1)
      m.push(marks[i]??0,code,rail?64:0)
      a.push(b,b*1.04,b*1.115,255)
    }
    for(let j=2;j<pts.length;j++)
      ix.push(count,count+(flip?j:j-1),count+(flip?j-1:j))
  }
  function finish(){
    const g=new BufferGeometry()
    for(const [key,d,w]of [['position',p,3],['uv',uv,2],['tangent',t,4],['normal',n,3]])
      g.setAttribute(key,new BufferAttribute(new Float32Array(d),w))
    g.setAttribute('color',new BufferAttribute(new Uint8Array(a),4,true))
    g.setAttribute('eavePart',new BufferAttribute(new Uint8Array(m),3,true))
    g.setIndex(ix)
    return g
  }
  return {face,finish}
}

// If the two broad planes touch only at the front, continue the actual
// upper facets into the groove. Blend them back into the enclosing planes
// next to the ridge and the outer edge, leaving both rail ends unchanged.
function dressedSeat(face,unit){
  const {front:f,back:r,u,v,c,pos,relief,pitch}=unit
  const rear=[r[1]],h=.061*(1-Math.cos(Math.PI/6))
  for(const i of [0,2]){
    const sign=i-1,slope=relief[i/2]*1e-5
    const shoulder=pos(sign*.0305,-h*Math.cos(pitch),h*Math.sin(pitch))
    const fall=(c.y-shoulder.y+slope*h*Math.sin(pitch))/.0305
    const base=width=>pos(sign*width,slope*.054-fall*width,.054)
    const ridge=r[1].clone().sub(c).dot(u)
    const flank=width=>r[1].clone().lerp(r[i],(sign*width-ridge)/(sign*.051-ridge))
    const a=flank(.003),b=base(.005),d=base(.020),e=flank(.024)
    for(const tri of [[f[i],f[1],c],[f[i],c,shoulder],[f[i],r[i],shoulder],
                      [r[i],e,shoulder],[shoulder,e,d],[shoulder,d,c],
                      [c,d,b],[c,b,a],[c,a,r[1]]])
      face(tri,down,u,97)
    if(i)rear.push(a,b,d,e,r[i])
    else rear.unshift(r[i],e,d,b,a)
  }
  rear.push(r[4],r[3])
  const centre=pos(0,.029+.054*unit.pitchY,.054)
  for(let j=0;j<rear.length;j++)face([centre,rear[j],rear[(j+1)%rear.length]],v,u,104)
}

function rail(list,level,courses,coarse){
  const tops=topRows(level,courses,coarse)
  // Between the square heads, leave a full tooth of stock. The top
  // follows the actual head slope, with a little relief near the hips.
  // The terminal cheeks finish below the child hip without a tooth.
  function tooth(unit,k,side,z){
    const {u,v,c}=unit
    const t=tops.saddle[k],a=tops.upper[k]
    const start=t.clone().sub(c).dot(v),len=t.clone().sub(a).dot(v)
    const head=t.clone().lerp(a,(start-z+0.047)/len)
    head.addScaledVector(u,side*0.003)
    head.y-=0.00125+.0025*Math.min(1,Math.max(0,(Math.abs(head.x)-3.8)*.42))
    if(level>0)head.y-=.0017*Math.max(0,Math.min(1,(Math.abs(head.x)*2.41421/head.z-.66)/.17))
    return head
  }
  const {face,finish}=faces(true)
  let last
  function span(pair,i){
    if(last){
      const [a,b,c,d]=last,[e,f,g,h]=pair
      face([a,e,g,c],down,along,104)
      if(i){
        const j=2*i
        const L=tooth(list[i-1],j-1,1,-.006),R=tooth(list[i],j,-1,-.006)
        const A=tooth(list[i-1],j-1,1,.054),B=tooth(list[i],j,-1,.054)
        face([L,R,B,A],up,along,70)
        face([b,f,R,L],new Vector3(0,0,1),along,[124,124,104,104],32+i)
        face([d,h,B,A],new Vector3(0,0,-1),along,91)
        face([b,d,A,L],new Vector3(-1,0,0),list[i-1].v,72)
        face([f,h,B,R],along,list[i].v,72)
      }else face([b,f,h,d],up,along,86)
      face([a,e,f,b],new Vector3(0,0,1),along,124)
      face([c,g,h,d],new Vector3(0,0,-1),along,105)
    }
    last=pair
  }
  function stop(unit,hand){
    const {front,back,u}=unit
    const q=[front[hand===1?2:0],front[hand===1?4:3],back[hand===1?2:0],back[hand===1?4:3]]
    // Terminate on the 310 mm hip, against its vertical cheek.
    const side=new Vector3(Math.cos(Math.PI/8)*hand,0,-Math.sin(Math.PI/8))
    const finish=q.map(p=>p.clone().addScaledVector(u,(-.155-p.dot(side))/u.dot(side)))
    const [a,b,c,d]=finish
    face([a,c,d,b],side,unit.v,94)
    if(hand<0){span(finish);span(q)}
    else span(finish)
  }
  stop(list[0],-1)
  for(let i=0;i<list.length;i++){
    const {front:f,back:r,u,v}=list[i]
    if(i)span([f[0],f[3],r[0],r[3]],i)
    face([f[3],f[4],r[4],r[3]],up,u,83)
    if(list[i].relief)dressedSeat(face,list[i])
    else for(let j=0;j<2;j++)face([f[j],f[j+1],r[j+1],r[j]],down,u,97)
    for(const edge of [f,r]){
      if(edge===r&&list[i].relief)continue
      const [a,b,c,d,e]=edge,front=edge===f
      const dir=front?v.clone().negate():v
      face([d,a,b],dir,u,front?129:104)
      face([b,c,e],dir,u,front?129:104)
      face([d,b,e],dir,u,front?129:104)
    }
    last=[f[2],f[4],r[2],r[4]]
  }
  stop(list.at(-1),1)
  return finish()
}

function flight(g,list,level,coarse){
  const {face,finish}=faces()
  const {position:p,eavePart:m}=g.attributes
  const keep=[],index=g.index.array,cuts=[],shoulders=[]
  for(let j=0;j<index.length;j+=3){
    const a=index[j]
    if(m.getZ(a)||m.getY(a)<.5){
      keep.push(a,index[j+1],index[j+2])
      continue
    }
    for(let k=j;k<j+3;k++){
      const i=index[k]
      if(m.getX(i)<.95)continue
      const code=Math.round(m.getY(i)*255)
      const map=m.getX(i)===1?cuts:shoulders
      const data=map[code]??=[]
      const q=new Vector3().fromBufferAttribute(p,i)
      if(!data.some(v=>v.equals(q)))data.push(q)
    }
  }
  for(const {code,c,pos,heel,tail,pitchY,head,forward,u,v} of list){
    // Retain the original head and bevel, including the split with the
    // permanent end-grain cap. The coarse mesh keeps the identical cut.
    function ordered(rim){
      if(rim?.length!==4)throw Error('Incomplete flying rafter '+level+'/'+code)
      rim.sort((a,b)=>b.y-a.y)
      const order=(a,b)=>a.x-b.x
      return [...rim.slice(0,2).sort(order),...rim.slice(2).sort(order)]
    }
    const tip=ordered(cuts[code]),a=coarse?tip:ordered(shoulders[code])
    const left=u.clone().negate(),right=u
    const pair=(z,width,y)=>[pos(-width,y,z),pos(width,y,z)]
    if(!coarse){
      for(const [x,y,axis]of [[0,1,up],[2,3,down],[0,2,left],[1,3,right]]){
        const b=x===0&&y===1?46:190
        face([tip[x],tip[y],a[y],a[x]],axis,v,b,code,[255,255,247,247])
      }
    }
    // An upper break over the round head and a flat part of the soffit
    // form a single scribed bearing. Reuse the two side edges.
    const top=pair(forward,.0505,head.Y+.162+shoulderRise(level,head)-c.y)
    const f=pair(-.006,.0505,.033-.006*pitchY)
    const b=pair(.054,.0505,.033+.054*pitchY)
    const sole=[...pair(tail,.046,heel+.013),...pair(tail,.046,heel)]
    const k=coarse?255:247,flags=[k,k,0,0]
    face([a[0],a[1],top[1],top[0]],up,v,[44,44,60,60],code,flags)
    face([top[0],top[1],sole[1],sole[0]],up,v,58,code)
    face([a[2],a[3],f[1],f[0]],down,v,[195,195,112,112],code,flags)
    face([f[0],f[1],b[1],b[0]],down,v,90,code)
    face([b[0],b[1],sole[3],sole[2]],down,v,86,code)
    for(const j of [0,1]){
      const n=j?right:left
      face([a[j],a[j+2],f[j],top[j]],n,v,[78,188,108,75],code,flags)
      face([top[j],f[j],b[j]],n,v,[75,108,101],code)
      face([top[j],b[j],sole[j+2],sole[j]],n,v,[75,101,78,65],code)
    }
    face([sole[0],sole[1],sole[3],sole[2]],v,u,92,code)
  }
  g.setIndex(keep)
  return finish()
}

export function seatHeads(g,material,courses,fascia){
  const dark=material===25||material?.name==='dark'
  if((!dark&&material!==28&&material?.name!=='cedar')||done.has(g))return
  if(!g.boundingBox)g.computeBoundingBox()
  const {min,max}=g.boundingBox
  const level=courses.findIndex(([e,r])=>min.y>e-.3&&max.y<e+1.3&&min.x<-.32*r&&max.x>.32*r&&max.z>r-1&&max.z<r+.8)
  if(level<0)return
  // The raw model splits the fascia from the rafters. The packed meshes
  // share the cedar material with that fascia and the smaller hip beam.
  // The dark rail itself spans only the root course, 208 source faces.
  if(dark){
    if(g.index.count>208*3||max.z-min.z>.48||min.z<courses[level][1]-1)return
  }else if(!g.hasAttribute('eavePart')||g.index.count<30*beds[level].length)return
  const coarse=dark?g.index.count<600:g.index.count<3*24*beds[level].length
  const list=planes(level,courses,coarse)
  const id=level*2+Number(coarse)
  const patch=dark?(rails[id]??=rail(list,level,courses,coarse)):flight(g,list,level,coarse)
  if(dark)g.setIndex([])
  if(fascia)replaceStock(g,patch,fascia)
  else replaceStock(g,patch)
  // The source rail originally had no station tags. It has no
  // surviving vertices, so the whole tag buffer can be shared.
  if(dark)g.setAttribute('eavePart',patch.attributes.eavePart)
  done.add(g)
  return true
}
