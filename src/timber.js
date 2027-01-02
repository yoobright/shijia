import {restoreShelter,W,H,D} from './shelter.js'
import {turnedMember} from './wood-turns.js'
import {strapJoints} from './window-tie.js'
import {weatherField} from './weather.js'
import {dripShadow,bindEaves} from './lip.js'
import cells from './timber-bounds.json' with {type:'json'}
import {Data3DTexture,LinearFilter,RedFormat,ShaderChunk} from 'three'

// Ten local volumes share one byte per probe. Coordinates always refer to
// the unrotated bay, so streaming, storey separation and orbiting all use
// the same light field. The smaller model has identical object coordinates.
function volume(bytes,w,h,d){
  const t=new Data3DTexture(bytes,w,h,d)
  t.format=RedFormat
  t.minFilter=t.magFilter=LinearFilter
  t.needsUpdate=true
  return t
}
const enclosedStorey={value:1}
export function timberEnclosure(value){enclosedStorey.value=value}
const diffuseSky={value:0}
export function timberSky(cloud){diffuseSky.value=cloud}
const field={value:volume(new Uint8Array([117]),1,1,1)}
export const shelterTexture=()=>field.value.image.width===W?field.value:null
export async function loadTimberLight(unpack){
  try{
    const bytes=await unpack(typeof SHELTER_URL==='undefined'?'assets/timber-light.bin.gz':SHELTER_URL)
    const data=restoreShelter(new Uint8Array(bytes))
    const prior=field.value
    field.value=volume(data,W,H*5,D*2)
    prior.dispose()
  }catch{
    // The placeholder leaves a neutral sky response and the original contact colours.
  }
}

// Half width, floor, ceiling, inner/outer limits in model metres. Each
// level occupies a padded cell so trilinear interpolation never crosses it.
// Select the first ceiling above a point. In a gap or below the
// lowest volume the lower gap is nonpositive; above the last volume
// the upper one is nonpositive. Both return the unmodified room light.
const boxes={value:new Float32Array(cells.flatMap(([,low,high,z,end])=>[low,high,z,end]))}
const frames={value:new Float32Array(cells.flatMap(([x,low],i)=>
  [Math.max(low,cells[i-1]?.[2]??low),x,i%5,Math.floor(i/5)]))}
