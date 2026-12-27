// Second eave, first pair of diagonal bearings. In corner, b2 and c2
// the shoulder follows the skew arm. Its transverse slot has no crossing
// timber. The oblique plan is estimated from Wang et al. (2024),
// research model, part 1851. Dimensions here are model metres.
import {BufferGeometry,BufferAttribute} from 'three'

const done=new WeakSet()
const r=11.037,x=r*(Math.SQRT2-1),s=Math.SQRT1_2
const near=(a,b)=>Math.abs(a-b)<.00003

export function fitFanSeat(g,m){
  if((m!==31&&m?.name!=='timber_wood31')||done.has(g))return
  done.add(g)
  if(!g.boundingBox)g.computeBoundingBox()
  const {min,max}=g.boundingBox
  if(min.y>21.75||max.y<21.93||max.x<x+.72||max.z<r+.50)return
  const {position:p,normal,uv,tangent}=g.attributes
  const ix=g.index.array, local=new Map(),points=[],caps=new Set()
  // In each adjacent face, u is transverse to its diagonal and v runs
  // out along the arm. Keep the bearing foot and the 179 mm socket.
  for(let i=0;i<p.count;i++){
    const y=p.getY(i)-21.272
    if(y<.47728||y>.66303)continue
    const dx=p.getX(i)-x,dz=p.getZ(i)-r,left=dx<0
    const u=left?-(dx+dz)*s:-dz
    const v=(left?(dz-dx)*s:dx)-.523*Math.SQRT2
    const a=Math.abs(u),b=Math.abs(v)
    if(near(y,.47731)&&near(a,.105)&&near(b,.095)){
      local.set(i,points.length/3)
      points.push(p.getX(i),p.getY(i),p.getZ(i))
      continue
    }
    if(![.547794,.574,.578,.663].some(h=>near(y,h)))continue
    if(!(near(a,.145)||near(a,.0895))||!(near(b,.1315)||near(b,.085)))continue
    const U=Math.sign(u)*(near(a,.145)?.120:.0895)
    // Meet the two halves at the middle of the unused cross slot.
    const V=U+(near(b,.085)?0:Math.sign(v)*.240)
    if(near(b,.085))caps.add(i)
    local.set(i,points.length/3)
    points.push(left?x-.523-(U+V)*s:x+.523*Math.SQRT2+V,p.getY(i),left?r+.523+(V-U)*s:r-U)
  }
  if(!local.size)return
  const keep=[],faces=[]
  for(let k=0;k<ix.length;k+=3){
    const a=ix[k],b=ix[k+1],c=ix[k+2]
    if(caps.has(a)&&caps.has(b)&&caps.has(c))continue
    keep.push(a,b,c)
    if(local.has(a)&&local.has(b)&&local.has(c))faces.push(local.get(a),local.get(b),local.get(c))
  }
  // Update directions only on these two blocks, even for packed LODs.
  const patch=new BufferGeometry()
  const pos=new BufferAttribute(new Float32Array(points),3)
  patch.setAttribute('position',pos)
  patch.setIndex(faces)
  patch.computeVertexNormals()
  if(uv&&tangent){
    const tex=new BufferAttribute(new Float32Array(2*pos.count),2)
    for(const [i,j] of local)tex.setXY(j,uv.getX(i),uv.getY(i))
    patch.setAttribute('uv',tex)
    patch.computeTangents()
  }
  const n=patch.attributes.normal,t=patch.attributes.tangent
  for(const [i,j] of local){
    p.setXYZ(i,pos.getX(j),pos.getY(j),pos.getZ(j))
    if(normal&&n.getX(j)**2+n.getY(j)**2+n.getZ(j)**2>.5)
      normal.setXYZ(i,n.getX(j),n.getY(j),n.getZ(j))
    if(t&&t.getX(j)**2+t.getY(j)**2+t.getZ(j)**2>.5)
      tangent.setXYZW(i,t.getX(j),t.getY(j),t.getZ(j),t.getW(j))
  }
  if(keep.length!==ix.length)g.setIndex(keep)
  g.computeBoundingBox()
  g.computeBoundingSphere()
}
