import {flowerFinish} from './flower.js'
import eaves from './eave-rows.json'
import {weatherField} from './weather.js'

// Follow the rotation of the mesh, including GPU instancing and exploded
// views. Ascending sector numbers run S, SE, E, NE, N, NW, W, SW.
// Count only ordinary ends. The shared hip heads occupy two half bays.
const {ordinaryPerFace,diameterMm,cornerDiameterMm,shoulders}=eaves
const sectors=['S','SE','E','NE','N','NW','W','SW']
// Each fit gives the inwards displacement at the two end rolls, in mm.
// Use the same taper at the edge of the contact shadow as on the mesh.
const endFit=sectors.flatMap(key=>Array.from({length:6},(_,i)=>{
  const q=shoulders[key]?.[i]
  return q?'vec4('+q.map(x=>x.toFixed(1)).join(',')+')':'vec4(0.)'
})).join(',')
// At the western porch the rolls spread across the central bay. Invert
// the same piecewise-linear offsets used by the 3D placement, in metres.
const west=eaves.westPorchShiftMm
const spread=west.slice(1).map(([j,v],i)=>{
  const [a,u]=west[i]
  if(v===u)return ''
  return `correction+=${((v-u)*.001).toFixed(3)}*clamp((station-(${a}.0*pitch+${(u*.001).toFixed(3)}))/(${j-a}.0*pitch+${((v-u)*.001).toFixed(3)}),0.,1.);`
}).join('\n').replaceAll('+-','-')
const radii=values=>values.map(mm=>(mm*.0005).toFixed(5)).join(',')
export const dripShadow=`
  const int ordinary[6]=int[6](${ordinaryPerFace.join(',')});
  int eaveLevel(float h){
    return h<12.?0:h<18.?1:h<28.?2:h<37.?3:h<44.?4:5;
  }
  int eaveSide(vec3 p,vec2 tower){
    vec2 rot=vec2(dot(p.xz,tower),dot(vec2(p.z,-p.x),tower))/dot(p.xz,p.xz);
    return abs(rot.y)<.38?(rot.x>0.?0:4):
      abs(rot.x)<.38?(rot.y>0.?2:6):
      rot.y>0.?(rot.x>0.?1:3):(rot.x>0.?7:5);
  }
  float dripContact(vec3 p,vec2 tower,float frontOffset){
    int side=eaveSide(p,tower);
    int level=eaveLevel(p.y);
    float count=float(ordinary[level]+1);
    float pitch=.82842712*(p.z-frontOffset)/count;
    float grid=p.x/pitch;
    float along=max(.5*count-1.-abs(grid),0.);
    const vec4 shift[48]=vec4[48](${endFit});
    vec4 d=shift[side*6+level];
    vec2 offsets=p.x<0.?d.xy:d.zw;
    float shoulder=mix(offsets.x,offsets.y,min(along,1.));
    shoulder-=.21*(offsets.x-offsets.y)*smoothstep(1.,2.,along);
    float offset=shoulder*(1.-smoothstep(1.,7.5,along));
    float bay=grid+sign(grid)*offset*.001/pitch+.5*mod(count,2.);
    if(side==6 && level==0) {
      float station=p.x+.5*(count-2.)*pitch,correction=0.;
      ${spread}
      bay-=correction/pitch;
    }
    float fade=1.-smoothstep(.16,.54,fwidth(bay));
    float gap=abs(fract(bay+.5)-.5);
    return fade*(smoothstep(.18,.45,gap)-.28);
  }
`

// One shader for the six runs of eaves. The face stamp, folded drip and
// recessed closure have separate islands in the original mesh.
export function lipFinish(m){
  if(!m.map||!m.vertexColors)return
  const kind=['trim','cap2_ceramic42','eave'].indexOf(m.name)
  if(kind<0)return
  m.customProgramCacheKey=()=> 'ceramic-lip'+(kind===1?'-drip':'')
  m.onBeforeCompile=shader=>{
    weatherField(shader)
    shader.uniforms.lipPart={value:kind}
    const vary='varying float vFacing;\n'
    shader.vertexShader=vary+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      vFacing=normal.z;
    `)
    shader.fragmentShader=vary+dripShadow+'uniform int lipPart;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
      #include <map_fragment>
      vec2 section=vLocalPoint.xy;
      vec2 turn=vTowerPoint.xz*.46;
      vec2 sampleAt=section*vec2(2.7,4.8)+turn;
      float wash=stain(sampleAt)+.45*stain(sampleAt*4.1);
      float fleck=stain(sampleAt*18.);
      if(lipPart==0){
        // Recover the stamp centre in each quadrant of the 2x2 atlas.
        const float rowR[6]=float[6](${radii(diameterMm)});
        const float hipR[6]=float[6](${radii(cornerDiameterMm)});
        int level=eaveLevel(section.y);
        // The worn facing is in the space between the four regular seals.
        bool inset=length(vMapUv-.5)<.108;
        bool hip=!inset && vMapUv.x<.5 && vMapUv.y>.5;
        float r=hip?hipR[level]:rowR[level];
        vec2 disc=inset?(vMapUv-.5)/.09375:(fract(vMapUv*2.)-.5)/.46;
        float radius=length(disc);
        vec2 centre=section-disc*vec2(1.,-1.)*r;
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
        diffuseColor.rgb*=vec3(.48,.41,.38)*(1.+.22*wash-.31*dripContact(vLocalPoint,vTowerPoint.xz,0.));
      }
    `)
    if(kind===1)flowerFinish(shader)
  }
}
