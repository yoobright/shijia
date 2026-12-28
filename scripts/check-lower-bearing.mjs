import assert from 'node:assert/strict'
import {Vector3} from 'three'
import {doc,overview,detail as resident} from './bearing-fixtures.mjs'
import {fitLowerBearing} from '../src/lower-bearing.js'
import {fitPorch} from '../src/porch.js'
import {fitBearerContact} from '../src/bearer-contact.js'
import {fitInfill} from '../src/infill-geometry.js'
import {fitBaseDou} from '../src/third-dou.js'

function load(id,full){
 const f=doc.meshes.flatMap(m=>m.primitives).find(f=>f.extras?.sid===id)
 const g=full&&f.extras.chunk?resident(f):overview(f)
 const m=full?f.material:doc.materials[f.material]
 fitPorch(g,m);fitInfill(g,m);fitBaseDou(g,m);fitBearerContact(g,m)
 return [g,m]
}
const c=Math.cos(Math.PI/8),s=Math.sin(Math.PI/8)
const a=new Vector3(),b=new Vector3(),d=new Vector3()
function hits(g,x,z){
 const p=g.attributes.position,ix=g.index.array
 let out=[]
 for(let i=0;i<ix.length;i+=3){
   a.fromBufferAttribute(p,ix[i]); b.fromBufferAttribute(p,ix[i+1]).sub(a); d.fromBufferAttribute(p,ix[i+2]).sub(a)
   const u=x-a.x,v=z-a.z,det=b.x*d.z-b.z*d.x
   if(Math.abs(det)<1e-9)continue
   const U=(u*d.z-v*d.x)/det,V=(b.x*v-b.z*u)/det
   if(U>=-1e-6&&V>=-1e-6&&U+V<=1+1e-6)out.push([det>0?'-':'+',a.y+b.y*U+d.y*V])
 }
 return out
}
// Measure actual upper and lower surfaces at a point within each seat.
// Keep the soffits, upper and lower timbers separate. Hidden wall boards
// cannot accidentally satisfy the contact checks.
let tested=0
for(const detail of [false,true]){
 const model={}
 let added=0
 for(const id of [119,120,121,122,156,157,158,159,711]){
  const [g,m]=load(id,detail),before=g.index.count
  fitLowerBearing(g,m)
  const ix=g.index
  fitLowerBearing(g,m)
  assert.equal(g.index,ix)
  model[id]=g
  const {position:p,normal:n,tangent:t}=g.attributes
  const point=(j,a=p)=>new Vector3().fromBufferAttribute(a,j)
  for(let i=0;i<ix.count;i+=3){
    const [j,k,l]=ix.array.subarray(i,i+3)
    assert(point(k).sub(point(j)).cross(point(l).sub(point(j))).lengthSq()>1e-15)
  }
  for(let i=0;i<p.count;i++){
    assert(g.boundingBox.containsPoint(point(i)))
    assert(Math.abs(point(i,n).length()-1)<.001)
    if(t){
      assert(Math.abs(point(i,t).length()-1)<.001)
      assert(Math.abs(point(i,t).dot(point(i,n)))<.001)
    }
  }
  added+=(ix.count-before)*8/3
 }
 function seat(x,z,y,lower,upper){
  const values=(id,dir)=>hits(model[id],x,z).filter(([s,h])=>s===dir&&Math.abs(h-y)<.0025).map(q=>q[1])
  const top=Math.max(...values(lower,'+')),bottom=Math.min(...values(upper,'-'))
  assert(bottom-top<=.00001&&bottom-top>-.0021,
    JSON.stringify({detail,x,z,y,lower,upper,top,bottom}))
  tested++
 }
 // Original lower bearing work plus two carved faces, minus
 // four cheeks where the oblique continues through the crossing.
 assert.equal(added,detail?2304:1952)
 const porchTris=(model[121].index.count+model[122].index.count)/3
 assert(porchTris<=(detail?1330:1000),'porch corner budget')
 console.log(detail?'detail':'overview','porch corner triangles per instance',porchTris)
 const r=14.9825,f=11.5375,R=Math.SQRT2-1
 for(const hand of [-1,1]){
  // Wall sets. Two posts beside the central intercolumnar set, plus
  // the short column and raised block on the porch's two side bays.
  for(const [id,axis,x,bed,nose,depth,upper] of [
    [119,r,2.226,8.212,8.930611,.850,8.571305],
    [119,r,4.215977,8.492,8.946449,.851827,8.719225],
    [156,f,2.114,12.731,13.797952,1.795,13.086],
    [119,r,0,8.234,8.928235,.850,8.581118],
    [156,f,0,13.059,null,null,13.414]
  ]){
    seat(hand*(x+.038),axis+.02,bed,id,id)
    seat(hand*(x+.038),axis+.02,bed,id,id+1)
    seat(hand*(x+(x>4?.386:.466)),axis+.02,upper,id,id)
    seat(hand*(x+.016),axis+.48,upper,id,id+1)
    if(nose)seat(hand*(x+.016),axis+depth+.105,nose,id,id)
  }
  // Two lower return arms and the roll of the third projecting member.
  const at=(u,v)=>hand<0?[f*R-u,f+v]:[f*R+(u+v)*Math.SQRT1_2,f+(v-u)*Math.SQRT1_2]
  const present=(id,u,d,y)=>{
    const [x,z]=at(u,d),g=model[id],p=g.attributes.position
    return g.index.array.some(i=>Math.abs(y-p.getY(i))<.00001&&Math.hypot(x-p.getX(i),z-p.getZ(i))<.00001)
  }
  const bed=13.464+hand*.002
  assert(present(158,.265,.934,bed+.102)&&present(158,.265,.948,bed),'first transverse carving')
  for(const side of [-1,1]){
    assert(present(158,.805+side*.105,.9,13.36331),'skew bearing foot')
    assert(present(711,.805+side*.105,.9,13.36331),'detached skew bearing underside')
    // Opposed ears only. The other two quadrants carry the diagonal.
    assert(present(158,.804+side*.096,.85-side*.084,13.549),'missing shoulder')
    assert(!present(158,.804+side*.096,.85+side*.084,13.549),'blocked diagonal')
  }
  seat(...at(.131,.03),12.754,158,158)
  for(const [u,sole,bed,next] of [[.457,13.007,13.109,158],[.804,13.362,13.467,159]]){
    seat(...at(u,.05),sole,158,158)
    seat(...at(u,.05),bed,158,next)
  }
  // Test the inside and the outside of the cut. The full geometry has
  // individual cheeks, the overview only retains the seat and taper.
  if(detail){
    const ear=(u,v,level)=>hits(model[158],...at(u,v)).some(([dir,h])=>dir==='+'&&Math.abs(h-level)<.00001)
    for(const sign of [-1,1]){
      assert(!ear(.457,.024+sign*.082,13.191))
      assert(ear(.457,.024+sign*.086,13.191))
      for(const side of [-1,1]){
        assert(!ear(.804+side*.094,-.015+sign*.096,13.549))
        assert(!ear(.804+side*.10,-.015+sign*.09,13.549))
        assert(ear(.804+side*.10,-.015+sign*.096,13.549))
      }
    }
  }
  const atPorch=(u,v)=>[r*R+hand*c*u+s*v,r-hand*s*u+c*v]
  // The porch hip is not a fourth-floor fan. Test both sides of
  // each joint against its own timber and the first-jump void.
  const lateral=l=>atPorch(c*l,s*l)
  const cross=t=>atPorch(c*t,.850/c-s*t)
  const side1=.505*Math.SQRT2,side2=.850*Math.SQRT2
  const hit=(id,pt,h)=>hits(model[id],...pt).some(([,y])=>Math.abs(y-h)<.00002)
  for(const [pt,sole,bed] of [
    [atPorch(.011,.505/c),8.467,8.577],
    [lateral(side1),8.467,8.577],[lateral(-.54),8.467,8.577],
    [atPorch(.011,.850/c),8.832,8.942],
    [lateral(side2),8.832,8.942],[lateral(-1.134),8.832,8.942],
    [atPorch(.011,1.117),9.197,9.307]]){
    seat(...pt,sole,122,121)
    seat(...pt,bed,121,bed>9?121:122)
    assert(!hit(711,pt,sole),'a detached underside survived')
  }
  for(const t of [-.504,.572,side2,1.712]){
    seat(...cross(t),9.197,121,121)
    seat(...cross(t),9.307,121,121)
  }
  // Both long arms continue across the hip into the front returns.
  for(const t of [-.530,-.29,.325,.88,1.61])
    assert(hit(121,cross(t),9.197),'discontinuous crossed linggong')
  for(const t of [.245,.33]){
    const firstJump=atPorch(c*t,.505/c-s*t)
    for(const id of [121,122])
      assert(!hits(model[id],...firstJump).some(([,h])=>h>8.57&&h<8.84),'blocked first jump')
  }
  for(const l of [side2,1.41,1.60,1.97,2.041])
    assert(hit(122,lateral(l),8.942),'missing horizontal shuatou bed')
  const tip=l=>Math.max(...hits(model[122],...lateral(l)).map(([,h])=>h))
  assert(Math.abs(tip(1.67)-9.134)<.00001&&Math.abs(tip(2.043)-8.965)<.001)
  // Normal sections through the oblique socket. The ear must clear
  // BOTH through members, while remaining outside their intersection.
  const diagonal=(l,w)=>atPorch(c*(side2+l)-s*w,s*(side2+l)+c*w)
  for(const j of [-1,1]){
    const ear=(l,w)=>hit(121,diagonal(j*l,j*w),9.027)
    assert(!ear(.045,.082)&&ear(.045,.090)&&!ear(-.102,.102))
  }
 }
 console.log(detail?'detail':'overview','lower eaves triangle change',added)
}
console.log('Verified',tested,'bearing probes across two lower eaves in both model resolutions')
