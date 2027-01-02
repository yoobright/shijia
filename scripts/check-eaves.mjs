// Inspect real renderer buffers, including the fallback used for the plates.
// Run check-eave-joints.py and check-roof-frame.py for solid intersections.
import assert from 'node:assert/strict'
import {Vector3} from 'three'
import {testAssembly,matrices,cuts} from './roof-fixtures.mjs'
import {checkInstalledEars,installedFaces} from './check-wing-slots.mjs'
import {untextured} from './untextured.mjs'
import {fitCompleteEave,fitHipCrossing,hipStock} from '../src/eave-joints.js'
import {roofStock} from '../src/roof-frame.js'
import {packReturnFaces} from '../src/return-seats.js'
import {assembleTower} from '../src/assemble.js'
import field from '../src/eave-access.json' with {type:'json'}

const patches=hipStock(),roof=roofStock()
// Only rows with a single, complete replacement in both LODs may
// bypass fitting. The retained stream geometry must be bit-identical.
const full=new Map()
for(const sid of [121,460,584]){
  const row=cuts[sid]
  for(const rule of [row.far,row.near])assert.deepEqual(rule,[rule[0],0,rule[0]])
}
const count=g=>g.index.count/3
const x=new Vector3(),y=new Vector3()
for(const [sid,g] of Object.entries({...patches,...roof})){
  const {position:p,normal:n,uv,tangent:t}=g.attributes
  assert.equal(atob(field[sid][0]).length,Math.ceil(p.count/2),sid)
  assert.equal(atob(field[sid][1]).length,Math.ceil(count(g)/8),sid)
  assert.equal(g.userData.contacts.faces,count(g))
  for(let i=0;i<n.count;i++){
    assert(Number.isFinite(x.fromBufferAttribute(p,i).lengthSq()))
    assert(Number.isFinite(uv.getX(i)+uv.getY(i)))
    x.fromBufferAttribute(n,i)
    y.fromBufferAttribute(t,i)
    assert(Math.abs(x.lengthSq()-1)<.0001&&Math.abs(y.lengthSq()-1)<.0001)
    assert(Math.abs(x.dot(y))<.0001&&Math.abs(t.getW(i))===1)
  }
  // Every projection, including the ends of sloping wood, has area.
  for(let i=0;i<g.index.count;i+=3){
    const a=g.index.getX(i),b=g.index.getX(i+1),c=g.index.getX(i+2)
    const det=(uv.getX(a)-uv.getX(c))*(uv.getY(b)-uv.getY(c))-
      (uv.getY(a)-uv.getY(c))*(uv.getX(b)-uv.getX(c))
    assert(Math.abs(det)>1e-11,sid+' collapsed UV')
  }
}
function compare(g,patch,skip=0){
  const pos=g.attributes.position,q=patch.attributes.position
  const start=g.index.count-patch.index.count-skip*3
  assert(start>=0)
  for(let j=0;j<patch.index.count;j++){
    const a=g.index.getX(start+j),b=patch.index.getX(j)
    if(x.fromBufferAttribute(pos,a).distanceToSquared(y.fromBufferAttribute(q,b))>1e-12)return false
  }
  return true
}
function packed(g){
  const old=g.index.array.slice(),exposed=packReturnFaces(g)??old.length
  assert.equal(packReturnFaces(g)??old.length,exposed)
  assert(exposed%3===0&&exposed>=0&&exposed<=old.length)
  // Same oriented triangles before and after packing, with multiplicity.
  if(exposed!==old.length){
    function keys(a){
      const list=[]
      for(let i=0;i<a.length;i+=3)list.push(a[i]+','+a[i+1]+','+a[i+2])
      return list.sort()
    }
    assert.deepEqual(keys(old),keys(g.index.array))
  }
  return (old.length-exposed)/3
}
function frame(m,ids){
  const g=m.geometry
  assert.equal(matrices(m).length,1)
  const kind=m.material.name==='black'?'mast':'attic'
  assert(!ids.has(kind))
  ids.add(kind)
  assert.equal(count(g),count(roof[kind]))
  assert(compare(g,roof[kind]))
  return packed(g)
}
// The vertex shader adds a shift in [0,1) to U. No cedar face may
// straddle two paint ranges, even in a non-instanced detail file.
function checkWell(m){
  if(m.material.name!=='cedar')return
  const g=m.geometry,{position:p,uv}=g.attributes
  let painted=0
  for(let i=0;i<g.index.count;i+=3){
    const ids=[0,1,2].map(j=>g.index.getX(i+j))
    if(ids.every(j=>p.getY(j)<=47))continue
    const u=ids.map(j=>uv.getX(j))
    const code=x=>x<24?0:x<40?1:x<56?2:3
    const id=code(Math.min(...u))
    assert.equal(code(Math.max(...u)+1),id,m.name+' paint boundary through a face')
    if(!g.userData.roofFrame)assert.equal(id,0,m.name+' unintended tint')
    if(id===2)painted++
  }
  if(g.userData.roofFrame)assert(painted>0&&painted<100,'well painting outside the lid')
}
function toe(m,list){
  const g=m.geometry
  for(const t of matrices(m)){
    const i=Math.round(Math.atan2(t[8],t[10])*4/Math.PI+8)%8
    assert.equal(Boolean(g.userData.westToe),i===7,'toe assigned to wrong corner')
    assert.equal(count(g),12+(i===7?302:158),'missing earth toe at '+i)
    list.push(i)
  }
}
function run(high){
  const toes=[],wing=[]
  const all={},ids=new Set()
  let removed=0,added=0,hits=0
  for(const m of testAssembly(high)){
    const g=m.geometry,{sid,roofFrame}=g.userData
    if(roofFrame){
      removed+=frame(m,ids)
      added+=count(g)
      continue
    }
    checkWell(m)
    if(sid===212)toe(m,toes)
    const row=cuts[sid]
    if(!row)continue
    const tx=matrices(m)
    for(const t of tx)(all[sid]??=[]).push(Math.round(Math.atan2(t[8],t[10])*4/Math.PI+8)%8)
    const eye=g.userData.eye
    // The opening replaces the end of a lining before its hip cuts.
    // Check each wall independently of the fitter's fallback selection.
    let rule=high?row.near:row.far
    if(eye&&sid===216)rule=[{w:260,nw:260}[eye],12,48]
    if(eye&&sid===445)rule=[{w:192,nw:232,se:232,n:276}[eye],12,36]
    const keep=rule.reduce((n,v,i)=>i>0&&i%2===0?n-v:n)
    const patch=patches[sid]
    // These four batches also contain the 12-triangle underlay.
    // Its replacement follows the untouched eave patch in the index.
    const deck=({216:204,321:180,445:180,565:180})[sid]||0
    // The fifth-storey hip is cut in the 37-stick source. Fitting the
    // 36-stick run then removes the entire axial cylinder, in addition
    // to the independent replaced triangles at the corner.
    const centre=sid===598?(high?154:88):0
    const delta=(deck?deck-12:0)-centre
    assert.equal(count(g),keep+(patch?count(patch):0)+delta,'missing cut '+sid)
    if(patch)assert(compare(g,patch,deck),'replaced a different face '+sid)
    if(g.userData.fullEave){
      assert([121,460,584].includes(sid))
      assert(fitCompleteEave(g,sid))
      if(high){
        const resident=full.get(sid)
        assert.deepEqual(g.index.array,resident.index.array)
        for(const [k,a] of Object.entries(resident.attributes))assert.deepEqual(g.attributes[k].array,a.array)
      }else full.set(sid,g.clone())
    }
    const before=g.index.array
    assert.equal(fitHipCrossing(g,m.material,sid),undefined)
    assert.equal(before,g.index.array)
    const hidden=packed(g)
    if(sid===460||sid===461)wing[sid-460]=installedFaces(g,g.index.count-3*hidden)
    removed+=hidden*tx.length
    added+=tx.length*(count(g)-rule[0])
    hits+=tx.length
  }
  checkInstalledEars(wing[0],wing[1],high)
  assert.equal(full.size,3)
  assert.equal(ids.size,2)
  assert.deepEqual(toes.sort(),[0,1,2,3,4,5,6,7])
  for(const sid in cuts)assert.deepEqual(all[sid].sort(),[0,1,2,3,4,5,6,7])
  console.log(high?'Detail':'Overview',hits,'eave rows. Face delta including new frame, before retiring #614',added,'packed contacts',removed)
}
run(false)
run(true)

