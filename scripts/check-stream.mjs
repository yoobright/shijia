import {deckPart} from '../src/gallery-deck.js'
import {fitGalleryCaps} from '../src/gallery-caps.js'
// Exercise the scheduler with deliberately out-of-order network, bitmap and
// visibility completions. No real GPU, external network or browser required.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {BufferGeometry,BufferAttribute,Quaternion} from 'three'
import {setTimeout as wait} from 'node:timers/promises'
import {BoxGeometry,DirectionalLight,Group,HemisphereLight,InstancedMesh,Matrix4,MeshStandardMaterial,OrthographicCamera,PerspectiveCamera,Texture} from 'three'
import {createStream} from '../src/stream.js'
import {distantChains} from '../src/chain-lod.js'
import {eastPaint,eastURL} from '../src/infill.js'
import {southJambs,jambURL} from '../src/facade.js'
import {chamberLight,courtExposure,seatContact} from '../src/chamber.js'

let worker,blocked=false,draws=0
const requests=[],uploads=[],closed=[],probes=[],sentGeometry=[]
globalThis.matchMedia=()=>({matches:true})
globalThis.Worker=class {
  constructor(){worker=this}
  postMessage({ticket,list,init}){
    if(init)sentGeometry.push(...init.map(([id])=>id))
    if(ticket)probes.push({ticket,list:structuredClone(list)})
  }
  finish(visible){this.onmessage({data:{ticket:probes.at(-1).ticket,visible}})}
}
globalThis.fetch=async url=>{
  requests.push(url)
  return {ok:true,blob:async()=>new Blob([url])}
}
let resolveSlow
const delayed=new Promise(resolve=>{resolveSlow=resolve})
globalThis.createImageBitmap=async blob=>{
  const url=await blob.text()
  if(url==='slow')await delayed
  return {width:4096,height:4096,url,close:()=>closed.push(url)}
}
const gl={TIMEOUT_EXPIRED:1,clientWaitSync:()=>+blocked,fenceSync:()=>({}),deleteSync(){},flush(){}}
const renderer={shadowMap:{},getContext:()=>gl,initTexture:t=>uploads.push(t.image.url)}
const root=new Group(),floor=new Group()
root.add(floor)
const textures={}
root.userData.stream={chunks:{},textures,murals:{}}
const meshes=['slow','second','third'].map((url,sid)=>{
  const g=new BoxGeometry()
  g.computeBoundingBox()
  g.userData={sid,mat:url}
  textures[url]={map:url}
  const mesh=new InstancedMesh(g,new MeshStandardMaterial({map:new Texture()}),2)
  mesh.setMatrixAt(0,new Matrix4().makeTranslation(10*sid,0,0))
  mesh.setMatrixAt(1,new Matrix4().makeTranslation(100+10*sid,0,0))
  floor.add(mesh)
  return mesh
})
// A mural uses full-atlas UVs in the overview and one cropped strip when
// inspected. Keep its original geometry valid through upload and eviction.
const wall=meshes[1],base=wall.geometry,overviewMap=wall.material.map
wall.material.userData.surface='mural'
wall.setMatrixAt(1,new Matrix4().makeRotationY(Math.PI/2).setPosition(110,0,0))
base.attributes.uv.setY(0,320/4096).setY(1,3968/4096)
root.userData.stream.murals[1]={row:1,slots:{map:'second'}}
// The west reveal has its own mesh and a different vertex count, but
// shares its material, atlas strip and residency with the other bays.
const sibling=wall.clone()
const siblingBase=sibling.geometry=base.clone()
siblingBase.attributes.uv.setY(0,384/4096)
sibling.setMatrixAt(0,new Matrix4().makeTranslation(260,0,0))
sibling.setMatrixAt(1,new Matrix4().makeTranslation(310,0,0))
floor.add(sibling)
const stream=createStream(root,renderer,null,()=>draws++)
function camera(x){
  const cam=new PerspectiveCamera(40,1,.1,200)
  cam.position.set(x,0,4)
  return cam
}
const near={distance:4,pixels:720,level:0,span:3,offset:0}
const cut={...near,section:true}
const far={overview:true}
async function until(check,limit=200){
  for(let t=0;t<limit;t++){
    if(check())return
    await wait(10)
  }
  assert.fail('Timed out waiting for '+check)
}

// Clipped western and continuous mural panels share the same sid and
// material. The worker has to see both occluders with distinct labels.
{
  const scene=new Group(),layer=new Group()
  scene.add(layer)
  scene.userData.stream=root.userData.stream
  const west=wall.clone(),other=sibling.clone()
  west.count=other.count=1
  layer.add(west,other)
  const preview=createStream(scene,renderer,null,()=>{})
  preview.preload(camera(10),near)
  assert.deepEqual(sentGeometry,[1])
  worker.finish([1])
  preview.update(camera(10),far)
  await wait(0)
  preview.preload(camera(260),near)
  assert.deepEqual(sentGeometry,[1,2])
  assert.deepEqual(probes.at(-1).list.map(([id])=>id),[2])
  worker.finish([2])
  preview.update(camera(260),far)
  await wait(0)
  requests.length=probes.length=sentGeometry.length=0
}

