// Exercise the scheduler with deliberately out-of-order network, bitmap and
// visibility completions. No real GPU, external network or browser required.
import assert from 'node:assert/strict'
import {setTimeout as wait} from 'node:timers/promises'
import {BoxGeometry,Group,InstancedMesh,Matrix4,MeshStandardMaterial,PerspectiveCamera,Texture} from 'three'
import {createStream} from '../src/stream.js'
import {eastPaint,eastURL} from '../src/infill.js'
import {chamberLight,courtExposure,seatContact} from '../src/chamber.js'

let worker,blocked=false,draws=0
const requests=[],uploads=[],closed=[],probes=[]
globalThis.matchMedia=()=>({matches:true})
globalThis.Worker=class {
  constructor(){worker=this}
  postMessage({ticket,list}){if(ticket)probes.push({ticket,list:structuredClone(list)})}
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
const stream=createStream(root,renderer,null,()=>draws++)
function camera(x){
  const cam=new PerspectiveCamera(40,1,.1,200)
  cam.position.set(x,0,4)
  return cam
}
const near={distance:4,pixels:720,level:0,span:3,offset:0}
const cut={...near,section:true}
const far={overview:true}
async function until(check){
  for(let t=0;t<200;t++){
    if(check())return
    await wait(10)
  }
  assert.fail('Timed out waiting for '+check)
}

// A destination probe must not crop the visible scene. Only the last queued
// camera should reach the worker. Interrupt before its result arrives.
stream.preload(camera(0),near)
stream.preload(camera(10),near)
stream.preload(camera(20),near)
assert.equal(meshes[0].count,2)
assert.equal(probes.length,1)
stream.update(camera(0),{...near,flight:true})
assert.equal(meshes[0].count,1)
worker.finish([0])
assert.equal(probes.length,2)
assert.equal(probes[1].list[0][0],2)
stream.motion()
worker.finish([2])
await until(()=>stream.quiet()&&draws>0)
assert.equal(stream.update(camera(0),far),'overview')
assert.deepEqual(meshes.map(m=>m.count),[2,2,2])
assert.deepEqual(requests,[])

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
assert.equal(wall.material.map,overviewMap)
stream.update(camera(10),cut)
await until(()=>uploads.length===3)
assert.equal(stream.update(camera(10),cut),'full')
assert.deepEqual(requests,['slow','second','third'])
assert.deepEqual(uploads,['second','third','second'])
assert.equal(meshes[1].material.map.image.url,'second')
assert.equal(wall.geometry,closeWall)
assert.equal(stream.update(camera(10),far),'overview')
assert.equal(wall.geometry,base)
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
