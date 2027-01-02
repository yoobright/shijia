import assert from 'node:assert/strict'
import {photoSun,porchLightViews} from '../src/photo-sun.js'
import {solarDay,solarPosition} from '../src/solar.js'

// US Naval Observatory, 39.56503 N, 113.18202 E. Times in Beijing minutes.
// https://aa.usno.navy.mil/api/rstt/oneday?date=2026-06-21&coords=39.56503,113.18202&tz=8
// https://aa.usno.navy.mil/api/celnav?date=2026-06-21&time=00:00&coords=39.56503,113.18202
// Celnav uses UTC. Compare uncorrected Sun zn and hc, in degrees.
const references=[
  // date, rise, upper transit, set, time of sight, azimuth, altitude
  ['2024-02-29',422,760,1098,630,140.18904,33.90988],
  ['2026-03-20',391,755,1119,720,166.537805,49.469015],
  ['2026-06-21',300,749,1198,480,84.559267,31.797793],
  ['2026-09-23',375,740,1103,900,232.781871,36.063941],
  ['2026-12-22',465,746,1027,960,228.470731,9.59963]
]
const close=(a,b,tolerance,label)=>assert(Math.abs(a-b)<tolerance,label+' '+a+' vs '+b)
for(const [date,rise,noon,set,minutes,az,alt] of references){
  const day=solarDay(date),sun=solarPosition(date,minutes)
  close(day.sunrise,rise,1,date+' sunrise')
  close(day.noon,noon,1,date+' noon')
  close(day.sunset,set,1,date+' sunset')
  close(sun.azimuth,az,.02,date+' azimuth')
  close(sun.altitude,alt,.02,date+' altitude')
}

const iso=stamp=>new Date(stamp).toISOString().slice(0,10)
const dayMs=86400000
for(let t=Date.UTC(2024,0,1);t<Date.UTC(2026,0,1);t+=dayMs){
  const date=iso(t),{sunrise,noon,sunset}=solarDay(date)
  assert(0<sunrise&&sunrise<noon&&noon<sunset&&sunset<1440)
  close(solarPosition(date,sunrise).altitude,-.833,.00001,date+' morning horizon')
  close(solarPosition(date,sunset).altitude,-.833,.00001,date+' evening horizon')
  close(solarPosition(date,noon).azimuth,180,.00001,date+' solar south')
  for(let minute=0;minute<1440;minute+=60){
    const {azimuth,altitude}=solarPosition(date,minute)
    assert(azimuth>=0&&azimuth<360&&altitude>=-90&&altitude<=90)
    assert.equal(altitude>-.833,minute>sunrise&&minute<sunset)
  }
  assert.deepEqual(solarPosition(date,1440),solarPosition(iso(t+dayMs),0))
}
console.log('Verified USNO positions and times, 731 Beijing days and 24:00 rollover')


// Source clock readings, not inferred from the colour of the roof.
// In particular both afternoon stations see a western sun.
for(const [key,date,time,az,alt] of [
  ['porch','2025-06-04','08:12:47',88,34.36],
  ['roofseat','2013-08-30','12:43:06',187.32,59.19],
  ['ironwork','2013-08-30','13:02:15',196.34,58.43],
  ['air','2019-09-28','17:07:15',256.98,12.27],
  ['side','2018-08-02','16:46:41',267.44,31.61],
]){
  const shot=photoSun(key)
  assert.equal(shot.date,date)
  assert.equal(shot.time,time)
  close(shot.azimuth,az,.02,key+' azimuth')
  close(shot.altitude,alt,.02,key+' altitude')
}
for(const key of ['se','ea','ne','no','we']){
  const shot=photoSun(key+'0')
  for(let i=1;i<=5;i++)assert.deepEqual(photoSun(key+i),shot)
  assert(shot.azimuth<90&&shot.altitude>33&&shot.altitude<36)
}
for(const [alias,source]of [['porch','ea0'],['e1','ea0'],['north','no0']]){
  assert.deepEqual(photoSun(alias),photoSun(source))
}
for(const [key,view]of Object.entries(porchLightViews)){
  assert(/^sun\//.test(key)&&photoSun(key.slice(4)))
  assert(view.length===9&&view.every(Number.isFinite)&&view[7]>0)
}
assert.equal(photoSun('compare'),undefined)
assert.equal(photoSun('e0'),undefined)
console.log('Checked source clocks, shared exposures and',Object.keys(porchLightViews).length,'photographic viewpoints')
