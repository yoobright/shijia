import assert from 'node:assert/strict'
import {BufferGeometry,BufferAttribute} from 'three'
import {fitInfill,courses} from '../src/infill-geometry.js'

const near=(a,b)=>Math.abs(a-b)<.0001
const K=Math.SQRT2-1
// Targets are absolute elevations in both products. Include the porch,
// which shares the first storey's level but has its own continuous boards.
const targets=[
  [8.012,8.5701,14.9825,.050],[12.531,13.086,11.5375,.040],
  [21.272,21.832,11.037,.010],[30.034,30.586,10.6585,.045],
  [38.745,39.305,10.2255,.010],[46.483,47.2181,9.638,.056]
]
export function checkInfill(doc,attribute,name){
  const results=targets.map(()=>({walls:0,planes:0,boards:0,backs:0}))
  let faces=0,wallFaces=0
  for(const [idx,mesh] of doc.meshes.entries())for(const f of mesh.primitives){
    const id=f.material
    if(![26,30,33].includes(id))continue
    const g=new BufferGeometry()
    const input=attribute(f.attributes.POSITION)
    const indices=attribute(f.indices)
    g.setAttribute('position',new BufferAttribute(input.slice(),3))
    g.setIndex(new BufferAttribute(indices.slice(),1))
    for(const [key,kind,n] of [['normal','NORMAL',3],['uv','TEXCOORD_0',2],['tangent','TANGENT',4]]){
      if(f.attributes[kind]!=null)g.setAttribute(key,new BufferAttribute(attribute(f.attributes[kind]).slice(),n))
    }
    const m=name.startsWith('overview')?doc.materials[id]:id
    fitInfill(g,m)
    const {position:p}=g.attributes
    const {min,max}=g.boundingBox
    if(max.x-min.x<7)continue
    const count=doc.nodes.filter(n=>n.mesh===idx).reduce((sum,n)=>{
      const rot=n.extensions?.EXT_mesh_gpu_instancing?.attributes.ROTATION
      return sum+(rot==null?1:doc.accessors[rot].count)
    },0)
    const extra=g.index.count-indices.length
    assert.deepEqual(g.index.array.subarray(0,indices.length),indices)
    if(extra){
      assert(id===26||id===33)
      assert.equal(extra,id===26?30:6)
      assert.equal(p.count,input.length/3+(id===26?20:4))
      for(const a of Object.values(g.attributes)){
        assert.equal(a.count,p.count)
        assert(a.array.every(Number.isFinite))
      }
      for(const i of g.index.array.slice(indices.length)){
        assert(i>=input.length/3&&i<p.count)
        if(id===26)assert(near(p.getZ(i),9.704))
      }
      if(id===26)faces+=extra/3*count
      else wallFaces+=extra/3*count
    }
    for(const [j,[base,top,r,front]] of targets.entries()){
      if(min.y>base+.8||max.y<base||min.z>r+.08||max.z<r-.10)continue
      const row=results[j]
      if(id===33){
        if(!near(min.y,base-.004))continue
        const start=input.length/3,uv=g.attributes.uv
        assert(near(Math.max(...Array.from({length:start},(_,i)=>p.getY(i))),top+.004))
        assert(near(max.z,r+front),name+' plaster extent '+j)
        assert(near(max.x,(r+front)*K)&&near(-min.x,max.x))
        assert.deepEqual(uv.array.subarray(0,2*start),attribute(f.attributes.TEXCOORD_0))
        assert.equal(extra,j<2?6:0)
        if(j<2){
          const {cap,n,h,oxide,reveal}=courses[j],pitch=(cap+.035-h)/n
          assert.equal(oxide,0)
          assert(p.getY(start)<top+pitch-reveal && max.y>top+(n-1)*pitch)
          for(let i=start;i<p.count;i++){
            assert(near(p.getZ(i),r+front)&&near(Math.abs(p.getX(i)),max.x))
            // Plain lime in both the overview and the streamed 512px crop.
            const local=(uv.getY(i)*4096-3584)/512
            assert(local>.52&&local<.98)
            assert(g.attributes.normal.getZ(i)>.99)
          }
        }
        row.walls++
        row.planes+=count
        continue
      }
      const edges=[]
      let low=Infinity,high=-Infinity,original=-Infinity
      for(let i=0;i<input.length/3;i++){
        const z=p.getZ(i),y=p.getY(i)
        if(y<base+.3||y>base+1.7||!near(Math.abs(p.getX(i)),z*K))continue
        if(!near(z-r,id===26?.077:-.090))continue
        edges.push(y)
        low=Math.min(low,y)
        high=Math.max(high,y)
        original=Math.max(original,input[i*3+1])
      }
      if(!Number.isFinite(low))continue
      assert(near(low,top-(id===26?0:.001)),name+' lower edge '+id+' tier '+j+' '+low)
      assert(near(high,original),name+' upper edge '+j)
      if(id===26){
        row.boards+=count
        const {cap,n,h}=courses[j]
        const pitch=(cap+.035-h)/n
        assert(near(base+cap,high),name+' stacked beam cap '+j)
        for(let k=0;k<n;k++){
          const gap=j<2&&k<n-1?[.082,.090][j]:.035
          assert(edges.some(y=>near(y,top+pitch*k)))
          assert(edges.some(y=>near(y,top+pitch*(k+1)-gap)))
        }
        if(j<2)for(let i=0;i<p.count;i++){
          if(!near(input[3*i+2],r+.051)||p.getY(i)>=high-.004)continue
          assert(p.getZ(i)<r+front-.02,name+' joint obscures the lime')
        }
      }else row.backs+=count
    }
    const before=p.array.slice()
    fitInfill(g,m)
    assert.deepEqual(g.attributes.position.array,before)
    assert.equal(g.index.count,indices.length+extra)
  }
  assert.deepEqual(results,targets.map(()=>({walls:3,planes:8,boards:8,backs:8})))
  assert.equal(faces,80)
  assert.equal(wallFaces,32)
  console.log(name,'verified infill bounds, upper boards and backing on 48 facades')
}
