import {SRGBColorSpace,Texture} from 'three'

// A separate detail slot leaves the painted atlas and its UV swaps intact.
// An empty Three texture binds the transparent placeholder in the overview.
export const eastPaint={value:new Texture()}
eastPaint.value.flipY=false
eastPaint.value.colorSpace=SRGBColorSpace
eastPaint.value.anisotropy=4
export const eastURL='assets/murals/east-porch.webp?v=1'

export function infillFinish(m){
  if(m.userData.surface!=='mural'||!m.map)return
  m.customProgramCacheKey=()=> 'infill-paint'
  m.onBeforeCompile=shader=>{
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
                position.z>14.89 && position.y<8.56;
      vInfill=vec3((position.x+6.169504)/12.339008,(8.557-position.y)/.549,east?1.:0.);
    `)
    shader.fragmentShader=vary+'uniform sampler2D eastPaint;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
      #include <map_fragment>
      if(vInfill.z>.5){
        vec4 motif=texture2D(eastPaint,vInfill.xy);
        diffuseColor.rgb=mix(diffuseColor.rgb,diffuse*motif.rgb,.96*motif.a);
      }
    `)
  }
}
