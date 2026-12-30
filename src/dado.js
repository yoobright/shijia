import {courtExposure} from './chamber.js'
import {ShaderChunk} from 'three'
import {weatherField} from './weather.js'

// Model coordinates in metres. Approximate opening centres from the north,
// side, east and west photographs, not surveyed duct positions. For obscured
// sections repeat the pattern of the adjacent bays. Never stamp through the
// 3.82 m door openings, their reveals, the back of the wall or the inner hall.
const wallVaryings='varying vec2 vSkirt;\nvarying vec4 vOpenings;\n'
const wallLayout=`
  vSkirt=vec2(0.);
  vOpenings=vec4(0.);
  if(position.z>12.73&&normal.z>.99){
    // Classify the whole octant by its rotation. Testing world Z classified
    // one vertex on both neighbouring mitres as part of the north portal.
    vec2 axis=vec2(dot(vTowerPoint.xz,position.xz),
      dot(vTowerPoint.xz,vec2(position.z,-position.x)))/dot(position.xz,position.xz);
    float north=step(.92,-axis.x);
    vSkirt=vec2(1.,north);
    // Centres ordered left to right. Repeat a centre for single openings.
    // Only the left side of the north portal has an extra raised opening.
    vOpenings=vec4(-4.70,-2.20,2.20,4.70);
    if(north>.5)vOpenings=vec4(-4.86,-3.82,3.94,3.94);
    else if(axis.x>.92)vOpenings=vec4(-4.20,-4.20,4.20,4.20);
    else if(axis.x<-.5&&axis.y>0.)vOpenings=vec4(-4.72,-2.30,2.02,4.72);
    else if(axis.y<-.92)vOpenings=vec4(-4.83,-2.20,2.20,4.70);

    // The sheet is four bricks by fourteen courses. A quarter-brick
    // offset keeps the vertical seams from landing on the octagon corners.
    vec2 brick=vec2(.0625+position.x*mix(27./10.555235,1./.58,north)/4.,
      (4.375-position.y)*mix(7.,4.,north)/(.74*14.));
    vMapUv=brick;
    vNormalMapUv=brick;
    vRoughnessMapUv=brick;
    vMetalnessMapUv=brick;
  }
`

// Four shallow rows above two courses of larger blocks at the north gate.
// Apply the same registration to every PBR channel, including normals.
function registerCourses(source){
  const shift=`
    vec2 dadoShift=vec2(0.);
    if(vSkirt.y>.5){
      float rise=(4.375-vLocalPoint.y)/.74;
      dadoShift.y=min(rise,.5)*4./14.;
      if(rise<.5)dadoShift.x=vLocalPoint.x*(27./10.555235-1./.58)/4.;
    }
  `
  for(const [chunk,uv] of [
    ['map_fragment','vMapUv'],['roughnessmap_fragment','vRoughnessMapUv'],
    ['metalnessmap_fragment','vMetalnessMapUv'],['normal_fragment_maps','vNormalMapUv']
  ]){
    const value=ShaderChunk[chunk].replaceAll(uv,'('+uv+'+dadoShift)')
    source=source.replace('#include <'+chunk+'>',(chunk==='map_fragment'?shift:'')+value)
  }
  return source
}

