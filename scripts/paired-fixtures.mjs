import {fitPorch} from '../src/porch.js'
import assert from 'node:assert/strict'
import {doc,overview,detail} from './bearing-fixtures.mjs'
import {fitInfill} from '../src/infill-geometry.js'
import {fitBaseDou} from '../src/third-dou.js'
import {fitBearerContact} from '../src/bearer-contact.js'
import {fitGalleryBeds,fitBalconySeats,fitDeckBeams,fitSharedSeats} from '../src/balcony-seats.js'
import {fitUpperCorners} from '../src/upper-corners.js'
import {fitFanSeat} from '../src/fan-seat.js'
import {fitPostReturns} from '../src/post-returns.js'
import {fitLowerBearing} from '../src/lower-bearing.js'
import {fitTopBearing} from '../src/top-bearing.js'
import {fitMidBearing} from '../src/mid-bearing.js'
import {fitPairedSeats} from '../src/paired-seats.js'
import {continueDouCut} from '../src/dou-grain.js'

const fixtures=new Map(doc.meshes.flatMap(m=>m.primitives).map(f=>[f.extras.sid,f]))
export function prepare(sid,close,inspect,porch=false){
  const f=fixtures.get(sid),id=f.material
  const g=close&&f.extras.chunk?detail(f):overview(f).clone()
  const streamed=g.userData.sid==null
  const m=streamed?id:doc.materials[id]
  if(porch)fitPorch(g,m)
  fitInfill(g,m)
  if(!streamed){
    fitBaseDou(g,m)
    fitGalleryBeds(g,m)
  }
  for(const fit of [fitUpperCorners,fitFanSeat,fitPostReturns,fitSharedSeats,fitBalconySeats,
    fitDeckBeams,fitBearerContact,fitLowerBearing,fitMidBearing,fitTopBearing])fit(g,m)
  const was=g.index.count
  const start=fitPairedSeats(g,m)
  const index=g.index
  fitPairedSeats(g,m)
  assert.equal(index,g.index)
  inspect?.(g,start)
  continueDouCut(g,m)
  return {g,start,delta:(index.count-was)/3}
}
