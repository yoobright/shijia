// Work in mm on the real local plan. The foot on a corner has the
// mitre of *two* sills below it. A square bounding box is not sufficient.
import assert from 'node:assert/strict'
import {prepareReturn} from './return-fixtures.mjs'
import data from '../src/return-data.json' with {type:'json'}

const c=Math.cos(Math.PI/8),s=Math.sin(Math.PI/8)
const turn=([x,z])=>[(x+z)*Math.SQRT1_2,(z-x)*Math.SQRT1_2]
const side=([x,z],[u,d],[a,b])=>(u-x)*(b-z)-(d-z)*(a-x)
function intersect(poly,a,b){
  const out=[]
  for(let i=0;i<poly.length;i++){
    const p=poly[i],q=poly[(i+1)%poly.length]
    const L=side(a,b,p),R=side(a,b,q)
    if(L>=0)out.push(p)
    if((L<0)!==(R<0))out.push(p.map((v,j)=>v+(q[j]-v)*L/(L-R)))
  }
  return out
}
function area(poly){
  let total=0
  for(let i=2;i<poly.length;i++)total+=side(poly[0],poly[i-1],poly[i])/2
  return Math.abs(total)
}
function landing(foot,sill,tag){
  let size=0,covered=0
  for(const f of foot){
    size+=area(f)
    for(const [a,b,d] of sill)
      covered+=area(intersect(intersect(intersect(f,a,b),b,d),d,a))
  }
  assert(size>10000&&Math.abs(size-covered)<2,JSON.stringify({tag,size,covered}))
  return size
}
function level(g,y,up){
  const p=g.attributes.position,I=g.index.array,list=[]
  for(let j=0;j<I.length;j+=3){
    const i=I[j]
    if(Math.abs(p.getY(i)*1000-y)>.006)continue
    const ids=[i,I[j+1],I[j+2]]
    if(!ids.every(v=>Math.abs(p.getY(v)*1000-y)<.006))continue
    const tri=ids.map(v=>[p.getX(v)*1000,p.getZ(v)*1000])
    // XZ plans are clockwise for an upward normal. Clip in CCW order.
    if((side(...tri)<0)===up)list.push(up?tri.reverse():tri)
  }
  return list
}
function checkEars(part,n,min){
  const [,v,f]=part,y=Math.max(...v.filter((_,i)=>i%3===2))
  const islands=[]
  for(let i=0;i<f.length;i+=3){
    const id=f.slice(i,i+3)
    if(id.some(j=>v[3*j+2]!==y))continue
    const points=new Set(id)
    let size=area(id.map(j=>[v[3*j]/100,v[3*j+1]/100]))
    for(let j=islands.length-1;j>=0;j--){
      const group=islands[j]
      if(!id.some(u=>group.points.has(u)))continue
      group.points.forEach(u=>points.add(u))
      size+=group.size
      islands.splice(j,1)
    }
    islands.push({points,size})
  }
  assert.equal(islands.length,n)
  assert(islands.every(g=>g.size>=min))
}
function width(part,axis=0){
  const q=part[1].filter((_,i)=>i%3===axis)
  return (Math.max(...q)-Math.min(...q))/100
}
let checks=0
for(const [k,sid] of [null,155,206,311,435,555].entries()){
  if(!k)continue
  const row=data[k],base=row.y+row.lift,r=row.ri
  const {bay,inside}=row
  // Independent hand-survey references, Li et al. tables 5–8.
  // Compare the undistorted local thickness, not a camera projection.
  const measurements=[null,[167,163,159],[170,163,150],[163.3],[],[166.5,167.3]][k]
  for(const [i,value] of measurements.entries())
    assert.equal(width(i===2?bay['cross2_-1']:bay['spoke'+i],i===2?1:0),value)
  assert.equal(width(inside.cornerBase),620)
  assert.equal(width(bay.bayBase),k===3?520:420)
  if(k===3||k===5)assert.equal(width(inside.inward),k===3?168.9:172)
  if(k===2||k===3){
    const foot=bay.flankP1
    assert.deepEqual([width(foot),width(foot,1)],k===2?[295,273]:[292.8,276])
  }
  checkEars(inside.cornerBase,4,15000)
  checkEars(bay.bayBase,k===3?8:4,k===3?2000:13000)
  if(k===3)for(const tag of ['N','P'])for(const hand of [-1,1])
    checkEars(bay['angle'+tag+hand+'1'],2,12000)
  for(const near of [false,true]){
    const geom=id=>prepareReturn(id,near).g
    const sill=level(geom(sid),base,true)
    const beam=[0,163,240,345,466,589][k]
    const ring=geom(beam-2),shared=k===3?geom(beam):ring
    const below=level(ring,base,false)
    const foot=below.filter(t=>t.every(([x])=>x>r*s/c-400))
    const contact=landing(foot,[...sill,...sill.map(t=>t.map(turn))],[k,near,'corner'])
    assert(contact>145000&&contact<146000)
    const middle=t=>t.every(([x])=>Math.abs(x)<590)
    const bottom=level(shared,base,false).filter(middle)
    assert(Math.abs(landing(bottom,sill,[k,near,'hump'])-1080*370)<2)
    const pad=level(shared,base+68,true).filter(middle)
    for(const id of k===3?[383,389]:[beam-2]){
      const seat=level(geom(id),base+68,false).filter(middle)
      const supported=landing(seat,pad,[k,near,id])
      assert(Math.abs(supported-290*290)<1)
      checks++
    }
    checks+=2
  }
}
console.log(checks,'full bearing areas checked on mitred sills, low supports and capitals')
