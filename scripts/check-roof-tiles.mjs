import assert from 'node:assert/strict'
import {eaves} from '../src/roof-tiles.js'
import rows from '../src/eave-rows.json' with {type:'json'}

// Evaluate the lateral coordinate at the actual pan vertices. Evaluating
// only at the disc centre would hide errors due to the coarser overview.
const clamp=x=>Math.min(1,Math.max(0,x))
function smooth(x){
  const t=clamp(x)
  return t*t*(3-2*t)
}
function station(i,side,[x,z]){
  const {front,lift,wing,pitch}=eaves[i]
  const tip=clamp(2*Math.abs(x)/(Math.tan(Math.PI/8)*z)-1)
  const k=clamp(1-(front-z)/lift)
  x*=1-wing*tip**4*k*k*(1+.78*(1-k))/z
  const end=(rows.ordinaryPerFace[i]-1)/2
  const a=Math.max(0,end-Math.abs(x)/pitch)
  const [outer,inner]=rows.shoulders[side][i].slice(x<0?0:2)
  const offset=outer+(inner-outer)*(clamp(a)+.21*smooth(a-1))
  let shift=Math.sign(x)*offset*(1-smooth((a-1)/6.5))
  if(side==='W'&&i===0){
    const knots=rows.westPorchShiftMm
    const u=1000*(x+end*pitch)
    for(let j=1;j<knots.length;j++){
      const [m,v]=knots[j-1],[n,w]=knots[j]
      shift-=(w-v)*clamp((u-1000*m*pitch-v)/(1000*(n-m)*pitch+w-v))
    }
  }
  return x+shift/1000
}

export function checkRoofTiles(doc,attribute,name){
  const rims=eaves.map(()=>[])
  const counts=eaves.map(()=>({pan:0,roll:0}))
  for(const node of doc.nodes){
    if(node.mesh==null)continue
    const id=node.extensions?.EXT_mesh_gpu_instancing?.attributes.ROTATION
    const n=id==null?1:doc.accessors[id].count
    for(const f of doc.meshes[node.mesh].primitives){
      const m=doc.materials[f.material],kind=m.extras?.surface
      if(kind!=='roll'&&kind!=='pan')continue
      assert(m.normalTexture && m.pbrMetallicRoughness.baseColorTexture && m.pbrMetallicRoughness.metallicRoughnessTexture)
      const a=doc.accessors[f.attributes.POSITION]
      const level=eaves.findIndex(fit=>a.min[1]<fit.below)
      const {front,below,lipV,depth,cap,pan}=eaves[level]
      assert(a.max[1]<below && cap<pan && pan<1)
      counts[level][kind]+=n
      if(kind!=='pan')continue
      const p=attribute(f.attributes.POSITION),uv=attribute(f.attributes.TEXCOORD_0)
      assert(Math.abs(front-a.min[2]-depth)<.002)
      for(let j=0;j<p.length;j+=3){
        const x=p[j],z=p[j+2]
        if(z<front-.001)continue
        rims[level].push([x,z])
        if(Math.abs(x)<.001)assert(Math.abs(uv[2*j/3+1]-lipV)<.001)
      }
    }
  }
  for(const [i,rim] of rims.entries()){
    assert.deepEqual(counts[i],{pan:8,roll:16},name+' tile instances at '+i)
    rim.sort((a,b)=>a[0]-b[0])
    assert(rim.some(([x])=>Math.abs(x)<.001))
  }
  return (i,side,centres)=>{
    const {pitch,radius}=eaves[i],rim=rims[i]
    const u=rim.map(v=>station(i,side,v))
    for(const [k,x] of centres.entries()){
      const b=rim.findIndex(([v])=>v>=x)
      assert(b>0)
      const t=(x-rim[b-1][0])/(rim[b][0]-rim[b-1][0])
      const expected=(k-(centres.length-1)/2)*pitch
      const error=Math.abs(u[b-1]+t*(u[b]-u[b-1])-expected)
      assert(error<radius*.3,name+' exposed pan seam '+side+' '+i+' '+k+' at '+error+' m')
    }
  }
}
