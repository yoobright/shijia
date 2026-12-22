import {weatherField} from './weather.js'

// One shader for the six runs of eaves. The face stamp, folded drip and
// recessed closure have separate islands in the original mesh.
export function lipFinish(m){
  if(!m.map||!m.vertexColors)return
  const kind=['trim','cap2_ceramic42','eave'].indexOf(m.name)
  if(kind<0)return
  m.customProgramCacheKey=()=> 'ceramic-lip'
  m.onBeforeCompile=shader=>{
    weatherField(shader)
    shader.uniforms.lipPart={value:kind}
    const vary='varying float vFacing;\n'
    shader.vertexShader=vary+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      vFacing=normal.z;
    `)
    shader.fragmentShader=vary+'uniform int lipPart;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
      #include <map_fragment>
      vec2 section=vLocalPoint.xy;
      vec2 turn=vTowerPoint.xz*.46;
      vec2 sampleAt=section*vec2(2.7,4.8)+turn;
      float wash=stain(sampleAt)+.45*stain(sampleAt*4.1);
      float fleck=stain(sampleAt*18.);
      if(lipPart==0){
        // UV radius .46 corresponds to a disc radius of 80–91 mm.
        vec2 disc=(vMapUv-.5)/.46;
        float radius=length(disc);
        vec2 centre=section-disc*vec2(.085,-.085);
        float firing=stain(centre*vec2(4.93,1.5)+turn);
        float rim=smoothstep(.77,1.,radius+.08*fleck);
        float groove=1.-smoothstep(.01,.061,abs(radius-.617));
        float stainLine=smoothstep(.19,.81,disc.y+.28*wash);
        diffuseColor.rgb*=vec3(1.13,1.15,1.17)*(1.+.43*firing+.21*wash);
        diffuseColor.rgb*=1.+.23*rim-.12*groove-.13*stainLine+.09*fleck;
        diffuseColor.rgb+=vec3(.041,.020,.006)*firing;
      }else if(lipPart==1){
        // Baked edge brightness separates the lip from the recessed return.
        float exposed=smoothstep(.63,.91,vColor.g);
        diffuseColor.rgb*=mix(vec3(.85,.87,.9),vec3(1.30,1.30,1.26),exposed)
                          *(1.+.24*wash+.09*fleck);
      }else if(vFacing>.8){
        diffuseColor.rgb*=vec3(.52,.43,.39)*(1.+.22*wash);
      }
    `)
  }
}
