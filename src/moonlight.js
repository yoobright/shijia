import {MathUtils} from 'three'
const {degToRad,smoothstep,clamp}=MathUtils

// Use the same solar horizon for both sky canvases and the shadow caster.
// A daytime Moon can be above the horizon, even on the default August 16.
const lunarTwilight=solarHeight=>smoothstep(-solarHeight,.9,9)
export function moonVisibility(moon,solarHeight,cloud){
  const {observedIllumination:k,apparentAltitude:h,semidiameter:r}=moon
  const night=lunarTwilight(solarHeight)
  const disc=night*smoothstep(h+r,0,2*r)*smoothstep(k,.0005,.02)*(1-.87*cloud)
  return {disc,track:night*.65}
}

// Relative brightness of the lunar beam. Magnitude phase law after
// Krisciunas & Schaefer (1991), then distance and atmospheric extinction.
// Apply a display exposure curve separately from the disc geometry.
export function moonlight(moon,solarHeight,cloud){
  const {observedIllumination:k,apparentAltitude:h,semidiameter:r,distance}=moon
  const upperLimb=h+r
  const lit=smoothstep(k,.0005,.025)
  const visible=lit*smoothstep(upperLimb,0,2*r)
  const night=lunarTwilight(solarHeight)
  if(!night||!visible||cloud>=1)return 0
  const angle=Math.acos(clamp(2*k-1,-1,1))*180/Math.PI
  const mag=.026*angle+4e-9*angle**4
  const altitude=Math.max(h,0)
  const airMass=1/(Math.sin(degToRad(altitude))+.50572*(altitude+6.07995)**-1.6364)
  const beam=10**(-.4*(mag+.19*(airMass-1)))*(384400/distance)**2
  return Math.sqrt(beam)*visible*night*(1-cloud**1.4)
}

// The painted background is a compressed sky panorama. Project the Moon
// onto the camera's horizontal right vector and local vertical. The real
// 3D illumination always uses the uncompressed topocentric direction.
export function moonProjection(moon,yaw){
  const h=degToRad(Math.max(0,moon.apparentAltitude))
  return {x:Math.sin(degToRad(moon.azimuth)+yaw)*Math.cos(h),y:Math.sin(h)}
}

export function phaseName(fraction){
  if(fraction<.018||fraction>=.982)return '新月'
  if(fraction<.232)return '蛾眉月'
  if(fraction<.268)return '上弦月'
  if(fraction<.482)return '盈凸月'
  if(fraction<.518)return '满月'
  if(fraction<.732)return '亏凸月'
  if(fraction<.768)return '下弦月'
  return '残月'
}
