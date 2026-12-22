import {weatherField} from './weather.js'
import cells from './timber-bounds.json'
import {Data3DTexture,LinearFilter,RedFormat,ShaderChunk} from 'three'

// Ten local volumes share one byte per probe. Coordinates always refer to
// the unrotated bay, so streaming, storey separation and orbiting all use
// the same light field. The smaller model has identical object coordinates.
const W=144,H=40,D=56
function volume(bytes,w,h,d){
  const t=new Data3DTexture(bytes,w,h,d)
  t.format=RedFormat
  t.minFilter=t.magFilter=LinearFilter
  t.needsUpdate=true
  return t
}
const diffuseSky={value:0}
export function timberSky(cloud){diffuseSky.value=cloud}
const field={value:volume(new Uint8Array([117]),1,1,1)}
export async function loadTimberLight(unpack){
  try{
    const bytes=await unpack('assets/timber-light.bin.gz?v=shelter35')
    if(bytes.byteLength!==W*H*D*10)throw Error('Invalid light volume')
    const prior=field.value
    field.value=volume(new Uint8Array(bytes),W,H*5,D*2)
    prior.dispose()
  }catch{
    // The placeholder leaves a neutral sky response and the original contact colours.
  }
}

// Half width, floor, ceiling, inner/outer limits in model metres. Each
// level occupies a padded cell so trilinear interpolation never crosses it.
const locate=cells.map(([x,low,high,z,end],i)=>
  `if(p.y>=${low.toFixed(3)} && p.y<=${high.toFixed(3)}) {
    box = vec4(${low.toFixed(3)},${high.toFixed(3)},${z.toFixed(3)},${end.toFixed(3)});
    // The porch roof meets the first eave inside the lower padding.
    startY = ${Math.max(low,cells[i-1]?.[2]??low).toFixed(3)};
    halfWidth = ${x.toFixed(3)};
    cell = vec2(${i%5}.,${Math.floor(i/5)}.);
  }`).join('else ')
const vary='varying vec3 vTimberPoint;\nvarying vec3 vTimberNormal;\n'
const sample=`
  uniform highp sampler3D shelter;
  uniform float diffuseSky;
  float timberLight(vec3 p,vec3 n,float tone) {
    // Four upper chambers seen through the lattice. Their joists continue
    // well behind the sampled eave volumes, where the sky is occluded.
    float room=1.;
    if(p.y>18.){
      float wall=p.y<25.?11.16:p.y<33.?10.73:p.y<41.?10.25:9.71;
      float inside=wall-p.z;
      room=mix(1.,.19,smoothstep(.46,2.22,inside));
    }
    vec4 box;
    float halfWidth, startY;
    vec2 cell;
    ${locate}
    else return room;
    // Preserve the original coordinates of the samples, but start blending
    // at the visible edge of the band, even where the padded cells overlap.
    float lower=(p.y-startY)*.28/(box.x+.28-startY);
    vec4 gap = vec4(lower,box.y-p.y,p.z-box.z,box.w-p.z);
    float edge = min(min(gap.x,gap.y),min(gap.z,gap.w));
    if (edge<=0.) return room;
    vec3 pos=p+.085*n;
    vec3 uv=vec3(.5+pos.x/(2.*halfWidth),(pos.y-box.x)/(box.y-box.x),(pos.z-box.z)/(box.w-box.z));
    vec3 padding=.51/vec3(${W}.,${H}.,${D}.);
    uv=clamp(uv,padding,1.-padding);
    uv.yz=(uv.yz+cell)/vec2(5.,2.);
    float access=texture(shelter,uv).r;
    float ambient=.252+.77*smoothstep(.244,.767,access);
    // The older vertex contact term already darkens joints strongly.
    ambient+=.23*(1.-smoothstep(.09,.40,tone))*(1.-ambient);
    // Skylight scattered by cloud cover reaches farther into an open bay.
    ambient=mix(ambient,1.,.37*diffuseSky);
    // Light reflected by the roof immediately below a balcony reaches
    // the exposed arms. The joints inboard still see little of that roof.
    float outward=max(0.,n.z);
    float balcony=step(16.,p.y)*(1.-mod(cell.x+cell.y*5.,2.));
    float reflected=smoothstep(.11,.58,access)*(.22+.78*outward);
    ambient+=reflected*(.22+.40*balcony)*(.65+.35*diffuseSky);
    ambient*=1.+.19*outward*outward*smoothstep(.21,.5,access);
    return min(room,mix(1.,ambient,smoothstep(0.,.28,edge)));
  }
`

