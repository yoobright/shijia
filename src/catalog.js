import {sortHorizontals} from './horizontal.js'
import {fitBell} from './bell-profile.js'
import {fitRidgeCreature} from './ridge-creature.js'
import {fitSleeve} from './hip-sleeve.js'
import {restoreOverview} from './transport.js'
import {prelink} from './prelink.js'
import {fitTopBearing} from './top-bearing.js'
import {fitMidBearing} from './mid-bearing.js'
import {packReturnFaces} from './return-seats.js'
import {fitEaveJoints} from './corner-dou.js'
import {fitPairedSeats} from './paired-seats.js'
import {continueDouCut} from './dou-grain.js'
import {fitLowerBearing} from './lower-bearing.js'
import {fitBearerContact} from './bearer-contact.js'
import {fitFanSeat} from './fan-seat.js'
import {fitRailBearings} from './rail-bearings.js'
import {recessSouth,fitGalleryBeds,fitBalconySeats,fitDeckBeams,fitSharedSeats} from './balcony-seats.js'
import {fitPostReturns} from './post-returns.js'
import {panPass} from './roof-finish.js'
import {fitPanBed} from './pan-bed.js'
import {hipStudies} from './roof-tiles.js'
import { inject } from '@vercel/analytics'
import {turnedMember,woodLookup} from './wood-turns.js'
import {fitPorchFoot} from './dado.js'
import {fitEntryDoors} from './entry-doors.js'
import {fitBaseDou} from './third-dou.js'
import {fitUpperCorners} from './upper-corners.js'
import {fitRoof} from './roof-fit.js'
import {fitDrips} from './drip.js'
import {fitEaveBoards,edgeViews,edgeCameras,edgePhotos} from './eave-boards.js'
import {distantChains} from './chain-lod.js'
import {openWest} from './west-opening.js'
import {separateScreens} from './screens.js'
import {fitGallery} from './gallery.js'
import {fitSpire} from './spire.js'
import {fitInfill} from './infill-geometry.js'
import {fitPorch} from './porch.js'
import {chamberLight} from './chamber.js'
import { loadTimberLight, timberSky, shelterTexture } from './timber.js'
import inscriptions from './inscription-views.json'
import * as T from 'three'
import {deviceStats} from './device-stats.js'
import {sectionPass} from './section.js'
import {shareVertexLayout} from './shared-programs.js'
import {createStream} from './stream.js'
import {bindDaylight,positionMoon,moonViewport} from './daylight.js'
import {moonlight} from './moonlight.js'
import {bellView,bellCameras,bellLevel,bellMenu,windChimes,bellDaylight,vanePass} from './wind.js'
import {snapshot,travel} from './travel.js'
import {createDissolve} from './dissolve.js'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import {unpack} from './unpack.js'
import {embeddedJPEG} from './embedded.js'

import {toolbar,icon,scenery} from './scenery.js'
import {palette} from './finishes.js'
import {weatherTexture} from './weather.js'
import {prepareWood,grainTexture} from './seasoning.js'
import {seatPorch} from './dais.js'
import {stoneContact} from './stone.js'
import {openAlbum,closeAlbum} from './album.js'
import {bracketPhotos,windowHeads,terminals,terminalKey} from './eaves.js'

// Initialize Vercel Web Analytics
inject()

toolbar()
document.querySelector('nav').insertAdjacentHTML('beforeend',`
  <button type="button" data-preset="wood" title="近观木构、彩饰、窗棂、瓦面、台基、匾额与碑刻">
    <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 3h16q1 0 1 1v16q0 1-1 1H4q-1 0-1-1V4q0-1 1-1ZM3 9c6-1 5-4 9-6M3 14c6-1 8-7 13-7 2 0 3 1 5 1M3 18c6-1 9-8 14-7s1 5-2 5-6 3-7 5m6 0c2-2 5-1 7-3"/></svg>材质
  </button>`)
scenery()
const $=id=>document.getElementById(id)
const ui={main:$('frame'),canvas:$('view'),ruler:$('ruler'),elevations:$('elevations')}
const tabs=[...document.querySelectorAll('[data-preset]')]
const vec=(x=0,y=0,z=0)=>new T.Vector3(x,y,z)
const axis=vec(0,1,0)
const levels=['台基','第一层','第二层','第三层','第四层','第五层','塔刹']
const world=new T.Scene(), crop=new T.Plane(vec(0,0,-1),0)
const persp=new T.PerspectiveCamera(18,1,.1,1500)
const ortho=new T.OrthographicCamera(-25,25,35,-35,.01,1400)
let renderer,controls,cam,root,baseShadow,castPlane
let preset='main',clay=false,section=false,pending=0,changing=false,lookSouth=false
let width=1,height=1,fullHeight=65.77,ground=0,unitScale=1,autoView=true
const entries=[],looks=[],boxes=[],marks=[],labels=[]
// Shi et al., 2024. Eave elevations accumulated in metres from the model ground
// datum. The last value only positions the leader outside the eave outline.
const roofData=[
  [1,'副阶',9.035,17.785],[1,'一层',13.824,15.475],[2,'二层',22.570,14.59],
  [3,'三层',31.321,13.775],[4,'四层',39.603,12.995],[5,'五层',47.205,12.34]
]
let rotating=false,spread=0,flight=null,prevTime=0,ready=false
let sun,sky,fill
const finish=palette()
const chamber=chamberLight(world)
const rad=T.MathUtils.degToRad
const active=(el,state)=>{el.classList.toggle('on',state);setPressed(el,state)}
const setPressed=(el,state)=>el.setAttribute('aria-pressed',String(state))

