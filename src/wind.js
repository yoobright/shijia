import {Matrix4,Vector3} from 'three'
import {createChime} from './chime.js'

// One documented corner per roof. Camera targets are at the paired bells,
// the pierced shoulder or sail, and the clapper immediately below it.
const studies=[
  ['bell','副阶',[7.217,9.274,17.477,-19,-14,1.04,1.05,17,1],[7.348,9.32,17.739,-3,-13,.61,.47,22,1]],
  ['bell-one','一层',[6.238,13.856,15.058,-17,-15,1.0,1.06,17,1],[6.379,13.883,15.400,9,-11,.59,.47,22,1]],
  ['bell-high','二层',[-5.975,22.552,14.342,-70,-15,.945,1.1,18,2],[-5.783,22.515,13.961,-51,-12,.72,.53,21,2]],
  ['bell-three','三层',[5.543,31.236,13.38,-22,-12,.99,1.14,18,3],[5.356,31.234,12.93,-40,-13,.655,.51,22,3]],
  ['bell-four','四层',[5.232,39.677,12.632,-20,-16,.91,1.0,18,4],[5.078,39.65,12.26,-25,-11,.615,.49,21,4]],
  ['bell-five','五层',[-12.018,47.406,4.977,-115,-17,.956,1.04,18,5],[-12.322,47.47,5.104,-88,-11,.63,.49,22,5]]
]
export const bellCameras={}
const levels=new Map()
studies.forEach(([id,,pair,close],level)=>{
  const [x,y,z,yaw,,,width,,storey]=close
  const mouth=[x,y,z,yaw+39,-58,.495,width,24,storey]
  for(const [suffix,camera] of [['',pair],['-close',close],['-mouth',mouth]]){
    bellCameras[id+suffix]=camera
    levels.set(id+suffix,level)
  }
})
export const bellView=key=>levels.has(key)
export const bellLevel=key=>levels.get(key)
export function bellMenu(key){
  const level=bellLevel(key),id=studies[level][0]
  const opts=Object.fromEntries(studies.map(([key,label])=>[key,label]))
  return {top:'屋顶',...opts,[id+'-close']:'近看',[id+'-mouth']:'仰看'}
}

// Smallest observed contact angle of either swing direction in the two
// meshes, rounded down. The two bells no longer share one angular limit.
const stops=[[.110,.087],[.115,.092],[.103,.112],[.111,.089],[.114,.090],[.095,.090]]
// Under the roof the metal mainly reflects a band of daylight and the
// warmer stone pavement. Evaluate that broad reflection without an HDRI.
function eaveLight(shader){
  const at='#include <lights_fragment_maps>'
  shader.fragmentShader=shader.fragmentShader.replace(at,at+`
    vec3 horizon = inverseTransformDirection(reflect(-geometryViewDir,geometryNormal),viewMatrix);
    float below = 1.0-smoothstep(-0.45,0.18,horizon.y);
    float width = 0.055+0.39*material.roughness;
    float belt = exp(-pow(abs((horizon.y-0.06)/width),2.0));
    float openSky = smoothstep(-0.1,0.8,dot(horizon.xz,normalize(vWorldWind)));
    vec3 bounce = vec3(0.34,0.235,0.155)*below + vec3(1.84,2.01,2.20)*belt;
    // Lit courtyard, dark soffit and narrow grazing reflections on the worn rim.
    float facing=clamp(dot(geometryViewDir,geometryNormal),0.,1.);
    float rim=pow(1.-facing,3.);
    radiance += bounce*(0.12+0.88*openSky)*(1.+rim*.44)*smoothstep(0.10,0.64,vColor.r);
    reflectedLight.indirectDiffuse*=mix(.68,1.0,smoothstep(.12,.65,vColor.r));
  `)
  shader.vertexShader='varying vec2 vWorldWind;\n'+shader.vertexShader.replace('#include <worldpos_vertex>',`
    #include <worldpos_vertex>
    vec4 support=vec4(transformed,1.0);
    #ifdef USE_INSTANCING
      support=instanceMatrix*support;
    #endif
    vWorldWind=(modelMatrix*support).xz;
  `)
  shader.fragmentShader='varying vec2 vWorldWind;\n'+shader.fragmentShader
}

