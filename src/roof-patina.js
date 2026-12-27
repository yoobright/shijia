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
  float mineral=stain(rockUV*2.45);
  float chips=stain(rockUV*33.);
  float pores=stain((vTowerPoint.zx+vTowerPoint.y*vec2(.21,-.31))*131.);
  float salt=smoothstep(.062,.45,mineral+.54*chips+.31*pores);
  float stainEdge=smoothstep(.045,.46,-mineral+.53*chips-.25*pores);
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
  float shift=(cover?.19:.44)*laneDrift+(cover?.22:.30)*spacing;
  vec2 firedUV=vMapUv;
  firedUV.y+=shift*(cover?1.:1.-edgeBlend)*(1.-.3*toHip)/7.;
  #define vMapUv firedUV
  #define vNormalMapUv firedUV
  #define vRoughnessMapUv firedUV
  #define vMetalnessMapUv firedUV
`
