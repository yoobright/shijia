import {courses,porchWall,pitchOf} from './infill-geometry.js'
import {weatherField} from './weather.js'
const halfWidth=(porchWall.r+porchWall.front)*(Math.SQRT2-1)
import {SRGBColorSpace,Texture} from 'three'

// A separate detail slot leaves the painted atlas and its UV swaps intact.
// An empty Three texture binds the transparent placeholder in the overview.
export const eastPaint={value:new Texture()}
eastPaint.value.flipY=false
eastPaint.value.colorSpace=SRGBColorSpace
eastPaint.value.anisotropy=4
export const eastURL='assets/murals/east-porch.webp?v=1'

// Project the distance to the timber lips before the atlas UVs change
// between the overview and the close-up. Ignore the painted panel below.
const limeFaces=courses.filter(c=>c.reveal).map(level=>{
  const {base,h,cap,reveal,n}=level
  const pitch=pitchOf(level)
  return `
    if(normal.z>.98 && position.y>${base+h+.005} && position.y<${base+cap}){
      vInfill=vec3((${base+h}-position.y)/${pitch},${reveal/pitch},${n}.);
    }`
}).join('')

export function infillFinish(m){
  if(m.userData.surface!=='mural'||!m.map)return
  m.customProgramCacheKey=()=> 'infill-paint'
  m.onBeforeCompile=shader=>{
    weatherField(shader)
    shader.uniforms.eastPaint=eastPaint
    const vary='varying vec3 vInfill;\n'
    shader.vertexShader=vary+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      vec3 face=normal;
      #ifdef USE_INSTANCING
        face=mat3(instanceMatrix)*face;
      #endif
      // Six openings registered in the east photograph only. Use the
      // actual outward normal so instance compaction cannot move them.
      bool east=normal.z>.98 && (mat3(modelMatrix)*face).x>.98 &&
                position.z>14.89 && position.y<8.7;
      // The east detail has transparent margins outside the visible
      // paint (rows 24–86 of 95). Fit the motif inside the exposed field.
      bool turn=normal.z>.98 && (mat3(modelMatrix)*face).x>.70 &&
                (mat3(modelMatrix)*face).z>.70 && position.z>14.89 && position.y<8.7;
      vInfill=vec3((.5+position.x/${2*halfWidth}),
                   .263+.63*(${porchWall.base+porchWall.h}-position.y)/${porchWall.h},east?1.:turn?-1.:0.);
      ${limeFaces}
    `)
    shader.fragmentShader=vary+'uniform sampler2D eastPaint;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
      #include <map_fragment>
      if(vInfill.z>1.5){
        // Sheltered plaster darkens under the beam. Powder collects
        // along the lower arris. Neither follows the camera or the sun.
        vec2 p=vec2(vTowerPoint.x+.63*vTowerPoint.z,vLocalPoint.y);
        float plasterWear,grit,fines;
        stains(p*vec2(6.,12.),p*59.,p*219.,plasterWear,grit,fines);
        float d=fract(vInfill.x)/vInfill.y;
        float edge=d+.11*plasterWear+.09*grit+.065*fines;
        float contact=.39+.61*smoothstep(.0,.58,edge);
        contact*=1.-.36*smoothstep(.79,1.,edge);
        float dust=smoothstep(.60,.93,edge)*smoothstep(-.23,.38,plasterWear+.6*grit);
        vec3 lime=diffuseColor.rgb*vec3(.97,1.,1.08);
        lime*=.84+.44*plasterWear+.33*grit+.49*fines;
        // Ochre shows through the patchy red wash. The sheltered top
        // opening retains more than the chalky base. Keep the field
        // in building space even while the visible instances change.
        float sheltered=1.-step(1.,vInfill.x+vInfill.z);
        float bloom=stain(p*vec2(1.82,4.7));
        float survival=bloom+.51*plasterWear+.39*grit+.24*fines;
        float trace=smoothstep(-.37,.25,survival+.13*sheltered);
        float pigment=vLocalPoint.y<11.?.43+.41*sheltered:vLocalPoint.y<16.?.40+.35*sheltered:.81+.11*sheltered;
        vec3 redEarth=lime*vec3(1.22,.32,.33)+vec3(.092,.006,.003);
        vec3 worn=mix(lime*.82,redEarth,pigment*(.18+.82*trace));
        diffuseColor.rgb=contact*(worn+dust*vec3(.069,.063,.055));
      }else if(vInfill.z>.5){
        vec4 motif=texture2D(eastPaint,vInfill.xy);
        vec3 paint=max(vec3(.06),1.24*motif.rgb-.066);
        diffuseColor.rgb=mix(diffuseColor.rgb,diffuse*paint,.98*motif.a);
      }else if(vInfill.z<-.5 && vInfill.x<.16){
        // The return has a faint ochre curl. Bring up the surviving
        // pigment from this bay without reflecting the south motif.
        float faded=1.-smoothstep(.09,.16,vInfill.x);
        vec3 ink=diffuse*max(vec3(.065),2.16*sampledDiffuseColor.rgb-.41);
        diffuseColor.rgb=mix(diffuseColor.rgb,ink,faded);
      }
    `)
  }
}
