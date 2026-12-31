import assert from 'node:assert/strict'
import {lunarDay,lunarPosition} from '../src/lunar.js'
import {solarDay,solarPosition} from '../src/solar.js'
import {moonlight,moonProjection,moonVisibility,phaseName} from '../src/moonlight.js'
import {moonFace,radius,size} from '../src/moon-face.js'

// Independent, offline reference rows. All times are Beijing
// minutes. USNO events are rounded, and sometimes absent on a civil date.
// https://aa.usno.navy.mil/api/rstt/oneday?date=2026-05-21&coords=39.56503,113.18202&tz=8
// JPL Horizons DE441, airless observer, UTC = Beijing − 8 h:
// https://ssd.jpl.nasa.gov/api/horizons.api?COMMAND=301&CENTER=coord%40399&COORD_TYPE=GEODETIC&SITE_COORD=%27113.18201667,39.56503333,0%27&TLIST=%272026-10-25%2013:00%27&QUANTITIES=%274,10%27
// Quantity 10 gives topocentric (site above) and geocentric (center 500@399) lit fractions.
// Range = same-epoch geocentric vector norm (VECTORS, VEC_CORR=NONE, TIME_TYPE=UT).
// Phase = (Moon − Sun) ecliptic longitude in turns (quantity 31, center 500@399).
// Tilt = bearing of Sun on Moon's tangent plane, clockwise from local up,
// using Moon (301) and Sun (10) airless azimuth and elevation (quantity 4).
const references=[
  // date, rise, transit, set, sight, az, alt, geocentric lit, topocentric lit, phase, tilt, distance (km)
  ['2024-02-29',1376,211,538,150,161.56163,37.13859,0.847826,0.845098,0.627861,-127.172,402643.4],
  ['2026-03-19',387,759,1142,563,119.63559,31.40421,0.000236,7.7e-05,0.999988,146.079,373321.2],
  ['2026-03-20',411,806,1215,1150,273.60929,10.90082,0.026829,0.024173,0.051433,173.539,369078.5],
  ['2026-05-07',null,265,536,1410,113.71498,-11.71279,0.712637,0.707776,0.680339,-133.667,402227.5],
  ['2026-05-10',98,408,726,310,153.55795,28.96807,0.501334,0.500993,0.74999,-92.664,393382.4],
  ['2026-05-21',558,1018,null,1280,270.56656,32.8022,0.295597,0.291172,0.182548,131.905,370524.1],
  ['2026-05-23',705,1120,56,1151,195.31698,60.00355,0.501261,0.501908,0.250001,80.946,381005.9],
  ['2026-06-21',707,1084,null,720,89.39371,1.60312,0.423543,0.431429,0.225157,16.083,384104.3],
  ['2026-07-29',1186,null,277,1356,149.30289,22.73589,0.999673,0.999358,0.500006,172.797,399616.9],
  ['2026-10-25',1005,1418,332,1005,74.48791,-0.76517,0.990047,0.991234,0.470164,45.861,372019.6],
  ['2026-10-25',1005,1418,332,1260,117.39031,46.54253,0.993326,0.994018,0.476632,43.853,371271.6],
  ['2026-11-17',789,1108,1436,1260,221.11031,26.55014,0.506235,0.500655,0.251557,141.044,397299.4],
  ['2026-12-21',853,1311,262,72,269.32851,32.94745,0.842584,0.837616,0.370435,159.115,368625.6],
  ['2026-12-31',36,384,722,179,123.70257,23.73045,0.501344,0.494557,0.749989,-153.579,384972.0]
]
function close(actual,expected,tolerance,label,period=0){
  const d=Math.abs(actual-expected)
  const error=period?Math.min(d%period,period-d%period):d
  assert(Number.isFinite(actual)&&error<=tolerance,label+' '+actual+' vs '+expected)
}
for(const [date,rise,transit,set,minute,az,alt,lit,observed,phase,tilt,km] of references){
  const day=lunarDay(date)
  for(const [event,t] of Object.entries({rise,transit,set})){
    const actual=day[event]
    if(t===null)assert.equal(actual,null,date+' '+event)
    else close(actual,t,1,date+' '+event)
  }
  const moon=lunarPosition(date,minute)
  close(moon.azimuth,az,.05,date+' azimuth',360)
  close(moon.altitude,alt,.05,date+' altitude')
  close(moon.illumination,lit,.0005,date+' illuminated fraction')
  close(moon.observedIllumination,observed,.0005,date+' local illuminated fraction')
  close(moon.phase,phase,.0001,date+' phase',1)
  close(moon.tilt,tilt,lit<.001||lit>.999?2:.4,date+' bright limb',360)
  close(moon.distance,km,15,date+' distance')
}

