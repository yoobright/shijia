import {porchSocket,socketFoot} from './porch-sockets.js'
import {lengths} from './eave-grid.js'
import {fitCoping} from './porch-coping.js'
import {eaves} from './roof-tiles.js'
import rows from './eave-rows.json' with {type:'json'}

// The source sections use 249, 263 and 285 parts per thousand of the
// original pitch for the barrel, flared toe and round end respectively.
// Work from the fitted end diameters, including on the shifted west runs.
// The silhouette on the east porch has a narrow round crown and
// spreads towards the foot. Let the haunch open into the clay fillet,
// with no change to the last station, bearing width or disc.
export const porchSpread=.019
export function clayHaunch(c,d){
  return porchSpread*c**3*ease((d-.04)/.85)
}
const radius=rows.diameterMm.map(mm=>mm/2000)
export const widening=radius.map(r=>r*(1-249/285))
const toe=radius.map(r=>r*(1-263/285))
export const spring=[0,0,0,.155,.158,0]
// Fitted crown offsets at the first exposed course, in metres. Derived
// from the cover-to-disc heights, not from the length of any one pin.
// The rear run, the two feet and the sleeve ring remain fixed.
export const coverRise=[0,0,.037,.044,.059,0]
const fitted=new WeakSet()

function ease(u){
  u=Math.max(0,Math.min(1,u))
  return u*u*(3-2*u)
}

// Original cover sections are sampled at multiples of 30 degrees.
// The coarser mesh retains a subset of those same stations.
export function chord(x){
  const a=Math.abs(x)
  return Math.sign(x)*(a>.90?1:a>.65?Math.sqrt(.75):a>.20?.50:0)
}

// Every barrel has two foot vertices at the lip. The four corners of
// the closure share their X positions, even on a swept wing.
// Restore the lift and sweep present on the barrel at the lip. Derive
// each wing's displacement from its own underside, without a side table.
const heel=ease(.001/.131)
const follow=(ease(.320/.441)-heel)/(1-heel)
function closeEnds(p,count,r){
  if(p.count!==count*4)return false
  for(let i=0;i<p.count;i+=4){
    const x=(p.getX(i)+p.getX(i+2))*.5
    let tip=i
    for(let j=i+1;j<i+4;j++)if(p.getZ(j)>p.getZ(tip))tip=j
    const end=p.getZ(tip),top=p.getY(tip)
    for(let j=i;j<i+4;j++){
      p.setX(j,x+(p.getX(j)<x?-r:r))
      // Return the underside to the two barrel feet at the eave.
      // The old edge ended 9 mm behind and 37 mm below the spring.
      const y=p.getY(j),z=p.getZ(j)
      if(z<end-.06)p.setXYZ(j,p.getX(j),y+.012+follow*(top-y-.025),z+.009+follow*(end-z-.130))
    }
  }
  return true
}

// The backing and sleeve share the same rear ring but not its index or
// winding. Recover the centre from opposite extents, excluding the sleeve's
// duplicated seam and forward rim. Leave the following drip strips alone.
function fitRings(p,count,r,sleeve,normal){
  const tail=sleeve?28:8
  const coarse=p.count===count*(sleeve?18:8)+(count+1)*tail
  const stride=sleeve?(coarse?18:34):(coarse?8:16)
  const apron=sleeve&&!coarse?54:tail
  if(p.count!==count*stride+(count+1)*apron)return false
  const socket=porchSocket(p,count,count*stride)
  for(let i=0;i<count*stride;i+=stride){
    const rear=p.getZ(i)+.028
    let x0=Infinity,y0=Infinity,x1=-Infinity,y1=-Infinity
    for(let j=i;j<i+stride;j++){
      if(p.getZ(j)>rear)continue
      const x=p.getX(j),y=p.getY(j)
      x0=Math.min(x0,x);x1=Math.max(x1,x)
      y0=Math.min(y0,y);y1=Math.max(y1,y)
    }
    const cx=(x0+x1)*.5,cy=(y0+y1)*.5
    for(let j=i;j<i+stride;j++){
      if(socket&&p.getY(j)<=cy+.0001){
        socketFoot(p,sleeve?normal:null,j,cx,cy,rear+.029,r)
        continue
      }
      if(p.getZ(j)>rear)continue
      const x=p.getX(j)-cx,y=p.getY(j)-cy
      const scale=r/Math.sqrt(x*x+y*y)
      p.setXY(j,cx+x*scale,cy+y*scale)
    }
  }
  return true
}

