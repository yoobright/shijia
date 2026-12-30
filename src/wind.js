import {bellTurns,missingBell,vaneSeat} from './bell-vane.js'
import {bellScales as scales,bellPivots} from './bell-profile.js'
import {Vector3} from 'three'
import {gusts,breeze,duration} from './gust.js'
import {createChime} from './chime.js'

// Camera targets are at the paired bells,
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
  const views=[['',pair],['-close',close],['-mouth',mouth]]
  // Compare the south eave with the photographed pair at the southern
  // end of the east eave. Rotate the camera and target together.
  if(level>=2&&level<=4){
    const [u,h,v,az,pitch,w,span,fov]=pair
    const a=level===2?Math.PI/2:Math.PI/4,c=Math.cos(a),s=Math.sin(a)
    // Look back across the third corner to see both thin plates face-on.
    const yaw=level===3?61:az
    views.push(['-leaf',[u*c+v*s,h-(level===4?.096:.076),v*c-u*s,
      yaw+a*180/Math.PI,level===3?-20:pitch,w,Math.max(1.07,span),fov,storey]])
  }
  for(const [suffix,camera] of views){
    bellCameras[id+suffix]=camera
    levels.set(id+suffix,level)
  }
})
export const bellView=key=>levels.has(key)
export const bellLevel=key=>levels.get(key)
export function bellMenu(key){
  const level=bellLevel(key),id=studies[level][0]
  const opts=Object.fromEntries(studies.map(([key,label])=>[key,label]))
  const menu={top:'屋顶',...opts,[id+'-close']:'近看',[id+'-mouth']:'仰看'}
  if(levels.has(id+'-leaf'))menu[id+'-leaf']='风叶'
  return menu
}

// Under the roof the metal mainly reflects a band of daylight and the
// warmer stone pavement. Evaluate that broad reflection without an HDRI.
export const bellDaylight={value:1}
function eaveLight(shader){
  shader.uniforms.bellDaylight=bellDaylight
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
    radiance += bellDaylight*bounce*(0.12+0.88*openSky)*(1.+rim*.44)*smoothstep(0.10,0.64,vColor.r);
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
  shader.fragmentShader='uniform float bellDaylight; varying vec2 vWorldWind;\n'+shader.fragmentShader
}

// Culling reorders the instance matrices. Use their actual rotations for
// every pass, including static comparison plates and directional shadows.
const sector=`
  // The detailed reference uses rotated parents of single instances.
  // The streamed scene uses one parent of eight rotated instances.
  vec3 heading=modelMatrix[2].xyz;
  #ifdef USE_INSTANCING
    heading=mat3(modelMatrix)*instanceMatrix[2].xyz;
  #endif
  int corner=int(floor(atan(heading.x,heading.z+0.000001)*1.273239545+8.5))%8;`
