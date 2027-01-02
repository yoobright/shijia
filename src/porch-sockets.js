import rows from './eave-rows.json' with {type:'json'}

// Apparent dark opening below each circular end, in percent of local
// pitch. Read at 64% of the drop to the adjacent low edges. The first
// entry belongs to the first ordinary seal after the shared hip. Keep
// only repeatable differences; 0 uses the local median, never a solid end.
// See docs/porch-light.md for the independent cameras and uncertainties.
const east={median:21.25,widths:[0,0,0,17.5,13.5,0,14.0,27.0,26.0,20.5,12.0,18.5,14.0,0,16.0,26.5,15.0,0,15.5,19.25,19.75,14.0,19.5,0,21.25,26.25,19.75,30.25,0,19.0,20.5,32.25,25.75,22.5,29.0,0,0,0,0,26.0,19.0,11.5,22.0,22.5,18.5,25.0,0,0,0,0]}
const southeast={median:20,widths:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,20.5,13.0,0,0,0,0,0,12.75,19.0,0,0,0,0,0,18.0,25.0,0,20.5,27.25,0,0,0,29.5,16.5,0,0,0,23.25,14.5,22.75,0,0,0,0,0,0]}
const northeast={median:21.5}

// All three runs have the same topology in the overview and detail GLB.
// South also has 51 ordinary ends. Its first apron starts at -7.1342 m,
// whereas the southeast one starts at -7.1616 m. Test that stored seat
// (shared by the two pieces), not the name of a packed part or camera.
export function porchSocket(p,count,start){
  if(p.getY(0)>12)return
  if(count===rows.measuredRuns.E0)return east
  if(count===rows.measuredRuns.NE0)return northeast
  if(count===rows.measuredRuns.SE0&&Math.abs(p.getX(start)+7.1616)<.001)return southeast
}

// Flared bedding around the lower half of the sleeve. Half-width,
// drop and setback from the circular rim in mm at the same 22.5 degree
// stations. This is a contact fit, not the hidden shape of the clay.
// Share the very same points with the back of the socket.
const foot=[[90,0,47],[92,53,29],[99,101,23],[68,98,33],[0,87,35]]
export function socketFoot(p,normal,j,cx,cy,lip,r){
  const x=p.getX(j)-cx,y=p.getY(j)-cy
  const sign=x<0?-1:1
  const k=Math.max(0,Math.round(Math.atan2(-y,Math.abs(x))*8/Math.PI))
  const [w,h,d]=foot[k]
  const back=p.getZ(j)<lip-.029
  if(normal){
    // Cross the contour tangent with the generator from rim to bed.
    // Preserve the normal transition to the round upper half. The
    // existing lip shader cancels the small rake of the raw sleeve.
    const scale=r/Math.hypot(x,y),a=x*scale,b=y*scale
    const [x0,y0]=foot[k-1]??[r*923.88,-r*382.68]
    const [x1,y1]=foot[k+1]??[-foot[3][0],foot[3][1]]
    const u=sign*(y1-y0),v=x1-x0
    const t=back?.7:.3,f=t/Math.hypot(u,v)
    const nx=a/r*(1-t)+u*f,ny=b/r*(1-t)+v*f
    const nz=((sign*w-1000*a)*nx-(h+1000*b)*ny)/d-.105
    const mag=Math.hypot(nx,ny,nz)
    normal.setXYZ(j,nx/mag,ny/mag,nz/mag)
  }
  if(back)p.setXYZ(j,cx+sign*w*.001,cy-h*.001,lip-d*.001)
}

// Four stations from valley to shoulder, at 1/4 intervals. Keep the
// original terminal seat. Millimetres relative to the bent blank:
//   proportional spread and rise, fixed spread, rise and forward reach.
// Fit both the frontal silhouette and the underside seen from the court.
// On the two flanking roofs only the outer two stations differ.
const face=[[0,0,0,-20,37],[6,0,0,-17,34],[13,0,0,-6,14],[18,0,0,-2,2]]
const valley=[0,0,0,-12,21]
const flank=[13,0,7,-13,26]
const eastFold=[valley,flank,[23,-4,-1,10,0],[25,-4,9,25,-8]]
const diagonalFold=[valley,flank,[23,-4,8,9,-1],[25,-4,10,24,-13]]
const flareGain=[0,.16,.4,.32]
export function turnEar(socket,slot,p,id,x,lower,scale,flare){
  const d=Math.abs(x)*4
  const i=x<0?slot-1:slot
  const width=socket.widths?.[i]||socket.median
  const amount=lower?1+.06*(20-width):1
  const fold=socket===east?eastFold:diagonalFold
  const [spread,rise,out,up,forward]=(lower?fold:face)[d]
  const step=Math.max(0,-Math.sign(x)*flare-.003)*flareGain[d]
  const offset=Math.min(28,spread*amount)*scale+out*.001
  // A narrow wing tile must still turn towards its fixed endpoint.
  // Cap the spread to retain part of the last 33.375 mm interval.
  const spreadLimit=d===3?29*scale:offset
  p.setXYZ(id,p.getX(id)+Math.sign(x)*Math.min(offset,spreadLimit),
    p.getY(id)+(up+rise*amount)*.001,p.getZ(id)+forward*.001-step)
}

// Area-weighted normals, evaluated once in local coordinates. The three
// islands have independent vertices at the two folds, including the
// resampled scallops. A smooth normal across the lip would erase its edge.
export function settleEar(g,start,base,tmp,triangles){
  const {position:p,normal}=g.attributes
  const idx=g.index.array
  tmp.fill(0)
  const stop=start+3*triangles
  for(let i=start;i<stop;i+=3){
    const a=idx[i],b=idx[i+1],c=idx[i+2]
    const x=p.getX(a),y=p.getY(a),z=p.getZ(a)
    const u=p.getX(b)-x,v=p.getY(b)-y,w=p.getZ(b)-z
    const s=p.getX(c)-x,t=p.getY(c)-y,r=p.getZ(c)-z
    const nx=v*r-w*t,ny=w*s-u*r,nz=u*t-v*s
    for(let j=i;j<i+3;j++){
      const k=(idx[j]-base)*3
      tmp[k]+=nx;tmp[k+1]+=ny;tmp[k+2]+=nz
    }
  }
  for(let j=0;j<tmp.length;j+=3){
    const x=tmp[j],y=tmp[j+1],z=tmp[j+2]
    const n=Math.sqrt(x*x+y*y+z*z)
    if(n)normal.setXYZ(base+j/3,x/n,y/n,z/n)
  }
}