const ceilings=cells.slice(0,-1).map(([,,h])=>h.toFixed(3))
const locate=ceilings.map(h=>`(1.-step(p.y,${h}))`).join('+')
const vary='varying vec3 vTimberNormal;\n'
const sample=`
  uniform highp sampler3D shelter;
  uniform vec4 timberBoxes[${cells.length}], timberFrames[${cells.length}];
  uniform float diffuseSky,enclosedStorey;
  uniform vec4 eavePieces;
  float timberLight(vec3 p,vec3 n,float tone,vec3 eye,vec2 sunLocal,out float well,out float upperSky) {
    // Four upper chambers seen through the lattice. Their joists continue
    // well behind the sampled eave volumes, where the sky is occluded.
    well=1.;upperSky=0.;
    float room=1.;
    // First-storey clerestory. A ray entering the west grille reaches
    // the far timber 4.44 m behind the facade, below the first gallery.
    // Limit the return in the whole octagon. Opening a section or lifting
    // the gallery exposes the joists to light again.
    if(p.y>11.8&&p.y<17.1){
      vec2 span=abs(p.xz);
      float depth=11.5375-max(max(span.x,span.y),.70710678*(span.x+span.y));
      float chamber=smoothstep(.42,3.68,depth)*smoothstep(11.8,12.56,p.y)*
        (1.-smoothstep(16.55,17.1,p.y));
      vec2 eyeXZ=abs(cameraPosition.xz);
      float outside=smoothstep(9.4,11.42,max(max(eyeXZ.x,eyeXZ.y),.70710678*(eyeXZ.x+eyeXZ.y)));
      well-=.811*chamber*enclosedStorey*outside;
    }
    if(p.y>18.){
      float wall=p.y<25.?11.16:p.y<33.?10.73:p.y<41.?10.25:9.71;
      float inside=wall-p.z;
      room=mix(1.,.19,smoothstep(.46,2.22,inside));
      // At close inspection of the inner ring the old low-access
      // corners were multiplied by the distant room shadow a second
      // time. Adapt only the diffuse return, away from the windows.
      // Leave the albedo, the sun shadow and the exterior views alone.
      float closeView=1.-smoothstep(9.,100.,dot(eye,eye));
      float inner=closeView*smoothstep(2.20,3.30,inside);
      room=mix(room,1.+1.35*(1.-smoothstep(.025,.18,tone)),inner);
    }
    int band=int(${locate});
    vec4 box=timberBoxes[band],frame=timberFrames[band];
    float startY=frame.x,halfWidth=frame.y;
    vec2 cell=frame.zw;
    // Preserve the original coordinates of the samples, but start blending
    // at the visible edge of the band, even where the padded cells overlap.
    float lower=(p.y-startY)*.28/(box.x+.28-startY);
    vec4 gap = vec4(lower,box.y-p.y,p.z-box.z,box.w-p.z);
    float edge = min(min(gap.x,gap.y),min(gap.z,gap.w));
    if (edge<=0.) return room;
    vec3 pos=p+.085*n;
    vec3 uv=vec3(.5+pos.x/(2.*halfWidth),(pos.y-box.x)/(box.y-box.x),(pos.z-box.z)/(box.w-box.z));
    vec3 padding=.51/vec3(${W}.,${H}.,${D}.);
    uv=clamp(uv,padding,1.-padding);
    uv.yz=(uv.yz+cell)/vec2(5.,2.);
    float access=texture(shelter,uv).r;
    float ambient=.252+.77*smoothstep(.244,.767,access);
    // The older vertex contact term already darkens joints strongly.
    ambient+=.23*(1.-smoothstep(.09,.40,tone))*(1.-ambient);
    // Skylight scattered by cloud cover reaches farther into an open bay.
    ambient=mix(ambient,1.,.26*diffuseSky);
    // Light reflected by the roof immediately below a balcony reaches
    // the exposed arms. The joints inboard still see little of that roof.
    float outward=max(0.,n.z);
    float balcony=step(16.,p.y)*float(1-(band&1));
    float reflected=smoothstep(.11,.58,access)*(.22+.78*outward);
    ambient+=reflected*(.22+.40*balcony)*(.65+.35*diffuseSky);
    ambient*=1.+.19*outward*outward*smoothstep(.21,.5,access);
    float blend=smoothstep(0.,.28,edge);
    // Distance beneath the boards matters even for two openings with
    // the same local visibility. Behind an arm the sky is mostly cut off,
    // while the roof below still lights its projecting underside. Use
    // the same surface point on either side of a rolled edge. The 85 mm
    // normal bias is only for the fine probe, not the broad return.
    // Over a hip a member can project beyond its own face. Use the
    // nearer opening across the mitre to measure its effective depth.
    float face=max(p.z,.70710678*(abs(p.x)+p.z));
    vec2 bay=(vec2(p.y,face)-box.xz)/(box.yw-box.xz);
    float recess=bay.x+.51*(.5-bay.y);
    float enclosure=bay.x+.78*(.48-bay.y);
    float rear=smoothstep(.398,.645,enclosure);
    float deck=smoothstep(.46,.597,recess);
    // An open deck returns light from the slope below. Keep the
    // local pocket and the deck shadow from blocking it twice.
    float reflectedTile=step(3.,float(band))*balcony*smoothstep(.284,.41,bay.y)*(1.-smoothstep(.48,.64,bay.y));
    float hidden=mix(.601*rear,(.748-.162*reflectedTile)*deck,balcony);
    // The narrow gap behind paired heads sees only the adjacent wood.
    float enclosed=1.-smoothstep(.12,.39,access);
    well*=1.-step(1.,float(band))*blend*max(.53*enclosed,
      hidden*(1.-.34*smoothstep(.35,.64,access)));
    float pocket=balcony*blend*smoothstep(.26,.41,bay.x)*(1.-smoothstep(.413,.51,bay.y));
    // The first gallery opens directly onto the broader skirt below.
    // Its rear joists receive diffuse light from the lower slope.
    float coverage=band==2?.147:.395;
    well*=1.-coverage*pocket*(1.-.49*smoothstep(.19,.86,-n.y))*(1.-.46*reflectedTile);
    // On the second storey the paired corner arms cover a second layer
    // of beams. A projecting arm sees the court where the trapped
    // upright against the wall sees only the adjoining timbers. Keep
    // the downward-facing cheek open to the reflection from below.
    if(band==3){
      // The arm from the neighbouring eave screens only the return.
      // Along the straight facade the same beam still sees the court.
      float hipDistance=abs(.92387953*abs(p.x)-.38268343*p.z);
      float crossing=1.-smoothstep(.80,1.57,hipDistance);
      float inner=smoothstep(.505,.618,enclosure);
      float trap=smoothstep(.28,.434,bay.x)*(1.-smoothstep(.51,.63,bay.y));
      float closed=inner*trap*(1.-smoothstep(.52,.675,access));
      float upright=1.-smoothstep(.05,.63,-n.y);
      float head=smoothstep(.473,.555,bay.x);
      float beam=.17+.58*head+.5*outward;
      float local=mix(.42,1.,smoothstep(.250,.335,access));
      // A downward face receives a small return from the sloping tiles.
      well*=1.-crossing*blend*closed*local*mix(-.164,min(.731,beam),upright);
      // Second-eave hip. Measure from the corner-post axis at the
      // foot of this set. Behind the first rolled end the crossing
      // screens the lower roof. The block above has a separate bevel.
      vec2 axis=vec2(.38268343*sign(p.x),.92387953);
      float run=dot(p.xz,axis)-11.94636;
      float headY=p.y-21.272;
      float exposed=smoothstep(1.944,2.077,run);
      float shoulder=smoothstep(1.682,1.823,run)*(1.-smoothstep(2.36,2.45,run));
      float under=smoothstep(.13,.95,-n.y);
      vec2 across=vec2(axis.y,-axis.x);
      // The two sides see different parts of the slope. A cloudy
      // sky reduces this directional difference at the same point.
      float sideLight=dot(sunLocal,across)*sign(dot(p.xz,across));
      float lit=clamp(.256+1.076*diffuseSky+1.315*(1.-diffuseSky)*sideLight,-.185,1.);
      float rolled=(1.-smoothstep(.052,.151,abs(headY-1.206)))*
        smoothstep(.056,.194,hipDistance)*(1.-smoothstep(.36,.539,hipDistance));
      float lip=(1.-smoothstep(.055,.120,abs(headY-1.661)))*
        smoothstep(.428,.576,hipDistance)*(1.-smoothstep(.759,.835,hipDistance));
      float bed=(1.-smoothstep(.028,.076,abs(headY-1.445)))*
        smoothstep(.283,.42,hipDistance)*(1.-smoothstep(.561,.623,hipDistance));
      float outer=mix(-.414,lit,exposed);
      float faceReturn=mix(.724,2.48,diffuseSky);
      float slope=bed*(1.-upright)*(.656-.169*exposed);
      float bounce=under*(rolled*outer+lip*lit*faceReturn)+slope;
      well*=1.+shoulder*blend*(bounce-.195*upright*rolled*lit);
    }
    // The roof boards see the courtyard through the spaces between
    // rafters. At the same depth the vertical faces of adjacent shafts
    // screen one another. Both still receive the direct sun separately.
    // Fourth hip. The two 178 mm arms cross the wall planes at
    // r=10.2255. Local heights above the plate at 38.745 m are
    // 210 mm (free underside) and 910–1190 mm (upper arm).
    // Confine the returned sky to the length of the upper arm.
    if(band==7 && p.y<40. && p.y>38.9){
      float nearR=p.z-10.2255;
      float farR=.70710678*(abs(p.x)+p.z)-10.2255;
      float dr=max(nearR,farR);
      float slot=abs(nearR)<abs(farR)?nearR:farR;
      float down=smoothstep(.78,.994,-n.y);
      float hip=abs(.92387953*abs(p.x)-.38268343*p.z);
      float bed=(1.-smoothstep(.089,.119,abs(slot)))*(1.-smoothstep(1.87,2.06,hip));
      float low=1.-smoothstep(.013,.044,abs(p.y-38.955));
      float high=1.-smoothstep(.132,.188,abs(p.y-39.782));
      float sealed=1.-smoothstep(-.007,.046,slot);
      float crossing=smoothstep(.02,.14,dr)*(1.-smoothstep(.61,1.23,dr));
      // The inner wall, grille and beams return light to the soffit.
      // Approximate their shared orientation, never light the underside
      // with a direct ray or rotate the stain with the camera.
      float wing=step(nearR,farR);
      vec2 arm=mix(vec2(0.,1.),vec2(.70710678),wing);
      arm.x*=sign(p.x);
      float facing=dot(arm,sunLocal);
      float returnLight=.128+.77*smoothstep(.205,.543,facing);
      well*=1.+bed*(high*mix(.954*crossing,returnLight,down)-down*low*sealed*.518);
      // Standing cheeks see more of the *adjacent* side of the court.
      // Weigh the two pitches equally where the diagonal timber crosses.
      float other=dot(vec2(.70710678*sign(p.x),1.70710678)-arm,sunLocal);
      float balance=clamp(3.1*(facing-other),-1.,1.);
      float flare=smoothstep(.73,1.16,hip);
      // Mid-level shoulder and short return above the corner seat.
      float middle=1.-smoothstep(.131,.196,abs(p.y-39.448));
      float outer=mix(.15,1.,flare)*middle;
      float upright=1.-smoothstep(.32,.87,abs(n.y));
      float transfer=.143*(middle+high);
      float tip=smoothstep(.38,1.23,hip);
      float total=middle*(.1243+.07*tip)+high*mix(.136,.067,down);
      float trim=outer*.206;
      well*=1.+bed*upright*(total+balance*transfer-trim);
    }
    float eave=blend*(1.-balcony)*smoothstep(.29,.53,bay.x);
    float bottom=smoothstep(.06,.61,-n.y);
    float lip=smoothstep(.59,.92,bay.y);
    float boards=eave*eavePieces.x*(.21+.57*bottom)*(1.-.69*lip);
    well=mix(well,.92,boards);
    ambient+=boards*(.51+.33*smoothstep(.03,.36,access))*(1.-ambient);
    float rafters=eavePieces.y*eave*(.62+.38*smoothstep(.12,.58,bay.y));
    float reveal=eavePieces.z*eave*smoothstep(.39,.85,bay.y);
    ambient*=1.-rafters*(.54-.22*bottom)-.39*reveal;

    // Third and fourth eaves share similar flying rafter beds.
    // Keep the deep inter-joist slot screened from the zenith. A
    // projected bracket looks down on a larger patch of the court.
    if(band==5||band==7){
      float cornerWell=well;
      // Blend the sky directions of adjacent faces across the hip.
      float ridge=.92387953*abs(p.x)-.38268343*p.z;
      float acrossHip=smoothstep(-1.52,1.52,ridge);
      float nearSun=mix(sunLocal.y,.70710678*(sunLocal.y+sign(p.x)*sunLocal.x),acrossHip);
      float sunward=smoothstep(.28,.76,nearSun);
      float across=length(sunLocal);
      float fourth=float(band==7);
      float lee=(1.-smoothstep(.055,.55,nearSun))*smoothstep(.23,.78,across);
      float zenith=1.-smoothstep(.08,.24,access);
      float lip=smoothstep(.50,.741,bay.y);
      float reveal=smoothstep(.236,.412,bay.y)*(1.-smoothstep(.51,.66,bay.y));
      float fall=smoothstep(.37,.51,bay.x)*(1.-smoothstep(.65,.765,bay.x));
      // bay.x is height between the two eave datums, bay.y depth
      // towards the eave. Use the same zones for all eight faces.
      float upper=smoothstep(.56,.685,bay.x);
      float spill=.45+.55*smoothstep(.04,.49,access);
      float skyBand=1.-smoothstep(.15,.70,abs(nearSun));
      float stepLight=lip*.734*mix(.27+.58*fourth,1.,sunward);
      stepLight+=lip*skyBand*(.938+.188*fourth);
      stepLight*=mix(.42,1.,smoothstep(.144,.64,across));
      stepLight*=1.+1.31*zenith;
      // The downward boarding edge still sees the outer court.
      stepLight+=eavePieces.w*lip*(.5108+.7232*lee+.3164*fourth);

      float bottomLit=smoothstep(.0,.77,-n.y);
      float trim=(1.-.719*zenith)*(.911+.089*bottomLit);
      float bracket=reveal*fall;
      float bars=3.61*spill*(1.-.94*upper)*(1.+.904*fourth);
      bars*=1.+.52*skyBand*(1.-upper);
      bars+=.78*(1.-upper)*(1.+.41*fourth);
      float curved=2.254*(.12+.88*upper)*(1.+.13*fourth)*(1.-.518*skyBand);
      float returnTile=trim*bracket*(mix(.046,1.,lee)*bars+lee*curved);
      returnTile*=mix(.74,1.224,fourth)*(1.-.123*skyBand);
      upperSky=min(1.,blend*(.89*lip+bracket))*(.6+.4*lee)*smoothstep(.13,.76,across);
      // The leading edge sees the slope below, while each pocket
      // behind the purlin sees little more than the adjacent timber.
      float uphill=smoothstep(.446,.63,bay.y)*smoothstep(.435,.58,bay.x);
      float roofSlot=smoothstep(.44,.591,bay.y);
      float sideGap=1.-smoothstep(.0,1.60,abs(ridge));
      float deepGap=1.-smoothstep(.02,.25,access);
      returnTile*=(1.-uphill)*(1.-sideGap*.61)*(1.+.19*skyBand+.156*deepGap);
      // Across an inter-rafter pocket the soffit sees two
      // dark cheeks on either side. Its open solid angle is far
      // smaller than at the lower edge of either cheek.
      float pocketFace=roofSlot*smoothstep(.32,.54,bay.x);
      float boarding=eavePieces.x*pocketFace;
      float endGrain=step(.5,eavePieces.z+eavePieces.w);
      float ceiling=sunward*.173*reveal*upper;
      stepLight*=mix(1.,.94,pocketFace*(1.-endGrain));
      // Trapped between adjacent bracket sets, a vertical
      // cheek sees only part of the sky above the edge.
      float rim=.78+.22*sunward;
      float grazing=1.-smoothstep(-.51,.0,nearSun);
      stepLight+=lip*(.14+.49*skyBand)*(1.-grazing);
      stepLight*=1.-.19*uphill*(1.-boarding);
      float purlin=upper*bracket*(1.-roofSlot)*(1.-.67*bottomLit);
      returnTile+=mix(2.68,1.84,fourth)*lee*purlin*(.70+.59*zenith);
      returnTile*=1.-.83*rim*max(0.,nearSun)*(1.-sunward)*(1.-upper);
      returnTile*=1.-.93*boarding;
      well*=1.-.159*blend*boarding;
      well*=max(.24,1.+blend*(stepLight-ceiling));
      // Limit overlapping returns where the timber sees both courts.
      float ceilingGain=(2.43+.95*fourth)*trim;
      well+=blend*min(well*returnTile,ceilingGain);
      upperSky*=1.-.33*bracket*bottomLit;
      // The crossed arms, overhanging the joins of two roofs, already
      // have their own fill term. Keep the broad return off these arms.
      float straight=smoothstep(1.27,2.23,abs(ridge));
      // When the sun lies beyond the adjacent return, rafters see the
      // sky but the pockets below see the shaded roof and the gallery.
      float crossLight=max(0.,across*across-nearSun*nearSun);
      float oblique=smoothstep(.27,.602,-nearSun)*smoothstep(.104,.291,crossLight);
      float cut=oblique*bracket;
      float shade=mix(.96+.32*fourth,.451+.081*fourth,upper);
      well=mix(well,cornerWell*shade,cut*.984);

      // The open return on the opposite pitch reaches the lower
      // brackets. It disappears in front of a vertical roof cheek.
      // When the cross component dominates, the return washes
      // over the flank of the hip, missing the middle of the bay.
      float axial=nearSun*nearSun-crossLight;
      float lightCourt=smoothstep(.19,.57,nearSun)*smoothstep(.034,.194,crossLight)
                       *smoothstep(-.193,.173,axial);
      well*=1.+mix(.76,.94,fourth)*lightCourt*bracket*(1.-.84*upper);
      // Under back light the opening between the eave and gallery
      // admits diffuse light at the foot of the arm. A flat upright
      // cheek sees less of that opening than its underside.
      float deepFace=smoothstep(.48,.76,-nearSun)*(1.-oblique)*bracket;
      float shoulder=1.-smoothstep(.14,.544,abs(n.y));
      float plane=1.-.21*shoulder;
      float foot=mix(1.24,1.64,fourth);
      float courtFace=mix(foot,mix(.94,.703,fourth),upper);
      well*=mix(1.,courtFace*plane,deepFace);
      // Both the deep pocket and the gallery cut out a portion of
      // the blue sky. Preserve the low warm reflection on the edge.
      float exchange=smoothstep(.25,.68,-nearSun);
      float opening=mix(.53,.28,exchange);
      upperSky*=mix(.56,.89,upper*opening+lip*.5);
      upperSky*=(1.-.51*cut)*(1.-exchange*cut*.61);
      upperSky*=1.-mix(.12,.385,fourth)*exchange*bracket;
      well=mix(cornerWell,well,straight);
      // Side illumination enters the upper part of the opening
      // even when the sun is just tangent to the facade.
      float grazingSky=skyBand*fourth*smoothstep(.28,.70,across);
      float skyWindow=max(exchange,.80*grazingSky)*bracket*(1.-.76*cut);
      upperSky=clamp(upperSky+mix(.36,.68,fourth)*skyWindow*(upper-.31),0.,.927)*straight;
      // A vertical face close to the sky sees the opening. Farther back
      // the slats cut off the same arc of sky on both sides.
      float shield=eavePieces.x*(1.-.58*bottomLit);
      float openEdge=smoothstep(.48,.71,bay.y)*(1.-shield*1.4);
      well*=1.+mix(.022,.073,fourth)*straight*exchange*blend*(openEdge+.44*skyWindow*upper);
      // At the third eave the inner faces stand at 10.71–10.74 m.
      // The next beam projects to 11.488 m at 31.25 m and shelters
      // both the wall line and its own face under the upper members.
      // Only narrow the court aperture behind each overhang. Keep
      // the open undersides, reflected tile light at the nose and the
      // sun's shadow separate from the wood colour.
      if(band==5){
        float stepOut=smoothstep(31.08,31.25,p.y);
        float depth=10.74+.748*stepOut-face;
        float back=smoothstep(-.30,.01,depth)*smoothstep(30.42,30.90,p.y);
        float cheek=1.-smoothstep(.21,.72,abs(n.y));
        float slot=1.-smoothstep(31.54,31.76,p.y);
        well*=1.-.31*back*slot*cheek*blend*(1.-.38*diffuseSky);
      }
      // At the fourth eave the lower cross arms are screened by the
      // tier above. Only the front roll projects toward the bright slope.
      if(band==7){
        float cheek=smoothstep(.61,.96,abs(n.x))*(1.-smoothstep(.25,.70,abs(n.y)));
        float lowerArm=smoothstep(.315,.390,bay.x)*(1.-smoothstep(.47,.533,bay.x));
        float under=smoothstep(.176,.30,bay.y)*(1.-smoothstep(.447,.566,bay.y));
        float deepArm=lowerArm*under*straight*blend*mix(.94,1.,cheek);
        float relief=mix(.46,.695,bottomLit);
        float reflectance=mix(relief,.479,cheek)+.176*smoothstep(.21,.62,access);
        well=mix(well,cornerWell*reflectance,deepArm);
        upperSky*=1.-deepArm;
        // The first diagonal arm folds back toward the bearing below
        // it. On the 178 mm stock the inner underside sees the dark
        // block and the two crossing arms, not the same patch of roof
        // as the free roll at +659.5 mm. Use the diagonal seat, not
        // the two wall planes, so the flanking bright lips stay clear.
        float run=dot(vec2(abs(p.x),p.z),vec2(.38268343,.92387953))-10.2255/.92387953;
        float fold=1.-smoothstep(.446,.616,run);
        float axis=1.-smoothstep(.066,.110,abs(ridge));
        float seat=1.-smoothstep(.030,.090,abs(p.y-38.955));
        float undercut=smoothstep(.50,.93,-n.y)*smoothstep(.250,.322,run);
        well*=1.-.56*fold*axis*seat*undercut*blend;
      }
    }
    return min(room,mix(1.,ambient,blend));
  }
`

