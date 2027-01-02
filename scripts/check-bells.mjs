import assert from 'node:assert/strict'
import {bellPivots,bellScales,fitBell} from '../src/bell-profile.js'
import {Box3, Vector3, BufferAttribute, BufferGeometry} from 'three'

// Outer and inner corner masks by tier. Zero adds a vane at every
// corner. A null entry uses the source geometry.
const vanes=[[null,null],[null,null],[0,null],[null,128],[1,1],[null,0]]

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
  // Depth, diagonal radius, fraction of the square profile, samples on
  // the detailed casting. The two inner rows close the hollow shoulder.
  const rows=[
    [.077,.023,0,8],[.083,.049,.21,16],[.096,.071,.74,20],
    [.089,.022,0,40],[.103,.056,.75,40]
  ]
  if(near)rows.push([.079,.036,.07,12],[.088,.061,.46,16],[.1055,.079,.915,24])
  const samples=rows.map(()=>new Set())
  for(const p of points){
    const dx=p.x-origin.x,dz=p.z-origin.z
    const h=.096+(origin.y-p.y)/size,r=Math.hypot(dx,dz)/size
    const angle=Math.atan2(dx,dz)-axis,a=angle*2/Math.PI
    if(h<.112&&r>.001){
      const row=rows.findIndex(([depth])=>Math.abs(depth-h)<.00001)
      assert(row>=0,'unexpected shoulder station '+key)
      const [,radius,amount]=rows[row]
      const b=angle+Math.PI/4
      const square=(1+.024*(1+Math.cos(4*b)))/(Math.SQRT2*Math.max(Math.abs(Math.cos(b)),Math.abs(Math.sin(b))))
      assert(Math.abs(r-radius*(1+amount*(square-1)))<.00001,'shoulder profile '+key)
      samples[row].add(p.toArray().join(','))
    }
    if(Math.abs(a-Math.round(a))>.0001)continue
    legs[Math.round(a)&3].push([h,r])
  }
  for(const [i,set] of samples.entries()){
    if(near)assert.equal(set.size,rows[i][3],'shoulder tessellation '+key)
    else assert(set.size>=4&&set.size<rows[i][3],'missing or oversampled overview ring '+key)
  }
  const ring=(h,r)=>legs.every(leg=>leg.some(([y,x])=>Math.abs(y-h)<.00001&&Math.abs(x-r)<.00001))
  assert(ring(.355,.135),'missing foot at common height and diagonal '+key)
  assert(legs.every(leg=>leg.every(([y])=>y<=.35501)),'long foot '+key)
  if(near){
    assert(rows.every(([depth,radius])=>ring(depth,radius))&&ring(.117,.085)&&ring(.212,.106),'unequal shoulder or waist '+key)
  }
}

// The near cap replaces its old three strips and flat top at the end of
// the index buffer. Unaffected faces keep their original sequence and UVs.
function checkUVs(g,indices,uv,before,rebuild,pair,tier){
  const cap=new Set()
  if(rebuild){
    const mid=(pair[0][2]+pair[1][2])/2
    for(let i=0;i<before.length;i+=3){
      const side=Number(before[i+2]<mid),size=bellScales[2*tier+side]
      const depth=Math.round(96+(pair[side][1]-before[i+1])*1000/size)
      if([77,85,96].includes(depth))cap.add(i/3)
    }
  }
  let next=0
  for(let i=0;i<indices.length;i+=3){
    if(cap.has(indices[i])||cap.has(indices[i+1])||cap.has(indices[i+2]))continue
    for(let k=i;k<i+3;k++){
      const current=g.index.array[next++]
      assert.equal(g.attributes.uv.getX(current),uv[2*indices[k]],'moved bell U')
      assert.equal(g.attributes.uv.getY(current),uv[2*indices[k]+1],'moved bell V')
    }
  }
  assert.equal(indices.length-next,rebuild?2*280*3:0,'unexpected cap replacement')
  if(rebuild)assert.equal(g.index.count-next,2*232*3,'unexpected shoulder budget')
}

