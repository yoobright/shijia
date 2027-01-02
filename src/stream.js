import {fitPorchLaps} from './porch-laps.js'
import {fitCasing} from './casing.js'
import {fitCompleteEave,fitHipCrossing} from './eave-joints.js'
import {hasPlanes,horizontal,sortHorizontals} from './horizontal.js'
import {fitBell} from './bell-profile.js'
import {fitRidgeCreature} from './ridge-creature.js'
import {fitSleeve} from './hip-sleeve.js'
import {fitTopBearing} from './top-bearing.js'
import {fitMidBearing} from './mid-bearing.js'
import {packReturnFaces,hasReturnFaces} from './return-seats.js'
import {fitEaveJoints} from './corner-dou.js'
import {fitPairedSeats} from './paired-seats.js'
import {continueDouCut} from './dou-grain.js'
import {fitLowerBearing} from './lower-bearing.js'
import {fitBearerContact} from './bearer-contact.js'
import {fitFanSeat} from './fan-seat.js'
import {fitRailBearings} from './rail-bearings.js'
import {fitBalconySeats,fitDeckBeams,fitSharedSeats} from './balcony-seats.js'
import {fitPostReturns} from './post-returns.js'
import {fitPanBed} from './pan-bed.js'
import {fitVestibule} from './vestibule.js'
import {fitEntryDoors} from './entry-doors.js'
import {fitUpperCorners} from './upper-corners.js'
import {fitRoof} from './roof-fit.js'
import {fitDrips} from './drip.js'
import {fitEaveBoards} from './eave-boards.js'
import {fitGallery} from './gallery.js'
import {seatSlope} from './spire.js'
import {fitInfill} from './infill-geometry.js'
import {fitPorch} from './porch.js'
import {eastPaint,eastURL,porchWash,washURL} from './infill.js'
import {southJambs,jambURL} from './facade.js'
import {turnedMember,woodLookup} from './wood-turns.js'
import {visibility} from './visible.js'
import {deckCull} from './deck-cull.js'
// Keep the original instance transforms, materials and object hierarchy alive.
// Files are decoded off the render path and bound only at a frame boundary.
import {BufferAttribute,BufferGeometry,Frustum,FrontSide,Matrix4,Source,Vector3} from 'three'

// Shared with the offline tests. The detail buffer has no stream ID or
// normalised attributes until it has been fitted against the resident row.
export function fitStreamPart(geom,base,sid){
  if(fitCompleteEave(geom,sid))return
  const mat=base.userData.mat
  fitBell(geom,mat,base)
  seatSlope(geom,mat)
  fitRoof(geom,mat)
  fitPorchLaps(geom,mat,base)
  fitSleeve(geom,mat)
  fitRidgeCreature(geom,mat)
  fitPanBed(geom,mat)
  fitPorch(geom,mat)
  fitInfill(geom,mat)
  fitVestibule(geom,mat)
  fitEntryDoors(geom,mat)
  fitUpperCorners(geom,mat)
  fitFanSeat(geom,mat)
  fitPostReturns(geom,mat)
  fitSharedSeats(geom,mat)
  fitBalconySeats(geom,mat)
  fitDeckBeams(geom,mat)
  fitBearerContact(geom,mat)
  fitLowerBearing(geom,mat)
  fitMidBearing(geom,mat)
  fitTopBearing(geom,mat)
  fitPairedSeats(geom,mat)
  fitEaveJoints(geom,mat,sid)
  continueDouCut(geom,mat)
  fitRailBearings(geom,mat)
  fitGallery(geom,mat,sid)
  fitHipCrossing(geom,mat,sid)
  fitEaveBoards(geom,mat)
  fitDrips(geom,mat)
  fitCasing(geom,mat)
  if(!geom.boundingBox)geom.computeBoundingBox()
  if(!geom.boundingSphere)geom.computeBoundingSphere()
}