// Every hour of a leap year and a common year, plus calendar boundaries.
const iso=t=>new Date(t).toISOString().slice(0,10)
const step=86400000
const last={}
for(let t=Date.UTC(2024,0,1);t<Date.UTC(2026,0,1);t+=step){
  const date=iso(t),events=lunarDay(date)
  for(const [event,minute] of Object.entries(events)){
    if(minute===null)continue
    assert(minute>=0&&minute<1440,date+' '+event)
    const instant=t/60000+minute
    // A skipped or doubled event breaks the roughly 25-hour lunar cycle.
    if(last[event]!=null){
      const gap=instant-last[event]
      assert(gap>23*60&&gap<27*60,date+' invalid '+event+' interval')
    }
    last[event]=instant
    const moon=lunarPosition(date,minute)
    if(event==='transit')close(moon.azimuth,180,.03,date+' upper transit')
    else{
      // Conventional refraction + apparent lunar radius at the horizon.
      const horizon=-34/60-Math.asin(1737.4/moon.distance)*180/Math.PI
      close(moon.altitude,horizon,.025,date+' '+event+' upper limb')
      const later=lunarPosition(date,minute+1)
      assert.equal(later.altitude>moon.altitude,event==='rise',date+' '+event+' direction')
    }
  }
  for(let minute=0;minute<1440;minute+=60){
    const m=lunarPosition(date,minute)
    assert(m.azimuth>=0&&m.azimuth<360&&Math.abs(m.altitude)<90)
    assert(Number.isFinite(m.tilt)&&Math.abs(m.apparentAltitude)<90)
    assert(m.pole>=0&&m.pole<360)
    assert(m.observedIllumination>=0&&m.observedIllumination<=1)
    assert(m.illumination>=0&&m.illumination<=1&&m.phase>=0&&m.phase<1)
  }
  assert.deepEqual(lunarPosition(date,1440),lunarPosition(iso(t+step),0))
}
for(const date of ['1900-01-01','2000-02-29','2100-12-31']){
  for(const minute of [0,1440])assert(Number.isFinite(lunarPosition(date,minute).altitude))
}
console.log('Verified USNO events, JPL Horizons lunar positions and phases, 731 Beijing days and midnight rollover')

