import {Matrix4,Vector3} from 'three'
import {createChime} from './chime.js'

export const bellCameras={
  bell:[7.217,9.307,17.477,-19,-17,.935,1.05,17,1],
  'bell-close':[7.348,9.354,17.739,-3,-14,.612,.47,22,1],
  'bell-mouth':[7.348,9.328,17.739,36,-58,.47,.45,24,1],
  'bell-high':[-5.975,22.552,14.342,-70,-15,.995,1.1,18,2]
}
export const bellView=key=>Object.hasOwn(bellCameras,key)

// Under the roof the metal mainly reflects a band of daylight and the
// warmer stone pavement. Evaluate that broad reflection without an HDRI.
function eaveLight(shader){
  const at='#include <lights_fragment_maps>'
  shader.fragmentShader=shader.fragmentShader.replace(at,at+`
    vec3 horizon = inverseTransformDirection(reflect(-geometryViewDir,geometryNormal),viewMatrix);
    float below = 1.0-smoothstep(-0.45,0.18,horizon.y);
    float width = 0.09+0.46*material.roughness;
    float belt = exp(-pow(abs((horizon.y-0.06)/width),2.0));
    float openSky = smoothstep(-0.1,0.8,dot(horizon.xz,normalize(vWorldWind)));
    vec3 bounce = vec3(0.41,0.29,0.18)*below + vec3(1.48,1.70,1.93)*belt;
    radiance += bounce*(0.13+0.87*openSky)*smoothstep(0.12,0.69,vColor.r);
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
    current=bellView(key)?moving.get(key==='bell-high'?2:0):null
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
        if(Math.abs(b.theta)>.107){
          b.theta=Math.sign(b.theta)*.107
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
