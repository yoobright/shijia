import {BufferAttribute} from 'three'

// Balcony deck, handrail centreline radius, outer plank radius and the
// actual top of the oblique arm under the return (metres above datum).
// A face ends on both hip axes. Only its positive end owns a corner post.
const courses=[
  [18.375,12.420,12.872,18.082],
  [27.128,12.035,12.502,26.860],
  [35.869,11.495,11.922,35.586],
  [43.690,10.890,11.312,43.437]
]
const materials={edge_red58:58,end_red59:59,postlit_red60:60}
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
  if((mat!==58&&mat!==59&&mat!==60)||fitted.has(g)||!g.index)return
  if(!g.boundingBox)g.computeBoundingBox()
  const {min}=g.boundingBox
  const course=courses.find(([deck])=>near(min.y,deck-(mat===58?.380:mat===59?.361:.077)))
  if(!course)return
  const [deck,rim,edge,seat]=course
  const p=g.attributes.position
  const collars=[],joist=[],strip=[],heads=[]
  for(let i=0;i<p.count;i++){
    const x=Math.abs(p.getX(i)),y=p.getY(i)-deck,z=p.getZ(i)
    if(x<.08&&y>.5&&Math.abs(z-rim)<.08)collars.push(i)
    if(mat===58&&near(x,.0955)&&y<-.1)joist.push(i)
    if(mat===58&&near(y,-.057))strip.push(i)
    if(x<2.3&&near(y,mat===59?-.137:-.120))heads.push(i)
  }
  if((mat===58&&(collars.length!==48||joist.length!==24||strip.length!==12))||
     (mat===60&&collars.length!==24)||(mat!==60&&heads.length!==36))return
  fitted.add(g)
  // railphoto and e4: the red lower edging seats directly on the projecting
  // joists. Keep the lower bed fixed and lift their end caps by the same
  // amount as the joist tops. The round handrail shares material 59.
  for(const i of strip)p.setY(i,deck-.120)
  for(const i of heads)p.setY(i,p.getY(i)+.033)
  const copies=[]
  for(const side of mat===59?[]:[-1,1]){
    // One short support on each side of the upright. The neighbouring
    // octant supplies the other half, never a second corner post.
    copies.push({ids:collars,move:({position},i)=>{
      position.setX(i,position.getX(i)+side*(rim*slope-.178))
    }})
    if(mat!==58)continue

    // e3 and e4: two wide returns with a thin overhanging red cap flank
    // the narrow diagonal end. The block stops against the fascia, the cover
    // against the red trim. Only the inside cheek follows the 22.5° hip.
    for(const cap of [false,true]){
      copies.push({ids:joist,move:({position,uv,normal,tangent},i)=>{
        const left=position.getX(i)<0,front=position.getZ(i)>edge
        const top=position.getY(i)>deck-.25
        const dx=(left?-1:1)*(cap?.228:.205)
        const z=edge+(cap?(front?.106:.019):(front?.085:-.012))
        let x=side*(edge*slope-.297)+dx
        if(!cap&&dx*side>0){
          const c=Math.cos(Math.PI/8),s=Math.sin(Math.PI/8)
          x=side*(z*slope-.122/c)
          if(Math.abs(normal.getX(i))>.9)normal.setXYZ(i,side*c,0,-s)
          if(tangent&&Math.abs(tangent.getZ(i))>.9){
            const dir=Math.sign(tangent.getZ(i))
            tangent.setXYZ(i,side*s*dir,0,c*dir)
          }
        }
        const join=deck-.120
        position.setXYZ(i,x,cap?(top?deck-.003:join):(top?join:seat),z)
        const u=uv.getX(i),v=uv.getY(i)*2304
        if(Math.abs(normal.getZ(i))>.9){
          // Horizontal grain across the cover, cut grain on the block.
          if(cap)uv.setXY(i,.36+side*.17+dx*normal.getZ(i)/3.5,(1080+(top?-33:33))/2304)
        }else{
          // The return is much shorter than the original full-depth timber.
          uv.setXY(i,.46+side*.15+u*.11,(cap?1080+(v-1768)*.35:v)/2304)
        }
      }})
    }
  }
  if(copies.length)append(g,copies)
  else p.needsUpdate=true
  g.computeBoundingBox()
  g.computeBoundingSphere()
}
