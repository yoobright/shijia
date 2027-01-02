import {sectors,runCount} from './eave-grid.js'
import {claySections} from './tile-sections.js'
import {mineralField,panCollar,collarNormal} from './roof-patina.js'
import {flowerFinish} from './flower.js'
import eaves from './eave-rows.json' with {type:'json'}
import {weatherField} from './weather.js'

// Follow the rotation of the mesh, including GPU instancing and exploded
// views. Ascending sector numbers run S, SE, E, NE, N, NW, W, SW.
// Count only ordinary ends. The shared hip heads occupy two half bays.
const {ordinaryPerFace,diameterMm,cornerDiameterMm,shoulders}=eaves
// A row with N ordinary discs has N + 1 watercourses. Counts are per
// bearing, just like the shoulder shifts. Both share the same sector id.
const bays={value:new Int32Array(sectors.flatMap(key=>ordinaryPerFace.map((_,i)=>runCount(key,i)+1)))}
// Each fit gives the inwards displacement at the two end rolls, in mm.
// Use the same taper at the edge of the contact shadow as on the mesh.
// Keep this indexed table in uniform storage. A dynamic index into a
// 48-element GLSL constant can produce a chain of selects per fragment.
const endFit={value:new Float32Array(sectors.flatMap(key=>Array.from({length:6},(_,i)=>
  shoulders[key]?.[i]?.map(x=>+x.toFixed(1))??[0,0,0,0]).flat()))}
export function bindEaves(shader){
  shader.uniforms.eaveShift=endFit
  shader.uniforms.eaveRuns=bays
}
// On the east and west porch the rolls vary in pitch. Invert
// the same piecewise-linear offsets used by the 3D placement, in metres.
const spread=knots=>knots.slice(1).map(([j,v],i)=>{
  const [a,u]=knots[i]
  if(v===u)return ''
  return `correction+=${((v-u)*.001).toFixed(3)}*clamp((station-(${a}.0*pitch+${(u*.001).toFixed(3)}))/(${j-a}.0*pitch+${((v-u)*.001).toFixed(3)}),0.,1.);`
}).join('\n').replaceAll('+-','-')
const radii=values=>values.map(mm=>(mm*.0005).toFixed(5)).join(',')
const orientation=`
  int eaveSide(vec3 p,vec2 tower){
    vec2 rot=vec2(dot(p.xz,tower),dot(vec2(p.z,-p.x),tower))/dot(p.xz,p.xz);
    return abs(rot.y)<.38?(rot.x>0.?0:4):
      abs(rot.x)<.38?(rot.y>0.?2:6):
      rot.y>0.?(rot.x>0.?1:3):(rot.x>0.?7:5);
  }
`
export const eaveGrid=`
  uniform vec4 eaveShift[48];
  uniform highp ivec4 eaveRuns[12];
  int baysAt(int level,int side){
    int k=side*6+level;
    return eaveRuns[k/4][k%4];
  }
  int eaveLevel(float h){
    return h<12.?0:h<18.?1:h<28.?2:h<37.?3:h<44.?4:5;
  }
  ${orientation}
  float tileBay(float x,int level,int side,float pitch){
    float count=float(baysAt(level,side));
    float grid=x/pitch;
    float along=.5*count-1.-abs(grid);
    vec4 d=eaveShift[side*6+level];
    vec2 offsets=x<0.?d.xy:d.zw;
    // Match wingRun. Both sides of the first interval meet at run 1.
    if(level==5){
      vec2 shifted=offsets*(.001/pitch);
      float end=along-shifted.y;
      along=end<1.?(along-shifted.x)/(1.+shifted.y-shifted.x)
                  :along-shifted.y*(1.-smoothstep(1.,7.5,end));
    }
    along=max(0.,along);
    float shoulder=mix(offsets.x,offsets.y,min(along,1.));
    shoulder-=.21*(offsets.x-offsets.y)*smoothstep(1.,2.,along);
    float offset=shoulder*(1.-smoothstep(1.,7.5,along));
    float bay=grid+sign(grid)*offset*.001/pitch+.5*mod(count,2.);
    if(level==0 && (side==6 || side==2)) {
      float station=x+.5*(count-2.)*pitch,correction=0.;
      if(side==6){
        ${spread(eaves.westPorchShiftMm)}
      }else{
        ${spread(eaves.eastPorchShiftMm)}
      }
      bay-=correction/pitch;
    }
    return bay;
  }
`
export const dripShadow=eaveGrid+`
  float dripContact(vec3 p,vec2 tower,float frontOffset){
    int side=eaveSide(p,tower);
    int level=eaveLevel(p.y);
    float count=float(baysAt(level,side));
    float pitch=.82842712*(p.z-frontOffset)/count;
    float bay=tileBay(p.x,level,side,pitch);
    float fade=1.-smoothstep(.16,.54,fwidth(bay));
    float gap=abs(fract(bay+.5)-.5);
    return fade*(smoothstep(.18,.45,gap)-.28);
  }
`

