// Regression on the actual GLB. The hanging band is a second closed shell
// in the same material and primitive. UV seams share coordinates, not ids.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Box3,BufferAttribute,Euler,Plane,Vector3} from 'three'

const glb=readFileSync(process.argv[2]||new URL('../assets/buddha.glb',import.meta.url))
const end=20+glb.readUInt32LE(12),doc=JSON.parse(glb.subarray(20,end))
function attribute(k){
  const a=doc.accessors[k],view=doc.bufferViews[a.bufferView]
  assert(!view.byteStride&&!a.sparse)
  const vector=a.type==='VEC3'
  assert(vector?a.componentType===5126:a.type==='SCALAR'&&a.componentType===5123)
  const Format=vector?Float32Array:Uint16Array,width=vector?3:1
  const start=glb.byteOffset+end+8+(view.byteOffset||0)+(a.byteOffset||0)
  return new BufferAttribute(new Format(glb.buffer,start,a.count*width),width)
}

function extent(t,axis){
  const a=t.map(v=>v.dot(axis))
  return [Math.min(...a),Math.max(...a)]
}
function overlap([a,b],[c,d]){return Math.min(b,d)-Math.max(a,c)}
function slice(t,dist,axis){
  const x=[]
  for(let i=0;i<3;i++){
    const j=(i+1)%3,a=dist[i],b=dist[j]
    if(Math.abs(a)<1e-9)x.push(t[i].dot(axis))
    else if(a*b<0)x.push(t[i].clone().lerp(t[j],a/(a-b)).dot(axis))
  }
  return [Math.min(...x),Math.max(...x)]
}
function crosses(a,b){
  const p=a.t,q=b.t
  const da=p.map(v=>b.plane.distanceToPoint(v)),db=q.map(v=>a.plane.distanceToPoint(v))
  if([da,db].some(z=>Math.min(...z)>1e-9||Math.max(...z)<-1e-9))return false
  const axis=new Vector3().crossVectors(a.plane.normal,b.plane.normal)
  if(axis.lengthSq()<1e-16){
    // Coplanar neighbours may touch at an edge, never across a patch.
    for(const t of [p,q])for(let i=0;i<3;i++){
      axis.subVectors(t[i],t[(i+1)%3]).cross(a.plane.normal).normalize()
      if(overlap(extent(p,axis),extent(q,axis))<1e-7)return false
    }
    return true
  }
  if(p.filter(v=>q.includes(v)).length>=2)return false
  axis.normalize()
  return overlap(slice(p,da,axis),slice(q,db,axis))>1e-7
}

// Count tips as branches of distance from the cuff. Both hands have
// short folds. Only branches longer than 14 cm with 8+ samples count.
// These bounds distinguish a bridged finger in this reconstruction.
// They are not measurements of the statue.
function fingers(body,adj,right){
  const keep=right?({x,y,z})=>x<-.37&&x>-1.75&&z>.68&&y>4.25&&y<6.92:
    ({x,y,z})=>x>.11&&x<1.37&&z>.98&&y>2.83&&y<4.87
  const seed=right?({y,z})=>z<1.05||y<4.36:({y,z})=>z<1.2||y>4.65
  const zone=new Set(body.filter(keep)),queue=[...zone].filter(seed)
  const d=new Map(queue.map(p=>[p,0])),queued=new Set(queue)
  for(let i=0;i<queue.length;i++){
    const p=queue[i]
    queued.delete(p)
    for(const q of adj.get(p).keys()){
      if(!zone.has(q))continue
      const next=d.get(p)+q.distanceTo(p)
      if(next<(d.get(q)??Infinity)){
        d.set(q,next)
        if(!queued.has(q)){queue.push(q);queued.add(q)}
      }
    }
  }
  const group=new Map(),tips=[]
  for(const p of [...d.keys()].sort((a,b)=>d.get(b)-d.get(a))){
    const neighbours=new Set([...adj.get(p).keys()].map(q=>group.get(q)).filter(Boolean))
    let peak
    for(const g of neighbours)if(!peak||g.h>peak.h)peak=g
    if(!peak)peak={h:d.get(p),members:[]}
    peak.members.push(p)
    group.set(p,peak)
    for(const g of neighbours)if(g!==peak){
      if(g.h-d.get(p)>.14&&g.members.length>=8)tips.push(g)
      for(const q of g.members){group.set(q,peak);peak.members.push(q)}
    }
  }
  const roots=[...new Set(group.values())].sort((a,b)=>b.members.length-a.members.length)
  if(roots.length)tips.push(roots[0])
  return tips.map(g=>g.members[0])
}

