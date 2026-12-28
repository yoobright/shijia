import {BufferAttribute} from 'three'

// Outside bracket walls only. Measurements in metres above south datum.
// base = top of the plate, r = column-head apothem. The old lower rail
// and ring count identify the unmodified stock in either GLB/part layout.
// Opening and plaster face are fitted separately. Moving only the paint
// leaves it behind the first continuous timber, especially on storey 5.
// Board projects from the column datum. The lime return is recessed from
// that board, not a painted strip across the timber. Estimated from the
// gaps under the small blocks on c3/b3, wing4 and beam/e5 respectively.
export const courses=[
  //     base        r      rail   n   clear    face     cap           board      gap        wall
  {base: 8.012,r:14.9825,rail:.414,n:3,h:.5581,front:.050,cap:1.25224,board:.077,reveal:.106,wall:.012},
  {base:12.531,r:11.5375,rail:.352,n:4,h:.555, front:.040,cap:1.60236,board:.077,reveal:.093,wall:.008},
  {base:21.272,r:11.0370,rail:.427,n:3,h:.560, front:.010,cap:1.52546,board:.077,reveal:.099,wall:.004},
  {base:30.034,r:10.6585,rail:.395,n:4,h:.552, front:.045,cap:1.54278,board:.060,reveal:.074,wall:.021},
  {base:38.745,r:10.2255,rail:.421,n:3,h:.560, front:.010,cap:1.255,  board:.054,reveal:.061,wall:.003},
  {base:46.483,r: 9.6380,rail:.510,n:2,h:.7351,front:.056,cap:1.0677,board:.059,reveal:.051,wall:.029}
]
export const porchWall=courses[0]
// The dark cap's return starts 15 mm below the stock board top.
// Use one pitch for the actual cut, contact shadow and weathered lip.
export const pitchOf=({cap,h,n})=>(cap-.015-h)/n
const calibrated=new WeakSet()
const near=(a,b)=>Math.abs(a-b)<.0001
const K=Math.SQRT2-1
const materials={timber:26,under:30,mud_mural33:33}

// Three staggered planes: cap, exposed timber, and lime at the back.
// Preserve the painted panel below and the outer cantilever bearings.
function seatBoards(p,level){
  const {base,r,rail,n,h,wall,reveal,board}=level
  const members=[]
  let bottom=Infinity,top=-Infinity
  for(let i=0;i<p.count;i++){
    const d=p.getZ(i)-r,y=p.getY(i)-base
    if(y<rail-.0001||y>1.7||!near(Math.abs(p.getX(i)),(r+d)*K))continue
    if(near(d,-.107)||near(d,.077)){
      bottom=Math.min(bottom,y)
      top=Math.max(top,y)
      members.push(i)
    }else if(near(d,-.093)||near(d,.051))members.push(i)
  }
  if(!near(bottom,rail))return false
  const step=(top+.035-rail)/n,pitch=pitchOf(level)
  for(const i of members){
    const y=p.getY(i),edge=Math.round((y-base-rail)/step)
    let fitted=y+h-rail+(pitch-step)*edge
    if(near(p.getZ(i)-r,.077)){
      // Let the transverse arm (z = r + 86 mm) stand proud of the
      // longitudinal boards. Keep each end on the octagonal mitre.
      p.setZ(i,r+board)
      p.setX(i,Math.sign(p.getX(i))*(r+board)*K)
    }
    if(edge>0){
      const offset=y-base-rail-step*edge
      if(near(offset,-.035)||near(offset,-.038))fitted-=reveal-.035
      if(near(p.getZ(i)-r,.051)){
        const z=r+wall-.018
        p.setZ(i,z)
        p.setX(i,Math.sign(p.getX(i))*z*K)
      }
    }
    p.setY(i,fitted)
  }
  return true
}

// On five, the transverse arms stop short of the continuous board.
// Close only the slots BEHIND their bearing blocks, ending within the
// blocks at each end. Each inset front is buried on all four edges.
function fillShoulders(g,{base,r,h,board}){
  const x=r*K,post=1.8245,seat=.666
  const ends=[[-x,-x+seat],[-post-.659,-post+.659],[-.563,.563],
              [post-.659,post+.659],[x-seat,x]]
  const slots=ends.flatMap(([a,b],j)=>{
    const lo=j===0||j===4?.598:.608
    return [[a,lo],[b,lo],[b,h+.003],[a,h+.003]]
  })
  appendFaces(g,base,r+board-.001,slots,([x,y])=>[x/2.26+.04,-(base+y)/1.13+.57],[.176,.137,.117])
}