// One shader for the six runs of eaves. The face stamp, folded drip and
// recessed closure have separate islands in the original mesh.
export function lipFinish(m){
  if(!m.map||!m.vertexColors)return
  const kind=['trim','cap2_ceramic42','eave','cap_ceramic41'].indexOf(m.name)
  if(kind<0)return
  // The two stamp charts share one binding. Sleeves and hip caps use zero.
  m.defaultAttributeValues={...m.defaultAttributeValues,dripFace:[0,0,0]}
  m.customProgramCacheKey=()=> 'ceramic-lip'
  m.onBeforeCompile=shader=>{
    weatherField(shader)
    bindEaves(shader)
    shader.uniforms.lipPart={value:kind}
    const vary='varying float vLipFacing;\nvarying vec3 vLipAxis;\n'
    shader.vertexShader=vary+orientation+'uniform int lipPart;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      vLipFacing=normal.z;
      if(lipPart==2)vDrip.x=dripFace.x;
      vec3 lipAxis=vec3(0.,0.,1.);
      #ifdef USE_INSTANCING
        lipAxis=mat3(instanceMatrix)*lipAxis;
      #endif
      vLipAxis=normalize(normalMatrix*lipAxis);
      // A rotated but otherwise undistorted chart per disc. Translate all
      // PBR channels together. Keep the source fan's tangent frame, rim and
      // UV derivatives, including under changes of LOD or instance order.
      if(lipPart==0 && dripFace.x>.5 && length(uv-.5)>.108){
        int side=eaveSide(vec3(0.,0.,1.),(mat3(modelMatrix)*lipAxis).xz);
        int die=((int(dripFace.x)-1)>>(3*side))&7;
        // On disc fans vDrip.z stays zero. Only the outer ring is
        // shallower, independently of surface colour or illumination.
        vDrip.x=die==3?.94:die>=4?.72:0.;
        vDrip.y=die==5?1.:die==6?-1.:0.;
        // Unknown stations use the less distinct, worn coil as a proxy.
        vec2 cell=vec2((die==1||die==3)?0.:1.,die==0?1.:0.);
        vec2 offset=.5*(cell-floor(uv*2.));
        vMapUv+=offset;
        #ifdef USE_NORMALMAP
          vNormalMapUv+=offset;
        #endif
        #ifdef USE_ROUGHNESSMAP
          vRoughnessMapUv+=offset;
        #endif
        #ifdef USE_METALNESSMAP
          vMetalnessMapUv+=offset;
        #endif
      }
    `)
    shader.fragmentShader=vary+dripShadow+'uniform int lipPart;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
      #include <map_fragment>
      vec2 section=vLocalPoint.xy;
      float vFacing=vLipFacing;
      vec2 turn=vTowerPoint.xz*.46;
      vec2 sampleAt=section*vec2(2.7,4.8)+turn;
      float wash=stain(sampleAt)+.45*stain(sampleAt*4.1);
      ${mineralField}
      float fleck=pores;
      float chalking=smoothstep(-.14,.38,.61*wash+fleck);
      float tooth=.035*chalking+.045*wash;
      float dieEdge=0.;
      float sleeve=0.;
      // A millimetre-scale incised circle needs considerably more pixels
      // than the face itself. Use physical derivatives across the seams.
      float spanMm=1000.*length(fwidth(vLocalPoint));
      float dieFocus=1.-smoothstep(3.,14.,spanMm);
      float stampFocus=1.-smoothstep(9.,37.,spanMm);
      float shallow=0.;
      ${claySections}
      int level=eaveLevel(section.y);
      vec2 ageing=sections[level].zw;
      float loss=ageing.y*smoothstep(-.16,.38,.62*wash-.52*chips+.39*pores);
      float socketDirt=ageing.x*(.53+.47*stainEdge);
      float polishLoss=0.;
      float diePatina=0.;
      if(lipPart==0){
        // Recover the stamp centre in each quadrant of the 2x2 atlas.
        const float rowR[6]=float[6](${radii(diameterMm)});
        const float hipR[6]=float[6](${radii(cornerDiameterMm)});
        // The worn facing is in the space between the four regular seals.
        bool inset=length(vMapUv-.5)<.108;
        bool hip=!inset && vMapUv.x<.5 && vMapUv.y>.5;
        float r=hip?hipR[level]:rowR[level];
        vec2 disc=inset?(vMapUv-.5)/.09375:(fract(vMapUv*2.)-.5)/.46;
        float radius=length(disc);
        dieEdge=smoothstep(.887,.999,radius+.012*fleck);
        vec2 centre=section-disc*vec2(1.,-1.)*r;
        float firing=mix(stain(centre*vec2(4.93,1.5)+turn),wash*.5,dieEdge);
        float rim=smoothstep(.76,1.,radius+.094*fleck+.07*wash);
        float groove=dieFocus*(1.-smoothstep(.01,.061,abs(radius-.617)));
        vec3 clayRim=vec3(.279,.27,.254)*(1.+.38*wash+.14*fleck);
        // On SE2 34 the upper arc survives. On 37 and 38 the lower
        // arc is stronger. Follow the disc's local axes through orbit.
        float survivor=smoothstep(.05,.48,vDrip.y*(disc.y+.105*chips));
        float shallowRing=vDrip.x*(1.-.92*survivor)*smoothstep(.53,.738,radius);
        loss=mix(loss,1.,shallowRing);
        // Raise the worn inner lip of the recessed ring. Its two flanks
        // have opposite slopes and the same footprint as the colour cut.
        shallow=(radius-.617)*groove*(1.-.51*loss);
        float bead=smoothstep(.61,.72,radius)*(1.-smoothstep(.85,.93,radius));
        polishLoss=max(bead*loss,shallowRing)*dieFocus;
        // The SE detail shows dark sockets between the beads. Recover
        // the recesses from the actual die roughness (bake-seal.py), so
        // they follow the different impressions and the missing beads.
        if(!inset)diePatina=dieFocus*(.47+.53*bead)*(1.-.73*loss);
        float arris=dieFocus*(1.-smoothstep(.008,.047,abs(radius-.905+.024*chips)));
        float stainLine=smoothstep(.19,.81,disc.y+.28*wash);
        // Most faces retain the dark grey clay of the die recess. The
        // occasional cream fleck on the rim is material lost from the bed.
        float slate=smoothstep(.12,.47,-firing-.25*wash);
        diffuseColor.rgb*=vec3(1.036,1.056,1.073)*(1.+.47*firing+.19*wash);
        diffuseColor.rgb*=1.+.13*rim-.155*groove-.16*stainLine+.09*fleck;
        diffuseColor.rgb*=mix(vec3(1.),vec3(.88,.94,.966),slate);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.55,.521,.45),
                              rim*chalking*(hip?.46:.31)*(1.-.6*dieEdge));
        // The thin outer ring survives in islands. A few of the bead
        // heads have lost their relief; the die centre remains legible.
        diffuseColor.rgb*=1.+.36*arris*(1.-loss)-.38*groove*socketDirt
                              -.36*socketDirt*stainLine-.21*dieEdge;
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.335,.314,.268),.49*polishLoss);
        // Reduce the cavities in the same places as the normal relief.
        diffuseColor.rgb=mix(diffuseColor.rgb,clayRim,.69*shallowRing*dieFocus);
        // Worn lower rim and broken, paler ceramic above it. The upper
        // and lower edges are in the face chart, independent of slope.
        float nick=dieFocus*rim*smoothstep(.29,.56,-fleck-.47*chips+.30*stainLine);
        diffuseColor.rgb*=1.-.41*nick-.17*stampFocus*(1.-rim)*(.69+.31*slate);
        tooth+=.06*groove+.043*stainLine-.06*rim+.083*dieEdge+.14*polishLoss+.10*nick;
      }else if(lipPart==1){
        // Stamp coordinates are absent on the cylinder collar and the
        // folded return. Register the bleached lip in the same chart
        // as the flower on each drip, independently of vertex lighting.
        float stamped=step(.001,vDrip.z);
        // The stamp has a separate island from the trough and return.
        // Fall back to their shared clay on both sides of each fold.
        float faceLip=stamped*smoothstep(0.,.145,min(vDrip.y,1.-vDrip.y));
        // Reserve the axial coordinate for actual sleeves. Do not let
        // an oblique underside inherit a ring from the nearest collar.
        float underside=(1.-stamped)*step(.95,vDrip.x);
        sleeve=(1.-stamped)*step(.12,vDrip.x)-underside;
        float collar=clamp((vDrip.x-.20)/.60,0.,1.);
        float throat=1.-smoothstep(.05,.43,collar+.14*chips);
        float collarLine=1.-smoothstep(.01,.126,abs(collar-.86+.04*fleck));
        float folded=stamped*smoothstep(.42,.98,vDrip.y+.17*fleck);
        float residue=smoothstep(-.20,.25,wash+.18*fleck);
        // The trough disappears behind both collars. Recess the last
        // few cm of the relief, independent of the two mesh resolutions.
        float socket=stamped*smoothstep(.275,.483,abs(vDrip.x-.5));
        // Pockets behind the discs are darker than the open, washed
        // centre of the SE drip. Follow the actual fold on the return.
        float inner=stampFocus*socket*(.46+.54*faceLip);
        if(level==0)inner*=0.065;
        diffuseColor.rgb*=1.-inner*(.53+.18*stainEdge);
        tooth+=.054*socket*faceLip;
        diffuseColor.rgb*=mix(vec3(.99,1.03,1.075),vec3(1.145,1.16,1.14),faceLip)
                          *(1.+.26*wash+.11*fleck);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.48,.45,.39),faceLip*folded*residue*.39);
        // Unfired-looking breaks are limited to the lip and the underside.
        // Keep both the relief and the deposits off the pan's rear edge.
        diffuseColor.rgb*=1.-stampFocus*(sleeve*(.53*throat+.34*collarLine)*socketDirt
                            +underside*(.17+.32*socketDirt)+.53*socket*faceLip*socketDirt);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.206,.194,.175),
                              loss*folded*faceLip*(.21+.52*stainEdge));
        float skirt=stampFocus*folded*smoothstep(.03,.33,chips+.47*fleck+.26*wash);
        diffuseColor.rgb*=1.+.27*skirt-underside*stampFocus*(.16+.22*stainEdge);
        tooth+=faceLip*(.056*folded-.025)+.054*underside+.074*throat*sleeve+.068*skirt;
      }else if(lipPart==3){
        // Unglazed clay at the back of the circular end and below the drip.
        diffuseColor.rgb*=vec3(.926,.955,.948)*(1.+.315*wash+.13*fleck);
        tooth+=.073;
      }else{
        vec3 closure=vec3(.48,.41,.38)*(1.+.22*wash-.31*dripContact(vLocalPoint,vTowerPoint.xz,0.));
        diffuseColor.rgb*=mix(vec3(1.),closure,smoothstep(.64,.956,vFacing));
      }
      if(level==0){
        // Fines catch on the moulding and its folded cheek, not in
        // the hollows or the collar behind it. The same aged clay runs
        // past the cut between circular stamp and watercourse.
        float lime=smoothstep(-.21,.38,.41*wash+.83*chips+.46*fleck);
        float edge=lipPart==0?dieEdge:(lipPart==1?smoothstep(.006,.09,vDrip.z):0.);
        vec3 chalk=vec3(.52,.50,.465)*(1.+.47*chips+.22*wash);
        diffuseColor.rgb=mix(diffuseColor.rgb,chalk,edge*(.12+.42*lime));
        // Chalk catches the raised beaded band. Avoid a broad white
        // fill across the die recess or the clay behind the disc.
        if(lipPart==0){
          diffuseColor.rgb*=1.+.18*lime-.28*socketDirt+.48*chips+.29*pores;
          diffuseColor.rgb=mix(diffuseColor.rgb,chalk,dieFocus*.21*(1.-loss)*lime);
        }
      }
      // An unglazed clay band runs around both the face and its sleeve.
      // Use the same physical field through their unrelated UV charts.
      float wrapClay=max(.56*dieEdge,.33*sleeve);
      // Carry the run-off onto the scalloped return and the edge of the
      // disc, leaving the stamped flower and centre relief legible.
      float outerLip=lipPart==0?.10+.63*dieEdge:.38+.32*sleeve;
      diffuseColor.rgb*=1.+outerLip*(.21*chips-.29*stainEdge);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.52,.475,.38),outerLip*salt*.42);
      tooth+=outerLip*(.078*salt-.033*stainEdge);
      // Carry the dark socket across the sleeve. A uniform grey mix
      // used to bleach the root and erase the shading behind the disc.
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.338,.342,.329)*(1.+.28*wash+.19*fleck),
                            wrapClay*(1.-.82*sleeve*stampFocus));
    `).replace('#include <color_fragment>',`
      vec3 bareClay=diffuseColor.rgb;
      #include <color_fragment>
      float collarMask=0., waterSky=1.;
      if(lipPart==2&&level==0&&vDrip.x>.86){
        // Carry the pan across its exposed cut above the drip. This
        // plane belongs to the bed, not the apron in front or timber.
        float collar=smoothstep(.864,.907,vDrip.x+.011*chips);
        vec3 cut=vec3(.372,.363,.343)*(1.+.28*mineral+.41*chips+.31*pores);
        diffuseColor.rgb=mix(diffuseColor.rgb,cut,collar);
        waterSky=mix(.72,.58,collar);
      }else if(lipPart==1&&vDrip.z>.01){
        // Across an irregular apron, the long diagonal can jump straight
        // from a bright top corner to the occluded base of the next scallop.
        // Hold the two joining edges fixed and ease only the intervening face.
        float bowl=clamp(4.*vDrip.y*(1.-vDrip.y),0.,1.);
        float cheeks=smoothstep(.2,.5,abs(vDrip.x-.5));
        float bedShade=mix(.85,.53,vDrip.y)*(1.-.24*cheeks);
        if(level==0){
          bedShade+=.1*bowl*(1.-cheeks);
          // Traces of bedding material continue down the cheeks.
          // Preserve the actual impressed flowers on the central face.
          float side=smoothstep(.105,.4,abs(vDrip.x-.5));
          vec3 sand=vec3(.622,.592,.525)*(1.+.21*mineral+.29*chips+.17*pores+.092*wash);
          float powder=smoothstep(-.45,.24,.76*mineral+.4*chips+.55*pores);
          float clay=.78*(.51+.49*powder)*side;
          diffuseColor.rgb=mix(diffuseColor.rgb,sand,clay);
          bareClay=mix(bareClay,sand,clay);
          bedShade+=.47*side;
          waterSky+=.4*side;
        }
        diffuseColor.rgb=mix(diffuseColor.rgb,bedShade*bareClay,.61*bowl);
      }else if(lipPart==1){
        collarMask=.89*smoothstep(.32,.77,vDrip.y);
        ${panCollar}
        if(level==0&&vDrip.x<.107){
          // The bed continues under the two facing collars up to
          // the rolled front edge. Deposits remain inside the channel,
          // not on the stamped vertical edge or the underside.
          float reach=smoothstep(.001,.018,vDrip.y);
          float worn=smoothstep(-.25,.29,.52*mineral+chips+.42*pores);
          vec3 body=vec3(.393,.388,.362)*(1.+.32*chips+.21*mineral+.22*pores+.32*worn);
          diffuseColor.rgb=mix(diffuseColor.rgb,body,reach);
          waterSky=mix(1.,.79-.21*vDrip.y,reach);
          collarMask=.26*reach;
        }
      }
    `).replace('#include <normal_fragment_maps>',`
      // The die fan's perimeter normals incline slightly inwards. Reverse
      // that lean in the last few millimetres to roll into the collar.
      vec3 radiusDir=vLipAxis*dot(vLipAxis,normal)-normal;
      #include <normal_fragment_maps>
      // The sleeve has a back-facing draught. The exposed throat is
      // worn nearly flush and catches less of the stamped map's relief.
      normal=mix(normal,nonPerturbedNormal,.32*sleeve+.46*(1.-stampFocus)*dieEdge+.74*polishLoss);
      normal=normalize(normal+radiusDir*((3.9*dieEdge+101.*shallow)*smoothstep(.98,.995,vFacing))
                      +vLipAxis*(.017*sleeve*faceDirection));
      if(collarMask>0.){
        vec3 collarAxis=vLipAxis;
        ${collarNormal}
      }
    `).replace('#include <roughnessmap_fragment>',`
      #include <roughnessmap_fragment>
      #ifdef USE_ROUGHNESSMAP
        float recess=diePatina*smoothstep(.802,.891,texelRoughness.g);
        if(level==0){
          // A broken skin on the raised relief. Keep wear in the low
          // points of the same die. Use the maps on each piece, so the
          // surface does not move when the light or camera changes.
          float pad=smoothstep(-.211,.241,.31*wash+.82*chips+.33*pores);
          float incised=smoothstep(.811,.894,texelRoughness.g);
          float relief=lipPart==0?1.:0.;
          vec3 fines=vec3(.524,.51,.472)*(1.+.31*chips+.25*pores+.14*wash);
          vec2 yaw=vTowerPoint.xz;
          float east=dot(yaw,vec2(vLocalPoint.z,-vLocalPoint.x))/max(.01,dot(yaw,yaw));
          float dry=smoothstep(-1.,-.384,east);
          float deposit=relief*(.458+.32*pad-.196*socketDirt)*(1.-.888*incised);
          float stamp=lipPart==1?smoothstep(.011,.12,vDrip.z):0.;
          float weathered=deposit+stamp*pad*(.102+.44*max(0.,east));
          float turn=smoothstep(.58,.69,east)*sleeve;
          float cheek=smoothstep(-.05,.395,vFacing);
          float area=turn*cheek;
          vec3 limeBed=vec3(.531,.52,.491)*1.16*(.752+.417*pad+.26*chips+.27*mineral+.16*pores+.067*wash);
          diffuseColor.rgb=mix(diffuseColor.rgb,limeBed,area*.95);
          diffuseColor.rgb=mix(diffuseColor.rgb,fines,weathered*mix(.31,.95,dry));
          diffuseColor.rgb*=1.+.65*diePatina-1.12*recess;
        }
        diffuseColor.rgb*=1.+.105*diePatina-.49*recess;
        tooth+=.071*recess;
      #endif
      roughnessFactor=clamp(roughnessFactor+tooth,.71,.98);
    `)
    shader.fragmentShader=shader.fragmentShader.replace('#include <lights_fragment_end>',`
      #include <lights_fragment_end>
      if(level==0){
        if(lipPart==0)waterSky*=.76;
        if(lipPart==1)waterSky*=1.-.49*sleeve;
      }
      #if NUM_DIR_LIGHTS>0
      if(level==0&&lipPart==1){
        vec3 ray=directionalLights[0].direction;
        vec3 up=mat3(viewMatrix)[1];
        vec3 horz=cross(up,vLipAxis);
        float slope=dot(ray,up);
        float outSun=dot(ray,vLipAxis);
        float crossSun=dot(ray,horz);
        float sideSun=crossSun*dot(normal,horz);
        if(vDrip.x<.107 && vDrip.z<.001){
          // Directional occlusion from the up-sun cover on the channel.
          // Measure from its centre, accounting for the falling bed and
          // finite end. The radius (83 mm) softens over one edge width.
          // The low 25 byte values span the pan from -156 to +156 mm.
          float inset=vDrip.y;
          float x=(vDrip.x*21.25-1.)*.156;
          float across=abs(crossSun);
          float gap=.14-x*sign(crossSun);
          float left=(.022+.191*inset)*across-max(0.,gap-.082)*outSun;
          float levelDiff=.105-.109*inset-.064*abs(x/.156);
          float clear=(gap*slope-levelDiff*across)-.083*length(vec2(slope,across));
          float shadow=smoothstep(-.007,.017,left)*(1.-smoothstep(-.018,.012,clear))*smoothstep(.01,.12,across);
          reflectedLight.directDiffuse *= 1.-shadow;
          waterSky *= 1.-.51*smoothstep(.24,.57,across)*smoothstep(.05,.4,outSun);
        }
        waterSky*=1.+.86*sleeve*sideSun;
      }
      #endif
      reflectedLight.indirectSpecular *= waterSky;
      reflectedLight.indirectDiffuse *= waterSky;
    `)
    flowerFinish(shader)
  }
}