// The first pinch has no previous near view, preset floor or destination.
// Cull the transient camera immediately without starting a visibility probe
// or loading detail. Return to the overview before the gesture settles.
{
  const saved=globalThis.performance
  let now=1000
  globalThis.performance={now:()=>now}
  try{
    assert.equal(stream.update(camera(0),far),'overview')
    stream.motion()
    const pinch={distance:4,pixels:720,span:3,nearest:1}
    assert.equal(stream.update(camera(110),pinch),'refining')
    assert.deepEqual(meshes.map(m=>m.count),[0,1,0])
    assert.equal(wall.instanceMatrix.array[12],110)
    assert.equal(stream.update(camera(10),pinch),'refining')
    assert.equal(wall.instanceMatrix.array[12],10)
    now+=1000
    assert.equal(stream.update(camera(0),far),'overview')
    assert.deepEqual(meshes.map(m=>m.count),[2,2,2])
    assert.equal(probes.length,0)
    assert.deepEqual(requests,[])
  }finally{globalThis.performance=saved}
  console.log('Verified first pinch culling, changing camera and overview restoration without streaming')
}

// The cut keeps Z <= offset. Asymmetric local bounds expose sign errors
// in rotated instances. Two retained offscreen copies can cast shadows,
// but only the nearer of those falls inside the local light frustum.
{
  const group=new Group(),level=new Group()
  group.add(level)
  group.userData.stream={chunks:{},textures:{},murals:{}}
  const geometry=new BoxGeometry(2,3,.25).translate(.4,.9,0)
  geometry.computeBoundingBox()
  geometry.userData={sid:0,mat:'beam'}
  const transforms=[
    new Matrix4().makeTranslation(0,0,2),
    new Matrix4().makeRotationY(Math.PI/2).setPosition(0,0,1),
    new Matrix4().makeTranslation(0,0,-2),
    new Matrix4().makeRotationX(-Math.PI/2).setPosition(0,0,2),
    new Matrix4().makeTranslation(7,0,-1),
    new Matrix4().makeTranslation(12,0,-1.5),
    new Matrix4().makeTranslation(7,0,1.4),
    new Matrix4().makeTranslation(0,0,.15) // within the padded edge of the cut
  ]
  const mesh=new InstancedMesh(geometry,new MeshStandardMaterial(),transforms.length)
  transforms.forEach((matrix,i)=>mesh.setMatrixAt(i,matrix))
  level.add(mesh)
  const initial=mesh.instanceMatrix.array.slice()
  const flow=createStream(group,renderer,null,()=>{})
  const view=new OrthographicCamera(-3,3,3,-3,.1,100)
  view.position.z=8
  const light=new DirectionalLight()
  light.position.set(4,0,10)
  light.target.position.set(4,0,0)
  function prefix(ids){
    assert.equal(mesh.count,ids.length)
    for(const [i,id] of ids.entries()){
      assert.deepEqual(mesh.instanceMatrix.array.subarray(16*i,16*i+16),initial.subarray(16*id,16*id+16))
    }
  }
  function checkPasses(source,offset,visible,casters){
    flow.shadowCasters(source,offset)
    prefix(visible)
    mesh.onBeforeShadow()
    prefix(casters)
    mesh.onAfterShadow()
    prefix(visible)
  }
  assert.equal(flow.update(view,cut),'full')
  checkPasses(null,0,[1,2,3,7],[1,2,3,7,4,5])
  checkPasses(light,0,[1,2,3,7],[1,2,3,7,4])
  assert.equal(flow.update(view,{...cut,offset:-1.8}),'full')
  checkPasses(null,-1.8,[2],[2])
  assert.equal(flow.update(view,{...cut,offset:3}),'full')
  checkPasses(null,3,[0,1,2,3,7],[0,1,2,3,7,4,5,6])
  assert.equal(flow.update(view,far),'overview')
  const all=transforms.map((_,i)=>i)
  checkPasses(null,undefined,all,all)
  const intact={...far,intact:true}
  flow.update(view,intact)
  checkPasses(null,undefined,[0,1,2,3,7],[0,1,2,3,7,4,5,6])
  view.position.x=100
  flow.update(view,intact)
  checkPasses(null,undefined,[],all)
  renderer.shadowMap.needsUpdate=true
  flow.hideEmpty()
  assert(mesh.visible,'an offscreen caster still has a shadow draw')
  flow.restoreEmpty()
  renderer.shadowMap.needsUpdate=false
  flow.hideEmpty()
  assert(!mesh.visible)
  flow.restoreEmpty()
  assert(mesh.visible)
  flow.update(view,far)
  prefix(all)
  console.log('Verified moving cut bounds, rotated members, offscreen shadow casters and instance restoration')
}

