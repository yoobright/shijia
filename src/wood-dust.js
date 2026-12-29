import {turnedMember} from './wood-turns.js'
import {courses} from './infill-geometry.js'

// Photo keys refer to the comparison plates. These are relative coverages,
// not physical measurements of the deposit. The first clear storey has
// fewer unobstructed views, so borrow a weaker version of the porch taper.
// Columns share an atlas with flat beams in the small model. Locate the
// shoulder by its height, radial position and the actual rise of the cut.
const falloff=[.88,.48,.77,.62,.43,.68]
const heads=courses.map(({base},i)=>`vec2(${(base-.17).toFixed(3)},${falloff[i]})`)
const opening=courses.map(({cap},i)=>`vec2(${cap},${[.24,.52,.46,.193,.127,.214][i]})`)
const headLevel=`vec2 headData=${heads.map((v,i)=>i===5?v:`memberHeight<${[11,16,25,34,42][i]}.?${v}:`).join('\n    ')};
  float down=headData.x-memberHeight;
  float radial=vLocalPoint.z-wallRadius;
  float envelope=1.-smoothstep(.32,.40,abs(radial));`
const postTop=`
  // porch, e0, corner, e2, e3, e4, beam
  // Neighbouring lathe rings have split normals. Interpolate by the
  // continuous drop of the shoulder instead of reproducing those rings.
  float fall=down+.095*fines+.026*bloom+.014*pit;
  float shoulder=1.-smoothstep(.030,.138,fall);
  // Suppress the horizontal shading breaks at the changes of taper.
  dustRise=.97*exp(-21.*max(0.,down));
  // A little material spills over the rounded shoulder. Keep the shaft,
  // the underside of the plate and the dark contact just under it clean.
  // The same material is used for the backs of the plaques in mid-bay.
  float postZone=smoothstep(1.15,1.45,abs(vLocalPoint.x));
  float roll=postZone*shoulder*smoothstep(-.008,.015,down);
  float cheek=smoothstep(.085,.156,abs(radial));
  cheek=max(cheek,smoothstep(.015,.27,dustUp));
  powder=headData.y*roll*cheek;
  dustRound=roll*cheek*envelope;
  powder*=envelope;
`

const capPlate=`
  float slope=smoothstep(.012,.60,dustUp);
  // The exposed upper arris of the projecting plate, including its return.
  float proud=smoothstep(.070,.162,abs(radial));
  float plateEdge=1.-smoothstep(.002,.036,abs(down+.170+.018*fines));
  powder=proud*plateEdge*(.42+.19*slope)*thinEdge;
  powder*=envelope;
`

// railphoto, e3 and e4. Dimensions follow the collars and board joints in
// balustrade.js. Leave the polished round grip and end cuts alone.
const balcony=`
  float xRail=abs(vRail.x);
  float beside=min(min(xRail,abs(xRail-vRail.w)),abs(vRailEnds.x-xRail));
  float atPost=1.-smoothstep(.103,.209,beside+.038*fines);
  float belowGrip=vRail.y;
  float deck=vRail.z;
  float jitter=.009*fines;
  if(woodBand<480.){
    float seamY=.300-.005*(step(23.,memberHeight)+step(32.,memberHeight)+step(40.,memberHeight));
    float seamDust=1.-smoothstep(.001,.017,abs(deck-seamY-.006+jitter));
    float ledge=1.-smoothstep(.003,.036,abs(deck-.106+jitter));
    powder=max(.53*seamDust,.45*ledge)*(.55+.45*atPost);
  }else if(woodBand>=928.&&woodBand<1232.){
    float ledge=min(abs(belowGrip-.354+jitter),abs(deck-.105+jitter));
    float collar=1.-smoothstep(.002,.017,abs(belowGrip-.108+jitter));
    powder=max(.31*collar,(.30+.31*atPost)*(1.-smoothstep(.003,.024,ledge)));
    powder=max(powder,(.31+.26*atPost)*smoothstep(.12,.84,dustUp));
  }else if(woodBand>=1232.&&woodBand<1584.){
    float foot=min(abs(belowGrip-.354+jitter),abs(deck-.105+jitter));
    powder=max(.47*(1.-smoothstep(.003,.031,foot)),.49*smoothstep(.18,.88,dustUp));
  }
  powder*=thinEdge;
`

