import {weatherField} from './weather.js'

// The scrolls, small fins and closed ends share one narrow strip between
// the collar and belly on the sleeve atlas. Its relief reads as long grooves
// when wrapped round the tail. Leave the scale and cheek islands intact.
const scroll=`
  float repair=smoothstep(.678,.706,vMapUv.y)*(1.-smoothstep(.783,.809,vMapUv.y));
  vec3 clay=vec3(.224,.238,.240);
`

// The upper two storeys stretch each 46 mm slice of the
// stack across its full height. The exposed top of each animal seat also
// looks across the rows of the atlas instead of along the visible edges.
const seat=`
  bool summit=vLocalPoint.y>45.;
  float repair=max(.93*vSeat,summit ? .93 : (vLocalPoint.y>37. ? .64 : 0.));
  vec3 clay=vec3(.387,.382,.353);
  float atFoot=vLocalPoint.y<13.?18.699:vLocalPoint.y<19.?16.158:
      vLocalPoint.y<28.?15.361:vLocalPoint.y<37.?14.462:13.310;
  vec2 foot=vec2(dot(vLocalPoint.xz,vec2(.38268343,.92387953))-atFoot,
                 dot(vLocalPoint.xz,vec2(.92387953,-.38268343)));
  // The short end uses transverse UVs instead of the long face's radial U.
  // Continue the fired grain across the two arrises of that return.
  float returnEdge=1.-smoothstep(.009,.082,abs(foot.x));
  repair=max(repair,.56*returnEdge);
  float contact=1.-smoothstep(.76,1.50,length(foot/vec2(.119,.083)));
  // The rolls sit over the lower edge, the cover laps the upper one.
  // The stack has 6, 6, 7, 8, 3 and 1 courses. Its V coordinate is
  // always one sixth per course. A fixed factor of 2 was putting the
  // cap's contact halfway down the long lower stacks.
  float courses=vLocalPoint.y<19.?6.:vLocalPoint.y<28.?7.:
                vLocalPoint.y<37.?8.:summit?1.:3.;
  float rise=-vMapUv.y*6./courses;
  float overlap=.28*smoothstep(.80,1.,rise)+.24*(1.-smoothstep(.27,.54,rise));
  clay*=1.-mix(overlap,.51*contact,vSeat);
  // Keep the shallow beds legible even where the vertically stretched
  // sheet is suppressed. Never print transverse grooves on the flat lid.
  float pointing=(1.-vSeat)*detail;
  clay*=1.+pointing*(.084*rim-.21*hollow);
`

// Keep the octagonal flashing and its independent groove treatment.
const bed=`
  float haunch=abs(dot(vLocalPoint.xz,vec2(.92387953,-.38268343)));
  float repair=vApron.x>0. ? 0. : mix(.69,.91,smoothstep(.13,.212,haunch));
  vec3 clay=diffuse*vec3(.441,.431,.407);
`

// Different oblique sections through the shared mipmapped firing field
// keep the speckle size stable across side, end and horizontal surfaces.
const grain=`
  vec3 kiln=vTowerPoint;
  float firing=stain((kiln.xy+kiln.z*vec2(.50,-.76))*9.);
  float dust=stain((kiln.yz+kiln.x*vec2(.79,.51))*37.);
  float pits=stain((kiln.zx+kiln.y*vec2(.42,-.73))*138.);
  float chipped=stain((kiln.xy+kiln.z*vec2(-.63,.84))*427.);
  float crust=smoothstep(.13,.49,.64*dust+.46*pits+.38*firing);
  clay*=vec3(1.)+vec3(.48,.34,.19)*firing+.32*dust+.28*pits+.17*chipped;
  clay=mix(clay,vec3(.553,.523,.459),.36*crust);
  diffuseColor.rgb=mix(diffuseColor.rgb,clay,repair);
`

