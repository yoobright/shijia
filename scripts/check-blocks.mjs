// Run the complete fitting chain on the same source rows as the viewer.
// Match individual solids by their oriented triangles, not by bounds: a
// tetrahedron can have the same extrema as the original rectangular ear.
import assert from 'node:assert/strict'
import {prepareCorner} from './corner-parts.mjs'
import {fitGallery} from '../src/gallery.js'
import {fitEaveJoints} from '../src/corner-dou.js'
import {continueDouCut} from '../src/dou-grain.js'
import {fitRailBearings} from '../src/rail-bearings.js'
import {doc,overview,detail} from './bearing-fixtures.mjs'

function solids(g,sid){
  const p=g.attributes.position,q=g.index.array
  const points=new Map(),names=[],groups=new Map()
  const order=new Uint32Array(p.count),links=[]
  const find=i=>links[i]===i?i:(links[i]=find(links[i]))
  for(let i=0;i<p.count;i++){
    const k=[p.getX(i),p.getY(i),p.getZ(i)].join()
    if(!points.has(k)){
      names.push(k)
      points.set(k,points.size)
      links.push(links.length)
    }
    order[i]=points.get(k)
  }
  for(let j=0;j<q.length;j+=3){
    const a=find(order[q[j]])
    links[find(order[q[j+1]])]=a
    links[find(order[q[j+2]])]=a
  }
  for(let j=0;j<q.length;j+=3){
    const id=find(order[q[j]])
    if(!groups.has(id))groups.set(id,[])
    groups.get(id).push(j)
  }
  const result=[]
  for(const faces of groups.values()){
    if(faces.length!==4&&faces.length!==12)continue
    const points=new Set(),keys=[]
    for(const j of faces){
      const tri=[0,1,2].map(k=>order[q[j+k]])
      tri.forEach(k=>points.add(k))
      const seq=tri.map(k=>names[k])
      const start=seq.indexOf(seq.slice().sort()[0])
      keys.push([...seq.slice(start),...seq.slice(0,start)].join(':'))
    }
    assert(!(faces.length===4&&points.size===4),'tetrahedral ear in '+sid)
    // Longer profiled arms can themselves be approximated by eight
    // corners in the overview. Test the short blocks independently.
    if(points.size===8&&faces.length===12){
      const y=Array.from(points,k=>Number(names[k].split(',')[1]))
      if(Math.max(...y)-Math.min(...y)<.130)result.push(keys.sort().join('|'))
    }
  }
  return result.sort()
}
let count=0,placed=0,rows=0,retired=0,cut=0
for(const node of doc.nodes){
  if(node.mesh==null)continue
  const batch=node.extensions?.EXT_mesh_gpu_instancing
  const copies=batch?doc.accessors[Object.values(batch.attributes)[0]].count:1
  for(const f of doc.meshes[node.mesh].primitives){
    if(f.material!==31||!f.extras.chunk)continue
    rows++
    const sid=f.extras.sid
    function fitted(g,m){
      prepareCorner(g,m)
      fitEaveJoints(g,m,sid)
      continueDouCut(g,m)
      fitRailBearings(g,m)
      // The four inner gallery rows used to repeat the outer
      // bracket arms and ears on top of the inner column. Count
      // their removal separately. Never lower the exterior target.
      const inside=[226,331,455,575].includes(sid)
      if(inside)assert.equal(solids(g,sid).length,36)
      const recut=sid===374||sid===450
      const original=recut?solids(g,sid).length:0
      fitGallery(g,m,sid)
      // Four isolated rectangular ears are now two continuous
      // splayed blocks with a diagonal slot. Check both versions.
      if(recut){
        const target=sid===374?25:89
        assert.deepEqual([original,solids(g,sid).length],[sid===374?37:109,target-4])
      }
      if(inside)assert.equal(solids(g,sid).length,0)
      return solids(g,sid)
    }
    const lo=fitted(overview(f).clone(),doc.materials[f.material])
    const hi=fitted(detail(f),f.material)
    assert.equal(lo.length,hi.length,'block count '+sid)
    for(let j=0;j<lo.length;j++)assert.equal(lo[j],hi[j],'bearing edge or winding differs at '+sid+' #'+j)
    if([226,331,455,575].includes(sid))retired+=36*copies
    if(sid===374||sid===450)cut+=4*copies
    count+=lo.length
    placed+=lo.length*copies
  }
}
assert.equal(retired,1152)
assert.equal(cut,48)
assert.deepEqual([rows,count,placed+retired+cut],[33,1211,10652])
console.log(rows,'material rows,',count,'blocks,',placed,'installed')
