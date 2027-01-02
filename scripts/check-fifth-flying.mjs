// Only horizontal readings in the upright photo crops. Photo and crop IDs
// live in fifth-courses.json. No interpolated row height or occluded end is
// evidence. West uses visible shaft axes. "faint" is a sensitivity run only.
import assert from 'node:assert/strict'
import {doc,overview,detail} from './bearing-fixtures.mjs'
import {fitStreamPart} from '../src/stream.js'
import {sectors} from '../src/eave-grid.js'
import views from './fifth-courses.json' with {type:'json'}
import cameras from './survey-cameras.json' with {type:'json'}
import survey from './fifth-flying.json' with {type:'json'}

const sum=x=>x.reduce((a,b)=>a+b,0)
const mean=x=>sum(x)/x.length
function vertices(sid,high){
  const f=doc.meshes.flatMap(m=>m.primitives).find(f=>f.extras.sid===sid)
  const base=overview(f).clone()
  Object.assign(base.userData,f.extras,{mat:f.material})
  const g=high&&f.extras.chunk?detail(f):base
  fitStreamPart(g,base,sid)
  const {position:p,eavePart:t}=g.attributes,rows=new Map()
  for(const i of g.index.array){
    const id=Math.round(255*(sid===597?t.getZ(i):t.getY(i)))
    if(id<129)continue
    const v=[p.getX(i),p.getY(i),p.getZ(i)]
    if(!rows.has(id))rows.set(id,new Map())
    rows.get(id).set(v.join(),v)
  }
  assert.equal(rows.size,36)
  return rows
}
function installed(high){
  // The end-grain patch is shared. Require all four corners on the
  // corresponding shaft, which has distinct close and overview meshes.
  const wood=vertices(595,high)
  return Array.from(vertices(597,high),([id,tips])=>{
    assert.equal(tips.size,4)
    for(const k of tips.keys())assert(wood.get(id)?.has(k),'detached end '+id)
    return [0,1,2].map(j=>mean([...tips.values()].map(v=>v[j]*1000)))
  }).sort((a,b)=>a[0]-b[0])
}
function check(id,ends){
  const {x,hbd,faint,overlap}=survey.plates[id]
  const {face}=views.views.find(v=>v.plate===id)
  const {location,basis,principal,focal}=cameras[id]
  const a=sectors.indexOf(face)*Math.PI/4,c=Math.cos(a),s=Math.sin(a)
  // Same basis as check-fifth-courses.mjs. All stored model points are
  // [tangent, height, outward radius] in mm on the unrotated face.
  function project([u,h,r]){
    const v=[c*u+s*r,s*u-c*r,h].map((m,k)=>m/1000-location[k])
    const dot=k=>sum(v.map((m,j)=>m*basis[j][k]))
    assert(dot(2)<0)
    return principal[0]-focal*dot(0)/dot(2)
  }
  // Fixed pre-change control points, left/right crest, outer bell and
  // intermediate bracket. Fourth value is the manual horizontal pixel.
  const p=hbd.map(project),q=hbd.map(v=>v[3]),m=mean(p)
  const scale=sum(p.map((t,i)=>(t-m)*q[i]))/sum(p.map(t=>(t-m)**2))
  const fit=v=>mean(q)+scale*(project(v)-m)
  const old=survey.prior37mm.map(fit),now=ends.map(fit)
  assert(x.length===36&&old.length===37&&p.length===6)
  function score(includeFaint,legacy=false){
    const js=x.map((_,i)=>i).filter(i=>(legacy||!overlap.includes(i+1))&&(includeFaint||!faint.includes(i+1)))
    const rms=read=>Math.sqrt(mean(js.map(i=>(read(i)-x[i])**2)))
    const best=Math.min(...old.map((_,j)=>rms(i=>old[i>=j?i+1:i])))
    const value=rms(i=>now[i])
    return [js.length,+value.toFixed(3),+best.toFixed(3)]
  }
  const clear=score(false)
  assert(clear[0]>=15&&clear[1]<clear[2],id+' clear horizontal centres '+clear)
  // The historical full row includes the partly covered last tip on
  // no5. Reproduce it for comparison but never use it for acceptance.
  return {id,clear,faintIncluded:score(true),historicalOnly:score(true,true)}
}
console.log('plate / direct, +faint, historic only  [n, RMS 36, best RMS 37 minus one] px')
for(const high of [false,true]){
  const ends=installed(high)
  for(const id of Object.keys(survey.plates)){
    const {clear,faintIncluded,historicalOnly}=check(id,ends)
    console.log(high?'detail':'overview',id,clear,faintIncluded,historicalOnly)
  }
}