// On a vertical cheek distance to an upper arris decreases with height.
// Project each actual edge onto the rise separately. Taking derivatives
// of the nearest edge gave a diagonal cutoff across the two upper corners
// of a small dou. A shared triangle diagonal is not an edge in this chart.
const bearing=`
  vec3 dxWood=dFdx(vLocalPoint),dyWood=dFdy(vLocalPoint);
  vec3 areaWood=cross(dxWood,dyWood);
  vec2 rise=-vec2(cross(dyWood,areaWood).y,cross(areaWood,dxWood).y)/
    max(1.e-20,dot(areaWood,areaWood));
  vec4 towardLip=rise.x*dFdx(vBoardEdge)+rise.y*dFdy(vBoardEdge);
  vec4 lipSide=smoothstep(vec4(.31),vec4(.90),towardLip);
  float detail=1.-smoothstep(.014,.055,max(length(dxWood),length(dyWood)));
  float upward=smoothstep(.10,.86,dustUp);
  // e1, e3, e4, e5. The four balcony axes differ from the axes of
  // the clear storeys. Leave the support behind the wall arms to seatFinish.
  bool balcony=down>1.;
  float setback=balcony?(memberHeight<21.?.212:memberHeight<30.?.104:
    memberHeight<38.?.0325:.0744):0.;
  float reach=stockDepth-setback;
  // In the clear bays the short wall arms finish at +108 mm and the
  // feet just above at +129…140 mm. The former 119 mm cutoff erased
  // their entire shelf. Keep the +118 mm balcony seat on its own map.
  float outside=(balcony?smoothstep(.119,.153,reach):smoothstep(.067,.106,reach))*step(7.4,memberHeight);
  // The shelter probes are spaced about 10 cm apart. An 85 mm
  // normal offset can abruptly switch a rolled arm between a socket
  // and full sky. Estimate the broad opening below the eave using the
  // same course heights as the wall, retaining local contact occlusion.
  // This affects only indirect light and the unshadowed court bounce.
  if(!balcony){
    vec2 opening=${opening.map((v,i)=>i===5?v:`memberHeight<${[11,16,25,34,42][i]}.?${v}:`).join('\n      ')};
    float riseFraction=(-down-.17)/opening.x;
    float cover=smoothstep(.28,.88,riseFraction);
    float outboard=smoothstep(-.06,.46,stockDepth);
    float socketLight=smoothstep(.08,.47,cornerColour.g);
    float lower=memberHeight>=11.&&memberHeight<25.?.95:1.;
    float aperture=mix(lower,opening.y,cover)*(.69+.31*outboard);
    // The short upper arms see the soffit. The inner cheek also
    // receives light returned from the roof below the open floor.
    float elbow=smoothstep(.56,.97,stockDepth);
    aperture*=1.-.23*elbow*(1.-cover);
    if(memberHeight<11.)aperture=mix(1.,aperture,smoothstep(.50,.78,riseFraction));
    // A broad ash-grey surface on the lower shoulders, where the
    // outer coating has gone. No lift inside the actual mortise.
    float base=memberHeight<11.?.85:memberHeight<16.?.24:memberHeight<25.?.25:
      memberHeight<34.?.57:memberHeight<42.?.15:.25;
    float washed=base*(1.-cover)*socketLight*(.59+.41*outboard);
    washed*=clamp(1.+.77*agePatch+.49*fines+.35*pit,.21,1.23);
    vec3 ashWood=memberHeight<11.?vec3(2.83,2.56,2.14):vec3(2.48,2.13,1.73);
    stockColour=mix(stockColour,valueWood*ashWood,washed);
    grainRough+=.078*washed;
    float broad=memberHeight<11.?.63+.29*cover:.91+.07*cover;
    skyWood=vec2(aperture,outerStock*socketLight*broad);
  }
  float nose=smoothstep(.28,1.16,reach);
  float endCut=1.-vSeason.w;
  float scoured=smoothstep(-.23,.47,.67*bloom+.76*agePatch+.48*scuff+.34*fines);
  // The line of contact is still dark. Fines collect beside the foot
  // and drift over the arris, but the free nose is more easily washed.
  float socket=1.-smoothstep(.10,.46,cornerColour.g);
  // The shoulder is wider on the sheltered side of the bearing. A
  // nearly closed mortise remains dark even when there is loose dust
  // on the adjacent ledge. The broken edge follows the stock in 3D.
  float loose=smoothstep(-.36,.37,.71*fines+.59*agePatch+.33*grains);
  float bank=(.009+.023*scoured+.020*socket+.015*loose)*(1.-.38*nose);
  float overhang=min(1.,dot(lipSide,1.-smoothstep(vec4(.001),vec4(bank),vBoardEdge)));
  float rollDust=1.-smoothstep(.001,bank,distanceWood);
  float top=upward*(.28+.26*rollDust+.27*socket+.14*scoured);
  float drift=max(top,overhang*(.39+.37*scoured+.15*socket));
  float hold=balcony?.93:memberHeight<11.?1.13:memberHeight<16.?.79:
    memberHeight<25.?1.16:memberHeight<34.?1.07:memberHeight<42.?.88:.96;
  float openLip=smoothstep(.076,.29,cornerColour.g);
  float sheltered=outside*(1.-smoothstep(.14,.36,reach));
  drift*=mix(.64,1.35,loose)*(.17+.83*openLip);
  powder=max(powder,drift*outside*detail*hold*(1.-.43*nose*endCut));

  // e0 and porch show pale lower shoulders. e2 / corner and c3 show
  // powdery cheeks but a deeper brown on the rolled underside. The
  // light along the rising roll is computed from the smoothed normal.
  float cheek=1.-smoothstep(.20,.81,abs(vTimberNormal.y));
  float root=outside*(1.-smoothstep(.20,.71,reach));
  float rubbed=root*cheek*(.30+.44*scoured+.19*edgeFibres);
  float undercut=outside*smoothstep(.12,.72,-vTimberNormal.y);
  float ash=balcony?.30:memberHeight<11.?.46:memberHeight<16.?.24:
    memberHeight<25.?.58:memberHeight<34.?.52:memberHeight<42.?.37:.18;
  // In e0, b2, e3 and wing4 the exposed, rolled ends are less red than
  // the protected body. The lower hollow retains dark wood, even where
  // the lip has lost most of its colour. Do not brighten the joint.
  float rollWear=outside*vRollWear*openLip*(.29+.41*loose+.23*scoured);
  float chalked=ash*rubbed+(.21+.55*ash)*rollWear*cheek;
  stockColour=mix(stockColour,valueWood*vec3(1.64,1.36,1.09),min(.82,chalked));
  stockColour*=1.-(.16+.19*socket)*undercut-.14*sheltered*(1.-openLip);
  grainRough+=.14*chalked-.048*undercut;

  // Centimetre-scale islands of coating survive in the grain. The
  // torn boundary uses the same filtered fields as the dust and checks.
  // Bias losses towards the lower arris of a roll and the exposed nose.
  // The innermost returned arm already belongs to the porch hip.
  // Do not fade into the much darker wall bay across the same member.
  float hip=memberHeight<11.?smoothstep(4.23,4.96,abs(vLocalPoint.x)):
    smoothstep(.29,.40,abs(vLocalPoint.x)/wallRadius);
  float lowEdge=rollWear*smoothstep(.0,.62,-vTimberNormal.y);
  float chips=.83*agePatch+.53*flank+.36*scuff+.12*pit;
  float islands=smoothstep(-.20,.37,chips+.24*edgeFibres+.25*lowEdge);
  float missing=mix(.46,islands,detail);
  float damage=clamp(.52*chalked+.25*endCut+.46*rollWear+.22*socket,0.,1.);
  timberFilm=mix(timberFilm,(1.-damage)*(.28+.72*vSeason.w),.39)
    *(1.-.94*missing)*outerStock;
  stockColour*=mix(vec3(1.),vec3(1.16,.72,.77),timberFilm);
  stockColour*=1.+(.09*cheek+.17*endCut+.23*lowEdge)*(missing-.46);
  if(balcony){
    // 00:15–16: broad return from the lower roof reaches the projecting
    // face of the gallery arm, but not the recess immediately behind it.
    float exposed=outside*openLip*smoothstep(.10,.57,reach);
    skyWood=vec2(1.,.68*exposed);
    stockColour*=mix(vec3(.93,.92,.94),vec3(1.65,1.73,1.84),exposed);
  }else if(memberHeight<11.){
    // Porch, front vs hip. Only the lowest bearing is broadly stripped.
    // The rolled edge of the arms and the ends of the jumps are broken
    // into islands of pale fibres in a much darker reddish ground.
    float riseWood=-down-.17;
    float foot=1.-smoothstep(.132,.209,riseWood+.036*agePatch+.019*fines);
    float head=smoothstep(.82,1.02,riseWood);
    float mouth=smoothstep(.29,.43,reach);
    float trunk=mouth*(1.-head);
    float inner=1.-smoothstep(.14,.24,reach);
    // At the spring of the upper roll there is a fine rubbed ridge.
    // Keep the broad cheek continuous above it, with short losses only
    // on the lower return. Avoid a stipple screen over the entire bay.
    float turnedEdge=smoothstep(.22,.87,-vTimberNormal.y)*rollWear;
    float scratch=(.24+.76*missing)*max(turnedEdge,.63*edgeFibres);
    float tear=clamp(.74*foot+.51*scratch+.45*missing*trunk,0.,1.);
    float value=dot(stockColour,vec3(.30,.56,.14));
    vec3 base=vec3(1.25,.925,.92);
    vec3 bare=mix(vec3(1.40,1.08,.95),vec3(1.56,1.16,.84),foot);
    vec3 bay=value*mix(base,bare,tear);
    // The broad face on the lower arm is exposed. Only its joint keeps
    // the dark coating. The projecting block is paler at the rolled toe.
    float lowerArm=inner*(1.-smoothstep(.31,.48,riseWood));
    float dry=1.+1.12*foot+1.12*inner*socket+.39*lowerArm;
    float cap=1.-.26*head*smoothstep(1.02,1.16,reach);
    float cut=mix(1.03,.53,mouth)*(1.-.52*inner*endCut);
    float exposedSide=1.-smoothstep(.19,.49,abs(vLocalPoint.x));
    float tip=mix(.83,1.48,exposedSide);
    bay*=dry*cap*cut*mix(1.,tip,trunk);
    bay*=1.+(.05+.25*trunk)*(missing-.46)+.23*scratch;
    // Continuous, sheltered colour on the broad faces. Release wood
    // only at interrupted edges, with the film thinned at the same spots.
    float remnant=(1.-tear)*(1.-.69*trunk);
    float exposedRim=detail*edgeFibres*openLip*
      smoothstep(-.06,.27,.77*agePatch+.55*flank+.26*scuff);
    bay*=mix(vec3(1.),vec3(1.62,1.29,1.17),head*remnant);
    bay+=valueWood*vec3(1.46,1.08,.76)*exposedRim*(.72+.47*head);
    timberFilm=mix(timberFilm,.59*remnant,.66*(1.-hip))*(1.-exposedRim);
    bay+=valueWood*vec3(1.16,.87,.63)*(.43*scratch+.17*tear+.62*turnedEdge);
    vec3 corner=stockColour*mix(vec3(1.63,1.64,1.34),vec3(2.25,2.65,2.25),tear);
    // In the hip photograph the lower horizontal grain and exposed
    // rolled tip are pale. The axial cut above the foot stays darker.
    float wornSide=cheek*(1.-vRollWear)*openLip;
    float returned=smoothstep(.74,1.03,reach);
    corner*=1.+.27*inner*cheek-.18*trunk+wornSide*(.50*(1.-head)+.28*returned);
    stockColour=mix(bay,corner,hip);
    timberFilm*=1.-.82*tear;
  }else{
    // Dry end grain, oxidised sides and the cooler upper east bays.
    vec3 aged=memberHeight<16.?vec3(1.16,1.14,1.34):
      memberHeight<25.?vec3(1.36,1.32,1.25):memberHeight<34.?vec3(1.50,1.57,1.68):
      memberHeight<42.?mix(vec3(1.28,1.22,1.15),vec3(.82,.88,.82),hip):
      vec3(1.45,1.41,1.51);
    stockColour*=aged;
  }

  // Broken grain and small dark losses on the exposed cheeks.
  // Reuse the filtered wood-space mask and the finer deposit field.
  // Only a small fraction of the raised fibres retain pale flecks.
  float lift=smoothstep(-.18,.33,grainAge.g-.502+.41*agePatch+.29*scuff);
  float flecks=texture2D(firingField,board*vec2(.96,1.13)+.09*site).g-.502;
  float pores=smoothstep(.038,.35,-flecks);
  float dots=smoothstep(.05,.37,flecks);
  float broken=detail*openLip*(.32+.68*cheek);
  float scar=broken*pores*(.38+.62*lift);
  float speck=broken*dots*(1.-scar);
  float friable=clamp(.55+.51*lift+.42*fines,0.,1.);
  stockColour*=1.-.67*scar+.72*speck+friable*(.19*grit+.29*pit+.12*fines+.19*scuff);
  stockColour*=1.-.22*socket*edgeFibres;
  grainAge.b*=.68+.51*lift;
  grainRough+=.097*scar+.041*speck;
  timberFilm*=1.-max(scar,speck);

  // b2, c2. Two tiers of projecting ang. Their sloping cuts have
  // greyed fibres while some red survives on the sheltered upper cheeks.
  if(!balcony && memberHeight>12.5 && memberHeight<24.){
    float outerAng=smoothstep(1.17,1.53,reach);
    float cut=outerAng*endCut*(.56+.34*scoured);
    float upper=smoothstep(.96,1.39,-down-.17);
    float remnant=upper*outerAng*cheek*vSeason.w*
      smoothstep(.03,.49,.41*stock-.62*flank-.57*scuff-.33*pit);
    float wash=outerAng*cheek*(.23+.51*loose)*(1.-.64*remnant);
    stockColour=mix(stockColour,valueWood*vec3(1.32,1.12,.99),max(cut,wash));
    stockColour*=mix(vec3(1.),vec3(1.16,.77,.64),remnant);
    timberFilm=mix(timberFilm,.53*remnant,max(cut,wash));
    grainRough+=.11*cut-.069*remnant+.067*wash;
  }
  // e3 / e4 and the balcony in 00:53–01:02. Mottled cut ends, strongest
  // on the outer jump. Keep the exposed face distinct from its lower cut.
  if(balcony){
    float checks=detail*smoothstep(.18,.55,.53*pit+.63*grit+.47*agePatch);
    float tip=outside*nose*endCut;
    // Short blocks under the balconies. Their exposed lower cheeks
    // grey over on three and four; the deeply sheltered fifth remains
    // warm in the low side light at 01:00.
    float pale=outside*cheek*(.13+.47*scoured)*smoothstep(25.,26.,memberHeight)
      *(1.-smoothstep(36.,37.,memberHeight));
    stockColour=mix(stockColour,valueWood*vec3(1.65,1.34,1.12),pale);
    stockColour*=1.-tip*(.14+.49*checks);
    grainRough+=tip*(.063+.13*checks);
  }
  // wing4 / wing5: a thin pale edge along the pared upper cut, a dark
  // lower plane. Use the two mirrored diagonal members in upper-corners,
  // including the 34 mm nose. The stronger broken deposit in wing5 is
  // confined to the photographed end of the east facade.
  if(!balcony && memberHeight>39. && vLocalPoint.x>2.64){
    bool five=memberHeight>46.;
    float dx=vLocalPoint.x-.41421356*wallRadius;
    float axis=dx<0.?.5*(radial-dx):.70710678*dx;
    float crossArm=dx<0.?.70710678*abs(radial+dx):abs(radial);
    float run=(five?1.10:1.365)-axis;
    float lipY=(five?47.093:39.625)+(dx<0.?-.0015:.0015);
    float plane=memberHeight-lipY-.034-run*(five?.853:.554);
    float blade=step(-.002,run)*(1.-smoothstep(.06,.34,run))
      *step(crossArm,.091)*(1.-smoothstep(.018,.052,abs(plane+.009*fines)));
    float eastTip=five && vTowerPoint.x>10. && vTowerPoint.z<0.?1.:0.;
    float fleck=blade*detail*(.22+.49*eastTip)*(.34+.66*loose);
    powder=max(powder,fleck);
    stockColour=mix(stockColour,valueWood*vec3(2.,1.84,1.38),fleck*openLip);
    grainRough+=.15*fleck;
  }
  // beam / e5. Only the two east capitals have this reference. Their
  // ears and the projecting end above have short pale vertical deposits.
  // Do not transfer them to the dark groove, the arms or adjacent facets.
  if(memberHeight>46.708 && vTowerPoint.x>9.76 && vTimberNormal.z>.98){
    float dx=abs(abs(vLocalPoint.x)-1.8245);
    float ear=step(.084,dx)*step(dx,.277)*step(abs(radial-.2576),.002);
    float head=step(dx,.086)*step(abs(radial-.99086),.002);
    float drop=mix(46.85,47.47,head)-memberHeight;
    vec2 scale=vec2(131.,17.)/256.;
    float trail=textureGrad(firingField,vLocalPoint.xy*scale,dxWood.xy*scale,dyWood.xy*scale).r;
    float track=trail+.23*pit+.19*grit;
    float chalk=(ear+head)*detail*step(-.001,drop)*
      (1.-smoothstep(.007,mix(.149,.053,head),drop+.036*fines))*
      smoothstep(.46,.83,track+.11*head);
    stockColour=mix(stockColour,valueWood*vec3(5.05,4.42,3.67),chalk*openLip);
    grainRough+=.16*chalk;
    timberFilm*=1.-chalk;
  }
`

