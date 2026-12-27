import {fitBearerContact} from './bearer-contact.js'
import {fitFanSeat} from './fan-seat.js'
import {fitRailBearings} from './rail-bearings.js'
import {fitBalconySeats,fitDeckBeams,fitSharedSeats} from './balcony-seats.js'
import {fitPostReturns} from './post-returns.js'
import {fitPanBed} from './pan-bed.js'
import {fitPorchFoot} from './dado.js'
import {fitEntryDoors} from './entry-doors.js'
import {fitUpperCorners} from './upper-corners.js'
import {fitRoof} from './roof-fit.js'
import {fitDrips} from './drip.js'
import {fitEaveBoards} from './eave-boards.js'
import {fitGallery} from './gallery.js'
import {seatSlope} from './spire.js'
import {fitInfill} from './infill-geometry.js'
import {fitPorch} from './porch.js'
import {eastPaint,eastURL} from './infill.js'
import {visibility} from './visible.js'
// Keep the original instance transforms, materials and object hierarchy alive.
// Files are decoded off the render path and bound only at a frame boundary.
import {BufferAttribute,BufferGeometry,Frustum,FrontSide,Matrix4,Source,Vector3} from 'three'

function decodePart(buffer,part){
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
    const mat=part.rows.get(sid).base.userData.mat
    seatSlope(geom,mat)
    fitRoof(geom,mat)
    fitPanBed(geom,mat)
    fitPorch(geom,mat)
    fitInfill(geom,mat)
    fitPorchFoot(geom,mat)
    fitEntryDoors(geom,mat)
    fitUpperCorners(geom,mat)
    fitFanSeat(geom,mat)
    fitPostReturns(geom,mat)
    fitSharedSeats(geom,mat)
    fitBalconySeats(geom,mat)
    fitDeckBeams(geom,mat)
    fitBearerContact(geom,mat)
    fitGallery(geom,mat)
    fitRailBearings(geom,mat)
    fitEaveBoards(geom,mat)
    fitDrips(geom,mat)
    if(!geom.boundingBox)geom.computeBoundingBox()
    if(!geom.boundingSphere)geom.computeBoundingSphere()
    geometries.set(sid,geom)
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
  let n=0
  function append(bits){
    for(let i=0;i<instances.length;i++){
      if(bits&(1<<i))target.array.set(original.subarray(i*16,i*16+16),16*n++)
    }
    return n
  }
  mesh.count=row.count=append(mask)
  row.shadowCount=append(casters&~mask)
  append(~(mask|casters))
  target.needsUpdate=true
}