// The hemisphere and the unshadowed bounce can reach only the visible
// part of the sky. The sun has its own shadow map, including at low angles.
const directional='getDirectionalLightInfo( directionalLight, directLight );'
const lighting=ShaderChunk.lights_fragment_begin.replace(directional,`
  ${directional}
  #if UNROLLED_LOOP_INDEX >= NUM_DIR_LIGHT_SHADOWS
    directLight.color *= bounced;
  #endif
`)
// Local elevations of the junction between each architrave and the
// bearing board. The outer ring of posts stops below the projecting board.
const paintJoint=`
  #include <map_fragment>
  vec3 pt=vTimberPoint;
  if(pt.z>9.2){
    // Elevation, depth of the beam face in section, outer plane along Z.
    vec3 joint=pt.y<10.?vec3(7.842,.350,15.068):pt.y<15.?vec3(12.361,.360,11.623):
      pt.y<24.?vec3(21.102,.350,11.122):pt.y<32.?vec3(29.864,.330,10.743):
      pt.y<41.?vec3(38.575,.325,10.311):vec3(46.313,.320,9.723);
    float gap=joint.x-pt.y;
    float seam=1.-smoothstep(.0,.071,abs(gap));
    // A round post rises in front of the beam into the same height band.
    // Fade out the board response before the curved post surface.
    float column=smoothstep(.002,.042,pt.z-joint.z);
    float beam=(1.-smoothstep(joint.y-.012,joint.y+.072,gap))*
               (1.-column*smoothstep(-.008,.0,gap));
    float neck=1.-smoothstep(.0,.37,max(0.,gap));
    vec3 oldPost=pt.y>17.8?vec3(.76,.86,1.025)*(1.-.24*neck):vec3(1.);
    diffuseColor.rgb*=mix(oldPost,vec3(.99,1.12,1.26),beam)*(1.-.35*seam);
  }
`
// Retain the scanned long grain and end grain. Iron-red paint survives
// in the protected parts of the arms. Sun and wear expose lighter wood
// at the outward cuts. Work in metres, independent of atlas or LOD.
const bracketPaint=`
  #include <map_fragment>
  vec3 n=normalize(vTimberNormal);
  vec2 uvWear=vec2(vLocalPoint.x+.67*vLocalPoint.z,vLocalPoint.y);
  uvWear+=vTowerPoint.xz*.19;
  float patches=stain(uvWear*vec2(3.8,9.2));
  float breaks=stain(uvWear*vec2(22.,86.));
  float fibre=dot(sampledDiffuseColor.rgb,vec3(.35,.52,.13));
  float endCut=step(.75,vMapUv.y);
  float bare=smoothstep(.21,.68,fibre+.49*patches+.25*breaks+.21*endCut);
  vec3 pigment=mix(vec3(1.085,.872,1.0),vec3(1.09,1.09,1.02),bare);
  float cut=max(0.,n.z);
  diffuseColor.rgb*=pigment*(1.+.16*patches+.22*cut*cut);
`
const woods=new Set(['timber','cedar','edge','under','dark','timber_wood31','cedar_wood32','puzuoUnder','timber_wood55','end','eave_red37','post','red'])
export function timberFinish(m){
  if(!m.vertexColors||!woods.has(m.name))return
  // End-grain caps catch light along the eave. Retain the baked joint shadows.
  if(m.name==='end')m.color.multiplyScalar(1.21)
  const lacquer=m.name==='post'||m.name==='red'
  const bracket=m.userData.surface==='puzuo'
  m.customProgramCacheKey=()=>bracket?'timber-bracket':lacquer?'timber-painted':'timber-natural'
  m.onBeforeCompile=shader=>{
    shader.uniforms.shelter=field
    shader.uniforms.diffuseSky=diffuseSky
    shader.vertexShader=vary+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      vTimberPoint=position;
      vTimberNormal=normal;
    `)
    if(bracket){
      weatherField(shader)
      shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',bracketPaint)
    }
    if(lacquer)shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',paintJoint)
    shader.fragmentShader=vary+sample+shader.fragmentShader
      .replace('#include <lights_fragment_begin>',`
        float openSky=timberLight(vTimberPoint,normalize(vTimberNormal),vColor.g);
        ${lacquer?'openSky=mix(1.,openSky,.58);':''}
        vec3 bounced=openSky*mix(vec3(.78,1.,1.32),vec3(1.),min(1.,openSky));
        ${lighting}
      `)
      .replace('#include <lights_fragment_end>',`
        #include <lights_fragment_end>
        reflectedLight.indirectDiffuse *= bounced;
      `)
  }
}
