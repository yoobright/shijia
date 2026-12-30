// Recreate the packed and streamed eave stock in viewer order, before any contact culling.
import {doc,overview,detail,read} from './bearing-fixtures.mjs'
import {prepareCorner} from './corner-parts.mjs'
import {fitEaveJoints} from '../src/corner-dou.js'
import {continueDouCut} from '../src/dou-grain.js'
import {fitRailBearings} from '../src/rail-bearings.js'
import {fitGallery} from '../src/gallery.js'
import {packReturnFaces} from '../src/return-seats.js'
import {fitEaveBoards} from '../src/eave-boards.js'
import {fitPanBed} from '../src/pan-bed.js'
import {fitPorch} from '../src/porch.js'
import {fitInfill} from '../src/infill-geometry.js'
import {fitVestibule} from '../src/vestibule.js'
import {fitEntryDoors} from '../src/entry-doors.js'
import {fitHipCrossing,hipTails} from '../src/eave-joints.js'
const out={}
const after=process.argv.includes('--after')
let inputs=new Set()
const all=[119,156,233,338,458,582]
for(const [l,first] of all.entries()){
 const sids=[...([[],[209,210,211,221,223],[314,315,316,326,328],[438,439,440,450,452],[558,559,560,570,572],[]][l]),...([[118,133],[169],[],[317,321],[445],[]][l]),...Array.from({length:l?8:5},(_,i)=>first+i),711+Math.max(l-1,0),...(l===2?[216,217,212]:l===5?[565,562,566]:[]),...(l===4?[466]:[]),...(l===3?[375,383,384,389,390]:[]),...(l?[l===4?475:first+16]:[])]
 for(const node of doc.nodes){
  if(node.mesh==null)continue
  const p=doc.meshes[node.mesh].primitives
  for(const f of p){
   const sid=f.extras?.sid
   if(!sids.includes(sid)||inputs.has(sid))continue
   inputs.add(sid)
   const high=process.argv.includes('--detail')&&f.extras.chunk
   const mat=high?f.material:doc.materials[f.material],g=high?detail(f):overview(f)
   fitPanBed(g,mat)
   fitPorch(g,mat)
   fitInfill(g,mat)
   fitVestibule(g,mat)
   fitEntryDoors(g,mat)
   prepareCorner(g,mat)
   const before=g.index.array.length/3
   // Use the fuller of the two variants for clearance checks.
   if(sid===212)g.userData.westToe=true
   fitEaveJoints(g,mat,sid)
   continueDouCut(g,mat)
   fitRailBearings(g,mat)
   fitGallery(g,mat,sid)
   if(after)fitHipCrossing(g,mat,sid)
   // As in the viewer, dress the top tails before splaying. The
   // uncut hip at the beginning of this buffer is separate stock.
   else if(sid===598)hipTails(g,g.index.array.subarray(3*(high?184:62)))
   // The final splay also moves the sheltered ends of these rafters.
   if([133,169,249,354,475,598].includes(sid))fitEaveBoards(g,mat)
   const n=read(node.extensions.EXT_mesh_gpu_instancing.attributes.ROTATION)
   const rotations=Array.from({length:n.count},(_,k)=>Math.round(Math.atan2(n.getY(k),n.getW(k))*8/Math.PI))
   const a=g.attributes.position
   const pts=Array.from({length:a.count},(_,k)=>[a.getX(k)*1000,a.getZ(k)*1000,a.getY(k)*1000])
   const ix=Array.from(g.index.array)
   const mask=packReturnFaces(g)??ix.length
   out[sid]={l,pts,ix,removed:(ix.length-mask)/3,mat:f.material,rotations,before}
  }
 }
}
process.stdout.write(JSON.stringify(out))