const brickwork=`
  if(vSkirt.x>.5&&gl_FrontFacing){
    float north=vSkirt.y;
    float h=vLocalPoint.y-3.635;
    vec2 p=vec2(vLocalPoint.x,h);
    float pixel=max(fwidth(p.x),fwidth(h));
    float fine=1.-smoothstep(.013,.046,pixel);
    float flake=stain(p*37.+vTowerPoint.xz);
    float salts=mottling(p*vec2(1.32,4.3)+vTowerPoint.xz*.3);
    float drip=stain(p*vec2(15.,2.7)+vTowerPoint.xz);
    float dry=smoothstep(.025,.32,h+.089*salts+.048*flake);
    vec2 grid=(vMapUv+dadoShift)*vec2(4.,14.);
    vec2 fw=fwidth(grid);
    grid+=vec2(.035,.088)*flake+.033*salts;
    grid.x+=.5*mod(floor(grid.y),2.);
    vec2 seam=abs(fract(grid+.5)-.5);
    vec2 fade=1.-smoothstep(vec2(.08),vec2(.55),fw);
    vec2 joint=(1.-smoothstep(vec2(.009,.03),vec2(.048,.118),seam))*fade;
    float mortar=max(joint.x,joint.y);
    float block=stain(floor(grid)+floor(vOpenings.xy*13.));
    float repoint=north*(1.-smoothstep(.35,.40,h));
    // The side bays are grey fired clay. Retain warmer repairs around
    // the north gate without imposing a blue cast on the adjacent piers.
    vec3 clay=diffuseColor.rgb*mix(vec3(1.72,1.79,1.81),vec3(2.57,2.21,1.97),north);
    clay*=1.+.36*salts+.17*flake+.21*block*fade.x*fade.y;
    // Brick by brick, broken lime pointing higher up, white salt flakes
    // collecting at the drying front and a darker, damp ground contact.
    vec3 grout=mix(vec3(.085,.083,.076),vec3(.046,.022,.018),repoint);
    clay=mix(clay,grout*(1.+.41*salts),mortar*(.28+.47*repoint+.14*flake));
    float bloom=smoothstep(.09,.56,salts+.52*flake+.15*joint.y-.18*dry);
    clay+=vec3(.049,.048,.044)*bloom*(.27+.73*fine);
    float runoff=smoothstep(.53,.734,h+.13*drip+.05*salts);
    clay=mix(clay,clay*vec3(1.21,.89,.82),runoff*smoothstep(-.32,.41,drip+.24*flake));
    clay*=mix(.63,1.,dry)*(1.-.24*smoothstep(.683,.741,h+.006*flake));
    roughnessFactor=clamp(roughnessFactor+.074*bloom+.054*mortar-.092*(1.-dry),.63,1.);
    diffuseColor.rgb=clay;

    // Pick the nearer opening in this half. A pixel-size rolloff
    // keeps the apertures from flickering on distant, grazing views.
    vec2 pair=p.x<0.?vOpenings.xy:vOpenings.zw;
    float cx=p.x<(pair.x+pair.y)*.5?pair.x:pair.y;
    bool floorSlot=north>.5&&cx>-4.5;
    vec2 centre=vec2(cx,floorSlot?.084:.205);
    vec2 extent=floorSlot?vec2(.117,.09):vec2(abs(cx)>4.5?.085:.078,.103);
    vec2 q=p-centre;
    vec2 d=abs(q)-extent;
    float cut=max(d.x,d.y)+.011*flake+.006*salts;
    float aa=max(.002,.52*pixel);
    float visiblePort=1.-smoothstep(.071,.18,pixel);
    if(cut<.108&&visiblePort>0.){
      float hole=1.-smoothstep(-aa,aa,cut);
      float rim=1.-smoothstep(.014,.048,cut+.021*flake-.015*drip);
      float limeLeft=smoothstep(-.41,.25,drip+.54*salts-.36*flake);
      float under=1.-smoothstep(.01,.09,abs(cut));
      vec3 frame=mix(clay,vec3(.128,.122,.108)*(1.+.35*flake+.42*salts),rim*(.16+.67*limeLeft));
      frame*=1.-.27*under;
      vec3 hollow=vec3(.0027,.0034,.0039)*(1.+.25*flake);
      #ifdef USE_NORMALMAP_TANGENTSPACE
        // The GLB wall tangent is +X, bitangent -Y. Trace a short recess
        // in that basis; its sill and jambs change width with the view.
        vec3 eye=isOrthographic?vec3(0.,0.,1.):normalize(vViewPosition);
        vec2 slope=vec2(-dot(eye,tbn[0]),dot(eye,tbn[1]))/max(.12,dot(eye,tbn[2]));
        vec2 toSide=(extent-q*sign(slope))/max(abs(slope),vec2(.0001));
        float depth=max(0.,min(toSide.x,toSide.y));
        vec2 rear=abs(q+.074*slope)-extent;
        float cheek=smoothstep(-aa,aa,max(rear.x,rear.y));
        float sill=toSide.y<toSide.x&&slope.y<0.?1.:0.;
        if(floorSlot&&sill>.5)cheek=0.;
        float bounce=.023+.018*sill;
        hollow+=vec3(.91,.98,1.)*bounce*cheek*(1.-smoothstep(0.,.094,depth))*(1.+.39*flake);
        vec2 inward=d.x>d.y?vec2(-sign(q.x),0.):vec2(0.,sign(q.y));
        float roll=(1.-smoothstep(.002,.016,abs(cut)))*fine;
        normal=normalize(normal+.67*roll*(inward.x*tbn[0]+inward.y*tbn[1]));
      #endif
      diffuseColor.rgb=mix(clay,mix(frame,hollow,hole),visiblePort);
      roughnessFactor=mix(roughnessFactor,.98,hole*visiblePort);
    }
  }
`

