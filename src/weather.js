import {DataTexture,LinearFilter,LinearMipmapLinearFilter,RGFormat,RepeatWrapping} from 'three'

// R retains the shared noise sequence. G stores sparse surface losses
// and chalk on the arms. Both filter to neutral at a distance. One sampler,
// 64 KiB more before mipmaps, no image decode or extra network request.
function field(){
  const data=new Uint8Array(256*256*2)
  let state=17343
  for(let i=0;i<data.length;i+=2){
    state=(Math.imul(1664525,state)+1013904223)>>>0
    data[i]=state>>>24
    data[i+1]=128
  }
  // Scattered groups of dark pits and fewer pale flecks on the cheeks
  // in e0 and wing4. Wrap every mark, including its tapered outer cells.
  const random=()=>((state=(Math.imul(1664525,state)+1013904223)>>>0)/4294967296)
  for(let i=0;i<310;i++){
    const x=random()*256,y=random()*256,sign=random()<.143?1:-1
    const count=1+Math.floor(6*random()**3)
    for(let j=0;j<count;j++){
      const u=x+12*(random()-.5),v=y+6*(random()-.5)
      const size=.64+(sign>0?.87:1.15)*random()**2
      for(let a=Math.floor(u)-2;a<=u+2;a++)for(let b=Math.floor(v)-2;b<=v+2;b++){
        const d=((a-u)**2*.78+(b-v)**2)/(size*size)
        if(d>=1)continue
        const k=2*((b&255)*256+(a&255))+1
        data[k]=Math.max(0,Math.min(255,data[k]+sign*(1-d)*(85+85*random())))
      }
    }
  }
  const t=new DataTexture(data,256,256,RGFormat)
  t.wrapS=t.wrapT=RepeatWrapping
  t.magFilter=LinearFilter
  t.minFilter=LinearMipmapLinearFilter
  t.generateMipmaps=true
  t.needsUpdate=true
  return {value:t}
}
const samples=field()
export const weatherTexture=samples.value
const varying='varying vec3 vLocalPoint;\nvarying vec3 vTowerPoint;\n'
export function weatherField(shader){
  shader.uniforms.firingField=samples
  // Uniform loop bounds keep all fragments in lockstep and discourage
  // drivers from inlining a separate filtering path for every octave.
  shader.uniforms.firstStain={value:0}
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
    // Repeat the exact filtered lookup from one sample site per batch.
    // Shift registers avoid dynamically indexing temporary arrays.
    uniform int firstStain;
    void stains(vec2 a,vec2 b,out float x,out float y){
      vec2 v=vec2(0.);
      for(int k=firstStain;k<2;k++){
        v=vec2(v.y,stain(a));
        a=b;
      }
      x=v.x;y=v.y;
    }
    void stains(vec2 a,vec2 b,vec2 c,out float x,out float y,out float z){
      vec3 v=vec3(0.);
      for(int k=firstStain;k<3;k++){
        v=vec3(v.yz,stain(a));
        a=b;b=c;
      }
      x=v.x;y=v.y;z=v.z;
    }
    void stains(vec2 a,vec2 b,vec2 c,vec2 d,vec2 e,
                out float s,out float t,out float u,out float w,out float h){
      vec4 v=vec4(0.);
      s=0.;
      for(int k=firstStain;k<5;k++){
        s=v.x;
        v=vec4(v.yzw,stain(a));
        a=b;b=c;c=d;d=e;
      }
      t=v.x;u=v.y;w=v.z;h=v.w;
    }
    float mottling(vec2 p){
      mat2 shift=mat2(1.68,1.27,-1.27,1.68);
      float x,y,z;
      stains(p,shift*p+18.,shift*shift*p+43.,x,y,z);
      return x+.61*y+.31*z;
    }
  `+shader.fragmentShader
}
