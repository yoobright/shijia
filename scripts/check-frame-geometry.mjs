// Use the assembled geometry. The overview combines some storeys, and
// the two lower beams can be replaced independently of their supports.
import assert from 'node:assert/strict'
import {Matrix4,Vector3} from 'three'
import {assembleTower} from '../src/assemble.js'
import {fitStreamPart} from '../src/stream.js'
import {untextured} from './untextured.mjs'
import {detail} from './bearing-fixtures.mjs'

const target=new Set([115,116,117,153,203,204,308,309,432,433,552,553])
const tower=await untextured('overview')
const rows={},panels=[],seen=new Set()
function geometry(g){
  const {position:p}=g.attributes
  const points=Array.from({length:p.count},(_,j)=>[p.getX(j),p.getY(j),p.getZ(j)])
  return {points,index:Array.from(g.index.array)}
}
for(const m of assembleTower(tower)){
  m.updateMatrix()
  const g=m.geometry,{sid,coping,chunk}=g.userData
  if(coping){panels.push(m);continue}
  if(!target.has(sid)||seen.has(sid))continue
  seen.add(sid)
  let installed=g
  if(chunk){
    installed=detail({extras:g.userData})
    fitStreamPart(installed,g,sid)
  }
  rows[sid]=[geometry(g),geometry(installed)]
}
assert.deepEqual(seen,target)
tower.updateMatrixWorld(true)
const coping=[],orientations=new Set()
const lookup=new Map(),cell=.00001
let ends=0
// Weld neighbouring octants at 5 microns, without relying on a decimal
// rounding boundary. A 45 degree rotation is stored in float32.
function weld(v){
  const q=v.toArray().map(x=>Math.round(x/cell)),[x,y,z]=q
  for(let i=x-1;i<=x+1;i++)for(let k=z-1;k<=z+1;k++){
    const col=lookup.get([i,y,k].join())
    if(col&&col.distanceTo(v)<cell/2)return col
  }
  assert(!lookup.has(q.join()))
  lookup.set(q.join(),v)
  return v
}
const edges=new Map()
for(const m of panels){
  const {position:p,normal:n,uv,tangent:t}=m.geometry.attributes
  const index=m.geometry.index.array
  for(let j=0;j<p.count;j++){
    const a=new Vector3().fromBufferAttribute(n,j)
    const b=new Vector3().fromBufferAttribute(t,j)
    assert(Math.abs(a.length()-1)<.0001&&Math.abs(b.length()-1)<.0001)
    assert(Math.abs(a.dot(b))<.0001)
  }
  for(let k=0;k<m.count;k++){
    const mat=new Matrix4()
    m.getMatrixAt(k,mat)
    mat.premultiply(m.matrixWorld)
    const angle=Math.round(4/Math.PI*Math.atan2(mat.elements[8],mat.elements[10]))
    orientations.add((angle+8)%8)
    if(index.length>600){
      assert.equal(angle,0,'wrong side for the two angled tablet supports')
      ends++
    }
    const points=Array.from({length:p.count},(_,j)=>weld(new Vector3().fromBufferAttribute(p,j).applyMatrix4(mat)))
    for(let i=0;i<index.length;i+=3){
      const [a,b,c]=index.subarray(i,i+3)
      const x=j=>uv.getX(j)-uv.getX(a),y=j=>uv.getY(j)-uv.getY(a)
      assert(Math.abs(x(b)*y(c)-x(c)*y(b))>1e-6,'collapsed UV')
      const face=[points[a],points[b],points[c]]
      coping.push(face.map(v=>v.toArray()))
      for(let j=0;j<3;j++){
        const u=face[j].toArray().join(),v=face[(j+1)%3].toArray().join()
        assert(u!==v&&!edges.has(u+' '+v),'coincident face')
        if(!edges.delete(v+' '+u))edges.set(u+' '+v,1)
      }
    }
  }
}
assert.equal(orientations.size,8)
assert.equal(ends,1)
assert.equal(edges.size,0,'open joint on porch coping')
if(process.argv.includes('--export'))console.log(JSON.stringify({rows,coping}))
else console.log('Eight continuous coping faces with paired through sockets,',coping.length,'triangles')