// Hip crown and narrow fillet at the foot have separate fired bodies.
// Use distance along the hip instead of world Z to avoid stripes across
// the ridge. Colour breaks are estimates, not additional modelled joints.
function hipClay(m){
  m.customProgramCacheKey=()=> 'hip-clay'
  m.onBeforeCompile=shader=>{
    weatherField(shader)
    shader.uniforms.crownTile={value:m.name==='cap2_ceramic47'}
    shader.fragmentShader='uniform bool crownTile;\n'+shader.fragmentShader.replace(
      '#include <map_fragment>',`
      #include <map_fragment>
      float station=length(vLocalPoint.xz);
      float wear=stain(vTowerPoint.xz*3.1+.5*vLocalPoint.y);
      float scale=stain((vTowerPoint.xy+vTowerPoint.z*vec2(.62,-.54))*61.);
      float bleed=smoothstep(.06,.43,wear+.49*scale);
      float flake=smoothstep(.09,.41,-scale-.4*wear);
      // The rounded tile is unwrapped along the ridge, but the nose has
      // a separate vertical chart. Transverse distance in metres crosses
      // that seam, including the mirrored half of the foot roll.
      float transverse=abs(dot(vLocalPoint.xz,vec2(.92387953,-.38268343)));
      float nose=step(1.,vMapUv.y);
      float edge=crownTile?smoothstep(.073,.123,transverse):smoothstep(.153,.203,transverse);
      float bridge=.24+.29*edge+.17*nose;
      vec3 body=mix(vec3(.36,.352,.328),vec3(.30,.312,.306),float(crownTile));
      body*=1.+.28*wear+.23*scale;
      diffuseColor.rgb=mix(diffuseColor.rgb,diffuse*body,bridge);
      if(crownTile){
        float streak=stain(vec2(station*3.61,vLocalPoint.y*.92));
        diffuseColor.rgb*=vec3(.978,1.017,1.026)*(1.+.24*streak+.29*wear);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.467,.441,.384),.32*bleed);
      }else{
        diffuseColor.rgb*=vec3(.901,.951,.988)*(1.+.43*wear+.17*scale);
        diffuseColor.rgb*=1.-.17*flake;
      }`).replace('#include <roughnessmap_fragment>',`
      #include <roughnessmap_fragment>
      roughnessFactor=clamp(mix(roughnessFactor,.853,bridge)+.07*bleed+.074*flake-(crownTile?.04:0.),.72,.97);
    `).replace('#include <normal_fragment_maps>',`
      // Preserve the rounded profile and break the tangent-space texture
      // discontinuity with a shared, fine-scale pitted normal.
      vec3 clayNormal=normalize(normal+mat3(viewMatrix)*vec3(scale,wear,scale-wear)*.074);
      #include <normal_fragment_maps>
      normal=normalize(mix(normal,clayNormal,bridge));
    `)
  }
}

export function ridgeFinish(m){
  if(!m.map||!m.normalMap)return
  if(m.name==='cap2_ceramic47'||m.name==='trim_lime46')return hipClay(m)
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
      .replace('#include <color_fragment>',type+grain+(type===seat?`
        // Replace the strip's diagonal vertex ramp with the shadow of
        // the upper course. Preserve the contact of the horizontal seat.
        vec3 mortarColour=diffuseColor.rgb;
        #include <color_fragment>
        float courseOcclusion=.777-.14*pointing*hollow-.067*overlap;
        diffuseColor.rgb=mix(diffuseColor.rgb,mortarColour*courseOcclusion,.39*(1.-vSeat));
      `:'\n#include <color_fragment>'))
      .replace('#include <roughnessmap_fragment>',`
        #include <roughnessmap_fragment>
        roughnessFactor=mix(roughnessFactor,.849+.058*pits+.07*dust+.057*crust,repair);
      `)
      .replace('#include <normal_fragment_maps>',`
        // A shallow irregularity in tower space, independent of the
        // atlas tangents at the seam. Mip filtering damps it with distance.
        vec3 firedNormal=normalize(normal+mat3(viewMatrix)*vec3(pits,chipped,dust)*.112);
        #include <normal_fragment_maps>
        normal=normalize(mix(normal,firedNormal,repair));
        ${type===seat?`
        // Lift just the surviving edges of the beds. Minification already
        // fades both the mask and the corresponding colour.
        normal=normalize(normal+mat3(viewMatrix)*vec3(0.,.105*pointing*(rim-hollow),0.));
        `:''}
      `)
  }
}
