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
    vec4 box;
    float halfWidth, startY;
    vec2 cell;
    ${locate}
    else return 1.;
    // Preserve the original coordinates of the samples, but start blending
    // at the visible edge of the band, even where the padded cells overlap.
    float lower=(p.y-startY)*.28/(box.x+.28-startY);
    vec4 gap = vec4(lower,box.y-p.y,p.z-box.z,box.w-p.z);
    float edge = min(min(gap.x,gap.y),min(gap.z,gap.w));
    if (edge<=0.) return 1.;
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
    float outward=max(0.,n.z);
    ambient*=1.+.19*outward*outward*smoothstep(.21,.5,access);
    return mix(1.,ambient,smoothstep(0.,.28,edge));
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
const woods=new Set(['timber','cedar','edge','under','dark','timber_wood31','cedar_wood32','puzuoUnder','timber_wood55','end','eave_red37','post','red'])
export function timberFinish(m){
  if(!m.vertexColors||!woods.has(m.name))return
  const lacquer=m.name==='post'||m.name==='red'
  m.customProgramCacheKey=()=>lacquer?'timber-painted':'timber-natural'
  m.onBeforeCompile=shader=>{
    shader.uniforms.shelter=field
    shader.uniforms.diffuseSky=diffuseSky
    shader.vertexShader=vary+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      vTimberPoint=position;
      vTimberNormal=normal;
    `)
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
