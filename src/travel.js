// The visible height, rather than metres per second, determines perceived
// zoom speed. Pan further while the field is wide and ease in on the joint.
import {Spherical,Vector3,MathUtils} from 'three'
const {lerp,clamp,degToRad,radToDeg}=MathUtils

export function snapshot(camera,target){
  const orbit=new Spherical().setFromVector3(camera.position.clone().sub(target))
  const half=camera.isPerspectiveCamera?orbit.radius*Math.tan(degToRad(camera.fov/2))/camera.zoom:
    (camera.top-camera.bottom)*.5/camera.zoom
  return {orbit,half,target:target.clone(),view:{...camera.view}}
}

export function travel(camera,target,from,to,retargetAt){
  const a=from.orbit,b=to.orbit
  const turn=Math.atan2(Math.sin(b.theta-a.theta),Math.cos(b.theta-a.theta))
  const ratio=Math.log(to.half/from.half)
  const separation=from.target.distanceTo(to.target)
  const size=Math.max(from.half,to.half)
  // A long move between details on opposite sides crosses the building.
  // Use the same cut as for an interior rather than showing its inside.
  if(separation>Math.max(9,3*size)||separation>9&&Math.abs(turn)>1.1&&size<12)return
  const arc=Math.hypot(turn,b.phi-a.phi)
  const amount=arc+Math.abs(ratio)*.5+separation/size
  if(amount<.0001&&from.view.offsetY===to.view.offsetY&&a.radius===b.radius)return
  const duration=clamp(340+amount*135,360,900)
  const pa=from.view,pb=to.view,position=new Vector3()
  const aspect=pb.width/pb.height
  const range=Math.log(b.radius/a.radius)
  // A burst of new destinations can arrive while the GPU still processes
  // the previous pose. Count that wait only on a retargeted move, so the
  // old itinerary cannot restart after the new trip should have ended.
  let start=retargetAt
  return time=>{
    // Starting at the first *drawable* frame avoids skipping the flight
    // after an earlier GPU upload. Later frames use wall time, not a frame count.
    if(start===undefined)start=time-12
    const x=clamp((time-start)/duration,0,1)
    const t=x*x*(3-2*x),half=from.half*Math.exp(ratio*t)
    const pan=Math.abs(ratio)<.001?t:(half-from.half)/(to.half-from.half)
    const radius=a.radius*Math.exp(range*t)
    if(x===1)return true
    target.lerpVectors(from.target,to.target,pan)
    position.setFromSphericalCoords(radius,lerp(a.phi,b.phi,t),a.theta+turn*t)
    camera.position.copy(position).add(target)
    if(camera.isPerspectiveCamera)camera.fov=radToDeg(2*Math.atan(half/radius))
    else{
      camera.top=half;camera.bottom=-half
      camera.right=half*aspect;camera.left=-camera.right
    }
    const view=camera.view
    for(const key of ['fullWidth','fullHeight','offsetX','offsetY'])view[key]=lerp(pa[key],pb[key],t)
    camera.updateProjectionMatrix()
    return false
  }
}