const scene=await untextured()
const retired=new Set()
const toes=[],found=new Set(),ids=new Set(),seen=new Set()
for(const m of assembleTower(scene)){
  const g=m.geometry
  if(m.material.name==='mud'&&m.name.startsWith('L2_')&&g.boundingBox.max.y>22)toe(m,toes)
  // Verify the four *previous* solids have gone, even when the
  // carved replacements are present. The fallback keeps them in
  // their own node. The stream has both roofs in 118.
  if(m.name.startsWith('L1_明层·枋檩与乳栿')&&m.material.name==='under'){
    assert.equal(count(g),0,'first-storey blank over a finished lap')
    retired.add(g)
  }
  if(seen.has(g))continue
  seen.add(g)
  checkWell(m)
  if(g.userData.roofFrame){frame(m,ids);continue}
  if(!/^L[1-5]_/.test(m.name))continue
  if(m.name.includes('屋架·槫与蜀柱'))assert(count(g)<=60,m.name)
  if(m.name==='L5_明层·内槽铺作_2')assert.equal(count(g),732)
  if(!g.index?.count)continue
  for(const [sid,p] of Object.entries(patches)){
    if(count(g)<count(p)||!compare(g,p))continue
    assert(!found.has(sid)||sid==='565')
    found.add(sid)
  }
}
assert.equal(retired.size,1)
assert.equal(ids.size,2)
assert.deepEqual(toes.sort(),[0,1,2,3,4,5,6,7])
assert.deepEqual(found,new Set(Object.keys(patches)))
console.log('Verified all',found.size,'eave templates and a single axial roof in the plate renderer')
