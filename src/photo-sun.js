import {solarPosition} from './solar.js'

// Camera-local times interpreted in China Standard Time. The ground
// survey is by Yumeto, the DJI frame by Charlie fong and the northern
// oblique by Felix Filnkoessl. Each crop shares its source's direction.
// Cloud is a simulation choice, not weather metadata.
const shots={
  // Zhangzhugang, telephoto from the south. The GPS clock differs
  // from DateTimeOriginal by six seconds on the original frame.
  roofseat:['2013-08-30','12:43:06',8],
  // Zhangzhugang, looking up at the ironwork from the south-west.
  ironwork:['2013-08-30','13:02:15',4],
  se:['2025-06-04','08:08:26'],ea:['2025-06-04','08:12:47'],
  ne:['2025-06-04','08:13:25'],no:['2025-06-04','08:16:22'],
  we:['2025-06-04','08:18:24'],
  air:['2019-09-28','17:07:15'],
  side:['2018-08-02','16:46:41',26]
}
export function photoSun(id){
  const key=({porch:'ea',e1:'ea',north:'no'})[id]||
    (/^(se|ea|ne|no|we)[0-5]$/.test(id)?id.slice(0,2):id)
  if(!Object.hasOwn(shots,key))return
  const [date,time,cloud=0]=shots[key]
  const [h,m,s]=time.split(':').map(Number)
  const minutes=h*60+m+s/60
  const {azimuth,altitude}=solarPosition(date,minutes)
  return {date,time,minutes,azimuth,altitude,cloud}
}

// Camera centres fitted to the five ground photos in tower coordinates.
// Aim at the centre of the exposed course. The original crops use an
// off-axis principal point, so reframe for orbiting without moving the eye.
// [east, height, south, compass bearing of the face], metres and degrees.
const stations={
  ea0:[38.810,1.347,0.155,90],
  se0:[26.655,1.796,26.962,45],
  no0:[0.107,4.183,-37.532,180],
  we0:[-40.717,1.850,-0.185,-90],
  ne0:[27.916,2.013,-27.365,135],
}
const rad=Math.PI/180
function camera([east,y,south],[x,h,z],height,width){
  const d=Math.hypot(east-x,south-z),lift=y-h
  const fov=2*Math.atan(.5*height/Math.hypot(d,lift))/rad
  return [x,h,z,Math.atan2(east-x,south-z)/rad,Math.atan2(lift,d)/rad,height,width,fov,1]
}
function lookAt(eye){
  const theta=eye[3]*rad
  return camera(eye,[17.94*Math.sin(theta),9.23,17.94*Math.cos(theta)],1.66,3.18)
}
export const porchLightViews={
  ...Object.fromEntries(Object.entries(stations).map(([id,eye])=>['sun/'+id,lookAt(eye)])),
  'sun/porch':lookAt(stations.ea0),
  // Average of the central pan runs and alternating discs on the fifth eave.
  'sun/roofseat':camera([-.746,1.421,186.028],[-.048,50.207,7.67],6.76,15.08),
  // Preserve the stations but frame enough of the slope to see the
  // boundary between the open and protected lengths in both views.
  'sun/air':camera([-92.691,38.762,81.680],[-11.27,9.94,11.27],6.3,10.5),
  'sun/side':camera([9.951,4.896,-40.627],[1.44,9.66,-16.03],2.75,5.1)
}
