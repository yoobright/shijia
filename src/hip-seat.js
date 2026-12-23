// The +X,+Z hip follows the bisector of a single octant. Each row is
// [radius on that line, foot of the masonry, lift of the crest], in metres.
// The first two columns are GLB stations. The last is a fit to both sides
// of the south elevation and the SW aerial, not a new purlin elevation.
// Each lift fades out at the animal's seat. Keep the lower fillet in place.
const returns=[
  [[12.696,12.076,-.182],[13.650,11.618,-.016],[14.695,11.156,.165],
   [15.621,10.826,.157],[16.416,10.592,.110],[16.960,10.454,.075],
   [17.315,10.371,.051],[18.060,10.211,.015],[18.577,10.109,0],[19.019,10.026,0]],
  [[12.306,15.936,.155],[13.090,15.585,.233],[13.867,15.283,.218],
   [14.407,15.107,.208],[14.762,15.003,.160],[15.512,14.804,.061],
   [16.034,14.677,0],[16.481,14.573,0]],
  [[11.779,24.661,.248],[12.132,24.487,.262],[12.907,24.138,.218],
   [13.534,23.911,.128],[13.824,23.818,.067],[14.605,23.596,0],[15.700,23.321,0]],
  [[11.233,33.171,.422],[12.014,32.819,.289],[12.668,32.569,.154],
   [12.910,32.487,.132],[13.675,32.250,.056],[14.307,32.071,0],[14.795,31.938,0]],
  [[10.642,41.496,.318],[11.170,41.238,.187],[11.558,41.077,.078],
   [12.059,40.897,.041],[12.811,40.669,.018],[13.185,40.569,0],[13.636,40.454,0]]
]
const parts={44:'ridge_lime44',45:'course',47:'cap2_ceramic47'}
const names=new Set(Object.values(parts))
const fitted=new WeakSet()
const s=Math.sin(Math.PI/8),c=Math.cos(Math.PI/8)

// Project the six relief courses from the bottom edge, including around
// the raked end. The exported UVs wrap around the entire cross-section.
export function courseUV(uv,i,r,side,height){
  if(uv)uv.setXY(i,(r+side)/1.32,.08-height/.335)
}

export function seatHip(g,m){
  const name=typeof m==='number'?parts[m]:m?.name
  if(!names.has(name)||fitted.has(g))return
  if(!g.boundingBox)g.computeBoundingBox()
  const {min,max}=g.boundingBox
  const stations=returns.find(([[,y]])=>min.y<=y+.30&&max.y>=y+.17)
  if(!stations)return
  fitted.add(g)
  const {position:p,normal:n,tangent:t,uv}=g.attributes
  // Sample by radius, since the overview omits some of the inner rings.
  const last=stations.length-1
  for(let i=0;i<p.count;i++){
    const x=p.getX(i),y=p.getY(i),z=p.getZ(i)
    const r=x*s+z*c,side=x*c-z*s
    // Skip the entire octagonal flashing, and the splayed bed.
    if(name===parts[44]&&(Math.abs(side)<.001||Math.abs(side)>.151))continue
    if(r<stations[0][0]-.001||r>stations[last][0]+.001)continue
    let j=1
    while(j<last&&r>stations[j][0]+.001)j++
    const [a,h,l]=stations[j-1],[b,H,L]=stations[j]
    const u=Math.min(1,Math.max(0,(r-a)/(b-a)))
    const above=y-h-(H-h)*u
    const lift=l+(L-l)*u
    if(name==='course')courseUV(uv,i,r,side,above+(above>.14?lift:0))
    if(above<=.14||Math.abs(lift)<.0001)continue
    p.setY(i,y+lift)
    // Inverse transpose for normals, forward shear for tangents.
    const k=(l-L)/(b-a)
    if(n){
      const ny=n.getY(i),nx=n.getX(i)+k*s*ny,nz=n.getZ(i)+k*c*ny
      const inv=1/(Math.hypot(nx,ny,nz)||1)
      n.setXYZ(i,nx*inv,ny*inv,nz*inv)
    }
    if(t){
      const tx=t.getX(i),tz=t.getZ(i),ty=t.getY(i)-k*(s*tx+c*tz)
      const inv=1/(Math.hypot(tx,ty,tz)||1)
      t.setXYZ(i,tx*inv,ty*inv,tz*inv)
    }
  }
  g.computeBoundingBox()
  g.computeBoundingSphere()
}