// Verify both the source and fitted decks against actual wedges.
for(const fitted of [false,true]){
  const bytes=gunzipSync(readFileSync(new URL('../assets/overview.glb.gz',import.meta.url)))
  const end=20+bytes.readUInt32LE(12),doc=JSON.parse(bytes.toString('utf8',20,end))
  function values(id,size){
    const a=doc.accessors[id],view=doc.bufferViews[a.bufferView]
    const Type=a.componentType===5126?Float32Array:Uint16Array
    return new Type(bytes.buffer,bytes.byteOffset+end+8+view.byteOffset,a.count*size)
  }
  const group=new Group(),levels=Array.from({length:6},()=>new Group())
  group.add(...levels)
  group.userData.stream={chunks:{},textures:{},murals:{}}
  const ids=[214,319,443,563],floors=[],plugs=[]
  for(const node of doc.nodes){
    if(node.mesh===undefined)continue
    for(const p of doc.meshes[node.mesh].primitives){
      if(!ids.includes(p.extras.sid)&&!(fitted&&ids.includes(p.extras.sid+7)))continue
      const g=new BufferGeometry()
      g.setAttribute('position',new BufferAttribute(values(p.attributes.POSITION,3),3))
      g.setIndex(new BufferAttribute(values(p.indices,1),1))
      const post=!ids.includes(p.extras.sid)
      g.userData={...p.extras,chunk:''}
      if(fitted){
        const outer=()=>g.attributes.position.getZ(g.index.getX(1))
        const original=outer()
        fitGalleryCaps(g,p.material)
        const part=deckPart(g)
        assert(part&&part.posts===post)
        if(!post){
          const rear=[12.371328,11.849264,11.326293,10.896181][ids.indexOf(p.extras.sid)]
          assert(part.r<original&&Math.abs(part.r-rear)<.00001,'floor must stop at the plank')
        }
      }
      g.computeBoundingBox()
      const deck=new InstancedMesh(g,new MeshStandardMaterial(),8)
      const q=values(node.extensions.EXT_mesh_gpu_instancing.attributes.ROTATION,4)
      for(let i=0;i<8;i++)deck.setMatrixAt(i,new Matrix4().makeRotationFromQuaternion(new Quaternion().fromArray(q,i*4)))
      if(post)plugs.push(deck)
      else floors.push(deck)
      levels[ids.indexOf(p.extras.sid+(post?7:0))+2].add(deck)
    }
  }
  assert.equal(floors.length,4)
  function sample(z,y=25,surface='wood'){
    const g=new BoxGeometry(.12,.12,.12).translate(0,y,z)
    g.computeBoundingBox()
    const pair=new InstancedMesh(g,new MeshStandardMaterial(),2)
    pair.material.userData.surface=surface
    pair.setMatrixAt(1,new Matrix4().makeRotationY(Math.PI))
    levels[2].add(pair)
    return pair
  }
  const pair=sample(11),middle=sample(0),touching=sample(0,26.9),bell=sample(0,25,'windTongue')
  const flow=createStream(group,renderer,null,()=>{})
  const cam=new PerspectiveCamera(35,1,.1,500)
  const view={overview:true,intact:true,span:100,nearest:90}
  function aim(x,y,z){
    cam.position.set(x,y,z);cam.lookAt(0,28,0)
    flow.update(cam,view)
  }
  aim(0,120,180)
  assert.deepEqual([pair.count,middle.count,touching.count,bell.count],[1,0,2,2])
  flow.shadowCasters(null)
  middle.onBeforeShadow();assert.equal(middle.count,2)
  middle.onAfterShadow();assert.equal(middle.count,0)
  aim(0,120,-180)
  assert.equal(pair.count,1)
  assert.equal(pair.instanceMatrix.array[10],-1)
  flow.update(cam,{...view,flight:true})
  assert.equal(middle.count,2)
  aim(0,120,180)
  flow.update(cam,{...view,intact:false})
  assert.equal(middle.count,2)
  aim(180*Math.tan(Math.PI/8),120,180)
  assert.equal(middle.count,2)
  aim(0,120,180)
  if(fitted){
    assert.equal(plugs.length,4)
    plugs[2].visible=false
    aim(0,120,180)
    assert.equal(middle.count,2)
    plugs[2].visible=true
    aim(0,120,180)
    assert.equal(middle.count,0)
  }
  floors[0].visible=false
  flow.update(cam,view)
  assert.equal(middle.count,2)
  floors[0].visible=true
  aim(0,120,180)
  cam.near=205
  flow.update(cam,view)
  assert.equal(middle.count,2)
  console.log(fitted?'Fitted':'Source','deck occlusion, opposite orbit, full shadow pass and fallback views')
}

