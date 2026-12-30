// The infill is a batch of long mitred boards. Where the fork passes
// through the wall there are short wall arms and packing pieces instead.
// Split just these boards, keeping the octagonal end cuts and the grain
// phase on each side. Use the same wall datum after fitInfill at both LODs.
import {BufferAttribute,BufferGeometry,ShapeUtils,Vector2} from 'three'
import saddle from './second-saddle.json' with {type:'json'}
import {append} from './upper-corners.js'
import {courses,pitchOf} from './infill-geometry.js'

// The arm at the centre of the second storey stops at ±612 mm,
// then ±918 mm. At each change in level the dou projects another
// 85 mm. A single rectangular opening sized for the last dou left
// empty corners on both sides of the lower roll (c2, ne2, no2).
// The three lime reveals fall above the roll and across the
// vertical end, the flared bearing and finally the continuous top rail.
export const wallSeats=[.527,.833]
export const wallGap=wallSeats[1]+.170
function trim(j,bottom,top){
  if(j===3)return [[wallGap,bottom],[wallGap,top]]
  const seat=wallSeats[j-1],foot=.252+.354*(j-1),flare=.072
  const at=h=>[seat+.085*(1+Math.max(0,Math.min(1,(h-foot)/flare)))+.00002,h]
  return [bottom,foot,foot+flare,top].filter(h=>h>=bottom&&h<=top).map(at)
}

export function openBacking(g,dark,opening){
  const {position:p}=g.attributes
  const {r,base,h,board,wall}=courses[2]
  const near=(a,b)=>Math.abs(a-b)<.00002
  const remap=new Map(),ids=[],tri=[]
  for(let i=0;i<p.count;i++){
    const x=Math.abs(p.getX(i)),z=p.getZ(i),v=z-r,d=p.getY(i)-(base+h)
    if(x<4||!near(x,z*(Math.SQRT2-1)))continue
    if(dark){
      if(!near(v,-.206)&&!near(v,-.090))continue
      if(!(near(d,-.001)||near(d,courses[2].cap-h+.049)))continue
    }else{
      if(d<-.00001||d>.95)continue
      if(!near(v,-.107)&&!near(v,board)&&!near(v,-.093)&&!near(v,wall-.018))continue
    }
    remap.set(i,ids.length)
    ids.push(i)
  }
  for(let i=0;i<g.index.count;i+=3){
    const a=remap.get(g.index.getX(i)),b=remap.get(g.index.getX(i+1)),c=remap.get(g.index.getX(i+2))
    if(a!==undefined&&b!==undefined&&c!==undefined)tri.push(a,b,c)
  }
  if(ids.length!==(dark?24:144)||tri.length!==(dark?36:216))return

  const right=new BufferGeometry()
  for(const [key,src] of Object.entries(g.attributes)){
    const n=src.itemSize,dst=new BufferAttribute(new src.array.constructor(n*ids.length),n,src.normalized)
    for(let i=0;i<ids.length;i++)for(let k=0;k<n;k++)dst.setComponent(i,k,src.getComponent(ids[i],k))
    right.setAttribute(key,dst)
  }
  right.setIndex(tri)
  for(let k=0;k<ids.length;k++){
    const i=ids[k],x=p.getX(i),end=x>0?-opening:opening
    const {position,normal,uv,tangent}=(x>0?g:right).attributes
    const j=x>0?i:k
    position.setX(j,end)
    if(Math.abs(normal.getX(j))>.9){
      normal.setXYZ(j,Math.sign(x),0,0)
      if(tangent)tangent.setXYZ(j,0,0,Math.sign(tangent.getZ(j)))
    }else if(tangent&&uv)uv.setX(j,uv.getX(j)+(end-x)*tangent.getX(j)/2.4)
  }
  append(g,right)
}

// Trim only the three planar fields of the second-storey mural. Reuse
// the original four UV corners for each field, including the plain lime
// strip above it, so the high resolution atlas still swaps in place.
export function notchLime(g){
  const {base,r,h,front,wall}=courses[2]
  const {position:p}=g.attributes
  if(p.count!==24||Math.abs(g.boundingBox.min.y-base+.004)>.00002||
    Math.abs(g.boundingBox.max.z-r-front)>.00002)return
  const patch=new BufferGeometry(),rows=[],tri=[],old=new Set()
  // At the rear only the last 10 mm of the flare enter the plaster.
  const cross=h-.18+.110*(.200-.145)/.065
  // One continuous lime field below the cut. The outer rolls turn
  // back under themselves, so a single width per height leaves holes.
  // Share the measured section with the offline saddle, in mm.
  const roll=saddle.map(([x,y])=>[x*.001,y*.001])
  const faces=[
    [front,[[.210,h+.004],[.210,.490],[.145,.380],[roll[0][0],.380],...roll]],
    [-.2,[[.210,h+.004],[.210,.490],[.200,cross]]],
    [wall,null]
  ]
  for(const [depth,cut] of faces){
    const ids=[]
    for(let i=0;i<p.count;i++)
      if(Math.abs(p.getZ(i)-r-depth)<.00002&&Math.abs(g.attributes.normal.getZ(i))>.99)ids.push(i)
    if(ids.length!==4)return
    ids.sort((a,b)=>p.getY(a)-p.getY(b)||p.getX(a)-p.getX(b))
    for(const k of ids)old.add(k)
    const w=p.getX(ids[1]),lo=p.getY(ids[0])-base,hi=p.getY(ids[3])-base
    const add=points=>{
      const k=rows.length
      for(const [x,y] of points){
        const u=.5+.5*x/w,v=(y-lo)/(hi-lo)
        rows.push({ids,x,y:base+y,z:r+depth,weights:[(1-u)*(1-v),u*(1-v),(1-u)*v,u*v]})
      }
      for(const [a,b,c] of ShapeUtils.triangulateShape(points.map(([x,y])=>new Vector2(x,y)),[])){
        if(depth>0)tri.push(k+a,k+b,k+c)
        else tri.push(k+a,k+c,k+b)
      }
    }
    if(cut){
      const half=[[w,lo],[w,hi],...cut]
      add([...half,...half.reverse().map(([x,y])=>[-x,y])])
    }else{
      // Only the three strips between the timbers are exposed. Meet
      // their edges exactly, without embedding a sheet behind the wood.
      const pitch=pitchOf(courses[2])
      for(let j=1;j<=3;j++){
        const upper=j*pitch,lower=upper-courses[2].reveal
        const profile=trim(j,lower,upper).reverse()
        for(const sign of [-1,1])add([[sign*w,h+lower],[sign*w,h+upper],
          ...profile.map(([x,y])=>[sign*x,h+y])])
      }
    }
  }
  for(const [key,source] of Object.entries(g.attributes)){
    const size=source.itemSize
    const attr=new BufferAttribute(new source.array.constructor(size*rows.length),size,source.normalized)
    rows.forEach(({ids,x,y,z,weights},k)=>{
      if(key==='position')attr.setXYZ(k,x,y,z)
      else for(let j=0;j<size;j++)
        attr.setComponent(k,j,ids.reduce((sum,i,n)=>sum+weights[n]*source.getComponent(i,j),0))
    })
    patch.setAttribute(key,attr)
  }
  patch.setIndex(tri)
  g.setIndex(Array.from(g.index.array).filter(i=>!old.has(i)))
  append(g,patch)
}