// Keep the parsed rows private until the *entire* chunk has passed validation.
// Between rows a newer camera can supersede it without changing the scene.
function* decodePart(buffer,part){
  const [magic,count]=new Uint32Array(buffer,0,2)
  if(magic!==0x31505859||count!==part.rows.size)throw Error('Invalid component file')
  const geometries=new Map()
  let pos=8
  function read(Type,length){
    const data=new Type(buffer,pos,length)
    pos+=data.byteLength
    return data
  }
  for(let i=0;i<count;i++){
    const [sid,n,indices,flags]=read(Uint32Array,4)
    if(!part.rows.has(sid)||geometries.has(sid)||!n||indices%3||flags>3)throw Error('Invalid component range')
    const geom=new BufferGeometry()
    function add(name,width,Type=Float32Array){
      geom.setAttribute(name,new BufferAttribute(read(Type,width*n),width,Type===Uint8Array))
    }
    add('position',3);add('normal',3);add('uv',2);add('color',4,Uint8Array)
    if(flags&1)add('tangent',4)
    geom.setIndex(new BufferAttribute(read(flags&2?Uint32Array:Uint16Array,indices),1))
    pos=(pos+3)&~3
    // Both the axial roof frame and entirely refitted eave rows are
    // at full resolution from the start. Keep the resident geometry.
    const base=part.rows.get(sid).base
    if(base.userData.roofFrame||base.userData.fullEave){
      geometries.set(sid,base)
      continue
    }
    fitStreamPart(geom,base,sid)
    if(turnedMember(part.rows.get(sid).material))woodLookup(geom)
    packReturnFaces(geom)
    if(part.rows.get(sid).band)sortHorizontals(geom,true)
    geometries.set(sid,geom)
    if(i+1<count)yield
  }
  if(pos!==buffer.byteLength)throw Error('Invalid component size')
  return geometries
}

async function decodeImage(blob){
  if(typeof createImageBitmap==='function'){
    try{return await createImageBitmap(blob,{colorSpaceConversion:'none'})}
    catch{/* A browser may support ImageBitmap but not this image format. */}
  }
  const image=new Image(),src=URL.createObjectURL(blob)
  try{image.src=src;await image.decode();return image}
  finally{URL.revokeObjectURL(src)}
}

const eye=new Vector3(),a=new Vector3(),b=new Vector3(),c=new Vector3(),inverse=new Matrix4()
// Only the painted face of each wall or tablet needs the photographic atlas.
// A local triangle test prevents fetching the large mural from behind.
function faceVisible(row,view,camera){
  const {index,attributes:{position}}=row.base
  if(!index||row.mesh.material.side!==FrontSide)return true
  inverse.copy(view.camera).invert()
  if(camera.isPerspectiveCamera)eye.setFromMatrixPosition(inverse)
  else eye.setFromMatrixColumn(inverse,2)
  outer:for(let i=0;i<index.count;i+=3){
    a.fromBufferAttribute(position,index.getX(i))
    b.fromBufferAttribute(position,index.getX(i+1))
    c.fromBufferAttribute(position,index.getX(i+2))
    for(const plane of view.frustum.planes){
      if(plane.distanceToPoint(a)<0&&plane.distanceToPoint(b)<0&&plane.distanceToPoint(c)<0)continue outer
    }
    const normal=b.sub(a).cross(c.sub(a))
    if(row.surface==='mural'&&normal.z<=0)continue
    if(normal.dot(eye)>=(camera.isPerspectiveCamera?normal.dot(a):0))return true
  }
  return false
}

// Order the shared buffer as camera-visible, additional shadow casters,
// then unused rotations. Both passes can draw a prefix without re-uploading.
function rotations(row,mask,casters=row.casters){
  const {mesh,instances,original}=row
  if(mask===row.mask&&casters===row.casters)return
  row.mask=mask
  row.casters=casters
  if(!original)return
  const target=mesh.instanceMatrix
  let n=0,dirty=false
  function append(bits){
    for(let i=0;i<instances.length;i++){
      if(!(bits&(1<<i)))continue
      // Changing just the visible prefix length doesn't require a GPU upload.
      if(row.order[n]!==i){
        row.order[n]=i
        target.array.set(original.subarray(i*16,i*16+16),16*n)
        dirty=true
      }
      n++
    }
    return n
  }
  mesh.count=row.count=append(mask)
  row.shadowCount=append(casters&~mask)
  append(~(mask|casters))
  if(dirty)target.needsUpdate=true
}

// Lowest possible world Z of the padded local bounds. The camera and
// the light must agree on which side of a movable cut remains solid.
function beyondCut(instance,bounds,offset){
  const z=instance.transform.elements,{min,max}=bounds
  return z[14]+z[2]*(z[2]<0?max.x:min.x)+z[6]*(z[6]<0?max.y:min.y)+
    z[10]*(z[10]<0?max.z:min.z)>offset
}

