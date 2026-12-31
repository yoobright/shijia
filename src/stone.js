import {masonryLight} from './dais.js'
import {weatherField} from './weather.js'

// Field in tower coordinates. The same weathering crosses UV islands and
// continues down the face of a coping. The projections have different axes
// so neither straight nor diagonal faces collapse to horizontal stripes.
const fracture=`
  vec3 outcrop=vTowerPoint;
  vec2 rockUV=outcrop.xz+vec2(.78,-.49)*outcrop.y;
  vec2 wallAxis=vec2(outcrop.x-.37*outcrop.z,outcrop.y+.041*outcrop.z);
  float schist,grainBed;
  stains(wallAxis*vec2(8.2,26.),rockUV*83.,schist,grainBed);
  float chips=smoothstep(.18,.53,grainBed-.55*schist);
  float stonePixel=length(fwidth(outcrop));
  float stoneDetail=1.-smoothstep(.012,.065,stonePixel);
`

// Signed distance and outward direction of the actual paving boundary.
// The lower outline is the union of a podium and four rectangular aprons.
// Testing the union avoids a bevel along the *inside* of each landing.
const perimeter=`
  vec3 copingSide(vec2 point,vec2 extent){
    vec2 d=abs(point)-extent;
    return d.x>d.y?vec3(sign(point.x),0.,d.x):vec3(0.,sign(point.y),d.y);
  }
  vec3 copingRim(vec3 site,out float height){
    vec2 xy=site.xz;
    if(site.y<1.65){
      height=1.64866;
      vec3 base=copingSide(xy,vec2(20.30,19.90));
      vec3 flank=copingSide(xy,vec2(24.85,6.90));
      vec3 endSide=copingSide(xy,xy.y>0.?vec2(7.55,25.65):vec2(7.20,25.15));
      if(flank.z<base.z)base=flank;
      return endSide.z<base.z?endSide:base;
    }
    if(site.y<3.52&&max(abs(xy.x),abs(xy.y))>17.642){
      bool southApron=xy.y>17.64;
      height=southApron?3.375:3.240;
      return copingSide(xy,southApron?vec2(4.66,24.):vec2(23.15,3.70));
    }
    height=3.635;
    vec3 straight=copingSide(xy,vec2(17.62));
    vec2 diagonal=sign(xy)*.70710678;
    float d=dot(diagonal,xy)-17.62;
    return d>straight.z?vec3(diagonal,d):straight;
  }
`

// Distance to the inside corner of each existing riser. The south lower
// stairs climb in -Z, upper stairs in local +/-X. Pitches in metres from
// the mesh. Leave the sloping stringers and north threshold unstriped.
const stairWear=`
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
      float stepMask=smoothstep(-.018,.018,edge)*smoothstep(-.025,.002,run)*
        (1.-smoothstep(10.*pitch.x-.006,10.*pitch.x+.022,run));
      float joint=length(at-pitch*k);
      float recess=exp(-joint*21.)+.55*exp(-max(edge,0.)*12.);
      vec2 q=vTowerPoint.xz+p.y*vec2(-.64,.58);
      float stainBand=stain(q*5.6)+.56*stain(q*39.);
      float path=1.-smoothstep(.16,.85,abs(across/halfWidth)+.13*stainBand);
      float wear=(.045*path-.49*recess)*stepMask;
      diffuseColor.rgb*=vec3(.949,.956,.964)*(1.+.16*stainBand+wear);
      // 10 wrapped 100 px tread strips and two 216 px sloping kerbs.
      // The 50/54/58 rows meet on the two original narrow chamfers.
      vec2 wrap=vMapUv*vec2(2240.,1024.);
      float lipY=mod(wrap.y,100.)-54.;
      float nose=(1.-step(1536.,wrap.x))*(1.-smoothstep(3.,11.+3.*path,abs(lipY)+2.*schist));
      float sideU=mod(wrap.x-1536.,216.);
      float railDist=abs(sideU-108.)-35.;
      float kerb=step(1536.,wrap.x)*(1.-step(1968.,wrap.x))*
        (1.-smoothstep(.35,7.,abs(railDist)+1.6*grainBed));
      float struck=stoneDetail*max(nose,kerb);
      diffuseColor.rgb*=1.+.085*schist+.06*grainBed+struck*(.095-.32*chips);
      roughnessFactor=clamp(roughnessFactor-.09*stepMask*path+.05*stainBand+
        struck*(.14*chips-.082*path),.65,1.);
      #ifdef USE_NORMALMAP_TANGENTSPACE
        // Rotate each side toward the shared normal at the arris. U
        // increases across a kerb, V goes from the tread down the riser.
        float rounded=stoneDetail*(1.-.22*chips);
        if(nose*rounded>0.){
          float fromUp=acos(clamp(dot(nonPerturbedNormal,viewMatrix[1].xyz),0.,1.));
          float roll=clamp(.7854+.144*lipY,0.,1.5708);
          normal=normalize(normal+rounded*nose*(roll-fromUp)*tbn[1]);
        }
        normal=normalize(normal+rounded*kerb*sign(108.-sideU)*sign(railDist)*.94*tbn[0]);
      #endif
`

