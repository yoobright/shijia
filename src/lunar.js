// Meeus, Astronomical Algorithms, 2nd ed., chapters 12, 22, 40, 47–48, 53.
// Inputs are civil minutes since midnight at UTC+8. All angles used by
// the public API are degrees, except phase (one turn from new to new).
import {lat,lon,midnight,j2000,ephemeris} from './solar.js'

const {cos,sin,asin,atan2,hypot}=Math
const rad=Math.PI/180
const degrees=x=>(x/rad%360+360)%360
const earth=6378.137,flattening=1/298.257223563 // WGS84
const sinLat=sin(lat),cosLat=cos(lat)
const f=(1-flattening)**2
const prime=earth/hypot(cosLat,(1-flattening)*sinLat)
const rhoX=prime*cosLat,rhoZ=prime*f*sinLat

// Tables 47.A and B. Multipliers of elongation, solar mean anomaly,
// lunar mean anomaly and argument of latitude. Coefficients are in
// millionths of a degree for longitude and latitude, metres for range.
const longitudeRange=[
  [0,0,1,0,6288774,-20905355],[2,0,-1,0,1274027,-3699111],
  [2,0,0,0,658314,-2955968],[0,0,2,0,213618,-569925],
  [0,1,0,0,-185116,48888],[0,0,0,2,-114332,-3149],
  [2,0,-2,0,58793,246158],[2,-1,-1,0,57066,-152138],
  [2,0,1,0,53322,-170733],[2,-1,0,0,45758,-204586],
  [0,1,-1,0,-40923,-129620],[1,0,0,0,-34720,108743],
  [0,1,1,0,-30383,104755],[2,0,0,-2,15327,10321],
  [0,0,1,2,-12528,0],[0,0,1,-2,10980,79661],
  [4,0,-1,0,10675,-34782],[0,0,3,0,10034,-23210],
  [4,0,-2,0,8548,-21636],[2,1,-1,0,-7888,24208],
  [2,1,0,0,-6766,30824],[1,0,-1,0,-5163,-8379],
  [1,1,0,0,4987,-16675],[2,-1,1,0,4036,-12831],
  [2,0,2,0,3994,-10445],[4,0,0,0,3861,-11650],
  [2,0,-3,0,3665,14403],[0,1,-2,0,-2689,-7003],
  [2,0,-1,2,-2602,0],[2,-1,-2,0,2390,10056],
  [1,0,1,0,-2348,6322],[2,-2,0,0,2236,-9884],
  [0,1,2,0,-2120,5751],[0,2,0,0,-2069,0],
  [2,-2,-1,0,2048,-4950],[2,0,1,-2,-1773,4130],
  [2,0,0,2,-1595,0],[4,-1,-1,0,1215,-3958],
  [0,0,2,2,-1110,0],[3,0,-1,0,-892,3258],
  [2,1,1,0,-810,2616],[4,-1,-2,0,759,-1897],
  [0,2,-1,0,-713,-2117],[2,2,-1,0,-700,2354],
  [2,1,-2,0,691,0],[2,-1,0,-2,596,0],
  [4,0,1,0,549,-1423],[0,0,4,0,537,-1117],
  [4,-1,0,0,520,-1571],[1,0,-2,0,-487,-1739],
  [2,1,0,-2,-399,0],[0,0,2,-2,-381,-4421],
  [1,1,1,0,351,0],[3,0,-2,0,-340,0],
  [4,0,-3,0,330,0],[2,-1,2,0,327,0],
  [0,2,1,0,-323,1165],[1,1,-1,0,299,0],
  [2,0,3,0,294,0],[2,0,-1,-2,0,8752]
]
const latitude=[
  [0,0,0,1,5128122],[0,0,1,1,280602],[0,0,1,-1,277693],
  [2,0,0,-1,173237],[2,0,-1,1,55413],[2,0,-1,-1,46271],
  [2,0,0,1,32573],[0,0,2,1,17198],[2,0,1,-1,9266],
  [0,0,2,-1,8822],[2,-1,0,-1,8216],[2,0,-2,-1,4324],
  [2,0,1,1,4200],[2,1,0,-1,-3359],[2,-1,-1,1,2463],
  [2,-1,0,1,2211],[2,-1,-1,-1,2065],[0,1,-1,-1,-1870],
  [4,0,-1,-1,1828],[0,1,0,1,-1794],[0,0,0,3,-1749],
  [0,1,-1,1,-1565],[1,0,0,1,-1491],[0,1,1,1,-1475],
  [0,1,1,-1,-1410],[0,1,0,-1,-1344],[1,0,0,-1,-1335],
  [0,0,3,1,1107],[4,0,0,-1,1021],[4,0,-1,1,833],
  [0,0,1,-3,777],[4,0,-2,1,671],[2,0,0,-3,607],
  [2,0,2,-1,596],[2,-1,1,-1,491],[2,0,-2,1,-451],
  [0,0,3,-1,439],[2,0,2,1,422],[2,0,-3,-1,421],
  [2,1,-1,1,-366],[2,1,0,1,-351],[4,0,0,1,331],
  [2,-1,1,1,315],[2,-2,0,-1,302],[0,0,1,3,-283],
  [2,1,1,-1,-229],[1,1,0,-1,223],[1,1,0,1,223],
  [0,1,-2,-1,-220],[2,1,-1,-1,-220],[1,0,1,1,-185],
  [2,-1,-2,-1,181],[0,1,2,1,-177],[4,0,-2,-1,176],
  [4,-1,-1,-1,166],[1,0,1,-1,-164],[4,0,1,-1,132],
  [1,0,-1,-1,-119],[4,-1,0,-1,115],[2,-2,0,1,107]
]