export function createStream(root,renderer,unpack,redraw){
  const {chunks,textures,murals}=root.userData.stream
  const walls=[]
  const rows=[],views=[],parts=new Map(),images=new Map(),links=new Map()
  const inventory=new Set()
  root.updateMatrixWorld(true)
  function item(url,kind){
    const file={url,kind,attempts:0,unblock:0}
    inventory.add(file)
    return file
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
      const row={mesh,base,bounds,instances,original,count,sid,level,index,mask:(1<<count)-1,
        files:maps(mesh.material,murals[sid]?.slots||textures[mat]),surface:mesh.material.userData.surface}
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
        for(const file of row.files)file.wall=wall
        if(murals[sid].row===1)row.east=maps(eastPaint,{value:eastURL})[0]
      }
      rows.push(row)
      if(original){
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
        row.part.rows.set(sid,row)
      }
    })
  })
  // A close-up uses a small shadow camera. A single bounding sphere around
  // eight facades would otherwise submit the entire ring for one bracket.
  function shadowCasters(light){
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
      if(light){
        casters=0
        const bounds=row.mesh.geometry===row.base?row.bounds:row.mesh.geometry.boundingBox
        for(let i=0;i<row.instances.length;i++){
          if(row.instances[i].sun.intersectsBox(bounds))casters|=1<<i
        }
      }
      rotations(row,row.mask,casters)
    }
  }
  const probe=visibility(rows)

  const poseCache=new Map()
  let pose='',occlusion,probing=false,epoch=0,lastPaint=0,lastTurn=0,recull=false
  let wanted=new Map(),near=false,busy=0,inDecode=0,lastMotion=-Infinity,timeout=0,reveal=0
  const readyToUpload=[]
  let upFrame=0,previewing=false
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
      if(file.wall){
        const {row}=file.wall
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
  const maxImages=coarse?2:3,pixelLimit=(coarse?5:10)*1024*1024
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
    if(retrying){pump();redraw()}
  })
  function replacePlan(next){
    clearTimeout(reveal);reveal=0
    wanted=next
    for(let i=readyToUpload.length-1;i>=0;i--){
      if(!wanted.has(readyToUpload[i]))discard(readyToUpload.splice(i,1)[0])
    }
    for(const file of inventory){
      if(wanted.has(file))continue
      if(exhausted(file))file.attempts=file.unblock=0
      file.payload=null
      file.controller?.abort()
    }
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
  let fence=null
  function drawn(){
    if(fence)gl.deleteSync(fence)
    fence=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0)
  }
  function available(){
    if(!fence)return true
    if(gl.clientWaitSync(fence,0,0)===gl.TIMEOUT_EXPIRED)return false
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
      // While uploads are draining, the last one will schedule the redraw.
      // If the network stalls, reveal already complete batches meanwhile.
      if(readyToUpload.length||(!done&&[...wanted.keys()].some(f=>f.decoding)))return
      if(!available()){reveal=setTimeout(show,20);return}
      const files=[...wanted.keys()]
      // Even when the last request failed, publish the terminal state so
      // the renderer can resume idle animation without a camera gesture.
      if(files.some(f=>f.value&&!f.live&&(!f.wall||f.wall.row.files.every(s=>s.value)))||
         (files.some(exhausted)&&files.every(f=>f.value||exhausted(f))))redraw()
    }
    reveal=setTimeout(show,done?0:Math.max(120,650-(performance.now()-lastPaint)))
  }
  function nextUpload(){
    if(upFrame||!readyToUpload.length||previewing||probing||!quiet())return
    upFrame=setTimeout(()=>{
      upFrame=0
      if(!readyToUpload.length||previewing||probing||!quiet())return
      if(!available()){nextUpload();return}
      const file=readyToUpload.shift()
      const texture=file.bindings[0].old.clone()
      texture.source=new Source(file.image)
      texture.needsUpdate=true
      renderer.initTexture(texture)
      drawn()
      gl.flush()
      file.value=texture
      file.stamp=epoch
      file.pixels=file.image.width*file.image.height
      pixels-=file.pixels
      file.image=null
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
          file.value=decodePart(buffer,file)
          file.attempts=file.unblock=0
          schedule()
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
      if(file.controller||file.value||file.image||file.decoding||file.unblock>now)continue
      const blob=file.payload||recent.get(file)
      if(blob){
        if(inDecode+readyToUpload.length<maxImages&&pixels<pixelLimit)decode(file,blob)
      }else if(busy<(coarse?4:6))fetchFile(file)
    }
    nextUpload()
  }
  function plan(camera,opt,preload=false,onlyCull=false){
    const {section,clay,distance,pixels,level,span,offset}=opt
    const scale=.5*pixels*camera.projectionMatrix.elements[5]
    const persp=camera.isPerspectiveCamera
    const queue=new Map()
    function include(file,rank){
      if(!queue.has(file)||queue.get(file)>rank)queue.set(file,rank)
    }
    camera.updateMatrixWorld()
    for(const v of views){
      if(!v.level.visible)continue
      v.transform.elements[13]=v.offset+v.level.position.y
      v.camera.multiplyMatrices(camera.matrixWorldInverse,v.transform)
      v.clip.multiplyMatrices(camera.projectionMatrix,v.camera)
      v.frustum.setFromProjectionMatrix(v.clip)
    }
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
        mask|=1<<j
        if(onlyCull||(!part&&(clay||!files.length)))continue
        const paired=part&&row.index===level&&/^L[1-5]-(?:porch-)?(?:corners|brackets|frame)$/.test(row.base.userData.chunk)
        if(occlusion&&!occlusion.has(row.sid)&&!paired)continue
        const m=v.camera.elements
        const depth=persp?Math.max(.02,-m[14]-
          m[2]*(m[2]<0?bounds.min.x:bounds.max.x)-
          m[6]*(m[6]<0?bounds.min.y:bounds.max.y)-
          m[10]*(m[10]<0?bounds.min.z:bounds.max.z)):1
        if(depth>farLimit)continue
        if(section){
          const z=v.transform.elements
          const minZ=z[14]+z[2]*(z[2]<0?bounds.max.x:bounds.min.x)+z[10]*(z[10]<0?bounds.max.z:bounds.min.z)
          if(minZ>offset)continue
        }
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
  function select(camera,options,preload=false){
    camera.updateMatrixWorld()
    const projection=camera.projectionMatrix.elements
    const key=[options.section,options.offset,options.rotating,options.level,options.pixels,
      options.distance,options.clay,options.ceiling,camera.near,...camera.matrixWorld.elements,
      projection[0],projection[5],projection[8],projection[9],
      ...root.children.flatMap(n=>[n.visible,n.position.y])].map(n=>typeof n==='number'?Math.round(n*1e5):n).join(',')
    if(pose===key){
      // The camera may have returned to the same pose via a different
      // instance mask, or have just reached a preloaded destination.
      if(!preload&&recull)plan(camera,options,false,true)
      if(!probing)pump()
      return
    }
    epoch++
    pose=key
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
    previewing=recull=true
    select(camera,options,true)
  }
  function update(camera,options){
    const {section,overview,span,nearest,level,flight}=options
    if(flight||!quiet()){
      // Never carry a cropped set of instances into another camera pose.
      if(near||previewing||pose||recull){
        plan(camera,options,false,true)
        recull=true
      }
      if(!flight)previewing=false
      return 'refining'
    }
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
      return 'overview'
    }
    near=true
    const now=performance.now()
    // Re-cull every rotation frame, but do not churn the download plan.
    if(options.rotating&&pose&&lastTurn&&now-lastTurn<300){
      plan(camera,options,false,true)
      recull=true
    }else{
      lastTurn=options.rotating?now:0
      select(camera,options)
      recull=false
    }
    if(probing)return 'refining'
    lastPaint=performance.now()
    let ready=true,degraded=false
    for(const file of wanted.keys()){
      if(!file.value){
        if(exhausted(file))degraded=true
        else ready=false
        continue
      }
      if(file.live)continue
      if(file.wall){
        if(!file.wall.row.files.every(f=>f.value))continue
        file.wall.row.mesh.geometry=file.wall.detail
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
    return !ready?'refining':degraded?'fallback':'full'
  }
  return {update,preload,motion,quiet,drawn,available,shadowCasters}
}
