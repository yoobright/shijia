// Wooden Pagoda of Yingxian, UNESCO Tentative List 5803
// https://whc.unesco.org/en/tentativelists/5803/
const rad=Math.PI/180,lat=39.56503333*rad,lon=113.18201667
export {lat,lon}
const {sin,cos,tan,asin,acos,atan2}=Math
const meanNoon=720+4*(120-lon) // Beijing time, UTC+8, 120° E meridian
export const midnight=date=>Date.parse(date+'T00:00:00+08:00')/60000
export const j2000=Date.UTC(2000,0,1,12)/60000

// NOAA solar calculator (Meeus), https://gml.noaa.gov/grad/solcalc/
// Evaluate the declination and equation of time at the observation instant.
export function ephemeris(epochMinutes){
  const t=(epochMinutes-j2000)/(1440*36525)
  const l=(280.46646+t*(36000.76983+.0003032*t))*rad
  const m=(357.52911+t*(35999.05029-.0001537*t))*rad
  const e=.016708634-t*(.000042037+.0000001267*t)
  const center=(1.914602-t*(.004817+.000014*t))*sin(m)
    +(.019993-.000101*t)*sin(2*m)+.000289*sin(3*m)
  const omega=(125.04-1934.136*t)*rad
  const lambda=l+(center-.00569-.00478*sin(omega))*rad
  const tilt=(23+(26+(21.448-t*(46.815+t*(.00059-.001813*t)))/60)/60+.00256*cos(omega))*rad
  const y=tan(tilt/2)**2
  const correction=y*sin(2*l)-2*e*sin(m)+4*e*y*sin(m)*cos(2*l)
    -.5*y*y*sin(4*l)-1.25*e*e*sin(2*m)
  return {lambda,tilt,anomaly:m+center*rad,e,declination:asin(sin(tilt)*sin(lambda)),transit:meanNoon-4*correction/rad}
}

// Degrees clockwise from true north and geometric altitude of the solar centre.
export function solarPosition(isoDate,minutes){
  const {declination:d,transit}=ephemeris(midnight(isoDate)+minutes)
  const hour=(minutes%1440-transit)*rad/4
  const east=-cos(d)*sin(hour)
  const north=cos(lat)*sin(d)-sin(lat)*cos(d)*cos(hour)
  const up=sin(lat)*sin(d)+cos(lat)*cos(d)*cos(hour)
  return {azimuth:(atan2(east,north)/rad+360)%360,altitude:asin(up)/rad}
}

// Beijing minutes since midnight. The conventional -0.833° horizon includes
// refraction and the Sun's radius. No local terrain or building occlusion.
export function solarDay(isoDate){
  const start=midnight(isoDate)
  function event(side){
    let time=meanNoon
    for(let i=0;i<3;i++){
      const {declination:d,transit}=ephemeris(start+time)
      const hour=acos((sin(-.833*rad)-sin(lat)*sin(d))/(cos(lat)*cos(d)))
      time=transit+side*4*hour/rad
    }
    return time
  }
  return {sunrise:event(-1),noon:event(0),sunset:event(1)}
}
