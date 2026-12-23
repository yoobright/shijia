// Verify the drawn vertices, not just the number of named nodes. A stamp
// has one fan, with a split centre and a separate sleeve around the rim.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

const {counts,diameterMm}=JSON.parse(readFileSync(new URL('../src/eave-rows.json',import.meta.url)))
const bearings=['S','SE','E','NE','N','NW','W','SW']

export function checkEaveRows(doc,attribute,name){
  const seen=new Set()
  const far=name==='overview.glb'
  const sides=far?8:16
  let total=0
  for(const node of doc.nodes){
    if(node.mesh===undefined)continue
    const mesh=doc.meshes[node.mesh]
    const faces=mesh.primitives.filter(p=>doc.materials[p.material].name==='trim'&&
      (far?p.extras.chunk.includes('-rows-'):mesh.name.endsWith('·瓦当与滴水')))
    for(const face of faces){
      const id=node.extensions?.EXT_mesh_gpu_instancing?.attributes.ROTATION
      const rotations=id===undefined?node.rotation:attribute(id)
      const points=attribute(face.attributes.POSITION),index=attribute(face.indices)
      const uv=attribute(face.attributes.TEXCOORD_0)
      const centres=new Map()
      for(let j=0;j<index.length;j+=3){
        const tri=[index[j],index[j+1],index[j+2]]
        const c=tri.find(i=>Math.abs(uv[2*i]-.5)+Math.abs(uv[2*i+1]-.5)<.001)
        assert(c!==undefined,'Incorrect UV at tile centre')
        const x=points[3*c],y=points[3*c+1]
        const level=[12,18,28,37,44,60].findIndex(h=>y<h)
        const count=centres.get(x)??{level,n:0}
        assert.equal(count.level,level)
        count.n++
        centres.set(x,count)
        for(const k of tri)if(k!==c){
          const mm=2000*Math.hypot(points[3*k]-x,points[3*k+1]-y)
          assert(Math.abs(mm-diameterMm[level])<.05,'Unexpected disc diameter')
        }
      }
      const xs=[...centres.keys()].sort((a,b)=>a-b)
      const {level}=centres.get(xs[0])
      for(const [i,x] of xs.entries()){
        assert.equal(centres.get(x).n,sides)
        assert(Math.abs(x+xs.at(-1-i))<.0001,'Asymmetric row')
        if(i)assert(x-xs[i-1]>diameterMm[level]/1000,'Overlapping tile faces')
      }
      // At full detail the valley lip has 48 triangles, each rim has 32.
      // The two end valleys meet the separate (shared) corner pieces.
      if(!far){
        const rim=mesh.primitives.find(p=>doc.materials[p.material].extras.geometryMaterial==='cap2')
        assert.equal(attribute(rim.indices).length/3,xs.length*32+(xs.length+1)*48)
        const roll=doc.nodes.find(n=>n.name===node.name.replace('瓦当与滴水','筒瓦'))
        const closing=doc.meshes[roll.mesh].primitives.find(p=>doc.materials[p.material].extras.geometryMaterial==='eave')
        const xy=attribute(closing.attributes.POSITION),ix=attribute(closing.indices)
        assert.equal(ix.length,xs.length*6)
        for(let j=0;j<xs.length;j++){
          const edges=Array.from(ix.subarray(j*6,j*6+6),k=>xy[k*3])
          assert(Math.abs((Math.min(...edges)+Math.max(...edges))/2-xs[j])<.0001,'Detached roll')
        }
      }else{
        const group=mesh.primitives.filter(p=>p.extras.chunk===face.extras.chunk)
        assert.equal(group.length,5,'Missing roll, stamp, backing or lip')
      }
      for(let j=0;j<rotations.length;j+=4){
        const sector=Math.round(Math.atan2(rotations[j+1],rotations[j+3])*8/Math.PI)
        const key=bearings[sector]
        assert.equal(xs.length,counts[key][level],key+' eave '+level)
        const tag=key+'-'+level
        assert(!seen.has(tag),'Duplicate slope '+tag)
        seen.add(tag)
        total+=xs.length
      }
    }
  }
  assert.equal(seen.size,48)
  console.log(name,seen.size,'slopes and',total,'ordinary tile ends')
}
