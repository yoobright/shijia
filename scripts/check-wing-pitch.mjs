// Project installed roll centres into actual triangles of each fifth-roof pan.
// Compare against interpolated vertex coordinates, not an analytic curve
// evaluated at the centre, which hides errors caused by skipping covered knots.
import assert from 'node:assert/strict'
import {doc,overview,detail} from './bearing-fixtures.mjs'
import {seatSlope} from '../src/spire.js'
import {fitRoof} from '../src/roof-fit.js'
import {eaves} from '../src/roof-tiles.js'
import {fitPanBed} from '../src/pan-bed.js'
import {sectors,runCount} from '../src/eave-grid.js'
import {station} from './check-roof-tiles.mjs'

const angle=Math.PI/8,{front}=eaves[5]
const pan=doc.meshes.flatMap(m=>m.primitives).find(f=>f.material===34&&f.extras.chunk==='L5-tiles')
function installed(f,hi){
  const g=hi?detail(f):overview(f).clone()
  seatSlope(g,f.material)
  fitRoof(g,f.material)
  return g
}
function projection(g,side,run){
  g.userData.panRun=run
  fitPanBed(g,34)
  const p=g.attributes.position
  const v=Array.from({length:p.count},(_,j)=>{
    const x=p.getX(j),z=p.getZ(j)
    return {x,z,u:station(5,side,[x,z])}
  })
  const lip=v.filter(a=>a.z>front-.001).sort((a,b)=>a.x-b.x)
  return (x,z)=>{
    const j=lip.findIndex(a=>a.x>=x)
    assert(j>0,'Outside pan width')
    const l=lip[j-1],r=lip[j],t=(x-l.x)/(r.x-l.x)
    // The projecting first course overhangs the edge of this bed.
    if(z==null||z>=l.z+t*(r.z-l.z))return l.u+t*(r.u-l.u)
    for(let k=0;k<g.index.count;k+=3){
      const a=v[g.index.getX(k)],b=v[g.index.getX(k+1)],c=v[g.index.getX(k+2)]
      if(x<Math.min(a.x,b.x,c.x)-1e-6||x>Math.max(a.x,b.x,c.x)+1e-6)continue
      const bx=b.x-a.x,bz=b.z-a.z,cx=c.x-a.x,cz=c.z-a.z
      const det=bx*cz-bz*cx
      if(Math.abs(det)<1e-10)continue
      const s=((x-a.x)*cz-(z-a.z)*cx)/det,w=((z-a.z)*bx-(x-a.x)*bz)/det
      if(s>=-1e-5&&w>=-1e-5&&s+w<=1.00001)return a.u+s*(b.u-a.u)+w*(c.u-a.u)
    }
    assert.fail('No supporting triangle on '+side+' at '+[x,z])
  }
}
for(const hi of [false,true]){
  const discs=[],crowns=[],seen=new Set()
  for(const node of doc.nodes){
    if(node.mesh==null)continue
    const parts=doc.meshes[node.mesh].primitives.filter(f=>
      f.extras?.chunk?.startsWith('L5-rows-')&&[39,40,43].includes(f.material))
    if(!parts.length)continue
    const [,y,,w]=node.rotation??[0,0,0,1]
    const side=sectors[(8+Math.round(Math.atan2(y,w)/angle))%8]
    assert(!seen.has(side),'Duplicate side '+side)
    seen.add(side)
    const n=runCount(side,5),pitch=2*Math.tan(angle)*front/(n+1)
    const project=projection(installed(pan,hi),side,n)
    const axes=[],rolls=[]
    for(const f of parts){
      const {position:p,normal,uv}=installed(f,hi).attributes
      for(let j=0;j<p.count;j++){
        const x=p.getX(j),z=p.getZ(j)
        if(f.material===43){
          const u=uv.getX(j),v=uv.getY(j)
          if(Math.abs(u%.5-.25)+Math.abs(v%.5-.25)<.001||
              Math.abs(u-.5)+Math.abs(v-.5)<.001)axes.push(x)
          continue
        }
        if(Math.abs(normal.getX(j))>=.2||normal.getY(j)<=.2||z<=3.53)continue
        // Exclude the ridge bedding where the ordinary groove fades out.
        if(z*Math.sin(angle)-Math.abs(x)*Math.cos(angle)<=.20)continue
        const near=project(x,z)
        const k=near/pitch+.5*((n+1)%2)
        rolls.push(1000*Math.abs(k-Math.round(k))*pitch)
      }
    }
    assert.equal(axes.length,n,'Incorrect seal count at '+side)
    assert(rolls.length>=n,'Missing roll check at '+side)
    axes.sort((a,b)=>a-b)
    const errors=axes.map((x,i)=>Math.abs(project(x)-(i-(n-1)/2)*pitch)*1000)
    console.log(hi?'near':'far',side,n,'seals / crowns max mm',
      Math.max(...errors).toFixed(2),Math.max(...rolls).toFixed(2))
    discs.push(...errors)
    crowns.push(...rolls)
  }
  assert.equal(seen.size,8)
  for(const [key,errors] of [['seal',discs],['crown',crowns]]){
    errors.sort((a,b)=>a-b)
    const p95=errors[Math.floor(.95*(errors.length-1))]
    console.log(key,errors.length,'P95 / max mm',p95.toFixed(2),errors.at(-1).toFixed(2))
    // Regression limits on assembled geometry, not photographic accuracy.
    assert(errors.at(-1)<7&&p95<4,'Misregistered '+key+' channels')
  }
}