// Both clappers share a draw call, including the eight GPU rotations.
// Rotate the original attributes rigidly about each pin, never the bell
// shell. Switching LOD uses the rest pose of the incoming buffer.
function pivotRig(geometry,pivots){
  const {position,normal,tangent}=geometry.attributes
  const parts=pivots.map(([x,y,z,a])=>({
    pivot:new Vector3(x,y,z),axis:new Vector3(-Math.cos(a),0,Math.sin(a)),
    rot:new Matrix4(),move:new Matrix4()
  }))
  const vertices=Array.from({length:position.count},(_,i)=>{
    const p=new Vector3().fromBufferAttribute(position,i)
    const body=parts[Number(p.distanceToSquared(parts[0].pivot)>p.distanceToSquared(parts[1].pivot))]
    return {body,p,n:new Vector3().fromBufferAttribute(normal,i),t:new Vector3().fromBufferAttribute(tangent,i)}
  })
  const v=new Vector3()
  return angles=>{
    parts.forEach(({pivot,axis,rot,move},index)=>{
      rot.makeRotationAxis(axis,angles[index])
      move.copy(rot).setPosition(v.copy(pivot).applyMatrix4(rot).negate().add(pivot))
    })
    vertices.forEach(({body,p,n,t},i)=>{
      v.copy(p).applyMatrix4(body.move);position.setXYZ(i,v.x,v.y,v.z)
      v.copy(n).applyMatrix4(body.rot);normal.setXYZ(i,v.x,v.y,v.z)
      v.copy(t).applyMatrix4(body.rot);tangent.setXYZ(i,v.x,v.y,v.z)
    })
    position.needsUpdate=normal.needsUpdate=tangent.needsUpdate=true
  }
}

const symbol='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 9h4l5-5v16l-5-5H3zM16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/></svg>'
const pause='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M8 5v14M16 5v14" stroke-width="3.5"/></svg>'
export function windChimes(root,redraw){
  const audio=createChime(),reduced=matchMedia('(prefers-reduced-motion:reduce)')
  const moving=new Map(),rigs=new WeakMap()
  root.traverse(node=>{
    if(!node.isMesh)return
    const material=node.material,{surface,pivots}=material.userData
    if(!surface?.startsWith('wind'))return
    material.onBeforeCompile=eaveLight
    if(surface!=='windTongue')return
    const y=node.geometry.boundingBox.max.y
    const tier=pivots.findIndex(pair=>Math.abs(pair[0][1]-y)<.1)
    if(tier>=0)moving.set(tier,{node,pivots:pivots[tier]})
  })
  let current,rig,key,playing=false,request=0,last=0,next=0
  const button=document.createElement('button')
  button.type='button';button.id='listen'
  function label(){
    button.setAttribute('aria-pressed',String(playing))
    button.title=playing?'停止风铃声':'听风铎声 · 合成拟音'
    button.innerHTML=playing?pause+'停止':symbol+'听风'
  }
  label()
  const pair=[{omega:7.1},{omega:6.25}]
  let clock=0
  function stop(){
    ++request
    audio.disable()
    if(playing){playing=false;label()}
    if(rig){rig([0,0]);rig=null;redraw()}
    last=0
  }
  function view(name){
    if(key===name)return
    stop()
    key=name
    current=moving.get(bellLevel(key))
    button.disabled=!current
  }
  button.onclick=async()=>{
    if(playing){stop();return}
    const id=++request
    playing=true;label()
    const ok=await audio.enable()
    if(id!==request)return
    if(!ok){
      stop()
      button.textContent='声音不可用'
      return
    }
    for(const b of pair)Object.assign(b,{theta:0,speed:0,due:Infinity})
    next=clock=0
    last=performance.now()
    redraw()
  }
  // Semi-implicit pendulum steps keep the strike at the lip even at low
  // frame rates. Limits are in radians, checked against the hollow shell.
  function frame(time,flight){
    if(!playing||!current||flight||!last)return false
    if(!audio.active){stop();return false}
    // Use simulation time for gusts so a dropped frame cannot trigger
    // both mouths at once. Each impact is still driven by the contact test.
    const dt=Math.max(0,Math.min(.18,(time-last)*.001))
    last=time
    clock+=dt
    if(clock>=next){
      const sign=Math.random()<.5?-1:1
      pair[0].due=clock;pair[1].due=clock+.42+Math.random()*.45
      for(const b of pair)b.impulse=sign*b.omega*(.142+.048*Math.random())
      next=clock+3+Math.random()*3.2
    }
    const steps=Math.max(1,Math.ceil(dt*120)),h=dt/steps
    pair.forEach((b,index)=>{
      if(clock>=b.due){b.speed+=b.impulse;b.due=Infinity}
      for(let i=0;i<steps;i++){
        b.speed-=h*(b.omega**2*Math.sin(b.theta)+1.65*b.speed)
        b.theta+=h*b.speed
        const limit=stops[bellLevel(key)][index]
        if(Math.abs(b.theta)>limit){
          b.theta=Math.sign(b.theta)*limit
          if(Math.abs(b.speed)>.05)audio.strike(index===0,Math.min(1,Math.abs(b.speed)*.9))
          b.speed*=-.28
        }
      }
    })
    if(!reduced.matches){
      const {node,pivots}=current,g=node.geometry
      if(!rigs.has(g))rigs.set(g,pivotRig(g,pivots))
      if(rig&&rig!==rigs.get(g))rig([0,0])
      rig=rigs.get(g)
      rig(pair.map(b=>b.theta))
    }else if(rig){rig([0,0]);rig=null}
    return true
  }
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})
  window.addEventListener('pagehide',stop)
  return {view,button,frame,stop}
}
