// Installed bell and surrounding geometry in the local frame of each
// real instance. Streamed inserts follow the same fitting path as the page.
// Units are millimetres, except for the world-space pivot in metres.
import {untextured} from './untextured.mjs'
import {assembleTower} from '../src/assemble.js'
import {fitStreamPart} from '../src/stream.js'
import {doc,detail} from './bearing-fixtures.mjs'
import {bellPivots,bellScales} from '../src/bell-profile.js'
import {missingBell,vaneSeat} from '../src/bell-vane.js'
import {stops} from '../src/gust.js'
import {Vector3,Matrix4,Box3} from 'three'
import assert from 'node:assert/strict'
import {gzipSync} from 'node:zlib'
const full=process.argv.includes('--source'),near=process.argv.includes('--detail')
const root=await untextured(full?'yingxian':'overview')
const rows=new Map(doc.meshes.flatMap(m=>m.primitives.map(f=>[f.extras.sid,f])))
const meshes=[...assembleTower(root)]
for (const m of meshes)m.updateMatrix()
root.updateMatrixWorld(true)
const pins=bellPivots(meshes.find(m=>m.material.userData.surface==='windTongue').material.userData.pivots).flat()
const targets=[]
for(const [k,[x,y,z,axis]] of pins.entries()){
 const tier=k>>1,side=k&1,size=bellScales[k]
 for(let j=0;j<8;j++){
  const rot=new Matrix4().makeRotationY(j*Math.PI/4),p=new Vector3(x,y,z).applyMatrix4(rot)
  const b=rot.clone().setPosition(p)
  const range=new Box3(new Vector3(-.49,-.82,-.49),new Vector3(.49,.42,.49)).applyMatrix4(b)
  targets.push({k,j,tier,side,axis,size,pin:p.toArray(),seat:vaneSeat[k],hinge:tier===4?367:293,
    stop:stops[tier][side],omitted:!!(missingBell(tier,side)&(1<<j)),wood:{},metal:{},range,toPin:b.invert()})
 }
}
const m=new Matrix4(),xform=new Matrix4(),box=new Box3()
const a=new Vector3(),b=new Vector3(),c=new Vector3()
const bind=new Map()
const origins=pins.map(p=>new Vector3().fromArray(p))
for (const o of meshes){
 if(!o.visible||!o.isMesh)continue
 let g=o.geometry
 const {sid,chunk,roofFrame,fullEave}=g.userData
 const metal=o.material.userData.surface?.startsWith('wind')
 // Install the streamed counterpart when the viewer actually has one.
 if(near&&chunk&&!roofFrame&&!fullEave){
  if(!bind.has(g)){
   const f=rows.get(sid);assert(f?.extras.chunk,'no data '+sid)
   const exact=detail(f)
   fitStreamPart(exact,g,sid)
   bind.set(g,exact)
  }
  g=bind.get(g)
 }
 const {position:pos,bellVane:mask,uv}=g.attributes,idx=g.index
 const {start,count}=g.drawRange,end=Math.min((idx??pos).count,start+count)
 if(end<=start)continue
 g.computeBoundingBox()
 for(let ii=0;ii<(o.isInstancedMesh?o.count:1);ii++){
  if(o.isInstancedMesh)o.getMatrixAt(ii,m)
  else m.identity()
  m.premultiply(o.matrixWorld)
  box.copy(g.boundingBox).applyMatrix4(m)
  const sector=(Math.round(4*Math.atan2(m.elements[8],m.elements[10])/Math.PI)+8)%8
  for(const t of targets){
   if(!t.range.intersectsBox(box))continue
   if(metal&&t.j!==sector)continue
   xform.multiplyMatrices(t.toPin,m)
   const key=o.material.name
   // Keep both visible and contact-only surfaces. A local box centred
   // on the pin bounds the swept assembly, independent of camera culling.
   const local=new Float64Array(pos.count*3)
   for(let i=0;i<pos.count;i++)a.fromBufferAttribute(pos,i).applyMatrix4(xform).toArray(local,i*3)
   for(let i=start;i<end;i+=3){
    a.fromArray(local,3*(idx?idx.getX(i):i))
    b.fromArray(local,3*(idx?idx.getX(i+1):i+1))
    c.fromArray(local,3*(idx?idx.getX(i+2):i+2))
    if(Math.min(a.x,b.x,c.x)>.49||Math.max(a.x,b.x,c.x)<-.49||
       Math.min(a.y,b.y,c.y)>.42||Math.max(a.y,b.y,c.y)<-.82||
       Math.min(a.z,b.z,c.z)>.49||Math.max(a.z,b.z,c.z)<-.49)continue
    let dest
    if(metal){
     const v=idx?idx.getX(i):i
     const p=new Vector3().fromBufferAttribute(pos,v)
     const k=2*t.tier+(p.distanceToSquared(origins[2*t.tier])>p.distanceToSquared(origins[2*t.tier+1])?1:0)
     if(t.k!==k)continue
     const omitted=mask.getX(v)&(1<<sector)
     for(let h=1;h<=2;h++)assert.equal(mask.getX(idx?idx.getX(i+h):i+h)&(1<<sector),omitted)
     if(omitted)continue
     const sail=uv.getX(v)-(t.tier*3%8)/8>.62&&p.y<pins[k][1]-.00093*t.size*t.hinge
     const kind=o.material.name==='windMount'?'mount':o.material.name==='windShell'?'shell':sail?'plate':'rod'
     dest=t.metal[kind]??=[]
    }else dest=t.wood[key]??=[]
    for(const v of [a,b,c])dest.push(v.x*1e3,v.y*1e3,v.z*1e3)
   }
  }
 }
}
for (const t of targets){
 delete t.range;delete t.toPin
 if(t.omitted){assert.equal(Object.keys(t.metal).length,0);continue}
 assert(t.metal.mount&&t.metal.shell&&t.metal.rod,'missing metal '+t.k+' '+t.j)
}
const present=targets.filter(t=>!t.omitted)
assert.equal(present.length,94)
assert.equal(present.filter(t=>t.metal.plate).length,91)
process.stdout.write(gzipSync(JSON.stringify(present),{level:1}))
