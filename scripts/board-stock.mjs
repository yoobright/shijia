// Reference stock for the offline cut table. Preserve the PBR charts
// and original hip relief on the two strips before cutting housings.
// The viewer replaces the strips directly from the compressed table.
import {courses,markBoardStock} from '../src/eave-boards.js'
import {porchSeat,porchNose} from '../src/rafter-layout.js'
const K=Math.tan(Math.PI/8)
const stations=[0,.2,.4,.5,.6,.68,.75,.8,.85,.89,.93,.957,.98,1]
const relief=u=>.013+porchNose(u)*.45
const tiltOut=u=>porchNose(u)*.47
export function fitBoardStock(g,material){
  if(g.hasAttribute('eavePart'))return
  markBoardStock(g,material)
  const name=typeof material==='number'?({28:'cedar',37:'eave_red37'})[material]:material.name
  if(name!=='cedar'&&name!=='eave_red37')return
  const {position:p,normal:n,tangent:t,uv,eavePart:mark}=g.attributes
  const upper=name==='eave_red37',scale=upper?2.58:2.26
  if(!g.boundingBox)g.computeBoundingBox()
  const {min,max}=g.boundingBox
  const row=courses.find(([e,r])=>min.y<e+1 && max.y>e-.10 && max.z>r-.2 && max.z<r+.65)
  if(!row)return
  const [e,r,cover,lift]=row
  const seat=row===courses[0]?porchSeat:0
  // The overview drops different stations on the two strips. Allow for
  // the maximum chord error (14.6 mm vertically, 7.1 mm radially) behind
  // the lower edge only. The full rafters keep the close-fitting seat.
  const simplified=upper&&g.userData.sid!=null
  // At a swept corner the outer edge can be 20 cm beyond the middle
  // of the face. Measure the return at its own station, on each LOD.
  const fronts=new Float32Array(stations.length*4)
  const station=new Uint8Array(p.count)
  let changed=false
  for(let i=0;i<p.count;i++){
    const x=p.getX(i),y=p.getY(i),z=p.getZ(i)
    if(z<r-.2||(!upper&&t.getX(i)<.82))continue
    const ratio=x/(K*z)
    const j=stations.findIndex(s=>Math.abs(s-Math.abs(ratio))<.0001)
    if(j<0)continue
    const datum=e+lift[j]*.001,h=y-datum
    if(!upper&&(h<-.024||h>.056))continue
    const top=h>(upper?cover-.10:.015)
    // The wide board closes the variable distance below the tile bed.
    // The 63 mm lower batten stands proud and laps it by 3 mm.
    const contact=seat?relief(ratio):0
    const high=upper?cover-.052-contact:.062,low=upper ? .059-(simplified ? .016 : 0) : -.001
    const height=top?high:low
    const depth=z-(upper ? .014 : 0)-(simplified&&!top ? .009 : 0)+(seat?tiltOut(ratio):0)
    p.setXYZ(i,ratio*K*depth,datum+height+(upper&&top?0:seat),depth)
    const slot=j+stations.length*(Number(x<0)+2*Number(top))
    station[i]=slot
    fronts[slot]=Math.max(fronts[slot],depth)
    const a=Math.max(0,j-1),b=Math.min(stations.length-1,j+1)
    const slope=Math.sign(x)*(lift[b]-lift[a])*.001/((stations[b]-stations[a])*K*z)
    // Rebuild the tangent frame along the swept board for all PBR maps.
    // Average the pitch at the station on horizontal returns only.
    // Keep the vertical arris, and don't average over an octagon corner.
    let nx=n.getX(i),ny=n.getY(i),nz=n.getZ(i)
    if(Math.abs(ny)>.65){
      const crossSlope=-ratio*K*slope
      ny=Math.sign(ny)/Math.hypot(1,slope,crossSlope)
      nx=-slope*ny
      nz=-crossSlope*ny
      n.setXYZ(i,nx,ny,nz)
    }
    const dot=nx+slope*ny
    const tx=1.-dot*nx,ty=slope-dot*ny,tz=-dot*nz
    const length=Math.hypot(tx,ty,tz)
    t.setXYZW(i,tx/length,ty/length,tz/length,-1)
    const paintHeight=upper?(top?height-seat:.059):height
    uv.setXY(i,x/scale+e*.27,-Math.sign(nz)*paintHeight*2/scale+e*.53)
    mark.setXYZ(i,Number(top),0,1)
    changed=true
  }
  for(let i=0;changed&&i<p.count;i++){
    if(!mark.getZ(i))continue
    const inset=Math.max(0,fronts[station[i]]-p.getZ(i))
    // Store 0..125 mm in the existing byte. Both maps now share the
    // bend, including the shortened apron on the coarse mesh.
    mark.setY(i,Math.min(1,inset*8))
    const ny=n.getY(i)
    if(Math.abs(ny)<.65)continue
    const taper=seat?relief(p.getX(i)/(K*p.getZ(i))):0
    const h=mark.getX(i)?(upper?cover-.052-seat-taper:.062):(upper ? .059 : -.001)
    uv.setY(i,-(h+Math.sign(ny)*inset)*2/scale+e*.53)
  }
  if(changed){
    g.computeBoundingBox()
    g.computeBoundingSphere()
  }
}
