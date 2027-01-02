import {claySections} from './tile-sections.js'
import {eaves} from './roof-tiles.js'

// Radial stations in metres from scripts/ridges/profiles.py, including
// the overhang of each end face. The two runs have different real joints.
//          root   foot end   cap end  bed tip   feet   caps
export const hips=[
  [12.696, 18.906, 18.569, 19.541, 16, 17],
  [12.306, 16.352, 16.022, 17.013, 10, 11],
  [11.779, 15.566, 15.224, 16.183,  9, 10],
  [11.233, 14.668, 14.324, 15.218,  9,  9],
  [10.642, 13.495, 13.214, 14.348,  7,  7],
  [ 1.442, 12.401, 12.407, 13.623, 27, 31]
]
function byHeight(expressions){
  return expressions.map((entry,i)=>(i===eaves.length-1?'':`vLocalPoint.y<${eaves[i].below}.?`)+entry).join(':')
}
export const hipStations=`
  vec4 alongHip=${byHeight(hips.map(([a,b,c,d])=>`vec4(${a},${b},${c},${d})`))};
  float radial=dot(vec2(abs(vLocalPoint.x),vLocalPoint.z),vec2(.38268343,.92387953));
  float acrossHip=abs(dot(vec2(abs(vLocalPoint.x),vLocalPoint.z),vec2(.92387953,-.38268343)));
`
export const hipSegments=`
  ${hipStations}
  vec2 pieces=${byHeight(hips.map(([,,,,a,b])=>`vec2(${a}.,${b}.)`))};
  float count=crownTile?pieces.y:pieces.x;
  float unit=(radial-alongHip.x)*count/((crownTile?alongHip.z:alongHip.y)-alongHip.x);
  // The nose lies at an integer station on a separate atlas island.
  // Assign it to the preceding piece. Do not add another line of joints.
  float piece=clamp(floor(unit-.002),0.,count-1.);
  float visiblePiece=1.-smoothstep(.13,.65,fwidth(unit));
  vec2 azimuth=vec2(dot(vLocalPoint.xz,vTowerPoint.xz),
     dot(vec2(vLocalPoint.z,-vLocalPoint.x),vTowerPoint.xz))/dot(vLocalPoint.xz,vLocalPoint.xz);
  float sideId=floor(dot(azimuth,vec2(41.,107.))+.5);
  float hipSeed=sideId+floor(alongHip.x*50.)+(crownTile?19.:0.);
  float hipFire=textureLod(firingField,(vec2(piece*17.,hipSeed)+.5)/256.,0.).r-.5;
`

// The same oblique slice of the tower crosses the pan, lime bed, hip
// courses, end tiles and both slopes. It follows the tower during an orbit
// or floor explosion. Filtered noise uses the existing mipmapped kiln field.
export const mineralField=`
  vec2 rockUV=vTowerPoint.xz+vTowerPoint.y*vec2(.37,-.49);
  float mineral,chips,pores;
  stains(rockUV*2.45,rockUV*33.,(vTowerPoint.zx+vTowerPoint.y*vec2(.21,-.31))*131.,mineral,chips,pores);
  float salt=smoothstep(.062,.45,mineral+.54*chips+.31*pores);
  float stainEdge=smoothstep(.045,.46,-mineral+.53*chips-.25*pores);
`
// Both islands of a drip meet in the same run of damp clay. Use
// tower-space grain and a common slope over the short buried return
// instead of exposing alternating triangles from two unrelated charts.
export const panCollar=`
  vec3 dampClay=vec3(.199,.198,.187)*(1.+.37*mineral+.27*chips+.19*pores-.17*stainEdge);
  if(vLocalPoint.y<13.){
    // Pale fines follow the raised sides of the pan onto the nose.
    // Exposed clay survives in the low spots beside the two sockets.
    float flecks=smoothstep(-.28,.34,.7*chips+.48*mineral+.33*pores);
    vec3 fines=vec3(.432,.417,.388)*(1.+.33*chips+.21*pores+.23*mineral);
    dampClay=mix(dampClay,fines,.44+.49*flecks);
  }
  diffuseColor.rgb=mix(diffuseColor.rgb,dampClay,collarMask);
`
export const collarNormal=`
  vec3 collarUp=mat3(viewMatrix)*vec3(0.,1.,0.);
  vec3 collarN=collarUp+.29*collarAxis+
      (chips*collarAxis+pores*cross(collarUp,collarAxis))*.131;
  normal=normalize(mix(normal,faceDirection*collarN,.68*collarMask));
`
export const hipFoot=`
  ${hipStations}
  // The lime fillet tapers almost to a point under the corner end cap.
  float tip=clamp((radial-alongHip.y-.004)/(alongHip.w-alongHip.y-.004),0.,1.);
  float width=.213*(1.-.40*tip-.41*pow(tip,9.));
  float bedGap=acrossHip-width+.084*mineral+.041*chips+.016*pores;
  float toHip=1.-smoothstep(-.048,.194,bedGap);
  float wetJoint=(1.-smoothstep(.008,.092,abs(bedGap-.022)))*(.34+.66*stainEdge);
`