// Approximate TT−UT1 in seconds, at decade boundaries. Modern anchors
// from https://maia.usno.navy.mil/ser7/deltat.data, earlier epochs and
// projections from https://eclipse.gsfc.nasa.gov/SEhelp/deltatpoly2004.html
const decade=[-2.8,10.4,21.2,24.1,24.4,29.1,33.1,40.2,50.5,56.9,
  63.8,66.1,69.4,70,78,93,113.7,135.1,157,179.6,202.7,226.5]
function deltaT(days){
  const u=Math.max(0,10+days/3652.5),i=Math.floor(u)
  return decade[i]+(decade[i+1]-decade[i])*(u-i)
}

function coordinates(minutes){
  // Earth rotation uses UT (approximated by UTC), orbital terms use TT.
  const days=(minutes-j2000)/1440
  const tt=minutes+deltaT(days)/60,t=(tt-j2000)/(1440*36525)
  const L=rad*(218.3164477+t*(481267.88123421+t*(-.0015786+t*(1/538841-t/65194000))))
  const D=rad*(297.8501921+t*(445267.1114034+t*(-.0018819+t*(1/545868-t/113065000))))
  const M=rad*(357.5291092+t*(35999.0502909+t*(-.0001536+t/24490000)))
  const P=rad*(134.9633964+t*(477198.8675055+t*(.0087414+t*(1/69699-t/14712000))))
  const F=rad*(93.272095+t*(483202.0175233+t*(-.0036539+t*(-1/3526000+t/863310000))))
  const E=1-.002516*t-.0000074*t*t,weights=[1,E,E*E]
  const A=rad*(119.75+131.849*t)
  let dl=3958*sin(A)+1962*sin(L-F)+318*sin(rad*(53.09+479264.29*t)),dr=0
  let db=-2235*sin(L)+382*sin(rad*(313.45+481266.484*t))+175*sin(A-F)+175*sin(A+F)+127*sin(L-P)-115*sin(L+P)
  for(const [d,m,p,f,l,r] of longitudeRange){
    const arg=d*D+m*M+p*P+f*F,weight=weights[Math.abs(m)]
    dl+=weight*l*sin(arg)
    dr+=weight*r*cos(arg)
  }
  for(const [d,m,p,f,b] of latitude)db+=weights[Math.abs(m)]*b*sin(d*D+m*M+p*P+f*F)
  const sun=ephemeris(tt)
  const node=rad*(125.04452-1934.136261*t+.0020708*t*t)
  const nutation=(-17.2*sin(node)-1.32*sin(2*sun.lambda)-.23*sin(2*L)+.21*sin(2*node))*rad/3600
  const lambda=L+dl*1e-6*rad+nutation,beta=db*1e-6*rad,distance=385000.56+dr*.001
  const sidereal=rad*(280.46061837+360.98564736629*days+.000387933*t*t-t*t*t/38710000+lon)+nutation*cos(sun.tilt)

  // Rotate into the meridian frame and move the origin to the observer.
  // Applying parallax before projection makes both the sky and the
  // horizon crossings use the same topocentric direction.
  const c=cos(sidereal),s=sin(sidereal),ce=cos(sun.tilt),se=sin(sun.tilt)
  function local(l,b,r,parallax=1){
    const x=r*cos(b)*cos(l),y=r*cos(b)*sin(l),z=r*sin(b)
    const q=y*ce-z*se,w=y*se+z*ce-parallax*rhoZ
    const along=x*c+q*s-parallax*rhoX
    return {east:q*c-x*s,north:w*cosLat-along*sinLat,up:along*cosLat+w*sinLat}
  }
  const {east,north,up}=local(lambda,beta,distance)
  const horizontal=hypot(east,north)
  const alt=atan2(up,horizontal),az=atan2(east,north)
  const range=hypot(horizontal,up),semidiameter=asin(1737.4/range)/rad
  return {az,alt,east,semidiameter,distance,range,lambda,beta,sun,local,node:node+nutation}
}