// The painted panel's lid sits 4 mm inside the solid first board and
// its backing. Reuse its isolated UV island instead of adding a quad:
// +Y becomes +Z, so the outer pair becomes the bottom of the return.
// The original front, its border, and both sets of painted UVs stay put.
function exposeWall(g,level){
  const {base,r,h,wall,n,reveal}=level
  const {position:p,normal,tangent,uv,color}=g.attributes
  const z=r+wall,x=z*K,pitch=pitchOf(level)
  const lo=h+pitch-reveal-.012,hi=h+n*pitch+.012
  for(let i=0;i<p.count;i++){
    if(normal.getY(i)<.99)continue
    const u=Math.sign(p.getX(i)),y=p.getZ(i)>r?lo:hi
    p.setXYZ(i,u*x,base+y,z)
    normal.setXYZ(i,0,0,1)
    tangent?.setXYZW(i,1,0,0,-1)
    // Streamed crops all carry the same 3584-offset plain lime strip.
    uv.setXY(i,.5+.48*u,.968+(lo+hi-2*y)*.126/x)
    color?.setXYZW(i,.39,.37,.34,1)
  }
}

function appendFaces(g,base,z,slots,uv,colour){
  const start=g.attributes.position.count
  const indices=Array.from(g.index.array)
  for(let i=start;i<start+slots.length;i+=4)indices.push(i,i+1,i+2,i,i+2,i+3)
  for(const [key,attr] of Object.entries(g.attributes)){
    const w=attr.itemSize
    const data=new attr.array.constructor((start+slots.length)*w)
    // Overview normals use three signed shorts plus one padding short.
    if(attr.isInterleavedBufferAttribute){
      for(let i=0;i<start;i++){
        const offset=i*attr.data.stride+attr.offset
        data.set(attr.array.subarray(offset,offset+w),i*w)
      }
    }else data.set(attr.array)
    const buf=new BufferAttribute(data,w,attr.normalized)
    slots.forEach(([x,y],k)=>{
      const i=start+k
      if(key==='position')buf.setXYZ(i,x,base+y,z)
      if(key==='normal')buf.setXYZ(i,0,0,1)
      if(key==='tangent')buf.setXYZW(i,1,0,0,-1)
      if(key==='uv')buf.setXY(i,...uv([x,y]))
      if(key==='color')buf.setXYZW(i,...colour,1)
    })
    g.setAttribute(key,buf)
  }
  g.setIndex(indices)
}

export function fitInfill(g,m){
  const id=typeof m==='number'?m:materials[m?.name]
  if((id!==26&&id!==30&&id!==33)||calibrated.has(g))return
  calibrated.add(g)
  if(!g.boundingBox)g.computeBoundingBox()
  const {min,max}=g.boundingBox
  if(max.x-min.x<7)return
  const p=g.attributes.position
  let changed=false
  for(const level of courses){
    const {base,r,h,front}=level
    if(min.y>base+.8||max.y<base||min.z>r+.08||max.z<r-.10)continue
    if(id===26){
      if(seatBoards(p,level)){
        if(level===courses[5])fillShoulders(g,level)
        changed=true
      }
    }else if(id===30){
      // The dark backing shares a batch with unrelated members, and
      // both lower eaves can share a mesh in the overview.
      const old=base+(level===courses[5]?.785:.540)
      for(let i=0;i<p.count;i++){
        const d=p.getZ(i)-r
        if(!near(Math.abs(p.getX(i)),(r+d)*K))continue
        // The old cap projected in front of the uppermost bay. Lift
        // only its lower edge to the existing return. The smaller
        // bearing blocks and the rail a full arm forward stay put.
        if(near(Math.abs(d),.115)&&near(p.getY(i),base+level.cap-.155)){
          p.setY(i,base+level.cap-.015)
          changed=true
        }else if(near(p.getY(i),old)&&(near(d,-.206)||near(d,-.090))){
          p.setY(i,base+h-.001)
          changed=true
        }
      }
    }else if(near(min.y,base-.004)&&near(max.z,r-.088)){
      // Four mm of hidden stock at both ends. Preserve the complete
      // atlas row, including its painted upper border, in both UV sets.
      for(let i=0;i<p.count;i++){
        if(p.getY(i)>base)p.setY(i,base+h+.004)
        if(near(p.getZ(i),r-.088)){
          p.setZ(i,r+front)
          p.setX(i,Math.sign(p.getX(i))*(r+front)*K)
        }
      }
      exposeWall(g,level)
      changed=true
    }
  }
  if(changed){
    g.computeBoundingBox()
    g.computeBoundingSphere()
  }
}
