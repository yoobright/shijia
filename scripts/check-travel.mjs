import assert from 'node:assert/strict'
import {PerspectiveCamera,OrthographicCamera,Vector3,MathUtils} from 'three'
import {snapshot,travel} from '../src/travel.js'

const origin=new Vector3(),aim=new Vector3(3,19,11)
const close=(x,y)=>assert(Math.abs(x-y)<1e-7, x+' ≠ '+y)
function pose(cam,center,degrees,distance,y){
  cam.setViewOffset(800,600,0,y,800,600)
  cam.position.setFromSphericalCoords(distance,Math.PI/2,MathUtils.degToRad(degrees)).add(center)
  return snapshot(cam,center)
}
const cam=new PerspectiveCamera(18,4/3,.03,500)
const a=pose(cam,origin,174,250,60),b=pose(cam,aim,-174,2,0)
const target=origin.clone(),fly=travel(cam,target,a,b)
assert(fly)
let prev=a.half,last=0
for(let time=5000;time<6100;time+=10){
  if(fly(time)){last=time;break}
  const s=snapshot(cam,target)
  assert(Math.abs(s.orbit.theta)>3,'Orbit took the long way across north')
  assert(s.half<=prev && s.half>=b.half-1e-8)
  assert(s.view.offsetY>=0 && s.view.offsetY<=60)
  close(target.y/aim.y,(s.half-a.half)/(b.half-a.half))
  prev=s.half
}
assert(last>5350 && last<=5900)
assert(Math.abs(prev-b.half)<.001)
assert.equal(travel(cam,target,b,b),undefined)
const back=pose(cam,new Vector3(3,19,-11),0,2,0)
assert.equal(travel(cam,target,b,back),undefined,'Must not fly through an opaque wall')

const ortho=new OrthographicCamera(-8,8,6,-6,.01,200)
const south=pose(ortho,origin,0,160,15)
ortho.zoom=2
const east=pose(ortho,origin,90,160,0)
ortho.zoom=1
const turn=travel(ortho,target,south,east)
assert.equal(turn(0),false)
assert.equal(turn(240),false)
const interrupted=snapshot(ortho,target)
assert(interrupted.half>3&&interrupted.half<6)
close(ortho.right/ortho.top,4/3)
const reverse=travel(ortho,target,interrupted,south)
assert.equal(reverse(10000),false)
const start=snapshot(ortho,target)
assert(start.orbit.theta<interrupted.orbit.theta)
assert(start.orbit.theta>interrupted.orbit.theta-.01)
assert.equal(reverse(11000),true)
console.log('Verified optical zoom, shortest turn, delayed first frame, mid-flight reversal and cuts')
const latest=travel(ortho,target,interrupted,east,3000)
assert.equal(latest(4000),true,'Do not replay a queued flight after a rapid retarget')
