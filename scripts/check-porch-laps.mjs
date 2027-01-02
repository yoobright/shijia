// Match the independent detail and overview buffers to the stream paths.
// A roll is an indexed strip with seven vertices from foot to foot.
import assert from 'node:assert/strict'
import {Vector3,Matrix4} from 'three'
import {doc,overview,detail} from './bearing-fixtures.mjs'
import {untextured} from './untextured.mjs'
import {assembleTower} from '../src/assemble.js'
import {fitStreamPart} from '../src/stream.js'
import {fitRoof} from '../src/roof-fit.js'
import {fitPorchLaps} from '../src/porch-laps.js'
import {sectors,runCount} from '../src/eave-grid.js'

const ref=await untextured('yingxian')
for(const m of assembleTower(ref))m.updateMatrix()
ref.updateMatrixWorld(true)
const vector=new Vector3(),matrix=new Matrix4()
const full=new Map()
ref.traverseVisible(o=>{
  if(!o.isMesh||o.material.userData.surface!=='roll')return
  const g=o.geometry
  if(g.attributes.position.getY(0)>13){
    assert(!g.hasAttribute('panBed'))
    return
  }
  if(o.isInstancedMesh)o.getMatrixAt(0,matrix)
  else matrix.identity()
  vector.set(0,0,1).transformDirection(matrix.premultiply(o.matrixWorld))
  const s=(Math.round(Math.atan2(vector.x,vector.z)*4/Math.PI)+8)%8
  assert(s===g.userData.porchSide || s===7&&g.userData.porchSide===5)
  if(!full.has(s))full.set(s,[])
  full.get(s).push(g)
})
function runs(g){
  const p=g.attributes.position,groups=[]
  let count=0
  for(let j=0;j<g.index.count;j++){
    const v=g.index.getX(j)
    if(j%3===0 && v>=count){
      const min=Math.min(v,g.index.getX(j+1),g.index.getX(j+2))
      if(min>=count){
        groups.push([])
        assert.equal(min,count)
      }
    }
    for(;count<=v;count++)groups.at(-1).push(count)
  }
  assert.equal(count,p.count)
  for(const group of groups)group.sort((a,b)=>p.getZ(b)-p.getZ(a)||p.getX(a)-p.getX(b))
  return groups.sort((a,b)=>p.getX(a[3])-p.getX(b[3]))
}
function fitted(g){
  const {position:p,uv}=g.attributes
  assert(!g.hasAttribute('panBed'),'Roll allocated a second UV buffer')
  assert(uv.array instanceof Float32Array)
  return runs(g).map(ids=>Array.from({length:ids.length/7},(_,i)=>{
    const id=ids.slice(i*7,i*7+7)
    const xyz=id.map(j=>new Vector3().fromBufferAttribute(p,j))
    const y=uv.getY(id[0]),step=Math.abs(y),compact=step<40
    const row=compact?2*step:step,pitch=Math.sign(y)*1.52/(7*(compact?.608:.470))
    assert(row>40&&row<64)
    for(const j of id)assert.equal(uv.getY(j),y)
    return {xyz,row,pitch}
  }))
}
const span=new Vector3(),step=new Vector3(),point=new Vector3()
let min=1,max=0,measure=0,added=0,short=0,count=0,joints=0,load=0
function checkCaps(buffers,key,side){
  const coarse=[],stream=[]
  for(const f of buffers){
    const g=overview(f).clone(),h=detail(f)
    const ic=g.index.count,dc=h.index.count
    const before=g.attributes.uv.array.slice()
    const mesh={geometry:g},mat=f.material
    assert.equal(g.userData.mat,mat)
    fitRoof(g,mat)
    fitPorchLaps(g,mat,mesh)
    fitStreamPart(h,g,f.extras.sid)
    assert.equal(g.index.count,ic)
    assert(h.index.count>dc)
    assert(!g.userData.fullEave && !h.userData.fullEave)
    added+=(h.index.count-dc)/3
    for(let j=0;j<h.index.count;j+=3){
      const p=h.attributes.position,i=h.index.getX(j)
      point.fromBufferAttribute(p,i)
      span.fromBufferAttribute(p,h.index.getX(j+1)).sub(point)
      step.fromBufferAttribute(p,h.index.getX(j+2)).sub(point)
      span.cross(step)
      assert(span.lengthSq()>1e-10,'collapsed face')
      assert(span.y>0,'overturned face')
    }
    assert.equal(g.attributes.uv.array.byteLength,before.byteLength)
    for(let i=0;i<before.length;i+=2)assert.equal(g.attributes.uv.array[i],before[i])
    load+=g.attributes.uv.array.byteLength-before.byteLength
    coarse.push(...fitted(g));stream.push(...fitted(h))
  }
  const cmp=(a,b)=>a[0].xyz[3].x-b[0].xyz[3].x
  coarse.sort(cmp);stream.sort(cmp)
  const expected=full.get(side).flatMap(fitted).sort(cmp)
  assert.equal(expected.length,runCount(key,0))
  assert.equal(coarse.length,expected.length)
  assert.equal(stream.length,expected.length)
  for(const [n,rows] of stream.entries()){
    const k=n+1,id=key+k
    const src=coarse[n],target=expected[n]
    assert.equal(rows.length,target.length,id)
    const close=(key==='N'&&[16,17,18,19,21,22,23,28].includes(k))||(key==='W'&&k>=22&&k<=26)
    if(close)short++
    assert(Math.abs(src[0].pitch-(close?.357:.462))<.001,id)
    assert(src[0].row%1>.65 && src[0].row%1<1)
    let overlaps=0
    for(const [j,r] of rows.entries()){
      assert.equal(r.pitch,-src[0].pitch)
      assert(Math.abs(r.row-target[j].row)<.001,id)
      for(const [u,pt] of r.xyz.entries()){
        const deviation=pt.distanceTo(target[j].xyz[u])
        measure=Math.max(measure,deviation)
        assert(deviation<.0001,id+' streamed deviation '+deviation)
        if(j<2||j===rows.length-1)assert(pt.distanceTo(src[j<2?j:src.length-1].xyz[u])<.0001,id+' changed end')
      }
      if(!j)continue
      const prev=rows[j-1]
      assert(prev.row>r.row)
      const gap=prev.xyz[3].z-r.xyz[3].z
      assert(gap>0)
      if(gap>=.014)continue
      assert.equal(Math.round(r.row),Math.round(prev.row))
      assert(Math.floor(prev.row)>Math.floor(r.row))
      const h=r.xyz[3].y-prev.xyz[3].y-.5*(r.xyz[0].y-prev.xyz[0].y+r.xyz[6].y-prev.xyz[6].y)
      min=Math.min(min,h)
      max=Math.max(max,h)
      assert(h>.007&&h<.013,id+' joint height '+h)
      overlaps++
    }
    assert(overlaps>0 && overlaps<=5 && (Math.abs(src[0].xyz[3].x)>5||overlaps===5))
    count++
    joints+=overlaps
  }
}
for(const [side,key] of sectors.entries()){
  const list=doc.meshes.flatMap(m=>m.primitives).filter(f=>f.extras?.chunk?.startsWith('L1-porch-rows-')&&
    f.extras.chunk.split('-').at(-1).includes(String(side))&&[39,40].includes(f.material))
  assert.equal(list.length,2)
  checkCaps(list,key,side)
}
assert.equal(count,392)
assert.equal(load,0)
assert.equal(short,13)
assert(added<38000)
console.log({count,joints,short,min,max,measure,added,load})