// The hemisphere and the unshadowed bounce can reach only the visible
// part of the sky. The sun has its own shadow map, including at low angles.
const directional='getDirectionalLightInfo( directionalLight, directLight );'
const lighting=ShaderChunk.lights_fragment_begin.replace(directional,`
  ${directional}
  #if UNROLLED_LOOP_INDEX >= NUM_DIR_LIGHT_SHADOWS
    directLight.color *= bounced;
  #endif
`)
// The court is a broad secondary source. Keep its diffuse return,
// but do not reproduce a second sharp image of the sun on old paint.
// The shadow-casting directional light is evaluated at full strength.
const timberLighting=lighting.replace('directLight.color *= bounced;',`
  directLight.color *= bounced;
  #if NUM_DIR_LIGHT_SHADOWS > 0
    if(bracketWood){
      float scatter=.82-.20*binder;
      // The court is an extended diffuse source below the roof.
      // Integrate a broad lobe across the cheek as it turns away from
      // the centre of the court. The small specular response stays
      // directional. A closed mortise retains its contact attenuation.
      float cosine=dot(geometryNormal,directLight.direction);
      float court=max(.0,.29+.71*cosine);
      reflectedLight.directDiffuse+=scatter*court*
        directLight.color*BRDF_Lambert(material.diffuseColor);
      directLight.color*=1.-scatter;
    }
  #endif
`)
// Local elevations of the junction between each architrave and the
// bearing board. The outer ring of posts stops below the projecting board.
const paintJoint=`
  vec3 pt=vLocalPoint;
  if(pt.z>9.2){
    // Elevation, depth of the beam face in section, outer plane along Z.
    vec3 joint=pt.y<10.?vec3(7.842,.350,15.068):pt.y<15.?vec3(12.361,.360,11.623):
      pt.y<24.?vec3(21.102,.350,11.122):pt.y<32.?vec3(29.864,.330,10.743):
      pt.y<41.?vec3(38.575,.325,10.311):vec3(46.313,.320,9.723);
    float gap=joint.x-pt.y;
    float seam=1.-smoothstep(.0,.063,abs(gap));
    // A round post rises in front of the beam into the same height band.
    // Fade out the board response before the curved post surface.
    float column=smoothstep(.002,.085,pt.z-joint.z);
    float beam=(1.-smoothstep(joint.y-.012,joint.y+.072,gap))*
               (1.-column*smoothstep(-.083,.032,gap));
    seam*=1.-.94*column;
    float neck=1.-smoothstep(.0,.37,max(0.,gap));
    vec3 oldPost=pt.y>17.8?vec3(.955,.905,.939)*(1.-.15*neck):vec3(1.);
    diffuseColor.rgb*=mix(oldPost,vec3(1.055,1.07,1.10),beam)*(1.-.35*seam);
  }
`
// The square flying rafters are sun-bleached. The round ends behind
// them are darker, often with an open check around the heart. Keep the
// existing end-grain map, which offsets the pith separately on each cut.
const eaveCuts=`
  #include <map_fragment>
  vec3 tipNormal=normalize(vTimberNormal);
  vec2 place=vTowerPoint.xz+vLocalPoint.y*vec2(.36,.05);
  float wear=stain(place*4.3);
  // The exposed ends in one repair run share a weather history.
  // Preserve the pith of each short cut separately.
  float run=stain(.96*place+.21*vLocalPoint.y);
  wear=.90*wear+.67*run;
  if(fascia&&vLocalPoint.y>=11.){
    float contact=dripContact(vLocalPoint,vTowerPoint.xz,.0245);
    float face=smoothstep(.64,.94,tipNormal.z);
    float rub=stain(vec2(vLocalPoint.x*9.,vLocalPoint.y*84.)+place);
    vec3 wood=diffuseColor.rgb;
    float faded=smoothstep(.12,.61,wear+.68*rub);
    wood=mix(wood,vec3(.17,.115,.084),faded*.35);
    diffuseColor.rgb=mix(diffuseColor.rgb,wood*(.72+.25*wear+.23*rub-.37*contact),face);
  }else if(!fascia&&abs(tipNormal.x)<.38245){
    // The sloped round ends have a downward component, the square
    // cuts are vertical. Exclude the hip beam at sin(pi/8).
    float lower=step(.10,-tipNormal.y);
    vec2 delta=(vMapUv-.47)*7.2;
    float pixel=max(fwidth(delta.x),fwidth(delta.y));
    float detail=1.-smoothstep(.10,.69,pixel);
    float radius=length(delta);
    float fibre,pore;
    stains(delta*vec2(8.,17.)+place,delta*29.+place,fibre,pore);
    float heart=1.-smoothstep(.06,.36,radius+.14*fibre+.12*wear);
    // Adjacent rafter cuts can have identical normals. Use the position
    // of the pith as well, so their radial checks do not repeat in unison.
    float mark=fract(vCutOrigin+lower*dot(tipNormal,vec3(67.32,21.7,113.41)));
    float angle=mark*6.283185;
    vec2 along=vec2(cos(angle),sin(angle));
    float split=abs(dot(delta,along)+.29*fibre+.16*wear);
    float check=(1.-smoothstep(.012,.065+.36*pixel,split))*smoothstep(-.3,.39,dot(delta,vec2(-along.y,along.x)));
    // Integrate hairline contrast over a pixel on the sloped round
    // cuts, where a view from below compresses just one axis.
    float footprint=fwidth(dot(delta,along));
    check*=(.24+.76*fract(mark*17.37))*min(1.,.062/max(.001,footprint));
    check*=1.-smoothstep(.74,1.08,radius+.09*fibre);
    float fray=smoothstep(.64,1.2,radius+.48*fibre);
    float loss=detail*(.26*fibre+.26*pore+.24*fray-.68*max(heart,check));
    vec3 aged=mix(vec3(1.10,.99,.91),vec3(.51,.38,.345),lower);
    // The porch cuts have a pale, fractured circumference. Apply
    // the brown core and worn fibres at one scale on the end itself.
    // Dimming the entire end grain here would also stain those edges.
    if(vLocalPoint.y<12.)aged=mix(aged,vec3(.91,.82,.75),lower);
    vec3 pigment=mix(vec3(.85,.80,.78),aged,detail);
    // Weather under the lip is correlated across nearby ends. Keep
    // short groups of fresh cuts amongst the darkened old timber.
    float original=smoothstep(-.55,.52,-.11-.74*run+wear*.19);
    float edgeColour=mix(1.,.45+.29*lower,original);
    diffuseColor.rgb*=pigment*edgeColour*max(.12,1.+.35*wear+loss*mix(.53,1.,lower));
  }
`
const woods=new Set(['timber','cedar','edge','under','dark','timber_wood31','cedar_wood32','puzuoUnder','timber_wood55','end','eave_red37','post','red'])
export function timberFinish(m){
  if(!m.vertexColors||!woods.has(m.name))return
  // End-grain caps catch light along the eave. Retain the baked joint shadows.
  if(m.name==='end')m.color.multiplyScalar(1.21)
  const turned=turnedMember(m)
  const bracket=m.userData.surface==='puzuo'
  const eave=m.name==='end'||m.name==='eave_red37'
  m.customProgramCacheKey=()=>turned?'timber-turn':eave?'timber-eave':'timber-natural'
  m.onBeforeCompile=shader=>{
    shader.uniforms.shelter=field
    shader.uniforms.timberBoxes=boxes
    shader.uniforms.timberFrames=frames
    shader.uniforms.diffuseSky=diffuseSky
    shader.uniforms.enclosedStorey=enclosedStorey
    shader.uniforms.eavePieces={value:['under','cedar','end','dark'].map(k=>Number(m.name===k))}
    // The weather field already carries the exact local vertex position.
    weatherField(shader)
    shader.vertexShader=vary+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      vTimberNormal=normal;
    `)
    if(eave){
      bindEaves(shader)
      const cut='varying float vCutOrigin;\n'
      shader.vertexShader=cut+shader.vertexShader.replace('#include <uv_vertex>',`
        #include <uv_vertex>
        vCutOrigin=0.;
        #ifdef USE_TANGENT
          vCutOrigin=1.73*(dot(position,tangent.xyz)-.44*uv.x);
        #endif
        #ifdef USE_INSTANCING
          vCutOrigin+=dot((mat3(modelMatrix)*instanceMatrix[2].xyz).xz,vec2(3.62,7.87));
        #endif
      `)
      shader.fragmentShader=cut+shader.fragmentShader
      shader.uniforms.fascia={value:m.name==='eave_red37'}
      shader.fragmentShader='#define PORCH_CUT\nuniform bool fascia;\n'+dripShadow+shader.fragmentShader.replace('#include <map_fragment>',eaveCuts)
    }else if(turned){
      shader.uniforms.bracketWood={value:bracket}
      shader.vertexShader='uniform bool bracketWood;\n'+shader.vertexShader
      shader.fragmentShader='uniform bool bracketWood;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
        #include <map_fragment>
        if(paintedWood){${paintJoint}}
      `)
    }else{
      shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
        #include <map_fragment>
        float jointShade=1.;
        #ifdef USE_MAP
        if(eavePieces.x>.5){
          vec3 p=vLocalPoint;
          float slope=1.13*vMapUv.y;
          float fp=max(.0002,fwidth(slope));
          vec2 roof=p.y<12.?vec2(9.035,17.785):p.y<18.?vec2(13.824,15.475):
                    p.y<26.?vec2(22.57,14.59):p.y<35.?vec2(31.321,13.775):
                    p.y<44.?vec2(39.603,12.995):vec2(47.205,12.34);
          float inside=roof.y-p.z;
          if(inside>-.33&&inside<2.38&&p.y>roof.x-.016&&p.y<roof.x+1.54&&vTimberNormal.y<-.53&&fp<.14){
            // Take the transverse plank spacing on the unrolled slope.
            // Several openings share the same stock. The line fades
            // with distance and where adjacent edges are tightly closed.
            // The near-straight lengths span several rafters. Allow
            // for the half bay at the centre of the low porch roof.
            float halfCount=roof.y>17.?25.5:roof.y>15.?23.:roof.y>14.?21.:
                            roof.y>13.?20.:roof.y>12.5?19.:18.;
            float span=(.41421356*roof.y-.305)/halfCount;
            float bay=p.x/span+(halfCount>25.?.5:0.);
            float shift=clamp((abs(bay)-halfCount+10.)*.1,0.,1.);
            bay+=shift*sign(bay)*inside*1.374;
            // Across the soffit, occlusion peaks along the rafter cheeks.
            // Keep the open strip between two successive centres.
            if(roof.x>30.&&roof.x<41.){
              float pocket=1.-smoothstep(.215,.437,abs(fract(bay+.5)-.5));
              float lower=smoothstep(1.12,1.86,inside);
              float strength=roof.x>37.?.535:.241;
              float spread=mix(.106,1.,pocket);
              diffuseColor.rgb*=1.-strength*spread*(1.-lower);
            }
            float origin=floor((bay+2.)*.20);
            float seed=origin+roof.x*4.01;
            float a=slope*5.86+fract(seed*.724);
            float index=floor(a+.5);
            vec2 cell=vec2(seed+index*5.7,2.02*index-seed);
            float move=textureLod(firingField,(cell*12.1+.5)/256.,0.).r-.5;
            float gap=textureLod(firingField,(cell*8.26+vec2(p.x*4.58,0.)+.5)/256.,0.).r-.5;
            float weather=textureLod(firingField,(vec2(p.x*2.11,42.7*slope)+seed+.5)/256.,0.).r-.5;
            float h=(a-index+.148*move)*.17065+.0037*weather;
            float width=.0076*(1.+.84*gap);
            float r=.5*fp+.003;
            float seam=clamp((min(h+r,width)-max(h-r,-width))/(2.*r),0.,1.);
            float occlusion=1.-smoothstep(.001,.034+.56*fp,abs(h));
            float rim=1.-smoothstep(.001,.022+.4*fp,abs(h-width-.021));
            // Wear and contact vary along a board. The same join
            // continues behind the rafter even where it has closed.
            float variation=textureLod(firingField,(vec2(12.15*index,p.x*3.68)+seed+.5)/256.,0.).r-.5;
            float lip=smoothstep(-.16,.21,variation+.32*gap);
            float opening=smoothstep(-.047,.175,gap-.21*move);
            float shade=(1.-.87*seam)*(1.-.904*occlusion)+1.81*lip*rim;
            float shoulder=1.-smoothstep(.031,.069,abs(h));
            shade*=1.+.68*variation*shoulder+.56*weather;
            float weight=(1.-smoothstep(.023,.09,fp))*(1.-smoothstep(1.76,2.37,inside));
            weight*=mix(.068,1.27,opening);
            weight*=1.-.54*smoothstep(1.02,1.77,inside);
            // Low sun reflecting from the gallery and outer lip
            // grazes the board arrises. A wide diffuse sky softens the
            // same relief. The seam itself stays on the same plank.
            float lightGain=.54;
            #if NUM_DIR_LIGHTS>0
            vec3 sun=inverseTransformDirection(directionalLights[0].direction,viewMatrix);
            vec2 outFace=vec2(dot(vTowerPoint.xz,vec2(p.z,-p.x)),dot(vTowerPoint.xz,p.xz))/dot(p.xz,p.xz);
            float f=dot(sun.xz,outFace);
            float direct=smoothstep(.18,1.67,directionalLights[0].color.g);
            lightGain=mix(lightGain,mix(.008,1.11,smoothstep(-.72,-.06,f))*(1.-.18*smoothstep(.58,.85,f)),direct);
            // A sunlit slope below the upper eaves acts as a broad
            // reflector. Its fill suppresses the narrow seam shadows.
            // With light along the wall the grazing rim remains visible.
            // Fade out this directional correction under a cloudy sky.
            float highReturn=direct*smoothstep(29.,47.,p.y);
            lightGain*=1.+highReturn*(.31-.75*smoothstep(.04,.58,f));
            // The top soffit receives a broad return from the fourth
            // roof. In bright sun it softens the joins between boards.
            if(roof.x>44.)lightGain*=1.08-.419*smoothstep(1.72,2.86,directionalLights[0].color.g);
            #endif
            weight=min(1.,weight*lightGain);
            jointShade=mix(1.,max(.041,shade*1.31),weight);
          }
        }
        #endif
      `)
    }
    shader.fragmentShader=vary+sample+shader.fragmentShader
      .replace('#include <lights_fragment_begin>',`
        float well,upperSky;
        // Express the solar direction in the local axes of each of
        // the eight rotated instances. The sky itself is shared.
        vec2 sunLocal=vec2(0.);
        #if defined(PORCH_CUT) || defined(EAVE_STOCK)
          bool atPorch=vLocalPoint.y>8.92&&vLocalPoint.y<10.31&&vLocalPoint.z>16.24;
        #else
          const bool atPorch=false;
        #endif
        #ifdef EAVE_STOCK
          // The nonzero bay id belongs to the infill above the rail.
          bool betweenHeads=crossRail&&vEavePart.y>.03&&vLocalPoint.y>=11.;
        #else
          const bool betweenHeads=false;
        #endif
        #if NUM_DIR_LIGHTS>0
        if(atPorch||betweenHeads||(vLocalPoint.y>29.1&&vLocalPoint.y<41.55)||
           (vLocalPoint.y>22.18&&vLocalPoint.y<23.14)){
          vec3 dir=inverseTransformDirection(directionalLights[0].direction,viewMatrix);
          vec2 rotated=vTowerPoint.xz/max(.01,dot(vLocalPoint.xz,vLocalPoint.xz));
          vec2 bay=vec2(dot(rotated,vLocalPoint.xz),dot(rotated,vec2(vLocalPoint.z,-vLocalPoint.x)));
          sunLocal=vec2(dot(bay,vec2(dir.x,-dir.z)),dot(bay,dir.zx))*smoothstep(.12,1.41,directionalLights[0].color.g);
        }
        #endif
        float openSky=timberLight(vLocalPoint,normalize(vTimberNormal),vColor.g,vViewPosition,sunLocal,well,upperSky);
        ${turned?'if(paintedWood)openSky=mix(1.,openSky,.58);else if(bracketWood)openSky=mix(openSky,skyWood.x,skyWood.y)*skyWood.z;':''}
        ${turned?`
        // Only the sheltered wood under an exposed lip loses this
        // portion of the broad sky. Direct sunlight uses the shadow map.
        if(paintedWood&&!capPlateWood && vLocalPoint.y>18.37 && vLocalPoint.y<20.78){
          vec2 face=.70710678*vec2(vTowerPoint.x-vTowerPoint.z,vTowerPoint.x+vTowerPoint.z);
          vec4 collar=vLocalPoint.y<19.5?${strapJoints.map(j=>'vec4('+j.map(x=>x.toFixed(5)).join(',')+')').join(':')};
          float run=abs(face.x)-collar.y;
          float depth=face.y-collar.z;
          float edge=abs(vLocalPoint.y-collar.x)-collar.w;
          if(abs(run)<.32&&abs(depth)<.34){
            float shoulder=smoothstep(.103,.169,abs(depth));
            float halfLight=1.-smoothstep(.0,.071,edge);
            float contact=1.-smoothstep(.0,.023,edge);
            openSky*=1.-shoulder*(.24*halfLight+.27*contact);
          }
        }`:''}
        openSky*=well;
        ${turned?`
        // At the porch and galleries, the probes and the court both
        // illuminate open stock. On the eaves the outer cheek still sees
        // some of that court. Fade their overlap as the face rolls under
        // the arm and sees only the roof below. Keep the direct shadow.
        if(bracketWood){
          float overlap=sharedReturn?1.:.68*(1.-smoothstep(.18,.81,-vTimberNormal.y));
          float excess=max(0.,openSky-.43);
          openSky-=overlap*(.41*excess)*smoothstep(.43,.93,openSky);
        }`:''}
        vec3 bounced=openSky*mix(vec3(.78,1.,1.32),vec3(1.),min(1.,openSky));
        #if NUM_HEMI_LIGHTS>0
        vec3 zenith=hemisphereLights[0].skyColor;
        vec3 court=hemisphereLights[0].groundColor;
        vec3 tint=clamp((zenith-court)/max(vec3(.07),court),vec3(-.54),vec3(.74));
        bounced*=vec3(1.)+(1.09+.133*upperSky)*upperSky*tint;
        #endif
        if(atPorch){
          // Court bounce reaches the exposed end of each flying rafter.
          // The board screens the rail, the shaft and the lower cut to
          // different degrees. These are light terms, not paint colours.
          float courtyard=smoothstep(-.71,.185,sunLocal.y);
          float forecourt=smoothstep(.16,.94,sunLocal.y);
          float porch=mix(.188,1.,courtyard);
          float fasciaReturn=.607*(.45+.55*courtyard)*mix(1.,.69,forecourt);
          float contact=smoothstep(16.67,17.20,vLocalPoint.z);
          float canopy=1.;
          #ifdef EAVE_STOCK
          if(crossRail)canopy=porch*(1.+.143*forecourt);
          else if(eavePieces.y>.5&&vEavePart.z>.5){
            float face=smoothstep(.36,.92,vTimberNormal.z);
            canopy=mix(porch,fasciaReturn,face);
          }else if(eavePieces.x>.5)canopy=.16+.84*porch;
          else if(eavePieces.y>.5&&vEavePart.x>0.)canopy=.24+.86*porch;
          #elif defined(PORCH_CUT)
          if(fascia)canopy=fasciaReturn;
          else if(abs(tipNormal.x)<.38245){
            float lower=step(.10,-tipNormal.y);
            float wing=smoothstep(2.3,3.92,abs(vLocalPoint.x))*(1.-courtyard);
            float tip=mix(.26,.637,courtyard)+1.09*forecourt+.59*wing;
            canopy=mix(tip,1.56*porch*mix(1.,.56,forecourt),lower);
          }
          #endif
          bounced*=mix(1.,canopy,contact);
        }
        #ifdef EAVE_STOCK
        if(crossRail){
          float hood=.38268343*vLocalPoint.z-.92387953*abs(vLocalPoint.x);
          float span=smoothstep(.32,1.50,hood);
          // A strip of roof and court is visible below the exposed face.
          // The hip screens it at either end. At the middle eaves where
          // sunLocal already feeds the lee / sunward return above, taper
          // this contribution on a sunward pitch. Direct sun is unchanged.
          float side=1.-smoothstep(.10,.595,sunLocal.y);
          float fromSlope=mix(3.19,4.82,rootFace);
          float lip=mix(1.21,fromSlope,side*(.21+.79*span));
          float returned=max(1.,lip*(1.-.23*smoothstep(.96,1.83,openSky)));
          // The upright tooth sees a narrower patch of the slope
          // between two flying rafters. A sunlit roof in front of that
          // aperture can still return light. Leave the sill exposed.
          if(betweenHeads)returned*=.28+.64*smoothstep(-.40,.70,sunLocal.y);
          bounced*=vLocalPoint.y<11.?mix(1.,returned,.44):returned;
        }
        #endif
        ${turned?timberLighting:lighting}
      `)
      .replace('#include <lights_fragment_end>',`
        #include <lights_fragment_end>
        reflectedLight.indirectDiffuse *= bounced;
        ${!turned&&!eave?`
        reflectedLight.directDiffuse*=jointShade;
        reflectedLight.indirectDiffuse*=jointShade;`:''}
      `)
  }
}