// A destination probe must not crop the visible scene. Only the last queued
// camera should reach the worker. Interrupt before its result arrives.
stream.preload(camera(0),near)
stream.preload(camera(10),near)
stream.preload(camera(20),near)
assert.equal(meshes[0].count,2)
assert.equal(probes.length,1)
assert.deepEqual(sentGeometry,[0])
const version=meshes[0].instanceMatrix.version
stream.update(camera(0),{...near,flight:true})
assert.equal(meshes[0].count,1)
assert.equal(meshes[0].instanceMatrix.version,version)
stream.update(camera(100),{...near,flight:true})
assert.equal(meshes[0].instanceMatrix.version,version+1)
assert.equal(meshes[0].instanceMatrix.array[12],100)
meshes[0].onBeforeShadow()
assert.equal(meshes[0].count,2)
meshes[0].onAfterShadow()
assert.equal(meshes[0].count,1)
worker.finish([0])
assert.equal(probes.length,2)
assert.equal(probes[1].list[0][0],2)
assert.deepEqual(sentGeometry,[0,2],'A superseded probe must not transfer its geometry')
stream.motion()
worker.finish([2])
await until(()=>stream.quiet()&&draws>0)
assert.equal(stream.update(camera(0),far),'overview')
assert.deepEqual(meshes.map(m=>m.count),[2,2,2])
assert.equal(meshes[0].instanceMatrix.array[12],0)
assert.deepEqual(requests,[])

// A late visibility reply cannot start an obsolete close-up download when
// the traveller has already chosen the whole tower again.
stream.preload(camera(10),near)
assert.equal(stream.update(camera(0),{...far,flight:true}),'refining')
worker.finish([1])
await wait(0)
assert.deepEqual(requests,[])
assert.equal(stream.update(camera(0),far),'overview')

// A late decode from another camera must neither block the new frame nor
// upload a stale bitmap. Do not upload while a frame is still in progress.
stream.update(camera(0),cut)
await wait(10)
blocked=true
stream.drawn()
const before=draws
stream.update(camera(10),cut)
await wait(45)
assert.deepEqual(uploads,[])
blocked=false
await until(()=>draws>before)
assert.equal(stream.update(camera(10),cut),'full')
assert.deepEqual(uploads,['second'])
const closeWall=wall.geometry
assert.notEqual(closeWall,base)
const closeSibling=sibling.geometry
assert.notEqual(closeSibling,siblingBase)
assert.equal(siblingBase.attributes.uv.getY(0),384/4096)
assert.equal(closeSibling.attributes.uv.getY(0),(384-208)/512)
assert.equal(base.attributes.uv.getY(0),320/4096)
assert.equal(closeWall.attributes.uv.getY(0),(320-208)/512)
assert.equal(closeWall.attributes.uv.getY(1),(3968-3584)/512)
assert.equal(closeWall.index.count,base.index.count)
resolveSlow()
await until(()=>closed.includes('slow'))

// With a 21 MP budget, moving to the third view releases the second 16 MP
// bitmap. Revisiting it should decode from compressed bytes without a fetch.
stream.update(camera(20),cut)
await until(()=>uploads.length===2)
assert.equal(stream.update(camera(20),cut),'full')
assert(closed.includes('second'))
assert.equal(wall.geometry,base)
assert.equal(sibling.geometry,siblingBase)
assert.equal(wall.material.map,overviewMap)
stream.update(camera(10),cut)
await until(()=>uploads.length===3)
assert.equal(stream.update(camera(10),cut),'full')
assert.deepEqual(requests,['slow','second','third'])
assert.deepEqual(uploads,['second','third','second'])
assert.equal(meshes[1].material.map.image.url,'second')
assert.equal(wall.geometry,closeWall)
assert.equal(sibling.geometry,closeSibling)
assert.equal(stream.update(camera(10),far),'overview')
assert.equal(wall.geometry,base)
assert.equal(sibling.geometry,siblingBase)
assert.equal(wall.material.map,overviewMap)
console.log('Verified interrupted flights, latest camera, GPU backpressure, stale bitmaps, mural UVs and texture reuse')

// The east porch shares its primary atlas with three other orientations.
// Only its east-facing instance should request the photographic strip.
const blank=eastPaint.value
const east=camera(114)
east.position.z=0
east.lookAt(110,0,0)
east.far=7
east.updateProjectionMatrix()
stream.update(east,cut)
await until(()=>uploads.includes(eastURL))
assert.equal(stream.update(east,cut),'full')
assert.equal(eastPaint.value.image.url,eastURL)
assert.equal(stream.update(east,far),'overview')
assert.equal(eastPaint.value,blank)
assert.equal(requests.filter(url=>url===eastURL).length,1)