// b3 at the corner, window / window-door / window-side / window-top.
// vCuts measures the finished member, vStock.w its depth before swinging
// the leaf. The dark rebate and the dusty lip meet but do not coincide.
const casement=`
  float reach=smoothstep(-.018,.015,vStock.w);
  float flatTop=smoothstep(.35,.91,dustUp);
  float frontLip=(1.-sideWood)*reach;
  float shelter=memberHeight<24.?.85:memberHeight<32.?.91:memberHeight<41.?.71:.82;
  float drift=.007*fines+.006*agePatch+.002*pit;
  float junction=1.-smoothstep(.004,.058,rim.x+.013*fines);
  float ledgeWidth=tag>5.5?.006:.020;
  float lip=1.-smoothstep(.001,ledgeWidth,abs(vCuts.w+drift));
  float bank=1.-smoothstep(.002,.018+.017*junction,abs(vCuts.z+1.5*drift));
  float dust=0.;
  if(tag<1.5){
    // A small fan continues onto the short return at the foot of
    // each mitre. The third coordinate is measured from that opening.
    float rise=1.-smoothstep(.003,.036,abs(vStock.z+drift));
    float roll=smoothstep(.002,.009,abs(vStock.y));
    dust=frontLip*max(.19*lip,.30*rise*roll);
  }else if(tag<2.5){
    // vCuts follows the whole frame. Dust lies on the upturned roll
    // and its little ledge. A vertical return does not inherit the band.
    float ledge=smoothstep(.035,.79,dustUp)*reach;
    // A little loose powder at the inner foot. The broad highlight
    // across the shoulder must survive even with no dust at all.
    float pocket=1.-smoothstep(.023,.039,vStock.w);
    dust=max(ledge*(.21+.29*pocket),frontLip*lip*.17);
  }else if(tag<4.5){
    // Powder pushed up against the back of a horizontal ledge.
    dust=(.21+.25*junction)*bank*frontLip;
  }else{
    bool upright=tag<6.5;
    float along=upright?vCuts.z-.002:vCuts.x-.002;
    float crossing=fract(along/stepSize+.5)-.5;
    float jointDist=crossing*stepSize;
    if(upright){
      // A small fan at the projecting shoulder on each side of a lap.
      float heel=1.-smoothstep(.001,.015,abs(jointDist-vStock.z+drift));
      dust=frontLip*(.44*heel*(1.-smoothstep(.001,.009,rim.x))+.39*bank);
    }else{
      float closed=1.-smoothstep(vStock.z-.001,vStock.z+.004,abs(jointDist));
      float corner=1.-smoothstep(vStock.z,vStock.z+.024,abs(jointDist)+drift);
      dust=(.50+.32*max(junction,corner))*(1.-closed)*
        max(flatTop*(.35+.65*reach),frontLip*lip);
    }
  }
  // Resolve fine edges only up close. The field follows the wood in
  // local coordinates, independently of azimuth and camera direction.
  float visible=1.-smoothstep(ledgeWidth*.52,ledgeWidth*1.65,scaleWood);
  powder=dust*shelter*visible*(1.04+.41*scuff+.36*bloom+.38*threads);
`

