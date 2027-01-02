import {porchSocket,turnEar,settleEar} from './porch-sockets.js'
import {dripSeat} from './eave-boards.js'
import {BufferAttribute} from 'three'
import {fitSeals} from './seal-faces.js'
import {sectionFor} from './tile-sections.js'

// One detail lip has three separate strips (pan, face and folded return).
// Spend the original 48 triangles on the visible contour. Keep the seats at
// each end, including the two flared junctions at the hips. Fractions are
// across the half-width, depths relative to the original arc in millimetres.
const rim=[.067,.176,.265,.342,.437,.52,.636,1]
const drop=[11.6,2,7.5,8.1,5.6,-1.4,3.7,0]
const lobes=[...rim.map(x=>-x).reverse(),...rim]
const rows=[[-1,-.5,0,.5,1],[-1,-.75,-.5,0,.5,.75,1],lobes,[-1,0,1]]
// Join polylines by nearest interval midpoint. Splitting the strips keeps
// the sharp folds and their different tangent frames and colour islands.
const strip=[]
let start=0
for(let k=0;k<3;k++){
  const a=rows[k],b=rows[k+1],next=start+a.length
  let i=0,j=0
  while(i+1<a.length||j+1<b.length){
    const advance=j+1===b.length||a[i]+a[i+1]<b[j]+b[j+1]
    strip.push(start+i,next+j,advance?start+(++i):next+(++j))
  }
  start=next+b.length
}

function scallop(g,base,offset,depth,stamp,strength){
  const {position,normal,tangent,uv,color}=g.attributes
  const attrs=[position,normal,tangent,uv,color]
  for(const a of attrs){
    if(!a)continue
    const w=a.itemSize,src=a.array.slice(base*w,(base+54)*w)
    let out=base
    for(let k=0;k<6;k++){
      const low=k===3||k===4
      const row=rows[[0,1,1,2,2,3][k]]
      for(const [j,x] of row.entries()){
        const u=(x+1)*4,i=Math.min(7,Math.floor(u)),t=u-i
        for(let c=0;c<w;c++){
          const p=(9*k+i)*w+c
          a.array[out*w+c]=src[p]+t*(src[p+w]-src[p])
        }
        if(a===position){
          if(low){
            const d=drop[j<8?7-j:j-8]*depth*.001
            a.setY(out,a.getY(out)-d)
            a.setZ(out,a.getZ(out)+d*.26)
          }
          if(k===2||k===3)stamp.setXYZ(out,(x+1)/2,k-2,strength)
        }
        out++
      }
    }
  }
  const index=g.index.array
  for(let j=0;j<strip.length;j++)index[offset+j]=base+strip[j]
}