// Local tip anchors from a 13-view photo bundle. L, R, M, I and T stand for
// little, ring, middle, index and thumb. The span L-T was set to one for
// triangulation. Placement and scale are reconstruction choices, not survey
// dimensions. The guide points are independent of vertex order and UVs.
const anchors={
  L:[-.197805,.242464,.623032],R:[.436391,-.093580,.570892],
  M:[.080360,.804836,.626449],I:[.007348,.985863,.219121],
  T:[.699191,.002466,.251819]
}
function checkPose(body,tips){
  const deg=Math.PI/180,rotation=new Euler(1.98*deg,2.24*deg,3.17*deg,'ZYX')
  const anchor={},tip={}
  for(const [label,q] of Object.entries(anchors)){
    const target=new Vector3(...q).applyEuler(rotation).multiplyScalar(.702)
      .add(new Vector3(-1.310,5.545,1.760))
    anchor[label]=target
    // A branch peak travels across the rounded end with triangulation.
    // Check both the peak and actual surface samples near the landmark.
    const near=v=>v.distanceToSquared(target)
    tip[label]=tips.reduce((a,b)=>near(a)<near(b)?a:b)
    assert(near(tip[label])<.065**2&&body.some(v=>near(v)<.025**2),'tip anchor '+label)
  }
  assert.equal(new Set(Object.values(tip)).size,5,'tip assignment')
  const dist=(obj,[a,b])=>obj[a].distanceTo(obj[b])
  const span=dist(tip,'TL')
  assert(Math.abs(span-.702)<.060,'thumb to little span')
  for(const pair of ['TR','IM','RL','IR','MT']){
    const ratio=dist(tip,pair)/span,expected=dist(anchor,pair)/dist(anchor,'TL')
    assert(Math.abs(ratio-expected)<.09,'hand proportion '+pair+' '+ratio)
  }
  const {I,M,L,R,T}=tip
  assert(I.y>M.y+.06&&M.y>L.y+.25&&L.y>T.y&&T.y>R.y,'vertical finger order')
  assert(R.z>T.z+.12&&R.x<T.x-.07&&M.z>I.z+.15,'ring curl or upright pair')
}

