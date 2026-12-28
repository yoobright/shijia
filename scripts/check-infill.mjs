import assert from 'node:assert/strict'
import {BufferGeometry,BufferAttribute,Vector3} from 'three'
import {fitInfill,courses,pitchOf} from '../src/infill-geometry.js'

const near=(a,b)=>Math.abs(a-b)<.0001
const K=Math.SQRT2-1
// Targets are absolute elevations in both products. Include the porch,
// which shares the first storey's level but has its own continuous boards.
const targets=[
  [8.012,8.5701,14.9825,.050],[12.531,13.086,11.5375,.040],
  [21.272,21.832,11.037,.010],[30.034,30.586,10.6585,.045],
  [38.745,39.305,10.2255,.010],[46.483,47.2181,9.638,.056]
]
// Independent targets for the front of the horizontal, the inset plaster,
// and the *clear* slit after moving the lower edge of the cap.
const boards=[.077,.077,.077,.060,.054,.059]
const walls=[.012,.008,.004,.021,.003,.029]
const slits=[.106,.093,.099,.074,.061,.051]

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
    if(id===33){
      const colors=attribute(f.attributes.COLOR_0).slice()
      g.setAttribute('color',new BufferAttribute(colors,4,true))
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
      assert.equal(id,26)
      assert.equal(extra,30)
      assert.equal(p.count,input.length/3+20)
      for(const a of Object.values(g.attributes)){
        assert.equal(a.count,p.count)
        assert(a.array.every(Number.isFinite))
      }
      for(const i of g.index.array.slice(indices.length)){
        assert(i>=input.length/3&&i<p.count)
        assert(near(p.getZ(i),9.696))
      }
      faces+=extra/3*count
    }
    for(const [j,[base,top,r,front]] of targets.entries()){
      if(min.y>base+.8||max.y<base||min.z>r+.08||max.z<r-.10)continue
      const row=results[j]
      if(id===33){
        if(!near(min.y,base-.004))continue
        const {uv,normal,tangent,color}=g.attributes
        const origNormals=attribute(f.attributes.NORMAL),origUV=attribute(f.attributes.TEXCOORD_0)
        assert.equal(extra,0)
        assert(near(max.z,r+front),name+' plaster extent '+j)
        assert(near(max.x,(r+front)*K)&&near(-min.x,max.x))
        const {cap,wall,reveal,board}=courses[j],pitch=pitchOf(courses[j])
        assert(near(wall,walls[j])&&wall<front&&front<board)
        assert(near(board,boards[j])&&near(reveal,slits[j]))
        const lid=new Set()
        for(let i=0;i<p.count;i++){
          if(origNormals[3*i+1]<.99){
            // Including the upper edge of every painted front.
            assert.equal(uv.getX(i),origUV[i*2])
            assert.equal(uv.getY(i),origUV[i*2+1])
            assert(near(p.getY(i),input[3*i+1]>base?top+.004:base-.004))
            continue
          }
          lid.add(i)
          assert(near(p.getZ(i),r+wall)&&near(Math.abs(p.getX(i)),(r+wall)*K))
          assert(near(p.getY(i),input[3*i+2]>r-.1?top+pitch-reveal-.012:base+cap-.003))
          // The same plain return in both atlas layouts. Test the actual
          // threshold used by stream.js when choosing the 3584 row.
          const local=(uv.getY(i)*4096-3584)/512
          assert(uv.getY(i)>=.9375&&local>.52&&local<.98)
          assert(near(uv.getX(i),p.getX(i)<0?.02:.98))
          assert(normal.getZ(i)>.99&&tangent.getX(i)>.99&&tangent.getW(i)<-.99)
          assert(Math.abs(color.getX(i)-.39)<.003)
        }
        assert.equal(lid.size,4)
        // Verify winding as well as the lighting normal. A back-facing
        // lid would pass the double-sided section but vanish outside.
        let pair=0
        const point=i=>new Vector3().fromBufferAttribute(p,i)
        for(let k=0;k<indices.length;k+=3){
          const corners=indices.subarray(k,k+3)
          if(!corners.some(i=>lid.has(i)))continue
          assert(corners.every(i=>lid.has(i)))
          const [a,b,c]=Array.from(corners,point)
          assert(b.sub(a).cross(c.sub(a)).z>0)
          pair++
        }
        assert.equal(pair,2)
        wallFaces+=pair*count
        row.walls++
        row.planes+=count
        continue
      }
      const edges=[]
      let low=Infinity,high=-Infinity,original=-Infinity
      for(let i=0;i<input.length/3;i++){
        const z=p.getZ(i),y=p.getY(i)
        if(y<base+.3||y>base+1.7||!near(Math.abs(p.getX(i)),z*K))continue
        if(!near(z-r,id===26?boards[j]:-.090))continue
        edges.push(y)
        low=Math.min(low,y)
        high=Math.max(high,y)
        original=Math.max(original,input[i*3+1])
      }
      if(!Number.isFinite(low))continue
      assert(near(low,top-(id===26?0:.001)),name+' lower edge '+id+' tier '+j+' '+low)
      const {cap,n,wall}=courses[j]
      const pitch=pitchOf(courses[j]),gap=slits[j]
      if(id===26){
        row.boards+=count
        assert(near(original,base+cap),name+' stock cap '+j)
        assert(near(high,base+cap-.015-gap),name+' final timber below cap '+j)
        for(let k=0;k<n;k++){
          assert(edges.some(y=>near(y,top+pitch*k)))
          assert(edges.some(y=>near(y,top+pitch*(k+1)-gap)))
        }
        for(let i=0;i<p.count;i++){
          if(!near(input[3*i+2],r+.051)||input[3*i+1]<top||input[3*i+1]>base+cap+.03)continue
          assert(p.getZ(i)<r+wall-.01,name+' joint obscures the lime')
        }
      }else{
        row.backs+=count
        assert(near(high,original),name+' upper edge '+j)
        // The top opening was hidden behind the deep forward cap
        // even when all timber-to-wall distances passed.
        let soffit=Infinity
        for(let i=0;i<p.count;i++){
          if(!near(p.getZ(i),r+.115)||!near(Math.abs(p.getX(i)),(r+.115)*K))continue
          if(p.getY(i)>top&&p.getY(i)<base+cap+.1)soffit=Math.min(soffit,p.getY(i))
        }
        assert(near(soffit,base+cap-.015),name+' cap covers upper bay '+j)
      }
    }
    const before=p.array.slice()
    fitInfill(g,m)
    assert.deepEqual(g.attributes.position.array,before)
    assert.equal(g.index.count,indices.length+extra)
  }
  assert.deepEqual(results,targets.map(()=>({walls:3,planes:8,boards:8,backs:8})))
  assert.equal(faces,80)
  assert.equal(wallFaces,96)
  console.log(name,'verified inset plaster, 96 reused triangles and course clearances on 48 facades')
}