// The relief and the stone under it occupy different charts. Retain
// carved features while matching their weathering across the seat.
const carvedWear=`
      // Plinths, the octagonal platform and the three raised landings.
      float bedHeight=vLocalPoint.z<20.?3.635:
        vTowerPoint.z>20.?3.297:vTowerPoint.x>0.?3.235:3.119;
      float above=vTowerPoint.y-bedHeight;
      float skirt=1.-smoothstep(.001,.026,abs(above)+.006*schist);
      float patina=stain(rockUV*5.7)+.35*schist;
      float flake=stoneDetail*chips;
      diffuseColor.rgb*=vec3(1.)+vec3(.18,.15,.116)*patina+.078*schist+.073*grainBed
        -.124*flake-.108*skirt;
      roughnessFactor=clamp(roughnessFactor+.083*flake+.05*skirt+.066*patina,.65,.99);
      // A shared stone-space slope breaks the tangent change at UV seams.
      vec3 spall=mat3(viewMatrix)*vec3(grainBed,schist,-grainBed*.63);
      normal=normalize(mix(normal,nonPerturbedNormal,carvingWear*stoneDetail)
         +spall*(.125+.14*flake)*stoneDetail);
`

// Both finishes start with the same texture and fracture samples. Keep
// the feature-specific lookups in a uniform branch, after normal mapping
// and before any of the modified colours or slopes enter the lighting.
function exposedStone(m){
  m.customProgramCacheKey=()=> 'exposed-stone'
  m.onBeforeCompile=shader=>{
    weatherField(shader)
    shader.uniforms.stairStone={value:m.userData.surface==='dais-steps'}
    shader.uniforms.carvingWear={value:m.userData.surface==='lion' ? .08 : .18}
    shader.fragmentShader='uniform bool stairStone;\nuniform float carvingWear;\n'+shader.fragmentShader
      .replace('#include <normal_fragment_maps>',`
        #include <normal_fragment_maps>
        ${fracture}
        if(stairStone){
          ${stairWear}
        }else{
          ${carvedWear}
        }
      `)
  }
}

