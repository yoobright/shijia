import {prepare} from './paired-fixtures.mjs'
import {fitReturnSeats} from '../src/return-seats.js'
import {doc} from './bearing-fixtures.mjs'
import assert from 'node:assert/strict'
export const rows=[
  [120,122,123],[157,159,163],[234,236,240],
  [339,341,345],[459,461,466],[583,585,589]
]
const ids=new Map(doc.meshes.flatMap(m=>m.primitives).map(f=>[f.extras.sid,f.material]))
export function prepareReturn(sid,close){
  let start,delta,pairedCount
  const {g}=prepare(sid,close,(mesh,old)=>{
    if(old!=null)pairedCount=mesh.attributes.position.count-old
    const n=mesh.index.count
    start=fitReturnSeats(mesh,ids.get(sid))
    const index=mesh.index
    fitReturnSeats(mesh,ids.get(sid))
    assert.equal(index,mesh.index)
    delta=(mesh.index.count-n)/3
  },true)
  // A later cut can repack the original vertices, leaving the fitted
  // diagonal assembly immediately before the newly added return.
  const pairedEnd=start??g.attributes.position.count
  const pairedStart=pairedCount==null?null:pairedEnd-pairedCount
  return {g,start,pairedStart,pairedEnd,delta}
}
