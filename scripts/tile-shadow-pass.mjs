// Optional QA entry appended by capture-base-colour.py. A real-light A/B in
// the live tile program. The reference is a ray test on the installed mesh,
// independent of the shader's three-chord approximation.
import {eaves as roofBands} from './roof-tiles.js'
import {runCount as roofRunCount} from './eave-grid.js'

const point=()=>new T.Vector3()
const sampleBox=new T.Box3(point().set(-3.1,31.01,11.5),point().set(1.7,34.81,14.4))

function tileSample(mesh,faces){
  const g=mesh.geometry
  if(!g.boundingBox)g.computeBoundingBox()
  const isPan=mesh.material.userData.surface==='pan'
  for(let j=0;j<(mesh.isInstancedMesh?mesh.count:1);j++){
    const mat=new T.Matrix4()
    if(mesh.isInstancedMesh)mesh.getMatrixAt(j,mat)
    mat.premultiply(mesh.matrixWorld)
    if(mat.elements[0]<.99||!sampleBox.intersectsBox(g.boundingBox.clone().applyMatrix4(mat)))continue
    const {position,panBed}=g.attributes,{front}=roofBands[3]
    const bays=roofRunCount('S',3)+1,pitch=2*Math.tan(Math.PI/8)*front/bays
    const seen=new Map()
    function vertex(i){
      const id=g.index.getX(i)
      if(!seen.has(id)){
        const v=point().fromBufferAttribute(position,id)
        // This small crop has straight, equally spaced courses. Reapply
        // the pan vertex pass before tracing the actual triangle facets.
        if(isPan&&panBed.getX(id)>0){
          // A central roll on an odd run puts the trough half a pitch off axis.
          const x=v.x/pitch+.5*(bays%2),d=x-Math.floor(x)-.5
          const depth=.013+.016*T.MathUtils.smoothstep(front-v.z,0,.32)
          v.y=panBed.getX(id)+.013-depth*(1-Math.min(1,16*d*d))
        }
        seen.set(id,v.applyMatrix4(mat))
      }
      return seen.get(id)
    }
    const bounds=new T.Box3()
    for(let i=0;i<g.index.count;i+=3){
      const tri=[vertex(i),vertex(i+1),vertex(i+2)]
      if(sampleBox.intersectsBox(bounds.setFromPoints(tri)))faces.push({tri,isPan})
    }
  }
}

function hitTile(faces,ray,limit=Infinity){
  const tmp=point()
  let first
  for(const face of faces){
    const [a,b,c]=face.tri
    if(!ray.intersectTriangle(a,b,c,false,tmp))continue
    const dist=tmp.distanceTo(ray.origin)
    if(dist<limit){
      limit=dist
      first=face
    }
  }
  return first&&{p:ray.at(limit,tmp),pan:first.isPan}
}

window.checkCast=()=>{
  const w=492,h=298,d=5.8,f=w/2.03*d
  const camera=new T.PerspectiveCamera(360/Math.PI*Math.atan(h/(2*f)),w/h,.1,2000)
  const aim=point().set(-1.0241164,31.82278722,13.26700027)
  camera.position.setFromSphericalCoords(d,rad(63),rad(3)).add(aim)
  camera.lookAt(aim)
  camera.updateMatrixWorld()
  clipDepth(camera)
  root.updateMatrixWorld(true)
  const faces=[],pairs=[],controls=new Map()
  root.traverse(o=>{
    if(!o.isMesh)return
    const m=o.material
    if(!['pan','roll'].includes(m.userData.surface)){
      o.visible=false
      return
    }
    tileSample(o,faces)
    if(!controls.has(m)){
      const control=m.clone()
      control.customProgramCacheKey=()=>m.customProgramCacheKey()+'-no-local-shade'
      control.onBeforeCompile=(shader,r)=>{
        m.onBeforeCompile(shader,r)
        const line='directLight.color*=1.-shade;'
        if(!shader.fragmentShader.includes(line))throw Error('Missing cast-light selector')
        shader.fragmentShader=shader.fragmentShader.replace(line,'')
      }
      controls.set(m,control)
    }
    pairs.push([o,controls.get(m),m])
  })
  const samples=[],ray=new T.Ray()
  ray.origin.copy(camera.position)
  // Subsample interior pixels. Offset at pixel centres, bottom row first
  // for readPixels. Avoid the sleeve and the hip return.
  for(let y=1;y<h;y+=5)for(let x=1;x<w;x+=5){
    ray.direction.set((x+.5-w/2)/f,(y+.5-h/2)/f,-1).normalize().applyQuaternion(camera.quaternion)
    const hit=hitTile(faces,ray)
    if(hit?.pan&&hit.p.z>11.75&&hit.p.z<13.757)samples.push([4*(y*w+x),hit.p])
  }
  if(samples.length<1800)throw Error('Incomplete pan sample')
  renderer.setPixelRatio(1)
  renderer.setSize(w,h,false)
  renderer.shadowMap.autoUpdate=false
  const gl=renderer.getContext()
  function frame(slot){
    for(const pair of pairs)pair[0].material=pair[slot]
    renderer.render(world,camera)
    const pixels=new Uint8Array(w*h*4)
    gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,pixels)
    if(gl.getError())throw Error('Error rendering tile sample')
    return {pixels,draws:renderer.info.render.calls,tri:renderer.info.render.triangles}
  }
  const results=[]
  for(const bearing of [-38,38,0,179,null]){
    setSun([bearing??34,51,100,2])
    sky.color.setHex(0xffffff)
    sky.groundColor.setHex(0xffffff)
    sky.intensity=1.65
    fill.intensity=0
    sun.color.setHex(0xffffff)
    sun.intensity=bearing==null?0:3.1
    ray.direction.subVectors(sun.position,sun.target.position).normalize()
    renderer.shadowMap.needsUpdate=true
    frame(1)
    const a=frame(1),b=frame(2)
    if(a.draws!==b.draws||a.tri!==b.tri)throw Error('Unexpected extra geometry')
    if(bearing==null&&a.pixels.some((v,i)=>v!==b.pixels[i]))throw Error('Changed diffuse-only image')
    let occluded=0,dark=0,both=0
    for(const [i,pos]of samples){
      ray.origin.copy(pos).addScaledVector(ray.direction,.0008)
      const cover=hitTile(faces,ray,.48)?.pan===false
      const drop=j=>a.pixels[i+j]-b.pixels[i+j]
      const shadow=.2126*drop(0)+.7152*drop(1)+.0722*drop(2)>2
      occluded+=Number(cover)
      dark+=Number(shadow)
      both+=Number(shadow&&cover)
    }
    const result={bearing,points:samples.length,occluded,dark,both,draws:a.draws,tri:a.tri}
    results.push(result)
    // The backlit lap is relief in the material, absent from the mesh.
    if((Math.abs(bearing)===38&&(!both||both<.90*Math.max(occluded,dark)))||
       (bearing===0&&dark>samples.length*.01)||(bearing===179&&dark<samples.length*.025))
      throw Error('Cast-light regression '+JSON.stringify(result))
  }
  return results
}
