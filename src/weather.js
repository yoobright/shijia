import {DataTexture,LinearFilter,LinearMipmapLinearFilter,RedFormat,RepeatWrapping} from 'three'

// A single 64 KiB field supplies the slowly varying parts of the finishes.
// Filter its octaves like any colour map so that small marks vanish at distance.
function field(){
  const data=new Uint8Array(256*256)
  let state=17343
  for(let i=0;i<data.length;i++){
    state=(Math.imul(1664525,state)+1013904223)>>>0
    data[i]=state>>>24
  }
  const t=new DataTexture(data,256,256,RedFormat)
  t.wrapS=t.wrapT=RepeatWrapping
  t.magFilter=LinearFilter
  t.minFilter=LinearMipmapLinearFilter
  t.generateMipmaps=true
  t.needsUpdate=true
  return {value:t}
}
const samples=field()
const varying='varying vec3 vLocalPoint;\nvarying vec3 vTowerPoint;\n'
export function weatherField(shader){
  shader.uniforms.firingField=samples
  shader.vertexShader=varying+shader.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    vLocalPoint=position;
    // Avoid gl_InstanceID. Visibility compacts the eight rotations on every
    // orbit. Use the actual orientation and omit exploded-view translations.
    vec3 physical=position;
    #ifdef USE_INSTANCING
      physical=mat3(instanceMatrix)*physical;
    #endif
    vTowerPoint=mat3(modelMatrix)*physical;
  `)
  shader.fragmentShader=varying+`
    uniform sampler2D firingField;
    float stain(vec2 p){return texture2D(firingField,(p+.5)/256.).r-.5;}
    float mottling(vec2 p){
      mat2 shift=mat2(1.68,1.27,-1.27,1.68);
      return stain(p)+.61*stain(shift*p+18.)+.31*stain(shift*shift*p+43.);
    }
  `+shader.fragmentShader
}