// The sculpture may arrive after the first exterior view. A cut through
// the masonry restores study exposure even without a camera movement.
const world=new Group(),room=chamberLight(world),outside=camera(34)
const shade=world.children[0]
const statue=new MeshStandardMaterial({name:'坐像 · 泥彩与贴金'})
const original=statue.color.clone()
room.expose(outside,false,false)
room.register(statue)
room.expose(outside,false,true)
assert(statue.color.r<.1)
assert.equal(seatContact.value,1)
assert(shade.visible)
room.expose(outside,false,true,true)
assert(!shade.visible)
room.expose(outside,true,true)
assert(statue.color.equals(original))
assert.equal(courtExposure.value,0)
assert(!shade.visible)
room.expose(outside,false,true)
room.expose(camera(0),false,false)
assert(statue.color.equals(original))
assert.equal(seatContact.value,0)
assert(!shade.visible)
console.log('Verified directional mural streaming, late statue, cutaway and indoor exposure')

// With two mobile bitmap slots, two more downloads have to wait. Abandon
// this flight before upload and return to it: keep all four compressed maps.
// The scheduler yields after 2 ms. Simulate the cost of initTexture
// explicitly so a preempted Node process cannot turn a cheap map into
// a slow one, and check the budget boundary as well as the fast path.
for(const [cost,batches] of [[.25,[2,2]],[2,[1,1,1,1]]]){
  const group=new Group(),level=new Group(),textures={}
  group.add(level)
  group.userData.stream={chunks:{},textures,murals:{}}
  const names=['ink','dust','grain','stroke']
  for(const [sid,name] of names.entries()){
    const geometry=new BoxGeometry()
    geometry.computeBoundingBox()
    geometry.userData={sid,mat:name}
    textures[name]={map:name}
    level.add(new InstancedMesh(geometry,new MeshStandardMaterial({map:new Texture()}),1))
  }
  const original=globalThis.createImageBitmap,clock=globalThis.performance
  const start=requests.length,prior=uploads.length
  let now=clock.now(),sent=0
  const actual=[]
  const context={...gl,flush(){actual.push(sent);sent=0}}
  const device={...renderer,getContext:()=>context,initTexture(t){
    renderer.initTexture(t)
    sent++
    now+=cost
  }}
  try{
    globalThis.performance={now:()=>now}
    globalThis.createImageBitmap=async blob=>({width:256,height:256,url:await blob.text()})
    const flow=createStream(group,device,null,()=>{})
    flow.preload(camera(0),cut)
    await wait(10)
    assert.equal(flow.update(camera(0),far),'overview')
    assert.equal(uploads.length,prior)
    assert.deepEqual(requests.slice(start),names)
    assert.equal(flow.update(camera(0),cut),'refining')
    await until(()=>uploads.length===prior+names.length)
    assert.equal(flow.update(camera(0),cut),'full')
    assert.deepEqual(requests.slice(start),names)
    assert.deepEqual(uploads.slice(prior),names)
    assert.deepEqual(actual,batches)
  }finally{
    globalThis.performance=clock
    globalThis.createImageBitmap=original
  }
  console.log('Verified interrupted prefetch, compressed waiting maps and uploads per fence',actual)
}

// A stalled normal map used to delay every other visible improvement
// indefinitely. Publish the completed colour map, then finish the pair.
{
  const group=new Group(),level=new Group(),geometry=new BoxGeometry()
  geometry.computeBoundingBox()
  geometry.userData={sid:0,mat:'trim'}
  const slots={map:'trim-colour',normalMap:'trim-normal'}
  group.userData.stream={chunks:{},textures:{trim:slots},murals:{}}
  const baseNormal=new Texture()
  const mat=new MeshStandardMaterial({map:new Texture(),normalMap:baseNormal})
  group.add(level)
  level.add(new InstancedMesh(geometry,mat,1))
  const original=globalThis.createImageBitmap
  let release,paints=0
  const paused=new Promise(resolve=>{release=resolve})
  globalThis.createImageBitmap=async blob=>{
    const url=await blob.text()
    if(url===slots.normalMap)await paused
    return {width:256,height:256,url}
  }
  const flow=createStream(group,renderer,null,()=>paints++)
  const draw=()=>flow.update(camera(0),cut)
  assert.equal(draw(),'refining')
  await until(()=>paints>0)
  assert.equal(draw(),'refining')
  assert.equal(mat.map.image.url,slots.map)
  assert.equal(mat.normalMap,baseNormal)
  release()
  await until(()=>paints>1)
  assert.equal(draw(),'full')
  assert.equal(mat.normalMap.image.url,slots.normalMap)
  globalThis.createImageBitmap=original
  console.log('Verified bounded detail reveal during a stalled bitmap decode')
}