export function createStream(root,renderer,unpack,redraw){
  const {chunks,textures,murals}=root.userData.stream
  const walls=[]
  const rows=[],views=[],parts=new Map(),images=new Map(),links=new Map()
  root.updateMatrixWorld(true)
  function item(url,kind){
    return {url,kind,attempts:0,unblock:0}
  }
  function maps(material,slots){
    if(links.has(material))return links.get(material)
    const collection=new Set()
    for(const [slot,url] of Object.entries(slots||{})){
      const old=material[slot]
      if(!old)continue
      if(!images.has(url))images.set(url,Object.assign(item(url,'image'),{bindings:[]}))
      const file=images.get(url)
      file.bindings.push({material,slot,old})
      collection.add(file)
    }
    const list=[...collection]
    links.set(material,list)
    return list
  }
  root.children.forEach((level,index)=>{
    // Each face of the octagon shares one matrix across many materials.
    const byTransform=new Map()
    level.traverse(mesh=>{
      if(!mesh.isMesh)return
      const base=mesh.geometry,{sid,chunk,mat}=base.userData
      const bounds=base.boundingBox.clone().expandByScalar(.055)
      const instances=[],original=mesh.instanceMatrix?.array.slice()
      const count=mesh.isInstancedMesh?mesh.count:1
      for(let i=0;i<count;i++){
        const transform=mesh.matrixWorld.clone()
        if(original)transform.multiply(new Matrix4().fromArray(original,i*16))
        const key=transform.elements.join(',')
        if(!byTransform.has(key)){
          const frame={level,transform,clip:new Matrix4(),camera:new Matrix4(),frustum:new Frustum(),offset:transform.elements[13]}
          views.push(frame);byTransform.set(key,frame)
        }
        instances.push(byTransform.get(key))
      }
      const row={mesh,material:mesh.material,base,bounds,instances,original,count,sid,level,index,mask:(1<<count)-1,
        files:maps(mesh.material,murals[sid]?.slots||textures[mat]),surface:mesh.material.userData.surface}
      if(mesh.material.name==='postlit_red66'&&bounds.min.y>35.7&&bounds.max.y<38.3)
        row.jambs=maps(southJambs,{value:jambURL})[0]
      if(murals[sid]){
        // Three caches geometry uploads per frame, including shadow passes.
        // Replacing a UV attribute in place can leave the next colour pass
        // bound to an uninitialized buffer. Keep both layouts immutable.
        const detail=base.clone(),local=detail.attributes.uv
        const top=Math.floor(murals[sid].row*212/16)*16
        for(let k=0;k<local.count;k++){
          const v=local.getY(k)
          local.setY(k,(4096*v-(v>=.9375?3584:top))/512)
        }
        // The texture and its UVs must change on the very same frame.
        const wall={row,detail}
        walls.push(wall)
        for(const file of row.files)(file.walls??=[]).push(wall)
        if(murals[sid].row===1)row.east=maps(eastPaint,{value:eastURL})[0]
        if(murals[sid].row<=2)row.porchWash=maps(porchWash,{value:washURL})[0]
      }
      rows.push(row)
      if(original){
        row.order=Uint8Array.from(instances,(_,i)=>i)
        mesh.computeBoundingSphere()
        mesh.boundingSphere.radius+=.08
        row.casters=-1
        row.shadowCount=count
        mesh.onBeforeShadow=()=>{mesh.count=row.shadowCount}
        mesh.onAfterShadow=()=>{mesh.count=row.count}
      }
      // Both original lotus primitives are replaced at full resolution
      // during preparation. Do not fetch obsolete castings on zoom.
      if(chunk&&!(chunk==='L6-foot'&&mesh.material.userData.seat)){
        if(!parts.has(chunk)){
          const part=item(chunks[chunk],'geometry')
          part.rows=new Map()
          parts.set(chunk,part)
        }
        row.part=parts.get(chunk)
        row.paired=/^L[1-5]-(?:porch-)?(?:corners|brackets|frame)$/.test(chunk)
        row.part.rows.set(sid,row)
      }
    })
  })
  // A close-up uses a small shadow camera. A single bounding sphere around
  // eight facades would otherwise submit the entire ring for one bracket.
  function shadowCasters(light,offset=Infinity){
    if(light){
      light.updateMatrixWorld()
      light.target.updateMatrixWorld()
      light.shadow.updateMatrices(light)
      const lens=light.shadow.camera
      for(const v of views){
        v.transform.elements[13]=v.offset+v.level.position.y
        v.sun??=new Frustum()
        v.clip.multiplyMatrices(lens.projectionMatrix,lens.matrixWorldInverse).multiply(v.transform)
        v.sun.setFromProjectionMatrix(v.clip)
      }
    }
    for(const row of rows){
      if(!row.original)continue
      let casters=-1
      if(light||offset!==Infinity){
        casters=0
        const bounds=row.mesh.geometry===row.base?row.bounds:row.mesh.geometry.boundingBox
        for(let i=0;i<row.instances.length;i++){
          const v=row.instances[i]
          if(offset!==Infinity&&beyondCut(v,row.bounds,offset))continue
          if(!light||v.sun.intersectsBox(bounds))casters|=1<<i
        }
      }
      rotations(row,row.mask,casters)
    }
  }
  const probe=visibility(rows)
  // A rotation can be hidden by both the slab and the camera crop. Combine
  // the two before reordering the instance buffer, so a stationary mask
  // never produces a round-trip matrix upload.
  const decks=deckCull(rows,views,(row,mask)=>{row.deckMask=mask})
  const ring=rows.filter(r=>r.original)
  const bands=ring.filter(hasPlanes)
  for(const row of bands)horizontal(row)
  const fitted=rows.filter(row=>!row.band&&hasReturnFaces(row.base))
  let cropped=false
  function overviewMask(camera){
    decks(camera)
    if(!camera){
      if(cropped)for(const row of ring)rotations(row,(1<<row.instances.length)-1)
      cropped=false
      return
    }
    cropped=true
    project(camera)
    for(const row of ring){
      const {instances,bounds,surface}=row
      let mask=row.deckMask??(1<<instances.length)-1
      // Tile pans, flying tongues and the screen-space chain have animated extents.
      // Only resident, fixed members have reliable local overview bounds.
      if(surface!=='pan'&&!surface?.startsWith('wind')&&row.base.userData.chunk!=='L6-chains'&&row.mesh.geometry===row.base){
        for(let i=0;i<instances.length;i++){
          if((mask&(1<<i))&&!instances[i].frustum.intersectsBox(bounds))mask&=~(1<<i)
        }
      }
      rotations(row,mask)
    }
  }
  // Three normally visits zero-count instanced meshes all the way to
  // drawElementsInstanced. Elide them only for this synchronous render.
  const hidden=[]
  function hideEmpty(intact){
    for(const row of bands)row.band(intact)
    for(const row of fitted){
      const g=row.mesh.geometry
      g.setDrawRange(0,intact?(g.userData.exposedCount??Infinity):Infinity)
    }
    const shadows=renderer.shadowMap.needsUpdate
    for(const row of ring){
      const m=row.mesh
      if(!row.count&&(!shadows||!row.shadowCount)&&m.visible&&!m.children.length){
        m.visible=false
        hidden.push(m)
      }
    }
  }
  function restoreEmpty(){
    for(const row of bands)row.band(false)
    for(const {mesh} of fitted)mesh.geometry.setDrawRange(0,Infinity)
    for(const m of hidden)m.visible=true
    hidden.length=0
  }

  const poseCache=new Map()
  let pose='',occlusion,probing=false,epoch=0,lastPaint=0,lastTurn=0,turnScene='',recull=false
  let wanted=new Map(),near=false,busy=0,inDecode=0,lastMotion=-Infinity,timeout=0,reveal=0
  const readyToUpload=[]
  const assembling=new Map()
  let upFrame=0,previewing=false,lastUpload=-Infinity,queued=false,settled=''
  const coarse=matchMedia('(pointer:coarse)').matches
  // Geometry buffers are small and always retained. Cap decoded image memory
  // after visits to several faces. Never evict a map needed by this view.
  const imageBudget=(coarse?21:42)*1024*1024
  function trim(){
    let size=0
    const inactive=[]
    for(const file of images.values())if(file.value){
      size+=file.pixels
      if(wanted.has(file))file.stamp=epoch
      else inactive.push(file)
    }
    if(size<=imageBudget)return
    for(const file of inactive.sort((a,b)=>a.stamp-b.stamp)){
      if(size<=imageBudget)break
      if(file.live){
        for(const {material,slot,old} of file.bindings)material[slot]=old
        file.live=false
      }
      if(file.walls)for(const {row} of file.walls){
        row.mesh.geometry=row.base
        for(const sibling of row.files){
          for(const {material,slot,old} of sibling.bindings)material[slot]=old
          sibling.live=false
        }
      }
      file.value.dispose()
      file.value.image.close?.()
      file.value=null
      size-=file.pixels
    }
  }
  // Keep recently fetched compressed bytes across GPU evictions. Decoded
  // bitmaps have a separate, much smaller queue and are never cached here.
  const recent=new Map(),byteLimit=(coarse?12:28)*1024*1024
  const maxFetch=coarse?4:6,maxImages=coarse?2:3,pixelLimit=(coarse?5:10)*1024*1024
  const uploadLimit=(coarse ? .75 : 1.25)*1024*1024
  let bytes=0,pixels=0
  function remember(file,blob){
    if(recent.delete(file))bytes-=blob.size
    recent.set(file,blob)
    bytes+=blob.size
    while(bytes>byteLimit){
      const oldest=recent.keys().next().value
      bytes-=recent.get(oldest).size
      recent.delete(oldest)
    }
  }
  function discard(file){
    pixels-=file.image.width*file.image.height
    file.image.close?.()
    file.image=null
  }
  // An unavailable detail keeps its embedded representation. Do not poll a
  // broken URL on every chime frame. Re-arm it on reconnect or a later visit.
  const exhausted=file=>file.unblock===Infinity
  globalThis.addEventListener?.('online',()=>{
    let retrying=false
    for(const file of wanted.keys())if(exhausted(file)){
      file.attempts=file.unblock=0
      retrying=true
    }
    if(retrying){settled='';pump();redraw()}
  })
  function replacePlan(next){
    clearTimeout(reveal);reveal=0
    settled=''
    for(let i=readyToUpload.length-1;i>=0;i--){
      if(!next.has(readyToUpload[i]))discard(readyToUpload.splice(i,1)[0])
    }
    for(const file of wanted.keys()){
      if(next.has(file))continue
      if(exhausted(file))file.attempts=file.unblock=0
      // A completed download may still be waiting for a bitmap slot.
      // Reuse those bytes on a return trip without retaining its pixels.
      if(file.payload)remember(file,file.payload)
      file.payload=null
      assembling.delete(file)
      file.controller?.abort()
    }
    wanted=next
    readyToUpload.sort((a,b)=>wanted.get(a)-wanted.get(b))
  }
  // A wheel burst keeps the current frame and in-flight responses, but a
  // late occlusion result must not start work for the previous viewpoint.
  function motion(){
    if(probing){epoch++;pose='';probing=false}
    previewing=false
    lastMotion=performance.now()
    clearTimeout(timeout)
    timeout=setTimeout(()=>redraw(),115)
  }
  function quiet(){return performance.now()-lastMotion>95}
  const gl=renderer.getContext()
  // Only a recent overview gesture can overlap its immediate successor.
  // Keep both fences so uploads, scene changes and the first frame still
  // wait for a completely idle queue. On a stalled GPU skip stale poses.
  let fence=null,prior=null,motionUntil=0
  function drawn(gesture=false){
    prior=fence
    fence=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0)
    motionUntil=gesture?performance.now()+34:0
  }
  function available(gesture=false){
    if(prior){
      if(gl.clientWaitSync(prior,0,0)===gl.TIMEOUT_EXPIRED)return false
      gl.deleteSync(prior);prior=null
    }
    if(!fence)return true
    if(gl.clientWaitSync(fence,0,0)===gl.TIMEOUT_EXPIRED)
      return gesture&&performance.now()<motionUntil
    gl.deleteSync(fence);fence=null
    return true
  }
  function schedule(){
    if(previewing||probing||!quiet())return
    // Coalesce small arrivals. A slow texture must not delay a completed
    // geometry pass indefinitely, nor trigger a shadow pass per component.
    const done=[...wanted.keys()].every(f=>f.value||f.unblock>performance.now())
    if(reveal&&!done)return
    clearTimeout(reveal)
    function show(){
      reveal=0
      if(previewing||probing||!quiet())return
      // Coalesce normal bursts. One delayed bitmap must never hold back
      // already-fitted geometry for the entire duration of its decode.
      // A waiting upload will schedule its own reveal. Never interleave a
      // costly shadow pass between each pair of textures on a slow GPU.
      if(readyToUpload.length)return
      if(!done&&[...wanted.keys()].some(f=>f.decoding)){
        const now=performance.now()
        const wait=Math.max(650-(now-lastPaint),150-(now-lastUpload))
        if(wait>0){reveal=setTimeout(show,wait);return}
      }
      if(!available()){reveal=setTimeout(show,20);return}
      const files=[...wanted.keys()]
      // Even when the last request failed, publish the terminal state so
      // the renderer can resume idle animation without a camera gesture.
      if(files.some(f=>f.value&&!f.live&&(!f.walls||f.walls.every(w=>w.row.files.every(s=>s.value))))||
         (files.some(exhausted)&&files.every(f=>f.value||exhausted(f))))redraw()
    }
    reveal=setTimeout(show,done?0:Math.max(120,410-(performance.now()-lastPaint)))
  }
  function nextUpload(){
    if(upFrame||!readyToUpload.length||previewing||probing||!quiet())return
    upFrame=setTimeout(()=>{
      upFrame=0
      if(!readyToUpload.length||previewing||probing||!quiet())return
      if(!available()){nextUpload();return}
      // Small maps can share one fence. Large atlases always upload alone;
      // stop after a costly first upload even with room in the pixel budget.
      const start=performance.now()
      let sent=0
      while(readyToUpload.length){
        const file=readyToUpload[0]
        const size=file.image.width*file.image.height
        if(sent&&(sent+size>uploadLimit||performance.now()-start>=2))break
        readyToUpload.shift()
        const texture=file.bindings[0].old.clone()
        texture.source=new Source(file.image)
        texture.needsUpdate=true
        renderer.initTexture(texture)
        file.value=texture
        file.stamp=epoch
        file.pixels=size
        sent+=size
        pixels-=size
        file.image=null
      }
      lastUpload=performance.now()
      drawn()
      gl.flush()
      schedule()
      pump()
    },fence?12:4)
  }
  function retry(file){
    if(++file.attempts>2)file.unblock=Infinity
    else{
      const delay=900*2**(file.attempts-1)
      file.unblock=performance.now()+delay
      setTimeout(()=>{if(wanted.has(file))pump()},delay+20)
    }
    schedule()
  }
  // Several decompressions can finish together. Run a single cooperative
  // fitting queue in current view order instead of blocking the input thread
  // with one synchronous batch per network callback. A pending chunk occupies
  // a fetch slot until complete so the queue cannot grow without bound.
  function assemble(){
    queued=false
    if(probing||(!previewing&&(!near||!quiet())))return
    const end=performance.now()+(previewing?2:5)
    for(const file of wanted.keys()){
      const task=assembling.get(file)
      if(!task)continue
      try{
        let step
        do{step=task.next()}while(!step.done&&performance.now()<end)
        if(!step.done)break
        assembling.delete(file)
        file.value=step.value
        file.attempts=file.unblock=0
        schedule()
      }catch{
        assembling.delete(file)
        retry(file)
      }
      if(performance.now()>=end)break
    }
    pump()
  }
  async function fetchFile(file){
    const controller=file.controller=new AbortController()
    busy++
    try{
      if(file.kind==='image'){
        const res=await fetch(file.url,{signal:controller.signal})
        if(!res.ok)throw Error('Texture response '+res.status)
        const blob=await res.blob()
        if(!controller.signal.aborted&&wanted.has(file))file.payload=blob
      }else{
        const buffer=await unpack(file.url,controller.signal)
        if(!controller.signal.aborted&&wanted.has(file)){
          assembling.set(file,decodePart(buffer,file))
        }
      }
    }catch{
      if(!controller.signal.aborted)retry(file)
    }finally{
      file.controller=null
      busy--
      pump()
    }
  }
  async function decode(file,blob){
    inDecode++
    file.decoding=true
    file.payload=null
    try{
      const image=await decodeImage(blob)
      file.attempts=file.unblock=0
      remember(file,blob)
      if(!wanted.has(file)){image.close?.();return}
      file.image=image
      pixels+=image.width*image.height
      readyToUpload.push(file)
      readyToUpload.sort((a,b)=>wanted.get(a)-wanted.get(b))
    }catch{
      if(recent.delete(file))bytes-=blob.size
      if(wanted.has(file))retry(file)
    }finally{
      inDecode--
      file.decoding=false
      pump()
    }
  }
  function pump(){
    if(probing||(!previewing&&(!near||!quiet())))return
    const now=performance.now()
    for(const file of wanted.keys()){
      if(file.controller||file.value||file.image||file.decoding||file.unblock>now||assembling.has(file))continue
      const blob=file.payload||recent.get(file)
      if(blob){
        if(inDecode+readyToUpload.length<maxImages&&pixels<pixelLimit)decode(file,blob)
      }else if(busy+assembling.size<maxFetch)fetchFile(file)
    }
    if(assembling.size&&!queued){
      queued=true
      if(globalThis.scheduler?.postTask)scheduler.postTask(assemble)
      else setTimeout(assemble,0)
    }
    nextUpload()
  }
  function project(camera){
    camera.updateMatrixWorld()
    for(const v of views){
      if(!v.level.visible)continue
      v.transform.elements[13]=v.offset+v.level.position.y
      v.camera.multiplyMatrices(camera.matrixWorldInverse,v.transform)
      v.clip.multiplyMatrices(camera.projectionMatrix,v.camera)
      v.frustum.setFromProjectionMatrix(v.clip)
    }
  }
  function plan(camera,opt,preload=false,onlyCull=false){
    const {section,clay,distance,pixels,level,span,offset}=opt
    const scale=.5*pixels*camera.projectionMatrix.elements[5]
    const persp=camera.isPerspectiveCamera
    const queue=onlyCull?null:new Map()
    function include(file,rank){
      if(!queue.has(file)||queue.get(file)>rank)queue.set(file,rank)
    }
    project(camera)
    const focus=level!==undefined
    // Avoid streaming the far side of the tower through a nearby wall.
    const farLimit=focus&&!section?distance+Math.max(3.2,span*1.15):Infinity
    for(const row of rows){
      if(!row.level.visible)continue
      const {instances,files,bounds,part,surface}=row
      let mask=0
      const painted=surface==='photo'||surface==='mural'
      for(let j=0;j<instances.length;j++){
        const v=instances[j]
        if(!v.frustum.intersectsBox(bounds))continue
        if(section&&beyondCut(v,bounds,offset))continue
        mask|=1<<j
        if(onlyCull||(!part&&(clay||!files.length)))continue
        const paired=row.paired&&row.index===level
        if(occlusion&&!occlusion.has(row.probeId)&&!paired)continue
        const m=v.camera.elements
        const depth=persp?Math.max(.02,-m[14]-
          m[2]*(m[2]<0?bounds.min.x:bounds.max.x)-
          m[6]*(m[6]<0?bounds.min.y:bounds.max.y)-
          m[10]*(m[10]<0?bounds.min.z:bounds.max.z)):1
        if(depth>farLimit)continue
        const priority=(focus?Math.abs(row.index-level)*15:0)+depth/Math.max(1,distance)
        // A fitted orthographic section spans the whole tower. Only load
        // its detailed joinery when zoomed in or at high pixel density.
        if(part&&(focus||depth*pixels/scale<44||(section&&scale/depth>=24)))include(part,priority+1)
        // The edges of the upward view barely graze the six wall paintings.
        // Keep their embedded mips until the user orbits to look at the wall.
        const finish=row.mesh.material.userData.geometryMaterial||''
        if(opt.ceiling&&finish.startsWith('photo_inside_'))continue
        const threshold=opt.ceiling&&finish.startsWith('photo_coffer_')?0:painted?45:26
        if(clay||!files.length||scale/depth<threshold)continue
        if(painted&&!faceVisible(row,v,camera))continue
        if(row.east&&v.transform.elements[8]>.98)include(row.east,priority+1)
        if(row.porchWash){
          const {8:x,10:z}=v.transform.elements
          if((x>.70&&x<.98)||z<-.98||x<-.70)include(row.porchWash,priority+1)
        }
        if(row.jambs&&v.transform.elements[10]>.98&&scale/depth>78)include(row.jambs,priority+1)
        for(const file of files){
          const color=file.bindings[0].slot==='map'
          include(file,priority+(painted?0:2)+(color?0:3))
        }
      }
      if(onlyCull)row.probeMask=mask
      if(!preload)rotations(row,mask)
    }
    if(onlyCull)return
    replacePlan(new Map([...queue].sort((a,b)=>a[1]-b[1])))
    pump()
  }
  function sceneKey({section,offset,rotating,level,pixels,clay,ceiling}){
    return [section,offset,rotating,level,pixels,clay,ceiling,
      ...root.children.flatMap(n=>[n.visible,n.position.y])].join(',')
  }
  function select(camera,options,preload=false,scene=sceneKey(options)){
    camera.updateMatrixWorld()
    const projection=camera.projectionMatrix.elements
    const key=scene+'/'+[options.distance,camera.near,camera.far,...camera.matrixWorld.elements,
      projection[0],projection[5],projection[8],projection[9],projection[12],projection[13]].map(n=>Math.round(n*1e5)).join(',')
    if(pose===key){
      // The camera may have returned to the same pose via a different
      // instance mask, or have just reached a preloaded destination.
      if(!preload&&recull)plan(camera,options,false,true)
      if(!probing&&!settled)pump()
      return
    }
    epoch++
    pose=key
    settled=''
    lastPaint=performance.now()
    occlusion=poseCache.get(pose)||null
    probing=!occlusion&&!options.section&&!options.rotating
    if(!probing){plan(camera,options,preload);return}
    const ticket=epoch
    plan(camera,options,preload,true)
    const shot=camera.clone()
    probe().catch(()=>null).then(ids=>{
      if(ticket!==epoch)return
      probing=false
      occlusion=ids
      if(ids){
        if(poseCache.size>=32)poseCache.delete(poseCache.keys().next().value)
        poseCache.set(pose,ids)
      }
      plan(shot,options,true)
      if(!previewing){
        if([...wanted.keys()].every(f=>f.value))redraw()
        else schedule()
      }
    })
  }
  function preload(camera,options){
    lastTurn=0
    previewing=recull=true
    select(camera,options,true)
  }
  function update(camera,options){
    const {section,overview,span,nearest,level,flight}=options
    if(flight&&overview&&!section&&(pose||wanted.size)){
      // Returning to the tower needs no more close-up requests. Keep the
      // current meshes installed until landing, including during a reversal.
      epoch++;pose='';probing=previewing=false;occlusion=null
      replacePlan(new Map())
      recull=true
    }
    if(flight||!quiet()){
      // A far orbit already has the complete resident model. No matching
      // detail or layout change is pending, so its last gesture frame also
      // serves as the settled frame. Avoid re-drawing it 115 ms later.
      if(!flight&&!near&&!previewing&&!pose&&!recull&&!wanted.size&&!section&&
        level===undefined&&Math.min(span,nearest)>=48){
        clearTimeout(timeout)
        overviewMask(options.intact?camera:null)
        return 'overview'
      }
      overviewMask(null)
      // Never carry a cropped set of instances into another camera pose.
      if(near||previewing||pose||recull||section||level!==undefined||(!overview&&Math.min(span,nearest)<48)){
        plan(camera,options,false,true)
        recull=true
      }
      if(!flight)previewing=false
      return 'refining'
    }
    clearTimeout(timeout)
    previewing=false
    const limit=near?48:38
    const close=section||level!==undefined||(!overview&&Math.min(span,nearest)<limit)
    if(!close){
      if(near||wanted.size||pose||recull){
        recull=false
        epoch++;pose='';probing=false;occlusion=null
        replacePlan(new Map())
        for(const row of rows)rotations(row,(1<<row.instances.length)-1)
        for(const part of parts.values())if(part.live){
          for(const row of part.rows.values())row.mesh.geometry=row.base
          part.live=false
          renderer.shadowMap.needsUpdate=true
        }
        for(const file of images.values())if(file.live){
          for(const {material,slot,old} of file.bindings)material[slot]=old
          file.live=false
        }
        for(const {row} of walls)row.mesh.geometry=row.base
        near=false
        trim()
        nextUpload()
      }
      overviewMask(options.intact?camera:null)
      return 'overview'
    }
    overviewMask(null)
    near=true
    const now=performance.now(),scene=sceneKey(options)
    // Only throttle the orbit itself. A layer, cut or finish change must
    // invalidate the old plan immediately, even in the middle of a turn.
    if(options.rotating&&pose&&lastTurn&&now-lastTurn<300&&turnScene===scene){
      plan(camera,options,false,true)
      recull=true
    }else{
      lastTurn=options.rotating?now:0
      turnScene=scene
      select(camera,options,false,scene)
      recull=false
    }
    if(probing)return 'refining'
    // Idle wind and light frames leave a completed camera plan untouched.
    if(settled)return settled
    lastPaint=performance.now()
    let ready=true,degraded=false
    for(const file of wanted.keys()){
      if(!file.value){
        if(exhausted(file))degraded=true
        else ready=false
        continue
      }
      if(file.live)continue
      if(file.walls){
        if(file.walls.some(w=>w.row.files.some(f=>!f.value)))continue
        for(const w of file.walls)w.row.mesh.geometry=w.detail
      }
      if(file.kind==='geometry'){
        for(const [id,row] of file.rows)row.mesh.geometry=file.value.get(id)
        renderer.shadowMap.needsUpdate=true
      }else{
        for(const {material,slot} of file.bindings)material[slot]=file.value
      }
      file.live=true
    }
    // Stop submitting hidden floors' detailed meshes in subsequent shadow
    // passes. Their decoded buffers remain reusable on a return visit.
    if(ready&&!options.rotating){
      for(const part of parts.values())if(part.live&&!wanted.has(part)){
        for(const row of part.rows.values())row.mesh.geometry=row.base
        part.live=false
        renderer.shadowMap.needsUpdate=true
      }
    }
    trim()
    if(!ready)return 'refining'
    settled=degraded?'fallback':'full'
    return settled
  }
  return {update,preload,motion,quiet,drawn,available,shadowCasters,hideEmpty,restoreEmpty}
}