export function settledWood(m){
  const {surface}=m.userData
  const turned=turnedMember(m)
  const post=surface==='porch'
  const rail=surface==='balustrade'
  const windowLeaf=['cedar_wood63','timber_wood64','edge_wood65'].includes(m.name)
  if(!turned&&!post&&!rail&&!windowLeaf)return ''
  // The top of a column tapers inward. Project each ring outward by
  // its drop so grains stay round when the upper tangent turns toward
  // the sky. A fixed oblique projection stretches on the east return.
  // The diagonal facades almost coincide with the oblique projection
  // used on beams. Use the member cuts and local depth on a leaf so its
  // front, narrow return and upper face all have a nonzero sampling area.
  const radialPlane='vTowerPoint.xz*(1.+.84*down/max(1.,length(vTowerPoint.xz)))'
  const flatPlane='vTowerPoint.xz+memberHeight*vec2(.71,-.83)'
  const plane=turned?`(paintedWood&&!capPlateWood) ? ${radialPlane} :
    vTowerPoint.xz+memberHeight*(bracketWood?vec2(1.22,-.506):vec2(.71,-.83))`:
    windowLeaf?'vTowerPoint.xz+memberHeight*vec2(.73,-.87)':post?radialPlane:flatPlane
  const head=`if (capPlateWood) {${capPlate}} else {${postTop}}`
  const coverage=turned?`if(paintedWood){${head}}else if(bracketWood){${bearing}}`:
    windowLeaf?casement:post?postTop:balcony
  const grey=turned?'paintedWood?.64*substrate+min(.164,2.68*substrate):.83*substrate+min(.121,2.08*substrate)':
    post?'.28+.21*substrate':windowLeaf?'.71*substrate+min(.244,2.65*substrate)':'.83*substrate+min(.121,2.08*substrate)'
  return `
    ${(post||turned)?headLevel:''}
    vec2 dustPlane=${plane};
    float grit,grains,fines;
    stains(dustPlane*98.,dustPlane*369.,dustPlane*17.,grit,grains,fines);
    fines+=.67*grit;
    float thinEdge=1.-smoothstep(.010,.060,fwidth(memberHeight));
    float powder=boardDust;
    float dustUp=vDustUp;
    ${coverage}
    float mottled=clamp(.93+.62*fines+.33*bloom+.24*pit+.29*grains,.24,1.18);
    float settled=clamp(powder*mottled,0.,.89)*smoothstep(-.09,.0,dustUp);
    // Grey silt still receives the original contact, grain and all lighting.
    // Limit the lift in deep sockets, keep dark checks visible through it.
    float substrate=dot(stockColour,vec3(.30,.56,.14));
    float grey=${grey};
    dustTone=grey*vec3(1.15,1.,.815)*(1.+.32*fines+.13*pit+.26*grains);
    dustCover=settled*outerStock;
    // Only differentiate a continuous height. The edge mask already
    // uses screen derivatives, so differentiating it again is undefined.
    dustHeight=.0014*dustRound+.0016*grit+.00096*grains;
    // Pores occlude the sky a little, even when no direct light reaches in.
    dustCavity=dustCover*(.048+.12*(1.-smoothstep(-.39,.12,grit+.41*grains)));
    grainAge.a=mix(grainAge.a,.502,.58*settled*outerStock);
  `
}

