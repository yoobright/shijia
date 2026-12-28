import assert from 'node:assert/strict'
import {Vector3} from 'three'
import {doc,overview,detail} from './bearing-fixtures.mjs'
import {fitUpperCorners} from '../src/upper-corners.js'
import {fitBaseDou} from '../src/third-dou.js'
import {fitBearerContact} from '../src/bearer-contact.js'
import {fitFanSeat} from '../src/fan-seat.js'
import {fitMidBearing} from '../src/mid-bearing.js'

const near=(x,y)=>Math.abs(x-y)<.00001
function area(p,ix,i){
  const [a,b,c]=Array.from(ix.slice(i,i+3),k=>new Vector3().fromBufferAttribute(p,k))
  return b.sub(a).cross(c.sub(a))
}
function fit(f,far){
  const sid=f.extras.sid
  const g=far?overview(f):detail(f),m=far?doc.materials[f.material]:f.material
  fitBaseDou(g,m)
  fitUpperCorners(g,m)
  fitFanSeat(g,m)
  fitBearerContact(g,m)
  const p=g.attributes.position,before=p.clone(),indices=g.index.array
  fitMidBearing(g,m)
  const marker=g.index,used=new Set(g.index.array)
  const loss=sid===235?(far?36:84):sid===338?(far?68:84):sid===712||sid===713?4:0
  assert.equal((indices.length-g.index.count)/3,loss,'unexpected triangle delta '+sid)
  for(let k=0;k<indices.length;k+=3){
    const tri=indices.slice(k,k+3)
    if(tri.some(i=>!used.has(i))){
      assert(tri.every(i=>!used.has(i)))
      continue
    }
    const a=area(before,indices,k),b=area(p,indices,k)
    if(a.distanceToSquared(b)>1e-17)assert(a.dot(b)>0,'inverted or collapsed face '+sid+' '+k)
  }
  for(const i of used){
    if(p.getY(i)===before.getY(i))continue
    const {normal,tangent}=g.attributes
    if(!tangent)continue
    const n=new Vector3().fromBufferAttribute(normal,i),t=new Vector3().fromBufferAttribute(tangent,i)
    assert(Math.abs(n.dot(t))<.002)
  }
  const installed=p.array.slice()
  fitMidBearing(g,m)
  assert.equal(marker,g.index)
  assert.deepEqual(installed,p.array)
  return Array.from(used,i=>new Vector3().fromBufferAttribute(p,i))
}

for(const far of [true,false]){
  const rows={}
  for(const f of doc.meshes.flatMap(m=>m.primitives)){
    const sid=f.extras?.sid
    if([233,234,235,236,338,339,341].includes(sid)||far&&[712,713].includes(sid))rows[sid]=fit(f,far)
  }
  const height=(sid,y)=>rows[sid].filter(p=>near(p.y,y))
  for(const [sid,y,count] of [
    [233,22.472637,8],[235,22.473195,8],[338,31.240779,4]
  ]){
    const ids=height(sid,y).filter(p=>p.z>11.55)
    assert(ids.length>=count,'unseated heads '+sid)
    assert.equal(height(sid,y+.015).length,0)
  }
  const joint=2.9565875
  for(const hand of [-1,1]){
    for(const v of [-.0805,.108])for(const tip of [1.046,1.047])
      assert(height(338,30.812889).some(p=>near(p.x,hand*tip)&&near(p.z,10.6585+v)),'third arm tip')
    for(const sid of far?[338,713]:[338])for(const u of [-.105,.105])for(const v of [-.095,.095])
      assert(height(sid,30.810888).some(p=>near(p.x,hand*(1.0465+u))&&near(p.z,10.6585+v)),'third sole '+sid)
    for(const v of [.745,.915])assert(rows[233].some(p=>near(p.x,hand*(joint-.0005))&&
      near(p.z,11.037+v)&&near(p.y,22.790)))
    for(const v of [.7315,.9285]){
      const t=joint+.0005,r=11.037+v
      const [x,z]=hand>0?[t,r]:[(r-t)*Math.SQRT1_2,(r+t)*Math.SQRT1_2]
      assert(rows[235].some(p=>near(p.x,x)&&near(p.z,z)&&near(p.y,22.794+(hand<0?.004:0))))
    }
    for(const sid of far?[233,712]:[233])for(const u of [-.105,.105])for(const v of [-.095,.095])
      assert(height(sid,22.788).some(p=>near(p.x,hand*(joint+u))&&near(p.z,11.867+v)),'sole '+sid)
  }
  for(const [sid,base,seats] of [
    [233,21.272,[.2,.555,.56,.914]],[234,21.272,[.2]],[235,21.272,[1.286,1.29]],
    [236,21.272,[.931,.935]],[338,30.034,[.2,.222,.536562,.550259]],
    [339,30.034,[.2,.222,1.206779,1.209689]],[341,30.034,[.223,.912526,.916526]]
  ])for(const y of seats)assert(height(sid,base+y).length>=4,'missing bearing '+sid+' '+y)
  console.log(far?'Overview':'Detail','verified paired post/wing seats, projecting heads and flat arm beds on eaves two and three')
}
