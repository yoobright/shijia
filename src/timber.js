import {turnedMember} from './wood-turns.js'
import {weatherField} from './weather.js'
import {dripShadow,bindEaves} from './lip.js'
import cells from './timber-bounds.json' with {type:'json'}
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
// Select the first ceiling above a point. In a gap or below the
// lowest volume the lower gap is nonpositive; above the last volume
// the upper one is nonpositive. Both return the unmodified room light.
const boxes={value:new Float32Array(cells.flatMap(([,low,high,z,end])=>[low,high,z,end]))}
const frames={value:new Float32Array(cells.flatMap(([x,low],i)=>
  [Math.max(low,cells[i-1]?.[2]??low),x,i%5,Math.floor(i/5)]))}
const ceilings=cells.slice(0,-1).map(([,,h])=>h.toFixed(3))
const locate=ceilings.map(h=>`(1.-step(p.y,${h}))`).join('+')
const vary='varying vec3 vTimberNormal;\n'
const sample=`
  uniform highp sampler3D shelter;
  uniform vec4 timberBoxes[${cells.length}], timberFrames[${cells.length}];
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
    int band=int(${locate});
    vec4 box=timberBoxes[band],frame=timberFrames[band];
    float startY=frame.x,halfWidth=frame.y;
    vec2 cell=frame.zw;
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
    float balcony=step(16.,p.y)*float(1-(band&1));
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
  vec3 pt=vLocalPoint;
  if(pt.z>9.2){
    // Elevation, depth of the beam face in section, outer plane along Z.
    vec3 joint=pt.y<10.?vec3(7.842,.350,15.068):pt.y<15.?vec3(12.361,.360,11.623):
      pt.y<24.?vec3(21.102,.350,11.122):pt.y<32.?vec3(29.864,.330,10.743):
      pt.y<41.?vec3(38.575,.325,10.311):vec3(46.313,.320,9.723);
    float gap=joint.x-pt.y;
    float seam=1.-smoothstep(.0,.063,abs(gap));
    // A round post rises in front of the beam into the same height band.
    // Fade out the board response before the curved post surface.
    float column=smoothstep(.002,.085,pt.z-joint.z);
    float beam=(1.-smoothstep(joint.y-.012,joint.y+.072,gap))*
               (1.-column*smoothstep(-.083,.032,gap));
    seam*=1.-.94*column;
    float neck=1.-smoothstep(.0,.37,max(0.,gap));
    vec3 oldPost=pt.y>17.8?vec3(.955,.905,.939)*(1.-.15*neck):vec3(1.);
    diffuseColor.rgb*=mix(oldPost,vec3(1.055,1.07,1.10),beam)*(1.-.35*seam);
  }
`
// Retain the scanned long grain and end grain. Iron-red paint survives
// in the protected parts of the arms. Sun and wear expose lighter wood
// at the outward cuts. Work in metres, independent of atlas or LOD.
const bracketPaint=`
  vec3 n=normalize(vTimberNormal);
  vec2 uvWear=vec2(vLocalPoint.x+.67*vLocalPoint.z,vLocalPoint.y);
  uvWear+=vTowerPoint.xz*.19;
  float patches,breaks;
  stains(uvWear*vec2(3.8,9.2),uvWear*vec2(22.,86.),patches,breaks);
  float fibre=dot(sampledDiffuseColor.rgb,vec3(.35,.52,.13));
  float endCut=step(.75,vMapUv.y);
  float bare=smoothstep(.21,.68,fibre+.49*patches+.25*breaks+.21*endCut);
  vec3 pigment=mix(vec3(1.085,.872,1.0),vec3(1.09,1.09,1.02),bare);
  float cut=max(0.,n.z);
  diffuseColor.rgb*=pigment*(1.+.16*patches+.22*cut*cut);
  // The ground-storey porch has deep red sheltered rebates and bleached
  // end grain. Retain the original wood map, vary its finish in member space.
  float porchZone=(1.-smoothstep(9.48,9.85,vLocalPoint.y))*smoothstep(13.87,14.36,vLocalPoint.z);
  if(porchZone>0.){
    float y=vLocalPoint.y;
    vec2 delta=vLocalPoint.xz-vec2(6.205955,14.9825);
    float u=dot(delta,vec2(.9238795,-.3826834));
    float corner=smoothstep(4.71,4.87,vLocalPoint.x);
    // Rotate the grain about the shoulder without sliding it by the
    // whole bay width as the mapping changes direction at the corner.
    float along=mix(vLocalPoint.x-4.79,u+1.308,corner);
    float front=mix(n.z,dot(n.xz,vec2(.3826834,.9238795)),corner);
    float face=smoothstep(.42,.94,front);
    vec2 grain=vec2(along,y);
    float fleck=stain(grain*vec2(103.,148.)+uvWear*4.);
    float worn=smoothstep(-.18,.34,.78*patches+.61*breaks+.55*fleck+.36*bare);
    float cheek=corner*face*(1.-smoothstep(9.02,9.36,y));
    float cutLight=face*(.46+.54*endCut);
    float red=smoothstep(.22,.6,.77*patches+.18-.27*bare+.32*breaks);
    vec3 wood=diffuseColor.rgb;
    float lower=1.-smoothstep(8.38,8.67,y);
    float base=lower*(1.-corner);
    vec3 chalk=mix(vec3(.108,.083,.068),vec3(.145,.092,.052),corner)*worn*(.48+.52*cutLight);
    wood=wood*mix(vec3(.81,.80,.83),vec3(1.05,.95,.78),corner)+chalk;
    wood*=1.+.30*breaks+.38*fleck;
    // A remnant of cinnabar follows the recessed top edge of the corner arm.
    float lip=smoothstep(8.874,8.933,y+.028*breaks+.051*patches)*(1.-smoothstep(8.96,9.005,y));
    float paint=lip*cheek*smoothstep(.18,.30,abs(u))*(1.-smoothstep(1.10,1.43,abs(u)));
    wood=mix(wood,vec3(.504,.061,.021)*(1.+.76*patches+.63*fleck),paint*.86);
    wood=mix(wood,wood*vec3(1.19,.47,.38),red*.72);
    // Narrow seasonal checks run along the grain, fading into the
    // original atlas before their width drops below a screen pixel.
    float level=mix(y<8.52?8.359:8.682,y<8.54?8.347:8.823,corner);
    float drift=stain(vec2(along*5.,level*17.));
    float line=y-level-.014*drift-.005*breaks-.017*mix(vLocalPoint.x,u,corner);
    float width=max(.001,fwidth(line));
    float crack=1.-smoothstep(.001,.006+width,abs(line));
    float shoulder=mix(abs(vLocalPoint.x),abs(u),corner);
    float split=crack*smoothstep(.11,.42,shoulder)*(1.-smoothstep(.005,.023,width));
    wood*=1.-mix(.47,.78,corner)*split*face*smoothstep(-.3,.12,drift+.5*breaks);
    // Shade the mortises while keeping an amber rim on the exposed cuts.
    float rim=1.-smoothstep(.006,.044,min(abs(y-8.493),abs(y-8.714)));
    float contact=corner*rim*(1.-smoothstep(.87,1.12,abs(u)));
    wood*=1.-.49*contact;
    // Avoid blackening the two broad shoulders and the central end cut
    // with the former overlapping arms' vertex shadow.
    float seats=corner*face*(1.-smoothstep(8.73,8.91,y));
    float shoulderLight=1.-smoothstep(.61,.78,abs(abs(u)-.41));
    wood+=seats*shoulderLight*vec3(.118,.082,.048)*(.73+.55*worn+.37*fleck);
    // The original baked cavity colours assumed that the bottom cross
    // arm lay in shadow behind the board. Restore ground bounce here.
    vec3 exposed=vec3(.245,.184,.144)*(1.+.55*patches+.68*breaks+.51*fleck);
    wood+=exposed*base*(.45+.55*face);
    wood*=mix(vec3(.87,.88,.94),vec3(1.02,.96,.84),corner);
    diffuseColor.rgb=mix(diffuseColor.rgb,wood*(1.+.33*cutLight+cheek*.29),porchZone);
  }
`
// The square flying rafters are sun-bleached. The round ends behind
// them are darker, often with an open check around the heart. Keep the
// existing end-grain map, which offsets the pith separately on each cut.
const eaveCuts=`
  #include <map_fragment>
  vec3 tipNormal=normalize(vTimberNormal);
  vec2 place=vTowerPoint.xz+vLocalPoint.y*vec2(.36,.05);
  float wear=stain(place*4.3);
  if(fascia){
    float contact=dripContact(vLocalPoint,vTowerPoint.xz,.0245);
    float face=smoothstep(.64,.94,tipNormal.z);
    float rub=stain(vec2(vLocalPoint.x*9.,vLocalPoint.y*84.)+place);
    vec3 wood=diffuseColor.rgb;
    float faded=smoothstep(.12,.61,wear+.68*rub);
    wood=mix(wood,vec3(.17,.115,.084),faded*.35);
    diffuseColor.rgb=mix(diffuseColor.rgb,wood*(.72+.25*wear+.23*rub-.37*contact),face);
  }else if(abs(tipNormal.x)<.38245){
    // The sloped round ends have a downward component, the square
    // cuts are vertical. Exclude the hip beam at sin(pi/8).
    float lower=step(.10,-tipNormal.y);
    vec2 delta=(vMapUv-.47)*7.2;
    float pixel=max(fwidth(delta.x),fwidth(delta.y));
    float detail=1.-smoothstep(.10,.69,pixel);
    float radius=length(delta);
    float fibre,pore;
    stains(delta*vec2(8.,17.)+place,delta*29.+place,fibre,pore);
    float heart=1.-smoothstep(.06,.36,radius+.14*fibre+.12*wear);
    // Adjacent rafter cuts can have identical normals. Use the position
    // of the pith as well, so their radial checks do not repeat in unison.
    float mark=fract(vCutOrigin+lower*dot(tipNormal,vec3(67.32,21.7,113.41)));
    float angle=mark*6.283185;
    vec2 along=vec2(cos(angle),sin(angle));
    float split=abs(dot(delta,along)+.29*fibre+.16*wear);
    float check=(1.-smoothstep(.012,.065+.36*pixel,split))*smoothstep(-.3,.39,dot(delta,vec2(-along.y,along.x)));
    // Integrate hairline contrast over a pixel on the sloped round
    // cuts, where a view from below compresses just one axis.
    float footprint=fwidth(dot(delta,along));
    check*=(.24+.76*fract(mark*17.37))*min(1.,.062/max(.001,footprint));
    check*=1.-smoothstep(.74,1.08,radius+.09*fibre);
    float fray=smoothstep(.64,1.2,radius+.48*fibre);
    float loss=detail*(.26*fibre+.26*pore+.24*fray-.68*max(heart,check));
    vec3 aged=mix(vec3(1.10,.99,.91),vec3(.51,.38,.345),lower);
    vec3 pigment=mix(vec3(.85,.80,.78),aged,detail);
    diffuseColor.rgb*=pigment*max(.12,1.+.44*wear+loss*mix(.53,1.,lower));
  }
`
const woods=new Set(['timber','cedar','edge','under','dark','timber_wood31','cedar_wood32','puzuoUnder','timber_wood55','end','eave_red37','post','red'])
export function timberFinish(m){
  if(!m.vertexColors||!woods.has(m.name))return
  // End-grain caps catch light along the eave. Retain the baked joint shadows.
  if(m.name==='end')m.color.multiplyScalar(1.21)
  const turned=turnedMember(m)
  const bracket=m.userData.surface==='puzuo'
  const eave=m.name==='end'||m.name==='eave_red37'
  m.customProgramCacheKey=()=>turned?'timber-turn':eave?'timber-eave':'timber-natural'
  m.onBeforeCompile=shader=>{
    shader.uniforms.shelter=field
    shader.uniforms.timberBoxes=boxes
    shader.uniforms.timberFrames=frames
    shader.uniforms.diffuseSky=diffuseSky
    // The weather field already carries the exact local vertex position.
    weatherField(shader)
    shader.vertexShader=vary+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      vTimberNormal=normal;
    `)
    if(eave){
      bindEaves(shader)
      const cut='varying float vCutOrigin;\n'
      shader.vertexShader=cut+shader.vertexShader.replace('#include <uv_vertex>',`
        #include <uv_vertex>
        vCutOrigin=0.;
        #ifdef USE_TANGENT
          vCutOrigin=1.73*(dot(position,tangent.xyz)-.44*uv.x);
        #endif
        #ifdef USE_INSTANCING
          vCutOrigin+=dot(instanceMatrix[2].xz,vec2(3.62,7.87));
        #endif
      `)
      shader.fragmentShader=cut+shader.fragmentShader
      shader.uniforms.fascia={value:m.name==='eave_red37'}
      shader.fragmentShader='uniform bool fascia;\n'+dripShadow+shader.fragmentShader.replace('#include <map_fragment>',eaveCuts)
    }else if(turned){
      shader.uniforms.bracketWood={value:bracket}
      shader.vertexShader='uniform bool bracketWood;\n'+shader.vertexShader
      shader.fragmentShader='uniform bool bracketWood;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
        #include <map_fragment>
        if(bracketWood){${bracketPaint}}
        else if(paintedWood){${paintJoint}}
      `)
    }
    shader.fragmentShader=vary+sample+shader.fragmentShader
      .replace('#include <lights_fragment_begin>',`
        float openSky=timberLight(vLocalPoint,normalize(vTimberNormal),vColor.g);
        ${turned?'if(paintedWood)openSky=mix(1.,openSky,.58);':''}
        vec3 bounced=openSky*mix(vec3(.78,1.,1.32),vec3(1.),min(1.,openSky));
        ${lighting}
      `)
      .replace('#include <lights_fragment_end>',`
        #include <lights_fragment_end>
        reflectedLight.indirectDiffuse *= bounced;
      `)
  }
}
