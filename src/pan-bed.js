import {runCount,sectors,lengths,wingRun} from './eave-grid.js'
import {BufferAttribute} from 'three'
import {eaves} from './roof-tiles.js'
import rows from './eave-rows.json' with {type:'json'}

const octant=Math.tan(Math.PI/8)
const clamp=x=>Math.max(0,Math.min(1,x))
function ramp(a,b,x){
  const t=clamp((x-a)/(b-a))
  return t*t*(3-2*t)
}

// The same 27 source meridians are used in both LODs. Reuse one set
// of channel sections per count. Combining all phases in one mesh
// tessellates the hidden half of every pan on eight slopes.
export function separatePans(root){
  const extra=[],sources=new Map()
  root.updateMatrixWorld(true)
  root.traverse(o=>{
    if(!o.isMesh||o.material.userData.surface!=='pan')return
    const g=o.geometry,level=eaves.findIndex(f=>g.attributes.position.getY(0)<f.below)
    if(lengths[level]?.length===1||g.userData.panRun||g.hasAttribute('panBed'))return
    if(!sources.has(g))sources.set(g,new Map())
    const grids=sources.get(g),groups=new Map()
    const batch=o.isInstancedMesh,axis=o.matrixWorld.clone()
    for(let i=(batch?o.count:1)-1;i>=0;i--){
      if(batch){o.getMatrixAt(i,axis);axis.premultiply(o.matrixWorld)}
      const id=(8+Math.round(4*Math.atan2(axis.elements[8],axis.elements[10])/Math.PI))%8
      const run=runCount(sectors[id],level)
      if(run===rows.ordinaryPerFace[level])continue
      if(!grids.has(run)){
        const split=g.clone()
        // Only the original grid owns a stream id. Both paths retain
        // all the original slope vertices, including the wing shoulders.
        split.userData={mat:34,panRun:run}
        grids.set(run,split)
      }
      if(!batch){o.geometry=grids.get(run);continue}
      if(!groups.has(run)){
        const obj=o.clone()
        obj.geometry=grids.get(run)
        obj.count=0
        obj.name+=' · '+run+' 垄瓦沟'
        groups.set(run,obj)
        extra.push([o.parent,obj])
      }
      const obj=groups.get(run),buffer=o.instanceMatrix.array
      obj.instanceMatrix.array.set(buffer.subarray(i*16,i*16+16),16*obj.count++)
      buffer.copyWithin(i*16,(i+1)*16,16*o.count--)
      o.instanceMatrix.needsUpdate=obj.instanceMatrix.needsUpdate=true
      obj.boundingBox=obj.boundingSphere=o.boundingBox=o.boundingSphere=null
    }
  })
  for(const [parent,obj] of extra)parent.add(obj)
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

// On a shared eight-sided slope, a point beneath a cover on one face
// can be in the open channel on another. Keep all exposed chords and
// the first supporting point inside each foot, across all rotations.
// The grid has eight stations per pitch and spans the full roof mouth.
const grids=new Map()
function coveredStations(level,count,fit){
  const key=level*100+count
  if(grids.has(key))return grids.get(key)
  const mm=fit.pitch*1000
  const grid=new Uint8Array(count*8+1)
  for(let j=0;j<grid.length;j++){
    const x=j/8-count/2
    // Middle runs above the porch already share a full hidden span.
    // Preserve the original contacts there instead of adding new ones.
    if(level!==0&&Math.abs(x)<=.32*count&&Math.abs(x+count/2-Math.round(x+count/2))<.25)continue
    const raw=count/2-1-Math.abs(x)
    const end=x<0?0:2
    for(const side in rows.shoulders){
      if(runCount(side,level)!==count-1)continue
      const fit=rows.shoulders[side][level]
      const along=wingRun(level,raw,mm,fit[end],fit[end+1])
      const factor=clamp(along)+.21*ramp(1,2,along)
      const delta=fit[end]+factor*(fit[end+1]-fit[end])
      let at=j/8+Math.sign(x)*delta*(1-ramp(1,7.5,along))/mm
      if(level===0&&(side==='W'||side==='E')){
        const knots=side==='W'?rows.westPorchShiftMm:rows.eastPorchShiftMm
        const pos=(x+count/2-1)*mm
        for(let n=1;n<knots.length;n++){
          const [a,u]=knots[n-1],[b,v]=knots[n]
          at-=(v-u)*clamp((pos-a*mm-u)/((b-a)*mm+v-u))/mm
        }
      }
      // The innermost 0.16 pitch is at least 25 mm inside the foot.
      if(Math.abs(at-Math.round(at))>.16){
        grid[j]=1
        break
      }
    }
  }
  grids.set(key,grid)
  return grid
}

// Keep the original slope rings. Only the concave profile needs
// extra samples. Individual overlaps belong to the ceramic atlas.
export function fitPanBed(g,material){
  if((material!==34&&material?.userData?.surface!=='pan')||g.hasAttribute('panBed'))return
  const p=g.attributes.position
  const level=eaves.findIndex(f=>p.getY(0)<f.below)
  const bays=(g.userData.panRun??rows.ordinaryPerFace[level])+1
  const fit={...eaves[level],pitch:2*octant*eaves[level].front/bays},offset=bays%2*.5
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
  // Store interpolation records in flat arrays, without allocating a
  // tuple for each sample. Reserve room for all exported breakpoints.
  const grid=coveredStations(level,bays,fit),start=4*bays-8*offset
  const size=p.count+sections*grid.length
  const left=new Uint16Array(size),right=new Uint16Array(size)
  const weight=new Float64Array(size),u=new Float64Array(size)
  const indices=[]
  let count=0,last
  for(let j=0;j<sections;j++){
    const begin=count
    let ua=station(p,sorted[0][j],fit,offset)
    for(let k=0;k<sorted.length;k++){
      const a=sorted[k][j]
      left[count]=right[count]=a
      u[count++]=ua
      if(k===sorted.length-1)continue
      const b=sorted[k+1][j],ub=station(p,b,fit,offset)
      for(let s=Math.ceil((ua+.006)*8);s/8<ub-.006;s++){
        // On the top slope keep all lip samples under the outermost seals.
        // Adjacent shoulder shifts otherwise interpolate across the seal.
        const rim=level===5&&j===sections-1&&Math.abs(s/8-offset)>bays/2-1.5
        if(!grid[s+start]&&!rim)continue
        const us=s/8
        // At the toe of the plaster coping the last two hidden
        // wing channels need only the existing quarter-pitch chords.
        // Keep all exposed and supporting stations below them.
        if(level===0&&j===0&&s%2!==0&&Math.abs(us*fit.pitch)>.88*octant*p.getZ(a))continue
        left[count]=a
        right[count]=b
        weight[count]=(us-ua)/(ub-ua)
        u[count++]=us
      }
      ua=ub
    }
    // Follow the same channel, even where an oblique hip cuts it short.
    if(j){
      let a=last,b=begin
      while(a+1<begin||b+1<count){
        const next=b+1===count||(a+1<begin&&u[a]+u[a+1]<u[b]+u[b+1])
        indices.push(a,b,next?++a:++b)
      }
    }
    last=begin
  }
  for(const [key,src] of Object.entries(g.attributes)){
    const size=src.itemSize,out=new src.array.constructor(count*size)
    for(let i=0;i<count;i++){
      const a=left[i],b=right[i],t=weight[i]
      for(let j=0;j<size;j++){
        const x=src.array[a*size+j]
        out[i*size+j]=x+(src.array[b*size+j]-x)*t
      }
    }
    g.setAttribute(key,new BufferAttribute(out,size,src.normalized))
  }
  const {position,normal}=g.attributes
  const bed=new BufferAttribute(new Float32Array(count*2),2)
  for(let i=0;i<count;i++){
    // Retain the reference elevation and normal for the instanced
    // shoulders. In the material pass the west porch uses its own grid.
    const x=position.getX(i),y=position.getY(i),z=position.getZ(i)
    const d=u[i]-Math.floor(u[i])-.5
    const away=1-ramp(.77,1,Math.abs(x)/(octant*z))
    const toe=ramp(0,.32,fit.front-z)
    const seat=level===5?ramp(2.61,3.53,z):1
    const depth=.013+.016*toe
    const rise=(.013-depth*(1-Math.min(1,16*d*d)))*away*seat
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
