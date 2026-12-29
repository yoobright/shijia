// Use the real multiplicity of each glTF node. In particular L3 has
// two alternating infills, with four instances each. Count *all* the
// affected timber rows, including the seams around the new housings.
import assert from 'node:assert/strict'
import {Matrix4,FrontSide,BackSide,DoubleSide} from 'three'
import {doc} from './bearing-fixtures.mjs'
import {prepareReturn} from './return-fixtures.mjs'
import {packReturnFaces} from '../src/return-seats.js'
import {sortHorizontals,horizontal,hasPlanes} from '../src/horizontal.js'

const copies=new Map()
for(const node of doc.nodes)if(node.mesh!=null){
  const batch=node.extensions?.EXT_mesh_gpu_instancing
  const count=batch?doc.accessors[Object.values(batch.attributes)[0]].count:1
  for(const {extras:{sid}} of doc.meshes[node.mesh].primitives)
    copies.set(sid,(copies.get(sid)||0)+count)
}
for(const close of [false,true]){
  let delta=0,hidden=0,up=0,down=0
  for(const f of doc.meshes.flatMap(m=>m.primitives)){
    const {sid}=f.extras
    if(![22,26,30,31,32,133].includes(f.material))continue
    const {g,delta:change}=prepareReturn(sid,close)
    const n=copies.get(sid),a=g.index.array
    const end=packReturnFaces(g)??a.length
    hidden+=n*(a.length-end)/3
    delta+=n*change
    const mat=doc.materials[f.material]
    const mesh={material:{side:mat.doubleSided?DoubleSide:FrontSide,depthWrite:true},geometry:g}
    const row={instances:[{transform:new Matrix4()}],mesh,original:n>1,level:{position:{y:0}},base:g}
    if(!hasPlanes(row))continue
    const before=a.slice()
    horizontal(row)
    sortHorizontals(g)
    const tri=(arr,i)=>(arr[i]*65536+arr[i+1])*65536+arr[i+2]
    const permutation=new Map()
    for(let i=0;i<end;i+=3){
      const k=tri(before,i)
      permutation.set(k,(permutation.get(k)??0)+1)
    }
    for(let i=0;i<end;i+=3){
      const k=tri(a,i)
      assert(permutation.has(k))
      if(permutation.get(k)===1)permutation.delete(k)
      else permutation.set(k,permutation.get(k)-1)
    }
    assert.equal(permutation.size,0)
    assert.deepEqual(a.subarray(end),before.subarray(end))
    const eye=y=>({isPerspectiveCamera:true,matrixWorld:new Matrix4().makeTranslation(0,y,0)})
    const sun={isOrthographicCamera:true,matrixWorld:new Matrix4().makeRotationX(-.5)}
    const count=()=>Math.min(end,g.drawRange.count)
    function omitted(top){
      const size=count(),start=top?0:size
      assert.equal(g.drawRange.start,top?end-size:0)
      const p=g.attributes.position
      for(let k=start;k<start+end-size;k+=3){
        const i=a[k],j=a[k+1],l=a[k+2]
        assert.equal(p.getY(i),p.getY(j))
        assert.equal(p.getY(j),p.getY(l))
        const dot=(p.getZ(j)-p.getZ(i))*(p.getX(l)-p.getX(i))-
          (p.getX(j)-p.getX(i))*(p.getZ(l)-p.getZ(i))
        assert(top?dot>0:dot<0)
      }
      return n*(end-size)/3
    }
    row.band(true)
    const colour=(h,m=mesh.material)=>mesh.onBeforeRender(null,null,eye(h),g,m)
    colour(72.548)
    down+=omitted(false)
    mesh.onBeforeShadow(null,null,null,sun,g,{side:BackSide})
    up+=omitted(true)
    colour(0)
    omitted(true)
    colour(6,{side:DoubleSide})
    assert.equal(count(),end)
    row.band(false)
    colour(72.548)
    assert.equal(g.drawRange.start,0)
    assert(!Number.isFinite(g.drawRange.count)||g.drawRange.count===a.length)
  }
  const diff=delta-hidden
  console.log(close?'detail':'overview',{delta,hidden,colour:diff-down,shadow:diff-up})
  // Net new submissions on a complete view from the initial camera.
  // The upper bound holds for each pass, not just their average.
  const budget=close?45000:75000
  assert(diff-down<budget&&diff-up<budget)
}
