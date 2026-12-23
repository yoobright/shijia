import assert from 'node:assert/strict'
import {Box3, Vector3} from 'three'

// Weld UV and shading splits by position. Each directed edge must occur
// once in each direction. Compare the Euler characteristic of each piece
// separately so losing one of the shoulder openings fails the test even
// when a link elsewhere has also disappeared.
function topology(triangles,label){
  const neighbors=new Map()
  for(const face of triangles)for(let i=0;i<3;i++){
    const a=face[i],b=face[(i+1)%3]
    if(!neighbors.has(a))neighbors.set(a,new Set())
    assert(!neighbors.get(a).has(b),'Non-manifold edge '+label)
    neighbors.get(a).add(b)
  }
  const visited=new Set(),parts=[]
  for(const start of neighbors.keys()){
    if(visited.has(start))continue
    const stack=[start]
    let vertices=0,edges=0
    while(stack.length){
      const a=stack.pop()
      if(visited.has(a))continue
      visited.add(a)
      vertices++
      for(const b of neighbors.get(a)){
        assert(neighbors.get(b)?.has(a),'Open edge '+label)
        edges++
        if(!visited.has(b))stack.push(b)
      }
    }
    // Closed triangle mesh: F = directed edges / 3, E = directed edges / 2.
    parts.push(vertices-edges/6)
  }
  return parts.sort((a,b)=>a-b)
}

export function checkBells(doc,attribute,name,full){
  const pivots=doc.materials.find(m=>m.extras?.surface==='windTongue').extras.pivots
  assert.equal(pivots.length,6)
  if(full)assert.deepEqual(pivots,full.pivots)
  const pieces=new Map()
  let total=0
  for(const [id,mesh] of doc.meshes.entries())for(const p of mesh.primitives){
    const material=doc.materials[p.material],surface=material.extras?.surface
    if(!surface?.startsWith('wind'))continue
    const y=doc.accessors[p.attributes.POSITION].max[1]
    const tier=pivots.findIndex(pair=>Math.abs(pair[0][1]-y)<.25)
    assert(tier>=0 && pivots[tier].length===2)
    if(surface==='windTongue')assert(Math.abs(pivots[tier][0][1]-y)<.1,'Missing swing pivot')
    const count=doc.nodes.filter(n=>n.mesh===id).reduce((sum,n)=>{
      const rot=n.extensions?.EXT_mesh_gpu_instancing?.attributes.ROTATION
      return sum+(rot===undefined?1:doc.accessors[rot].count)
    },0)
    assert.equal(count,8,'Corner instances '+mesh.name)
    const pins=pivots[tier].map(pin=>new Vector3().fromArray(pin))
    const position=attribute(p.attributes.POSITION),normal=attribute(p.attributes.NORMAL)
    const indices=attribute(p.indices)
    total+=count*indices.length/3
    const points=Array.from({length:position.length/3},(_,i)=>new Vector3().fromArray(position,3*i))
    const side=points.map(v=>Number(v.distanceToSquared(pins[0])>v.distanceToSquared(pins[1])))
    const keys=points.map(v=>v.toArray().join(','))
    const faces=[[],[]],bounds=[new Box3(),new Box3()]
    const a=new Vector3(),b=new Vector3(),n=new Vector3()
    for(let i=0;i<indices.length;i+=3){
      const x=indices[i],y=indices[i+1],z=indices[i+2],s=side[x]
      assert(s===side[y] && s===side[z],'Joined pair '+mesh.name)
      const face=a.subVectors(points[y],points[x]).cross(b.subVectors(points[z],points[x]))
      n.fromArray(normal,3*x).add(b.fromArray(normal,3*y)).add(b.fromArray(normal,3*z))
      assert(face.dot(n)>0,`Folded face ${name} ${tier} ${surface} ${i/3}`)
      faces[s].push([keys[x],keys[y],keys[z]])
      for(const v of [x,y,z])bounds[s].expandByPoint(points[v])
    }
    for(const s of [0,1]){
      const key=[tier,surface,s].join('/')
      assert(faces[s].length && !pieces.has(key),'Missing or duplicate bell '+key)
      const closed=topology(faces[s],key)
      const box=bounds[s]
      if(full){
        const exact=full.pieces.get(key)
        assert.deepEqual(closed,exact.closed,'Changed openings '+key)
        for(const end of ['min','max'])for(const axis of ['x','y','z']){
          assert(Math.abs(box[end][axis]-exact.box[end][axis])<.006,'Changed outline '+key)
        }
      }
      pieces.set(key,{closed,box})
    }
  }
  assert.equal(pieces.size,6*3*2)
  if(full)assert(total<full.total,'Missing bell LOD')
  console.log(name,'96 bells, closed shells, hangers and clappers,',total,'triangles')
  return {pivots,pieces,total}
}
