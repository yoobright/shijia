import {eaveGrid} from './lip.js'
import {slope,tileRegistration} from './roof-tiles.js'
import {weatherField} from './weather.js'

function tiles(m,roll){
  // The same set of 5 x 7 tiles is repeated along an entire slope. Retain
  // the overlaps, fine clay and normal information. Reduce only the wide
  // colour jumps within that tile sheet, then allow runs to weather together.
  m.customProgramCacheKey=()=> 'roof-tiles'
  m.onBeforeCompile=shader=>{
    // Both finishes share one program. Only covers have tileGain.x > 1.
    // Keep the grey body of the clay even where the reference photograph
    // has a hot specular streak or blue sky reflected in an open channel.
    shader.uniforms.tileBase={value:roll?[.319,.322,.320]:[.268,.280,.284]}
    shader.uniforms.tileGain={value:roll?[1.018,.85]:[1.,1.19]}
    weatherField(shader)
    // Average the cross-section of a cylinder only as its two sides
    // cease to resolve. Preserve the slope, hip lift and the front edges.
    const axis='varying vec3 vAcross;\nvarying vec4 vRoll;\n'
    shader.vertexShader=axis+eaveGrid+'uniform vec2 tileGain;\n'+shader.vertexShader.replace('#include <uv_vertex>',`
      #include <uv_vertex>
      vec4 tileSize,exposure;
      vec2 hip;
      int level;
      ${tileRegistration}
      bool barrel=tileGain.x>1.;
      float nx=abs(normal.x);
      float chord=nx>.90?1.:nx>.65?.866025:nx>.20?.50:0.;
      float lane=position.x-sign(normal.x)*tileSize.y*chord;
      vRoll=vec4(asin(clamp(normal.x,-1.,1.)),lane,tileSize.x,exposure.w);

      // Keep the five atlas lanes centred between actual rolls. An odd
      // number of rolls puts an axis, not a watercourse, on the centreline.
      if(!barrel){
        // Undo the plan splay of the swept wing before fitting the side's
        // end offsets. Use orientation so exploded translations do not
        // displace the western porch's asymmetric group of runs.
        vec3 ray=position;
        #ifdef USE_INSTANCING
          ray=mat3(instanceMatrix)*ray;
        #endif
        int side=eaveSide(position,(mat3(modelMatrix)*ray).xz);
        float tip=clamp(2.*abs(position.x)/(.41421356*position.z)-1.,0.,1.);
        float k=clamp(1.-(tileSize.w-position.z)/hip.x,0.,1.);
        float sweep=hip.y*tip*tip*tip*tip*k*k*(1.+.78*(1.-k));
        float x=position.x*(1.-sweep/position.z);
        vMapUv.x=tileBay(x,level,side,tileSize.x)*.2;
      }
      // Preserve the modelled offsets on covers. Register pan noses at
      // the eave independently of cropping and of the LOD's last vertex.
      float drift=barrel?sin(lane*13.6)*.039:sin(position.x*6.5)*.017;
      float distanceUp=(tileSize.z-vMapUv.y)*1.52/exposure.z;
      float origin=barrel?tileSize.z:(floor(tileSize.z*7.)+.84)/7.;
      vMapUv.y=origin+(vMapUv.y-tileSize.z)*(barrel?exposure.x:exposure.y)
                 +drift*(.46+.74*smoothstep(.08,.98,distanceUp));
      #ifdef USE_NORMALMAP
        vNormalMapUv=vMapUv;
      #endif
      #ifdef USE_ROUGHNESSMAP
        vRoughnessMapUv=vMapUv;
      #endif
      #ifdef USE_METALNESSMAP
        vMetalnessMapUv=vMapUv;
      #endif
    `).replace('#include <begin_vertex>',`
      #include <begin_vertex>
      vec3 axis=vec3(1.,0.,0.);
      #ifdef USE_INSTANCING
        axis=mat3(instanceMatrix)*axis;
      #endif
      vAcross=normalize(normalMatrix*axis);
    `)
    shader.fragmentShader=axis+'uniform vec3 tileBase;\nuniform vec2 tileGain;\n'+shader.fragmentShader
    shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
      #include <map_fragment>
      vec3 p=vLocalPoint;
      ${slope}
      vec2 q=vTowerPoint.xz;
      // The centreline of a run is parallel to local Z. A radial seed
      // would bend the stains towards the hips on the long upper slope.
      vec2 bay=vec2(dot(q,p.xz),dot(q,vec2(p.z,-p.x)))/dot(p.xz,p.xz);
      float slopeSeed=dot(bay,vec2(5.8,7.1))+limits.x*6.;
      float patina=mottling(q*.70+limits.x);
      float rain=stain(vec2(p.x*2.6,run*.30+slopeSeed));
      float runoff=stain(vec2(p.x*9.15,run*.29+slopeSeed));
      float wear=.30*patina+.34*rain+.24*runoff;
      // Recover the existing five lanes and seven laps from the clay
      // sheet. Keep the kiln colours in register with the height map.
      // A physical row number stops the 7-course pattern repeating.
      bool cover=tileGain.x>1.;
      float lane=vMapUv.x*5.;
      float acrossLane=fract(lane)-.5;
      float laneNo=mod(floor(lane),5.);
      float stagger=laneNo<.5?0.:laneNo<1.5?.048:laneNo<2.5?-.09:laneNo<3.5?.106:-.044;
      float row=vMapUv.y*7.+stagger+(cover?.10:-.21)*acrossLane*acrossLane;
      // The stagger changes at each atlas lane. Its derivative is a false
      // discontinuity and used to leave a line through the pan at glancing angles.
      float focused=1.-smoothstep(.16,.58,fwidth(vMapUv.y*7.)+.43*fwidth(lane));
      float edgeBlend=smoothstep(.396,.50,abs(acrossLane));
      float joint=abs(fract(row+.5)-.5);
      // Keep firing and the broken crown centred on the physical roll
      // where the last few runs splay. Only pans use the flat atlas lanes.
      float atlasAxis=p.x-.075*sin(acrossLane/.241);
      float axisWeight=p.y>45.?.87:(p.y>19.&&p.y<28.)||p.y>37.?.21:.55;
      float centre=cover?mix(atlasAxis,vRoll.y,axisWeight):p.x-vRoll.z*acrossLane;
      float rollX=sin(vRoll.x);
      float crown=1.-smoothstep(.13,.82,abs(vRoll.x+.062*runoff));
      vec2 batch=vec2(centre*9.3+slopeSeed,floor(row)+slopeSeed*.73);
      float fire=textureLod(firingField,(batch+.5)/256.,0.).r-.5;
      float iron=textureLod(firingField,(batch.yx+26.5)/256.,0.).r-.5;
      float lapMask=focused*smoothstep(.018,.104,joint)*(1.-edgeBlend);
      float ash=stain(vec2(mix(centre,p.x,edgeBlend)*6.8,run*.5+slopeSeed));
      float shoulder=(cover?smoothstep(.46,1.29,abs(vRoll.x)):
                          smoothstep(.14,.365,abs(acrossLane)))*focused;
      // Very shallow concave channel between two rolls. Its tangent goes
      // to zero under the covers, including clipped runs beside the hip.
      float channel=cover?0.:focused*(1.-edgeBlend);
      float channelSlope=-.54*acrossLane*channel;
      float silt=smoothstep(.03,.42,runoff+.36*patina+.26*ash);
      // Row ID flips at the lap: let a single continuous deposit cross it.
      float bloom=(1.-smoothstep(.012,.081,joint))*focused*(1.-edgeBlend)*
          smoothstep(-.26,.32,.72*ash+.49*rain+.33*runoff);
      // A broad darker rain band is visible above the lip of the
      // porch roof, particularly on the west and north photographs.
      float apron=1.-smoothstep(.86,2.29,toLip+.52*rain+.49*patina+.37*ash);
      float damp=apron*(p.y<13. ? .31 : .084);
      float waterline=1.-smoothstep(.04,.95,toLip+.26*patina);
      float root=1.-smoothstep(.0,.84,run+.22*rain);
      // Divide out perspective before taking derivatives. This footprint
      // stays continuous from the crown to the steep sides of a roll.
      float pixel=abs(dFdx(vViewPosition.x*gl_FragCoord.w))/gl_FragCoord.w;
      vec3 eye=isOrthographic ? vec3(0.,0.,1.) : normalize(vViewPosition);
      float lateral=dot(eye,vAcross);
      float footprint=pixel*inversesqrt(max(.035,1.-lateral*lateral));
      float farView=smoothstep(.039,.115,footprint);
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
      clay*=1.+.24*ash+lapMask*(.42*fire+vec3(.28,.075,-.16)*iron);
      clay*=mix(vec3(1.),vec3(.83,.90,.94),silt*(cover?shoulder:.96));
      clay=mix(clay,vec3(.548,.515,.445),bloom*(cover?.31:.18));
      clay*=mix(vec3(1.),vec3(.84,.955,1.02),damp*2.65);
      clay*=1.-.085*waterline-.09*root-damp;
      clay*=1.+.11*(1.-smoothstep(.45,1.72,run+.19*rain));
      float crest=smoothstep(.04,.58,run)*(1.-smoothstep(.02,.17,toLip));
      clay*=1.+(.12+.22*ash)*crest;
      // At less than three samples per tile the roll and valley converge
      // towards a common value rather than becoming alternating bright dots.
      clay*=mix(tileGain.x,tileGain.y,farView);
      // Storeys one to four: the lit rolls separate from the channels
      // in both the aerial and the south plate. Suppress the contrast
      // when the projected width falls below three samples per tile.
      if(p.y>13.&&p.y<45.){
        float relief=cover ? .063 : -.025;
        clay*=1.+relief*(1.-farView)*smoothstep(.07,.30,toLip);
      }
      // Pale bedding laps over the first short run at the spire. Allow
      // the rows to show through further down the slope as the lime thins.
      if(p.y>51.8){
        float bedding=1.-smoothstep(.86,1.45,run+.15*rain+.17*patina);
        clay=mix(clay,vec3(.418,.406,.378)*(1.+.36*wear-.14*root+.13*ash)+.25*residual,bedding*.86);
      }
      // The same contact profile follows each physical course at all six
      // eaves. Retain a cooler, rain-washed apron on the lower roofs.
      float rimClay,trough,frost,pocks,lapRise;
      {
        float warm=vRoll.w;
        float pore=stain(q*107.);
        float chip=stain(q*32.);
        float limeSpot=stain(q*6.5);
        float phase=fract(row+.5+.018*chip+.011*pore+.043*limeSpot)-.5;
        float toBed=step(45.,p.y)*(1.-smoothstep(.44,1.29,run+.12*patina+.14*ash));
        float resolve=focused*(1.-.85*toBed)*(1.-farView)*(cover?1.:1.-edgeBlend);
        float scatter=.58*chip+.33*pore+.50*limeSpot+.36*rain+.44*ash;
        // A blunt upper surface, thin exposed edge and deeper recess
        // on the downhill side. The courses arc across the pan.
        float contact=(cover?.042:.069)+.018*chip;
        trough=(1.-smoothstep(.016,contact+.054,abs(phase-.058)))*resolve;
        rimClay=(1.-smoothstep(.012,.104,abs(phase+.061)))*resolve;
        float eroded=smoothstep(-.39,.24,scatter-.35*iron);
        float frostLine=smoothstep(-.12,.36,scatter+.36*rimClay+.27*shoulder);
        frost=frostLine*(.19+.46*rimClay+.28*eroded)*resolve*(.70+.30*warm-.72*damp);
        pocks=smoothstep(.21,.51,pore+.45*chip)*resolve;
        float dusty=smoothstep(-.29,.48,.62*limeSpot+.57*patina-.37*iron+.25*rain);
        vec3 sandy=mix(vec3(.396,.371,.325),vec3(.607,.472,.304),dusty);
        vec3 grey=mix(vec3(.264,.281,.287),vec3(.458,.430,.377),dusty);
        sandy=mix(grey,sandy,warm);
        float chalk=(cover?.42:.39)*(.48+.72*eroded)*(1.-.56*toBed);
        chalk*=mix(.56,1.,warm)*(1.-damp);
        clay=mix(clay,sandy+.35*residual,clamp(chalk+.075,0.,.84));
        float oxide=smoothstep(-.22,.29,.84*iron+.34*ash+.19*limeSpot);
        vec3 firing=mix(vec3(.87,.89,.93),vec3(1.17,1.018,.84),oxide);
        clay*=mix(vec3(1.),firing,(.52+.36*warm)*lapMask);
        clay*=1.+.21*chip+.141*pore-.29*pocks+.168*limeSpot+.27*fire*lapMask;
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
        clay*=1.+rimClay*(.065+.217*eroded)-trough*(cover?.43:.714)*(.82+.31*breakage);
        clay*=1.+(.17+.12*warm)*resolve*breakage*(1.-trough);
        lapRise=(rimClay*(.24+.24*eroded)-.18*trough)*(cover?.80:1.18);
      }
      diffuseColor.rgb=diffuse*max(vec3(.025),clay);
    `).replace('#include <color_fragment>',`
      // The baked occlusion on some broad pans varies from 112 to 255
      // between neighbouring stations. Recover the contact envelope per
      // fragment so it no longer follows the diagonals of those triangles.
      vec3 ceramicBody=diffuseColor.rgb;
      #include <color_fragment>
      float hipGap=.41421356*p.z-abs(p.x);
      float hipShade=1.-smoothstep(.12,.44,hipGap+.035*patina);
      float atRoot=1.-smoothstep(.0,.58,run+.044*rain);
      float rollBase=smoothstep(.49,.995,abs(rollX));
      float contact=cover ? .966-.375*rollBase : .775+.095*shoulder;
      contact*=(1.-.28*hipShade)*(1.-.236*atRoot);
      // Along the lifted tips, baked corner values alternate between
      // dark and light on opposite vertices of a single long roll.
      float wing=smoothstep(.62,.96,abs(p.x)/(.41421356*p.z));
      float replaceAO=cover?.61+.23*wing:.68+.15*wing;
      diffuseColor.rgb=mix(diffuseColor.rgb,ceramicBody*contact,
                           replaceAO*(1.-.48*farView));
    `).replace('#include <roughnessmap_fragment>',`
      #include <roughnessmap_fragment>
      // Break the polished streak on each crown at the overlap. The
      // channel bottom has a duller streak where the water pools.
      float polish=cover?.076*crown*lapMask*(1.+.54*rain):
                         -.055*channel*(1.-smoothstep(.05,.30,abs(acrossLane)));
      roughnessFactor=clamp(roughnessFactor+.07*patina-.05*waterline+.06*farView
                             +.105*bloom+.064*silt+.06*lapMask*fire-polish
                             +.095*frost+.049*pocks+.071*trough,.69,.975);
    `).replace('#include <normal_fragment_maps>',`
      vec3 meshN=normal;
      #include <normal_fragment_maps>
      vec3 slopeN=normalize(meshN-dot(meshN,vAcross)*vAcross);
      vec3 roundN=cover ? slopeN*cos(vRoll.x)+vAcross*(rollX*faceDirection)
                        : normalize(meshN+vAcross*channelSlope*faceDirection);
      // Keep the fine clay detail. Damp its crosswise component where
      // the derivatives turn nearly edge-on to the camera.
      float grazing=1.-smoothstep(.04,.31,abs(dot(meshN,eye)));
      vec3 reliefN=normal-meshN;
      normal=normalize(roundN+reliefN*(1.-.45*grazing));
      // Roll the normal across each lap without adding geometric rings.
      vec3 downRoof=normalize(cross(vAcross,slopeN))*faceDirection;
      normal=normalize(normal+downRoof*lapRise);
      float across=dot(normal,vAcross);
      normal=normalize(normal-vAcross*(across*.80*farView));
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
      if(abs(normal.x)<.001 && normal.y>=-.001 && normal.z>=-.001){
        float y=position.y;
        vec4 band=y<13.?vec4(11.894,12.180, 5.,.205):
                  y<19.?vec4(15.720,16.430,12.,.280):
                  y<28.?vec4(24.392,25.220,16.,.292):
                  y<37.?vec4(32.950,33.910,17.,.324):
                        vec4(41.265,42.115,10.,.370);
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
      float chalk=stain(q*16.7);
      float drip=stain(vec2(p.x*11.34,p.y*1.3+dot(q,vec2(.16,.23))));
      float wash=1.-smoothstep(.0,.52,run);
      diffuseColor.rgb*=vec3(1.04,1.05,1.06)*(1.+.21*ash+.14*chalk+.20*wash*drip);
    `).replace('#include <color_fragment>',`
      #include <color_fragment>
      float h=vApron.y;
      // The plaster follows the upsweep of the hip. The top and bottom
      // of the measured apron stay put. Ease out on the return itself.
      float joint=abs(abs(p.x)-.41421356*p.z);
      float sweep=1.-smoothstep(0.,.47,joint);
      float lift=.24*sweep*clamp(4.*h*(1.-h),0.,1.);
      float row=(h-lift*.22)*vApron.z+.055*ash+.035*chalk;
      float grooves=1.-smoothstep(.18,.61,fwidth(row));
      float relief=0.;
      if(vApron.x>0.){
        // The vertex occlusion has a hard step partway up each band.
        // Keep fine colour variation and recreate contact at the edges.
        float heel=1.-smoothstep(.06,.36,joint);
        float toe=1.-smoothstep(-.03,.16,h+.04*chalk);
        float head=smoothstep(.79,1.,h);
        float shade=(1.-.18*toe-.19*head)*(1.-.24*heel);
        float phase=fract(row+.5)-.5;
        float cut=1.-smoothstep(.015,.119,abs(phase));
        float lip=1.-smoothstep(.01,.130,abs(phase+.134));
        float line=abs(fract(p.x*.94+.008*ash+.006*drip+.5)-.5);
        float seam=(1.-smoothstep(.001,.009,line))*(1.-smoothstep(.005,.024,fwidth(p.x)));
        grooves*=smoothstep(0.,.06,h)*(1.-smoothstep(.93,1.,h));
        relief=grooves*(lip-cut)*.17;
        vec3 grain=sampledDiffuseColor.rgb-vec3(.52,.48,.41);
        // Residual salts vary across the pointing. Grey patches at the
        // toe follow the same narrow runs as the exposed flashing.
        float salts=smoothstep(.08,.44,.56*ash+.43*chalk+.37*drip);
        float leached=smoothstep(-.08,.36,-drip+.42*ash)*(1.-smoothstep(.04,.63,h));
        // Carry the material around the octagonal arris with the shared
        // tower-space mineral field, fading only the face-bound detail.
        float turn=1.-smoothstep(.012,.22,joint+.018*chalk);
        vec3 base=vApron.x*vec3(1.014,1.009,.981)+(.32-.22*turn)*grain;
        drip=mix(drip,chalk,turn);
        relief*=1.-.65*turn;
        base*=1.+.16*ash+.10*chalk+.15*drip;
        base=mix(base,vec3(.504,.475,.424),.29*salts);
        base*=1.-vec3(.218,.172,.135)*leached;
        base*=1.+grooves*(.13*lip-.23*cut-.13*seam);
        diffuseColor.rgb=shade*mix(diffuseColor.rgb,base,.92);
      }
    `).replace('#include <roughnessmap_fragment>',`
      #include <roughnessmap_fragment>
      if(vApron.x>0.)roughnessFactor=clamp(.906+.071*chalk+.046*drip,.82,.977);
    `).replace('#include <normal_fragment_maps>',`
      vec3 apronN=normal;
      #include <normal_fragment_maps>
      vec3 up=mat3(viewMatrix)*vec3(0.,1.,0.);
      // The two wall normals meet 45 degrees apart. Split that turn over
      // a narrow radius, preserving the flat shelf and the bed below.
      float roundEdge=1.-smoothstep(.001,.097,joint);
      float front=1.-smoothstep(.76,.97,abs(dot(apronN,up)));
      if(vApron.x>0.){
        normal=mix(normal,apronN,.52*roundEdge);
        normal+=faceDirection*front*(vArris*(sign(p.x)*.40*roundEdge)
                 +up*(.16*lift+.13*smoothstep(.82,1.,h)));
      }
      normal=normalize(normal+up*relief);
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
