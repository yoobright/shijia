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
      float lane=position.x-sign(normal.x)*tileSize.y*chord;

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
      float tip=clamp(2.*abs(position.x)/(.41421356*position.z)-1.,0.,1.);
      float k=clamp(1.-(tileSize.w-position.z)/hip.x,0.,1.);
      float sweep=hip.y*tip*tip*tip*tip*k*k*(1.+.78*(1.-k));
      float x=(tileCover?lane:position.x)*(1.-sweep/position.z);
      // One bay number for both shoulders and the crown. The atlas alone
      // repeats after five columns and cannot identify an individual tile.
      float bay=tileBay(x,level,side,tileSize.x);
      // A turn or a shifted roll needs an extra 4–5 mm of bearing.
      float plainBay=x/tileSize.x+.5*mod(float(ordinary[level]+1),2.);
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

function tiles(m,roll){
  // The same set of 5 x 7 tiles is repeated along an entire slope. Retain
  // the overlaps, fine clay and normal information. Reduce only the wide
  // colour jumps within that tile sheet, then allow runs to weather together.
  m.customProgramCacheKey=()=> 'roof-tiles'
  m.onBeforeCompile=shader=>{
    bindEaves(shader)
    shader.uniforms.tileCover={value:roll}
    shader.uniforms.tileBase={value:roll?[.319,.322,.320]:[.268,.280,.284]}
    shader.uniforms.tileGain={value:roll?[1.018,.85]:[1.,1.19]}
    weatherField(shader)
    // Average the cross-section of a cylinder only as its two sides
    // cease to resolve. Preserve the slope, hip lift and the front edges.
    const axis='varying vec3 vAcross;\nvarying vec4 vRoll;\nvarying vec3 vFiredBay;\nuniform bool tileCover;\n'
    shader.vertexShader='attribute vec2 panBed;\n'+axis+eaveGrid+shader.vertexShader.replace('#include <uv_vertex>',`
      #include <uv_vertex>
      ${profile}
      vRoll=vec4(asin(clamp(normal.x,-1.,1.)),tileCover?lane:arc,tileSize.x,exposure.w);
      // Use the swept lip, not the maximum corner reach, as the datum
      // for the weathering on the outermost course.
      vFiredBay=vec3(bay,float(8*level+side),tileSize.w+sweep-position.z);
      if(!tileCover) vMapUv.x=bay*.2;
      // Preserve the modelled offsets on covers. Register pan noses at
      // the eave independently of cropping and of the LOD's last vertex.
      float drift=tileCover?sin(lane*13.6)*.039:sin(position.x*6.5)*.017;
      float distanceUp=(tileSize.z-vMapUv.y)*1.52/exposure.z;
      float origin=tileCover?tileSize.z:(floor(tileSize.z*7.)+.84)/7.;
      vMapUv.y=origin+(vMapUv.y-tileSize.z)*(tileCover?exposure.x:exposure.y)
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
      float rollX=sin(vRoll.x);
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
      float channelSlope=-2.*vRoll.y*channelDepth*acrossLane/vRoll.z*channel*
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
      // The porch and first storey overlap in plan. Vertical rain reaches
      // the foot outside the upper drip, then wind, splash and drainage
      // spread the transition across several laps. Reconstruct the swept
      // first-storey eave at this station, even in exploded / cut views.
      // Sheltered clay dries to a paler surface on the sunny side.
      // On the north even the tiles under cover are duller. This
      // orientation is fixed to the tower, independent of the live sun.
      float shelterDry=clamp(.5+.5*bay.x,0.,1.);
      float sunFace=clamp(bay.x-abs(bay.y),0.,1.);
      float crossFace=max(0.,abs(bay.y)-abs(bay.x));
      float clearBank=0., raking=0., rimReturn=0., returnRoll=0.;
      float drip=0., washed=0., skyCut=1., glare=0., lipView=0., rollOcclusion=0., returnGain=0.;
      if(p.y<${eaves[0].below}.){
        float tip=clamp(2.*abs(p.x)/${(eaves[1].front*Math.tan(Math.PI/8)).toFixed(5)}-1.,0.,1.);
        drip=${eaves[1].front}+${eaves[1].wing}*tip*tip*tip*tip+.121;
        #if NUM_DIR_LIGHTS > 0
        // Central section of the nine existing pan courses. Project the
        // upper lip into the lower plane. The clear projected part of
        // the hemisphere tends to one beyond the shelter of the return.
        float grade=.530-.032*run;
        float dz=drip-p.z,dy=13.93+.35*tip*tip*tip*tip-p.y;
        float visible=.5+.5*(grade*dy-dz)*inversesqrt((1.+grade*grade)*(dz*dz+dy*dy));
        vec3 deck=normalize(mat3(viewMatrix)*vec3(bay.y*grade,1.,bay.x*grade));
        float facing=abs(dot(deck,isOrthographic?vec3(0.,0.,1.):normalize(vViewPosition)));
        lipView=1.-smoothstep(.37,.69,facing);
        rollOcclusion=1.-smoothstep(.251,.511,facing);
        float cosine=dot(deck,directionalLights[0].direction);
        float clearSun=smoothstep(.12,1.4,directionalLights[0].color.g);
        float altitude=dot(viewMatrix[1].xyz,directionalLights[0].direction);
        float shade=(1.-smoothstep(.105,.260,cosine))*(1.-smoothstep(.31,.475,altitude));
        float transverse=abs(dot(directionalLights[0].direction,vAcross));
        glare=clearSun*smoothstep(.45,.825,transverse)*smoothstep(.059,.203,cosine)
              *(1.-smoothstep(.50,.815,cosine));
        // The remaining sky around the low sun is not uniform. Use
        // the two 2019 obliques to approximate the attenuation under
        // cover. Cloud light is broad. Never tint the clay with shadow.
        float aperture=visible*visible*visible;
        float exposed=1.-smoothstep(-.6,2.1,dz);
        aperture=mix(aperture,visible,.62*exposed*exposed);
        skyCut=mix(1.,mix(aperture,1.,.029),shade*clearSun);
        #endif
        float rivulet=.30*rain+.30*patina+.155*ash+.165*porchRun;
        // Cross winds carry spray under the overhang. On the sheltered
        // side the transition varies within a few courses.
        float reach=p.z-drip+rivulet*(1.+3.01*shelterDry)-.211*shelterDry;
        washed=smoothstep(-.365,.53,reach+.09*silt);
      }
      // Dust protected by the overhanging roof stays in the grooves. Only
      // the exposed apron keeps the long runnels of washed clay.
      float sheltered=p.y<13. ? 1.-washed : 0.;

      // At a grazing angle the rolls occlude the bottoms of
      // the sheltered pans. Retain the exposed arrises there.
      sheltered*=1.-.99*rollOcclusion;
      wear*=1.-.88*sheltered;
      ash*=1.-.94*sheltered;
      silt*=1.-.94*sheltered;
      float damp=p.y<13. ? washed*(.142+.05*shelterDry+.054*porchRun) : apron*(.076+.049*porchRun);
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
      clay*=1.+.24*ash;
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
      vec2 pitSlope=vec2(0.);
      float deposits=0.;
      float pointing=0.;
      float grit=stain((q+p.y*vec2(-.43,.56))*380.);
      {
        float warm=vRoll.w;
        float chip=chips;
        float pore=pores;
        float limeSpot=stain(q*6.5);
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
        float contact=(cover?.033:.051)+.029*chip+.026*wearEdge;
        trough=(1.-smoothstep(.016,contact+.054,abs(phase-.058)))*resolve;
        rimClay=(1.-smoothstep(.008,.074+.041*wearEdge,abs(phase+.061)))*resolve;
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
        float kilnSkin=.176*fire-.156*charcoal;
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
        float rubbed=cover?crown*(.46+.48*eroded):0.;
        rimClay*=1.-.66*rubbed;
        trough*=1.-.53*rubbed;
        clay*=1.+rimClay*(.044+.20*eroded+.095*wearEdge)
                   -trough*(cover?.42:.67)*(.52+.41*breakage+.25*wearEdge);
        clay*=1.+(.17+.12*warm)*resolve*breakage*(1.-trough);
        lapRise=(rimClay*(.21+.23*eroded)-.18*trough)*(cover?.80:1.18)*(.66+.46*wearEdge);
        // The small exposed earthen edge is rougher and its foot catches
        // less sky. Its visible height follows the viewing angle.
        float undercut=trough*(.11+.36*water+.12*cut.z);
        // Keep the rolled edge and broken scale out of the protected seam.
        clay=mix(clay,vec3(.228,.242,.248)*(1.+.26*pores+.44*chips),
                 flake*(1.-trough)*(.36+.30*apron));
        clay*=1.-vec3(.52,.43,.32)*water;
        clay*=1.-undercut-lipWall*(.16+.24*lipFoot+.08*wearEdge);
        lapRise=lapRise*(1.-.34*flake)+lipWall*(cover?.91-.38*rubbed:1.46);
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
        float openClay=lot*(1.-.72*loess);
        clay*=1.+openClay*((cover?.26:.37)*fire-.25*charcoal)+cluster*(.16*ash+.36*chips);
        clay*=1.+.19*loess-.09*lot*trough;
        clay=mix(clay,vec3(.588,.531,.428)*(1.+.42*chips+.41*grit+.23*mineral),lipFill);
        lapRise*=1.-max(.78*cluster,.97*lipFill);
        pointing=max(pointing,max(loess,lipFill));
        float rubbedClay=upper*resolve*(.33+.67*group)*(1.-.84*charcoal);
        clay*=1.+rubbedClay*vec3(.29,.099,-.156);
        clay*=1.-(cover?.19:.43)*trough*(1.-pointing)*(1.-.59*group);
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
          float plugged=fill*resolve*(.45+.55*upper);
          pointing=max(pointing,plugged);
          // Coarse deposit bridges the tucked edge. The residual exposed
          // lips remain dark and carry the full grazing reflection.
          clay=mix(clay,vec3(.54,.483,.404)*(1.+.52*chips+.39*pore+.27*ash),.78*plugged);
          lapRise*=1.-.85*plugged;
          float wornJoint=focused*(1.-.94*pointing)*(1.-toBed);
          float channelFoot=trough*(.51+.48*breakage);
          float lipHead=(.51+.49*eroded)*rimClay;
          clay*=1.+wornJoint*(.32*lipHead-.54*channelFoot);
          deposits+=catchment;
        }
        // Dark marks recur on the first cover behind each end tile at
        // 17.0 and 17.68 s. Estimate diameter from the disc; the footage
        // does not establish the fixing type. Only shade a shallow pit.
        if(cover){
          vec2 pit=vec2(.082*vRoll.x-.012*laneDrift,.306-toLip+.034*spacing);
          float radius=length(pit);
          float aaPit=clamp(.54*fwidth(radius),.001,.009);
          float visible=(1.-smoothstep(.008,.024,footprint))*(1.-toHip);
          float rim=radius-.009-.003*laneDrift+.0016*pore;
          float socket=(1.-smoothstep(-aaPit,aaPit,rim))*visible;
          float bevel=(1.-smoothstep(.001,.005+aaPit,abs(rim)))*visible;
          // The margins of the dark spots vary from clean clay to a
          // mottled pale rim. Break up the previously even bright ring.
          float halo=visible*smoothstep(.0,.016,rim)*(1.-smoothstep(.016,.042,rim));
          float wornRim=smoothstep(-.26,.27,scatter-.32*laneDrift);
          clay*=1.-.904*socket+(.06+.37*wornRim)*bevel+halo*(.45*wornRim-.22);
          pitSlope=-pit*(.54*bevel/max(.005,radius));
          deposits+=socket;
        }
      }
      // 00:14–00:18. The chalky wash is continuous over several
      // overlaps. Where it breaks, keep the darker clay and pits.
      // Let the real slope normal carry the travelling highlight.
      if(p.y<13.){
        // Keep the individual chips, high-frequency grain and firing.
        float coat=sheltered*mix(.69,.84,abs(bay.y));
        vec3 loess=vec3(.42,.405,.385)*(.818+.132*crossFace)*(1.+.24*chips+.20*pores+.07*mineral);
        clay=mix(clay,loess,coat*(.32+.68*smoothstep(.005,.023,footprint)));
      }
      float dry=smoothstep(-.33,.30,.78*patina+.48*rain+.31*mineral+.23*ash);
      float wash=(.56+.44*dry)*(1.-.66*silt)*(1.-.82*trough)*(1.-.56*pocks);
      wash*=1.-.34*step(45.,p.y);
      clay+=wash*vec3(.044,.047,.049)*(cover?1.:.73);
      // Aerial detail: pale dust survives behind the drip. The exposed
      // low run loses that coat, especially in the channels. This is dry
      // fired clay: keep highlights on the moving normal, not in the wash.
      if(p.y<13.){
        float runoffBand=washed*(1.-.37*sunFace)*(.372+.196*shelterDry+.058*channel+.054*runoff+.036*silt);
        float loam=(1.-shelterDry)*washed*(.59+.32*silt);
        clay*=1.-vec3(1.,.995,.975)*runoffBand-.232*(1.-shelterDry)*(1.-.55*washed);
        clay*=1.+(.38*shelterDry-.676*sunFace+.235*crossFace)*(1.-washed);
        clay*=1.+loam*vec3(.114,.046,-.153);
        // The open channels darken between consecutive rolls. Filter
        // the lateral contrast before the trough is sub-pixel.
        float resolved=1.-smoothstep(.055,.116,footprint);
        // The south run stays streaked. On the western side the
        // exposed course darkens more evenly across the clay.
        float openTile=resolved*smoothstep(.085,.33,toLip);
        clay*=1.+(cover?.164:-.339)*openTile;
        float heating=smoothstep(.25,.89,shelterDry);
        float oblique=max(0.,abs(bay.y*bay.x)*2.)*shelterDry;
        float dryTips=.155*heating+.57*oblique;
        float ridge=1.-smoothstep(.242+dryTips,1.068+dryTips,abs(vRoll.x+.06*runoff));
        float water=washed*(1.+.11*runoff+.06*porchRun);
        float bank=smoothstep(.055,.24,abs(acrossLane));
        float oldLane=cover?mix(-.558,.876-.085*oblique,ridge):(-.53-.095*shelterDry)*(.78+.22*channel)+bank*.736*oblique;
        oldLane=oldLane-.08*oblique*(cover?0.:1.);
        float flush=clamp(water*oldLane,-.89,1.73);
        // The northern pitches dry more slowly. Water carries fines to
        // the pans without bleaching each ridge to a continuous stripe.
        float north=max(0.,-bay.x);
        float axial=max(0.,north-abs(bay.y));
        float lee=north*north;
        float capillary=(1.-washed)*lee*smoothstep(-.09,.84,drip-p.z+.26*patina+.11*porchRun);
        float overflow=smoothstep(-.35,.43,runoff+.37*patina+.45*porchRun+.19*rain);
        flush*=1.-north*.046*mix(.94,.36,overflow);
        float openDust=(1.-washed)*mix(.3871,-.2543,shelterDry)*(cover?-.52:1.);
        openDust+=(1.-washed)*(.360*crossFace-.052*oblique)*(cover?-.35:1.);
        float windswept=1.-.49*sunFace-.973*crossFace;
        float flatLight=sunFace*(1.-glare);
        // At a low viewpoint the glancing edge facing a bright
        // sky reflects it. On the axial run the shaded channels
        // remain visible, cross-light can catch both flanks.
        #if NUM_DIR_LIGHTS > 0
        vec3 toward=directionalLights[0].direction;
        float backlit=smoothstep(.17,.693,-dot(toward,eye))*smoothstep(.12,1.4,directionalLights[0].color.g);
        float spread=smoothstep(.15,.55,abs(dot(toward,vAcross)));
        float broad=mix(cover?.71:-.496,cover?1.14:6.5,spread);
        float remote=backlit*lipView*lipView*(1.-glare);
        returnGain=openTile*remote*broad;
        #endif
        windswept*=1.-flatLight*.91;
        clay*=1.+openTile*(flush*windswept+openDust+washed*(.094*shelterDry-.025));
        clay*=1.-.198*crossFace*washed- .037*washed*oblique;
        float retreat=openTile*(1.-washed)*oblique;
        float neck=cover?ridge:bank;
        clay*=1.+retreat*(cover?(-.26+.202*neck):.79*(neck-.62));
        float ledge=cover?1.-smoothstep(.479,1.395,abs(vRoll.x+.06*runoff)):0.;
        float profileGain=mix(-1.,1.084,ledge);
        // Small ridge profile enhancement should be filtered transversely
        // before several lanes share a pixel.
        profileGain*=1.-smoothstep(.16,.76,abs(lateral))*.89;
        clay*=1.+openTile*sunFace*.581*profileGain*mix(.05,1.,glare);
        clay*=1.+openTile*flatLight*(cover?.197:1.54)*washed;
        clay*=1.+openTile*flatLight*.10*(1.-washed)*(cover?-.3:1.);

        // Powder on the sheltered clay softens the difference between
        // roll and channel. The wash reaches the exposed run first.
        float dustFilm=openTile*(1.-washed)*(.096*oblique+.074*crossFace);
        clay*=1.+dustFilm*(cover?-1.:1.61);
        float oldBed=(1.-shelterDry)*(1.-shelterDry);
        oldBed*=1.-1.128*capillary+.046*washed*north;
        clay*=1.+openTile*oldBed*(cover?.15:-.27);
        clay*=1.+openTile*.91*north*(overflow-.5)*(cover?.18:-.33);
        float spillEdge=smoothstep(.036,.95,p.z-drip+.089*porchRun+.069*patina);
        float moisture=mix(.122,.252,washed)-.116*spillEdge;
        clay*=1.-lee*moisture;
        float runOut=smoothstep(-.36,.94,p.z-drip+.092*runoff+.072*porchRun);
        clay*=1.-axial*runOut*.197;
        // Only the direct/diffuse balance changes the light in
        // sheltered grooves. The film stays in slope coordinates.
        #if NUM_DIR_LIGHTS > 0
        float faceSun=dot(toward,mat3(viewMatrix)*vec3(bay.y,0.,bay.x));
        float strength=smoothstep(.025,.8,directionalLights[0].color.g);
        float rainShadow=1.-smoothstep(-.89,.65,p.z-drip+.09*porchRun);
        float bankWeight=min(1.,2.*lee)*strength;
        float shadowBank=bankWeight*smoothstep(.35,.80,faceSun);
        // A wide overcast dome cannot produce the narrow bright
        // stripe along a roll. Estimate the direct fraction before
        // shading. Keep both the fines and the path of the drip fixed.
        float concentrated=0.;
        #if NUM_HEMI_LIGHTS > 0
        float solar=directionalLights[0].color.g;
        float dome=max(.02,hemisphereLights[0].skyColor.g);
        concentrated=smoothstep(.515,.714,solar/(dome+solar));
        #endif
        // Use the opening over the sheltered return for the soft
        // component even as the sun changes side.
        float masked=bankWeight*(1.-axial)*(1.-concentrated);
        clay*=1.-masked*mix(.202,.582,rainShadow);
        clay*=1.+masked*openTile*mix(.09,-.083,rainShadow)*(cover?1.:-1.);
        float skyReturn=smoothstep(.27,.793,-faceSun)*bankWeight;
        clay*=1.+skyReturn*.095*mix(1.,.61,washed)*concentrated;
        float sideSun=dot(toward,vAcross);
        float ridgeReturn=shadowBank*concentrated*smoothstep(.18,.593,abs(sideSun));
        // Grazing sunshine can hit the crest before reaching
        // the pan. A small return from the next bank survives on
        // shaded faces. The bright rim also needs direct light.
        raking=smoothstep(.46,.80,abs(sideSun))*axial*strength*concentrated;
        float crest=cover?1.-smoothstep(.19,1.03,abs(vRoll.x-.18*sideSun)):.0;
        float wetFront=smoothstep(-2.07,.2,p.z-drip);
        float shade=mix(.69,1.24,crest);
        float brightEdge=smoothstep(-.254,.17,sideSun*rollX);
        float illuminated=cover?mix(.39,1.,max(crest,brightEdge)):.54;
        float radiant=mix(1.63,2.72,wetFront);
        clearBank=raking*radiant*mix(shade,illuminated,wetFront*.81);
        rimReturn=raking*2.74*illuminated;
        returnRoll=ridgeReturn*mix(3.54,1.42,washed)*(cover?1.:.764);
        #endif
        float slow=washed*lee*openTile;
        float drained=smoothstep(.12,1.14,p.z-drip+.072*runoff+.095*rain);
        clay*=1.+slow*mix(-.14,.182,drained)*(cover?.72:-.66);
        #if NUM_DIR_LIGHTS > 0
        // Shadow hiding in a fine powder layer, strongest looking
        // along the path of the sun. Open lower laps hold less dust.
        float hot=smoothstep(.38,.93,dot(toward,eye));
        float powder=oblique*openTile*smoothstep(.12,1.4,directionalLights[0].color.g)
                     *smoothstep(-.08,.53,faceSun);
        float shine=hot*mix(.083,-.081,washed);
        float returnDust=powder*(shine+(.443+.145*washed)*(1.-hot));
        // At low incidence the sunlit side of a roll screens the
        // opposite bank and the pan. Keep the effect on the actual
        // section of the roll and include the direction of the sun.
        float edgeLight=cover?smoothstep(-.35,.39,sin(vRoll.x)*sideSun):.0;
        float crossShade=cover?mix(-.72,.57,edgeLight):-.413;
        float deepGroove=powder*1.73*(1.-hot)*mix(.86,1.06,washed);
        float slopeGain=returnDust+deepGroove*crossShade;
        float transverse=smoothstep(.13,.68,abs(lateral));
        float beam=smoothstep(.47,.84,faceSun);
        // A roll only screens the opposing bank when light reaches
        // over the crest and the observer sees both banks.
        float weight=beam*transverse;
        float collected=mix(shine*powder,slopeGain,weight);
        float litBank=smoothstep(.04,.5,dot(toward,normalize(vNormal)));
        float room=mix(1.12,.81,litBank);
        clay*=max(.31,1.+min(collected,room));
        clay*=1.-powder*hot*(1.-washed)*.038*(cover?-.34:1.19);
        #endif
        float fill=sheltered*crossFace*openTile*(.14+.86*smoothstep(.007,.024,footprint));
        clay*=1.+fill*(cover?-.162:.213);
        float clearRunnel=.255*washed*oblique*openTile*(1.-lipView)*(1.-glare);
        clay*=1.+clearRunnel*(cover?.53:-.36);
        // At a low angle the rolls hide the pan edges first.
        float rims=openTile*rollOcclusion;
        float catchSky=.023*rims*oblique*(1.-washed);
        float scour=.054*rims*crossFace*(1.-washed);
        clay*=1.+scour*(cover?.46:-.64)+catchSky*(cover?.30:1.7);
        lapRise*=1.-openTile*(.34+.45*washed);
      }
      diffuseColor.rgb=diffuse*max(vec3(.025),clay);
    `).replace('#include <color_fragment>',`
      // The baked occlusion on some broad pans varies from 112 to 255
      // between neighbouring stations. Recover the contact envelope per
      // fragment so it no longer follows the diagonals of those triangles.
      vec3 ceramicBody=diffuseColor.rgb;
      #include <color_fragment>
      float hipShade=toHip*(.59+.37*stainEdge);
      float atRoot=1.-smoothstep(.0,.58,run+.044*rain);
      float rollBase=smoothstep(.76,.998,abs(rollX));
      float contact=cover ? 1.005-.21*rollBase : .87-.24*shoulder;
      contact=mix(contact,.964,pointing);
      if(!cover)contact*=1.-.11*channel*(1.-smoothstep(.02,.19,abs(acrossLane)));
      contact*=(1.-.28*hipShade)*(1.-.236*atRoot);
      // Along the lifted tips, baked corner values alternate between
      // dark and light on opposite vertices of a single long roll.
      float wing=smoothstep(.62,.96,abs(p.x)/(.41421356*p.z));
      float replaceAO=cover?.61+.23*wing:.68+.15*wing;
      diffuseColor.rgb=mix(diffuseColor.rgb,ceramicBody*contact,
                           replaceAO*(1.-.48*farView));
      #if NUM_DIR_LIGHTS > 0
      if(p.y<13.){
        // A raking ray and a view from the other side of a roll
        // favour the shaded face, especially on the lower worn lip.
        float opposed=max(0.,-lateral*dot(directionalLights[0].direction,vAcross));
        float acrossShade=smoothstep(.07,.46,opposed);
        diffuseColor.rgb*=1.-acrossShade*mix(.198,.238,washed)*smoothstep(.06,.24,toLip);
      }
      #endif
      float collarMask=cover?0.:.89*(1.-smoothstep(.165,.26,toLip));
      if(collarMask>0.){
        ${panCollar}
      }
    `).replace('#include <roughnessmap_fragment>',`
      #include <roughnessmap_fragment>
      // Break the polished streak on each crown at the overlap. The
      // channel bottom has a duller streak where the water pools.
      float polish=cover?.076*crown*lapMask*(1.+.54*rain):
                         -.055*channel*(1.-smoothstep(.05,.30,abs(acrossLane)));
      roughnessFactor=clamp(roughnessFactor+.07*patina-.05*waterline+.06*farView-.057*washed*crown+.037*washed*channel
                             +.105*bloom+.064*silt+.06*lapMask*fire-polish
                             +.095*frost+.097*pocks+.071*trough+.057*salt
                             +.062*toHip-.049*wetJoint+.062*lipWall+.083*deposits
                             +.065*wash+.098*pointing,.69,.975);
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
      normal=normalize(roundN+reliefN*(1.-.45*grazing)*(1.-.65*pointing));
      // Roll the normal across each lap without adding geometric rings.
      vec3 downRoof=normalize(cross(vAcross,slopeN))*faceDirection;
      vec3 tooth=mat3(viewMatrix)*vec3(grit,pores,-grit);
      normal=normalize(normal+downRoof*(lapRise+pitSlope.y)+vAcross*pitSlope.x*faceDirection
                       +.145*tooth*focused*(1.-grazing));
      float across=dot(normal,vAcross);
      normal=normalize(normal-vAcross*(across*.80*farView));
      if(collarMask>0.){
        vec3 collarAxis=cross(vAcross,mat3(viewMatrix)*vec3(0.,1.,0.));
        ${collarNormal}
      }
    `).replace('#include <lights_fragment_end>',`
      #include <lights_fragment_end>
      if(p.y<13.){
        // Loss of contrast on the sunlit apron at a low viewing angle.
        float glint=sunFace*(1.-glare)*lipView*(1.-smoothstep(.055,.116,footprint))*smoothstep(.085,.33,toLip);
        float bounce=glint*mix(cover?.53:5.67,cover?.43:2.61,washed);
        float scatter=smoothstep(.18,.41,glint);
        reflectedLight.directDiffuse*=1.+bounce*(1.+.32*scatter*(cover?.36:1.));
        // Limit only the extra return from a grazing sky, using
        // the diffuse response after the local eave has cut the sky.
        vec3 lit=reflectedLight.directDiffuse+reflectedLight.indirectDiffuse*skyCut;
        float incoming=dot(lit,vec3(.2126,.7152,.0722));
        // Scatter into a dull flank as the neighbouring crown lights
        // up. Do not double a hot crest or fill the black contact.
        float peak=max(lit.g,max(lit.r,lit.b));
        float room=max(0.,.952+.077*raking-peak);
        float litFactor=dot(reflectedLight.directDiffuse,vec3(.2126,.7152,.0722));
        float facet=min(1.,litFactor/max(.02,incoming));
        returnRoll+=clearBank+facet*rimReturn;
        float collect=returnRoll*room/max(.002,room+returnRoll*peak);
        collect*=mix(smoothstep(.055,.235,incoming),smoothstep(.009,.039,incoming),raking);
        float energy=incoming*(1.+returnGain);
        float limit=.438*smoothstep(.367,.974,energy);
        float extra=returnGain-limit*max(0.,returnGain);
        extra+=collect*max(0.,1.-max(0.,returnGain));
        reflectedLight.directDiffuse*=1.+extra;
        reflectedLight.indirectDiffuse*=1.+extra;
      }
      reflectedLight.indirectDiffuse*=skyCut;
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
        diffuseColor.rgb=shade*mix(diffuseColor.rgb,base,.92);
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