export function checkBells(doc,attribute,name,full){
  const pinsOfRecord=doc.materials.find(m=>m.extras?.surface==='windTongue').extras.pivots
  const pivots=bellPivots(pinsOfRecord)
  assert.equal(pivots.length,6)
  if(full)assert.deepEqual(pivots,full.pivots)
  const pieces=new Map()
  let total=0,original=0
  const near=!full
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
    const casting=surface==='windShell',tongue=surface==='windTongue'
    const affected=vanes[tier].map(mask=>tongue&&mask!==null)
    const added=affected.filter(Boolean).length*112
    const removed=casting&&near?2*48:0
    assert.equal(g.index.count,indices.length+3*(added-removed),'unexpected triangle count '+mesh.name)
    assert.deepEqual(g.index.array,streamed.index.array)
    const uv=attribute(p.attributes.TEXCOORD_0)
    const position=g.attributes.position.array,normal=g.attributes.normal.array
    const before=attribute(p.attributes.POSITION)
    checkUVs(g,indices,uv,before,casting&&near,pinsOfRecord[tier],tier)
    for(const [key,attr] of Object.entries(g.attributes)){
      assert.equal(attr.count,position.length/3,'mismatched bell attribute '+key)
      assert(attr.array.every(Number.isFinite),'non-finite bell attribute '+key)
    }
    const mask=g.attributes.bellVane
    assert(mask?.array instanceof Uint8Array&&mask.itemSize===1&&!mask.normalized,'bellVane must be a byte flag')
    if(tongue)assert.deepEqual(g.index.array.subarray(0,indices.length),indices,'changed original clapper faces')
    const tang=g.attributes.tangent
    for(let j=0;j<position.length;j+=3){
      const N=new Vector3().fromArray(normal,j)
      assert(Math.abs(N.length()-1)<.001,'bell normals')
      if(tang){
        const t=new Vector3().fromBufferAttribute(tang,j/3)
        assert(Math.abs(t.length()-1)<.001&&Math.abs(t.dot(N))<.002,'invalid bell tangent')
      }
      if(surface==='windMount'&&before[j+1]>pinsOfRecord[tier][0][1]+.075){
        const pin=pinsOfRecord[tier][0],inner=before[j+2]<(pin[2]+pinsOfRecord[tier][1][2])*.5
        const drop=inner?0:[7,9,7.5,10,13,7.5][tier]*.001
        assert.equal(position[j+1],Math.fround(before[j+1]-drop),'outer link or embedded head')
        assert.equal(position[j],before[j],'hanger drift across the beam')
        assert.equal(position[j+2],before[j+2],'hanger drift along the beam')
      }
    }
    original+=count*indices.length/3
    total+=count*g.index.count/3
    const points=Array.from({length:position.length/3},(_,i)=>new Vector3().fromArray(position,3*i))
    const side=points.map(v=>Number(v.distanceToSquared(pins[0])>v.distanceToSquared(pins[1])))
    const keys=points.map(v=>v.toArray().join(','))
    const faces=[[],[]],bounds=[new Box3(),new Box3()]
    const a=new Vector3(),b=new Vector3(),n=new Vector3()
    const wire=[[],[]],sail=[[],[]],leafDepth=[0,0],joint=new Map()
    const offset=(tier*3%8)/8
    for(let i=0;i<g.index.count;i+=3){
      const x=g.index.array[i],y=g.index.array[i+1],z=g.index.array[i+2],s=side[x]
      assert(s===side[y] && s===side[z],'Joined pair '+mesh.name)
      const omitted=(tier===2?1<<s:0)|(i>=indices.length?vanes[tier][s]:0)
      for(const v of [x,y,z])assert.equal(mask.getX(v),omitted,'wrong eave or vane visibility')
      const face=a.subVectors(points[y],points[x]).cross(b.subVectors(points[z],points[x]))
      n.fromArray(normal,3*x).add(b.fromArray(normal,3*y)).add(b.fromArray(normal,3*z))
      assert(face.dot(n)>0,`Folded face ${name} ${tier} ${surface} ${i/3}`)
      const tri=[keys[x],keys[y],keys[z]]
      faces[s].push(tri)
      if(tongue){
        const uv=g.attributes.uv
        // Match the actual vertex shader, including the authored leaves.
        // A UV seam may split a vertex, never a moving piece of metal.
        const size=bellScales[2*tier+s]
        const cut=pins[s].y-.93*(tier===4?.367:.293)*size
        const leaf=uv.getX(x)-offset>.62&&points[x].y<cut
        for(const v of [x,y,z]){
          const u=uv.getX(v)-offset,t=uv.getY(v)
          const moving=u>.62&&points[v].y<cut
          assert.equal(moving,leaf,'wind leaf split by UV remap '+mesh.name)
          if(joint.has(keys[v]))assert.equal(moving,joint.get(keys[v]),'sail tears at a seam '+mesh.name)
          else joint.set(keys[v],moving)
          if(moving)leafDepth[s]=Math.max(leafDepth[s],.096+(pins[s].y-points[v].y)/size)
          if(i<indices.length)continue
          assert(v>=before.length/3,'replacement uses original tongue vertex')
          assert(u>.20&&t>=.10&&t<=.65,'replacement UV range')
        }
        if(leaf)sail[s].push(tri)
        else if(i>=indices.length)wire[s].push(tri)
      }
      for(const v of [x,y,z])bounds[s].expandByPoint(points[v])
    }
    for(const s of [0,1]){
      const key=[tier,surface,s].join('/')
      assert(faces[s].length && !pieces.has(key),'Missing or duplicate bell '+key)
      if(surface==='windShell'){
        checkCasting(points.filter((_,i)=>side[i]===s),pins[s],pivots[tier][s][3],bellScales[2*tier+s],near,key)
      }
      if(tongue){
        assert(leafDepth[s]>=.5,'missing wind leaf '+key)
        assert.equal(wire[s].length,affected[s]?64:0,'replacement wire '+key)
        assert.equal(sail[s].length,affected[s]?48:76,'moving wind vane '+key)
        assert.deepEqual(topology(sail[s],key),[0],'moving plate needs a pierced neck '+key)
        if(affected[s])assert.deepEqual(topology(wire[s],key),[0],'open link '+key)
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
  assert.equal(total,original+8*(5*112-(near?12*48:0)),'instanced triangle budget')
  if(full)assert(total<full.total,'Missing bell LOD')
  console.log(name,'94 visible bells, closed shells, hangers and clappers,',total,'triangles')
  return {pivots,pieces,total}
}
