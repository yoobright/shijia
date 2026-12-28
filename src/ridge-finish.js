import {mineralField,hipSegments,hipFoot} from './roof-patina.js'
import {weatherField} from './weather.js'

// The scrolls, small fins and closed ends share one narrow strip between
// the collar and belly on the sleeve atlas. Its relief reads as long grooves
// when wrapped round the tail. Leave the scale and cheek islands intact.
const scroll=`
  ${mineralField}
  float repair=float(ornament==0)*smoothstep(.678,.706,vMapUv.y)*(1.-smoothstep(.783,.809,vMapUv.y));
  vec3 clay=vec3(.224,.238,.240);
`

// The hovering camera at 16–18 s separates the pale upper edges of
// the scrolls from the shadow of the mouth. Side photographs bell-three,
// bell-four and bell-five show the worn relief and surviving blue-green
// glaze. The socket, jaws, crown and tongue use two unrelated atlases.
// Keep one mineral field over all four parts and all eight rotations.
const relief=`
  float up=inverseTransformDirection(normalize(vNormal),viewMatrix).y;
  float ridge=smoothstep(.05,.84,up+.23*dust);
  float glaze=float(vLocalPoint.y>46.)*smoothstep(-.26,.23,dust+.39*pits+.54*firing);
  float mouth=float(ornament==3);
  float horn=float(ornament==2);
  float exposed=(.16+.84*ridge)*(1.-.88*mouth);
  float scuff=smoothstep(.017,.39,dust+.56*pits+.47*chipped+.18*firing);
  float lime=exposed*(.15+.74*scuff+.11*horn)*(1.-.74*glaze);
  // Pale grit breaks up on the brows and turns over the nose. Preserve
  // the original occlusion in the nostril, tooth roots and undercut.
  vec3 fired=diffuseColor.rgb;
  fired*=1.+.29*dust+.21*pits+.16*chipped-.16*stainEdge;
  fired*=mix(vec3(1.),vec3(.62,1.14,1.12),glaze);
  fired*=1.+.23*horn-.26*mouth;
  diffuseColor.rgb=mix(fired,vec3(.56,.526,.427)*(1.+.31*pits+.22*chipped),.55*lime);
`

// The upper two storeys stretch each 46 mm slice of the
// stack across its full height. The exposed top of each animal seat also
// looks across the rows of the atlas instead of along the visible edges.
const seat=`
  ${mineralField}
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
  // V is measured in sixths. Let patches of lime bridge some of the
  // side joints but retain contact on the lowest course.
  float patinaRise=1.-smoothstep(.09,.44,rise);
  float wornBed=smoothstep(-.30,.37,mineral+.60*chips-.34*pores);
  clay*=1.+pointing*(.084*rim-.21*hollow)*(.46+.68*wornBed);
  clay*=1.-.23*stainEdge*patinaRise;
  clay=mix(clay,vec3(.525,.462,.347),.36*salt);
`

// Keep coarse stains in tower coordinates, but sample grit in metres
// along and up the ridge. A plan projection smears down a vertical bed.
// Across the rounded lip a small transverse component keeps a continuous
// chart on either side, including the horizontal return at the corner.
const ridgeGrain=`
  vec2 flank=vec2(radial+.34*acrossHip,vLocalPoint.y-.77*acrossHip);
  float flakeDust,pitDust;
  stains(flank*39.,flank*164.,flakeDust,pitDust);
  chips=mix(chips,flakeDust,.76);
  pores=mix(pores,pitDust,.84);
  salt=smoothstep(.05,.43,mineral+.62*chips+.43*pores);
  stainEdge=smoothstep(.048,.48,-mineral+.48*chips-.41*pores);
`

// Keep the octagonal flashing and its independent groove treatment.
const bed=`
  ${mineralField}
  ${hipFoot}
  ${ridgeGrain}
  float repair=vApron.x>0. ? 0. : mix(.71,.965,smoothstep(.13,.207,acrossHip));
  // The original profile stores V relative to the top of the bedding.
  // Carry fractured lime over the shoulder, darken the damp lower arris
  // and retain a small contact shadow directly under the foot tile.
  float sideWall=smoothstep(.143,.21,acrossHip);
  float drop=-1.17*vMapUv.y;
  float water=step(-1.,vMapUv.y)*smoothstep(.068,.177,drop+.036*chips+.036*mineral);
  float seam=(1.-smoothstep(.002,.049,abs(drop+.016*chips)))*(1.-smoothstep(0.,.24,tip));
  vec3 clay=diffuse*mix(vec3(.412,.396,.356),vec3(.302,.294,.273),sideWall);
  clay*=1.-.19*wetJoint-.14*stainEdge-.24*water-.24*seam;
  clay=mix(clay,vec3(.477,.438,.362),.53*salt*(1.-.77*water));
`