let chainStudy,stats,stream,updateSection,dissolve,wind,chains,cutPending=false,transition
const reducedMotion=matchMedia('(prefers-reduced-motion:reduce)')
const elevations=new Set(['south','north','east','west','section'])
function options(camera,distance,nearest){
  const heightAtUnit=2/camera.projectionMatrix.elements[5]
  const span=heightAtUnit*(camera.isPerspectiveCamera?distance:1)
  return {section,rotating,offset:crop.constant,clay,distance,span,pixels:renderer.domElement.height,flight,
    level:autoView?details[preset]?.[8]:undefined,
    intact:!section&&!spread&&entries.every(e=>e.shown),
    ceiling:autoView&&cofferView(preset),
    nearest:camera.isPerspectiveCamera?Math.max(.01,nearest)*heightAtUnit:span,
    overview:autoView&&!details[preset]&&entries.every(e=>e.shown)}
}
function setup(){
  const coarse=matchMedia('(pointer:coarse)').matches
  renderer=new T.WebGLRenderer({canvas:ui.canvas,antialias:true,alpha:true,powerPreference:'high-performance'})
  // Query texture capabilities before shader work is queued. A first
  // getExtension during upload otherwise drains all outstanding links.
  renderer.capabilities.getMaxAnisotropy()
  stats=deviceStats(renderer)
  renderer.setClearColor(0,0)
  renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1))
  renderer.shadowMap.enabled=true
  renderer.shadowMap.type=T.PCFShadowMap
  renderer.shadowMap.autoUpdate=false
  renderer.localClippingEnabled=true
  sky=new T.HemisphereLight()
  fill=new T.DirectionalLight(0xf0f6ff,.61)
  fill.position.set(1,-3,5)
  sun=new T.DirectionalLight()
  sun.target.position.set(0,31,0)
  sun.castShadow=true
  sun.shadow.mapSize.setScalar(Math.min(renderer.capabilities.maxTextureSize,coarse?1536:innerWidth<1440?2048:3072))
  Object.assign(sun.shadow.camera,{left:-40,right:40,bottom:-48,top:53,near:20,far:200})
  sun.shadow.camera.updateProjectionMatrix()
  sun.shadow.normalBias=.042;sun.shadow.bias=-.000094
  world.matrixAutoUpdate=false
  world.add(sky,fill,sun,sun.target)
  ui.canvas.addEventListener('webglcontextlost',ev=>{ev.preventDefault();fail('显卡资源已释放，刷新可重试。')})
}
function matStates(){
  for(const {mesh,original,plaster} of looks)mesh.material=clay?plaster:original
  requestDraw()
}
// Keep the same traversal and material sharing across slices. Only the
// tower has hundreds of meshes. A late sculpture is attached synchronously.
function* prepareMaterials(root,{keepClayColors=true,sectionable=true}={}){
  separateScreens(root)
  recessSouth(root)
  openWest(root)
  if(sectionable)shareVertexLayout(root)
  const plain=new Map()
  let panDepth,vaneDepth
  const meshes=[]
  root.traverse(node=>{if(node.isMesh)meshes.push(node)})
  const pins=meshes.find(node=>node.material.userData.surface==='windTongue')?.material.userData.pivots
  for(const node of meshes){
    fitBell(node.geometry,node.material,pins)
    node.material=fitSpire(node.geometry,node.material)
    fitRoof(node.geometry,node.material)
    fitSleeve(node.geometry,node.material)
    fitRidgeCreature(node.geometry,node.material)
    fitPanBed(node.geometry,node.material)
    if(node.material.userData.surface==='pan'){
      panDepth??=panPass(new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking}))
      node.customDepthMaterial=panDepth
    }
    fitPorch(node.geometry,node.material)
    fitInfill(node.geometry,node.material)
    fitPorchFoot(node.geometry,node.material)
    fitEntryDoors(node.geometry,node.material)
    fitBaseDou(node.geometry,node.material)
    fitGalleryBeds(node.geometry,node.material)
    fitUpperCorners(node.geometry,node.material)
    fitFanSeat(node.geometry,node.material)
    fitPostReturns(node.geometry,node.material)
    fitSharedSeats(node.geometry,node.material)
    fitBalconySeats(node.geometry,node.material)
    fitDeckBeams(node.geometry,node.material)
    fitBearerContact(node.geometry,node.material)
    fitLowerBearing(node.geometry,node.material)
    fitMidBearing(node.geometry,node.material)
    fitTopBearing(node.geometry,node.material)
    fitPairedSeats(node.geometry,node.material)
    fitEaveJoints(node.geometry,node.material)
    continueDouCut(node.geometry,node.material)
    fitRailBearings(node.geometry,node.material)
    fitGallery(node.geometry,node.material)
    fitEaveBoards(node.geometry,node.material)
    fitDrips(node.geometry,node.material)
    node.castShadow=node.receiveShadow=true
    // Shared timber materials no longer get the late material IDs of
    // the individual clones. Fill depth with opaque walls and roof pans
    // before shading grain and dust on the beams behind them.
    if(turnedMember(node.material))node.renderOrder=1
    // Only the mural strips need per-draw texture bindings.
    if(node.material.userData.surface==='mural')node.material=node.material.clone()
    const src=node.material
    const neutral=m=>{
      finish(m);chamber.register(m);m.clipShadows=sectionable
      if(!plain.has(m)){
        const copy=new T.MeshStandardMaterial({color:0xdad3c6,roughness:.91,metalness:0,vertexColors:keepClayColors&&m.vertexColors,side:m.side,clipShadows:sectionable})
        if(m.userData.ironwork==='pierced'){copy.alphaMap=m.alphaMap;copy.alphaTest=m.alphaTest}
        plain.set(m,m.userData.surface==='pan'?panPass(copy):copy)
      }
      return plain.get(m)
    }
    const plaster=Array.isArray(src)?src.map(neutral):neutral(src)
    if(src.userData?.surface?.startsWith('wind')){
      vaneDepth??=vanePass(new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking}))
      node.customDepthMaterial=vaneDepth
      vanePass(src)
      vanePass(plaster)
    }
    looks.push({mesh:node,original:src,plaster,sectionable})
    // The L0–L6 group carrying each mesh remains movable (layer spread).
    if(!/^L[0-6](?:[^0-9]|$)/i.test(node.name))node.matrixAutoUpdate=false
    yield node
  }
}
function indexModel(){
  const cached=root.userData.framing
  root.updateMatrixWorld(true)
  const byLevel=levels.map((name,i)=>({i,name,nodes:[],bounds:new T.Box3(),shown:true}))
  function walk(obj){
    const match=obj.name.match(/^L([0-6])(?:[^0-9]|$)/i)
    if(match){
      const entry=byLevel[Number(match[1])]
      entry.nodes.push(obj)
      if(cached){
        const {lo,hi}=cached[entry.i]
        entry.bounds.set(vec(...lo),vec(...hi))
      }else entry.bounds.expandByObject(obj)
    }else obj.children.forEach(walk)
  }
  walk(root)
  // Orbiting changes only the camera. Keep the cached world transforms
  // down to the level groups, and dirty a subtree only on a real spread.
  root.matrixAutoUpdate=false
  for(const e of byLevel)for(const n of e.nodes)n.matrixAutoUpdate=false
  for(const level of byLevel)if(!level.bounds.isEmpty())entries.push(level)
  const allBox=new T.Box3()
  for(const e of entries)allBox.union(e.bounds)
  fullHeight=allBox.max.y-allBox.min.y;ground=allBox.min.y;unitScale=fullHeight/65.77
  if(!entries.length||!Number.isFinite(fullHeight))throw Error('无法识别 L0—L6 模型图层')
  // Retain the projected extrema of each elevation band for accurate camera fitting.
  // One giant box would waste most of the screen space in the oblique view.
  for(const entry of entries){
    if(cached){
      const samples=cached[entry.i].points
      for(let i=0;i<samples.length;i+=3)boxes.push({point:vec().fromArray(samples,i),entry})
      continue
    }
    const {bounds:b}=entry
    const count=24, bands=16, ring=Array.from({length:count},(_,i)=>vec(Math.cos(i*2*Math.PI/count),0,Math.sin(i*2*Math.PI/count)))
    const best=new Float32Array(count*bands).fill(-Infinity),samples=[]
    const p=vec(),top=vec(0,-Infinity,0),bottom=vec(0,Infinity,0)
    for(const parent of entry.nodes)parent.traverse(node=>{
      if(!node.isMesh)return
      const attr=node.geometry.attributes.position
      if(node.isInstancedMesh){
        const z=new T.Box3().setFromObject(node)
        for(const x of [z.min.x,z.max.x])for(const y of [z.min.y,z.max.y])for(const d of [z.min.z,z.max.z])boxes.push({point:vec(x,y,d),entry})
        return
      }
      for(let i=0;i<attr.count;i++){
        p.fromBufferAttribute(attr,i).applyMatrix4(node.matrixWorld)
        if(p.y>top.y)top.copy(p)
        if(p.y<bottom.y)bottom.copy(p)
        const offset=Math.max(0,Math.min(bands-1,Math.floor((p.y-b.min.y)*bands/Math.max(.001,b.max.y-b.min.y))))*count
        for(let j=0;j<count;j++){
          const d=p.x*ring[j].x+p.z*ring[j].z,k=offset+j
          if(d>best[k]){
            best[k]=d
            if(!samples[k])samples[k]=p.clone()
            else samples[k].copy(p)
          }
        }
      }
    })
    if(Number.isFinite(top.y))samples.push(top,bottom)
    samples.forEach(point=>boxes.push({point,entry}))
  }

  for(const p of boxes)p.baseY=p.point.y
  for(const e of entries)e.initial=e.bounds.clone()
  const env=document.createElement('canvas'),size=1024
  env.width=env.height=size
  const c=env.getContext('2d'),h=size/2,g=c.createRadialGradient(h,h,0,h,h,h)
  g.addColorStop(0,'rgba(37,30,28,.42)');g.addColorStop(.59,'rgba(37,30,28,.29)');g.addColorStop(.76,'rgba(37,30,28,.097)');g.addColorStop(1,'rgba(36,23,10,0)')
  c.fillStyle=g;c.fillRect(0,0,size,size)
  const scale=new T.Vector3()
  entries[0].bounds.getSize(scale)
  const spanX=scale.x*1.48,spanZ=scale.z*1.42
  // Contact shadow for the square base, the projecting landings and south stairs.
  // Bake it once into the existing shadow plane. Z increases toward the south.
  const plan=[[-20.3,-19.9,40.6,39.8],[-7.55,19.8,15.1,5.85],[-7.2,-25.15,14.4,5.35],
    [-24.85,-6.9,4.65,13.8],[20.2,-6.9,4.65,13.8],[-10.935,19.8,3.16,3.57],[7.775,19.8,3.16,3.57]]
  c.beginPath()
  for(const [x,z,w,d] of plan)c.rect(h+x*size/spanX,h+z*size/spanZ,w*size/spanX,d*size/spanZ)
  for(const [blur,alpha] of [[1.10,.24],[.33,.31],[.09,.52]]){
    c.filter='blur('+blur*size/spanX+'px)'
    c.fillStyle='rgba(45,35,31,'+alpha+')'
    c.fill()
  }
  baseShadow=new T.Mesh(new T.PlaneGeometry(spanX,spanZ),new T.MeshBasicMaterial({map:new T.CanvasTexture(env),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:2}))
  stoneContact(baseShadow.material)
  baseShadow.rotation.x=-Math.PI/2;baseShadow.position.set(0,ground-.002,0)
  castPlane=new T.Mesh(new T.PlaneGeometry(84,84),new T.ShadowMaterial({color:0x292632,transparent:true,opacity:.075,depthWrite:false}))
  castPlane.rotation.x=-Math.PI/2;castPlane.position.y=ground-.02;castPlane.receiveShadow=true
  castPlane.material.onBeforeCompile=s=>{
    s.vertexShader='varying vec2 place;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n place=position.xy;')
    // Reuse the directional depth map. Only the shadow on the distant
    // ground softens, using the same PCF samples as the rest of the scene.
    const mask=T.ShaderChunk.shadowmask_pars_fragment.replace('directionalLight.shadowRadius,',
      'directionalLight.shadowRadius + directionalLight.shadowMapSize.x * .004 * smoothstep(22.,37.,length(place)),')
    s.fragmentShader='varying vec2 place;\n'+s.fragmentShader.replace('#include <shadowmask_pars_fragment>',mask)
      .replace('#include <tonemapping_fragment>',`
        gl_FragColor.a *= 1. - smoothstep(21.,41.,length(place));
        #include <tonemapping_fragment>
      `)
  }
  world.add(baseShadow,castPlane)
}
let elevationLimit=0,guidesDirty=true
const lastView=new T.Matrix4(),lastLens=new T.Matrix4()
function updateRuler(){
  const use=!spread&&entries.every(e=>e.shown)&&!section&&cam===ortho&&Math.abs(cam.quaternion.x)+Math.abs(cam.quaternion.y)<.0001
  ui.ruler.hidden=ui.elevations.hidden=!use
  if(!use)return
  const origin=vec(0,ground,0).project(cam)
  const scale=height*.5*cam.projectionMatrix.elements[5]
  const x0=(origin.x+1)*width/2
  const y0=(1-origin.y)*height/2
  const left=x0-25.15*unitScale*scale-14
  const leftGuard=70
  ui.ruler.style.left=Math.max(leftGuard,Math.min(left,width-20))+'px'
  for(const {el,y,id,r} of labels){
    const top=y0-y*scale, start=x0+(r+1)*scale+6, end=x0+22.5*scale+8
    el.hidden=!entries.some(e=>e.i===id&&e.shown)||scale<5||width<875||end>elevationLimit||start<x0||start<20||top<18||top>height-16||top<88||top>height-100
    if(!el.hidden){
      el.style.top=top+'px';el.style.left=start+'px'
      el.style.setProperty('--run',Math.max(10,end-start)+'px')
    }
  }
  for(const {el,y,major,minor} of marks){
    const top=y0-y*scale
    el.hidden=width<780||top<9||top>height-9||(left<355&&(top<100||top>height-115))||(!major&&minor&&scale<6.5)||(!major&&!minor&&scale<4.3&&y%10!==0)||(left<leftGuard-12)
    if(!el.hidden)el.style.top=top+'px'
  }
}
function makeRuler(){
  const add=(y,major=false,minor=false)=>{
    const el=document.createElement('div');el.className='tick'+(major?' major':minor?' minor':'')
    el.textContent=major?y.toFixed(2)+' m':minor?'':String(y)
    ui.ruler.appendChild(el);marks.push({el,y,major,minor})
  }
  if(Math.abs(fullHeight-65.77)<.01&&Math.abs(ground)<.01) for(const [id,name,y,r] of roofData){
    const el=document.createElement('div');el.className='datum'
    el.innerHTML=name+'檐口 <b>'+y.toFixed(3)+' m</b>'
    ui.elevations.appendChild(el);labels.push({el,y,id,r})
  }
  add(0,true);add(fullHeight,true)
  for(let y=1;y<fullHeight-1.5;y++)add(y,false,y%10!==0)
}
const groups={
  main:{main:'全景'},
  south:{south:'南立面',east:'东立面',north:'北立面',west:'西立面',gate:'南门',balcony:'平座',rail:'护栏'},
  top:{top:'俯瞰',roof:'攒尖顶',finial:'塔刹',ironwork:'覆钵与相轮',lotus:'砖刹座',bell:'风铃'},
  frame:{frame:'副阶',shoulder:'柱肩',aisle:'廊内',beam:'柱头',joint:'转角'},
  near:{near:'柱头',infill:'补间',corner:'转角',backbeam:'灰壁',seat5:'承托',soffit:'檐下'},
  section:{section:'南北对分',buddha:'大佛',coffer:'藻井',interior:'内槽梁架',wall:'内壁'},
  wood:{wood:'木构',paint:'彩饰',window:'门窗',tile:'瓦面',stone:'台基',plaque:'匾额',stele:'碑刻'}
}
const inscription=key=>Object.hasOwn(inscriptions,key)?inscriptions[key]:null
// Bearings locate the bay from the tower centre. The camera looks outwards
// from inside the chamber, opposite to the usual exterior viewpoint.
function chamberView(bearing){
  const a=rad(bearing)
  return [5.36*Math.sin(a),7.4,5.36*Math.cos(a),bearing-180,-8,11.9,5.95,70,1]
}
const cofferViews={
  coffer:[[0,14.36,0,0,-89.97,14.65,10.72,78,1],'仰视 · 斗八藻井'],
  'coffer-heart':[[0,16.46,0,0,-89.97,1.12,.86,43,1],'井心 · 黑白圆纹'],
  'coffer-grid':[[.52,15.13,2.98,-9,-65,2.88,2.56,52,1],'正面 · 花格与套菱'],
  'coffer-corner':[[2.09,14.98,2.83,-38,-62,3.28,3.67,55,1],'转角 · 方格与卷云']
}
const cofferView=key=>Object.hasOwn(cofferViews,key)
// Fixed viewing stations inside the chamber and along its south–north axis.
const buddhaViews={
  buddha:[[0,7.1,0,0,-14.38,12.35,8.85,79.42,1],'南面 · 释迦坐像'],
  'buddha-face':[[0,12.6,-.48,0,-16,3.85,3.5,44,1],'近看 · 面部与双耳'],
  'buddha-side':[[0,9.62,-.12,48,-15,9.59,7.25,89.7,1],'斜侧 · 手势与衣纹'],
  'buddha-back':[[0,7.4,0,180,-16.5,12.95,8.85,81.56,1],'北面 · 袈裟与莲座']
}
const buddhaView=key=>Object.hasOwn(buddhaViews,key)
const wallViews={
  'wall-sw':[chamberView(315),'内槽 · 西南壁'],
  'wall-w':[chamberView(270),'内槽 · 西壁'],
  'wall-nw':[chamberView(225),'内槽 · 西北壁'],
  'wall-ne':[chamberView(135),'内槽 · 东北壁'],
  'wall-e':[chamberView(90),'内槽 · 东壁'],
  'wall-se':[chamberView(45),'内槽 · 东南壁'],
  'gate-s':[[0,6.8,6.58,0,-10.4,12.92,11.54,120.5,1],'内槽 · 南门天王'],
  'gate-n':[[0,6.8,-6.58,180,-10.4,12.92,11.54,120.5,1],'内槽 · 北门天王'],
  'return-ne':[[2.465,6.54,-7.595,-161,-4,6.12,2.70,100.6,1],'北门 · 东侧折壁'],
  'return-nw':[[-2.465,6.54,-7.595,161,-4,6.12,2.70,100.6,1],'北门 · 西侧折壁'],
  'corridor-ne':[[4.53,6.51,-6.49,-166,-4,6.92,5.3,91,1],'回廊 · 东北转角'],
  'corridor-s':[[3.09,7.88,10.46,180,-3,8.94,3.7,117,1],'回廊 · 南壁残画'],
  'passage-w':[[-1.91,5.59,11.17,90,0,4.37,2.72,69,1],'南门洞 · 西壁'],
  'passage-e':[[1.91,5.59,11.17,-90,0,4.37,2.72,69,1],'南门洞 · 东壁']
}
const wallView=key=>Object.hasOwn(wallViews,key)
// These inspection cameras occupy the same space as the sculpture. Hide it
// only for those stations, keeping the 3D object present in section views.
// Exterior studies can see the lotus seat, but still use courtyard light.
const gateDetail=key=>key==='window-gate'||key==='back-gate'
const exteriorDoor=key=>gateDetail(key)||key==='gate'
const doorway=key=>key.startsWith('gate-')||key.startsWith('return-')
const isolateChamber=key=>key==='interior'||(wallView(key)&&!doorway(key))||cofferView(key)
let buddha,buddhaTask,buddhaScene,buddhaRetry=0
// Keep the sculpture outside L1 until the first view that needs it. A fast
// connection may decode after the tower has been submitted, while the GPU
// is still drawing. Explicit requests share the same promise and textures.
function loadBuddha(background=false){
  if(buddhaTask)return buddhaTask
  const loader=new GLTFLoader(),imagesReady=embeddedJPEG(loader)
  return buddhaTask=fetch('assets/buddha.glb?v=25',{priority:background?'low':'auto'})
    .then(res=>{
      if(!res.ok)throw Error('无法读取佛像 '+res.status)
      return res.arrayBuffer()
    })
    .then(bytes=>loader.parseAsync(bytes,''))
    .then(async gltf=>{
      await imagesReady()
      buddhaScene=gltf.scene
      if(ready&&(background||needsBuddha()))mountBuddha(buddhaScene,background)
      return buddhaScene
    })
    .catch(err=>{
      buddhaTask=null;buddhaRetry=background&&!section?0:performance.now()+8000
      if(ready&&section)requestDraw(false,true)
      console.warn('无法读取首层佛像',err)
      return null
    })
}
let overviewMbps=0,staged=false,staging=false,statueMaps,chainLink
// The transparent distant silhouette never needs the iron link shader.
// Acquire the real layout on intent or during idle statue staging. Keep
// the fallback in draw for a direct cut or an interrupted warm-up.
function prepareChain(){
  if(!chainStudy||chainLink||clay||!ready||!renderer.extensions.has('KHR_parallel_shader_compile'))return
  // Three builds the cache key *before* onBeforeCompile. A front-side
  // warm-up misses the double-sided cut, causing a synchronous link after
  // most of the shadow and colour commands are already in the queue.
  const mesh=chainStudy,material=mesh.material,side=material.side
  material.side=T.DoubleSide
  try{
    chainLink=renderer.compileAsync(mesh,cam,world).then(()=>{
      if(chainStudy)renderer.properties.get(material).currentProgram?.getUniforms()
    }).catch(()=>{chainLink=null})
  }finally{material.side=side}
}
function anticipateSection(){
  const link=navigator.connection
  // The statue contains 40 megapixels. Do not speculate on metered, slow
  // or low-memory devices. Without capability hints, wait for intent.
  if(buddhaTask||!(navigator.deviceMemory>=8)||!link||link.saveData||
     link.type==='cellular'||link.effectiveType!=='4g'||overviewMbps<12)return
  const start=()=>{
    if(!ready||buddhaTask||!autoView||flight||rotating||document.hidden||
       $('modal').open||!stream.quiet()||!entries[1].shown||clay)return
    loadBuddha(true)
  }
  if(window.requestIdleCallback)requestIdleCallback(start)
  else setTimeout(start,250)
}
async function mountBuddha(scene,background=false){
  if(!scene||buddha||staging)return
  if(staged){if(needsBuddha())attachStatue(scene);return}
  staging=true
  try{
    if(!statueMaps){
      statueMaps=new Set()
      for(const mesh of prepareMaterials(scene,{keepClayColors:false,sectionable:false})){
        mesh.updateMatrix()
        collectMaps(mesh.material,statueMaps)
      }
    }
    if(!ready){attachStatue(scene);return}
    // Upload one atlas per idle GPU interval. Stop speculative work on
    // navigation; foreground entry can resume at the first missing map.
    const idle=()=>!flight&&stream.quiet()&&(!pending&&!rotating||needsBuddha())&&stream.available()
    const allowed=()=>ready&&(needsBuddha()||background&&autoView&&!clay&&!rotating&&!flight&&!document.hidden)
    const tick=()=>new Promise(requestAnimationFrame)
    if(!allowed())return
    // Submit the links before the atlas transfers. No glFinish or other
    // synchronous status check while a previous frame is in flight.
    prepareChain()
    const programs=!clay&&renderer.extensions.has('KHR_parallel_shader_compile')
      ? renderer.compileAsync(scene,cam,world).catch(()=>null) : null
    while(statueMaps.size){
      await tick()
      if(!allowed())return
      if(!idle())continue
      const map=statueMaps.values().next().value
      renderer.initTexture(map)
      statueMaps.delete(map)
      stream.drawn()
      renderer.getContext().flush()
    }
    const compiled=programs&&await programs
    while(!idle()){
      if(!allowed())return
      await tick()
    }
    if(!allowed())return
    if(compiled){
      const materials=new Set()
      scene.traverse(m=>{if(m.isMesh)materials.add(m.material)})
      await batches(materials,m=>renderer.properties.get(m).currentProgram?.getUniforms())
    }
    staged=true
    if(needsBuddha())attachStatue(scene)
  }catch(error){
    console.warn('佛像预加载未完成',error)
    if(!buddha&&(!ready||needsBuddha()))attachStatue(scene)
  }finally{staging=false}
}
function attachStatue(scene){
  // Attach only after createStream has indexed the tower's own buffers.
  // L1 owns the sculpture elevation and layer visibility at every cut.
  entries.find(e=>e.i===1).nodes[0].add(scene)
  buddha=scene
  buddha.visible=!isolateChamber(preset)
  matStates();requestDraw(true)
}
// The 11 MB sculpture is invisible in the exterior overview. Free orbit can
// also approach the hall, including through a doorway from an elevation.
function needsBuddha(){
  if(isolateChamber(preset)||!entries.find(e=>e.i===1).shown)return false
  if(section||spread||buddhaView(preset)||doorway(preset)||exteriorDoor(preset))return true
  if(entries.every(e=>!e.shown||e.i<=1))return true
  if(autoView||!cam)return false
  const span=2*(cam===persp?controls.getDistance():1)/cam.projectionMatrix.elements[5]
  return (span<34&&controls.target.y<18)||(cam===persp&&cam.position.y<17&&Math.hypot(cam.position.x,cam.position.z)<20)
}
function syncBuddha(){
  const visible=!isolateChamber(preset)
  if(buddha){
    if(buddha.visible!==visible){buddha.visible=visible;requestDraw(true)}
  }else if(needsBuddha()){
    if(buddhaScene)mountBuddha(buddhaScene)
    else if(!buddhaTask&&performance.now()>buddhaRetry)loadBuddha()
  }
}
const paintViews={
  'mural-porch':['副阶','副阶 · 东面褪彩'],
  'mural-low':['一层','一层 · 东面白龙'],
  'mural-two':['二层','二层 · 南面金龙'],
  mural:['栱眼壁','三层 · 西南面朱龙'],
  'mural-se':['赭黄龙','三层 · 东南面黄龙'],
  'mural-four':['四层','四层 · 东南面朱龙'],
  'mural-high':['五层','五层 · 东面残彩'],
  'mural-sw':['西南面','五层 · 西南面灰底龙纹'],
  paint:['旧漆','二层 · 木构旧漆']
}
const headPlates=Object.fromEntries(Object.values(windowHeads).map(([plate,key])=>[key,plate]))
const windowViews={
  'window-gate':['南门','一层 · 南面板门'],
  'back-gate':['北门','一层 · 北面板门'],
  window:['窗棂','二层 · 南面次间'],
  'window-north':['北门','二层 · 北面半开'],
  'window-waist':['腰板','二层南面 · 绦环板与裙板'],
  'window-head2':['二层窗头','二层南面 · 西次间'],
  'window-head':['三层窗头','三层东南面 · 上绦环板'],
  'window-head4':['四层窗头','四层南面 · 西次间'],
  'window-head5':['五层窗头','五层东面 · 北次间'],
  'window-door':['明间','三层 · 西面明间'],
  'window-south4':['门侧题字','四层南面 · 门侧题字'],
  'window-side':['斜面','四层 · 东南四扇'],
  'window-west4':['七行','四层 · 西面次间'],
  'window-top':['五层','五层 · 东面次间'],
  'window-west':['西门','五层 · 西面明间'],
  'window-sw':['西南','五层 · 西南四扇']
}
const roofViews={
  tile:['瓦面','五层 · 瓦面'],
  channel:['板瓦','五层 · 板瓦弧槽与搭接'],
  mouth:['瓦口','五层 · 瓦当与滴水'],
  kiln0:['副阶瓦面','副阶 · 筒瓦与雨蚀带'],
  kiln1:['一层瓦面','一层 · 板瓦搭接'],
  kiln2:['二层瓦面','二层 · 瓦鼻与暗缝'],
  kiln3:['三层瓦面','三层 · 筒瓦烧色'],
  kiln4:['四层瓦面','四层 · 瓦肩与灰斑'],
  kiln:['五层瓦面','五层 · 筒瓦搭接与灰缝'],
  ...Object.fromEntries(Object.values(hipStudies).map(v=>[v.key,v.labels])),
  courses:['灰砖横缝','三层 · 筒瓦与灰砖交接'],
  rim:['瓦口侧看','二层 · 瓦当外圈与滴水折边'],
  drip:['滴水','副阶 · 滴水瓦与瓦当近景'],
  petals:['花瓣滴水','二层 · 东南面滴水与飞椽'],
  ...edgeViews,
  'se-hip':['东南角','二层 · 东南面与东面交角'],
  'west-porch':['西檐','副阶 · 西面中段瓦垄'],
  'nw-high':['西北檐','四层 · 西北面瓦当与缺口'],
  'ne-tile':['东北檐','二层 · 东北面与东面交角'],
  'sw-tile':['西南檐','三层 · 西南面与南面交角'],
  'nw-tile':['角瓦','二层 · 西北面与北面交角'],
  'hip-porch':['副阶脊','副阶 · 脊端叠瓦'],
  'hip-one':['一层脊','一层 · 压顶与长颈兽'],
  'hip-beast':['角兽','二层 · 脊兽与套兽'],
  'hip-head':['脊兽','二层 · 脊兽特写'],
  'hip-mask':['套兽','二层 · 角梁套兽特写'],
  'hip-three':['三层脊','三层 · 脊侧叠瓦与兽座'],
  'hip-ridge':['垂脊','四层 · 垂脊'],
  ...Object.fromEntries(['副阶','一层','二层','三层','四层','五层'].map((label,i)=>[
    terminalKey(i),[label+'翼角正视',label+' · '+['南面东端','东面南端','东面南端','南面西端','南面东端','西北面西端'][i]+'翼角与双铎']
  ])),
  'hip-low':['卷尾','四层 · 南檐西端短颈脊兽'],
  'hip-four-east':['短吻','四层 · 东檐南端套兽'],
  'hip-five':['五层脊','五层 · 圆封头与牵链'],
  'hip-glaze':['青釉','五层 · 西檐南端套兽']
}
const stoneViews={
  stone:['台基','上台 · 踏道与条石'],
  'brick-skirt':['砖裙','东北面 · 青灰砖裙与方孔'],
  'brick-gate':['门侧','北门 · 砖裙与贴地孔'],
  'stone-stairs':['踏道','东上月台 · 踏步与垂带'],
  'stone-west':['铺地','西上月台 · 铺石与踏道'],
  'stone-south':['两级','南月台 · 两级石作'],
  'stone-turn':['包角','东下月台 · 压顶与转角石'],
  'stone-dress':['凿痕','八角台 · 石面与灰缝'],
  'stone-east':['毛石','东月台 · 条石与毛石'],
  'stone-se':['条石','东南面 · 上下两台'],
  'stone-panel':['嵌石','南月台 · 碑框与条石'],
  plinth:['柱础','副阶 · 东南檐柱础'],
  'plinth-corner':['角柱','副阶 · 角柱础'],
  'plinth-gate':['门柱','南门 · 柱础与门槛'],
  lion:['角石','上台 · 狮头角石'],
  'lion-head':['狮头','上台 · 狮头特写'],
  'lion-side':['斜看','上台 · 角石斜看'],
  'lion-worn':['东北','上台 · 东北角伏狮'],
  'lion-terrace':['南台','南月台 · 狮头角石'],
  'lion-west':['西台','西月台 · 下沉角石']
}
const stoneView=key=>Object.hasOwn(stoneViews,key)
const stoneDetail=key=>stoneView(key)&&key!=='stone'
const roofView=key=>Object.hasOwn(roofViews,key)
const roofDetail=key=>roofView(key)&&key!=='tile'
const materialView=key=>key==='tablet'||Object.hasOwn(paintViews,key)||Object.hasOwn(windowViews,key)||Object.hasOwn(groups.wood,key)||roofView(key)||stoneView(key)||!!inscription(key)
// Keep the measured detail cameras addressable from the album, notes
// and shared links. In the dock, highlight their representative view.
const nearStudies={
  grain:'corner',corner4:'corner',corner5:'corner','east-eave':'near',
  'dou-pair':'infill','dou-seat':'infill','wing-joint':'corner','ang-grain':'corner',
  'hip-seat':'corner','hip-third':'corner','west-grille':'backbeam',
  'infill-wall':'backbeam','eave-wall':'backbeam',wall3:'backbeam',wall4:'backbeam',wall5:'backbeam',
  'seat-south':'seat5',tier5:'seat5'
}
const nearKey=key=>Object.hasOwn(nearStudies,key)?nearStudies[key]:key
const category=name=>bellView(name)?'top':wallView(name)||cofferView(name)||buddhaView(name)?'section':materialView(name)?'wood':Object.keys(groups).find(g=>Object.hasOwn(groups[g],nearKey(name)))
const steleView=key=>key==='stele'||key==='tablet'||inscription(key)?.kind==='stele'
const framedDetail=key=>gateDetail(key)||key==='roof'||key==='finial'||key==='ironwork'||key==='lotus'||bellView(key)||cofferView(key)||buddhaView(key)||steleView(key)||!!inscription(key)||roofDetail(key)||stoneDetail(key)
const frameView=key=>Object.hasOwn(groups.frame,key)
const muralView=key=>key!=='paint'&&Object.hasOwn(paintViews,key)
const bearingView=key=>key==='dou-seat'||key==='dou-pair'
const studyView=key=>bearingView(key)||key==='wing-joint'||key==='ang-grain'||key==='hip-seat'||key==='hip-third'||key==='west-grille'||key==='seat-south'||key==='ironwork'||key==='lotus'||Object.hasOwn(infillPhotos,key)||key==='rail'||key==='grain'||key==='east-eave'||key==='corner4'||key==='corner5'||bellView(key)||materialView(key)||frameView(key)||wallView(key)||cofferView(key)||buddhaView(key)
const hipPhotos={
  'hip-porch':'nw-porch','hip-one':'nw-first','hip-beast':'nw-second',
  'hip-head':'nw-second','hip-three':'nw3','hip-low':'nw4','hip-ridge':'nw4','hip-five':'nw5'
}
const hipDetails=Object.fromEntries(Object.entries(hipStudies).map(([id,v])=>[v.key,id]))
const infillPhotos={'infill-wall':'porch','eave-wall':'e1',backbeam:bracketPhotos.backbeam[0],wall3:'c3',wall4:'wing4',wall5:'e5'}
const studyPhotos={
  kiln0:'no0',kiln1:'so1',kiln2:'so2',kiln3:'so3',kiln4:'so4',kiln:'roofseat',lotus:'roofseat',ironwork:'ironwork',finial:'ironwork',seat5:'e5',tier5:'e5','brick-skirt':'side','brick-gate':'north',corner4:'wing4',corner5:'wing5',...edgePhotos,courses:'so3',rim:'so2',petals:'petals','se-hip':'se2','west-porch':'we0','nw-high':'nw4','ne-tile':'ne2','sw-tile':'sw3','nw-tile':'nw2',frame:'porch',shoulder:'porch',aisle:'porch',beam:'beam',joint:'corner',grain:'corner',rail:'railphoto','east-eave':'e1'}
