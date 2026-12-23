import {Vector3} from 'three'
import {gusts} from './gust.js'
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

// The leaf eye lies 293 mm below the crossbar pin before scaling. Values
// correspond to the scale and turn of each casting in rebuild-bells.py.
const scales=[.82,1.05,.80,1,.82,.99,.94,1.11,.82,1.005,.84,1]
const turns=[.13,.46,-.22,1.20,.07,-.34,.43,.38,.07,.23,1.13,.11]

function mountRig(material,pivots,angles,plaster){
  const pins=new Float32Array(pivots.flat(2))
  const hinges=new Float32Array(scales.flatMap((size,i)=>{
    const a=pins[4*i+3]-Math.PI/4-turns[i]
    return [.293*size,Math.cos(a),-Math.sin(a),((i>>1)*3%8)/8]
  }))
  material.onBeforeCompile=shader=>{
    if(!plaster)eaveLight(shader)
    shader.uniforms.windPins={value:pins}
    shader.uniforms.windHinges={value:hinges}
    shader.uniforms.windAngles={value:angles}
    // Instance buffers get reordered by view and shadow culling. Read the
    // rotation instead of gl_InstanceID, including on a newly streamed LOD.
    shader.vertexShader=`
      uniform vec4 windPins[12],windHinges[12],windAngles[48];
      mat3 turnWind(vec3 u,float a){
        float c=cos(a),s=sin(a);
        return mat3(c)+outerProduct(u,u)*(1.-c)+s*mat3(
          0.,u.z,-u.y, -u.z,0.,u.x, u.y,-u.x,0.);
      }
    `+shader.vertexShader.replace('#include <beginnormal_vertex>',`
      #include <beginnormal_vertex>
      int floorID=0;
      for(int j=1;j<6;j++)if(position.y>windPins[2*j].y-1.)floorID=j;
      int corner=0;
      #ifdef USE_INSTANCING
        vec3 d=instanceMatrix[2].xyz;
        corner=int(floor(atan(d.x,d.z+0.000001)*1.273239545+8.5))%8;
      #endif
      vec4 motion=windAngles[floorID*8+corner];
      vec3 posed=position;
      if(any(notEqual(motion,vec4(0.)))){
        int k=floorID*2;
        bool inside=distance(position,windPins[k].xyz)>distance(position,windPins[k+1].xyz);
        int id=k+(inside?1:0);
        vec4 pin=windPins[id],eye=windHinges[id];
        mat3 rod=turnWind(vec3(-cos(pin.w),0.,sin(pin.w)),inside?motion.y:motion.x);
        mat3 rotation=rod;
        // The sail and rim share a UV island distinct from the bent wire.
        // Use its hinge, leaving the metal wire and crossbar rigid.
        if(uv.x-eye.w>.62 && position.y<pin.y-.93*eye.x){
          float tilt=clamp(inside?motion.w:motion.z,-.63,.63);
          vec3 hinge=pin.xyz-vec3(0.,eye.x,0.);
          mat3 swing=turnWind(vec3(eye.y,0.,eye.z),-tilt)*turnWind(vec3(0.,1.,0.),tilt*.34);
          posed=hinge+swing*(position-hinge);
          rotation=rod*swing;
        }
        posed=pin.xyz+rod*(posed-pin.xyz);
        objectNormal=rotation*objectNormal;
        #ifdef USE_TANGENT
          objectTangent=rotation*objectTangent;
        #endif
      }
    `).replace('#include <begin_vertex>','vec3 transformed=posed;')
  }
  material.customProgramCacheKey=()=>plaster?'chime-plain':'chime-metal'
}

// Project the same hanger onto the screen for the stereo image and select
// visible corners without making the audio clock depend on the frame rate.
const yAxis=new Vector3(0,1,0)
function listeners(looks,angles){
  const points=[]
  const seen=new Set()
  for(const {mesh,original,plaster} of looks){
    const {surface,pivots}=original.userData
    if(!surface?.startsWith('wind'))continue
    if(surface!=='windTongue'){original.onBeforeCompile=eaveLight;continue}
    if(!seen.has(original)){
      mountRig(original,pivots,angles,false)
      mountRig(plaster,pivots,angles,true)
      seen.add(original)
    }
    const level=pivots.findIndex(pair=>Math.abs(pair[0][1]-mesh.geometry.boundingBox.max.y)<.1)
    for(let i=0;i<8;i++){
      const pair=pivots[level].map(pin=>new Vector3().fromArray(pin).applyAxisAngle(yAxis,i*Math.PI/4))
      points.push({index:level*8+i,level,mesh,pair})
    }
  }
  return points
}