// Stations on each of the four sides of the two folded edges, ordered
// left to right. Bend before cutting petals so the fold is watertight.
const tails=[0,3,5,7,9]
// On the simplified underside only the rear centre (23) survives.
// The porch return rests on the front edge of the fascia. Its
// inner rim must be below the last plate so water runs off it.
const coarse=[[1,2,4,6,8],[10,13,15,17,19],[11,12,14,16,18],[20,22,24,25,27]]
function bend(g,i,far,fit,weather,wing,socket,slot){
  const {position:p,normal}=g.attributes
  const half=far?2:4
  // Width of the individual apron in metres per nominal mm. The
  // offset between adjacent circular ends grows towards a swept hip.
  const width=socket?(p.getX(i+(far?19:26))-p.getX(i+(far?10:18)))/267:0
  const step=far?18:34,tip=far?2:1
  const flare=socket&&!wing?p.getZ(step*slot+tip)-p.getZ(step*(slot-1)+tip):0
  const sag=(fit.hollow+6*weather)*(wing?.53:1)
  const gauge=fit.thickness-3*weather
  // The visible ends of the porch watercourses are broader than
  // a parabola. The raised cheeks curve upwards beside the two
  // adjacent discs. Keep their original seats and the central level.
  const cheek=(fit.cheek??0)*(wing?.50:1)
  for(let j=1;j<2*half;j++){
    const x=j/half-1,u=1-x*x
    // Lower the valley and pinch the outer thirds of the return. The
    // four shared seats stay fixed. Set the tail into the pan above.
    // A swept wing needs a little more lift than a straight run.
    const rear=i+(far?tails[j]:j)
    const bearing=cheek ? (wing?.0016:-.00032)*u : (.011+.0002*sag)*u*u
    const stock=cheek ? .0375*u : 0
    p.setY(rear,p.getY(rear)+bearing)
    const heel=i+(far?23:45+j)
    if(stock&&(!far||j===half))p.setY(heel,p.getY(heel)+stock)
    const fall=sag*u*(1.03-.03*u+cheek*x*x*(1.38+.62*x*x))
    const thin=6.75*x*x*x*x*u*fit.relief
    for(let k=0;k<4;k++){
      const id=i+(far?coarse[k][j]:(k+1)*9+j)
      const drop=k<2?fall:fall+gauge*u-thin
      p.setY(id,p.getY(id)-drop*.001)
      if(socket&&!wing){
        turnEar(socket,slot,p,id,x,k>=2,width,flare)
      }else if(k===0||k===3){
        // Tilt the normals of the waterway and underside by the extra
        // fall along the overhang; preserve the hard edge on the die.
        const side=cheek*(-2.76+3.04*x*x+3.72*x*x*x*x)
        const slope=(sag*(2.06-.12*u+side)+(k===3?2*gauge+13.5*x*x*(2-3*x*x)*fit.relief:0))*x/132
        const ny=normal.getY(id),nx=normal.getX(id)-ny*slope
        const nz=normal.getZ(id)+ny*(k===0?(drop+1000*bearing)/189:(drop+1000*stock)/162)
        const mag=Math.sqrt(nx*nx+ny*ny+nz*nz)
        normal.setXYZ(id,nx/mag,ny/mag,nz/mag)
      }
    }
  }
}

const seat=[0,0]

// The projecting return has a shoulder behind the front edge.
// Solve the inner elevation from that edge and from the board under
// each individual pan. Only the underside moves. Neither the opening
// at the front nor the course above it depends on the cut of the die.
function setSeat(p,i,far,deep){
  const back=i+(far?23:deep?52:49)
  const end=i+(far?24:deep?42:40)
  const next=deep&&!far?end+1:end
  const x=p.getX(back),z=p.getZ(back)
  dripSeat(x,seat)
  const y=seat[0],r=seat[1]
  const gauge=.5*(p.getZ(end)+p.getZ(next))-z
  const drop=.5*(p.getY(end)+p.getY(next))
  const t=(r-z)/gauge
  const set=(y-.001-drop*t)/(1-t)
  const offset=set-p.getY(back)
  p.setY(back,set)
  if(!far&&!deep)for(let k=1;k<4;k++){
    const dy=offset*(1-k*k/16)
    for(const j of [back-k,back+k])p.setY(j,p.getY(j)+dy)
  }
  // A centre bearing alone misses the ribs beside it, especially
  // across the hip. For each edge from a buried heel to a fixed lip
  // cap the overlap at the board arris to 3 mm of bedding.
  function lift(k,lo,hi,step=1){
    const j=i+k
    dripSeat(p.getX(j),seat)
    const a=seat[0]-.0029,d=seat[1]-p.getZ(j)
    let h=p.getY(j)
    for(let q=i+lo;q<=i+hi;q+=step){
      dripSeat(p.getX(q),seat)
      h=Math.max(h,a+(seat[0]-.0029-p.getY(q))*d/(p.getZ(q)-seat[1]))
    }
    p.setY(j,h)
  }
  if(far){
    lift(21,20,22,2)
    lift(23,22,24,2)
    lift(23,25,25)
    lift(26,25,27,2)
  }else if(deep){
    lift(51,35,37)
    lift(52,37,48)
    lift(53,48,50)
  }else for(let j=0;j<=8;j++)lift(45+j,Math.max(36,35+j),36+j)
}

