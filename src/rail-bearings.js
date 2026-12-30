import {BufferAttribute} from 'three'

// Local metres. Use the old rail line only for identifying input
// batches. The new sill, rail and material shader share one station.
// Read the setback and projecting ends against up, c3, e3 and e4.
export const railCourses=[
  [18.375,12.420,12.872,18.082,2.135, .152,.570,.160,.228],
  [27.128,12.035,12.502,26.860,1.9475,.182,.560,.151,.257],
  [35.869,11.495,11.922,35.586,1.8975,.152,.545,.138,.262],
  [43.690,10.890,11.312,43.437,1.851, .152,.520,.143,.291]
].map(([deck,old,edge,seat,bay,setback,extension,head,projection])=>({
  deck,old,edge,seat,bay,extension,head,projection,r:edge-setback
}))
const materials={edge_red58:58,end_red59:59}
const fitted=new WeakSet()
const slope=Math.tan(Math.PI/8)
const near=(a,b)=>Math.abs(a-b)<.0001

// Copy whole, seam-split faces from the existing rail, including the
// moulding, end grain, tangents and vertex exposure. No extra draw calls.
function append(g,copies){
  const indices=Array.from(g.index.array)
  const original=indices.length
  let count=g.attributes.position.count
  for(const copy of copies){
    copy.first=count
    const remap=new Map(copy.ids.map(i=>[i,count++]))
    for(let i=0;i<original;i+=3){
      const a=remap.get(indices[i])
      if(a!==undefined)indices.push(a,remap.get(indices[i+1]),remap.get(indices[i+2]))
    }
  }
  for(const [name,old] of Object.entries(g.attributes)){
    const data=new old.array.constructor(count*old.itemSize)
    // In the overview each three-short normal has a fourth padding short.
    if(old.isInterleavedBufferAttribute){
      for(let i=0;i<old.count;i++)for(let j=0;j<old.itemSize;j++)
        data[i*old.itemSize+j]=old.array[i*old.data.stride+old.offset+j]
    }else data.set(old.array)
    const attr=new BufferAttribute(data,old.itemSize,old.normalized)
    for(const {ids,first} of copies)ids.forEach((id,j)=>attr.copyAt(first+j,attr,id))
    g.setAttribute(name,attr)
  }
  g.setIndex(indices)
  for(const {ids,first,move} of copies)ids.forEach((_,j)=>move(g.attributes,first+j))
}

export function fitRailBearings(g,m){
  const mat=typeof m==='number'?m:materials[m?.name]
  if((mat!==58&&mat!==59)||fitted.has(g)||!g.index)return
  if(!g.boundingBox)g.computeBoundingBox()
  const {min}=g.boundingBox
  const course=railCourses.find(({deck})=>near(min.y,deck-(mat===58?.380:.361)))
  if(!course)return
  const {deck,edge,seat}=course
  const p=g.attributes.position
  const joist=[],strip=[],heads=[]
  for(let i=0;i<p.count;i++){
    const x=Math.abs(p.getX(i)),y=p.getY(i)-deck
    if(mat===58&&near(x,.0955)&&y<-.1)joist.push(i)
    if(mat===58&&near(y,-.057))strip.push(i)
    if(x<2.3&&near(y,mat===59?-.137:-.120))heads.push(i)
  }
  if(heads.length!==36||mat===58&&(joist.length!==24||strip.length!==12))return
  fitted.add(g)
  // Keep the lower bed fixed. The new sill and the fascia
  // meet on the same plane at the top of the oblique supports.
  for(const i of strip)p.setY(i,deck-.120)
  for(const i of heads)p.setY(i,p.getY(i)+.033)
  const copies=[]
  if(mat===58)for(const side of [-1,1]){
    // Keep the two oblique bearings below the projecting sill.
    // Each block stops at the fascia and follows the 22.5° hip.
    copies.push({ids:joist,move:({position,uv,normal,tangent},i)=>{
      const dx=position.getX(i)<0?-.205:.205
      const z=edge+(position.getZ(i)>edge?.085:-.012)
      const top=position.getY(i)>deck-.25
      let x=side*(edge*slope-.297)+dx
      if(dx*side>0){
        const c=Math.cos(Math.PI/8),s=Math.sin(Math.PI/8)
        x=side*(z*slope-.122/c)
        if(Math.abs(normal.getX(i))>.9)normal.setXYZ(i,side*c,0,-s)
        if(tangent&&Math.abs(tangent.getZ(i))>.9){
          const dir=Math.sign(tangent.getZ(i))
          tangent.setXYZ(i,side*s*dir,0,c*dir)
        }
      }
      position.setXYZ(i,x,top?deck-.120:seat,z)
      if(Math.abs(normal.getZ(i))<=.9)uv.setX(i,.46+side*.15+uv.getX(i)*.11)
    }})
  }
  if(copies.length)append(g,copies)
  else p.needsUpdate=true
  g.computeBoundingBox()
  g.computeBoundingSphere()
}