const hidden='(int(bellVane) & (1<<corner))!=0'
export function vanePass(material){
  material.onBeforeCompile=shader=>{
    shader.vertexShader='attribute float bellVane;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      ${sector}
      if(${hidden})transformed=vec3(0.);
    `)
  }
  material.customProgramCacheKey=()=>'static-vane'
  return material
}

// The fourth eave's reshaped hook extends 74 mm below the usual eye.
function windRig(pivots,angles,bodies){
  const pins=new Float32Array(pivots.flat(2))
  const hinges=new Float32Array(scales.flatMap((size,i)=>{
    const a=pins[4*i+3]-Math.PI/4-bellTurns[i]
    return [((i>>1)===4?.367:.293)*size,Math.cos(a),-Math.sin(a),((i>>1)*3%8)/8]
  }))
  const seats=new Float32Array(vaneSeat.flatMap(([drop,,a,b,r],i)=>
    [drop,a,b,r].map(mm=>mm*.001*scales[i])))
  return {pins,hinges,angles,bodies,seats}
}

// One vertex program serves a fixed hanger, a swinging shell and its
// clapper. Three uploads only the uniforms used by each material, so a
// static support needs neither pose arrays nor any rotation calculations.
function mountRig(material,rig,plaster,part){
  material.onBeforeCompile=shader=>{
    if(!plaster)eaveLight(shader)
    shader.uniforms.windPart={value:part}
    if(part!==0){
      shader.uniforms.windPins={value:rig.pins}
      shader.uniforms.windHinges={value:rig.hinges}
      shader.uniforms.windBodies={value:rig.bodies}
      if(part===2){
        shader.uniforms.windAngles={value:rig.angles}
        shader.uniforms.windSeats={value:rig.seats}
      }
    }
    // Instance buffers get reordered by view and shadow culling. Read the
    // rotation instead of gl_InstanceID, including on a newly streamed LOD.
    shader.vertexShader=`
      attribute float bellVane;
      uniform int windPart;
      uniform vec4 windPins[12],windHinges[12],windAngles[48],windSeats[12];
      uniform vec2 windBodies[48];
      mat3 turnWind(vec3 u,float a){
        float c=cos(a),s=sin(a);
        return mat3(c)+outerProduct(u,u)*(1.-c)+s*mat3(
          0.,u.z,-u.y, -u.z,0.,u.x, u.y,-u.x,0.);
      }
    `+shader.vertexShader.replace('#include <beginnormal_vertex>',`
      #include <beginnormal_vertex>
      vec3 posed=position;
      ${sector}
      if(windPart!=0){
        int floorID=0;
        for(int j=1;j<6;j++)if(position.y>windPins[2*j].y-1.)floorID=j;
        int pairID=floorID*8+corner;
        int k=floorID*2;
        bool inside=distance(position,windPins[k].xyz)>distance(position,windPins[k+1].xyz);
        int id=k+(inside?1:0);
        vec4 pin=windPins[id],eye=windHinges[id];
        // The top pad is 18 mm above the pin on the unscaled casting.
        // Work relative to the pin through all three rotations. Adding
        // the storey height between them rounds away the link clearance.
        posed-=pin.xyz;
        vec3 bearing=vec3(0.,eye.x*(.018/(floorID==4?.367:.293)),0.);
        vec3 axis=vec3(-cos(pin.w),0.,sin(pin.w));
        mat3 body=turnWind(axis,windBodies[pairID][inside?1:0]);
        mat3 rotation=body;
        if(windPart==2){
          vec4 motion=windAngles[pairID];
          mat3 rod=turnWind(axis,inside?motion.y:motion.x);
          rotation=body*rod;
          // The sail and rim share a UV island distinct from the bent wire.
          // Use its hinge, leaving the metal wire and crossbar rigid.
          if(uv.x-eye.w>.62 && position.y<pin.y-.93*eye.x){
            float tilt=clamp(inside?motion.w:motion.z,-.63,.63);
            vec4 seat=windSeats[id];
            vec3 hinge=vec3(0.,-eye.x-seat.x,0.);
            mat3 swing=turnWind(vec3(eye.y,0.,eye.z),-tilt)*turnWind(vec3(0.,1.,0.),tilt*.34);
            // Across a tilted bore the wire projects to a wider ellipse.
            // Slide the neck up by the rim slope and the increase in
            // apparent wire radius, keeping the high edge on the wire.
            float secant=1./swing[1].y;
            float slope=sin(tilt)*secant;
            float lift=seat.y*abs(slope)+seat.z*slope+seat.w*(secant-1.);
            posed=hinge+swing*(posed-hinge+vec3(0.,lift,0.));
            rotation=rotation*swing;
          }
          posed=rod*posed;
        }
        posed=pin.xyz+(bearing+body*(posed-bearing));
        objectNormal=rotation*objectNormal;
        #ifdef USE_TANGENT
          objectTangent=rotation*objectTangent;
        #endif
      }
      if(${hidden})posed=vec3(0.);
    `).replace('#include <begin_vertex>','vec3 transformed=posed;')
  }
  material.customProgramCacheKey=()=>`chime-${plaster}`
}

// Project the same hanger onto the screen for the stereo image and select
// visible corners without making the audio clock depend on the frame rate.
const yAxis=new Vector3(0,1,0)
function listeners(looks,angles,bodies){
  const pivots=bellPivots(looks.find(p=>p.original.userData.surface==='windTongue').original.userData.pivots)
  const rig=windRig(pivots,angles,bodies)
  const points=[]
  const seen=new Set()
  for(const {mesh,original,plaster} of looks){
    const {surface}=original.userData
    if(!surface?.startsWith('wind'))continue
    const part=surface==='windMount'?0:surface==='windTongue'?2:1
    if(!seen.has(original)){
      mountRig(original,rig,false,part)
      // The static hanger already has the same sector mask in vanePass.
      if(part!==0)mountRig(plaster,rig,true,part)
      seen.add(original)
    }
    if(part!==2)continue
    const level=pivots.findIndex(pair=>Math.abs(pair[0][1]-mesh.geometry.boundingBox.max.y)<.1)
    for(let i=0;i<8;i++){
      const pair=pivots[level].map((pin,inner)=>missingBell(level,inner)&(1<<i)?null:
        new Vector3().fromArray(pin).applyAxisAngle(yAxis,i*Math.PI/4))
      points.push({index:level*8+i,level,mesh,pair})
    }
  }
  return points
}

export function windChimes(looks,redraw,camera,canAnimate){
  const audio=createChime(),reduced=matchMedia('(prefers-reduced-motion:reduce)')
  const angles=new Float32Array(48*4),bodies=new Float32Array(48*2)
  const points=listeners(looks,angles,bodies)
  const button=document.getElementById('listen')
  const bellIcon=button.querySelector('svg path')
  const world=new Vector3(),screen=new Vector3()
  const modal=document.getElementById('modal')
  let key,pattern,request=0,timer,playing=false,delay=0,status
  let release=null,requested=0
  function shown(mesh){
    if(!mesh.count)return false
    for(let p=mesh;p;p=p.parent)if(!p.visible)return false
    return true
  }
  // Keep every displayed roof audible. The direction of a group follows
  // its real bearings, including when the camera orbits at tower scale.
  const positions=new Array(96)
  function spatialMix(){
    const cam=camera(),focus=bellLevel(key)
    positions.fill(null)
    for(const {index,mesh,level,pair} of points){
      if(!shown(mesh))continue
      for(let inner=0;inner<2;inner++){
        if(!pair[inner])continue
        world.copy(pair[inner]).applyMatrix4(mesh.matrixWorld)
        screen.copy(world).project(cam)
        const distance=world.distanceTo(cam.position)
        const outside=Math.max(0,Math.abs(screen.x)-1,Math.abs(screen.y)-1,Math.abs(screen.z)-1)
        const close=Math.max(0,1-distance/5)/(1+outside*2)
        const pan=Math.max(-.93,Math.min(.93,screen.x*1.75))
        const gain=(focus===undefined?1:focus===level?1.12:.57)*(.85+.28/(1+distance/24))
        positions[2*index+inner]={pan,gain,close}
      }
    }
    audio.update(positions)
  }
  function label(){
    button.setAttribute('aria-pressed',String(playing))
    button.title=playing?'停止循环播放风铃声':`循环播放六道檐的风铃声（${duration} 秒）`
    button.setAttribute('aria-label',button.title)
  }
  function stop(){
    ++request
    clearTimeout(timer);timer=0
    release=pattern&&!document.hidden?{time:performance.now(),at:audio.now,pattern}:null
    pattern=null
    bellIcon.style.transform=''
    audio.disable()
    playing=false
    label()
    redraw(false,true)
  }
  function tick(){
    timer=0
    if(document.hidden||modal.open||document.body.dataset.ready==='false')return
    if(pattern){
      if(!audio.active){stop();return}
      spatialMix()
      timer=setTimeout(tick,Math.min(85,delay||85))
    }
    // Wait for the next draw rather than adding more work while geometry
    // and textures are still transferring. Keep the audio timer independent.
    if(delay&&document.body.dataset.detail!=='refining'){
      // Don't park a whole-tower redraw in front of the next gesture.
      // Pose is sampled from the same clock on the next accepted frame.
      if(!canAnimate()){
        if(!timer)timer=setTimeout(tick,delay)
        return
      }
      if(!pattern)requested=performance.now()
      redraw(false,true)
    }
  }
  // Diameter on screen, not the selected preset: manual zoom and crops can
  // reveal bells in any view. Never animate an off-screen or hidden roof.
  function cadence(){
    const cam=camera()
    const pixels=innerHeight*cam.projectionMatrix.elements[5]*.12
    let diameter=0
    for(const {mesh,pair} of points){
      if(!shown(mesh))continue
      for(const pin of pair){
        if(!pin)continue
        world.copy(pin).applyMatrix4(mesh.matrixWorld)
        world.y-=.23
        screen.copy(world).project(cam)
        const size=pixels/(cam.isPerspectiveCamera?Math.max(.01,world.distanceTo(cam.position)):1)
        if(screen.z< -1||screen.z>1||Math.abs(screen.x)>1+2*size/innerWidth||Math.abs(screen.y)>1+3*size/innerHeight)continue
        diameter=Math.max(size,diameter)
        if(diameter>25)return 33
      }
    }
    if(!diameter)return 0
    return diameter<4?180:diameter<12?72:48
  }
  function frame(detail=document.body.dataset.detail){
    const changing=detail!==status
    status=detail
    const now=performance.now()
    const gain=reduced.matches?(pattern ? .4 : 0):1
    delay=gain?cadence():0
    // A distant leaf moves barely a pixel. If a slow GPU took longer than
    // the idle interval to accept our last draw, leave it more time next.
    if(requested&&delay>=72&&!pattern)delay+=Math.min(1600,Math.max(0,now-requested-delay))
    requested=0
    breeze(now*.001,angles,bodies,gain)
    const tilt=pattern?.pose(audio.now,angles,gain)
    if(release){
      const fade=Math.max(0,1-(now-release.time)/380)**2
      if(!fade||!gain)release=null
      else release.pattern.pose(release.at,angles,gain,fade)
    }
    if(delay&&!timer&&status!=='refining')timer=setTimeout(tick,delay)
    // At tower scale a leaf may travel less than a pixel. During playback
    // the toolbar follows the ringing clappers on the audio clock.
    if(pattern&&!reduced.matches){
      bellIcon.style.transform='rotate('+Math.round(tilt*26)+'deg)'
    }
    return !!delay&&!changing&&status!=='refining'
  }
  button.onclick=async()=>{
    if(playing){stop();return}
    const id=++request
    playing=true;label()
    const score=gusts()
    const ok=await audio.enable(score)
    if(id!==request)return
    if(!ok){
      stop()
      button.title='声音暂不可用，点击重试'
      button.setAttribute('aria-label',button.title)
      return
    }
    clearTimeout(timer);release=null
    pattern=score
    redraw(false,true)
    tick()
  }
  label()
  const resume=()=>redraw(false,true)
  reduced.addEventListener('change',()=>{bellIcon.style.transform='';resume()})
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();else resume()})
  window.addEventListener('pageshow',resume)
  window.addEventListener('pagehide',stop)
  function view(name){key=name}
  return {view,frame,stop}
}