// Move the cover and the pan together where the brick skirt hid too
// much of the slope in so3 and so4. Leave the diagonal bed and the
// last exposed tile intact. Apply before generating extra pan stations,
// so the depth pass, the neutral model and the textured one agree.
export function fitRoof(g,m){
  if(m===44||m?.name==='ridge_lime44')return fitCoping(g)
  const cover=m===39||m===40||m?.userData?.surface==='roll'
  const end=m===35||m?.name==='eave'
  const sleeve=m===42||m?.name==='cap2_ceramic42'
  const back=m===41||m?.name==='cap_ceramic41'
  if(!cover&&!end&&!sleeve&&!back&&m!==34&&m?.userData?.surface!=='pan')return
  if(fitted.has(g))return
  fitted.add(g)
  const {position:p,normal:n}=g.attributes
  const level=eaves.findIndex(f=>p.getY(0)<f.below)
  const {front,depth,wing}=eaves[level]
  const r=radius[level]
  if(end||sleeve||back){
    // The fascia and the separate hip terminals reuse these materials.
    if(!lengths[level].some(n=>end?closeEnds(p,n,r):fitRings(p,n,r,sleeve,g.attributes.normal)))return
    if(g.boundingBox)g.computeBoundingBox()
    if(g.boundingSphere)g.computeBoundingSphere()
    return
  }
  const lift=spring[level]
  if(!lift&&!cover&&level!==0)return
  for(let i=0;i<p.count;i++){
    const z=p.getZ(i),x=p.getX(i),d=front-z
    const nx=n.getX(i)
    let axis=x
    if(cover){
      // Undo the plan flare before separating the last station (+121 mm)
      // from the normal barrel. Near the hip both can be beyond front.
      const c=chord(nx)
      axis=x-c*(r-widening[level])
      const tip=Math.min(1,Math.max(0,2*Math.abs(axis)/(.41421356*z)-1))
      const mouth=-d-wing*tip**4>.065
      const dr=mouth?toe[level]:widening[level]
      axis=x-c*(r-dr)
      // Keep the semicircular crown clear of the bed. Turn the outer
      // chords down into the pan instead of leaving the sides open.
      // The end station extends 9 mm into a sleeve 112 mm from the
      // lip. Back off 16 * 9 / 112 mm to meet its rear crown exactly.
      const foot=Math.abs(c)===1
      const taper=1-ease((d-.34)/1.96)
      const rise=coverRise[level]*taper*(1-.53*c*c)
      const dh=foot?(mouth?0:-.025):(mouth?-.00128:.016+rise)
      const shoulder=level===0?clayHaunch(c,d):0
      p.setXY(i,axis+c*r+shoulder,p.getY(i)+Math.sqrt(1-c*c)*dr+dh)
    }
    // Stop the uphill tail on the outer wall plane. The old
    // 137.5 mm of stock under the wall broke through the sill.
    // Translate each whole station along its pitch, crown and feet
    // together. Preserve every radial run on the splayed pan.
    if(level===0&&Math.abs(z-11.73)<.00001){
      const rise=11.8675-z
      if(!cover)p.setX(i,x*11.8675/z)
      p.setY(i,p.getY(i)-.519*rise)
      p.setZ(i,11.8675)
    }
    if(!lift)continue
    const side=Math.abs(axis)/(.41421356*z)
    const weight=1-ease((side-.65)/.34)
    const t=Math.max(0,Math.min(1,(d-.22)/(depth-.76)))
    p.setY(i,p.getY(i)+lift*weight*ease(t))
    const ny=n.getY(i),nz=n.getZ(i)+ny*lift*weight*6*t*(1-t)/(depth-.76)
    const mag=Math.sqrt(nx*nx+ny*ny+nz*nz)
    n.setXYZ(i,nx/mag,ny/mag,nz/mag)
  }
  // The importer already supplied bounds in the overview. Expand by
  // the maximum displacement instead of traversing the mesh twice.
  // Streamed geometries without bounds are measured after all fits.
  const spread=cover?widening[level]+(level===0?porchSpread:0):0
  if(g.boundingBox){
    g.boundingBox.min.x-=spread
    g.boundingBox.max.x+=spread
    if(cover)g.boundingBox.min.y-=.025
    g.boundingBox.max.y+=lift+spread+(cover?.016+coverRise[level]:0)
  }
  if(g.boundingSphere)g.boundingSphere.radius+=spread+lift+(cover?.025+coverRise[level]:0)
}