// Different oblique sections through the shared mipmapped firing field
// keep the speckle size stable across side, end and horizontal surfaces.
const grain=`
  vec3 kiln=vTowerPoint;
  float firing=mineral;
  float dust=chips;
  float pits=pores;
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
      ${mineralField}
      ${hipSegments}
      ${ridgeGrain}
      float wear=mineral+.43*chips;
      float scale=pores;
      float bleed=smoothstep(.06,.43,wear+.49*scale);
      float flake=smoothstep(.09,.41,-scale-.4*wear);
      // The rounded tile is unwrapped along the ridge, but the nose has
      // a separate vertical chart. Transverse distance in metres crosses
      // that seam, including the mirrored half of the foot roll.
      float transverse=acrossHip;
      float nose=step(1.,vMapUv.y);
      float edge=crownTile?smoothstep(.073,.123,transverse):smoothstep(.153,.203,transverse);
      float bridge=(crownTile?.24:.53)+.26*edge+.16*nose;
      vec3 body=mix(vec3(.36,.352,.328),vec3(.30,.312,.306),float(crownTile));
      body*=1.+.28*wear+.23*scale;
      diffuseColor.rgb=mix(diffuseColor.rgb,diffuse*body,bridge);
      if(crownTile){
        float streak=stain(vec2(radial*3.61,vLocalPoint.y*.92+sideId));
        diffuseColor.rgb*=vec3(.978,1.017,1.026)*(1.+.24*streak+.29*wear);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.467,.441,.384),.32*bleed);
      }else{
        diffuseColor.rgb*=vec3(.901,.951,.988)*(1.+.43*wear+.17*scale);
        diffuseColor.rgb*=1.-.17*flake;
      }
      // The two foot rolls are separate pieces, whereas the crown goes
      // over the centreline. Use one firing on its nose and both flanks.
      float leftFoot=(!crownTile && vLocalPoint.x<.41421356*vLocalPoint.z)?81.:0.;
      float hipTone=textureLod(firingField,(vec2(hipSeed+leftFoot,piece*43.+7.)+.5)/256.,0.).r-.5;
      float dull=visiblePiece*(.29*hipFire-.14*nose);
      diffuseColor.rgb*=vec3(1.+dull)+vec3(.37,.048,-.36)*hipTone*visiblePiece;
      float weathered=clamp(salt*(.33+.28*edge+.17*nose)+.11*bleed,0.,.79);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.521,.472,.368)*(1.+.28*chips+.19*pores),weathered);
      diffuseColor.rgb*=1.-.23*stainEdge*(crownTile?.5:.91)+.17*chips;
      // The mineral specks at 17 s persist on the ridge and both foot
      // rolls. They gather on the overlaps and thin towards the peak.
      float speck=smoothstep(.392,.591,chips+.53*pores+.29*mineral)
                  *visiblePiece*(.54+.29*edge+.14*nose);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.719,.684,.605),speck);
      // A broken wash wraps over the hip where it meets the pale apron.
      // Stop it at the first overlap, below the spire's separate seat.
      float heel=step(vLocalPoint.y,45.)*(1.-smoothstep(.10,.92,unit+.27*chips+.23*wear));
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.468,.420,.338)*(1.+.41*chips+.33*pores),
                           heel*(.38+.43*bleed));`).replace('#include <roughnessmap_fragment>',`
      #include <roughnessmap_fragment>
      roughnessFactor=clamp(mix(roughnessFactor,.853,bridge)+.07*bleed+.074*flake+.077*weathered
                        +.079*hipFire*visiblePiece-(crownTile?.04:0.)+.074*speck+.054*heel,.72,.97);
    `).replace('#include <normal_fragment_maps>',`
      // Preserve the rounded profile and break the tangent-space texture
      // discontinuity with a shared, fine-scale pitted normal.
      vec3 clayNormal=normalize(normal+mat3(viewMatrix)*vec3(scale,wear,scale-wear)*.074);
      #include <normal_fragment_maps>
      normal=normalize(mix(normal,clayNormal,bridge)
                       +mat3(viewMatrix)*vec3(pores,-pores,chips)*(.091+.067*weathered));
    `)
  }
}

export function ridgeFinish(m){
  if(!m.map||!m.normalMap)return
  if(m.name==='cap2_ceramic47'||m.name==='trim_lime46')return hipClay(m)
  const ornament=['beast','maskSkin','maskCrown','maskMouth'].indexOf(m.name)
  const type=ornament>=0?scroll:m.name==='course'?seat:
    m.name==='ridge_lime44'&&m.roughnessMap&&m.metalnessMap?bed:null
  if(!type)return
  const prior=m.onBeforeCompile
  m.customProgramCacheKey=()=>type===scroll?'ridge-beast':'ridge-'+m.name
  m.onBeforeCompile=(shader,renderer)=>{
    prior.call(m,shader,renderer)
    if(type===scroll){
      weatherField(shader)
      shader.uniforms.ornament={value:ornament}
      shader.fragmentShader='uniform int ornament;\n'+shader.fragmentShader
    }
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
      .replace('#include <color_fragment>',type+grain+(type===scroll?relief:'')+(type===seat?`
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
        ${type===scroll?`
        roughnessFactor=clamp(roughnessFactor+.14*lime+.05*mouth-.21*glaze,.43,.99);
        `:''}
      `)
      .replace('#include <normal_fragment_maps>',`
        // A shallow irregularity in tower space, independent of the
        // atlas tangents at the seam. Mip filtering damps it with distance.
        vec3 firedNormal=normalize(normal+mat3(viewMatrix)*vec3(pits,chipped,dust)*.112);
        #include <normal_fragment_maps>
        normal=normalize(mix(normal,firedNormal,repair));
        ${type===scroll?`
        normal=normalize(normal+mat3(viewMatrix)*vec3(chipped,pits,-dust)*(.049+.13*lime));
        `:''}
        ${type===seat?`
        // Lift just the surviving edges of the beds. Minification already
        // fades both the mask and the corresponding colour.
        normal=normalize(normal+mat3(viewMatrix)*vec3(0.,.105*pointing*(rim-hollow),0.));
        `:''}
      `)
  }
}