// Only the circular sleeves and the drips use this particular row layout.
// Secondary ridge sleeves share the same material but have no drip apron.
export function fitDrips(g,m){
  if(g.hasAttribute('dripFace'))return
  if(m===43||m?.name==='trim')return fitSeals(g)
  if(!(m===42||m?.name==='cap2_ceramic42'))return
  const p=g.attributes.position
  const stamp=new BufferAttribute(new Uint8Array(p.count*3),3,true)
  g.setAttribute('dripFace',stamp)
  const far=g.userData.sid!=null
  // The far mesh retains five stations on each exposed edge. Its index
  // order comes from disks() in scripts/build-overview.mjs (22 triangles).
  const sleeve=far?16:32,apron=far?22:48,width=far?28:54
  const n=(g.index.count/3-apron)/(sleeve+apron)
  if(!Number.isInteger(n)||n<30||p.count!==n*(far?18:34)+(n+1)*width)return
  const fit=sectionFor(n,p.getY(0))
  if(!fit)return
  const first=p.count-(n+1)*width
  const socket=porchSocket(p,n,first)
  const tmp=socket?new Float32Array(3*width):null
  // On unstamped islands, x encodes the sleeve's two rings (.2–.8)
  // and the folded underside (1). No extra buffer or normal heuristic.
  // The exporter interleaves the rings identically on every sleeve.
  // Classify the first one, then replicate its normalized byte chart.
  const stride=far?18:34
  const middle=.5*(p.getZ(0)+p.getZ(far?2:1))
  for(let k=0;k<stride;k++)stamp.setX(k,p.getZ(k)>middle?.8:.2)
  const rings=stamp.array.subarray(0,stride*3)
  for(let i=stride;i<first;i+=stride)stamp.array.set(rings,i*3)
  const offset=Math.round(p.getX(first)*100)
  // 2020, photo (6). From the SE hip, the third complete SE trough
  // and the fifth on the east have distinct flowers. Elsewhere mix
  // softened round impressions and deeper cuts, fixed per original row.
  // The first shoulder x identifies the two asymmetric rows in both LODs.
  const observed=n===40 ? (
    Math.abs(p.getX(first)+5.81529)<.0001 ? 37 :
    Math.abs(p.getX(first)+5.88140)<.0001 ? 5 : null) : null
  for(let j=0;j<=n;j++){
    const i=first+j*width
    const slot=j<n-1?j+1:j===n?n:0
    const clear=slot===observed
    const faint=observed && Math.abs(slot-observed)===1
    const wear=.5+.5*Math.sin(1.71*slot+offset*7.37+n*.17)
    const deep=clear||(!faint&&wear>.69)
    const strength=clear ? 1 : faint ? .46 : deep ? .81+.18*wear : .33+.61*wear
    const depth=clear?1:.75+.24*wear
    bend(g,i,far,fit,wear-.5,slot===0||slot===n,socket,slot)
    if(far){
      // Packed order: five pairs on the face, five on the return.
      for(let k=0;k<5;k++){
        const top=i+coarse[1][k],bottom=i+coarse[2][k]
        stamp.setXYZ(top,k*.25,0,strength)
        stamp.setXYZ(bottom,k*.25,1,strength)
        const d=deep?[0,.001,.0116,.001,0][k]*depth:0
        if(d)for(const id of [bottom,i+coarse[3][k]]){
          p.setY(id,p.getY(id)-d)
          p.setZ(id,p.getZ(id)+d*.26)
        }
      }
    }else if(deep){
      scallop(g,i,3*(sleeve*n+apron*j),depth,stamp,strength)
    }else{
      for(let k=0;k<18;k++)stamp.setXYZ(i+18+k,(k%9)/8,Number(k>=9),strength)
    }
    if(fit.cheek)setSeat(p,i,far,deep)
    if(socket&&slot>0&&slot<n)settleEar(g,3*(sleeve*n+apron*j),i,tmp,apron)
    // On the *unstamped* waterway Y is free. Mark just the buried
    // rear edge, which intersects the last pan at a variable depth.
    if(far){
      for(const k of tails)stamp.setY(i+k,1)
    }else{
      for(let k=0;k<(deep?5:9);k++)stamp.setY(i+k,1)
    }
    // On the valley, reserve 0..24 in the first byte for the lateral
    // position. No overlap with sleeves (51..204) or return (255).
    if(p.getY(i)<12){
      const x0=p.getX(i),x1=p.getX(i+(far?9:deep?4:8))
      for(let k=0;k<(far?10:deep?12:18);k++)
        stamp.array[3*(i+k)]=Math.max(0,Math.min(24,Math.round(12+12*(p.getX(i+k)-.5*(x0+x1))/.156)))
    }
    for(let k=far?20:deep?35:36;k<width;k++)stamp.array[(i+k)*3]=255
  }
}
