import {BufferAttribute} from 'three'
import {eaves} from './roof-tiles.js'
import rows from './eave-rows.json' with {type:'json'}

const octant=Math.tan(Math.PI/8)
const clamp=x=>Math.max(0,Math.min(1,x))
function ramp(a,b,x){
  const t=clamp((x-a)/(b-a))
  return t*t*(3-2*t)
}

// Match the unswept run in roof-finish. Bay integers are cover axes.
// The first and last rows of a wing are wider in plan than at mid-slope.
function station(p,id,fit,offset){
  const x=p.getX(id),z=p.getZ(id)
  const tip=clamp(2*Math.abs(x)/(octant*z)-1)
  const k=clamp(1-(fit.front-z)/fit.lift)
  const sweep=fit.wing*tip**4*k*k*(1+.78*(1-k))
  return x*(1-sweep/z)/fit.pitch+offset
}

// Use the existing slope rings. Between two barrel feet add four chords
// across the clear width. A single hidden span joins adjacent channels.
// The overview keeps the exported index buffer and the analytic normal.
export function fitPanBed(g,material){
  if((material!==34&&material?.userData?.surface!=='pan')||g.hasAttribute('panBed'))return
  const p=g.attributes.position
  const level=eaves.findIndex(f=>p.getY(0)<f.below)
  const fit=eaves[level],offset=(rows.ordinaryPerFace[level]+1)%2*.5
  const sections=level===5?14:9
  if(p.count!==27*sections){
    g.setAttribute('panBed',new BufferAttribute(new Float32Array(p.count*2),2))
    return
  }
  // Vertex order is changed by the exporter. Recover longitudinal runs
  // from the common plan angle before sorting each one from root to lip.
  const runs=new Map()
  for(let i=0;i<p.count;i++){
    const slot=Math.round(1000*p.getX(i)/(octant*p.getZ(i)))
    if(!runs.has(slot))runs.set(slot,[])
    runs.get(slot).push(i)
  }
  const sorted=[...runs.entries()].sort(([a],[b])=>a-b).map(([,ids])=>
    ids.sort((a,b)=>p.getZ(a)-p.getZ(b)))
  if(sorted.length!==27||sorted.some(r=>r.length!==sections))throw Error('Unexpected pan stations')
  const samples=[],indices=[],u=[]
  let last
  for(let j=0;j<sections;j++){
    const begin=samples.length
    for(let k=0;k<sorted.length;k++){
      const a=sorted[k][j],ua=station(p,a,fit,offset)
      samples.push([a,a,0])
      u.push(ua)
      if(k===sorted.length-1)continue
      const b=sorted[k+1][j],ub=station(p,b,fit,offset)
      for(let s=Math.ceil((ua+.006)*8);s/8<ub-.006;s++){
        // The west porch moves by as much as 280 mm. A span hidden
        // under a south roll can lie across an open channel in the west.
        // Keep those samples on that tier and in the splayed outer runs.
        const fan=Math.abs(s/8-offset)>.32*(rows.ordinaryPerFace[level]+1)
        if(level!==0&&!fan&&Math.abs(s/8-Math.floor(s/8)-.5)>.25)continue
        samples.push([a,b,(s/8-ua)/(ub-ua)])
        u.push(s/8)
      }
    }
    // Follow the same channel, even where an oblique hip cuts it short.
    if(j){
      let a=last,b=begin
      while(a+1<begin||b+1<u.length){
        const next=b+1===u.length||(a+1<begin&&u[a]+u[a+1]<u[b]+u[b+1])
        indices.push(a,b,next?++a:++b)
      }
    }
    last=begin
  }
  for(const [key,src] of Object.entries(g.attributes)){
    const size=src.itemSize,out=new src.array.constructor(samples.length*size)
    for(let i=0;i<samples.length;i++){
      const [a,b,t]=samples[i]
      for(let j=0;j<size;j++){
        const x=src.array[a*size+j]
        out[i*size+j]=x+(src.array[b*size+j]-x)*t
      }
    }
    g.setAttribute(key,new BufferAttribute(out,size,src.normalized))
  }
  const {position,normal}=g.attributes
  const bed=new BufferAttribute(new Float32Array(samples.length*2),2)
  for(let i=0;i<samples.length;i++){
    // Retain the reference elevation and normal for the instanced
    // shoulders. In the material pass the west porch uses its own grid.
    const x=position.getX(i),y=position.getY(i),z=position.getZ(i)
    const d=u[i]-Math.floor(u[i])-.5
    const away=1-ramp(.77,1,Math.abs(x)/(octant*z))
    const toe=ramp(0,.32,fit.front-z)
    const seat=level===5?ramp(2.61,3.53,z):1
    const depth=.011+.010*toe
    const rise=(.011-depth*(1-Math.min(1,16*d*d)))*away*seat
    const nx=normal.getX(i),ny=normal.getY(i),nz=normal.getZ(i)
    bed.setXY(i,y,nx)
    position.setY(i,y+rise)
    const slope=Math.abs(d)>.251?0:32*d*depth*away*seat/fit.pitch
    const dx=nx-ny*slope,n=Math.hypot(dx,ny,nz)
    normal.setXYZ(i,dx/n,ny/n,nz/n)
  }
  g.setIndex(indices)
  g.setAttribute('panBed',bed)
  g.computeBoundingBox()
  g.computeBoundingSphere()
}