// At the south entrance the GLB uses the same stone for the two low
// rectangular feet as for the steles. Unfold only those two blocks at
// their outside arrises. The gate photo suggests six shallow courses
// under a narrow red-brown cap. Their spacing is a visual estimate.
const porchVarying='varying vec3 vPorchFoot;\n'
const porchLayout=`
  vPorchFoot=vec3(0.);
  float ax=abs(position.x);
  if(ax>1.721&&ax<2.599&&position.y>3.634&&position.y<4.216&&
     position.z>12.159&&position.z<15.155){
    float along=ax-2.598+sign(ax-2.16)*(15.154-position.z);
    vPorchFoot=vec3(along+step(0.,position.x)*3.17,position.y-3.635,1.);
  }
`
const porchBrick=`
  if(vPorchFoot.z>.5){
    vec2 pt=vPorchFoot.xy;
    float bed=stain(pt*vec2(6.7,14.3));
    vec2 cell=pt*vec2(1./.344,6./.53)+vec2(.24,0.);
    vec2 detail=1.-smoothstep(vec2(.09),vec2(.46),fwidth(cell));
    cell+=vec2(.028,.063)*bed+.028*salt;
    cell.x+=.5*mod(floor(cell.y),2.);
    vec2 gap=fract(cell+.5)-.5;
    vec2 line=(1.-smoothstep(vec2(.004,.025),vec2(.025,.109),abs(gap)))*detail;
    float joint=max(line.x,line.y);
    float stock=stain(floor(cell)+vec2(103.,67.))*detail.x*detail.y;
    float dry=smoothstep(.015,.185,pt.y+.072*bed+.027*salt);
    float cap=smoothstep(.523,.536,pt.y+.009*bed+.007*salt);
    vec3 brick=diffuseColor.rgb*vec3(.74,.83,.97)*(1.+.45*stock+.23*bed+.13*salt);
    brick=mix(brick,vec3(.142,.134,.123)*(1.+.36*salt+.54*bed),joint*.76);
    brick*=mix(.66,1.,dry);
    diffuseColor.rgb=mix(brick,diffuseColor.rgb*vec3(.78,.45,.36)*(1.+.25*salt),cap);
    roughnessFactor=clamp(roughnessFactor+.11*joint-.07*(1.-dry),.63,1.);

    // Shallow mortar relief. Use the slope of each rounded lip instead
    // of differentiating the antialiased colour mask a second time.
    vec2 slope=sign(gap)*line*(1.-line)*(1.-line.yx)*(1.-cap)*detail;
    vec3 sx=-dFdx(vViewPosition),sy=-dFdy(vViewPosition);
    vec3 dx=cross(sy,normal),dy=cross(normal,sx);
    vec3 gradient=dot(slope,dFdx(pt))*dx+dot(slope,dFdy(pt))*dy;
    normal=normalize(normal-gradient/max(1.e-9,dot(sx,dx)));
  }
`

// The octagon coping projects 18 mm from the surface of the skirt.
export function dadoFinish(m){
  if(!m.map||!m.normalMap||!m.vertexColors)return
  if(m.name==='stone_rock6'){
    m.customProgramCacheKey=()=> 'dado-coping'
    m.onBeforeCompile=shader=>{
      weatherField(shader)
      shader.uniforms.courtExposure=courtExposure
      shader.vertexShader=porchVarying+shader.vertexShader.replace('#include <begin_vertex>',
        '#include <begin_vertex>\n'+porchLayout)
      shader.fragmentShader='uniform float courtExposure;\n'+porchVarying+shader.fragmentShader.replace('#include <color_fragment>',`
        #include <color_fragment>
        // Only the inner ring of the wall has these 80 mm sill stones.
        // A common exposure with the two sides of the dado. The outer
        // course, porch feet, finial, interior and sections keep their light.
        float inner=float(abs(vLocalPoint.y-4.415)<.042&&vLocalPoint.z<8.);
        float deep=courtExposure*inner;
        diffuseColor.rgb*=1.-.982*deep;
        float lipDepth=abs(vLocalPoint.z-12.7593);
        float bandHeight=vLocalPoint.y-4.415;
        float salt=stain(vTowerPoint.xz*22.+bandHeight*vec2(39.,-16.));
        float band=(1.-smoothstep(.04,.045,abs(bandHeight)))*
          (1.-smoothstep(.009,.086,lipDepth+.011*salt));
        float edge=band*smoothstep(.015,.04,abs(bandHeight)+.006*salt);
        float stoneU=vLocalPoint.x*1.23+.15;
        float join=(1.-smoothstep(.003,.017,abs(fract(stoneU+.5)-.5)+.009*salt))
          *(1.-smoothstep(.008,.045,fwidth(stoneU)));
        float remnant=stain(vec2(stoneU*9.,bandHeight*18.)+vTowerPoint.xz);
        float ochre=smoothstep(.004,.039,bandHeight+.036*salt+.041*remnant);
        vec3 stone=mix(vec3(.30,.31,.32),vec3(.53,.28,.22),ochre);
        diffuseColor.rgb*=mix(vec3(1.),stone*(1.+.19*salt+.095*edge-.28*join+.16*remnant),band);
      `).replace('#include <roughnessmap_fragment>',`
        #include <roughnessmap_fragment>
        roughnessFactor=mix(roughnessFactor,clamp(roughnessFactor+.09*salt-.064+.10*join,.56,1.),edge);
      `).replace('#include <lights_fragment_end>',`
        #include <lights_fragment_end>
        reflectedLight.indirectSpecular*=1.-.982*deep;
        reflectedLight.directSpecular*=1.-.982*deep;
      `).replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n'+porchBrick)
    }
    return
  }
  if(m.name!=='stone2_brick19'||!m.roughnessMap||!m.metalnessMap)return
  m.customProgramCacheKey=()=> 'brick-skirt'
  m.onBeforeCompile=shader=>{
    weatherField(shader)
    shader.vertexShader=wallVaryings+shader.vertexShader.replace('#include <project_vertex>',
      '#include <project_vertex>\n'+wallLayout)
    const source=shader.fragmentShader.replace('#include <normal_fragment_maps>',
      '#include <normal_fragment_maps>\n'+brickwork)
    shader.fragmentShader=wallVaryings+registerCourses(source)
  }
}