const angles={main:[-27,9],south:[0,0],north:[180,0],east:[90,0],west:[-90,0],top:[-30,40],section:[0,0]}
const details={
  ...bellCameras,
  ...edgeCameras,
  ...Object.fromEntries(Object.values(hipStudies).map(v=>[v.key,v.camera])),
  courses:[.13,33.36,10.92,10,2,1.12,1.82,23,3],
  rim:[.11,22.785,14.62,-27,8,.461,.84,25,2],
  petals:[14.036,22.742,6.888,70.18,-20.21,.68,1.09,9,2],
  // subject x,y,z, bearing and elevation, frame height and width at subject, fov, related group
  gate:[0,6.4,14.3,8,2,8.2,13,35,1],
  balcony:[-.2,18.5,11.85,-28,8,6.1,9.1,32,2],
  rail:[-7.69,27.59,9.46,-13,-10,2.03,2.16,24,3],
  roof:[0,52.9,0,-27,26,27.8,30,30,5],
  kiln0:[-.23,9.765,-16.755,187,26,1.82,2.18,34,1],
  kiln1:[.23,14.53,14.445,7,26,1.82,2.18,34,1],
  kiln2:[.23,23.29,13.56,7,26,1.82,2.18,34,2],
  kiln3:[.23,32.02,12.745,7,26,1.82,2.18,34,3],
  kiln4:[.23,40.34,11.965,7,26,1.82,2.18,34,4],
  channel:[.36,51.55,5.69,-8,11,.91,1.42,20,5],
  kiln:[0,49.83,7.42,6,20,2.13,2.75,26,5],
  lotus:[0,54.86,0,-38,2,5.15,4.92,23,6],
  'infill-wall':[15.05,8.99,1.11,89,-10,1.81,3.1,23,1],
  'eave-wall':[11.61,13.49,1.133,95,-15,2.07,3.2,23,1],
  wall3:[-2.98,30.93,10.71,-12,-9,2.15,3.44,18,3],
  wall4:[5.39,39.66,9.16,35,-9,2.14,3.15,18,4],
  wall5:[9.74,47.22,2.71,85,-11,1.72,2.95,20,5],
  'seat-south':[0,42.56,9.9,0,-6,2.12,7.9,17,5],
  backbeam:[-3.05,22.16,11.06,-9,-10,2.92,3.64,18,2],
  'brick-skirt':[10.638,4.094,-7.385,149,5,1.57,1.93,42,1],
  'brick-gate':[4.27,4.108,-12.744,182,4,1.75,2.18,42,1],
  ironwork:[0,58.53,0,5,-6.5,4.54,3.07,9,6],
  finial:[0,59.2,0,-26,3,14.6,11.5,25,6],
  near:[-2.16,21.88,12.08,-23,-22,4.75,6.25,36,2],
  infill:[0,21.89,12.15,7,-20,4.35,6.5,34,2],
  // Shared detail links, both under the existing infill stop. The
  // oblique sightline follows the underside of the right-hand seat.
  'dou-pair':[0,22.47,11.855,0,-14,1.14,1.85,30,2],
  'dou-seat':[.34379,22.515,11.867,-54.33,-22.48,.658,.835,24,2],
  // The same two sightlines as the frontal and side photographs.
  'wing-joint':[13.18,22.44,5.459,67.48,-17.11,1.82,1.97,12,2],
  'ang-grain':[-5.395,22.55,13.027,30.03,-13.89,1.53,1.88,12,2],
  'hip-seat':[12.369,17.658,4.069,92,-20,1.15,2.84,21.7,2],
  'hip-third':[11.883,26.436,3.868,92,-20,1.15,2.84,21.7,3],
  'west-grille':[-11.56,12.805,1.068,-90,-6,.846,1.54,34,1],
  corner4:[4.43,39.455,10.70,22.5,-22,2.62,4.9,17,4],
  corner5:[10.05,47.135,-4.18,93,-26,2.45,4.2,18,5],
  corner:[5,21.58,12.4,42,-18,6.8,8.4,32,2],
  'east-eave':[12.6,15.43,4.33,98.8,-27.88,7.6,8.5,14.32,1],
  soffit:[3.5,21.65,12.8,27,-16,8.9,8,32,2],
  frame:[15.24,8.10,2.23,74,-11,4.6,4,25,1],
  tier5:[10.53,43.225,-.85,90,-31,1.15,1.9,26,5],
  seat5:[9.83,42.83,0,90,-8,1.03,1.86,34,5],
  shoulder:[15.215,7.818,2.226,86,-3,.73,1.13,26,1],
  aisle:[15.05,7.62,2.23,199,-24,4.35,3.25,53,1],
  beam:[9.88,46.18,1.82,78,-16,3.7,3.5,21,5],
  joint:[11.6,21.52,4.84,66,-19,4.8,3.95,25,2],
  grain:[12.24,22.17,5.08,52,-15,1.55,1.73,23,2],
  wood:[-5.95,8.33,15.42,-34,-11,3.65,3,18,1],
  paint:[4.48,20.24,11.57,34,-12,4.7,3.5,24.35,2],
  'mural-porch':[15.0325,8.291,3.184,90,-5,1.19,2.51,42,1],
  'mural-low':[11.5775,12.809,-3.43,90,-5,1.32,2.81,43,1],
  'mural-two':[-3.32,21.552,11.047,0,-5,1.26,2.71,42,2],
  mural:[-9.791,30.310,5.347,-44,-5,1.23,2.58,42,3],
  'mural-se':[5.347,30.310,9.791,45,-5,1.23,2.58,42,3],
  'mural-four':[5.098,39.025,9.377,45,-5,1.23,2.56,42,4],
  'mural-high':[9.694,46.851,-2.899,90,-5,1.39,2.34,44,5],
  'mural-sw':[-4.805,46.851,8.905,-45,-5,1.39,2.34,44,5],
  'window-gate':[0,5.62,15.1,7,1,5.36,5.38,36,1],
  'back-gate':[0,5.58,-12.56,178,1,5.23,5.24,36,1],
  'window-west4':[-10.27,37.22,-3.048,-97,2.5,2.83,2.36,27,4],
  'window-west':[-9.70,45.2,0,-91,-3,2.84,3.52,29,5],
  'window-sw':[-6.86,45.15,6.86,-45,-3,2.7,3.59,30,5],
  window:[3.341,19.754,11.145,13,6,3.06,2.49,27,2],
  'window-waist':[3.123,19.23,11.19,14,6,.55,.62,32,2],
  'window-head2':[-3.35,20.452,11.11,-12,-7,1.62,.96,25,2],
  'window-head':[5.205,29.264,9.954,29,-8,.48,.62,24,3],
  'window-head4':[-3.06,38.008,10.27,13,-6,1.43,.84,25,4],
  'window-head5':[9.70,45.702,-2.916,87,-4,1.27,.83,25,5],
  'window-door':[-10.66,28.48,0,-81,7,3.42,4.28,29,3],
  'window-south4':[.07,37.23,10.36,10,-7,2.83,3.28,23,4],
  'window-side':[7.24,37.26,7.24,38,6,3.41,4.18,27,4],
  'window-north':[0,19.74,-11.09,168,4,3.57,4.32,30,2],
  'window-top':[9.675,45.1,-2.93,81,6,2.9,2.23,25,5],
  tile:[-3.35,47.87,11.27,-34,24,4.95,3.95,23,5],
  mouth:[0,47.446,12.45,-9,8,.88,1.32,24,5],
  drip:[0,9.277,17.91,14,24,.50,.72,22,1],
  'se-hip':[15.017,23.108,6.22,65,6,.79,1.45,23,2],
  'west-porch':[-17.947,9.32,-.2,-91,5,1.57,3.4,23,1],
  'nw-high':[-7.00,39.88,-11.61,-142,5,1.88,4.25,23,4],
  'ne-tile':[15.017,23.108,-6.22,119,7,.78,1.38,23,2],
  'sw-tile':[-5.851,31.73,14.126,-30,6,.78,1.38,23,3],
  'nw-tile':[-6.22,23.121,-15.017,-152,7,.76,1.16,23,2],
  'hip-porch':[-7.09,10.37,17.12,-99,9,1.68,2.24,23,1],
  'hip-one':[-6.02,15.00,14.53,-91,11,1.72,2.1,23,1],
  'hip-three':[-5.34,32.39,12.90,-96,8,1.84,2.5,23,3],
  'hip-four-east':[13.51,40.03,5.595,116,6,.49,.52,23,4],
  'hip-five':[-4.56,48.57,11.01,-62,13,1.38,2.33,25,5],
  'hip-glaze':[-12.856,47.789,5.327,-29,6,.51,.59,22,5],
  'hip-ridge':[-4.81,40.89,11.62,-78,20,4.32,4.78,29,4],
  'hip-beast':[-6.07,23.54,14.67,-69,9,2.28,1.91,25,2],
  'hip-head':[-5.892,24.198,14.224,-72,4,.54,.43,22,2],
  'hip-mask':[-6.369,22.938,15.243,-52,8,.455,.421,22,2],
  'hip-pair0':[7.43,9.73,17.94,22.5,-19,2.24,1.42,11,1],
  'hip-pair1':[15.59,14.25,6.46,67.5,-19,2.24,1.42,11,1],
  'hip-pair2':[14.88,23.00,6.16,67.5,-19,2.24,1.42,11,2],
  'hip-pair3':[-5.77,31.62,13.93,-22.5,-19,2.24,1.42,11,3],
  'hip-pair5':[-12.48,47.84,-5.17,-112.5,-19,2.24,1.42,11,5],
  'hip-pair':[5.43,40.10,13.17,22.9,-26,2.14,1.38,8,4],
  'hip-low':[-5.100,41.16,12.312,-91,6,.555,.485,23,4],
  stone:[-6.77,2.54,18.25,-29,9,4.22,3.6,21,0],
  'stone-stairs':[19.15,2.52,5.02,26,28,4.92,7.64,20,0],
  'stone-west':[-19.97,2.49,4.82,-21,29,5.9,9.35,19,0],
  'stone-south':[0,1.86,24.84,3,3,5.82,16.92,25,0],
  'stone-turn':[24.83,1.24,6.84,58,20,2.25,2.94,20,0],
  'stone-dress':[16.65,3.24,8.30,40,7,1.08,1.42,21,0],
  'stone-east':[23.6,.96,5.81,65,6,3.13,5.26,24,0],
  'stone-se':[18.84,1.85,12.41,66,3,6.65,7.78,22,0],
  'stone-panel':[2.69,2.57,24.06,13,4,2.85,4.42,22,0],
  plinth:[9.069,3.69,12.239,71,23,1.04,1.38,25,1],
  'plinth-corner':[6.241,3.69,15.067,-11,19,1.10,1.41,25,1],
  'plinth-gate':[2.241,3.70,15.12,15,24,1.04,1.27,25,1],
  lion:[7.36,3.73,17.77,22.5,35,1.26,1.36,23,0],
  'lion-head':[7.36,3.77,17.77,9,24,.62,.67,22,0],
  'lion-side':[7.36,3.73,17.77,72,26,1.27,1.50,24,0],
  'lion-worn':[17.59,3.69,-7.27,134,44,1.17,1.31,23,0],
  'lion-terrace':[4.64,3.523,23.99,45,32,1.22,1.38,23,0],
  'lion-west':[-23.06,3.262,3.58,-50,32,1.48,1.55,24,0],
  plaque:[0,21.35,12.88,0,-4,2.86,4.39,22,2],
  stele:[3.96,4.9475,13.53,4,1.5,3.95,2.32,34,0],
  tablet:[-4.535,4.708,13.53,-4,1.5,3.32,2.4,31,0],
  interior:[-.4,12.9,0,-12,-57,12,12,78,1]
}
for(const [key,item] of Object.entries(inscriptions))details[key]=item.view
for(const [key,[view]] of Object.entries({...wallViews,...cofferViews,...buddhaViews}))details[key]=view
const choices=$('choices'),choiceItems=$('choiceItems'),choiceSides=$('choiceSides')
const choiceGroups={buddha:'首层释迦坐像',coffer:'首层藻井',wall:'首层内壁',paint:'栱眼壁与旧漆',window:'门窗与格扇',tile:'瓦面与檐角',stone:'台基与石作',plaque:'匾额',stele:'碑刻'}
const sides=['南面','东南面','东面','北面','西面','西南面']
const storeyOrder=['副阶','门内','一层','二层','二层平座下','三层','四层','五层']
function viewpoints(key){
  const views={buddha:buddhaViews,coffer:cofferViews,wall:wallViews,paint:paintViews,window:windowViews,tile:roofViews,stone:stoneViews}[key]
  const options=views?Object.entries(views).map(([k,[,title]])=>[k,title]):
    Object.entries(inscriptions).filter(([,o])=>o.kind===key).map(([k,o])=>[k,o.title])
  if(key==='stele')options.unshift(['stele','南廊 · 东侧两碑'],['tablet','南廊 · 西侧两碑'])
  return options.map(([value,title])=>{
    const label=value==='plaque-ni'?'北面门内 · 横匾':value==='plaque-n3'?'北面三层 · 横匾':title
    const side=key==='plaque'?sides.find(s=>label.startsWith(s)):''
    const [where,name]=label.slice(side.length).split(' · ')
    return {value,title,side,where,name}
  })
}
const choiceLists=Object.fromEntries(Object.keys(choiceGroups).map(k=>[k,viewpoints(k)]))
choiceLists.plaque.sort((a,b)=>storeyOrder.indexOf(a.where)-storeyOrder.indexOf(b.where))
let choiceAnchor=null
function closeChoices(restore=false){
  if(!choiceAnchor)return
  const anchor=choiceAnchor
  choiceAnchor=null
  choices.hidden=true
  anchor.setAttribute('aria-expanded','false')
  if(restore)anchor.focus({preventScroll:true})
}
function placeChoices(){
  if(!choiceAnchor)return
  const rect=choiceAnchor.getBoundingClientRect(),centre=rect.left+rect.width/2
  const x=Math.max(10,Math.min(centre-choices.offsetWidth/2,innerWidth-choices.offsetWidth-10))
  choices.style.left=x+'px'
  choices.style.setProperty('--tip',centre-x+'px')
  choices.style.bottom=(innerHeight-rect.top+11)+'px'
  const upperEdge=Math.min($('tools').getBoundingClientRect().bottom+10,Math.max(10,rect.top-160))
  choices.style.maxHeight=Math.max(0,rect.top-upperEdge-11)+'px'
}
function openChoices(anchor){
  if(choiceAnchor===anchor){closeChoices(true);return}
  closeChoices();panel();spin(false)
  choiceAnchor=anchor
  const key=anchor.dataset.key,options=choiceLists[key]
  anchor.setAttribute('aria-expanded','true')
  choices.setAttribute('aria-label','选择'+choiceGroups[key])
  choices.dataset.kind=key
  choiceSides.hidden=key!=='plaque'
  choiceSides.replaceChildren()
  $('choiceTitle').textContent=choiceGroups[key]
  $('choiceTitle').hidden=key==='plaque'
  function show(side){
    for(const el of choiceSides.children)setPressed(el,el.textContent===side)
    choiceItems.replaceChildren()
    for(const {value,title,where,name} of options.filter(o=>o.side===side)){
      const option=document.createElement('button')
      option.dataset.value=value
      option.setAttribute('aria-label',title)
      option.setAttribute('aria-pressed',String(value===preset))
      const label=document.createElement('small')
      label.textContent=where
      option.append(label,name)
      option.onclick=()=>{
        closeChoices()
        selectPreset(value)
        $('angles').querySelector('[data-key="'+key+'"]').focus({preventScroll:true})
      }
      choiceItems.append(option)
    }
    choiceItems.scrollTop=0
    choiceItems.querySelector('[aria-pressed=true]')?.scrollIntoView({block:'nearest'})
  }
  if(key==='plaque')for(const side of sides){
    const tab=document.createElement('button')
    tab.textContent=side
    tab.onclick=()=>show(side)
    choiceSides.append(tab)
  }
  choices.hidden=false
  placeChoices()
  show(options.find(o=>o.value===preset)?.side??(key==='plaque'?sides[0]:''))
  const selected=choiceItems.querySelector('[aria-pressed=true]')||choiceItems.firstChild
  selected.focus({preventScroll:true})
}
function bindChoices(){
  $('choiceClose').onclick=()=>closeChoices(true)
  const outside=e=>{
    if(choiceAnchor&&!choices.contains(e.target)&&!choiceAnchor.contains(e.target))closeChoices()
  }
  document.addEventListener('pointerdown',outside,true)
  document.addEventListener('focusin',outside)
  window.addEventListener('resize',placeChoices)
  choices.onkeydown=e=>{
    if(e.key==='Escape'){
      e.preventDefault();e.stopPropagation();closeChoices(true);return
    }
    const items=[...choiceItems.children],tabs=[...choiceSides.children]
    const i=items.indexOf(e.target),t=tabs.indexOf(e.target)
    const cols=getComputedStyle(choiceItems).gridTemplateColumns.split(' ').length
    const step={ArrowLeft:-1,ArrowRight:1,ArrowDown:cols,ArrowUp:-cols}
    let next
    if(e.key==='Home')next=(t<0?items:tabs).at(0)
    if(e.key==='End')next=(t<0?items:tabs).at(-1)
    if(i>=0&&Object.hasOwn(step,e.key)){
      next=items[i+step[e.key]]
      if(e.key==='ArrowUp'&&i<cols)next=choiceSides.querySelector('[aria-pressed=true]')||$('choiceClose')
    }
    if(e.target===$('choiceClose')&&e.key==='ArrowDown')next=items[0]
    if(t>=0){
      if(e.key==='ArrowDown')next=choiceItems.querySelector('[aria-pressed=true]')||items[0]
      if(e.key==='ArrowRight'||e.key==='ArrowLeft')next=tabs[(t+step[e.key]+tabs.length)%tabs.length]
    }
    if(next){e.preventDefault();next.focus()}
  }
}
function renderNav(){
  closeChoices()
  const caption=cofferView(preset)?'藻井图录':wallView(preset)?'壁画图录':(muralView(preset)||Object.hasOwn(windowViews,preset)&&!headPlates[preset]&&preset!=='window-south4')?'实景对照':'实景叠合'
  const alignment=$('alignment')
  alignment.title=caption
  alignment.setAttribute('aria-label',caption)
  alignment.querySelector('span').textContent=caption
  const group=category(preset),menu=$('angles')
  const bells=bellView(preset)
  alignment.hidden=bells
  const opts=bells?bellMenu(preset):groups[group]
  wind?.view(preset)
  if(group==='near'||category(location.hash.slice(1))==='near'||studyView(preset)||studyView(location.hash.slice(1))){
    const hash=preset==='main'?'':'#'+preset
    if(hash!==location.hash)history.replaceState(history.state,'',location.pathname+location.search+hash)
  }
  tabs.forEach(b=>active(b,b.dataset.preset===group))
  menu.hidden=group==='main'
  menu.replaceChildren()
  if(!menu.hidden)for(const [key,title] of Object.entries(opts)){
    const b=document.createElement('button')
    b.dataset.key=key
    b.textContent=title
    if(Object.hasOwn(choiceGroups,key)){
      const current=choiceLists[key].find(o=>o.value===preset)
      b.className='photo-choice'
      b.setAttribute('aria-haspopup','dialog')
      b.setAttribute('aria-controls','choices')
      b.setAttribute('aria-expanded','false')
      b.title=choiceGroups[key]+(current?' · '+current.title:'')
      b.setAttribute('aria-label',b.title)
      active(b,!!current)
      b.onclick=()=>openChoices(b)
      b.onkeydown=e=>{if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();openChoices(b)}}
    }else{
      active(b,nearKey(preset)===key || (bells && bellLevel(key)===bellLevel(preset) && !/-(close|mouth|leaf)$/.test(key)))
      b.onclick=()=>{
        selectPreset(key)
        menu.querySelector('[data-key="'+key+'"]').focus({preventScroll:true})
      }
    }
    menu.append(b)
  }
  menu.classList.toggle('bell-views',bells)
}
function layout(){
  const w=innerWidth,h=innerHeight,narrow=w<=595&&h>w,short=h<=580&&w>h
  let top=narrow?$('stack').getBoundingClientRect().bottom+10:short?12:w<885?$('brand').getBoundingClientRect().bottom+14:Math.max(22,h*.051)
  let bot=h-$('dock').getBoundingClientRect().top+(short?9:narrow?18:Math.max(17,h*.028))
  if(framedDetail(preset)||$('tools').getBoundingClientRect().left<w*.5+30){
    // Leave the full silhouette clear of the header and the lower controls.
    top=Math.max(top,$('brand').getBoundingClientRect().bottom+10,$('tools').getBoundingClientRect().bottom+10)
    if(narrow&&h>w*1.8)bot=Math.max(bot,h-$('orientation').getBoundingClientRect().top+6)
  }
  // On a phone the full-width section plinth must clear the compass.
  // Shift the view up into the gap beside the toolbar before scaling it.
  if(narrow&&elevations.has(preset)){
    const clearance=Math.max(0,h-$('orientation').getBoundingClientRect().top+6-bot)
    if($('stack').getBoundingClientRect().left>w*.5+12)
      top=Math.max($('brand').getBoundingClientRect().bottom+10,top-clearance)
    bot+=clearance
  }
  const side=short?48:narrow?13:w<=880?56:Math.max(76,w*.07)
  document.body.style.setProperty('--pt',top+'px');document.body.style.setProperty('--pb',bot+'px')
  const frame={top,bot,w:Math.max(w*.5,w-2*side),h:Math.max(h*.35,h-bot-top)}
  // The poster is a capture of this camera, including the shadow. The
  // opaque tower starts 12px below the transparent top at 1388px height.
  const ratio=Math.min(frame.w/1050,frame.h/1388)
  Object.assign($('poster').style,{left:(w*.5-832*ratio)+'px',top:(top+(frame.h-1388*ratio)/2-12*ratio)+'px',width:1664*ratio+'px',height:1480*ratio+'px'})
  frame.coverHeight=1388*ratio
  return frame
}
// Project into the space left beside (or above) the sun panel without
// changing the inspected point, zoom, orbit or the shadow camera.
function frameViewport(fit){
  guidesDirty=true
  let x=width/2,y=details[preset]&&!framedDetail(preset)?height/2:(height+fit.top-fit.bot)/2
  let scale=1
  let skyWidth=width,skyHeight=height
  elevationLimit=width-225
  if(!$('sunPanel').hidden){
    const panel=$('float').getBoundingClientRect()
    if(matchMedia('(max-width:880px) and (orientation:portrait)').matches){
      const head=$('brand').getBoundingClientRect().bottom+10
      const free=Math.max(48,panel.top-head-12)
      skyHeight=panel.top
      y=head+free*.5
      scale=Math.min(1,free/(details[preset]?height*.68:fit.coverHeight))
    }else{
      // Reserve the whole text beyond each elevation leader.
      skyWidth=panel.left
      elevationLimit=panel.left-160
      const edge=panel.left-15
      const half=Math.min(width*.5,details[preset]?width*.32:fit.coverHeight*.41)
      x=Math.max(edge/2,Math.min(x,edge-half))
      scale=Math.min(1,edge/(2*half))
    }
  }
  moonViewport(skyWidth,skyHeight,x)
  const w=width*scale,h=height*scale
  cam.setViewOffset(w,h,w/2-x,h/2-y,width,height)
}
function choose(camera){
  if(cam===camera)return
  controls?.dispose()
  cam=camera
  controls=new OrbitControls(cam,ui.canvas)
  controls.zoomToCursor=true;controls.screenSpacePanning=true
  controls.minDistance=.55;controls.maxDistance=650;controls.maxZoom=50;controls.minZoom=.27
  controls.rotateSpeed=.73;controls.panSpeed=.9
  controls.addEventListener('start',()=>{
    if(transition){
      transition.skipTransition();transition=null
      requestDraw()
    }
    cutPending=false
    if(flight){flight=null;stream.motion();requestDraw()}
    spin(false);autoView=false
  })
  controls.addEventListener('change',()=>{if(!changing){stats?.motion();autoView=false;stream.motion();requestDraw()}})
}
function focusCamera(animate=false,retargetAt){
  flight=null;changing=true
  const old=cam
  const from=old&&animate&&!reducedMotion.matches?snapshot(cam,controls.target):null
  const detail=details[preset],visible=entries.filter(e=>e.shown)
  const fit=layout(),elevation=elevations.has(preset)
  choose(elevation?ortho:persp)
  controls.minDistance=stoneDetail(preset) ? .19 : roofDetail(preset)||bellView(preset) ? .24 : .55
  const bounds=new T.Box3()
  for(const e of visible)bounds.union(e.bounds)
  let center=bounds.getCenter(vec())
  center.x=center.z=0
  const [yaw,pitch]=(angles[preset]||detail.slice(3,5)).map(rad)
  const forward=vec(Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),Math.cos(yaw)*Math.cos(pitch))
  const side=axis.clone().cross(forward).normalize(),up=forward.clone().cross(side)
  cam.zoom=1
  let dist
  if(detail){
    center=vec(...detail.slice(0,3))
    cam.fov=detail[7]
    let sceneSpan=Math.max(detail[5],detail[6]*height/width)
    if(inscription(preset)?.kind==='plaque'&&width>595){
      // Leave both ends of the inscription clear of the right-hand toolbar.
      const freeWidth=Math.max(.5*width,2*$('stack').getBoundingClientRect().left-width-32)
      sceneSpan=Math.max(sceneSpan,detail[6]*.89*height/freeWidth)
    }
    if(inscription(preset)?.kind==='plaque')sceneSpan=Math.max(sceneSpan,detail[5]*.71*height/fit.h)
    if(roofDetail(preset)||bellView(preset)||stoneDetail(preset))sceneSpan=Math.max(sceneSpan,detail[5]*.77*height/fit.h)
    // Keep the entire frame, down to the sill, clear of the navigation.
    if(gateDetail(preset))sceneSpan=Math.max(sceneSpan,4.36*height/fit.h)
    if(steleView(preset)){
      const fullHeight=inscription(preset)?detail[5]*.74:preset==='stele'?2.92:2.44
      sceneSpan=Math.max(sceneSpan,fullHeight*height/fit.h)
    }
    if(preset==='roof'||preset==='finial'||preset==='ironwork')sceneSpan=Math.max(detail[5]*height/fit.h,detail[6]*height/fit.w)
    if(preset==='coffer')sceneSpan=Math.max(sceneSpan,10.1*height/fit.h)
    if(buddhaView(preset))sceneSpan=Math.max(sceneSpan,detail[5]*.93*height/fit.h,detail[6]*height/fit.w)
    dist=sceneSpan/(2*Math.tan(rad(cam.fov/2)))
    if(studyView(preset)){
      // Preserve the viewing direction and distance when a phone rotates.
      dist=detail[5]/(2*Math.tan(rad(cam.fov/2)))
      cam.fov=T.MathUtils.radToDeg(2*Math.atan(sceneSpan/(2*dist)))
    }
    if(preset==='interior')dist=Math.min(dist,10.25)
  }else{
    const points=boxes.filter(p=>p.entry.shown)
    if(elevation){
      let half=0
      for(const {point:p} of points)half=Math.max(half,Math.abs(p.dot(side))*height/fit.w,Math.abs(p.y-center.y)*height/fit.h)
      Object.assign(cam,{left:-half*width/height,right:half*width/height,bottom:-half,top:half})
      dist=160
    }else{
      cam.fov=preset==='top'?25:18
      if(preset==='main'&&!spread&&visible.length===entries.length){
        // Keep the same perspective as the 18° cover capture when width
        // limits the tower. Move the frame edges, not the camera, on phones.
        const lens=1664/1394.95
        cam.fov=T.MathUtils.radToDeg(2*Math.atan(Math.tan(rad(9))*height/(fit.coverHeight*lens)))
      }
      const k=height/Math.tan(rad(cam.fov*.5)),delta=vec()
      for(let step=0;step<5;step++){
        dist=-Infinity
        for(const {point} of points){
          delta.subVectors(point,center)
          dist=Math.max(dist,delta.dot(forward)+k*Math.max(Math.abs(delta.dot(up))/fit.h,Math.abs(delta.dot(side))/fit.w))
        }
        let lo=Infinity,hi=-Infinity
        for(const {point} of points){
          delta.subVectors(point,center)
          const y=delta.dot(up)/(dist-delta.dot(forward))
          lo=Math.min(lo,y);hi=Math.max(hi,y)
        }
        center.addScaledVector(up,(hi+lo)*.5*dist)
      }
    }
  }
  frameViewport(fit)
  cam.position.copy(center).addScaledVector(forward,dist)
  controls.target.copy(center)
  cam.updateProjectionMatrix();controls.update()
  if(from&&old===cam){
    const to=snapshot(cam,center)
    const move=travel(cam,controls.target,from,to,retargetAt)
    if(move){
      const end=cam.clone()
      if(detail){
        const nearest=clipDepth(end)
        stream.preload(end,{...options(end,to.orbit.radius,nearest),level:detail[8],ceiling:cofferView(preset)})
      }
      cam.position.setFromSpherical(from.orbit).add(from.target)
      controls.target.copy(from.target)
      Object.assign(cam.view,from.view)
      if(cam===persp)cam.fov=T.MathUtils.radToDeg(2*Math.atan(from.half/from.orbit.radius))
      else Object.assign(cam,{top:from.half,bottom:-from.half,left:-from.half*width/height,right:from.half*width/height})
      cam.updateProjectionMatrix();controls.update()
      // Do not accumulate interpolation errors in the final inspection pose.
      flight=time=>{
        if(!move(time))return
        cam.copy(end)
        controls.target.copy(center)
        flight=null
      }
    }
  }
  changing=false;autoView=true
  document.body.dataset.detail='refining'
  requestDraw()
}
// Reuse one depth map. A whole-building shadow bias would detach the
// ends of rafters and brackets from their supporting timbers by centimetres.
const localSunCenter=new T.Vector3()
let shadowRadius=0
function detailShadows(){
  const timber=preset==='rail'||frameView(preset)||Object.hasOwn(groups.near,nearKey(preset))||preset==='wood'||roofView(preset)
  const masonry=stoneView(preset)
  const facade=preset==='gate'||preset==='balcony'||Object.hasOwn(windowViews,preset)
  const span=!flight&&cam===persp
    ?controls.getDistance()*Math.tan(rad(cam.fov/2))*Math.max(1,cam.aspect):Infinity
  const r=timber&&span<5.2?9.5:masonry&&span<4.2?6.65:bellView(preset)&&span<1.72?3.85:facade&&span<8.5?14:0
  if(!r&&!shadowRadius)return
  if(r===shadowRadius&&!renderer.shadowMap.needsUpdate&&localSunCenter.distanceToSquared(controls.target)<.16)return
  const lens=sun.shadow.camera
  if(r){
    localSunCenter.copy(controls.target)
    // Express the point of interest in light-camera space. Keep the sun's
    // direction/target unchanged, including in the exploded view.
    const axis=sun.position.clone().sub(sun.target.position).normalize()
    const right=new T.Vector3().crossVectors(lens.up,axis).normalize()
    const up=new T.Vector3().crossVectors(axis,right)
    const delta=localSunCenter.clone().sub(sun.position)
    const x=delta.dot(right),y=delta.dot(up)
    Object.assign(lens,{left:x-r,right:x+r,bottom:y-r,top:y+r})
    sun.shadow.normalBias=facade ? .009 : timber ? .005 : .0026
    sun.shadow.bias=facade ? -.000024 : timber ? -.000015 : -.000009
  }else{
    Object.assign(lens,{left:-40,right:40,bottom:-48,top:53})
    sun.shadow.normalBias=.042
    sun.shadow.bias=-.000094
  }
  shadowRadius=r
  lens.updateProjectionMatrix()
  renderer.shadowMap.needsUpdate=true
}
function requestDraw(shadow=false,refine=false){
  if(!renderer)return
  if(!refine)dissolve?.cancel()
  if(shadow)renderer.shadowMap.needsUpdate=true
  if(!pending)pending=requestAnimationFrame(draw)
}
// Identical clipping for the predicted destination and its first real draw.
// Near is part of the occlusion cache key, even at an identical bearing.
const clipDirection=vec()
function clipDepth(camera){
  const direction=camera.getWorldDirection(clipDirection),d=camera.position.dot(direction)
  let near=Infinity
  for(const sample of boxes)if(sample.entry.shown)near=Math.min(near,sample.point.dot(direction)-d)
  camera.near=Math.max(.03,near*.37)
  camera.far=Math.max(250,camera.position.length()+170)
  camera.updateProjectionMatrix()
  return near
}
function draw(time){
  pending=0
  if(!cam||!ready)return
  // A comparison link can open before the model loads. Keep the poster
  // behind it until the user actually needs the first WebGL frame.
  if($('modal').open&&(document.body.dataset.ready==='true'||$('modal').querySelector('.folio-alignment')))return
  // Submit only the most recent input when the GPU catches up. Never block
  // the main thread waiting for an old camera position to finish rendering.
  const gesture=!stream.quiet()&&!cutPending&&!flight&&!rotating&&!section&&!renderer.shadowMap.needsUpdate
  if(!stream.available(gesture)){requestDraw(false,true);return}
  // Cross-fade discontinuous changes such as an exterior-to-interior cut.
  // Capture only on request, never read back the WebGL surface on orbit.
  if(cutPending){
    cutPending=false
    if(!flight&&!rotating&&!reducedMotion.matches&&document.startViewTransition){
      const change=transition=document.startViewTransition(()=>{
        if(transition===change&&!pending)draw(performance.now())
      })
      // Skipping the capture (another tap or a viewport change) rejects
      // ready even when the new camera was successfully installed.
      change.ready.catch(()=>{})
      change.finished.then(()=>{if(transition===change)transition=null})
      return
    }
  }
  const elapsed=Math.max(0,Math.min(100,time-prevTime))
  prevTime=time
  if(flight||rotating){
    changing=true
    if(flight)flight(time)
    else cam.position.sub(controls.target).applyAxisAngle(axis,-elapsed*.000115).add(controls.target)
    controls.update()
    changing=false
    if(flight||rotating)requestDraw()
  }
  lookSouth=cam===ortho&&Math.abs(cam.quaternion.x)+Math.abs(cam.quaternion.y)<.0001
  baseShadow.visible=castPlane.visible=entries[0].shown&&!section&&cam.position.y>ground+.01&&cam!==ortho
  const nearest=cam===persp?clipDepth(cam):1
  if(!flight&&stream.quiet()&&!buddha&&(!autoView||buddhaScene))syncBuddha()
  detailShadows()
  const inspect=section||spread>0||!entries[2].shown||isolateChamber(preset)||doorway(preset)||buddhaView(preset)
  chamber.expose(cam,inspect,buddha?.visible,clay||entries.some(e=>!e.shown))
  updateSection(cam,section)
  // The first cut replaces the transparent chain silhouette with actual
  // links. Resolve that program before drawing hundreds of opaque meshes.
  if(section&&!clay&&chainStudy){
    renderer.compile(chainStudy,cam,world)
    renderer.properties.get(chainStudy.material).currentProgram?.getUniforms()
    chainStudy=null
  }
  const detail=stream.update(cam,options(cam,controls.getDistance(),nearest))
  // The section mesh can be on screen before its independently decoded
  // sculpture. Don't announce full detail (or start idle animation) yet.
  const waiting=section&&!buddha&&needsBuddha()&&buddhaTask
  const status=waiting&&detail==='full'?'refining':detail
  if(renderer.shadowMap.needsUpdate)stream.shadowCasters(shadowRadius?sun:null,section?crop.constant:Infinity)
  const sounding=wind.frame(status)
  const restore=chains(cam,renderer.domElement.height,clay||section)
  stream.hideEmpty(!section&&!spread&&entries.every(e=>e.shown))
  try{renderer.render(world,cam)}finally{stream.restoreEmpty();restore?.()}
  stream.drawn(gesture&&status==='overview')
  stats?.frame(section,status,!!buddha?.visible)
  if(!waiting&&!flight&&!rotating&&!sounding&&stream.quiet())dissolve.present(status)
  if(document.body.dataset.detail!==status)document.body.dataset.detail=status
  // Photo overlays can defer the first render. Keep the status with the
  // poster until the first 3D frame, independent of later detail requests.
  if(!$('poster').hidden)requestAnimationFrame(()=>{
    if(!ready)return
    $('poster').hidden=$('loading').hidden=true
    if(status==='overview')anticipateSection()
  })
  // Wind, light and streamed texture updates normally leave all of the
  // projected UI in exactly the same place.
  if(!guidesDirty&&lastView.equals(cam.matrixWorld)&&lastLens.equals(cam.projectionMatrix))return
  const updateBounds=guidesDirty
  guidesDirty=false
  lastView.copy(cam.matrixWorld)
  lastLens.copy(cam.projectionMatrix)
  if(!$('points').hidden&&(updateBounds||!pinBounds))pinBounds={
    limit:$('dock').getBoundingClientRect().top-13,head:$('brand').getBoundingClientRect().bottom+12
  }
  const bearing=controls.getAzimuthalAngle()
  positionMoon(bearing)
  $('needle').setAttribute('transform','rotate('+T.MathUtils.radToDeg(bearing)+' 34 34)')
  const span=2*(cam===persp?controls.getDistance():1)/cam.projectionMatrix.elements[5]
  const meters=[.01,.02,.05,.1,.2,.5,1,2,5,10,20,50,100].filter(x=>x*height/span<=97).pop()||.01
  $('ticks').style.width=meters*height/span+'px'
  if($('length').textContent!==meters+' m')$('length').textContent=meters+' m'
  document.body.classList.toggle('focus',!!details[preset]||span<Math.min(52,1.07*(entries.at(-1).bounds.max.y-entries[0].bounds.min.y))&&!autoView)
  updateRuler()
  if(!$('points').hidden)placePins()
}
function resize(){
  scenery()
  const w=ui.main.clientWidth,h=ui.main.clientHeight
  if(w<=0||h<=0)return
  const old=width/height
  width=w;height=h
  if(!ready){layout();return}
  renderer.setDrawingBufferSize(width,height,Math.min(devicePixelRatio||1,2))
  if(autoView)focusCamera()
  else{
    if(cam===ortho){cam.left*=width/height/old;cam.right*=width/height/old}
    const fit=layout()
    frameViewport(fit)
    requestDraw()
  }
}
function spin(on){
  if(rotating===on)return
  rotating=on;active($('rotate'),on)
  if(on){flight=null;prevTime=performance.now();requestDraw()}
  else requestDraw()
}
// Keep photo studies in model coordinates (+X east, +Z south). Geographic
// azimuth is clockwise from north, so east of south = 180° − azimuth.
let resetSun
function setSun([bearing,altitude,power,cloud=0]=[38,30,100],night=0,moon=null){
  const grey=cloud/100
  // The two direct beams never overlap during the twilight changeover.
  // Reuse the shadow caster, including its close-up frustum and bias.
  const lunar=moon?moonlight(moon,altitude,grey):0
  const a=rad(lunar?180-moon.azimuth:bearing)
  const b=rad(lunar?Math.max(.01,moon.apparentAltitude):altitude)
  const smooth=T.MathUtils.smoothstep
  const glow=1-smooth(altitude,6,35)
  const diffuse=smooth(altitude,-9,11)
  const direct=power*.01*Math.sqrt(smooth(altitude,-.833,9))
  const lightX=118*Math.sin(a)*Math.cos(b),lightZ=118*Math.cos(a)*Math.cos(b)
  const lightY=sun.target.position.y+118*Math.sin(b)
  const changed=sun.position.x!==lightX||sun.position.z!==lightZ||sun.position.y!==lightY
  timberSky(grey)
  bellDaylight.value=.065+.935*diffuse+.09*lunar
  sun.position.set(lightX,lightY,lightZ)
  sun.color.setHex(0xffefda).lerp(new T.Color(0xffad63),glow).lerp(new T.Color(0xfff9ef),grey)
  if(lunar)sun.color.setHex(0xc4dbff).lerp(new T.Color(0xffdfae),1-smooth(moon.apparentAltitude,0,17))
  sun.intensity=(3.40-.69*glow)*direct*(1-.95*grey)+1.06*lunar
  sun.shadow.radius=(lunar?1.7:1.2)+grey
  sky.color.setHex(0xd6e8ff).lerp(new T.Color(0xf2f6ff),grey).lerp(new T.Color(0xa1c1ed),night)
  sky.groundColor.setHex(0xffecdb).lerp(new T.Color(0xdde4ee),grey*.68).lerp(new T.Color(0x8994b0),night)
  sky.intensity=(1.81-.21*glow)*diffuse*(1+.66*grey)+(.43+.14*lunar)*(1-diffuse)
  fill.color.setHex(0xfff4e3).lerp(new T.Color(0xffdfb1),glow).lerp(new T.Color(0xc6dcff),night)
  fill.intensity=(.48-.08*grey)*(1-.24*glow)*(1-night)
  castPlane.material.opacity=.164*direct*(1-.91*grey)+.235*lunar
  requestDraw(changed&&sun.intensity>0)
}
let shadowLayout=''
function syncLayers(){
  guidesDirty=true
  const count=entries.filter(e=>e.shown).length
  const extent=spread*3.15
  seatPorch(entries.find(e=>e.i===1).shown,extent)
  for(const e of entries){
    const delta=extent*e.i
    for(const n of e.nodes){
      n.visible=e.shown
      if(n.position.y!==delta){n.position.y=delta;n.updateMatrix()}
    }
    e.bounds.copy(e.initial).translate(vec(0,delta,0))
    e.check.checked=e.shown;e.check.disabled=count===1&&e.shown
    e.solo.textContent=count===1&&e.shown?'还原':'独显'
    e.solo.setAttribute('aria-label',count===1&&e.shown?'显示全部':'独显'+e.name)
    active(e.solo,count===1&&e.shown)
  }
  for(const p of boxes)p.point.y=p.baseY+extent*p.entry.i
  syncBuddha()
  const target=31+extent*3
  sun.position.y+=target-sun.target.position.y
  sun.target.position.y=target
  $('spread').value=Math.round(spread*100);$('spread').nextElementSibling.value=$('spread').value+'%'
  active($('clay'),clay);active($('cut'),section);$('offsetBox').hidden=!section
  $('offset').value=crop.constant;$('offset').nextElementSibling.value=crop.constant.toFixed(1)+' m'
  $('layers').classList.toggle('on',count<entries.length||spread>0||section||clay||!$('layerPanel').hidden&&!$('float').hidden)
  const next=[spread,section,crop.constant,...entries.map(e=>e.shown)].join('/')
  requestDraw(shadowLayout!==next)
  shadowLayout=next
}
function bindLayers(){
  for(const e of entries.slice().reverse()){
    const row=document.createElement('div')
    row.className='row'
    row.innerHTML='<label><input type="checkbox" checked>'+['台基与踏道','一层与副阶','二层与平座','三层与平座','四层与平座','五层与攒尖顶','塔刹与铁链'][e.i]+'</label><button>独显</button>'
    e.check=row.querySelector('input');e.solo=row.querySelector('button')
    e.check.onchange=()=>{e.shown=e.check.checked;syncLayers();if(autoView&&!details[preset])focusCamera()}
    e.solo.onclick=()=>{
      const all=e.shown&&entries.filter(i=>i.shown).length===1
      entries.forEach(item=>item.shown=all||item===e)
      if(details[preset]){preset='main';renderNav()}
      syncLayers();focusCamera()
      if(innerWidth<900)panel()
    }
    $('rows').appendChild(row)
  }
  $('all').onclick=()=>{entries.forEach(e=>e.shown=true);spread=0;syncLayers();focusCamera()}
  $('clay').onclick=()=>{clay=!clay;syncLayers();matStates()}
  $('cut').onclick=()=>{
    section=!section;crop.constant=0
    if(section){preset='section';entries.forEach(e=>e.shown=true);spread=0}
    else if(preset==='section')preset='south'
    renderNav();matStates();syncLayers();focusCamera()
  }
  $('offset').oninput=()=>{shadowLayout='';crop.constant=+$('offset').value;$('offset').nextElementSibling.value=crop.constant.toFixed(1)+' m';requestDraw(true)}
  $('spread').oninput=()=>{
    spread=+$('spread').value/100
    if(details[preset]){preset='main';renderNav()}
    syncLayers();focusCamera()
  }
}
const pinData=[
  [6,'塔刹',60.4,1,'finial','刹座上皮标高 56.250 米，至刹尖还有 9.520 米。覆钵和五重相轮之上收以仰月、宝珠。'],
  [5,'攒尖顶',51,6,'roof','八条屋脊向中心汇聚。顶层各道槫的水平间距和举高决定坡面曲线。'],
  [5,'五层',45.1,9.9,'top','最高明层的外槽柱头对边距为 19.276 米。五层檐口在地坪以上 47.205 米。'],
  [4,'平座',35.9,11.9,'balcony','四道平座由暗层铺作承托。每面栏杆分为四段，三根短柱分别与板下的出头木对齐。'],
  [3,'暗层',26.3,11.2,'section','相邻的明层之间藏有暗层。斜撑与水平梁枋相交，平座由此向外出挑。'],
  [2,'斗栱',21.7,12.4,'near','柱头、补间和转角的铺作分别位于柱顶、两柱之间和角柱上。它们向外出挑，承托屋檐。'],
  [1,'首层重檐',13.8,15.6,'south','第一明层檐口标高 13.824 米，外围再加副阶一檐，全塔共六道檐。'],
  [1,'副阶',8.8,17,'frame','首层外圈绕以一周廊庑。副阶与首层共用标高 3.635 米的台基，副阶普拍枋上皮标高为 8.012 米。'],
  [0,'台基',1.9,19,'south','方形下台承托八角形上台。正南月台向外伸出，由踏道接至地面。']
]
function bindPins(){
  pinData.forEach(item=>{
    const [,title,,,destination,desc]=item,b=document.createElement('button')
    b.textContent=title;item.el=b
    b.onclick=()=>{
      panel()
      $('note').querySelector('h3').textContent=title;$('note').querySelector('p').textContent=desc;$('note').hidden=false
      $('detail').onclick=()=>{togglePins(false);selectPreset(destination)}
    }
    $('points').append(b)
  })
  $('pins').onclick=()=>{panel();togglePins($('points').hidden)}
  $('unpin').onclick=()=>$('note').hidden=true
}
function togglePins(on){
  guidesDirty=true
  $('points').hidden=!on;active($('pins'),on);$('note').hidden=true
  requestDraw()
}
let pinBounds
function placePins(){
  const yaw=controls.getAzimuthalAngle(),seen=[]
  const {limit,head}=pinBounds
  pinData.forEach(([i,name,y,r],j)=>{
    const b=pinData[j].el,e=entries[i],side=j%2?1:-1
    const a=yaw+side*.65,d=section?0:r
    const p=vec(Math.sin(a)*d,y+spread*3.15*i,Math.cos(a)*d).project(cam)
    const x=(p.x+1)*width/2+side*Math.min(width*.11,64),v=(1-p.y)*height/2
    b.hidden=!e.shown||p.z>1||p.z< -1||x<40||x>width-40||v<head||v>limit||seen.some(([u,w])=>Math.abs(u-x)<84&&Math.abs(w-v)<34)
    if(!b.hidden){seen.push([x,v]);b.style.left=x+'px';b.style.top=v+'px'}
  })
}
function panel(which=''){
  const solar=which==='day',layer=which==='layers',wasSolar=!$('sunPanel').hidden
  $('float').hidden=!which;$('float').classList.toggle('solar',solar)
  $('panelTitle').textContent=solar?'日照':'构件分层'
  $('sunPanel').hidden=!solar;$('layerPanel').hidden=!layer
  $('layers').setAttribute('aria-expanded',String(layer));$('day').setAttribute('aria-expanded',String(solar))
  $('day').classList.toggle('on',solar)
  $('layers').classList.toggle('on',layer||clay||section||spread>0||entries.some(e=>!e.shown))
  if(which){$('float').scrollTop=0;$('note').hidden=true}
  if(solar!==wasSolar&&cam){frameViewport(layout());requestDraw()}
}
let lastSelection=-Infinity
function selectPreset(key,animate=true){
  const now=performance.now(),rapid=animate&&now-lastSelection<320
  lastSelection=animate?now:-Infinity
  transition?.skipTransition();transition=null
  cutPending=animate&&!rapid&&key!==preset&&document.body.dataset.ready==='true'
  panel();spin(false);$('note').hidden=true
  // Jump through the wall instead of animating through opaque geometry.
  if(bellView(key)||bellView(preset)||section!==(key==='section'))animate=false
  if(key==='aisle'||preset==='aisle'||isolateChamber(key)||isolateChamber(preset)||buddhaView(key)||buddhaView(preset)||doorway(key)||doorway(preset))animate=false
  preset=key
  if(details[key]){
    entries.forEach(e=>e.shown=true);spread=0
  }
  const cut=key==='section'
  if(studyView(key))togglePins(false)
  if(section!==cut||clay&&studyView(key)){
    section=cut
    if(studyView(key))clay=false
    matStates()
  }
  crop.constant=0
  renderNav();syncLayers();focusCamera(animate,rapid?now:undefined)
  if(flight)cutPending=false
}
function reset(){
  togglePins(false)
  entries.forEach(e=>e.shown=true);spread=0;clay=false;section=false
  resetSun();matStates();selectPreset('main')
  if(location.hash)history.replaceState(null,'',location.pathname+location.search)
}
function overlayRoute(){
  const hash=location.hash.slice(1)
  const match=/^(?:compare|alignment)(?:\/(roofseat|ironwork|crest[45]|air|side|up|north|nw(?:[2-5]|-porch|-first|-second)?|(?:ne|sw|se|ea|we|so|no)[0-5]|south|e[0-5]|wing[45]|wing4[bsf]|[bc][234]|porch|beam|corner|petals|railphoto))?(?:\/(column|shoulder|infill|bearing|soffit|casement|bay|plaques|jambs|recess|terminal|side-ang|corner-ang|hip-seat|west-grille|wing|bracket|tips|deck|spire|apron|porch-row|first-row|second-row|row|left-end|right-end|ridge|flower|end-cut|bell))?\/?$/.exec(hash)
  if(match)return {kind:'alignment',camera:match[1]||'porch',spot:match[2]}
  if(hash==='gallery'||hash==='photos')return {kind:'photos'}
  if(hash==='tea')return {kind:'about',spot:'tea'}
  if(hash==='about'||hash==='draw')return {kind:hash}
  return null
}
function cameraHash(id,spot){
  history.replaceState(history.state,'',location.pathname+location.search+'#compare/'+id+(spot?'/'+spot:''))
}
function display(kind,camera='porch',spot){
  wind?.stop()
  panel();spin(false)
  const dialog=$('modal')
  dialog.classList.toggle('info',kind==='about')
  dialog.classList.toggle('window-study',kind==='windows'||kind==='interior-art')
  $('modalBody').replaceChildren()
  if(!dialog.open)dialog.showModal()
  if(kind==='interior-art'){
    closeAlbum()
    $('heading').textContent=cofferView(camera)?'首层藻井图录':'首层壁画图录'
    const sheet=document.createElement('iframe')
    sheet.title=cofferView(camera)?'斗八藻井与摄影资料':'首层内壁与摄影资料'
    const passage=doorway(camera)||camera.startsWith('corridor-')||camera.startsWith('passage-')
    sheet.src='interior.html?embed=1&v=27'+(cofferView(camera)?'#ceiling':passage?'#doors':'')
    sheet.onload=()=>{
      const doc=sheet.contentDocument
      if(!doc)return
      doc.querySelector('nav')?.remove()
      doc.querySelector('h1')?.remove()
      doc.body.classList.add('embedded')
      if(cofferView(camera)||passage){
        doc.querySelector(passage?'#doors':'#ceiling')?.scrollIntoView({block:'start'})
      }
      for(const link of doc.querySelectorAll('a[href^="./#"]')){
        const key=link.hash.slice(1)
        if(!wallView(key)&&!cofferView(key))continue
        if(key===camera)link.setAttribute('aria-current','location')
        link.onclick=event=>{
          if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return
          event.preventDefault()
          dialog.close()
          selectPreset(key,false)
        }
      }
    }
    $('modalBody').append(sheet)
  }else if(kind==='windows'){
    closeAlbum()
    const subject=muralView(camera)?'栱眼壁':'门窗'
    $('heading').textContent=subject+'实景对照'
    const sheet=document.createElement('iframe')
    sheet.title=subject+'实拍与三维模型'
    sheet.src=(muralView(camera)?'murals.html?v=crown83&embed=1':'windows.html?v=gate75&embed=1')+'#'+camera
    $('modalBody').append(sheet)
  }else if(kind==='about'){
    closeAlbum()
    $('heading').textContent='图录说明'
    $('modalBody').append($('description').content.cloneNode(true))
    for(const link of $('modalBody').querySelectorAll('a[href^="#"]')){
      link.onclick=event=>{
        if(!ready||!studyView(link.hash.slice(1))||link.hash!==location.hash)return
        event.preventDefault();dialog.close();selectPreset(link.hash.slice(1))
      }
    }
    const tea=$('modalBody').querySelector('.tea')
    tea.ontoggle=()=>{
      if(!tea.open)return
      const code=tea.querySelector('img')
      if(!code.hasAttribute('src'))code.src=tea.querySelector('a').href
      tea.scrollIntoView({block:'nearest'})
    }
    if(spot==='tea')tea.open=true
  }else openAlbum(kind,camera,cameraHash,{spot})
  $('modalBody').scrollTop=0
}
function route(keepOpen=false){
  const hash=location.hash.slice(1)
  const overlay=overlayRoute()
  const solar=hash.match(/^daylight(?:\/(?:(\d{4}-\d\d-\d\d)\/)?([01]\d|2[0-3]):([0-5]\d))?$/)
  if(solar?.[2])resetSun(Number(solar[2])*60+Number(solar[3]),solar[1])
  const key=overlay?.kind||(solar?'day':null)||({front:'south',brackets:'near',side:'east',layers:'layers',section:'section',wall:'wall-se'})[hash]||hash
  if(!keepOpen&&$('modal').open)$('modal').close()
  entries.forEach(e=>e.shown=true);spread=0;clay=key==='clay'
  togglePins(false);matStates()
  selectPreset(category(key)?key:'main',false)
  if(!keepOpen&&overlay)display(overlay.kind,overlay.camera,overlay.spot)
  if(['day','layers'].includes(key))panel(key)
}
let returnHash=''
function openComparison(id,spot){
  returnHash=overlayRoute()?'':location.hash
  cameraHash(id||'porch',spot)
  display('alignment',id,spot)
}
function bindShared(){
  const modal=$('modal')
  for(const kind of ['alignment','draw','photos','about'])$(kind).onclick=()=>{
    if(kind==='alignment'&&(wallView(preset)||cofferView(preset)))return display('interior-art',preset)
    if(kind==='alignment'&&preset.startsWith('hip-pair')){
      const id=terminals.find((_,i)=>terminalKey(i)===preset)
      if(id)return openComparison(id,id==='crest4'?undefined:'terminal')
    }
    if(kind==='alignment'&&preset==='seat-south')return openComparison('e4','recess')
    if(kind==='alignment'&&preset==='window-south4')return openComparison('e4','jambs')
    if(kind==='alignment'&&headPlates[preset])return openComparison(headPlates[preset],'casement')
    if(kind==='alignment'&&(muralView(preset)||Object.hasOwn(windowViews,preset)))return display('windows',preset==='window-waist'?'window':preset)
    if(kind==='alignment'&&preset==='tier5')return openComparison('e5','soffit')
    if(kind==='alignment'&&bearingView(preset))return openComparison(...bracketPhotos.infill)
    if(kind==='alignment'&&Object.hasOwn(bracketPhotos,preset))return openComparison(...bracketPhotos[preset])
    if(kind==='alignment'&&preset==='shoulder')return openComparison('porch','shoulder')
    if(kind==='alignment'&&Object.hasOwn(infillPhotos,preset))return openComparison(infillPhotos[preset],'infill')
    if(kind==='alignment'&&preset==='courses')return openComparison('so3','apron')
    if(kind==='alignment'&&preset==='channel')return openComparison('roofseat','bay')
    if(kind==='alignment'&&bellLevel(preset)===4)return openComparison('crest4','bell')
    if(kind==='alignment'&&hipDetails[preset])return openComparison(hipDetails[preset],'right-end')
    if(kind==='alignment'&&hipPhotos[preset])return openComparison(hipPhotos[preset],'ridge')
    if(kind==='alignment')return openComparison(studyPhotos[preset],preset==='lotus'?'spire':undefined)
    display(kind)
  }
  $('exit').onclick=()=>modal.close()
  modal.addEventListener('click',e=>{
    if(e.target!==modal)return
    const rect=modal.getBoundingClientRect()
    if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)modal.close()
  })
  modal.onclose=()=>{
    if(!modal.open){
      $('modalBody').replaceChildren()
      const overlay=overlayRoute()
      if(overlay)history.replaceState(history.state,'',location.pathname+location.search+(overlay.kind==='alignment'?returnHash:''))
      returnHash=''
    }
    requestDraw()
  }
  // Allow the photographic views to work before the 3D model has arrived
  // and on devices without WebGL. Angle buttons only update the address.
  window.addEventListener('hashchange',()=>{
    if(ready){route(false);return}
    const overlay=overlayRoute()
    if(overlay)display(overlay.kind,overlay.camera,overlay.spot)
    else if(modal.open)modal.close()
  })
  const fullscreen=()=>{
    const open=!!document.fullscreenElement
    $('wide').innerHTML=icon(open?'small':'wide')
    $('wide').title=open?'退出全屏':'全屏';$('wide').setAttribute('aria-label',$('wide').title)
  }
  if(!document.fullscreenEnabled)$('wide').hidden=true
  $('wide').onclick=async()=>{
    try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}
    catch{$('wide').hidden=true}
  }
  document.addEventListener('fullscreenchange',fullscreen)
  let resizeFrame
  new ResizeObserver(()=>{
    if(!resizeFrame)resizeFrame=requestAnimationFrame(()=>{resizeFrame=0;resize()})
  }).observe(ui.main)
}
function bind(){
  resetSun=bindDaylight((az,alt,grey,night,moon)=>setSun([180-az,alt,100,grey*100],night,moon))
  bindLayers();bindPins();bindChoices()
  tabs.forEach(el=>el.onclick=()=>selectPreset(el.dataset.preset))
  // Intent gives the statue a head start even on constrained connections.
  for(const el of [$('cut'),tabs.find(b=>b.dataset.preset==='section')]){
    el.addEventListener('pointerdown',e=>{
      if(!e.isPrimary||e.button!==0||section)return
      if(!buddhaTask&&performance.now()>buddhaRetry)loadBuddha()
      prepareChain()
    })
  }
  for(const id of ['layers','day'])$(id).onclick=()=>panel($(id).getAttribute('aria-expanded')==='true'?'':id)
  $('rotate').onclick=()=>{panel();spin(!rotating)}
  $('home').onclick=reset
  $('dismiss').onclick=()=>panel()
  ui.canvas.addEventListener('pointerdown',()=>{panel();$('note').hidden=true})
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&!$('modal').open){panel();$('note').hidden=true;spin(false)}
  })
}
function fail(message){
  wind?.stop()
  ready=false;document.body.dataset.ready='false'
  const notice=$('loading'),retry=document.createElement('button')
  retry.textContent='重新载入'
  retry.onclick=()=>location.reload()
  notice.hidden=false
  notice.replaceChildren(message+' 当前为静态图。',retry)
  $('poster').hidden=false;$('points').hidden=true;ui.ruler.hidden=ui.elevations.hidden=true
  panel()
  const overlay=overlayRoute()
  if(!$('modal').open&&overlay)display(overlay.kind,overlay.camera,overlay.spot)
}
// Yield between complete members, never midway through a mesh mutation.
const yieldInput=()=>window.scheduler?.yield?.()??new Promise(resolve=>setTimeout(resolve,0))
async function batches(items,visit){
  let start=performance.now()
  for(const item of items){
    visit(item)
    if(performance.now()-start<7)continue
    await yieldInput()
    start=performance.now()
  }
}
function stage(label){
  if(!$('stage'))return
  $('stage').textContent=label
  $('received').textContent=''
}
function received(bytes,total){
  const value=total&&bytes<=total?Math.floor(100*bytes/total)+'%':(bytes/1048576).toFixed(1)+' MB'
  const el=$('received')
  if(el&&el.textContent!==value)el.textContent=value
}
function collectMaps(material,maps){
  for(const t of [material.map,material.normalMap,material.roughnessMap,material.metalnessMap]){
    if(t)maps.add(t)
  }
}
async function primeOverview(imagesReady,whole){
  // Close-ups also need their wood tables, but must not compile every
  // off-screen material or upload the whole texture library on entry.
  const maps=new Set()
  // The far chain is the last transparent draw. Compile that layout too,
  // so its first uniform lookup cannot stall on the whole opaque pass.
  let shaders
  if(whole){
    const restore=chains(persp,renderer.domElement.height,location.hash==='#section')
    try{
      shaders=renderer.extensions.has('KHR_parallel_shader_compile')
        ?renderer.compileAsync(world,persp):renderer.compile(world,persp)
    }finally{restore?.()}
  }
  await batches(looks,({mesh,original})=>{
    for(const m of Array.isArray(original)?original:[original]){
      if(turnedMember(m))woodLookup(mesh.geometry)
      if(whole)collectMaps(m,maps)
    }
    // Match the detail decoder. Build the wood adjacency table before
    // changing triangle order, including the faces inside the joints.
    packReturnFaces(mesh.geometry)
    sortHorizontals(mesh.geometry)
  })
  // Image decoding already runs independently. Resolve GL locations
  // before the first upload: synchronous lookups after initTexture can
  // drain a queue full of image copies and mipmap generation.
  if(whole){
    await shaders
    await batches(renderer.info.programs,program=>program.getUniforms())
    // Custom uniforms are absent from material.map. Submit the available
    // fields while embedded images decode, without waiting for the volume.
    await batches([weatherTexture,grainTexture(),shelterTexture()],t=>{
      if(t)renderer.initTexture(t)
    })
  }
  await imagesReady()
  if(whole)await batches(maps,t=>renderer.initTexture(t))
}
async function start(){
  layout();bindShared()
  const early=overlayRoute()
  if(early){
    display(early.kind,early.camera,early.spot)
    // Reading a plate or the catalogue does not require any 3D resources.
    // The same tab can still enter the model via a link inside the dialog.
    while($('modal').open)await new Promise(done=>$('modal').addEventListener('close',done,{once:true}))
  }
  // Run network, inflate and grain generation in parallel with GL setup.
  const job=window.towerOverview
  delete window.towerOverview
  const started=job?.started??performance.now()
  const modelURL=document.documentElement.dataset.model||'assets/overview.glb.gz?v=roof51b'
  function progress(bytes,total){
    overviewMbps=.008*bytes/Math.max(1,performance.now()-started)
    received(bytes,total)
  }
  async function local(){
    const bytes=await unpack(modelURL,undefined,progress)
    return modelURL.includes('.pack.gz')?restoreOverview(bytes):bytes
  }
  if(job)job.progress=progress
  const overview=job?job.done.then(bytes=>bytes||local()):local()
  const woodReady=prepareWood()
  loadTimberLight(unpack).then(()=>requestDraw(false,true))
  if(!ui.canvas.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'high-performance'})){
    overview.catch(()=>{})
    fail('请启用 WebGL 2 以旋转模型。');return
  }
  setup()
  const loader=new GLTFLoader()
  const imagesReady=embeddedJPEG(loader)
  const startKey=location.hash.slice(1)
  const initialBuddha=buddhaView(startKey)||doorway(startKey)||exteriorDoor(startKey)||startKey==='section'?loadBuddha():null
  const whole=!details[startKey]&&startKey!=='clay'
  // Schedule links while the two workers prepare the GLB and wood
  // field. Stand-ins have no grain texture and issue no draw calls.
  let release
  if(whole&&startKey!=='section'&&renderer.extensions.has('KHR_parallel_shader_compile')){
    try{
      release=prelink(renderer,world,persp)
      if(release)renderer.getContext().flush()
    }catch(err){console.warn('材质将随模型一同加载',err)}
  }
  const bytes=await overview
  stage('正在装配木构')
  await yieldInput()
  root=(await loader.parseAsync(bytes,'')).scene
  await yieldInput()
  await batches(prepareMaterials(root),mesh=>mesh.updateMatrix())
  await woodReady
  world.add(root)
  dissolve=createDissolve(ui.canvas,renderer.getContext())
  stream=createStream(root,renderer,unpack,()=>requestDraw(false,true))
  chains=distantChains(root)
  chainStudy=looks.find(({mesh})=>mesh.geometry.userData.chunk==='L6-chains')?.mesh
  wind=windChimes(looks,requestDraw,()=>cam,()=>
    !pending&&!flight&&!rotating&&!cutPending&&!transition&&stream.quiet()&&stream.available())
  updateSection=sectionPass(looks,crop)
  indexModel();makeRuler();bind()
  stage('正在铺设材质')
  await yieldInput()
  // A direct section link also draws a whole tower. Warm the correct
  // raster state before its first frame, in parallel with statue decoding.
  if(startKey==='section')updateSection(ortho,true)
  try{await primeOverview(imagesReady,whole)}
  finally{release?.()}
  if(initialBuddha&&location.hash.slice(1)===startKey)mountBuddha(await initialBuddha)
  width=innerWidth;height=innerHeight
  renderer.setSize(width,height,false)
  stage('正在绘制光影')
  await yieldInput()
  if(document.body.dataset.ready==='false')return // Context lost during startup.
  ready=true;route($('modal').open)
  requestAnimationFrame(()=>requestAnimationFrame(()=>{
    if(!ready)return
    document.body.dataset.ready='true'
  }))
}
start().catch(err=>{console.error(err);fail('木塔模型未能载入。')})
