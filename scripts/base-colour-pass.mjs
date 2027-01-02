// Entry point appended to the viewer by capture-base-colour.py, never bundled
// into the site. All camera bases map camera axes to east, north, up.
import {surveySun} from '../scripts/survey-sun.mjs'
import {inspectBaseColour} from '../scripts/inspect-base-colour.mjs'
import {southJambs,jambURL} from './facade.js'
import {eastPaint,eastURL,porchWash,washURL} from './infill.js'

window.loaded=(async()=>{
  if(location.search==='?base')inspectBaseColour(T)
  setup()
  await loadTimberLight(unpack)
  await loadCeilingPaint()
  for(const [slot,url] of [[eastPaint,eastURL],[southJambs,jambURL],[porchWash,washURL]]){
    slot.value.image=await new T.ImageLoader().loadAsync(url)
    slot.value.needsUpdate=true
  }
  root=(await new GLTFLoader().parseAsync(await unpack('assets/yingxian.glb.gz'),'')).scene
  for(const m of prepareMaterials(root)){
    m.updateMatrix()
    if(turnedMember(m.material))woodLookup(m.geometry)
  }
  world.add(root)
  indexModel()
  baseShadow={visible:false}
  castPlane={visible:false,material:{}}
  setSun()
  return true
})()

window.capture=({view,bearing,plate})=>{
  const {width:w,height:h,focal:f,principal:[x,y],ortho,location:pos,basis:b}=view
  if(plate){
    const {azimuth,altitude,cloud}=photoSun(plate)
    setSun([180-azimuth,altitude,100,cloud])
    fitSun(null,Infinity,sun.target.position)
    renderer.shadowMap.needsUpdate=true
  }else setSun([bearing,25,100,2])
  sun.castShadow=true
  fill.position.set(1,-3,5)
  const camera=ortho?new T.OrthographicCamera(-x/f,(w-x)/f,y/f,(y-h)/f,.1,2000)
    :new T.PerspectiveCamera(360/Math.PI*Math.atan(h/(2*f)),w/h,.1,2000)
  if(!ortho)camera.setViewOffset(w,h,w/2-x,h/2-y,w,h)
  camera.position.set(pos[0],pos[2],-pos[1])
  camera.quaternion.setFromRotationMatrix(new T.Matrix4().set(
    ...b[0],0,...b[2],0,...b[1].map(t=>-t),0,0,0,0,1))
  camera.updateMatrixWorld()
  if(!ortho)clipDepth(camera)
  renderer.shadowMap.autoUpdate=false
  baseShadow.visible=castPlane.visible=false
  world.background=new T.Color(ortho?0xffffff:0xf8f7f2)
  renderer.setSize(w,h,false)
  chamber.expose(camera,false,true)
  let revert
  if(plate){
    const {shadow}=sun,lens=shadow.camera
    const {left,right,top,bottom}=lens
    const {bias,normalBias}=shadow
    revert=()=>{
      Object.assign(lens,{left,right,top,bottom})
      Object.assign(shadow,{bias,normalBias})
      lens.updateProjectionMatrix()
      renderer.shadowMap.needsUpdate=true
    }
    // Leave the full-height north and aerial images in the broad frame.
    window.lightBounds=['air','side','north'].includes(plate)
      ? [lens.left,lens.right,lens.bottom,lens.top]
      : surveySun(renderer,world,camera,sun,w,h)
  }
  // Same mesh transforms. Pre-fill the Z buffer for opaque stationary
  // geometry to avoid shading the unseen inner walls on software GL.
  const hidden=[],masked=[]
  if(!window.predepth)window.predepth=[0,1,2].map(side=>new T.MeshBasicMaterial({colorWrite:false,side}))
  world.traverseVisible(o=>{
    if(!o.isMesh)return
    const m=o.material
    if(o.geometry.attributes.bellVane||m.userData.surface==='pan'||m.transparent||m.alphaTest||m.polygonOffset||!m.depthWrite||m.isShaderMaterial||
       m.displacementMap||m.clippingPlanes?.length||/bell|chain|wind|link/.test(m.name)){
       hidden.push(o);o.visible=false
    }else{masked.push([o,m]);o.material=window.predepth[m.side]}
  })
  const shadows=renderer.shadowMap.enabled
  renderer.shadowMap.enabled=false
  renderer.render(world,camera)
  renderer.shadowMap.enabled=shadows
  for(const o of hidden)o.visible=true
  for(const [o,m]of masked)o.material=m
  renderer.autoClearDepth=false
  renderer.render(world,camera)
  renderer.autoClearDepth=true
  if(plate){
    revert()
    return ui.canvas.toDataURL('image/webp',.947).split(',')[1]
  }
  return ui.canvas.toDataURL('image/png').split(',')[1]
}