// Deform the atlas itself, so the albedo, relief, roughness and procedural
// joint all move together. Interpolate exposure down a course, never across
// a crown. Pan phase changes are hidden under the overlapping barrel.
export const lapUV=`
  bool cover=tileCover;
  float lane=vMapUv.x*5.;
  float acrossLane=fract(lane)-.5;
  float edgeBlend=smoothstep(.396,.50,abs(acrossLane));
  float focused=1.-smoothstep(.16,.58,fwidth(vMapUv.y*7.)+.43*fwidth(lane));
  float column=floor(vFiredBay.x+(cover?.5:0.));
  vec2 kilnKey=vec2(column*13.+vFiredBay.y*3.,vFiredBay.y*19.+(cover?73.:0.));
  float laneDrift=textureLod(firingField,(kilnKey+.5)/256.,0.).r-.5;
  float spacing=textureLod(firingField,(kilnKey+vec2(.5,vMapUv.y*4.9+39.))/256.,0.).r-.5;
  // Neighboring pan joints are staggered more than the covers.
  // Keep pitch and the lip at the leading tile fixed.
  float shift=(cover?.25:1.13)*laneDrift+(cover?.26:.54)*spacing;
  vec2 firedUV=vMapUv;
  firedUV.y+=shift*(cover?1.:1.-edgeBlend)*(1.-.3*toHip)/7.;
  float laneNo=mod(floor(lane),5.);
  float stagger=laneNo<.5?0.:laneNo<1.5?.048:laneNo<2.5?-.09:laneNo<3.5?.106:-.044;
  // A softly arched, weathered leading edge across the trough.
  // Carry the same offset into the colour, roughness and normal maps.
  float curve=(cover?.10:-.082)*acrossLane*acrossLane;
  if(!cover){
    float bend=focused*(1.-edgeBlend)*(1.-toHip);
    // Roofseat. Only the shallow centre of the scooped leading edge
    // is visible between two covers. Tilt each piece across the run,
    // keeping all four maps and the relief at the same joint.
    float bow=bend*(((-.17+.19*laneDrift)*acrossLane+.42*spacing+
                  .26*laneDrift)*acrossLane+.012*chips+.018*mineral);
    firedUV.y+=bow/7.;
  }
  // Cancel the phase baked into each lane on the porch. Put the
  // atlas seam, roughness, lip and shadow on the same ring.
  bool seated=cover && vLocalPoint.y<13.;
  bool rolledLip=vFiredBay.w<0. && vMapUv.y*7.>58.5;
  if(seated)firedUV.y=vMapUv.y-(stagger+curve)/7.;
  float firedRow=firedUV.y*7.+stagger+curve;
  float lipWall=0.,lipFoot=0.,rowOffset=0.,lipPitch=0.,lapFront=0.;
  // Intersect the viewing ray with a sloping tile and the short vertical
  // edge of the next course. Solve the sawtooth in one step without a
  // texture search. At a reverse angle, choose the nearer overhanging tile.
  ${claySections}
  int storey=int(floor(vFiredBay.y*.125+.01));
  bool southPan=!cover && abs(vFiredBay.y-24.)<.25;
  vec4 cut=sections[storey];
  bool highPan=storey==5&&!cover;
  float aa=clamp(.72*fwidth(firedRow),.002,highPan?.183:.062);
  {
    vec3 n=normalize(vNormal);
    vec3 viewRay=isOrthographic?vec3(0.,0.,1.):normalize(vViewPosition);
    // The curved cover and the shorter pan have independent gauges.
    // Suppress the cut at the buried foot, not at the UV island seam.
    vec3 along=cross(vAcross,n);
    vec3 down=along*inversesqrt(max(.001,dot(along,along)));
    float lapLength=abs(vFiredBay.w);
    // A foreshortened, exposed shoulder can show more of the lip
    // than the top of the next tile, especially just above the drip.
    float reveal=cover?1.-smoothstep(storey==0?.93:.64,storey==0?1.52:1.36,abs(vRoll.x)):1.-edgeBlend;
    float rise=(cover?cut.y:cut.x)*focused*reveal*(1.-.90*toHip);
    rise*=1.+.22*laneDrift-.23*cut.w*stainEdge;
    if(storey==5)rise*=smoothstep(2.61,3.53,vLocalPoint.z);
    lipPitch=rise/lapLength;
    float cosine=max(highPan?.086:storey==0?.034:.21,dot(n,viewRay));
    float advance=rolledLip?0.:clamp(dot(down,viewRay)*lipPitch/cosine,-.21,highPan?.48:storey==0?.82:.21);
    float start=fract(firedRow-.5*advance);
    float ramp=(start+(start < -advance ? 1.:0.))/(1.-advance);
    float wall=clamp((1.-start)/max(.0001,advance),0.,1.);
    // Do not blend texture coordinates at the wrap. The height already
    // tends to zero there. Smooth only the coverage of the cut face.
    float span=.5*max(0.,advance);
    lapFront=fract(start+span+.5)-.5;
    float distanceToWall=abs(lapFront);
    lipWall=(1.-smoothstep(span-aa,span+aa,distanceToWall))*smoothstep(.003,.019,advance);
    // At the leading edge start wraps from 1 to 0. The bottom of
    // the cut must not jump back to its lit upper face mid-pixel.
    lipFoot=(storey==0||highPan)?smoothstep(-span-aa,span+aa,lapFront):1.-wall;
    if(rolledLip){
      lipFoot=smoothstep(-.011,.011,lapFront);
      lipWall=(1.-smoothstep(max(0.,.011-aa),.011+aa,distanceToWall))*min(1.,.018/aa);
    }
    rowOffset=advance*(min(ramp,wall)-.5)-.007*lipWall;
    firedUV.y+=rowOffset/7.;
  }
  #define vMapUv firedUV
  #define vNormalMapUv firedUV
  #define vRoughnessMapUv firedUV
  #define vMetalnessMapUv firedUV
`