// Dawn and moonset remove the lunar beam. The full Moon must be brighter
// than a quarter Moon at the same distance and elevation.
const full=lunarPosition('2026-10-25',1260)
// At the default 10:00 the Moon is physically above Yingxian's horizon.
// Neither sky view nor the lunar beam should show it until after sunset.
const date='2026-08-16'
const {sunrise,noon,sunset}=solarDay(date)
assert(lunarPosition(date,600).apparentAltitude>0)
for(const minute of [sunrise,600,noon,sunset]){
  const moon=lunarPosition(date,minute)
  const {altitude}=solarPosition(date,minute)
  for(const cloud of [0,.42,.92]){
    assert.deepEqual(moonVisibility(moon,altitude,cloud),{disc:0,track:0})
    assert.equal(moonlight(moon,altitude,cloud),0)
  }
}
const twilight=moonVisibility(full,-4,0)
assert(twilight.disc>0&&twilight.disc<1)
assert.deepEqual(moonVisibility(full,-12,0),{disc:1,track:.65})
for(const minute of [1200,1260]){
  const moon=lunarPosition(date,minute)
  const {altitude}=solarPosition(date,minute)
  assert.equal(moonVisibility(moon,altitude,0).disc>0,minute===1200)
  assert.equal(moonlight(moon,altitude,0)>0,minute===1200)
}
const beam=moonlight(full,-12,0)
assert(beam>0)
assert.equal(moonlight(full,1,0),0)
assert.equal(moonlight(full,-12,1),0)
assert.equal(moonlight({...full,observedIllumination:0},-12,0),0)
for(const dimmer of [
  moonlight(full,-12,.9),
  moonlight(full,-3,0),
  moonlight({...full,observedIllumination:.5},-12,0),
  moonlight({...full,apparentAltitude:3},-12,0),
  moonlight({...full,distance:405000},-12,0)
])assert(dimmer>0&&dimmer<beam)
const evening=lunarPosition('2026-08-16',1200)
assert.equal(phaseName(evening.phase),'蛾眉月')
assert(moonlight(evening,-8,0)>0)
assert.equal(moonlight(lunarPosition('2026-08-16',1260),-15,0),0)
assert.equal(phaseName(full.phase),'盈凸月')
assert.equal(phaseName(lunarPosition('2026-07-29',1356).phase),'满月')
assert.equal(phaseName(lunarPosition('2026-05-23',1260).phase),'上弦月')
assert.equal(phaseName(lunarPosition('2026-05-10',310).phase),'下弦月')
const rising=moonProjection(full,0),reverse=moonProjection(full,Math.PI)
assert(rising.x>0&&rising.y>0)
assert(Math.abs(rising.x+reverse.x)<1e-12&&rising.y===reverse.y)
assert(moonProjection(evening,0).x<0)
console.log('Verified phase labels, moonlight, extinction, orbit and the August 16 evening horizon')

// Integrate the actual phase icon independently of display exposure.
// Check both the area and the centroid of the lit lune after rotation.
const pixels=new Uint8ClampedArray(4*size*size)
for(const k of [0,.01,.16,.25,.5,.75,.96,1])for(const tilt of [0,38,90,167,255,315]){
  moonFace(pixels,{...full,tilt,observedIllumination:k})
  let area=0,x=0,y=0
  for(let i=0;i<size*size;i++){
    const a=pixels[i*4+3]/255
    area+=a
    x+=a*(i%size+.5-size/2)
    y+=a*(Math.floor(i/size)+.5-size/2)
  }
  close(area/(Math.PI*radius**2),k,.001,'lit area')
  if(k===0){assert.equal(area,0);continue}
  const angle=tilt*Math.PI/180,offset=8*radius*(1-k)/(3*Math.PI)
  close(x/area,offset*Math.sin(angle),.75,'lit centroid x')
  close(y/area,-offset*Math.cos(angle),.75,'lit centroid y')
}

// Geometry stays fixed while the pole turns the near-side relief, and
// the local direction of the Sun determines which limb darkens.
function sky(overrides={},cloud=0){
  moonFace(pixels,{...full,observedIllumination:1,pole:0,tilt:270,...overrides},true,cloud)
}
function at(u,v,channel=3){
  const index=t=>Math.floor(size/2+t*radius)
  return pixels[(index(u)+size*index(v))*4+channel]
}
const contrast=()=>at(.25,.55,1)-at(-.25,-.55,1) // southern highlands vs Mare Imbrium
sky()
const clear=contrast()
assert(clear>15&&clear<70)
sky({pole:180})
assert(contrast()<0)
sky({},.92)
assert(contrast()>0&&contrast()<clear)
sky({observedIllumination:.96})
assert(at(-.75,0)>at(.5,0)&&at(.5,0)>at(.84,0)&&at(.84,0)>at(.96,0))
sky({observedIllumination:.5,tilt:90})
assert(at(-.5,0)===0&&at(.1,0)>0&&at(.1,0)<at(.6,0))
sky({apparentAltitude:0})
assert(at(0,-.5)>0&&at(0,.5)===0)
assert(at(0,-.5,0)>at(0,-.5,2)+20)
console.log('Verified lunar phase area, bright limb, terrain contrast, cloud and horizon transitions')
