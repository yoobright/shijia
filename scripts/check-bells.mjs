import assert from 'node:assert/strict'
import {bellPivots,bellScales,fitBell} from '../src/bell-profile.js'
import {Box3, Vector3, BufferAttribute, BufferGeometry} from 'three'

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

// Inspect the casting in its own coordinate system. Photograph foreshortening
// must never shorten one of the four feet or make an inner bell cylindrical.
function checkCasting(points,origin,axis,size,near,key){
  const legs=Array.from({length:4},()=>[])
  for(const p of points){
    const dx=p.x-origin.x,dz=p.z-origin.z
    const a=(Math.atan2(dx,dz)-axis)*2/Math.PI
    if(Math.abs(a-Math.round(a))>.0001)continue
    legs[Math.round(a)&3].push([.096+(origin.y-p.y)/size,Math.hypot(dx,dz)/size])
  }
  const ring=(h,r)=>legs.every(leg=>leg.some(([y,x])=>Math.abs(y-h)<.00001&&Math.abs(x-r)<.00001))
  assert(ring(.355,.135),'missing foot at common height and diagonal '+key)
  assert(legs.every(leg=>leg.every(([y])=>y<=.35501)),'long foot '+key)
  if(near){
    assert(ring(.091,.080)&&ring(.117,.085)&&ring(.212,.106),'unequal shoulder or waist '+key)
  }
}

export function checkBells(doc,attribute,name,full){
  const pinsOfRecord=doc.materials.find(m=>m.extras?.surface==='windTongue').extras.pivots
  const pivots=bellPivots(pinsOfRecord)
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
    // Exercise the two paths used by the renderer. In particular the
    // detail decoder receives a geometry's datum, not its material.
    const g=new BufferGeometry(),indices=attribute(p.indices)
    for(const [k,semantic] of Object.entries({position:'POSITION',normal:'NORMAL',tangent:'TANGENT',color:'COLOR_0',uv:'TEXCOORD_0'})){
      const accessor=p.attributes[semantic]
      if(accessor==null)continue
      const a=doc.accessors[accessor],data=attribute(accessor).slice()
      g.setAttribute(k,new BufferAttribute(data,data.length/a.count,!!a.normalized))
    }
    g.setIndex(new BufferAttribute(indices.slice(),1))
    const streamed=g.clone()
    fitBell(g,{userData:material.extras},pinsOfRecord)
    fitBell(streamed,p.extras?.mat??p.material,g)
    fitBell(g,p.material,pinsOfRecord)
    for(const key of Object.keys(g.attributes)){
      assert.deepEqual(g.attributes[key].array,streamed.attributes[key].array,'streaming or repeated bell transform '+key)
    }
    assert.equal(g.index.count,indices.length)
    assert.deepEqual(g.index.array,streamed.index.array)
    const uv=attribute(p.attributes.TEXCOORD_0)
    for(let i=0;i<indices.length;i++)for(const k of [0,1]){
      assert.equal(g.attributes.uv.array[g.index.array[i]*2+k],uv[indices[i]*2+k],'moved bell UV')
    }
    const position=g.attributes.position.array,normal=g.attributes.normal.array
    const before=attribute(p.attributes.POSITION)
    const tang=g.attributes.tangent
    for(let j=0;j<position.length;j+=3){
      const N=new Vector3().fromArray(normal,j)
      assert(Math.abs(N.length()-1)<.001,'bell normals')
      if(tang){
        const t=new Vector3().fromBufferAttribute(tang,j/3)
        assert(Math.abs(t.length()-1)<.001&&Math.abs(t.dot(N))<.002,'invalid bell tangent')
      }
      if(surface==='windMount'&&before[j+1]>pinsOfRecord[tier][0][1]+.075){
        assert.equal(position[j+1],before[j+1],'mount moved above the link')
      }
    }
    total+=count*indices.length/3
    const points=Array.from({length:position.length/3},(_,i)=>new Vector3().fromArray(position,3*i))
    const side=points.map(v=>Number(v.distanceToSquared(pins[0])>v.distanceToSquared(pins[1])))
    const keys=points.map(v=>v.toArray().join(','))
    const faces=[[],[]],bounds=[new Box3(),new Box3()]
    const a=new Vector3(),b=new Vector3(),n=new Vector3()
    for(let i=0;i<indices.length;i+=3){
      const x=g.index.array[i],y=g.index.array[i+1],z=g.index.array[i+2],s=side[x]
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
      if(surface==='windShell'){
        checkCasting(points.filter((_,i)=>side[i]===s),pins[s],pivots[tier][s][3],bellScales[2*tier+s],!full,key)
      }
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
