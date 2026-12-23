import {masonryLight} from './dais.js'
import {weatherField} from './weather.js'

// Distance to the inside corner of each existing riser. The south lower
// stairs climb in -Z, upper stairs in local +/-X. Pitches in metres from
// the mesh. Leave the sloping stringers and north threshold unstriped.
function stepFinish(m){
  m.customProgramCacheKey=()=> 'stair-stone'
  m.onBeforeCompile=shader=>{
    weatherField(shader)
    shader.fragmentShader=shader.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      vec3 p=vLocalPoint;
      bool south=vTowerPoint.z>16.;
      bool lower=abs(p.x)>7.45;
      vec2 pitch=lower?vec2(.3481,.164866):south?vec2(.215,.172634):vec2(.264,.159134);
      float halfWidth=lower?1.58:south?1.40:1.145;
      float across=lower?abs(p.x)-9.355:p.z-(south?19.235:18.99);
      float run=lower?23.373-p.z:(south?6.830:6.360)-abs(p.x);
      vec2 at=vec2(run,p.y-(lower?0.:1.64866));
      float k=clamp(floor(at.x/pitch.x+.5),0.,9.);
      float edge=halfWidth-abs(across);
      float stepMask=smoothstep(-.004,.005,edge)*step(-.015,run)*step(run,10.*pitch.x);
      float joint=length(at-pitch*k);
      float recess=exp(-joint*21.)+.55*exp(-max(edge,0.)*12.);
      vec2 q=vTowerPoint.xz+p.y*vec2(-.64,.58);
      float stainBand=stain(q*5.6)+.56*stain(q*39.);
      float path=1.-smoothstep(.16,.85,abs(across/halfWidth)+.13*stainBand);
      float wear=(.045*path-.49*recess)*stepMask;
      diffuseColor.rgb*=vec3(.949,.956,.964)*(1.+.16*stainBand+wear);
    `).replace('#include <roughnessmap_fragment>',`
      #include <roughnessmap_fragment>
      roughnessFactor=clamp(roughnessFactor-.09*stepMask*path+.05*stainBand,.69,1.);
    `)
  }
}

// Both atlases hold a periodic detail sample with a filtering gutter.
// Object-space coordinates keep the small tool marks steady under zoom.
export function stoneFinish(m) {
  if(m.userData.surface==='dais-steps')return stepFinish(m)
  const deck = m.userData.surface === 'dais-paving'
  if (!deck && m.userData.surface !== 'ashlar') return
  if (!m.map || !m.normalMap || !m.roughnessMap) return
  const declarations = 'varying vec2 vGrain;\nvarying vec2 vDaisAxis;\n'
  const size = deck ? 'vec2(3072.,2048.)' : 'vec2(4096.,3072.)'
  const origin = deck ? 'vec2(2848.,8.)' : 'vec2(10.)'
  m.customProgramCacheKey = () => deck ? 'coping-plan' : 'dressed-ashlar'
  m.onBeforeCompile = shader => {
    masonryLight(shader,deck)
    shader.vertexShader = declarations + shader.vertexShader.replace('#include <uv_vertex>', `
      #include <uv_vertex>
      vDaisAxis = vec2(1., 0.);
      ${deck ? `
      vGrain = vec2(position.x, -position.z);
      #ifdef USE_INSTANCING
        // All eight wedges share their topology. Read the actual matrix,
        // as the visible sector indices change with frustum culling.
        vec2 centre = vec2(2304.,768.);
        vec2 local = (uv * ${size} - centre) / 42.;
        vec3 rotated = mat3(instanceMatrix) * vec3(local.x, 0., -local.y);
        vGrain = vec2(rotated.x,-rotated.z);
        vec2 planUV = (centre + 42. * vGrain) / ${size};
        vMapUv = planUV;
        vNormalMapUv = planUV;
        vMetalnessMapUv = planUV;
        vRoughnessMapUv = planUV;
        vDaisAxis = vec2(instanceMatrix[0].x, -instanceMatrix[0].z);
      #endif
      vGrain /= .52;
      ` : `
      vGrain = vec2(position.x + position.z, -position.y) / .42;
      `}
    `)
    shader.fragmentShader = declarations + shader.fragmentShader.replace('#include <map_fragment>', `
      #include <map_fragment>
      vec2 grain = vGrain + .044 * sin(vGrain.yx * vec2(2.7,1.73) + vGrain * .81);
      vec2 dxStone = dFdx(grain) * 216.;
      vec2 dyStone = dFdy(grain) * 216.;
      float footprint = max(length(dxStone),length(dyStone)) * .65 + min(length(dxStone),length(dyStone)) * .35;
      vec2 border = abs(fract(grain)-.5);
      float detail = (1. - smoothstep(.477,.5,max(border.x,border.y))) * (1.-smoothstep(4.,13.,footprint)) * step(1024.,float(textureSize(map,0).x));
      vec2 grainSlope = vec2(0.);
      float grit = 0., marks = 0.;
      if (detail > 0.) {
        vec2 grainUV = (${origin} + fract(grain)*216.) / ${size};
        grit = clamp(textureGrad(map,grainUV,dxStone/${size},dyStone/${size}).r - .389,-.19,.19);
        if (textureSize(normalMap,0).x > 1024) {
          grainSlope = textureGrad(normalMap,grainUV,dxStone/${size},dyStone/${size}).xy*2.-1.;
        }
        // A second, slower layer of broken mineral grain fills the gap
        // between a single dressed block and the sub-centimetre grain.
        const mat2 pattern = ${deck ? 'mat2(.42,-.21,.21,.42)' : 'mat2(.63,.12,-.051,.18)'};
        vec2 knots = (${origin} + fract(pattern * grain + .31)*216.) / ${size};
        marks = clamp(textureGrad(map,knots,(pattern*dxStone)/${size},(pattern*dyStone)/${size}).r-.389,-.19,.19);
      }
    `).replace('#include <roughnessmap_fragment>', `
      #include <roughnessmap_fragment>
      float closeUp = (1.-smoothstep(.55,1.75,length(fwidth(vMapUv)*${size}))) *
        step(1024.,float(textureSize(roughnessMap,0).x));
      float joint = texelRoughness.r;
      ${deck ? `
      // The red channel holds a bell-shaped strip around each joint.
      // Recover the centre line from its two gradients at grazing angles.
      diffuseColor.rgb *= 1. + detail * (.99*grit + .74*marks);
      vec2 flank = vec2(0.);
      if(closeUp>0. && joint>.55) {
        vec2 px = .84 / ${size};
        flank.x = textureLod(roughnessMap,vRoughnessMapUv+vec2(px.x,0.),0.).r
                - textureLod(roughnessMap,vRoughnessMapUv-vec2(px.x,0.),0.).r;
        flank.y = textureLod(roughnessMap,vRoughnessMapUv+vec2(0.,px.y),0.).r
                - textureLod(roughnessMap,vRoughnessMapUv-vec2(0.,px.y),0.).r;
      }
      float groove = 1.-smoothstep(.063,.235,length(flank)+.33*marks+.25*grit);
      float edge = smoothstep(.65,.81,joint);
      diffuseColor.rgb *= 1. - edge * (.064 + groove*.37) * closeUp;
      grainSlope -= flank * edge * .34;
      ` : `
      // Red tracks recessed mortar. Blue distinguishes the hand-cut
      // coping from the less regular rubble below the two header courses.
      float cap = smoothstep(.44,.67,texelRoughness.b);
      float seam = smoothstep(.376,.65,joint+.41*grit+.23*marks);
      diffuseColor.rgb *= 1. + detail * (1.28*grit + (.68+.83*cap)*marks)
        - closeUp * seam * (.35+grit*.41);
      `}
    `).replace('#include <normal_fragment_maps>', `
      #ifdef USE_NORMALMAP_TANGENTSPACE
        vec3 faceNormal = texture2D(normalMap,vNormalMapUv).xyz*2.-1.;
        faceNormal.xy *= normalScale;
        faceNormal.xy += grainSlope * detail * ${deck ? '.66' : '.86'};
        faceNormal.xy = mat2(vDaisAxis.x,-vDaisAxis.y,vDaisAxis.y,vDaisAxis.x) * faceNormal.xy;
        normal = normalize(tbn*faceNormal);
      #endif
    `)
  }
}

// The existing shadow catcher blends into the pale page away from the
// building. Resolve contact at the actual wall and stair footprints so a
// close view does not depend on the resolution of its wide canvas blur.
export function stoneContact(m) {
  m.onBeforeCompile = shader => {
    shader.vertexShader = 'varying vec2 vFoot;\n' + shader.vertexShader.replace(
      '#include <begin_vertex>', '#include <begin_vertex>\nvFoot = vec2(position.x, -position.y);'
    )
    shader.fragmentShader = `
      varying vec2 vFoot;
      float toFoot(vec2 d, vec2 halfSize) {
        return length(max(abs(d) - halfSize, 0.));
      }
    ` + shader.fragmentShader.replace('#include <map_fragment>', `
      #include <map_fragment>
      vec2 p = vFoot;
      float dist = toFoot(p,vec2(20.31,19.91));
      dist = min(dist,toFoot(p - vec2(0.,22.775),vec2(7.56,2.885)));
      dist = min(dist,toFoot(p + vec2(0.,22.525),vec2(7.21,2.635)));
      dist = min(dist,toFoot(abs(p)-vec2(22.575,0.),vec2(2.285,6.91)));
      dist = min(dist,toFoot(vec2(abs(p.x),p.y)-vec2(9.355,21.63),vec2(1.765,1.745)));
      // Confine this to a narrow skirt, leaving the whole-tower view clear.
      float edge = .34*exp(-dist*25.) + .10*exp(-dist*4.6);
      diffuseColor.a += edge * (1.-diffuseColor.a);
    `)
  }
}
