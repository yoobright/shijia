// Independent readings of the upper eave, in EXIF-oriented original pixels.
// Count the two hip discs separately, even where the adjoining slope is also
// recorded. Nothing from this file is imported by the viewer.
import assert from 'node:assert/strict'
import ledger from './fifth-courses.json' with {type:'json'}
import cameras from './survey-cameras.json' with {type:'json'}
import plates from '../src/tile-marks.json' with {type:'json'}
import {sectors,runCount} from '../src/eave-grid.js'

const plate=side=>({N:'no',E:'ea',S:'so',W:'we'}[side]||side.toLowerCase())+5
const rows=new Map(sectors.map(s=>[s,new Set()]))
let count=0
for(const {face,photo,angles,centres,notes,origin,plate:id} of ledger.views){
  const tag=face+'5 #'+photo
  const [width,height]=ledger.photos[photo].pixels
  const seen=rows.get(face)
  assert(seen&&!seen.has(photo),'Duplicate reference '+tag)
  seen.add(photo)
  const n=centres.length/2
  assert.equal(n,runCount(face,5),'Ordinary row between shared hips '+tag)
  assert.equal(n,plates[plate(face)].observed,'Recorded pitch count '+tag)
  assert.equal(angles.length,2)
  const dots=[angles[0],...Array.from({length:n},(_,i)=>centres.slice(i*2,i*2+2)),angles[1]]
  for(const [j,[x,y]] of dots.entries()){
    assert(Number.isInteger(x)&&Number.isInteger(y)&&x>=0&&x<width&&y>=0&&y<height,tag)
    assert(!j||x>dots[j-1][0],'Order at '+tag+' '+j)
  }
  for(const [j,note] of Object.entries(notes??{})){
    assert(Number.isInteger(+j)&&+j>0&&+j<=n&&note.trim(),tag)
  }
  if(id){
    assert.equal(id,plate(face))
    const marks=plates[id].marks
    const distances=dots.slice(1,-1).map(([x,y],j)=>
      Math.hypot(x-origin[0]-marks[2*j],y-origin[1]-marks[2*j+1]))
    distances.sort((a,b)=>a-b)
    assert(distances[n>>1]<=4,'Median difference against photo ticks '+tag)
  }
  count+=dots.length
}
for(const [face,sources] of rows)assert(sources.size>=2,'Need a second view of '+face)
assert.equal(count,736)
assert.equal(ledger.views.length,22)
assert.equal(new Set(ledger.views.map(v=>v.photo)).size,13)

// Project the actual unshifted centre of the face fan, after decoding each
// mesh. Checking the UI ticks alone would miss an obsolete overview model.
export function checkFifth(side,xs,centres){
  const id=plate(side),{location,basis,principal,focal}=cameras[id]??ledger.cameras[id]
  const ang=sectors.indexOf(side)*Math.PI/4,c=Math.cos(ang),s=Math.sin(ang)
  const {model,marks}=plates[id]
  const residual=[]
  for(const [j,x] of xs.entries()){
    const {y,z}=centres.get(x)
    const v=[c*x+s*z,s*x-c*z,y].map((r,k)=>r-location[k])
    const [a,b,d]=v.map((_,k)=>v.reduce((sum,t,m)=>sum+t*basis[m][k],0))
    const u=principal[0]-focal*a/d,w=principal[1]+focal*b/d
    assert(d<0&&Math.abs(u-model[2*j])<=.55&&Math.abs(w-model[2*j+1])<=.55,
      id+' projected disc '+(j+1)+' '+[u,w]+' ticks '+model.slice(2*j,2*j+2))
    residual.push(Math.hypot(u-marks[2*j],w-marks[2*j+1]))
  }
  residual.sort((a,b)=>a-b)
  const med=residual[residual.length>>1]
  // The westward oblique is a much larger crop than the near-frontal plates.
  assert(med<(side==='NW'?13:6),id+' median photo offset '+med)
  return med
}
