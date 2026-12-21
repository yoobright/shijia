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
    geom.computeBoundingBox();geom.computeBoundingSphere()
    geometries.set(sid,geom)
  }
  if(pos!==buffer.byteLength)throw Error('Invalid component size')
  return geometries
}

async function decodeImage(url,signal){
  const res=await fetch(url,{signal})
  if(!res.ok)throw Error('Texture response '+res.status)
  const blob=await res.blob()
  if(typeof createImageBitmap==='function'){
    try{return await createImageBitmap(blob,{colorSpaceConversion:'none'})}
    catch(e){if(signal.aborted)throw e}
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

// Compact visible rotations to the front of each instance buffer. The shadow
// pass still draws all rotations, including those behind the eye.
function rotations(row,mask){
  const {mesh,instances,original}=row
  if(mask===row.mask)return
  row.mask=mask
  if(!original)return
  const target=mesh.instanceMatrix
  let n=0
  for(const visible of [true,false]){
    for(let i=0;i<instances.length;i++){
      if(Boolean(mask&(1<<i))===visible)target.array.set(original.subarray(i*16,i*16+16),16*n++)
    }
    if(visible)mesh.count=row.count=n
  }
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
        const originalUV=base.attributes.uv,local=originalUV.clone()
        const top=Math.floor(murals[sid].row*212/16)*16
        for(let k=0;k<local.count;k++){
          const v=originalUV.getY(k)
          local.setY(k,(4096*v-(v>=.9375?3584:top))/512)
        }
        // The texture and its UVs must change on the very same frame.
        const wall={row,local,originalUV}
        walls.push(wall)
        for(const file of row.files)file.wall=wall
      }
      rows.push(row)
      if(original){
        mesh.computeBoundingSphere()
        mesh.boundingSphere.radius+=.08
        mesh.onBeforeShadow=()=>{mesh.count=count}
        mesh.onAfterShadow=()=>{mesh.count=row.count}
      }
      if(chunk){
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
  const probe=visibility(rows)

  const poseCache=new Map()
  let pose='',occlusion,probing=false,epoch=0,lastPaint=0
  let wanted=new Map(),near=false,busy=0,inDecode=0,lastMotion=0,timeout=0,reveal=0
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
        const {row,originalUV}=file.wall
        row.base.setAttribute('uv',originalUV)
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
  // Work already in progress is retained through short wheel reversals.
  function motion(){
    lastMotion=performance.now()
    clearTimeout(timeout)
    timeout=setTimeout(()=>redraw(),115)
  }
  function quiet(){return performance.now()-lastMotion>95}
  // A texture upload can synchronously drain outstanding draw commands on
  // mobile and software GPUs. Poll a fence without waiting on the UI thread.
  const gl=renderer.getContext()
  let fence=null
  function drawn(status){
    if(fence)gl.deleteSync(fence)
    fence=status==='refining'&&quiet()&&!previewing?gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0):null
  }
  function available(){
    if(!fence)return true
    if(gl.clientWaitSync(fence,0,0)===gl.TIMEOUT_EXPIRED)return false
    gl.deleteSync(fence);fence=null
    return true
  }
  function schedule(){
    if(previewing||!quiet())return
    clearTimeout(reveal)
    // Upload and decode in parallel. Draw a single refinement when possible.
    const done=[...wanted.keys()].every(f=>f.value||f.unblock)
    const delay=done?0:Math.max(180,Math.min(440,800-(performance.now()-lastPaint)))
    reveal=setTimeout(()=>{
      reveal=0
      if(previewing||!quiet())return
      if(!available()||readyToUpload.length){reveal=setTimeout(schedule,24);return}
      if([...wanted.keys()].some(f=>f.value&&!f.live))redraw()
    },delay)
  }
  function nextUpload(){
    if(upFrame||!readyToUpload.length)return
    upFrame=setTimeout(()=>{
      upFrame=0
      if(!quiet()||previewing)return
      if(!available()){nextUpload();return}
      const file=readyToUpload.shift()
      if(wanted.has(file)){
        const texture=file.bindings[0].old.clone()
        texture.source=new Source(file.image)
        texture.needsUpdate=true
        // Let the browser pipeline pixel transfers between input events.
        renderer.initTexture(texture)
        fence=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0)
        gl.flush()
        file.value=texture
        file.stamp=epoch
        file.pixels=file.image.width*file.image.height
        schedule()
      }else file.image.close?.()
      file.image=null
      nextUpload()
      pump()
    },fence?12:4)
  }
  async function start(file){
    const image=file.kind==='image'
    const controller=file.controller=new AbortController()
    busy++
    if(image)inDecode++
    try{
      if(image){
        file.image=await decodeImage(file.url,controller.signal)
        readyToUpload.push(file)
        nextUpload()
      }else{
        const buffer=await unpack(file.url,controller.signal)
        file.value=decodePart(buffer,file)
        if(wanted.has(file))schedule()
      }
      file.attempts=file.unblock=0
    }catch(err){
      if(!controller.signal.aborted){
        const delay=Math.min(30000,900*2**file.attempts++)
        file.unblock=performance.now()+delay
        if(file.attempts<=2)setTimeout(()=>{if(wanted.has(file))pump()},delay+20)
      }
    }finally{
      file.controller=null
      busy--
      if(image)inDecode--
      pump()
    }
  }
  function pump(){
    if(!near&&!previewing)return
    const now=performance.now()
    for(const file of wanted.keys()){
      if(busy>=(coarse?4:6))break
      if(file.controller||file.value||file.image||file.unblock>now)continue
      if(file.kind==='image'&&(inDecode>=3||readyToUpload.length>16))continue
      start(file)
    }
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
        if(part&&(section||focus||depth*pixels/scale<44))include(part,priority+1)
        // The edges of the upward view barely graze the six wall paintings.
        // Keep their embedded mips until the user orbits to look at the wall.
        const finish=row.mesh.material.userData.geometryMaterial||''
        if(opt.ceiling&&finish.startsWith('photo_inside_'))continue
        const threshold=opt.ceiling&&finish.startsWith('photo_coffer_')?0:painted?45:26
        if(clay||!files.length||scale/depth<threshold)continue
        if(painted&&!faceVisible(row,v,camera))continue
        for(const file of files){
          const color=file.bindings[0].slot==='map'
          include(file,priority+(painted?0:2)+(color?0:3))
        }
      }
      if(!preload)rotations(row,mask)
    }
    if(onlyCull)return
    wanted=new Map([...queue].sort((a,b)=>a[1]-b[1]))
    for(const file of inventory){
      if(file.controller&&!wanted.has(file))file.controller.abort()
    }
    pump()
    if(!preload)nextUpload()
  }
  function select(camera,options,preload=false){
    camera.updateMatrixWorld()
    const projection=camera.projectionMatrix.elements
    const key=[options.section,options.offset,options.rotating,options.level,
      ...camera.matrixWorld.elements,projection[0],projection[5],projection[8],projection[9],
      ...root.children.flatMap(n=>[n.visible,n.position.y])].map(n=>typeof n==='number'?Math.round(n*1e5):n).join(',')
    if(pose!==key){
      epoch++
      pose=key
      lastPaint=performance.now()
      occlusion=poseCache.get(pose)||null
      probing=!occlusion&&!options.section&&!options.rotating
      if(probing){
        const ticket=epoch
        plan(camera,options,false,true)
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
            nextUpload()
            if([...wanted.keys()].every(f=>f.value))redraw()
          }
        })
        return
      }
    }
    plan(camera,options,preload,probing)
  }
  function preload(camera,options){
    previewing=true
    select(camera,options,true)
  }
  function update(camera,options){
    const {section,overview,span,nearest,level,flight}=options
    if(flight||!quiet()){
      // Never carry a cropped set of instances into another camera pose.
      if(near||previewing||pose)plan(camera,options,false,true)
      if(!flight)previewing=false
      return 'refining'
    }
    previewing=false
    const limit=near?48:38
    const close=section||level!==undefined||(!overview&&Math.min(span,nearest)<limit)
    if(!close){
      if(near||wanted.size||pose){
        epoch++;pose='';probing=false;occlusion=null
        wanted.clear()
        for(const file of inventory)file.controller?.abort()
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
        for(const {row,originalUV} of walls)row.base.setAttribute('uv',originalUV)
        near=false
        trim()
        nextUpload()
      }
      return 'overview'
    }
    near=true
    select(camera,options)
    if(probing)return 'refining'
    lastPaint=performance.now()
    let ready=true
    for(const file of wanted.keys()){
      if(!file.value){ready=false;continue}
      if(file.live)continue
      if(file.wall){
        if(!file.wall.row.files.every(f=>f.value))continue
        file.wall.row.base.setAttribute('uv',file.wall.local)
      }
      if(file.kind==='geometry'){
        for(const [id,row] of file.rows)row.mesh.geometry=file.value.get(id)
        renderer.shadowMap.needsUpdate=true
      }else{
        for(const {material,slot} of file.bindings)material[slot]=file.value
      }
      file.live=true
    }
    if(ready)trim()
    return ready?'full':'refining'
  }
  return {update,preload,motion,quiet,drawn}
}
