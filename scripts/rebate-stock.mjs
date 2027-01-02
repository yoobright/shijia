// Offline only. Read the stock before fitting the fascia. Each run shares
// its lower-board material with the child hip and the flying rafters.
import {doc,overview,detail} from './bearing-fixtures.mjs'
import {courses} from '../src/eave-boards.js'
import {fitBoardStock} from './board-stock.mjs'
import {seatHeads} from '../src/flying-seats.js'
import {fitSleeve} from '../src/hip-sleeve.js'
import assert from 'node:assert/strict'

const stations=[0,.2,.4,.5,.6,.68,.75,.8,.85,.89,.93,.957,.98,1]
const pieces=new Map(doc.meshes.flatMap(m=>m.primitives.map(f=>[f.extras.sid,f])))
function plate(g){
  const {position:p,normal:n,color,eavePart:m}=g.attributes
  const light=[[],[]],radius=[],low=[]
  for(let i=0;i<p.count;i++){
    if(m.getZ(i)!==1||n.getZ(i)<.65)continue
    const u=p.getX(i)/(Math.tan(Math.PI/8)*p.getZ(i))
    const k=stations.findIndex(t=>Math.abs(t-Math.abs(u))<.0001)
    assert(k>=0)
    const top=m.getX(i)
    light[top][13+Math.sign(u)*k]=Math.round(255*color.getX(i))
    if(u>=0&&!top){
      radius[k]=p.getZ(i)
      low[k]=p.getY(i)
    }
  }
  for(const row of light){
    let j=-1
    for(let i=0;i<27;i++)if(row[i]!=null){
      for(let k=j+1;k<i;k++)row[k]=j<0?row[i]:Math.round(row[j]+(row[i]-row[j])*(k-j)/(i-j))
      j=i
    }
    assert(j>=0)
    for(let i=j+1;i<27;i++)row[i]=row[j]
  }
  return {light,low,radius}
}
function triangles(g){
  const {position:p,eavePart:m}=g.attributes
  const ids=g.index.array,hip=[],flights={}
  for(let j=0;j<ids.length;j+=3){
    const i=ids[j]
    if(m.getZ(i)!==0)continue
    const code=Math.round(255*m.getY(i))
    const tri=Array.from(ids.subarray(j,j+3),k=>[p.getX(k),p.getY(k),p.getZ(k)])
    if(code<145)hip.push(tri)
    else (flights[code]??=[]).push(tri)
  }
  return {hip,flights}
}
const levels=[128,166,245,350,471,594].map((id,i)=>{
  const a=pieces.get(id),b=pieces.get(id+1)
  const dense=f=>f.extras.chunk?detail(f):overview(f).clone()
  const upper=dense(a),lower=dense(b),far=overview(b).clone()
  fitSleeve(lower,b.material)
  fitSleeve(far,b.material)
  fitBoardStock(upper,a.material)
  fitBoardStock(lower,b.material)
  fitBoardStock(far,b.material)
  const stock={r:courses[i][1],upper:plate(upper),lower:plate(lower)}
  seatHeads(lower,b.material,courses)
  seatHeads(far,b.material,courses)
  return {...stock,near:triangles(lower),far:triangles(far)}
})
process.stdout.write(JSON.stringify({stations,levels}))
