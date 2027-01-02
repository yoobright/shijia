import {ShaderChunk} from 'three'
import {porchUV} from './porch-laps.js'
import {coverRise,porchSpread} from './roof-fit.js'
import {recordedHeads} from './cover-heads.js'
import {mineralField,hipFoot,lapUV,panCollar,collarNormal} from './roof-patina.js'
import {eaveGrid,bindEaves} from './lip.js'
import {eaves,slope,tileRegistration} from './roof-tiles.js'
import {weatherField} from './weather.js'

// Refit the shared section to the measured shift of each side. Shadow,
// neutral and painted passes all use the same displacement and bay index.
const profile=`
      vec4 tileSize,exposure;
      vec2 hip;
      int level;
      ${tileRegistration}

      float nx=abs(normal.x);
      float chord=nx>.90?1.:nx>.65?.866025:nx>.20?.50:0.;
      float footSpread=level==0?smoothstep(.04,.89,tileSize.w-position.z):0.;
      float offsetFoot=${porchSpread}*chord*chord*footSpread;
      float lane=position.x-sign(normal.x)*(tileSize.y+offsetFoot)*chord;

      // Keep the five atlas lanes centred between actual rolls. An odd
      // number of rolls puts an axis, not a watercourse, on the centreline.
      // Undo the plan splay of the swept wing before fitting the side's
      // end offsets. Use orientation so exploded translations do not
      // displace the western porch's asymmetric group of runs.
      vec3 ray=position;
      #ifdef USE_INSTANCING
        ray=mat3(instanceMatrix)*ray;
      #endif
      int side=eaveSide(position,(mat3(modelMatrix)*ray).xz);
      float count=float(baysAt(level,side));
      tileSize.x=.82842712475*tileSize.w/count;
      float tip=clamp(2.*abs(position.x)/(.41421356*position.z)-1.,0.,1.);
      float k=clamp(1.-(tileSize.w-position.z)/hip.x,0.,1.);
      float sweep=hip.y*tip*tip*tip*tip*k*k*(1.+.78*(1.-k));
      float x=(tileCover?lane:position.x)*(1.-sweep/position.z);
      // One bay number for both shoulders and the crown. The atlas alone
      // repeats after five columns and cannot identify an individual tile.
      float bay=tileBay(x,level,side,tileSize.x);
      // A turn or a shifted roll needs an extra 4–5 mm of bearing.
      float plainBay=x/tileSize.x+.5*mod(count,2.);
      float slip=smoothstep(.008,.066,abs(bay-plainBay));
      float arc=mix(16.,18.1,max(slip,smoothstep(.27,.67,tip)));
      float panY=position.y,panTilt=0.;
      if(!tileCover&&panBed.x>0.){
        float d=fract(bay)-.5;
        float away=1.-smoothstep(.77,1.,abs(position.x)/(.41421356*position.z));
        float seat=level==5?smoothstep(2.61,3.53,position.z):1.;
        float depth=.013+.016*smoothstep(0.,.32,tileSize.w-position.z);
        panY=panBed.x+(.013-depth*(1.-min(1.,arc*d*d)))*away*seat;
        if(d*d*arc<1.009)panTilt=2.*arc*d*depth*away*seat/tileSize.x;
      }
`
const referenceNormal=`
      if(!tileCover&&panBed.x>0.){
        objectNormal=vec3(panBed.y,normalize(normal.yz)*sqrt(max(0.,1.-panBed.y*panBed.y)));
      }
`
export function panPass(m){
  m.customProgramCacheKey=()=> 'channel-section'
  m.onBeforeCompile=shader=>{
    bindEaves(shader)
    shader.vertexShader='attribute vec2 panBed;\nconst bool tileCover=false;\n'+eaveGrid+
      shader.vertexShader
        .replace('#include <uv_vertex>','#include <uv_vertex>\n'+profile)
        .replace('#include <beginnormal_vertex>',`
          #include <beginnormal_vertex>
          ${referenceNormal}
          objectNormal.x-=objectNormal.y*panTilt;
        `).replace('#include <begin_vertex>',`
          #include <begin_vertex>
          transformed.y=panY;
        `)
  }
  return m
}

// The coarse shadow map cannot resolve both shoulders of a narrow pan.
// Clip each directional source against its own shoulder before Three
// computes the diffuse and specular lobes. Fill and sun come from
// different directions, including in a section or when the sun is off.
const directional='getDirectionalLightInfo( directionalLight, directLight );'
const channelLight=ShaderChunk.lights_fragment_begin.replace(directional,`
  ${directional}
  // Sample the bright half of the sky before testing a direct shadow.
  // The below-horizon ground fill and a switched-off sun contribute zero.
  {
    float solarHeight=dot(directLight.direction,mat3(viewMatrix)[1]);
    float daylight=smoothstep(.04,.31,solarHeight)*smoothstep(.0,1.86,directLight.color.g);
    sunAcross+=daylight*dot(directLight.direction,vAcross);
  }
  if(directLight.visible && farView<1.){
    // Project the upper tile's lip onto the next one. Apply the same
    // screen footprint to the leading and trailing edges. When the sun
    // comes from below the step the length drops to zero.
    float n=max(.03,dot(directLight.direction,roundN));
    float reach=-dot(directLight.direction,downRoof)*lipPitch;
    float width=n*aa;
    float hit=max(0.,min(reach*1.5,reach+width-lapDistance*n));
    float shade=openEdge*min(1.,hit/(2.*width));
    // Directional light patches narrow on a tilted shoulder. The broad
    // part of the sky can be visible through a wider angle than the sun.
    float solarPatch=smoothstep(-.11,.15,dot(directLight.direction,roundN));
    if(!cover){
      float acrossSun=dot(directLight.direction,vAcross);
      float up=max(0.,dot(directLight.direction,slopeN));
      float toAxis=(.5-sign(acrossSun)*acrossLane)*vRoll.z;
      // In a section normal to the channel, a ray must clear each
      // chord. Project the heights into the normal of the inclined pan.
      float k=abs(acrossSun)*max(0.,dot(slopeN,mat3(viewMatrix)[1]));
      float crest=(size.x+lift)*k;
      float arc30=(.8660254*size.x+.8675*lift)*k+.5*size.x*up;
      // The upper roof has a wider mortar foot. Trace to its exposed
      // shoulder and lift the receiver where it climbs out of the trough.
      float shoulder=storey==0?.649519*${porchSpread}*smoothstep(.04,.89,vFiredBay.z)
                   :storey==5?.033*smoothstep(.08,.35,vFiredBay.z):0.;
      float arc60=(.5*size.x+.6025*lift)*k+(.8660254*size.x+shoulder)*up;
      // The receiving pan falls one step at the curved lap.
      // Damp mortar bridges the change before the separate drip.
      float receiver=(lapDistance-.5)*cut.x*openEdge;
      if(highPan)receiver+=haunch*.024;
      float gap=toAxis*up-(.008+valley-receiver)*k-max(crest,max(arc30,arc60));
      solarPatch*=smoothstep(-.042,.042,gap);
      shade=max(shade,shoulderCut*(1.-collarMask)*(1.-smoothstep(-penumbra,penumbra,gap)));
    }
    float skyBeam=smoothstep(.02,.22,dot(directLight.direction,mat3(viewMatrix)[1]))
                *smoothstep(.03,1.36,directLight.color.g);
    skyWindow=max(skyWindow,skyBeam*vec2(solarPatch,1.));
    if(highPan){
      // Across the rolls the shoulder occludes the same sky as the
      // short edge. Do not charge twice for a shadow on the same pan.
      float cutOff=min(1.,1.43*lipWall)*(1.-0.720*pointing)*lipResolve;
      float crossLight=smoothstep(.08,.22,abs(dot(directLight.direction,vAcross)));
      shade=max(shade,cutOff*mix(.2,1.,smoothstep(5.23,7.25,run+.43*rain))*(1.-crossLight));
    }
    directLight.color*=1.-shade;
  }
`)

