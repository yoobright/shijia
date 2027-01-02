// Only the exposed end of a porch roll needs extra chords. Coarse and
// detailed surfaces share the joint locations and the same tile map.
import {BufferAttribute,Matrix4,Vector3} from 'three'
import {eaves,porchCap} from './roof-tiles.js'
import rows from './eave-rows.json' with {type:'json'}
import {sections} from './tile-sections.js'
import {runCount,sectors} from './eave-grid.js'

const fitted=new WeakSet()
const {cap,front,below}=eaves[0]
const rise=sections[0].roll/1000
// Half-circle sampled at 30° intervals. A lateral offset of zero
// at either foot leaves both bearings on the bed.
const across=[0,-Math.sqrt(.75),-.5,0,.5,Math.sqrt(.75),0]
const above=[0,.5,Math.sqrt(.75),1,Math.sqrt(.75),.5,0]

// In overview, NW and SW share one set of positions and the same gauge.
// A streamed replacement inherits the orientation of the original row.
function bearing(mesh){
  const chunk=mesh.geometry.userData.chunk
  if(chunk)return Number(chunk.split('-').at(-1)[0])
  const axis=new Vector3(0,0,1)
  mesh.updateWorldMatrix(true,false)
  if(mesh.isInstancedMesh){
    const m=new Matrix4()
    mesh.getMatrixAt(0,m)
    axis.transformDirection(m)
  }
  axis.transformDirection(mesh.matrixWorld)
  return (Math.round(Math.atan2(axis.x,axis.z)*4/Math.PI)+8)%8
}

// A shorter local fit at N16–19, N21–23, N28 and W22–26. The oblique
// photo has the corner at x=1188, then N1 at x=1248. Some exposures
// (notably N22 and W24) remain uncertain. See docs/porch-light.md.
function gauge(side,count,x){
  const pitch=2*Math.tan(Math.PI/8)*front/count
  let bay=Math.round(.5*count+x/pitch)
  if(side===6){
    // W26 is almost one nominal pitch to the right of an evenly
    // spaced row. Invert the measured west shifts just as tileBay does.
    const station=x+(.5*count-1)*pitch,knots=rows.westPorchShiftMm
    for(let k=1;k<knots.length;k++){
      const [b,y]=knots[k],end=b*pitch+y*.001
      if(end<station)continue
      const [a,u]=knots[k-1],start=a*pitch+u*.001
      bay=1+Math.round(a+(b-a)*(station-start)/(end-start))
      break
    }
  }
  const short=side===4 && (bay>=16&&bay<=19 || bay>=21&&bay<=23 || bay===28)
    || side===6 && bay>=22&&bay<=26
  return 1.52/(7*(short?porchCap:cap))
}

export function fitPorchLaps(g,m,entry){
  if(m!==39&&m!==40&&m?.userData?.surface!=='roll')return
  const p=g.attributes.position
  if(p.getY(0)>=below||fitted.has(g))return
  fitted.add(g)
  const side=entry.isBufferGeometry?entry.userData.porchSide:bearing(entry)
  g.userData.porchSide=side
  const count=runCount(sectors[side],0)+1
  const coarse=g.userData.sid!=null
  const steps=coarse?new Float32Array(2*p.count):null
  const strips=[]
  let vertices=0,indices=0
  // Both files use contiguous indices per roll but store each curved
  // strip in texture order. Recover stations along the crown, including
  // truncated courses at the hips, before introducing any extra rings.
  const ix=g.index.array
  for(let i=0,lo=0;i<ix.length;){
    let hi=lo-1,start=i
    do{
      hi=Math.max(hi,ix[i],ix[i+1],ix[i+2])
      i+=3
    }while(i<ix.length&&Math.min(ix[i],ix[i+1],ix[i+2])<=hi)
    const n=(hi-lo+1)/7
    if(!Number.isInteger(n)||n<4||i-start!==36*(n-1))throw Error('Unexpected porch roll')
    const id=[]
    for(let j=lo;j<=hi;j++)id.push(j)
    lo=hi+1
    id.sort((a,b)=>p.getZ(b)-p.getZ(a)||p.getX(a)-p.getX(b))
    const arc=[0]
    for(let j=1;j<n;j++){
      const a=id[(j-1)*7+3],b=id[j*7+3]
      arc.push(arc[j-1]+Math.hypot(p.getX(a)-p.getX(b),p.getY(a)-p.getY(b),p.getZ(a)-p.getZ(b)))
    }
    const x=p.getX(id[3])
    const pitch=gauge(side,count,x)
    // Allow a partial course at the terminal. These small variations
    // are estimates, not surveyed offsets for individual tiles.
    const phase=.825+.099*Math.sin(17.5*x+.47)+.053*Math.cos(9.1*x)
    const origin=63+phase
    if(coarse){
      for(let j=0;j<id.length;j++){
        steps[2*id[j]]=origin-arc[Math.floor(j/7)]/pitch
        steps[2*id[j]+1]=pitch
      }
      continue
    }
    const samples=[[0,0,origin],[arc[1],0,origin-arc[1]/pitch]]
    for(let k=0;k<5;k++){
      const at=(phase+k)*pitch
      if(at>arc[n-1]-.132)break
      // The lower piece disappears underneath the higher one. Keep
      // both feet fixed and leave the disc and its collar untouched.
      const h=rise*(.93+.124*Math.sin(12*x+5*k)+.042*Math.sin(31*x+1.73*k))
      samples.push([at-.009,-.28*h,63-k+.011],[at,.72*h,63-k-.011])
    }
    const last=samples[samples.length-1][0]
    for(const d of arc)if(d>last+.073)samples.push([d,0,origin-d/pitch])
    vertices+=7*samples.length
    indices+=(samples.length-1)*36
    strips.push({id,arc,pitch,samples})
  }
  // The pan section attribute is free on rolls. X is distance in
  // courses. Y is pitch in metres, negative only on the detailed LOD.
  if(coarse){
    g.setAttribute('panBed',new BufferAttribute(steps,2))
    return
  }
  const dst=vertices<65535?new Uint16Array(indices):new Uint32Array(indices),metric=new Float32Array(2*vertices)
  const channels=Object.entries(g.attributes).map(([key,a])=>{
    const array=new a.array.constructor(vertices*a.itemSize)
    g.setAttribute(key,new BufferAttribute(array,a.itemSize,a.normalized))
    return {src:a.array,array,width:a.itemSize}
  })
  const pos=g.attributes.position.array
  let n=0,h=0
  for(const {id,arc,pitch,samples} of strips){
    let s=1,first=n
    for(const [d,lip,row] of samples){
      while(arc[s]<d&&s<arc.length-1)s++
      const t=(d-arc[s-1])/(arc[s]-arc[s-1])
      for(let i=0;i<7;i++,n++){
        const j=7*(s-1)+i,a=id[j],b=id[j+7]
        for(const {src,array,width} of channels){
          for(let k=0;k<width;k++){
            const v=src[a*width+k]
            array[n*width+k]=v+t*(src[b*width+k]-v)
          }
        }
        pos[n*3]+=across[i]*lip
        pos[n*3+1]+=above[i]*lip
        metric[n*2]=row
        metric[n*2+1]=-pitch
        if(n>=first+7&&i){
          dst[h++]=n-8;dst[h++]=n-7;dst[h++]=n
          dst[h++]=n-8;dst[h++]=n;dst[h++]=n-1
        }
      }
    }
  }
  g.setAttribute('panBed',new BufferAttribute(metric,2))
  g.setIndex(new BufferAttribute(dst,1))
  g.computeBoundingBox()
  g.computeBoundingSphere()
}