// Two triangles in distinct primitives of the same chunk. Simulate a costly
// first primitive, then change the view before its sibling can be processed.
{
  const group=new Group(),level=new Group(),initial=[],tasks=[]
  group.add(level)
  group.userData.stream={chunks:{pair:'pair.bin'},textures:{},murals:{}}
  const raw=new ArrayBuffer(8+132*2)
  new Uint32Array(raw,0,2).set([0x31505859,2])
  for(let sid=0;sid<2;sid++){
    const offset=8+132*sid
    new Uint32Array(raw,offset,4).set([sid,3,3,0])
    new Float32Array(raw,offset+16,9).set([0,0,sid,1,0,sid,0,1,sid])
    new Uint16Array(raw,offset+124,3).set([0,1,2])
    const geometry=new BoxGeometry()
    geometry.computeBoundingBox()
    geometry.userData={sid,mat:999,chunk:'pair'}
    initial.push(geometry)
    level.add(new InstancedMesh(geometry,new MeshStandardMaterial(),1))
  }
  const scheduler=globalThis.scheduler
  globalThis.scheduler={postTask:fn=>tasks.push(fn)}
  let reads=0
  const flow=createStream(group,renderer,async()=>{reads++;return raw.slice(0)},()=>{})
  const draw=(opt=cut)=>flow.update(camera(0),opt)
  assert.equal(draw(),'refining')
  await until(()=>tasks.length)
  let now=performance.now()
  const saved=globalThis.performance
  globalThis.performance={now:()=>now+=10}
  try{tasks.shift()()}finally{globalThis.performance=saved}
  assert.equal(tasks.length,1)
  assert.equal(draw(),'refining')
  level.children.forEach((mesh,i)=>assert.equal(mesh.geometry,initial[i]))
  assert.equal(draw(far),'overview')
  tasks.shift()()
  assert.equal(tasks.length,0)
  if(scheduler)globalThis.scheduler=scheduler
  else delete globalThis.scheduler
  assert.equal(draw(),'refining')
  await until(()=>draw()==='full')
  assert.equal(reads,2)
  const detail=level.children.map((mesh,i)=>{
    assert.equal(mesh.geometry.index.count,3)
    assert.equal(mesh.geometry.attributes.position.getZ(0),i)
    return mesh.geometry
  })
  assert.equal(draw(far),'overview')
  assert.equal(draw(),'full')
  level.children.forEach((mesh,i)=>assert.equal(mesh.geometry,detail[i]))
  assert.equal(reads,2)

  // Layer changes bypass the orbit throttle. Stopping the turn must also
  // restore the stationary selection and its full occlusion test.
  const spin={...cut,rotating:true}
  draw(far)
  level.visible=false
  assert.equal(draw(spin),'full')
  level.children.forEach((mesh,i)=>assert.equal(mesh.geometry,initial[i]))
  level.visible=true
  assert.equal(draw(spin),'full')
  level.children.forEach((mesh,i)=>assert.equal(mesh.geometry,detail[i]))
  assert.equal(draw(near),'refining')
  worker.finish([0,1])
  await until(()=>draw(near)==='full')

  // An identical preloaded destination needs only one probe. Changing just
  // the far plane can exclude both primitives and must invalidate the cache.
  const count=probes.length,arrival=camera(0)
  arrival.near=.03
  arrival.updateProjectionMatrix()
  flow.preload(arrival,near)
  draw({...near,flight:true})
  worker.finish([0,1])
  await wait(0)
  assert.equal(flow.update(arrival,near),'full')
  assert.equal(probes.length,count+1)
  arrival.far=2
  arrival.updateProjectionMatrix()
  assert.equal(flow.update(arrival,near),'refining')
  assert.equal(probes.length,count+2)
  worker.finish([])
  await until(()=>flow.update(arrival,near)==='full')
  level.children.forEach((mesh,i)=>assert.equal(mesh.geometry,initial[i]))
  assert.equal(draw(near),'full')
  level.children.forEach((mesh,i)=>assert.equal(mesh.geometry,detail[i]))
  assert.equal(reads,2)
  console.log('Verified cooperative part fitting, cancelled work, atomic swaps and cached geometry')
  console.log('Verified layer toggles during rotation, stop, destination reuse and clip invalidation')
}