export function windChimes(looks,redraw,camera){
  const audio=createChime(),reduced=matchMedia('(prefers-reduced-motion:reduce)')
  const angles=new Float32Array(48*4),points=listeners(looks,angles)
  const button=document.getElementById('listen')
  const bellIcon=button.querySelector('svg path')
  const world=new Vector3(),screen=new Vector3()
  let key,pattern,request=0,timer,playing=false,moving=false
  function pick(avoid,other){
    const cam=camera(),focus=bellLevel(key)
    let best=Infinity,winner
    for(const {index,mesh,level,pair} of points){
      if(!mesh.visible||!mesh.count)continue
      let visible=true
      for(let p=mesh.parent;p;p=p.parent)if(!p.visible)visible=false
      if(!visible)continue
      for(let inner=0;inner<2;inner++){
        if(index===avoid&&inner===other)continue
        world.copy(pair[inner]).applyMatrix4(mesh.matrixWorld)
        screen.copy(world).project(cam)
        const distance=world.distanceTo(cam.position)
        const outside=Math.max(0,Math.abs(screen.x)-1,Math.abs(screen.y)-1,Math.abs(screen.z)-1)
        const score=(level===focus?-5:0)+4*outside+Math.min(3,distance*.055)+
          (index===avoid&&focus===undefined?1:0)+.23*inner+Math.random()*(focus===undefined?2:.05)
        if(score>=best)continue
        best=score
        winner={index,inner,pan:Math.max(-.84,Math.min(.84,screen.x*.78)),distance:Math.min(1,distance/96)}
      }
    }
    return winner
  }
  function label(){
    button.setAttribute('aria-pressed',String(playing))
    button.title=playing?'停止循环播放风铃声':'循环播放风铃声'
    button.setAttribute('aria-label',button.title)
  }
  function stop(){
    ++request
    clearTimeout(timer)
    pattern=null
    bellIcon.style.transform=''
    audio.disable()
    playing=false
    label()
    if(moving){angles.fill(0);moving=false;redraw(false,true)}
  }
  function tick(){
    if(!audio.active){stop();return}
    pattern.schedule(audio.now,pick,audio.strike)
    // Give in-flight texture uploads the next free GPU slot. The regular
    // camera and LOD draws still sample the audio clock during refinement.
    if((moving||(!reduced.matches&&pattern.moving(audio.now)))&&document.body.dataset.detail!=='refining')
      redraw(false,true)
    timer=setTimeout(tick,bellView(key)?32:75)
  }
  function frame(){
    if(!pattern)return false
    moving=!reduced.matches&&pattern.pose(audio.now,angles)
    if(!moving)angles.fill(0)
    // At full-tower scale the sail travels less than a pixel. Let the
    // toolbar bell follow the strongest current swing on the same clock.
    let tilt=0
    for(let i=2;i<angles.length;i+=4){
      if(Math.abs(angles[i])>Math.abs(tilt))tilt=angles[i]
      if(Math.abs(angles[i+1])>Math.abs(tilt))tilt=angles[i+1]
    }
    bellIcon.style.transform=tilt?'rotate('+Math.round(tilt*26)+'deg)':''
    return moving
  }
  button.onclick=async()=>{
    if(playing){stop();return}
    const id=++request
    playing=true;label()
    const ok=await audio.enable()
    if(id!==request)return
    if(!ok){
      stop()
      button.title='声音暂不可用，点击重试'
      button.setAttribute('aria-label',button.title)
      return
    }
    pattern=gusts()
    tick()
  }
  label()
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})
  window.addEventListener('pagehide',stop)
  function view(name){
    if(bellLevel(name)!==bellLevel(key))pattern?.refocus(audio.now)
    key=name
  }
  return {view,frame,stop}
}
