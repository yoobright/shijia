// Convex planar footprints in millimetres. Orient each clipping triangle
// counterclockwise, even when the mesh faces down in the XZ projection.
import assert from 'node:assert/strict'

export const side=([x,z],[u,d],[a,b])=>(u-x)*(b-z)-(d-z)*(a-x)
function intersect(poly,a,b){
  const out=[]
  for(let i=0;i<poly.length;i++){
    const p=poly[i],q=poly[(i+1)%poly.length]
    const L=side(a,b,p),R=side(a,b,q)
    if(L>=0)out.push(p)
    if((L<0)!==(R<0))out.push(p.map((v,j)=>v+(q[j]-v)*L/(L-R)))
  }
  return out
}
export function area(poly){
  let total=0
  for(let i=2;i<poly.length;i++)total+=side(poly[0],poly[i-1],poly[i])/2
  return Math.abs(total)
}
export function overlap(subject,[a,b,c]){
  return intersect(intersect(intersect(subject,a,b),b,c),c,a)
}
// Area and first moments in plan. Only the pieces clipped against an
// actual opposing facet enter the centre of the bearing.
export function moments(poly){
  let size=0,mx=0,mz=0
  for(let i=2;i<poly.length;i++){
    const a=poly[0],b=poly[i-1],c=poly[i]
    const w=Math.abs(side(a,b,c))/2
    size+=w
    mx+=w*(a[0]+b[0]+c[0])/3
    mz+=w*(a[1]+b[1]+c[1])/3
  }
  return [size,mx,mz]
}
// A complete, convex foot, triangulated with positive winding. Drop
// interior diagonals before measuring the shortest distance to its rim.
export function clearance(foot,point){
  const edges=new Map()
  for(const plan of foot){
    for(let j=0;j<plan.length;j++){
      const a=plan[j],b=plan[(j+1)%plan.length]
      if(!edges.delete(b+'|'+a))edges.set(a+'|'+b,[a,b])
    }
  }
  assert(edges.size===4,'expected a four-sided foot')
  let distance=Infinity
  for(const [a,b] of edges.values()){
    distance=Math.min(distance,side(a,b,point)/Math.hypot(a[0]-b[0],a[1]-b[1]))
  }
  assert(distance>0,'upper centroid outside the foot')
  return distance
}
export function landing(foot,sill,tag){
  let size=0,covered=0
  for(const f of foot){
    size+=area(f)
    for(const t of sill)covered+=area(overlap(f,t))
  }
  assert(size>10000&&Math.abs(size-covered)<2,JSON.stringify({tag,size,covered}))
  return size
}