// A single missing map was enough to leave the wind timer suspended forever.
// Exercise two identical views so reconnect and re-entry can recover separately.
const network=new EventTarget(),savedListener=globalThis.addEventListener
globalThis.addEventListener=network.addEventListener.bind(network)
const fetchOK=globalThis.fetch
let failures=0
globalThis.fetch=async()=>{failures++;return {ok:false,status:503}}
function missingDetail(){
  const group=new Group(),level=new Group(),geometry=new BoxGeometry()
  geometry.computeBoundingBox()
  geometry.userData={sid:0,mat:'wood'}
  const initial=new Texture(),mesh=new InstancedMesh(geometry,new MeshStandardMaterial({map:initial}),1)
  group.userData.stream={chunks:{},textures:{wood:{map:'late'}},murals:{}}
  group.add(level)
  level.add(mesh)
  let paints=0
  const scene=createStream(group,renderer,null,()=>paints++)
  const draw=(options=cut)=>scene.update(camera(0),options)
  assert.equal(draw(),'refining')
  return {draw,painted:()=>paints>0,initial,mesh}
}
const reconnect=missingDetail(),revisit=missingDetail()
await until(()=>reconnect.painted()&&revisit.painted(),450)
assert.equal(failures,6)
for(const view of [reconnect,revisit]){
  for(let i=0;i<8;i++)assert.equal(view.draw(),'fallback')
  assert.equal(view.mesh.material.map,view.initial)
}
assert.equal(failures,6)
globalThis.fetch=fetchOK
assert.equal(revisit.draw(far),'overview')
assert.equal(revisit.draw(),'refining')
await until(()=>uploads.includes('late'))
assert.equal(revisit.draw(),'full')
assert.equal(reconnect.draw(),'fallback')
network.dispatchEvent(new Event('online'))
await until(()=>uploads.filter(url=>url==='late').length===2)
assert.equal(reconnect.draw(),'full')
assert.equal(reconnect.mesh.material.map.image.url,'late')
assert.equal(revisit.mesh.material.map.image.url,'late')
if(savedListener)globalThis.addEventListener=savedListener
else delete globalThis.addEventListener
console.log('Verified terminal fallback, no idle retries, reconnect and return visits')

// The far pass must not replace the stream's source buffers. The actual
// iron links remain available to the detail view and the cutaway.
{
  const base=new BoxGeometry(),metal=new MeshStandardMaterial()
  base.userData.chunk='L6-chains'
  const mesh=new InstancedMesh(base,metal,8)
  mesh.castShadow=true
  const sky=new HemisphereLight(0xd6e8ff,0xffecdb,1.81)
  const sun=new DirectionalLight(0xffefda,3.4),fill=new DirectionalLight(0xfff4e3,.48)
  const frame=distantChains(mesh,sky,sun,fill),cam=new PerspectiveCamera(30,1,.01,600)
  cam.position.set(0,53,150)
  cam.updateMatrixWorld()
  assert.equal(frame(cam,800,true),undefined)
  const restore=frame(cam,800,false)
  const proxy=mesh.geometry
  assert.notEqual(proxy,base)
  // One short radial hanger, then 96 link intervals to the original staple.
  assert.equal(proxy.index.count,97*6)
  const points=proxy.attributes.position
  const radius=i=>Math.hypot(points.getX(i),points.getZ(i))
  assert.equal(points.count,196)
  assert(Math.abs(radius(0)-.104)<.0001)
  assert(Math.abs(radius(2)-.136)<.0001)
  assert(Math.abs(points.getY(0)-62.43)<.0001)
  assert.equal(points.getY(0),points.getY(2))
  for(let i=4;i<points.count;i+=2){
    assert(radius(i)>radius(i-2))
    assert(points.getY(i)<points.getY(i-2))
  }
  assert(Math.abs(radius(194)-11.19182)<.0001)
  assert(Math.abs(points.getY(194)-48.86431)<.0001)
  assert.equal(mesh.castShadow,false)
  const day=mesh.material.color.clone()
  restore()
  sky.color.setHex(0xa1c1ed);sky.groundColor.setHex(0x8994b0)
  sky.intensity=.43;sun.intensity=fill.intensity=0
  const dark=frame(cam,800,false)
  const night=mesh.material.color.clone()
  assert(night.b>night.r&&night.g<day.g*.2)
  dark()
  sun.color.setHex(0xc4dbff);sun.intensity=1
  const moon=frame(cam,800,false)
  assert(mesh.material.color.b>night.b&&mesh.material.color.b<day.b)
  moon()
  assert.equal(mesh.material,metal)
  assert.equal(mesh.castShadow,true)
  assert.equal(mesh.geometry,base)
  const detail=new BoxGeometry()
  mesh.geometry=detail
  const finish=frame(cam,800,false)
  assert.equal(mesh.geometry,proxy)
  finish()
  assert.equal(mesh.geometry,detail)
  // Keep the camera on one bearing and arrive at the same distance
  // from both directions. The staple is nearer than the visible links
  // when looking at the collar. It must not trigger detail off screen.
  const sample=(x,y,z,pixels,useLinks)=>{
    cam.position.set(x,y,z)
    cam.updateMatrixWorld()
    const end=frame(cam,pixels,false)
    assert(mesh.geometry===(useLinks?detail:proxy),'chain representation at '+[x,y,z,pixels])
    if(end)end()
    assert.equal(mesh.geometry,detail)
    assert.equal(mesh.material,metal)
    assert.equal(mesh.castShadow,true)
  }
  for(const z of [36,24,8,24,36])sample(0,62.43,z,800,z===8)
  sample(4.28,48.864,24,800,true)
  sample(4.28,48.864,24,390,false)
  sample(4.28,48.864,24,800,true)
  sample(4.28,48.864,24,390,false)
  console.log('Verified chain anchors, screen coverage, clip and detail restoration')
}