// Standard-atmosphere refraction, bounded below the visible horizon.
// At first and last appearance use 34 arcminutes at the upper limb.
function refraction(h){
  if(h<=-1)return Math.max(0,(h+2)*34/60)
  return Math.max(0,Math.min(34,1.02/Math.tan(rad*(h+10.3/(h+5.11)))))/60
}

export function lunarPosition(isoDate,minutes){
  const {az,alt,semidiameter,distance,range,lambda,beta,sun,local,node}=coordinates(midnight(isoDate)+minutes)
  const solarRange=149597870.7*(1-sun.e*sun.e)/(1+sun.e*cos(sun.anomaly))
  const separation=lambda-sun.lambda
  const elongation=cos(beta)*cos(separation)
  const phaseAngle=atan2(Math.sqrt(Math.max(0,1-elongation*elongation)),distance/solarRange-elongation)
  // Project the Sun onto the lunar tangent plane. Clockwise from the
  // observer's zenith: 0° upper limb lit, 90° right, 270° left.
  function project({east,north,up}){
    const right=east*cos(az)-north*sin(az)
    const forward=east*sin(az)+north*cos(az)
    const above=up*cos(alt)-forward*sin(alt)
    return {angle:degrees(atan2(right,above)),right,above,depth:up*sin(alt)+forward*cos(alt)}
  }
  const light=project(local(sun.lambda,0,solarRange))
  // Mean lunar north pole (Meeus ch. 53). Project a direction, without
  // parallax. The maria turn with the local vertical, independently of phase.
  const pole=project(local(node+90*rad,(90-1.54242)*rad,1,0)).angle
  // The Earth-centred fraction matches almanacs. From the tower the
  // observer sees a slightly different Sun–Moon–observer phase angle.
  const towardObserver=range-light.depth
  const observedIllumination=.5+.5*towardObserver/hypot(towardObserver,light.right,light.above)
  const altitude=alt/rad
  return {azimuth:degrees(az),altitude,apparentAltitude:altitude+refraction(altitude),
    illumination:(1+cos(phaseAngle))/2,observedIllumination,phase:degrees(separation)/360,
    tilt:light.angle,pole,distance,semidiameter}
}

export function lunarDay(isoDate){
  const start=midnight(isoDate),events={rise:null,set:null,transit:null}
  function sample(t){
    const {alt,semidiameter,east}=coordinates(start+t)
    return {t,horizon:alt/rad+34/60+semidiameter,east}
  }
  function crossing(a,b,key){
    // Bracketed secant interpolation, refined to below a second.
    let x
    for(let i=0;i<12;i++){
      x=sample(a.t-a[key]*(b.t-a.t)/(b[key]-a[key]))
      if(Math.abs(x[key])<1e-7)break
      if((x[key]<0)===(a[key]<0))a=x
      else b=x
    }
    return x.t<1440?x.t:null
  }
  // At 39.56°N consecutive horizon crossings are over 8 h apart.
  // Check both senses independently: a civil day may have a set first,
  // or no rise, set or upper meridian passage within the day.
  let a=sample(0)
  for(let t=240;t<=1440;t+=240){
    const b=sample(t)
    if(a.horizon<0&&b.horizon>=0)events.rise=crossing(a,b,'horizon')
    if(a.horizon>=0&&b.horizon<0)events.set=crossing(a,b,'horizon')
    if(a.east>=0&&b.east<0)events.transit=crossing(a,b,'east')
    a=b
  }
  return events
}