function tiles(m,roll){
  // The same set of 5 x 7 tiles is repeated along an entire slope. Retain
  // the overlaps, fine clay and normal information. Reduce only the wide
  // colour jumps within that tile sheet, then allow runs to weather together.
  m.customProgramCacheKey=()=> 'roof-tiles'
  m.onBeforeCompile=shader=>{
    bindEaves(shader)
    shader.uniforms.tileCover={value:roll}
    shader.uniforms.tileBase={value:roll?[.319,.322,.320]:[.268,.280,.284]}
    shader.uniforms.tileGain={value:roll?[1.018,.97]:[1.055,1.27]}
    weatherField(shader)
    // Average the cross-section of a cylinder only as its two sides
    // cease to resolve. Preserve the slope, hip lift and the front edges.
    const axis='varying vec3 vAcross;\nvarying vec4 vRoll;\nvarying vec4 vFiredBay;\nuniform bool tileCover;\n'
    shader.vertexShader='attribute vec2 panBed;\n'+axis+eaveGrid+recordedHeads+shader.vertexShader.replace('#include <uv_vertex>',`
      #include <uv_vertex>
      ${profile}
      // Pans use z for their pitch. For rolls encode a trace on the first
      // course only where the source actually resolves one.
      float pitchOrMark=tileCover?(hasShortTrace(level,side,bay)?1.:0.):tileSize.x;
      float rollArc=sign(normal.x)*asin(chord)*(1.-.119*footSpread*chord);
      vRoll=vec4(rollArc,tileCover?lane:arc,pitchOrMark,exposure.w);
      // Use the swept lip, not the maximum corner reach, as the datum
      // for the weathering on the outermost course.
      if(!tileCover) vMapUv.x=bay*.2;
      // Preserve the modelled offsets on covers. Register pan noses at
      // the eave independently of cropping and of the LOD's last vertex.
      float drift=tileCover?sin(lane*13.6)*.039:sin(position.x*6.5)*.017;
      float distanceUp=(tileSize.z-vMapUv.y)*1.52/exposure.z;
      // Facade 24 = pair (third roof, south). The two airborne
      // registrations and ground plate 55 agree on shorter pan laps.
      if(level==3 && side==0)exposure.y=.840;
      // One gauge for UVs, cut faces and the shadow receiver.
      float gauge=tileCover?exposure.x:exposure.y;
      vFiredBay=vec4(bay,float(8*level+side),tileSize.w+sweep-position.z,1.52/(7.*gauge));
      float origin=tileCover?tileSize.z:(floor(tileSize.z*7.)+.84)/7.;
      vMapUv.y=origin+(vMapUv.y-tileSize.z)*gauge
                 +drift*(.46+.74*smoothstep(.08,.98,distanceUp));
      // The exposed joint descends the flanks at a right angle to
      // the slope. A single V for the full ring stretched that lip
      // into an upright streak down the mortar haunch in oblique views.
      if(tileCover && level!=0){
        float crown=cos(rollArc);
        float height=tileSize.y*(1.-crown)+smoothstep(.88,1.,chord)*.035;
        vMapUv.y+=.124*height;
      }
      if(tileCover && level==0){
        // Arc length from the terminal, shared with the collar mesh.
        ${porchUV}
      }
      #ifdef USE_NORMALMAP
        vNormalMapUv=vMapUv;
      #endif
      #ifdef USE_ROUGHNESSMAP
        vRoughnessMapUv=vMapUv;
      #endif
      #ifdef USE_METALNESSMAP
        vMetalnessMapUv=vMapUv;
      #endif
    `).replace('#include <beginnormal_vertex>',`
      #include <beginnormal_vertex>
      // Build the detailed tangent on the unbent roof exactly once.
      ${referenceNormal}
    `).replace('#include <begin_vertex>',`
      #include <begin_vertex>
      transformed.y=panY;
      vec3 axis=vec3(1.,0.,0.);
      #ifdef USE_INSTANCING
        axis=mat3(instanceMatrix)*axis;
      #endif
      vAcross=normalize(normalMatrix*axis);
    `)
    shader.fragmentShader=axis+'uniform vec3 tileBase;\nuniform vec2 tileGain;\n'+shader.fragmentShader
    shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
      ${mineralField}
      ${hipFoot}
      ${lapUV}
      #include <map_fragment>
      vec3 p=vLocalPoint;
      ${slope}
      toLip=vFiredBay.z+.121;
      vec2 q=vTowerPoint.xz;
      // The centreline of a run is parallel to local Z. A radial seed
      // would bend the stains towards the hips on the long upper slope.
      vec2 bay=vec2(dot(q,p.xz),dot(q,vec2(p.z,-p.x)))/dot(p.xz,p.xz);
      float slopeSeed=dot(bay,vec2(5.8,7.1))+limits.x*6.;
      float patina=mottling(q*.70+limits.x);
      float rain,runoff;
      stains(vec2(p.x*2.6,run*.30+slopeSeed),vec2(p.x*9.15,run*.29+slopeSeed),rain,runoff);
      float wear=.30*patina+.34*rain+.24*runoff;
      // Recover the existing five lanes and seven laps from the clay
      // sheet. Keep the kiln colours in register with the height map.
      // A physical row number stops the 7-course pattern repeating.
      float row=firedRow+rowOffset;
      float joint=abs(fract(row+.5)-.5);
      // Keep firing and the broken crown centred on the physical roll
      // where the last few runs splay. Only pans use the flat atlas lanes.
      float atlasAxis=p.x-.075*sin(acrossLane/.241);
      float axisWeight=p.y>45.?.87:(p.y>19.&&p.y<28.)||p.y>37.?.21:.55;
      float centre=cover?mix(atlasAxis,vRoll.y,axisWeight):p.x-vRoll.z*acrossLane;
      float sideAngle=abs(vRoll.x);
      float steep=cover?smoothstep(1.029,1.57,sideAngle):0.;
      float toeSet=step(19.,p.y)*(1.-step(45.,p.y))*smoothstep(.03,.195,toLip)*
                   (1.-smoothstep(.43,1.99,toLip));
      float shoulderArc=vRoll.x*(1.+.24*toeSet*(1.-smoothstep(.38,1.55,sideAngle)));
      float rollX=sin(shoulderArc);
      float crown=1.-smoothstep(.13,.82,abs(vRoll.x+.062*runoff));
      // Sample at texel centres. Bilinear filtering across adjacent
      // cells was averaging unrelated firings into one continuous tint.
      vec2 batch=kilnKey+floor(row)*vec2(17.,31.)+vec2(29.,43.);
      float fire=textureLod(firingField,(batch+.5)/256.,0.).r-.5;
      float iron=textureLod(firingField,(batch.yx+26.5)/256.,0.).r-.5;
      float lapMask=focused*smoothstep(.008,.067,joint)*(1.-edgeBlend)*(1.-.61*toHip);
      float ash=stain(vec2(mix(centre,p.x,edgeBlend)*6.8,run*.5+slopeSeed));
      float shoulder=(cover?smoothstep(.46,1.29,abs(vRoll.x)):
                          smoothstep(.14,.365,abs(acrossLane)))*focused;
      // Curvature in metres. The exposed half-width is a quarter pitch.
      // Reduce the roll-off only under the barrels, at the ridge and at
      // the mortar seat. Leave the centre open all the way to the drip.
      float channel=cover?0.:focused*(1.-edgeBlend);
      float channelDepth=.013+.016*smoothstep(0.,.32,limits.y-limits.x-run-.21);
      // Rolls use vRoll.z as a 0/1 nail mark. Only pans carry a pitch.
      float channelSlope=cover?0.:-2.*vRoll.y*channelDepth*acrossLane/vRoll.z*channel*
        (1.-smoothstep(.248,.333,abs(acrossLane)))*(1.-.76*toHip);
      if(p.y>45.)channelSlope*=smoothstep(2.61,3.53,p.z);
      float silt=smoothstep(.03,.42,runoff+.36*patina+.26*ash);
      // Row ID flips at the lap: let a single continuous deposit cross it.
      float bloom=(1.-smoothstep(.012,.081,joint))*focused*(1.-edgeBlend)*
          smoothstep(-.26,.32,.72*ash+.49*rain+.33*runoff);
      // A broad darker rain band is visible above the lip of the
      // porch roof, particularly on the west and north photographs.
      float apron=1.-smoothstep(.86,2.29,toLip+.52*rain+.49*patina+.37*ash+.32*mineral);
      float porchRun=stain(vec2(p.x*1.69+slopeSeed,run*.55));
      // The first-storey eave interrupts the sky over the porch. Integrate
      // the visible part of the dome on the local slope. Direct sunlight
      // is handled separately by the moving shadow map. The same clay
      // must remain visible when the sun is off or the viewer orbits.
      float washed=0., skyCut=1., pocketLight=1., lapShelter=0.;
      if(p.y<${eaves[0].below}.){
        float tip=clamp(2.*abs(p.x)/${(eaves[1].front*Math.tan(Math.PI/8)).toFixed(5)}-1.,0.,1.);
        float lift=tip*tip*tip*tip;
        float drip=${eaves[1].front}+${eaves[1].wing}*lift+.121;
        float grade=.530-.032*run;
        float dz=drip-p.z,dy=13.93+.35*lift-p.y;
        float visible=.5+.5*(grade*dy-dz)*inversesqrt((1.+grade*grade)*(dz*dz+dy*dy));
        // Some diffuse light returns from the tiles and timbers nearby.
        skyCut=mix(.42,1.,smoothstep(.09,.74,visible));
        // Wind and splash spread fines over several courses. The damp
        // edge follows the swept drip, independent of light and camera.
        float rivulet=.27*rain+.31*patina+.14*ash+.17*porchRun;
        washed=smoothstep(-.46,.51,-dz+1.56*rivulet+.09*silt);
      }
      float sheltered=p.y<13. ? 1.-washed : 0.;
      wear*=1.-.88*sheltered;
      ash*=1.-.94*sheltered;
      silt*=1.-.94*sheltered;
      float damp=p.y<13. ? washed*(.108+.047*porchRun) : apron*(.076+.049*porchRun);
      float waterline=1.-smoothstep(.04,.95,toLip+.26*patina);
      float root=1.-smoothstep(.0,.84,run+.22*rain);
      // Divide out perspective before taking derivatives. This footprint
      // stays continuous from the crown to the steep sides of a roll.
      float pixel=abs(dFdx(vViewPosition.x*gl_FragCoord.w))/gl_FragCoord.w;
      vec3 eye=isOrthographic ? vec3(0.,0.,1.) : normalize(vViewPosition);
      float lateral=dot(eye,vAcross);
      float footprint=pixel*inversesqrt(max(.035,1.-lateral*lateral));
      float farView=smoothstep(.039,.115,footprint);
      // A grazing ray at the eave crosses 50–120 mm of slope per
      // screen pixel while still resolving individual cheeks. The
      // along-run footprint must filter the narrow lip independently.
      float alongPixel=fwidth(vFiredBay.z);
      float lod=log2(float(textureSize(map,0).x)/38.);
      vec3 tileTone=textureLod(map,vMapUv,max(0.,lod)).rgb;
      vec3 meanTile=tileBase;
      vec3 residual=sampledDiffuseColor.rgb-tileTone;
      vec3 clay=mix(sampledDiffuseColor.rgb,meanTile+residual,.65);
      clay=mix(clay,meanTile,.54*farView);
      clay*=vec3(1.016,1.036,1.043)+vec3(1.04,.98,.89)*wear;
      // Warm iron-rich refirings among smoke-grey pieces. Runoff
      // collects on the shoulder and in the pan below, whereas the
      // exposed crowns pick up a narrow, broken mineral crust.
      clay*=1.+.24*ash;
      clay*=mix(vec3(1.),vec3(.83,.90,.94),silt*(cover?shoulder:.96));
      clay=mix(clay,vec3(.548,.515,.445),bloom*(cover?.31:.18));
      clay*=mix(vec3(1.),vec3(.84,.955,1.02),damp*2.65);
      clay*=1.-.085*waterline-.09*root-damp;
      clay*=1.+.11*(1.-smoothstep(.45,1.72,run+.19*rain));
      float crest=smoothstep(.04,.58,run)*(1.-smoothstep(.02,.17,toLip));
      clay*=1.+(.12+.22*ash)*crest;
      // A roll is about 165 mm across. Its lit shoulders and the
      // dark contact below it merge before a whole bay is subpixel.
      float laneBlend=smoothstep(.012,.088,footprint);
      clay*=mix(tileGain.x,tileGain.y,laneBlend);
      // Pale bedding laps over the first short run at the spire. Allow
      // the rows to show through further down the slope as the lime thins.
      if(p.y>51.8){
        float bedding=1.-smoothstep(.86,1.45,run+.15*rain+.17*patina);
        clay=mix(clay,vec3(.418,.406,.378)*(1.+.36*wear-.14*root+.13*ash)+.25*residual,bedding*.86);
      }
      // The same contact profile follows each physical course at all six
      // eaves. Retain a cooler, rain-washed apron on the lower roofs.
      float rimClay,trough,frost,pocks,lapRise;
      float deposits=0.;
      float pointing=0.;
      // On a cheek only a few millimetres separate the upright
      // haunch from the body in plan. Measure the worn face along
      // its arc. Keep the same filtered sample and the same run ID.
      bool rollBed=storey==0 && cover;
      vec2 developed=vec2(toLip+.042*vRoll.x,.084*vRoll.x+.083*sign(vRoll.x)*steep);
      vec2 firing=developed*vec2(19.57,105.)+kilnKey+vec2(.53*chips,.77*mineral);
      float grit=stain(rollBed?firing:(q+p.y*vec2(-.43,.56))*380.);
      float haunch=0.,limeSpot;
      // Fade the bevel when the lap occupies fewer than 4–8 pixels.
      float lipResolve=1.-smoothstep(.086,.178,aa);
      {
        float warm=vRoll.w;
        float chip=chips;
        float pore=pores;
        limeSpot=stain(rollBed?developed*vec2(8.36,46.9)+kilnKey.yx:q*6.5);
        float phase=fract(row+.5+mix(.38,1.,float(cover))*(.028*chip+.013*pore+.048*limeSpot))-.5;
        float toBed=step(45.,p.y)*(1.-smoothstep(.44,1.29,run+.12*patina+.14*ash));
        float resolve=focused*(1.-.85*toBed)*(1.-farView)*(cover?1.:1.-edgeBlend)*(1.-.52*toHip);
        float scatter=.58*chip+.33*pore+.50*limeSpot+.36*rain+.44*ash;
        // A blunt upper surface, thin exposed edge and deeper recess
        // on the downhill side. The courses arc across the pan.
        // Keep the edge shape continuous over a physical lap. Its
        // driver is the piece ending here, on both sides of the joint.
        float wearEdge=smoothstep(-.31,.34,.64*chips+.53*mineral+.45*spacing+.28*ash);
        // A wash follows the valley. On the convex cover it runs down
        // either shoulder and leaves irregular patches on the crown.
        float trail=smoothstep(-.16,.32,runoff+.50*ash+.31*chips);
        float pocket=cover?shoulder:1.-smoothstep(.04,.24,abs(acrossLane+.018*rain));
        float water=cut.z*pocket*resolve*(.29+.71*trail)*(.48+.52*apron);
        float flake=cut.w*smoothstep(.10,.46,scatter+.62*trail-.35*iron-.26)
                    *resolve*(cover?crown:.48*shoulder);
        // The clay edge measures a small fraction of the lap on the
        // convex roll. The recessed pan has a deeper reveal. Let the
        // seam peter out into the bedding instead of painting a wide
        // stripe at every change of kiln colour.
        // Near the ridge, mortar shelters several steps. More open
        // seams survive below the change of pitch towards the drip.
        float drainage=smoothstep(3.8,6.28,run+.33*rain);
        float rimWidth=(cover?.039:(southPan?.076:storey==5?.114+.033*drainage:.087))+.010*chip+.018*wearEdge;
        if(storey==0)rimWidth*=cover?1.38+.40*wearEdge:1.21+.29*wearEdge;
        float lipOffset=cover?.027:.051;
        if(storey==0)lipOffset+=cover?.007:.010;
        float blendWidth=max(rimWidth,.95*aa);
        float seamArea=min(1.,rimWidth/blendWidth);
        trough=(1.-smoothstep(.006,blendWidth,abs(phase-lipOffset)))*resolve*seamArea;
        rimClay=(1.-smoothstep(.004,blendWidth,abs(phase+lipOffset)))*resolve*seamArea;
        float eroded=smoothstep(-.39,.24,scatter-.35*iron);
        float frostLine=smoothstep(-.12,.36,scatter+.36*rimClay+.27*shoulder);
        frost=frostLine*(.19+.46*rimClay+.28*eroded)*resolve*(.70+.30*warm-.72*damp);
        pocks=smoothstep(.222,.50,pore+.51*chip+.56*grit)*resolve;
        float dusty=smoothstep(-.29,.48,.62*limeSpot+.57*patina-.37*iron+.25*rain);
        vec3 sandy=mix(vec3(.397,.389,.357),vec3(.564,.487,.388),dusty);
        vec3 grey=mix(vec3(.264,.281,.287),vec3(.45,.445,.422),dusty);
        sandy=mix(grey,sandy,warm);
        float chalk=(cover?.42:.39)*(.48+.72*eroded)*(1.-.56*toBed);
        chalk*=mix(.56,1.,warm)*(1.-damp);
        clay=mix(clay,sandy+.35*residual,clamp(chalk+.075,0.,.84));
        // Smoke-grey replacement tiles and iron-rich older clay. Most of
        // the difference is chromatic. Keep lighting out of the albedo.
        vec3 tint=vec3(.183,.023,-.176)*iron*(.82+.27*warm);
        // The long runs in the aerial (17 s and 34 s) read continuously,
        // even where a darker firing survives. Group the cool pieces by
        // lane and favour the sheltered end of the short roofs.
        float kilnRun=.22*laneDrift+.16*spacing;
        float charcoal=smoothstep(.33,.54,-fire-.19*iron+kilnRun+.07*root);
        // At 16–18 s individual blue-black firings interrupt the warm
        // rolls, even on the side where the sun cannot reach the pans.
        float kilnSkin=.307*fire-.224*charcoal;
        tint+=vec3(-.062,-.02,.024)*charcoal;
        clay*=1.+lapMask*(tint+kilnSkin)-.24*resolve*kilnRun;
        float spall=smoothstep(.19,.53,grit-.48*pore+.48*chip)*resolve;
        clay*=1.+.166*chip+.157*pore-.36*pocks+.143*limeSpot
                  +resolve*(.19*grit+.22*spall);
        // Water streaks collect in groups of neighbouring channels, then
        // dry in broken patches where the lime meets the exposed run.
        float lee=(1.-smoothstep(.35,1.55,run+.31*porchRun+.18*chips))*step(13.,p.y);
        float drain=(.10+.27*apron)*stainEdge+.22*lee;
        clay*=1.-vec3(.58,.48,.38)*drain*(.58+.63*channel);
        // The pale, repaired saddle above the first rolls is built up
        // with small, roughly horizontal beds of mortar and brick slips.
        if(toBed>0.){
          float apronY=run*4.9+.07*chip+.054*patina;
          vec2 bed=vec2(p.x*2.8+.50*mod(floor(apronY),2.)+.028*chip,apronY);
          vec2 dist=abs(fract(bed+.5)-.5);
          float line=1.-smoothstep(.018,.113,min(dist.x*1.66,dist.y));
          float rubble=textureLod(firingField,(floor(bed)+slopeSeed)/256.,0.).r-.5;
          vec3 slips=mix(vec3(.486,.398,.277),vec3(.63,.601,.533),line);
          clay=mix(clay,slips*(1.+.51*rubble+.16*chip+.21*limeSpot),
            toBed*(1.-smoothstep(.02,.067,footprint))*.84);
        }
        clay=mix(clay,mix(vec3(.54,.55,.54),vec3(.684,.644,.553),warm),.56*frost);
        // Break the vertical reflection into individual duller segments.
        float breakage=smoothstep(-.33,.32,scatter-.38*fire);
        // The crown is rubbed nearly flush on some covers. Carry the
        // softer shoulder across the colour, slope and roughness cut.
        // The trough still shows the full thickness of the pan.
        float rubbed=cover?crown*(.53+.42*eroded)*(storey==0?.82:1.):0.;
        rimClay*=1.-.66*rubbed;
        trough*=1.-.53*rubbed;
        // A rubbed, chalky crest exposes the darker interior of
        // the terracotta just under its edge. Projected occlusion
        // belongs to the lighting pass, not the firing colour.
        float recess=trough*(.52+.41*breakage+.25*wearEdge);
        clay*=1.+rimClay*(.033+.105*eroded+.071*wearEdge)-recess*(cover?.082:.28);
        lapRise=(rimClay*(.18+.19*eroded)-.12*trough)*(cover?.72:1.16)*(.66+.46*wearEdge);
        if(storey==0&&cover){
          float broken=smoothstep(-.41,.42,.51*mineral+.62*chip+.54*scatter);
          clay*=1.+(.28+.31*broken)*rimClay-(.13+.17*broken)*trough;
          lapRise*=1.16+.45*broken;
        }
        float reveal=lipWall*(cover?.48:1.)*(1.-.45*rubbed);
        float overlap=cover?.177:(southPan?.71:.42);
        lapShelter=recess*overlap+reveal*(.11+.23*lipFoot+.04*wearEdge);
        if(southPan)lapShelter+=.275*lipWall*(1.-.5*wearEdge);
        // Keep the rolled edge and broken scale out of the protected seam.
        clay=mix(clay,vec3(.228,.242,.248)*(1.+.26*pores+.44*chips),
                 flake*(1.-trough)*(.36+.30*apron));
        clay*=1.-vec3(.52,.43,.32)*water;
        lapRise=lapRise*(1.-.34*flake)+reveal*(cover?.80:1.46);
        float crust=salt*(.12+.16*shoulder+.35*toHip+.18*lee)*(1.-.60*damp);
        clay=mix(clay,vec3(.529,.481,.381)*(1.+.29*chips+.24*pores),crust);
        clay*=1.-.26*wetJoint;
        // Roofseat, north and the high oblique views in the film show
        // runs of filled laps alternating with exposed grey clay. The
        // broad patch crosses several courses. Individual open joints
        // retain a recessed edge. All drivers follow the existing tiles.
        float upper=step(45.,p.y);
        float group=smoothstep(-.106,.36,.82*porchRun+.55*patina+.39*rain+.23*ash);
        float mortar=group*smoothstep(-.25,.28,.40*spacing+.58*mineral+.19*chip+.21*rain);
        pointing=(.49+.49*upper)*mortar*max(shoulder,trough+.27*rimClay)*
                 (1.-farView)*(1.-.85*toBed)*(1.-.69*damp);
        lapRise*=1.-.72*pointing;
        clay=mix(clay,vec3(.534,.487,.402)*(1.+.42*chips+.22*pores),.78*pointing);
        // In roofseat the open pans alternate between filled courses
        // and short groups of exposed dark lips. A thin deposit can
        // also cross several consecutive covers. Keep the slope normal.
        float repaired=smoothstep(-.078,.41,.63*limeSpot+.55*rain+.77*patina+.28*ash+.196*mineral);
        float cluster=resolve*(.44+.56*upper)*repaired*(1.-.74*toBed);
        // On the south slope some laps are packed flush, including
        // the bottom of the pan. Others remain open below the same
        // cap. Let the deposit interrupt the trough and its normal
        // together before the last fine crevice is applied.
        // The two sides of a joint belong to different tiles. Use a
        // common field along the bedding instead of either firing.
        float fill=smoothstep(-.10,.19,.54*patina+.56*porchRun+.70*spacing+.28*rain+.24*chips);
        float lipFill=(1.-farView)*(.45+.55*upper)*(1.-toBed)*fill*
          (cover?.61:1.)*min(1.,max(lipWall,trough)+.69*rimClay);
        float loess=cluster*(cover?(.33+.42*shoulder):.98)*(1.-.15*trough);
        clay=mix(clay,vec3(.608,.536,.422)*(1.+.43*chips+.24*grit),loess);
        // A washed section can cross several laps, but exposed clay
        // retains the colour of its own firing from shoulder to rim.
        float lot=lapMask*(.44+.56*upper)*(1.-farView);
        // The exposed upper courses already carry the firing in
        // kilnSkin. Applying the same furnace value again after
        // weathering turns successive laps into a checkerboard.
        // Keep the porch correction under its separate dust layer.
        float openClay=storey==0?lot*(1.-.72*loess):0.;
        clay*=1.+openClay*((cover?.26:.37)*fire-.25*charcoal)+cluster*(.16*ash+.36*chips);
        clay*=1.+.19*loess-.09*lot*trough;
        clay=mix(clay,vec3(.588,.531,.428)*(1.+.42*chips+.41*grit+.23*mineral),lipFill);
        lapRise*=1.-max(.78*cluster,.97*lipFill);
        pointing=max(pointing,max(loess,lipFill));
        float rubbedClay=upper*resolve*(.33+.67*group)*(1.-.84*charcoal);
        if(storey==5){
          // Porous pale pointing survives in clusters over the crown.
          // Part of the lip is exposed beneath the soft feathered edge.
          float saltRim=resolve*(cover?1.:.61)*(1.-.86*toBed)*(.5+.5*wearEdge);
          float limeBand=smoothstep(-.02,.28,limeSpot+.36*ash+.35*mineral+.24*patina);
          float chalk=saltRim*limeBand*max(rimClay,cover?.40:.16);
          vec3 powder=vec3(.666,.642,.573)*(1.+.46*chip+.29*pores+.19*mineral);
          clay=mix(clay,powder,clamp(chalk+0.41*saltRim*limeBand,0.,.96));
          lapRise*=1.-0.19*chalk;
          rubbedClay*=.67;
        }
        clay*=1.+rubbedClay*vec3(.29,.099,-.156);
        clay*=1.-(cover?.061:.214)*trough*(1.-pointing)*(1.-.59*group);
        // The pale flecks cluster around the hip. Reuse
        // the filtered mineral field so they disappear before aliasing.
        float scale=chip+.48*pore+.29*mineral;
        float dusting=resolve*(.52+.42*lee+.34*toHip);
        deposits=smoothstep(.409,.604,scale)*dusting;
        clay=mix(clay,vec3(.74,.721,.666),deposits);
        clay*=1.-.51*smoothstep(.448,.654,-scale+.12*grit)*dusting;
        // On the pan, fine material settles at the ends of the exposed
        // steps. Keep the centre of the channel open. A narrow dark
        // crevice follows each barrel even where the step is worn away.
        if(!cover){
          float toe=smoothstep(.083,.225,abs(acrossLane+.023*chip));
          float catchment=toe*rimClay*(.27+.73*trail)*(.5+.5*cut.z);
          float tucked=resolve*smoothstep(.148,.26,abs(acrossLane)+.018*chip);
          clay=mix(clay,vec3(.419,.372,.286)*(1.+.51*pore),.48*catchment);
          clay*=1.-tucked*(.17+.25*trail)-toe*trough*.17;
          // The convex covers drain to this channel. Open pan joints
          // retain a thin dark lip even in full light. Fade the notch
          // beneath the adjacent mortar and before it goes subpixel.
          float plugged=fill*resolve*(.45+.55*upper)*(1.-upper*(.36+.47*drainage));
          pointing=max(pointing,plugged);
          // Coarse deposit bridges the tucked edge. The residual exposed
          // lips remain dark and carry the full grazing reflection.
          clay=mix(clay,vec3(.54,.483,.404)*(1.+.52*chips+.39*pore+.27*ash),.78*plugged);
          lapRise*=1.-.85*plugged;
          float wornJoint=focused*(1.-.94*pointing)*(1.-toBed);
          float channelFoot=trough*(.51+.48*breakage);
          float lipHead=(.51+.49*eroded)*rimClay;
          clay*=1.+wornJoint*(.22*lipHead-.25*channelFoot);
          // On the top slope, mortar also lies on top of individual pans.
          // Broad pale patches need not close the slot under the next
          // tile. Separate a flush pointing repair from surface dust.
          if(storey==5){
            float openLip=(1.-toBed)*(1.-.87*plugged)*(1.-.87*toHip);
            float underStep=max(trough*1.04,lipWall*(.84+.15*lipFoot)*resolve);
            float hollow=openLip*(0.77-0.166*drainage+.11*wearEdge)*underStep;
            lapShelter=hollow+.43*max(0.,lapShelter-hollow);
            lapShelter*=1.-0.41*cluster*drainage;
            clay*=1.+0.32*openLip*resolve*(1.-underStep);
            pointing*=1.-.81*openLip*underStep;
            lapRise+=(.37+.24*drainage)*openLip*lipWall*resolve;
            lapRise*=0.478+.25*drainage;
            // Measure the pointing from the edge of the 172 mm cover.
            // Thin at the drip. Its width changes with the mineral field,
            // unlike a line drawn across every channel in the atlas.
            float bead=(.5-abs(acrossLane))*vRoll.z-${eaves[5].radius}-.021*scatter-.015*ash;
            haunch=resolve*smoothstep(.06,.41,toLip)*(1.-smoothstep(0.010,0.028,bead));
            vec3 paste=vec3(.532,.534,.537)*(1.+.45*chip+.43*pore-.17*stainEdge+.28*grit+.17*mineral);
            clay=mix(clay,paste,.91*haunch);
            // Resolve the face normal once. The recess already integrates
            // over the pixel footprint through trough and lipWall.
            lapRise*=(1.-haunch)*lipResolve;
            lapShelter*=1.-.9*haunch;
            pointing=max(pointing,haunch);
            deposits+=haunch;
          }
          deposits+=catchment;
        }
        // The lower return is rough pointing against a half-round
        // barrel, visible behind the end cap. Break up the transition
        // in metres on the roof, without pulling the joint to the foot.
        if(cover){
          float set=sideAngle+.114*chip+.068*pore+.075*mineral+.063*rain;
          haunch=smoothstep(1.15-.105*toeSet,1.37-.095*toeSet,set)*
                 smoothstep(.022,.139,toLip)*focused;
          vec3 grout=vec3(.309,.316,.320)*(1.+.49*chip+.51*pore-.23*stainEdge+.28*grit+.19*mineral);
          clay=mix(clay,grout,.85*haunch);
          lapRise*=1.-.9*haunch;
          lapShelter*=1.-.75*haunch;
          deposits+=haunch;
        }
        // First course. Short dark traces in the film at 16.72–17.68 s
        // include oblong heads. At this angle a dark dot alone does
        // not establish an empty bore or a circular bevel in the tile.
        if(cover){
          vec2 mark=vec2(.082*vRoll.x-.008*laneDrift,.212-toLip+.036*spacing);
          mark.y*=.79+.46*spacing;
          float radius=length(mark);
          float aaMark=clamp(.54*fwidth(radius),.001,.010);
          float visible=(1.-smoothstep(.008,.024,footprint))*(1.-toHip)*vRoll.z;
          float rim=radius-.007-.003*laneDrift+.0014*pore;
          float trace=(1.-smoothstep(-aaMark,aaMark,rim))*visible;
          float halo=visible*(1.-smoothstep(.0,.024,rim))*(1.-trace);
          float wornRim=smoothstep(-.26,.27,scatter-.32*laneDrift);
          clay*=1.-trace*(.75+.26*laneDrift)+halo*(.19*wornRim-.12);
          deposits+=trace;
        }
      }
      // Sheltered dust softens the crest/valley contrast. It only changes
      // the finish, never the amount of light available at the surface.
      if(p.y<13.){
        vec3 loess=vec3(.440,.424,.396)*(1.+.24*chips+.20*pores+.07*mineral);
        // Wind-blown fines collect in the protected area. Leave the
        // undercut on the preceding lap, and the clay beneath it, exposed.
        float dust=.54*sheltered*(.70+.30*laneBlend);
        clay=mix(clay,loess,dust*(1.-.78*trough));
        if(!cover){
          // A direct view into the north channels resolves the end
          // faces even beneath the shade of the roof above. The upper
          // bevel catches a crust. Its undercut sees less sky.
          float edge=1.-.31*pointing;
          float underStep=clamp(max(trough,lipWall*(.60+.42*lipFoot))*edge,0.,1.);
          lapShelter=max(lapShelter,underStep*(.48+.16*stainEdge));
          clay*=1.+rimClay*(.66+.34*salt)-.39*trough;
          lapRise+=lipWall*focused*(.30+.27*runoff);
        }
        lapRise*=1.-.38*washed;
      }
      float dry=smoothstep(-.33,.30,.78*patina+.48*rain+.31*mineral+.23*ash);
      float wash=(.56+.44*dry)*(1.-.66*silt)*(1.-.82*trough)*(1.-.56*pocks);
      wash*=1.-.34*step(45.,p.y);
      clay+=wash*vec3(.044,.047,.049)*(cover?1.:.73);
      // The open part of the southwest apron has less pale
      // material in its channels. Keep the high, protected strip.
      bool southwest=abs(vFiredBay.y-7.)<.5;
      if(p.y<13.){
        // One fired body beneath all eight aspects. The camera and
        // sun never select its colour. Only the damp channels of the
        // north porch carry the local olive-grey stain seen from below.
        float dampSide=smoothstep(.66,.91,-normalize(q).y);
        float foot=cover?smoothstep(.56,1.41,sideAngle):1.;
        float fines=smoothstep(-.24,.35,.74*chips+.42*mineral+.34*porchRun);
        float mottled=smoothstep(.03,.33,.43*mineral+.74*runoff+.69*pores);
        float green=dampSide*foot*mottled*(.12+.48*washed);
        vec3 stone=vec3(.532,.526,.495)*(1.+.31*chips+.20*pores+.27*mineral);
        float flake=(cover?.19:.11)*(.3+.7*fines)*washed;
        float scale=(.19+.18*fines)*rimClay*(1.-.61*trough);
        float collar=foot*(.30+.32*fines)*smoothstep(.11,.37,vFiredBay.z)*
                       (1.-smoothstep(.72,2.26,vFiredBay.z));
        clay=mix(clay,stone,min(1.,flake+scale+collar)*(1.-.78*pointing));
        clay*=mix(vec3(1.),vec3(.64,.73,.58),green);
        clay*=1.-washed*foot*(.08+.10*stainEdge);
        if(!cover){
          if(southwest)pocketLight*=1.-(.07+.18*washed)*(1.-.78*pointing);
          else pocketLight=mix(pocketLight,1.,washed*(.27+.34*dampSide));
        }
        // Windblown fines lie thickest on the dry crowns. The sides
        // of a cover drain onto the bed below it. Use the roll section
        // to vary the extent of the light deposit, not a change of
        // firing where a slope turns away from the sun.
        float amount=smoothstep(.115,.44,toLip)*(1.-.24*pointing);
        // The south-facing slope in the southwest flight has a
        // much smaller change at the drip than its neighbour. Use
        // the aspect of the actual slope instead of the polar angle
        // of a point: the latter splits a single roof diagonally.
        float southDry=smoothstep(.74,1.,bay.x);
        // Pale material visible on both east views crosses the lower
        // edge of several rolls. The southwest flight shows a darker
        // line at these same contacts on the other slope.
        float eastSeat=smoothstep(.54,1.,bay.y);
        float bedTint=.16+.074*fines+.044*porchRun+.243*southDry+.138*eastSeat;
        float track=.18*porchRun+.127*rain+.098*mineral+.046*chips;
        float sediment=mix(.551,.704,fines);
        float film=bedTint;
        if(cover){
          // On the north apron a broader cap survives over the
          // stained shoulder. Keep the transition broken across laps.
          float strip=smoothstep(.122+.109*dampSide,.824+.367*dampSide,sideAngle+track);
          sediment=1.396+.080*fines-.102*smoothstep(.49,1.26,sideAngle);
          film=mix(1.229,.243+.036*dampSide+.34*southDry,strip)+.097*(fines-.5);
        }
        if(southwest)film*=cover?1.-.62*foot-.22:.32;
        clay*=mix(1.,mix(sediment,film,washed),amount);
        // A light patch on the first few laps persists on W19–21 in
        // three photos. It crosses joints. Its composition is unknown.
        if(cover&&abs(vFiredBay.y-6.)<.5){
          float reach=1.-smoothstep(.62,1.22,toLip+.82*track);
          float west=1.-smoothstep(1.29,1.88,abs(vFiredBay.x+4.));
          clay=mix(clay,stone,west*reach*(.41+.27*fines));
        }
        // The pale arris curls around the barrel. A lip in an
        // oblique view spans parts of both adjoining atlas cells.
        // Follow its projected face continuously through that wrap.
        float closeLap=(1.-smoothstep(.011,.042,max(footprint,alongPixel*.68)))*focused*(1.-toHip);
        float buried=smoothstep(-.16,.38,.54*patina+.78*ash+.94*spacing+.38*chips);
        float showed=closeLap*(1.-.86*buried);
        float scaly=smoothstep(-.32,.44,.65*chips+.43*mineral+.51*rain+.31*pores);
        float crotch=cover?smoothstep(.21,1.03,sideAngle):1.;
        float bevel=lapFront+.024*chips+.028*mineral;
        float ledge=1.-smoothstep(.023,.130+aa,abs(bevel+.062));
        float underset=1.-smoothstep(.004,.068+aa,abs(bevel-.068));
        float chalkRim=showed*ledge*(.38+.59*scaly);
        float sideDeposit=smoothstep(-.12,.36,track+.48*chips+.32*porchRun+.20*patina);
        float join=closeLap*crotch*(.33+.59*buried)*sideDeposit;
        float tongue=closeLap*(.24+.45*crotch)*smoothstep(.45,.78,scaly-.3*ash);
        join=max(join,tongue);
        // Mortar rises over the tile edges at the bed. On a damp
        // shoulder the abrupt ring gives way to a continuous fillet.
        float fillet=cover?smoothstep(.62,1.34,sideAngle+.16*chips+.09*rain):0.;
        float visibleRim=1.-.85*fillet;
        float ridge=max(chalkRim*visibleRim,join*(1.-underset));
        clay=mix(clay,stone*(.82+.41*scaly),ridge);
        clay*=1.-.21*showed*underset;
        clay*=1.+closeLap*(.40*mineral+.33*pores+.50*chips-.13*stainEdge);
        lapShelter=max(lapShelter,showed*underset*.31);
        lapRise+=showed*(.15*ledge-.093*underset);
        // Keep a run of grey pointing below the wet crowns, reaching
        // the second and third pieces in patches. Its upper edge
        // varies with the lime washed out of the nearest contacts.
        float skirt=1.-smoothstep(1.29,2.61,toLip+.92*track+.74*ash);
        float cheek=cover?smoothstep(.18,.85,sideAngle+.14*rain+.36*track):0.;
        float present=smoothstep(-.32,.23,.11*porchRun+.20*mineral+.09*track+rain*.13+.63*grit+.14*chips+.97*limeSpot);
        float heel=washed*max(fillet*.61,cheek*skirt)*smoothstep(.003,.099,toLip);
        float capLip=mix(.5,1.,smoothstep(.13,.61,sideAngle));
        float body=heel*(.66+.29*present)*(.11+.89*eastSeat+.09*southDry);
        body=max(body,fillet*(.07+.84*eastSeat)*(.88+.10*present));
        vec3 backing=vec3(.51,.505,.494)*max(.145,.672+.725*present+.912*grit+.20*track-.18*stainEdge-.22*dampSide);
        float collarSkin=cover?(1.-smoothstep(.40,.83,sideAngle))*(.41+.37*present):0.;
        clay=mix(clay,stone,collarSkin*eastSeat*washed);
        clay=mix(clay,backing,body);
        float rimJoint=(.19*trough+.12*lipWall-.19*rimClay)*(1.-.67*fillet);
        clay*=1.+eastSeat*capLip*(.217-rimJoint)*washed*skirt;
        if(!cover){
          float washedPan=southwest?0.:washed*(.86+.14*skirt);
          // Runoff darkens the flats. Mineral residue catches on the
          // exposed arris. Preserve the small sheltered part below it.
          float exposed=washedPan*smoothstep(-.47,.41,bay.y-bay.x);
          float collarBand=max(ledge*.87,rimClay);
          float below=max(underset,trough);
          float chalk=mix(.16*washedPan+.70*exposed,1.,eastSeat)*(.84+.16*fines);
          float seam=clamp(trough*.55+lipWall*.42,0.,1.);
          float rim=exposed*focused*(.75+.45*scaly)*(.75*collarBand-.64*below);
          clay=mix(clay,stone*(1.+rim),chalk*(1.-.57*seam));
          float room=dampSide*focused*washedPan;
          float hollow=smoothstep(.082,.178,abs(lapFront+.015));
          clay*=1.+room*(.32+.64*ledge-.67*below+.24*hollow);
          lapShelter*=1.-.28*exposed;
        }
        float chalkEdge=lipWall*(1.-.55*lipFoot)*(.41+.39*scaly);
        clay=mix(clay,stone*(1.+.12*grit),chalkEdge*eastSeat);
        lapRise*=1.-body;
        lapShelter*=1.-.67*body;
        // Keep the colour of overlapping mineral deposits finite.
        clay-=.84*max(clay-vec3(.666),vec3(0.));
      }
      pocketLight*=1.-min(storey==5?.939:.75,lapShelter)*(1.-.86*pointing);
      // The shaded east and southeast banks read as weathered grey.
      // Keep individual ochre firings but avoid a yellow cast across
      // the whole pitch. Preserve the hand-finished mortar at the top.
      clay*=mix(vec3(1.045,1.092,1.161),vec3(1.),pointing);
      diffuseColor.rgb=diffuse*max(vec3(.025),clay);
    `).replace('#include <color_fragment>',`
      // The baked occlusion on some broad pans varies from 112 to 255
      // between neighbouring stations. Recover the contact envelope per
      // fragment so it no longer follows the diagonals of those triangles.
      vec3 ceramicBody=diffuseColor.rgb;
      diffuseColor.rgb=vec3(1.);
      #include <color_fragment>
      vec3 bakedContact=diffuseColor.rgb;
      diffuseColor.rgb=ceramicBody;
      float hipShade=toHip*(.59+.37*stainEdge);
      float atRoot=1.-smoothstep(.0,.58,run+.044*rain);
      float rollBase=smoothstep(.76,.998,abs(rollX));
      float contact=cover ? 1.005-.21*rollBase : .87-.24*shoulder;
      contact=mix(contact,.94,.68*laneBlend);
      contact=mix(contact,.964,pointing);
      if(!cover)contact*=1.-.11*channel*(1.-smoothstep(.02,.19,abs(acrossLane)));
      contact*=(1.-.28*hipShade)*(1.-.236*atRoot);
      // Along the lifted tips, baked corner values alternate between
      // dark and light on opposite vertices of a single long roll.
      float wing=smoothstep(.62,.96,abs(p.x)/(.41421356*p.z));
      float replaceAO=cover?.61+.23*wing:.68+.15*wing;
      vec3 tileContact=mix(bakedContact,vec3(contact),
                           replaceAO*(1.-.48*farView));
      // Three exposed chords on the neighbouring cover, measured
      // from the bottom of this pan. The feet are tucked under it.
      // Use the same 30 degree stations and taper as fitRoof().
      const vec2 barrelSection[6]=vec2[6](${eaves.map((e,i)=>'vec2('+e.radius+','+coverRise[i].toFixed(3)+')').join(',')});
      vec2 size=barrelSection[storey];
      float lift=size.y*(1.-smoothstep(.34,2.30,vFiredBay.z));
      float valley=channelDepth*max(0.,1.-vRoll.y*acrossLane*acrossLane);
      float beamFill=(1.-farView)*(1.-toHip);
      // All six roofs have a raised roll on either side of each pan.
      // Along the centre runs the first and top crests stand about 112 mm
      // above the pan in the slope normal. Use the existing crown taper,
      // valley and local pitch, fading into the lime at the hip and finial.
      float rake=storey==0?smoothstep(.15,.38,toLip)*beamFill:0.;
      float openRun=storey==0?0.:beamFill;
      if(storey==5)openRun*=smoothstep(2.61,3.53,p.z);
      float sight=mix(1.,.82-.40*steep,openRun*shoulder);
      sight*=1.-.149*rake*smoothstep(.64,1.39,sideAngle);
      if(!cover&&storey==0){
        float barrier=.110*rake;
        vec2 edges=max((.5+vec2(-1.,1.)*acrossLane)*vRoll.z-.034,vec2(.022));
        vec2 rays=edges*inversesqrt(edges*edges+barrier*barrier);
        sight=.25+.375*(rays.x+rays.y);
        if(!southwest)sight+=.49*(1.-sight)*washed;
      }
      skyCut*=sight;
      float shoulderCut=beamFill*(.43+.405*(rake+openRun));
      if(storey==5){
        if(cover)skyCut*=1.-0.091*openRun;
        else shoulderCut*=1.-0.62*haunch;
      }
      float lapDistance=fract(row);
      float openEdge=.82*focused*beamFill*(1.-pointing)*(1.-lipWall);
      float penumbra=clamp(.37*fwidth(vFiredBay.x)*vRoll.z,.0016,.009);
      float collarMask=cover?0.:.89*(1.-smoothstep(.165,.26,toLip));
      if(collarMask>0.){
        ${panCollar}
        tileContact=mix(tileContact,vec3(1.),collarMask);
      }
    `).replace('#include <roughnessmap_fragment>',`
      #include <roughnessmap_fragment>
      // Unglazed grey tile. Rain washes fine material off a crown
      // without polishing it. Retain the individual firing, grain,
      // embedded grit and pooled moisture on the porous body.
      float porous=cover?.021*crown*(.25+.75*washed):0.;
      float poreBed=.064*pocks+.039*silt+.046*salt+.047*deposits;
      float dried=mix(.859,roughnessFactor,.69)+.065*patina+.072*fire*lapMask
                 +.032*farView-.022*waterline-.029*wetJoint-.018*washed*crown;
      roughnessFactor=clamp(dried+.054*bloom+.066*frost+.053*trough+.042*toHip
                        +.055*lipWall+.049*wash+.061*pointing+poreBed+porous,.761,.975);
    `).replace('#include <normal_fragment_maps>',`
      vec3 meshN=normal;
      #include <normal_fragment_maps>
      vec3 slopeN=normalize(meshN-dot(meshN,vAcross)*vAcross);
      vec3 roundN=cover ? slopeN*cos(shoulderArc)+vAcross*(rollX*faceDirection)
                        : normalize(meshN+vAcross*channelSlope*faceDirection);
      // Project the local sky aperture to the normal of the pan.
      // Each side sees the nearer horizon of the 30 and 60 degree
      // chords. Leave a quarter for diffuse return from the clay.
      if(!cover&&storey>0){
        vec2 axes=(.5+vec2(-1.,1.)*acrossLane)*vRoll.z;
        vec2 d30=max(axes-.5*size.x,vec2(.001));
        vec2 d60=max(axes-.8660254*size.x,vec2(.001));
        float upSlope=max(0.,dot(slopeN,mat3(viewMatrix)[1]));
        float h30=upSlope*(.8660254*size.x+.8675*lift+.008+valley);
        float h60=upSlope*(.5*size.x+.6025*lift+.008+valley);
        vec2 rays=min(d30*inversesqrt(d30*d30+h30*h30),
                      d60*inversesqrt(d60*d60+h60*h60));
        skyCut*=mix(1.,.25+.375*(rays.x+rays.y),openRun);
      }
      // Keep the fine clay detail. Damp its crosswise component where
      // the derivatives turn nearly edge-on to the camera.
      float grazing=1.-smoothstep(.04,.31,abs(dot(meshN,eye)));
      vec3 reliefN=normal-meshN;
      normal=normalize(roundN+reliefN*(1.-.45*grazing)*(1.-.65*pointing));
      // Roll the normal across each lap without adding geometric rings.
      vec3 downRoof=normalize(cross(vAcross,slopeN))*faceDirection;
      // Work in the tangent plane of this roll. Perturbing all
      // octants along a single world diagonal turns the same clay
      // into ribs on one pitch and a polished face on another.
      vec3 alongRim=cross(roundN,downRoof);
      vec3 tooth=alongRim*(pores+.32*chips)+downRoof*(grit-.29*chips);
      float micro=focused*(1.-.78*grazing)*(1.-.52*pointing);
      normal=normalize(normal+downRoof*lapRise+.220*tooth*micro);
      // A geometric collar presents its cut face to a grazing view.
      // Take derivatives before branching so the whole quad participates.
      vec3 faceSlope=cross(dFdx(vViewPosition),dFdy(vViewPosition));
      if(rolledLip&&lipWall>0.)normal=normalize(mix(normal,normalize(faceSlope),.58*lipWall));
      if(highPan){
        float lip=lipWall*(1.-0.720*pointing)*lipResolve;
        vec3 bevel=downRoof+.086*slopeN;
        vec3 cove=slopeN-.3*sign(acrossLane)*vAcross+.156*tooth;
        normal=normalize(mix(mix(normal,bevel,0.126*lip),cove,haunch));
      }else normal=normalize(mix(normal,roundN+.138*tooth,.86*haunch));
      float across=dot(normal,vAcross);
      normal=normalize(normal-vAcross*(across*.80*farView));
      if(collarMask>0.){
        vec3 collarAxis=cross(vAcross,mat3(viewMatrix)*vec3(0.,1.,0.));
        ${collarNormal}
      }
    `).replace('#include <lights_physical_fragment>',`
      #include <lights_physical_fragment>
      // The shadow map and the directional lip test already decide
      // whether sunlight reaches the channel. The contact field describes
      // the occluded sky, not the reflectance of the fired body.
      vec3 ambientContact=tileContact*pocketLight;
      float sunAcross=0.;
      vec2 skyWindow=vec2(0.);
    `).replace('#include <lights_fragment_begin>',channelLight)
      .replace('#include <lights_fragment_end>',`
      #include <lights_fragment_end>
      // A hemisphere light alone cannot distinguish east from west.
      // Retain a directional part of the diffuse sky on the flanks.
      // The opposite sides sum to the original hemispheric irradiance.
      float sunSide=clamp(sunAcross,-1.,1.)*dot(normal,vAcross);
      // A tall shoulder subtends more of the opposite clay. Keep a
      // larger diffuse return near a lifted apron, tapering continuously
      // with the crown profile used for the neighbouring horizon.
      float opening=size.x/(size.x+lift);
      float skySide=storey==0?.32+.172*(1.-smoothstep(.63,1.,skyCut)):.68*opening;
      ambientContact*=1.+sunSide*skySide*(1.-farView);
      // Move part of the sky into its bright patch. An open sunward
      // pan gains the same fraction the shaded shoulder loses.
      skyCut+=.59*opening*openRun*(1.-collarMask)*(skyWindow.x-skyWindow.y*skyCut);
      if(highPan)skyCut=mix(skyCut,1.,0.62*haunch*openRun);
      reflectedLight.indirectDiffuse*=skyCut*ambientContact;
      reflectedLight.indirectSpecular*=skyCut;
    `)
  }
}
function lime(m){
  m.customProgramCacheKey=()=> 'roof-mortar'
  m.onBeforeCompile=shader=>{
    weatherField(shader)
    const collar='varying vec3 vApron;\nvarying vec3 vArris;\n'
    shader.fragmentShader=collar+shader.fragmentShader
    shader.vertexShader=collar+shader.vertexShader.replace('#include <uv_vertex>',`
      vApron=vec3(0.);
      vec3 arrisAxis=vec3(1.,0.,0.);
      #ifdef USE_INSTANCING
        arrisAxis=mat3(instanceMatrix)*arrisAxis;
      #endif
      vArris=normalize(normalMatrix*arrisAxis);
      #include <uv_vertex>
      // Select just the octagonal flashing, excluding the diagonal bed.
      // Model ordinates in metres. Groove densities are photo estimates.
      // A few vertices on the diagonal bed have axis-aligned normals,
      // too. A stray apron vertex spreads horizontal courses across a
      // whole triangle. Only the five short roofs have a vertical band.
      vec3 p=position;
      ${slope}
      // Horizontal coping and upright face have separate UV axes.
      if(p.y<45. && run<.56 && normal.y>.999 && abs(normal.z)<.001){
        vApron=vec3(.29,1.,-1.);
        vMapUv=vec2(position.x/1.56,position.z/1.17);
        vNormalMapUv=vMapUv;
        vRoughnessMapUv=vMapUv;
        vMetalnessMapUv=vMapUv;
      }else if(p.y<45. && run<.56 && abs(normal.x)<.001 && normal.y>=-.001 && normal.z>.5){
        float y=position.y;
        // About twelve exposed beds above the rolls at 54–60 s. Allow
        // for the bottom of this band hidden behind the fourth roof.
        vec4 band=y<13.?vec4(11.941,12.482,11.,.328):
                  y<19.?vec4(15.720,16.430,12.,.280):
                  y<28.?vec4(24.392,25.220,16.,.292):
                  y<37.?vec4(32.950,33.910,17.,.324):
                        vec4(41.265,42.115,14.,.370);
        vApron=vec3(band.w,(y-band.x)/(band.y-band.x),band.z);
        vec2 face=vec2(position.x/1.56,(position.z-y)/1.17);
        vMapUv=face;
        vNormalMapUv=face;
        vRoughnessMapUv=face;
        vMetalnessMapUv=face;
      }
    `).replace('#include <beginnormal_vertex>',`
      #include <beginnormal_vertex>
      if(vApron.x>0.){
        // Round the cove without tilting its horizontal top.
        if(normal.z>.5){
          float fall=.14+.42*(1.-smoothstep(0.,.84,vApron.y));
          if(position.y<13.)fall*=1.5;
          objectNormal=normalize(vec3(0.,fall,1.));
        }
        #ifdef USE_TANGENT
          objectTangent=vec3(1.,0.,0.);
        #endif
      }
    `)
    shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
      #include <map_fragment>
      vec3 p=vLocalPoint;
      ${slope}
      vec2 q=vTowerPoint.xz+p.y*vec2(.63,-.77);
      float ash=mottling(q*1.9);
      float chalk,drip;
      // Salt and run-off on the backing break between beds. Cross
      // several joints, but never paint a strip from the cap to the toe.
      stains(q*16.7,vec2(p.x*10.3+.71*ash,p.y*3.7+dot(q,vec2(.26,.23))),chalk,drip);
      float wash=1.-smoothstep(.0,.52,run);
      diffuseColor.rgb*=vec3(1.04,1.05,1.06)*(1.+.21*ash+.14*chalk+.20*wash*drip);
    `).replace('#include <color_fragment>',`
      #include <color_fragment>
      float bedContact=1.;
      float h=vApron.y;
      float joint=abs(abs(p.x)-.41421356*p.z);
      // Reference every bed to its horizontal course, including at the
      // octagon's corners. Increase density slightly below the coping.
      float coursing=(h-.096*h*(1.-h))*vApron.z;
      float row=coursing+.095*ash+.073*chalk+.082*chips+.05*pores;
      float pixelRow=fwidth(coursing);
      float grooves=1.-smoothstep(.31,.93,pixelRow);
      float relief=0.,splitSlope=0.,powder=0.;
      if(vApron.z<0.){
        // Independent joints on the flat cap. Retain the same mineral
        // patches around both edges without folding the upright courses.
        float line=abs(fract(2.42*p.x+.018*chips+.5)-.5);
        float groove=(1.-smoothstep(.005,.027,line))*(1.-smoothstep(.015,.058,fwidth(p.x)));
        diffuseColor.rgb*=1.+.27*chips+.19*pores-.25*groove-.13*stainEdge;
      }else if(vApron.z>0.){
        // The vertex occlusion has a hard step partway up each band.
        // Keep fine colour variation and recreate contact at the edges.
        float heel=1.-smoothstep(.06,.36,joint);
        float toe=1.-smoothstep(-.03,.16,h+.04*chalk);
        float head=smoothstep(.79,1.,h);
        float shade=(1.-.18*toe-.19*head)*(1.-.24*heel);
        float phase=fract(row+.5)-.5;
        float aa=min(.15,.42*pixelRow);
        float cut=1.-smoothstep(.018,.112+aa,abs(phase));
        float lip=1.-smoothstep(.012,.139+aa,abs(phase-.136));
        // Stagger the short perpends; avoid a vertical line running from
        // the coping all the way to the toes of the rolls.
        float course=floor(row);
        float brick=p.x*3.16+.50*mod(course,2.)+.124*sin(2.36*course)+.033*chalk+.084*ash;
        float line=abs(fract(brick+.5)-.5);
        float seam=(1.-smoothstep(.004,.031,line))*(1.-smoothstep(.007,.042,fwidth(p.x)));
        seam*=smoothstep(.015,.15,abs(phase))*(.55+.38*drip);
        grooves*=smoothstep(-.15,.015,h)*(1.-smoothstep(.965,1.,h));
        relief=grooves*(.76*lip-cut)*.31;
        vec3 grain=sampledDiffuseColor.rgb-vec3(.52,.48,.41);
        // Residual salts vary across the pointing. Grey patches at the
        // toe follow the same narrow runs as the exposed flashing.
        float salts=smoothstep(.08,.44,.56*ash+.43*chalk+.37*drip);
        float leached=smoothstep(-.08,.36,-drip+.42*ash)*(1.-smoothstep(.04,.63,h));
        // Carry the material around the octagonal arris with the shared
        // tower-space mineral field, fading only the face-bound detail.
        float turn=1.-smoothstep(.012,.22,joint+.018*chalk);
        // The pointing at 00:54–01:00 reads as a continuous grey
        // field in shade. Keep the per-course relief and small voids.
        vec3 base=vApron.x*vec3(1.037,1.067,1.089)+(.19-.11*turn)*grain;
        drip=mix(drip,chalk,turn);
        relief*=1.-.65*turn;
        // Warm sand between cooler grey washes. Keep both on the
        // shaded faces as well, independent of the light direction.
        base*=vec3(1.027,.995,.934)*(1.+.18*ash+.14*chalk+.12*drip);
        base=mix(base,vec3(.504,.475,.424),.29*salts);
        base*=1.-vec3(.144,.120,.098)*leached;
        // Weather the end of a bed into the sloping ridge. The lower
        // repair follows the mineral marks on the first exposed tiles.
        float repairFoot=1.-smoothstep(.06,.52,h+.13*chips);
        float joinLime=max(toHip,.78*repairFoot);
        base=mix(base,vec3(.476,.423,.325)*(.94+.38*pores),salt*joinLime*.58);
        base*=1.-joinLime*(.21*stainEdge+.19*wetJoint);
        float intact=1.-.63*joinLime*salt;
        float slip=textureLod(firingField,(vec2(floor(brick),course+limits.x*31.)+.5)/256.,0.).r-.5;
        // Lime blankets some butt joints. Retain the ridged, broken
        // horizontal lip even where only a few courses resolve.
        float filled=smoothstep(-.18,.34,.72*ash+.59*chips+.52*mineral);
        float pointingPatch=smoothstep(.80,1.,h+.08*chalk+.12*chips+.16*ash);
        intact*=1.-.92*pointingPatch;
        relief*=intact*(1.-.46*filled);
        base*=1.+grooves*((.23*lip-.46*cut)*(1.-.52*filled)
                     -.29*seam*(1.-.96*filled)+.21*slip)*intact;
        base*=1.+.18*chips+.14*pores-.13*stainEdge;
        // Ragged repointing at the ledge, sparse white inclusions and
        // granular losses, most legible in the moving light at 60 s.
        // The slope projection goes almost tangent on the upright
        // return. Use the actual wall plane here so pits stay granular.
        float side=dot(vTowerPoint.xz,p.xz*2.+vec2(p.z,-p.x))/dot(p.xz,p.xz);
        float wallID=floor(side*63.+.5)+floor(limits.x*47.);
        float stipple=stain(p.xy*96.+wallID);
        float limeDust=smoothstep(.43,.635,stipple+.39*chalk+.23*drip);
        float voids=smoothstep(.38,.565,-stipple-.42*chalk+.25*mineral);
        // Below the gallery (60 s) the crown of the flashing sheds fine
        // lime in short vertical fans. Keep them on the upright courses.
        float fan=smoothstep(.175,.43,drip+.21*chalk+.09*stipple)*(1.-turn);
        float streak=fan*smoothstep(.34,.86,h+.29*ash+.19*mineral);
        powder=pointingPatch*(.44+.32*salt)+limeDust*(.36+.48*head)+.22*streak;
        // Beneath the first infill the broad upper pointing drains
        // onto several courses below. Reuse the projected mineral
        // field: coherent runoff, broken on the scale of a single bed.
        if(p.y<13.){
          float washed=smoothstep(.32,.83,h+.36*ash+.37*stipple+.17*mineral);
          float fleck=smoothstep(-.1,.34,stipple+.67*drip+.3*chips-.15*ash);
          powder+=washed*(.06+.95*fleck)+.31*lip*grooves;
          powder+=.29*fleck*max(seam,cut)*grooves;
          base*=1.-(.22*cut+.19*seam)*grooves+.26*chips+.13*drip;
          relief+=grooves*(.09*lip-.14*cut)*(1.-.63*washed);
        }
        base*=1.-.19*head*(1.-pointingPatch)-.13*fan*cut*grooves;
        base=mix(base,vec3(.587,.548,.457)*(1.+.42*chips+.31*pores),min(.91,powder));
        if(p.y<13.){
          // Recess just under the set-back at 12.157 m. The worn
          // lower beds stay legible even beside a sunlit hip.
          // The upright return underneath the overhang receives less
          // skylight than the sloped fields in front of its toe.
          float northBank=smoothstep(.30,.77,-normalize(vTowerPoint.xz).y);
          // The channel returns skylight to the toe of the upright bed.
          // Its crest remains shaded by the overhang above.
          shade*=1.-mix(.262,.436,smoothstep(.12,.9,h))*northBank;
          float stepY=p.y-12.157+.003*ash+.004*chips;
          float cutback=1.-smoothstep(.006,.024,abs(stepY+.009));
          float bead=1.-smoothstep(.003,.014,abs(stepY-.014));
          float edge=1.-smoothstep(.011,.034,pixelRow*.049);
          base*=1.+edge*(.33*bead-.53*cutback+.31*stipple+.14*pores);
          relief+=edge*(.17*bead-.22*cutback);
        }
        base*=1.-voids*(.34+.25*pointingPatch);
        // Hairlines cross multiple courses. Keep each anchored to a
        // physical face when visibility compacts the instance array.
        float panel=p.x*1.65+limits.x;
        float seed=textureLod(firingField,(vec2(floor(panel),wallID)+.5)/256.,0.).r-.5;
        float split=fract(panel)-.5-.71*seed+.12*ash+.044*chalk+.013*chips+.005*pores;
        float dx=fwidth(p.x);
        float lengthMask=smoothstep(.01,.29,.66-abs(h-.45-seed)+.24*ash);
        float depth=lengthMask*smoothstep(.14,.39,abs(seed))*(1.-turn)*(1.-smoothstep(.004,.016,dx));
        float crack=1.-smoothstep(.001,.0055+dx,abs(split));
        base*=1.-depth*(.46*crack+.09*(1.-smoothstep(.002,.029,abs(split))));
        splitSlope=-depth*crack*clamp(split*72.,-.21,.21);
        bedContact=shade;
        diffuseColor.rgb=mix(diffuseColor.rgb,base,.92);
      }
    `).replace('#include <roughnessmap_fragment>',`
      #include <roughnessmap_fragment>
      if(vApron.x>0.)roughnessFactor=clamp(.896+.071*chalk+.063*drip+.092*powder,.82,.977);
    `).replace('#include <normal_fragment_maps>',`
      vec3 apronN=normal;
      #include <normal_fragment_maps>
      vec3 up=mat3(viewMatrix)*vec3(0.,1.,0.);
      // The two wall normals meet 45 degrees apart. Split that turn over
      // a narrow radius, preserving the flat shelf and the bed below.
      float roundEdge=1.-smoothstep(.001,.097,joint);
      float front=1.-smoothstep(.76,.97,abs(dot(apronN,up)));
      if(vApron.z>0.){
        normal=mix(normal,apronN,.52*roundEdge);
        normal+=faceDirection*front*(vArris*(sign(p.x)*.40*roundEdge+splitSlope)
                 +up*(.13*smoothstep(.82,1.,h)));
      }
      normal=normalize(normal+up*relief);
    `).replace('#include <lights_fragment_end>',`
      #include <lights_fragment_end>
      // Occlusion belongs to the lighting, not the lime pigment.
      reflectedLight.indirectDiffuse*=bedContact;
      reflectedLight.directDiffuse*=bedContact;
      #if NUM_DIR_LIGHTS > 0
      if(vApron.z>0.&&p.y<13.){
        vec3 outward=cross(vArris,up),sunward=directionalLights[0].direction;
        float alt=dot(sunward,up);
        float sideLight=smoothstep(.18,.64,-dot(sunward,outward));
        // The upright lime bed is tucked under the next eave.
        // The apron in front still sees the low sky on this side.
        float low=1.-smoothstep(.45,.645,alt);
        float back=sideLight*low*smoothstep(.3,1.75,directionalLights[0].color.g);
        vec3 north=mat3(viewMatrix)*vec3(0.,0.,-1.);
        float axial=smoothstep(.71,.993,dot(north,outward));
        float east=smoothstep(.435,.80,abs(dot(vArris,sunward)));
        float ceiling=0.;
        #if NUM_DIR_LIGHTS > 1
        float lowBounce=dot(directionalLights[1].direction,outward);
        ceiling=axial*east*smoothstep(.13,.88,lowBounce)*directionalLights[1].color.g;
        ceiling=min(.561,.533*ceiling);
        #endif
        reflectedLight.indirectDiffuse*=1.-max(.64*back,ceiling);
      }
      #endif
    `)
  }
}
// The masonry UVs run from one exposed ledge to the next, including
// the sloping end. The caps now have physical laps and their own shadows.
function hipFinish(m){
  m.customProgramCacheKey=()=> 'hip-courses'
  m.onBeforeCompile=shader=>{
    weatherField(shader)
    shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
      #include <map_fragment>
      vec2 q=vTowerPoint.xz+vTowerPoint.y*vec2(.37,-.49);
      float worn=mottling(q*4.);
      float deposit=stain(q*37.);
      float span=vMapUv.y*6.+.035*deposit;
      float detail=1.-smoothstep(.20,.62,fwidth(span));
      float joint=fract(span+.5)-.5;
      float hollow=1.-smoothstep(.018,.155,abs(joint));
      float rim=1.-smoothstep(.015,.14,abs(joint+.165));
      diffuseColor.rgb*=vec3(1.035,1.012,.958)
        *(1.+.30*worn+.16*deposit+detail*(.11*rim-.31*hollow));
    `)
  }
}
export function roofFinish(m){
  if(!m.map||!m.normalMap)return
  const surface=m.userData.surface
  if(m.name==='course')hipFinish(m)
  if(surface==='roll'||surface==='pan')tiles(m,surface==='roll')
  if(m.name==='ridge_lime44'&&m.roughnessMap&&m.metalnessMap)lime(m)
}