// The two fitted brick-seat meshes are already at their final resolution.
// Neither a close view nor a cut should request the retired lotus chunk.
{
  const tower=new Group(),level=new Group()
  tower.add(level)
  tower.userData.stream={chunks:{'L6-foot':'obsolete-lotus'},textures:{},murals:{}}
  for(const [sid,seat] of ['corbel','cover'].entries()){
    const g=new BoxGeometry(),mat=new MeshStandardMaterial()
    g.userData={chunk:'L6-foot',sid,mat:sid+52}
    g.computeBoundingBox()
    mat.userData.seat=seat
    level.add(new InstancedMesh(g,mat,1))
  }
  const flow=createStream(tower,renderer,null,()=>{})
  assert.equal(flow.update(camera(0),cut),'full')
  assert.equal(flow.update(camera(0),near),'refining')
  worker.finish([0,1])
  await until(()=>flow.update(camera(0),near)==='full')
  assert(!requests.includes('obsolete-lotus'))
  console.log('Verified fitted brick seat without a second geometry request')
}

// A moving camera may overlap exactly one recent overview frame. Neither
// an upload nor an old camera pose may use the same exception.
{
  const open=new Set(),done=new Set()
  const queue={
    TIMEOUT_EXPIRED:1,
    fenceSync(){const f={};open.add(f);return f},
    clientWaitSync(f,flags,timeout){assert.equal(timeout,0);return done.has(f)?0:1},
    deleteSync(f){assert(open.delete(f))}
  }
  const scene=new Group()
  scene.userData.stream={chunks:{},textures:{},murals:{}}
  const flow=createStream(scene,{getContext:()=>queue},()=>{},()=>{})
  flow.drawn()
  assert(!flow.available(true))
  done.add([...open][0])
  assert(flow.available(true))
  flow.drawn(true)
  assert(!flow.available())
  assert(flow.available(true))
  flow.drawn(true)
  assert.equal(open.size,2)
  assert(!flow.available(true))
  done.add([...open][0])
  assert(!flow.available())
  assert.equal(open.size,1)
  await wait(40)
  assert(!flow.available(true))
  done.add([...open][0])
  assert(flow.available())
  assert.equal(open.size,0)
  console.log('Verified bounded camera queue, idle uploads and stalled-frame fallback')
}

// The same jamb stock repeats around the tower. A different facade, the
// plain model and the overview must not request the two small inscriptions.
{
  const tower=new Group(),level=new Group()
  tower.add(level)
  tower.userData.stream={chunks:{},textures:{66:{map:'jamb-wood'}},murals:{}}
  const g=new BoxGeometry(.135,2.282,.068).translate(0,37.057,0)
  g.computeBoundingBox()
  g.userData={sid:1,mat:66}
  const frame=new InstancedMesh(g,new MeshStandardMaterial({name:'postlit_red66',map:new Texture()}),2)
  frame.setMatrixAt(0,new Matrix4().makeTranslation(0,0,-1))
  frame.setMatrixAt(1,new Matrix4().makeRotationY(Math.PI/2).setPosition(12,0,-1))
  level.add(frame)
  const flow=createStream(tower,renderer,null,()=>{})
  const placeholder=southJambs.value
  const other=camera(12),south=camera(0)
  south.position.y=other.position.y=37
  assert.equal(flow.update(south,far),'overview')
  assert.equal(flow.update(south,{...cut,clay:true}),'full')
  await until(()=>flow.update(other,cut)==='full')
  assert(!requests.includes(jambURL))
  await until(()=>flow.update(south,cut)==='full')
  assert.equal(southJambs.value.image.url,jambURL)
  assert.equal(flow.update(south,far),'overview')
  assert.equal(southJambs.value,placeholder)
  assert.equal(requests.filter(url=>url===jambURL).length,1)
  console.log('Verified south inscriptions, shared jamb stock and atlas eviction')
}
