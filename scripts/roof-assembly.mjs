// Millimetres from 46 m, x east, second axis south, third up.
import {testAssembly,matrices} from './roof-fixtures.mjs'
import {packReturnFaces} from '../src/return-seats.js'
const out={}
for(const m of testAssembly(process.argv.includes('--detail'))){
  const g=m.geometry,sid=g.userData.sid
  // Fitting the fourth eaves also creates two independent gallery
  // inserts. These have no stream ID, as does the foot of the mast.
  if(g.userData.galleryFrame||sid<565||sid===712)continue
  if(sid==null&&!g.userData.roofFrame)throw Error('unclassified roof member '+m.name)
  let name=g.userData.roofFrame?sid===614?'attic':'mast':sid
  const p=g.attributes.position
  const pts=Array.from({length:p.count},(_,i)=>[p.getX(i)*1000,p.getZ(i)*1000,p.getY(i)*1000-46000])
  const ix=Array.from(g.index.array),cut=packReturnFaces(g)??ix.length
  if(name===565&&name in out)name='565front'
  if(name in out)throw Error('duplicated frame '+name)
  out[name]={pts,ix,tx:matrices(m),hidden:Array.from(g.index.array.subarray(cut))}
}
process.stdout.write(JSON.stringify(out))