// Dust is a porous dielectric. Work in view-space metres, before the
// physical light loop. A grazing ray sees a different slope at each grain.
// Derivatives run across whole quads; fade before a pixel spans the lip.
// The relief here is an optical approximation, not a measured thickness.
export const powderLight=`
  vec3 dustDx=-dFdx(vViewPosition),dustDy=-dFdy(vViewPosition);
  float spanDust=max(length(dustDx),length(dustDy));
  float resolve=1.-smoothstep(.0017,.010,spanDust);
  vec3 crossX=cross(dustDy,nonPerturbedNormal);
  vec3 crossY=cross(nonPerturbedNormal,dustDx);
  float jacobian=dot(dustDx,crossX);
  vec3 relief=dFdx(dustHeight)*crossX+dFdy(dustHeight)*crossY;
  relief*=sign(jacobian)/max(1.e-14,abs(jacobian));
  relief*=resolve*min(1.,.36/max(.001,length(relief)));
  vec3 support=nonPerturbedNormal;
  if(dustRound>0.){
    vec3 upright=viewMatrix[1].xyz;
    vec3 radial=support-upright*dot(support,upright);
    radial*=sqrt((1.-dustRise*dustRise)/max(.0001,dot(radial,radial)));
    support=mix(support,radial+dustRise*upright,dustRound);
  }
  vec3 powderNormal=normalize(support-relief);
  normal=normalize(mix(normal,powderNormal,.86*dustCover));
  roughnessFactor=mix(roughnessFactor,max(roughnessFactor,.965),dustCover);
  #include <lights_physical_fragment>
  material.specularColor*=1.-.54*dustCover;
`