function checkRaisedHand(){
  const node=doc.nodes.find(n=>n.name?.includes('佛身'))
  const parts=doc.meshes[node.mesh].primitives
  assert.equal(parts.length,1,'Keep the two shells in one draw')
  const pos=attribute(parts[0].attributes.POSITION),idx=attribute(parts[0].indices)
  const pool=new Map(),adj=new Map(),volume=new Map()
  const p=Array.from({length:pos.count},(_,i)=>{
    const v=new Vector3().fromBufferAttribute(pos,i),key=v.toArray().join(',')
    if(!pool.has(key)){pool.set(key,v);adj.set(v,new Map())}
    return pool.get(key)
  })
  const test=[]
  const bandBox=new Box3(new Vector3(-1.78,4,.5),new Vector3(-.38,6.95,2.48))
  for(let i=0;i<idx.count;i+=3){
    const t=[0,1,2].map(k=>p[idx.getX(i+k)])
    const [x,y,z]=t
    volume.set(x,(volume.get(x)||0)+x.dot(new Vector3().crossVectors(y,z)))
    for(let k=0;k<3;k++){
      const a=t[k],b=t[(k+1)%3]
      assert(a!==b&&!adj.get(a).has(b),'repeated directed edge '+i/3)
      adj.get(a).set(b,t[(k+2)%3])
    }
    const plane=new Plane().setFromCoplanarPoints(...t)
    assert(plane.normal.lengthSq()>.99,'collapsed face '+i/3)
    const box=new Box3().setFromPoints(t)
    test.push({t,box,plane,i:i/3})
  }
  const seen=new Set(),shells=[]
  for(const p of adj.keys())if(!seen.has(p)){
    const shell=[p]
    seen.add(p)
    for(const v of shell){
      // Walking the one-ring catches two sheets touching at one vertex.
      const ring=adj.get(v),neighbours=new Set()
      let q=ring.keys().next().value
      while(!neighbours.has(q)){
        assert(adj.get(q)?.has(v),'open edge')
        if(!seen.has(q)){seen.add(q);shell.push(q)}
        neighbours.add(q)
        q=ring.get(q)
      }
      assert.equal(neighbours.size,ring.size,'split vertex fan')
    }
    assert(shell.reduce((s,v)=>s+(volume.get(v)||0),0)>0,'inside-out component')
    shells.push(shell)
  }
  const [body,band]=shells.sort((a,b)=>b.length-a.length)
  const raised=fingers(body,adj,true),lower=fingers(body,adj,false)
  console.log('Finger branches, raised and lower',raised.length,lower.length)
  assert.equal(raised.length,5,'raised fingers')
  assert.equal(lower.length,5,'lower fingers')
  test.sort((a,b)=>a.box.min.y-b.box.min.y)
  for(let i=0;i<test.length;i++){
    const a=test[i]
    for(let j=i+1;j<test.length&&test[j].box.min.y<=a.box.max.y;j++){
      const b=test[j]
      if(a.box.intersectsBox(b.box)&&crosses(a,b))assert.fail('figure or band intersection '+a.i+' / '+b.i)
    }
  }
  assert.equal(shells.length,2,'expected the figure and its hanging band')
  checkPose(body,raised)
  const box=new Box3().setFromPoints(band)
  assert(bandBox.containsBox(box)&&box.max.y>5.34&&box.min.y<4.7,'band position')
  // A conservative upper bound on distance. One near attachment must
  // survive repacking, checked between real vertices at the folded top.
  const top=band.filter(v=>v.y>box.max.y-.1)
  const local=body.filter(v=>box.distanceToPoint(v)<.01)
  assert(top.some(v=>local.some(u=>u.distanceToSquared(v)<.003**2)),'detached hanging band')
  // Release budget. The first-storey asset remains a deferred load,
  // with the body and band, ears and pedestal in the three existing draws.
  const draws=doc.nodes.filter(n=>n.mesh!==undefined)
  assert.equal(draws.length,3)
  assert.deepEqual(doc.scenes[doc.scene??0].nodes,[0])
  assert.deepEqual(doc.nodes[0].translation,[0,3.635,0])
  assert.deepEqual(doc.nodes[0].children.map(i=>doc.nodes[i]).sort((a,b)=>a.mesh-b.mesh),
    [...draws].sort((a,b)=>a.mesh-b.mesh))
  assert.equal(doc.materials.length,3)
  assert.equal(doc.images.length,4)
  assert(doc.images.every(i=>i.bufferView!==undefined&&!i.uri))
  assert(doc.materials[parts[0].material].name.startsWith('坐像'))
  let total=0
  for(const n of draws){
    assert(!n.translation&&!n.scale&&!n.rotation&&!n.matrix)
    const list=doc.meshes[n.mesh].primitives
    assert.equal(list.length,1)
    assert.equal(list[0].mode??4,4)
    const count=doc.accessors[list[0].indices].count
    assert.equal(count%3,0)
    total+=count/3
  }
  assert(glb.length<=12_000_000&&idx.count/3<=23_000&&total<=33_000,'statue release budget')
  console.log('Closed figure and band.',test.length,'faces tested for crossings.')
  console.log('Statue',total,'triangles in',draws.length,'draws,',glb.length,'bytes')
}
checkRaisedHand()
