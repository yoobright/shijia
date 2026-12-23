import {weatherField} from './weather.js'

// The scrolls, small fins and closed ends share one narrow strip between
// the collar and belly on the sleeve atlas. Its relief reads as long grooves
// when wrapped round the tail. Leave the scale and cheek islands intact.
const scroll=`
  float repair=step(.69,vMapUv.y)*step(vMapUv.y,.80);
  vec3 clay=vec3(.249,.242,.231);
`

// The upper two storeys stretch each 46 mm slice of the
// stack across its full height. The exposed top of each animal seat also
// looks across the rows of the atlas instead of along the visible edges.
const seat=`
  bool summit=vLocalPoint.y>45.;
  float repair=max(.93*vSeat,summit ? .93 : (vLocalPoint.y>37. ? .64 : 0.));
  vec3 clay=vec3(.421,.401,.361);
  float atFoot=vLocalPoint.y<13.?18.699:vLocalPoint.y<19.?16.158:
      vLocalPoint.y<28.?15.361:vLocalPoint.y<37.?14.462:13.310;
  vec2 foot=vec2(dot(vLocalPoint.xz,vec2(.38268343,.92387953))-atFoot,
                 dot(vLocalPoint.xz,vec2(.92387953,-.38268343)));
  float contact=1.-smoothstep(.76,1.50,length(foot/vec2(.119,.083)));
  // The rolls sit over the lower edge, the cover laps the upper one.
  float rise=-vMapUv.y*(summit ? 6. : 2.);
  float overlap=.28*smoothstep(.80,1.,rise)+.24*(1.-smoothstep(.27,.54,rise));
  clay*=1.-mix(overlap,.51*contact,vSeat);
`

// Keep the octagonal flashing and its independent groove treatment.
const bed=`
  float repair=vApron.x>0. ? 0. : .69;
  vec3 clay=diffuse*vec3(.456,.431,.391);
`

// Different oblique sections through the shared mipmapped firing field
// keep the speckle size stable across side, end and horizontal surfaces.
const grain=`
  vec3 kiln=vTowerPoint;
  float firing=stain((kiln.xy+kiln.z*vec2(.50,-.76))*9.);
  float dust=stain((kiln.yz+kiln.x*vec2(.79,.51))*37.);
  float pits=stain((kiln.zx+kiln.y*vec2(.42,-.73))*138.);
  float chipped=stain((kiln.xy+kiln.z*vec2(-.63,.84))*427.);
  clay*=vec3(1.)+vec3(.41,.34,.28)*firing+.36*dust+.31*pits+.25*chipped;
  diffuseColor.rgb=mix(diffuseColor.rgb,clay,repair);
`

export function ridgeFinish(m){
  if(!m.map||!m.normalMap)return
  const type=m.name==='beast'?scroll:m.name==='course'?seat:
    m.name==='ridge_lime44'&&m.roughnessMap&&m.metalnessMap?bed:null
  if(!type)return
  const prior=m.onBeforeCompile
  m.customProgramCacheKey=()=> 'ridge-'+m.name
  m.onBeforeCompile=(shader,renderer)=>{
    prior.call(m,shader,renderer)
    if(type===scroll)weatherField(shader)
    if(type===seat){
      const varying='varying float vSeat;\n'
      shader.vertexShader=varying+shader.vertexShader.replace('#include <begin_vertex>',`
        #include <begin_vertex>
        // Only the horizontal closures have both edges at |v|=.38.
        vSeat=1.-step(.003,abs(abs(uv.y)-.38));
      `)
      shader.fragmentShader=varying+shader.fragmentShader
    }
    shader.fragmentShader=shader.fragmentShader
      .replace('#include <color_fragment>',type+grain+'\n#include <color_fragment>')
      .replace('#include <roughnessmap_fragment>',`
        #include <roughnessmap_fragment>
        roughnessFactor=mix(roughnessFactor,.84+.09*pits+.07*dust,repair);
      `)
      .replace('#include <normal_fragment_maps>',`
        // A shallow irregularity in tower space, independent of the
        // atlas tangents at the seam. Mip filtering damps it with distance.
        vec3 firedNormal=normalize(normal+mat3(viewMatrix)*vec3(pits,chipped,dust)*.112);
        #include <normal_fragment_maps>
        normal=normalize(mix(normal,firedNormal,repair));
      `)
  }
}