// Both atlases hold a periodic detail sample with a filtering gutter.
// Object-space coordinates keep the small tool marks steady under zoom.
export function stoneFinish(m) {
  if(['plinth','lion'].includes(m.userData.surface)&&m.map&&m.normalMap)
    return exposedStone(m)
  if(m.userData.surface==='dais-steps')return exposedStone(m)
  const deck = m.userData.surface === 'dais-paving'
  if (!deck && m.userData.surface !== 'ashlar') return
  if (!m.map || !m.normalMap || !m.roughnessMap) return
  const declarations = 'uniform bool pavingPlan;\nvarying vec2 vDaisAxis;\n'
  const size = '(pavingPlan?vec2(3072.,2048.):vec2(4096.,3072.))'
  const origin = '(pavingPlan?vec2(2848.,8.):vec2(10.))'
  m.customProgramCacheKey = () => 'dressed-stone'
  m.onBeforeCompile = shader => {
    masonryLight(shader)
    shader.uniforms.pavingPlan = {value:deck}
    shader.vertexShader = declarations + shader.vertexShader.replace('#include <uv_vertex>', `
      #include <uv_vertex>
      vDaisAxis = vec2(1., 0.);
      if(pavingPlan) {
        #ifdef USE_INSTANCING
          // All eight wedges share their topology. Read the actual matrix,
          // as the visible sector indices change with frustum culling.
          vec2 centre = vec2(2304.,768.);
          vec2 local = (uv * ${size} - centre) / 42.;
          vec3 rotated = mat3(instanceMatrix) * vec3(local.x, 0., -local.y);
          vec2 planUV = (centre + 42. * vec2(rotated.x,-rotated.z)) / ${size};
          vMapUv = planUV;
          vNormalMapUv = planUV;
          vMetalnessMapUv = planUV;
          vRoughnessMapUv = planUV;
          vDaisAxis = vec2(instanceMatrix[0].x, -instanceMatrix[0].z);
        #endif
      }
    `)
    shader.fragmentShader = perimeter + declarations + shader.fragmentShader.replace('#include <map_fragment>', `
      #include <map_fragment>
      // Keep both texture axes across diagonal runs and instance seams.
      vec2 vGrain = pavingPlan?vec2(vTowerPoint.x,-vTowerPoint.z)/.52:
        vec2(vTowerPoint.x+.51*vTowerPoint.z,-vTowerPoint.y+.038*vTowerPoint.z)/.42;
      vec2 grain = vGrain + .044 * sin(vGrain.yx * vec2(2.7,1.73) + vGrain * .81);
      vec2 dxStone = dFdx(grain) * 216.;
      vec2 dyStone = dFdy(grain) * 216.;
      float footprint = max(length(dxStone),length(dyStone)) * .65 + min(length(dxStone),length(dyStone)) * .35;
      // Both micro tiles have wrap gutters. Avoid a fixed smooth border
      // around each repeat, which showed as a grid of flat strips.
      float detail = (1.-smoothstep(3.,7.,footprint)) * step(1024.,float(textureSize(map,0).x));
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
        mat2 pattern = pavingPlan ? mat2(.42,-.21,.21,.42) : mat2(.63,.12,-.051,.18);
        vec2 knots = (${origin} + fract(pattern * grain + .31)*216.) / ${size};
        marks = clamp(textureGrad(map,knots,(pattern*dxStone)/${size},(pattern*dyStone)/${size}).r-.389,-.19,.19);
      }
    `).replace('#include <roughnessmap_fragment>', `
      #include <roughnessmap_fragment>
      ${fracture}
      float closeUp = (1.-smoothstep(.55,1.75,length(fwidth(vMapUv)*${size}))) *
        step(1024.,float(textureSize(roughnessMap,0).x));
      float joint = texelRoughness.r;
      if(pavingPlan) {
        // The red channel holds a bell-shaped strip around each joint.
        // Recover the centre line from its two gradients at grazing angles.
        diffuseColor.rgb *= 1. + detail * (.99*grit + .74*marks);
        vec2 flank = vec2(0.);
        if(closeUp>0. && joint>.48) {
          vec2 px = .84 / ${size};
          flank.x = textureLod(roughnessMap,vRoughnessMapUv+vec2(px.x,0.),0.).r
                  - textureLod(roughnessMap,vRoughnessMapUv-vec2(px.x,0.),0.).r;
          flank.y = textureLod(roughnessMap,vRoughnessMapUv+vec2(0.,px.y),0.).r
                  - textureLod(roughnessMap,vRoughnessMapUv-vec2(0.,px.y),0.).r;
        }
        float groove = 1.-smoothstep(.063,.235,length(flank)+.33*marks+.25*grit);
        float edge = smoothstep(.57,.84,joint);
        diffuseColor.rgb *= 1. - edge * (.064 + groove*.37) * closeUp;
        grainSlope -= flank * edge * .34*closeUp;
        roughnessFactor+=.065*edge*closeUp;
      } else {
        // Red tracks recessed mortar. Blue distinguishes the hand-cut
        // coping from the less regular rubble below the two header courses.
        float cap = smoothstep(.44,.67,texelRoughness.b);
        float seam=smoothstep(.282,.633,joint+.41*grit+.24*marks+.09*schist);
        // At a whole-tower distance the fine grit is subpixel, but the
        // lime and open beds can still span several neighbouring blocks.
        // Keep them on the recessed joint in the filtered atlas.
        float repair=stain(wallAxis*vec2(1.32,5.87));
        float filled=smoothstep(-.086,.235,repair+.43*schist+.31*grainBed-.31*chips);
        float fray=smoothstep(.011,.43,repair+.66*schist-.44*chips+.29*marks);
        // side / north. The blocks under the coping show irregular
        // open beds and pale arrises on patches of the exposed face.
        float lip=smoothstep(.11,.38,joint+.094*marks)*(1.-seam);
        // The wide coping beds are still visible after individual
        // grains are smaller than a pixel. Follow the atlas mortar
        // and the wear field, never a repeated outline around a block.
        float rockFace=1.-smoothstep(.043,.122,stonePixel);
        // A bed is much narrower than the block. In the transition from
        // the resident atlas to the full chart, the red channel can gain
        // a sharp peak before the joint occupies even one screen pixel.
        // Keep the broad stone wear, resolving only the lip and recess
        // with the projected width of the mortar.
        float mortar=1.-smoothstep(.012,.061,stonePixel);
        float edgeLoss=lip*mortar*(.20+.89*fray);
        float bed=seam*max(closeUp,mortar);
        float recess=(1.-filled)*bed;
        vec3 aged=diffuseColor.rgb;
        float grey=dot(aged,vec3(.28,.6,.12));
        aged=mix(aged,grey*vec3(.989,1.,1.012),.48-.17*cap);
        aged*=1.+detail*(1.18*grit+(.66+.82*cap)*marks)
                 -.21*rockFace*chips-.71*recess-.20*closeUp*seam*grit+.36*edgeLoss;
        // Scattered pitting on the long coping, even when the finer
        // hammer marks on the face merge into one value.
        aged*=1.+rockFace*cap*(.30*marks+.21*schist-.40*chips);
        diffuseColor.rgb=mix(aged,vec3(.34,.307,.26)*(1.+.44*repair+.28*schist),
                             .65*filled*bed);
        roughnessFactor+=.077*bed+.043*edgeLoss-.05*closeUp*cap*(1.-seam);
        grainSlope*=1.-.52*filled*bed;
      }
      // Outer lower apron and projecting rectangular landings. Follow
      // each convex turn on both sides, skipping re-entrant abutments.
      vec2 aStone=abs(outcrop.xz);
      vec2 landing=aStone.x>20.4?vec2(24.862,6.912):
        outcrop.z>0.?vec2(7.562,25.662):vec2(7.212,25.162);
      float turnDist=min(length(aStone-landing),length(aStone-vec2(20.312,19.912)));
      float turn=(1.-smoothstep(.002,.052,turnDist+.014*schist))*
        (1.-step(1.65,outcrop.y))*stoneDetail;
      float wornEdge=turn*(1.-smoothstep(.47,.82,joint));
      float rimHeight;
      vec3 boundary=copingRim(outcrop,rimHeight);
      float rimSpan=length(vec2(boundary.z-.005,outcrop.y-rimHeight+.005));
      float rim=stoneDetail*(1.-smoothstep(.005,.037+.011*schist,rimSpan));
      diffuseColor.rgb*=1.+stoneDetail*(.076*schist+.072*grainBed-.081*chips)
        +wornEdge*(.078-.24*chips)+rim*(.039-.23*chips+.20*schist);
      roughnessFactor=clamp(roughnessFactor+.068*chips*stoneDetail-.045*wornEdge
        +rim*(.087*chips-.054),.62,1.);
    `).replace('#include <normal_fragment_maps>', `
      #ifdef USE_NORMALMAP_TANGENTSPACE
        vec3 faceNormal = texture2D(normalMap,vNormalMapUv).xyz*2.-1.;
        faceNormal.xy *= normalScale;
        faceNormal.xy += grainSlope * detail * (pavingPlan ? .66 : .86);
        faceNormal.xy = mat2(vDaisAxis.x,-vDaisAxis.y,vDaisAxis.y,vDaisAxis.x) * faceNormal.xy;
        normal = normalize(tbn*faceNormal);
        if(!pavingPlan){
          vec3 bisector=mat3(viewMatrix)*vec3(sign(outcrop.x),0.,sign(outcrop.z))*.70710678;
          normal=normalize(normal+turn*(.85-.24*chips)*(bisector-nonPerturbedNormal));
        }
        vec3 lipNormal=mat3(viewMatrix)*vec3(boundary.x,1.,boundary.y)*.70710678;
        normal=normalize(mix(normal,lipNormal,rim*(.67-.18*chips)));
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
