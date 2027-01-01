import {sectionSurface} from './end-section.js'
import {turnedMember} from './wood-turns.js'
import {courses} from './infill-geometry.js'

// Photo keys refer to the comparison plates. These are relative coverages,
// not physical measurements of the deposit. The first clear storey has
// fewer unobstructed views, so borrow a weaker version of the porch taper.
// Columns share an atlas with flat beams in the small model. Locate the
// shoulder by its height, radial position and the actual rise of the cut.
const falloff=[.88,.48,.77,.62,.43,.68]
const heads=courses.map(({base},i)=>`vec2(${(base-.17).toFixed(3)},${falloff[i]})`)
const opening=courses.map(({cap},i)=>`vec2(${cap},${[.24,.52,.55,.24,.175,.34][i]})`)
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
  sharedReturn=balcony||memberHeight<11.;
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
    // The upper deck has no roof rising to its own soffit. The raked
    // return reaches the nose more easily than the sheltered root.
    aperture*=1.-.31*step(42.,memberHeight)*(1.-smoothstep(.2,.72,stockDepth));
    // The short upper arms see the soffit. The inner cheek also
    // receives light returned from the roof below the open floor.
    float elbow=smoothstep(.56,.97,stockDepth);
    aperture*=1.-.23*elbow*(1.-cover);
    if(memberHeight<11.)aperture=mix(1.,aperture,smoothstep(.50,.78,riseFraction));
    // The same weathered wood continues around the corner. Only the
    // open shoulder can lose a patch of the coating. Keep reflected
    // court light out of albedo, including on the lowest bearing.
    float washed=(1.-cover)*socketLight*(.45+.55*outboard)*
      clamp(.73+.64*agePatch+.54*bloom+.32*fines+.19*pit,.12,1.);
    washed*=memberHeight<11.?.29:memberHeight<16.?.20:memberHeight<25.?.28:
      memberHeight<34.?.59:memberHeight<42.?.14:.24;
    stockColour=mix(stockColour,valueWood*vec3(1.97,1.72,1.47),washed);
    timberFilm*=1.-washed;
    grainRough+=.09*washed;
    float broad=memberHeight<11.?.63+.29*cover:.91+.07*cover;
    // At the third corner the roll faces an opening, below the
    // sheltered vertical fill. Only its exposed underside and nose
    // catch the pale return from below (e3 and c3).
    if(memberHeight>31.29&&memberHeight<31.66&&vLocalPoint.z>11.9){
      float lip=dot(vLocalPoint.xz,vec2(.38268343,.92387953))-11.5368;
      float sky=smoothstep(1.41,1.61,lip)*socketLight;
      float lateral=dot(vLocalPoint.xz,vec2(.92387953,-.38268343));
      float shoulder=(1.-smoothstep(.045,.088,abs(lip-1.491+.012*fines)))*step(abs(lateral),.081)*socketLight;
      float powderLine=shoulder*detail*smoothstep(-.39,.41,.26*pit+.46*scuff+.51*fines);
      stockColour=mix(stockColour,valueWood*vec3(3.52,2.56,1.58),powderLine*.61);
      grainRough+=.067*powderLine;
      aperture+=.092*shoulder;
      float tip=dot(vTimberNormal.xz,vec2(.38268343,.92387953));
      float belly=smoothstep(.20,.85,-vTimberNormal.y+.34*tip);
      aperture+=sky*(.038+.18*belly);
      stockColour*=1.+sky*(.065+.43*belly)*vec3(1.25,1.,.64);
    }
    skyWood.xy=vec2(aperture,outerStock*socketLight*broad);
  }else{
    // The nose receives return light from the roof below. Less of the
    // court is visible to the crosspieces recessed under the gallery.
    // Leave the separate plaster finish to its own contact falloff.
    skyWood.xy=vec2(.0,.31*(1.-smoothstep(.12,.49,reach))*outerStock*step(.99,vColor.a));
  }
  float nose=smoothstep(.28,1.16,reach);
  // Light from the tiles and court arrives from below the overhang.
  // The crosspiece between the first two projections sees less of that
  // source than the end. Use the same smooth depth for a rolled edge as
  // its cheek. The wall behind it, clay and closed joints are separate.
  float shoulderLight=smoothstep(.065,.22,reach)*(1.-smoothstep(.48,.84,reach));
  float viewBelow=smoothstep(.52,balcony?1.08:1.27,reach);
  float occluded=balcony?.32:memberHeight<11.?.088:memberHeight<16.?.18:memberHeight<25.?.235:.413;
  float scatterGain=balcony?.09:memberHeight<11.?.21:memberHeight<16.?.08:
    memberHeight<25.?.05:memberHeight<34.?.24:memberHeight<42.?.32:.46;
  float shoulderOpen=smoothstep(.045,.25,cornerColour.g);
  // At a hip the two lower slopes illuminate the cheeks from opposite
  // directions. Beneath the converging fascia the projecting end sees
  // less sky, while the inner cheek still sees the neighbouring slope.
  // Compare the same corner in wing4, wing4b and wing4s.
  float hipGap=abs(abs(vLocalPoint.x)-.41421356*vLocalPoint.z);
  float turn=1.-smoothstep(1.12,1.93,hipGap);
  float transfer=scatterGain*viewBelow-occluded*shoulderLight;
  // The two open sides at the porch hip see the pale courtyard.
  // The hip above it sees a sloping tile roof and a tighter fascia.
  if(!balcony&&memberHeight<11.){
    // At the free hip both cheeks see paving beyond the return. The cut
    // on the axis is already facing the outer court. Avoid counting it twice.
    float wingFace=turn*vSeason.w*(1.-smoothstep(.56,.94,abs(vTimberNormal.y)));
    transfer+=turn*(.081+.124*shoulderLight)+wingFace*(.86+.48*shoulderLight);
  }else if(!balcony&&memberHeight>25.){
    float twoSlopes=smoothstep(.16,.58,reach)*(1.-smoothstep(.71,1.065,reach));
    float underWing=smoothstep(.68,1.16,reach);
    float hipReflect=memberHeight<34.?.125:.174;
    float underFascia=memberHeight<34.?.061:.206;
    transfer=mix(transfer,twoSlopes*hipReflect-underWing*underFascia,turn);
  }
  skyWood.z+=outerStock*step(.99,vColor.a)*shoulderOpen*transfer;
  // The higher bracket courses look into the eave. The rolled
  // soffit still receives diffuse return from the tiles below it.
  float throat=outerStock*step(.99,vColor.a)*smoothstep(.64,1.37,reach);
  if(!balcony){
    float height=smoothstep(1.35,2.12,memberHeight-(memberHeight<11.?8.012:memberHeight<16.?12.531:memberHeight<25.?21.272:memberHeight<34.?30.034:memberHeight<42.?38.745:46.483));
    skyWood.z*=1.-.33*height*throat*(1.-.55*smoothstep(.05,.88,-vTimberNormal.y));
  }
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
  float lowEdge=rollWear*smoothstep(.0,.62,-vTimberNormal.y);
  float chips=.77*agePatch+.48*bloom+.41*flank+.19*scuff+.09*pit;
  float islands=smoothstep(-.08,.44,chips+.21*edgeFibres+.28*lowEdge);
  float missing=mix(.30,islands,detail);
  float damage=clamp(.55*chalked+.24*endCut+.39*rollWear+.17*socket,0.,1.);
  timberFilm=mix(timberFilm,(1.-damage)*(.30+.70*vSeason.w),.39)
    *(1.-.91*missing)*outerStock;
  stockColour*=mix(vec3(1.),vec3(1.09,.82,.78),timberFilm);
  stockColour*=1.+(.08*cheek+.11*endCut+.16*lowEdge)*(missing-.30);
  if(balcony){
    // The gallery receives light from below. The wood itself does
    // not turn white as its distance from the wall increases.
    float exposed=outside*openLip*smoothstep(.10,.57,reach);
    // A cantilever faces a tile slope, not the whole sky. Its end
    // receives less reflected light than its downward-facing cheek.
    // Under the top deck the roof comes closer to the outer lip.
    // A smaller opening still throws light onto the long-grain face.
    float face=cheek*(1.-endCut)*(memberHeight>42.?.52:memberHeight>33.?.67:.77);
    float reflected=.68+.30*undercut+.61*face;
    skyWood.xy=vec2(reflected,(.44+.26*face)*exposed);
    skyWood.z*=1.+.37*face*exposed-.19*(1.-exposed)*socket;
    vec3 dryBoard=valueWood*vec3(1.64,1.422,1.22);
    stockColour=mix(stockColour,dryBoard,exposed*(.46+.33*scoured));
  }else if(memberHeight<11.){
    // porch / e0 / side / north. A continuous, dark oxidised coat
    // wraps both the axial and diagonal arms. Abrasion breaks through
    // along rolled arrises, end grain and the exposed foot of the dou.
    // Neither colour nor film depends on the lateral position in a bay.
    float riseWood=-down-.17;
    float foot=1.-smoothstep(.119,.210,riseWood+.055*agePatch+.017*fines);
    float edge=max(lowEdge,.69*edgeFibres*detail);
    float noseBand=smoothstep(.28,.47,reach)*(1.-smoothstep(.88,1.12,riseWood));
    // A projecting arm can also expose its long side. Use the actual
    // face direction so a complete swept wing is never treated as end grain.
    vec3 axis=normalize(vTimberNormal);
    // The far arm is in the adjacent octant, 45 degrees from this
    // instance. Measure the grain return against its own wall. Both
    // wings then expose a cheek, and the radial end stays a cut.
    float jointPlane=abs(vLocalPoint.x)-.41421356*vLocalPoint.z;
    float across=mix(abs(axis.x),.70710678*abs(axis.x-sign(vLocalPoint.x)*axis.z),
      smoothstep(-.12,.12,jointPlane));
    float shoulder=cheek*smoothstep(.46,.685,across);
    float outerEnd=noseBand*(1.-shoulder);
    float toe=(1.-smoothstep(.26,.49,riseWood))*(1.-smoothstep(.16,.32,reach));
    float abrasion=.18*cheek+.41*endCut+.71*edge+.24*outerEnd+.34*rollWear;
    // Broken coating at the noses. A continuous field determines
    // the size of the losses, fibres and checks only roughen the edge.
    float burst=smoothstep(-.09,.21,chips+.09*stock+.12*edge+.045*outerEnd);
    float bare=clamp(openLip*((.10+.90*burst)*abrasion+.39*toe)+foot*(.77+.22*burst),0.,1.);
    float coat=(1.-bare)*(.88-.25*missing)*(.71+.29*vSeason.w);
    // Keep the original joint attenuation on bare wood as well as
    // pigment. Bright short fibres stop at the foot of the joint.
    vec3 oxide=valueWood*mix(vec3(1.423,.975,.841),vec3(1.735,1.32,1.135),toe);
    vec3 exposed=mix(vec3(2.05,1.69,1.42),vec3(2.48,2.08,1.68),foot);
    stockColour=mix(stockColour,oxide,coat);
    stockColour=mix(stockColour,valueWood*exposed,bare);
    stockColour*=1.+bare*(.20*threads+.21*flank+.36*pit+.26*scuff);
    // The dry lower block, trimmed shoulders and hand-worn noses
    // have lost their dark film. Retain small dark islands under it.
    float hollow=(1.-outerEnd)*(1.-smoothstep(.18,.37,reach));
    float stripped=clamp(.61*foot+.36*toe+.23*edge+.21*hollow*socket,0.,1.);
    stockColour=mix(stockColour,valueWood*vec3(2.88,2.23,1.74),stripped);
    // Broad, grain-bound islands survive at the sheltered shoulders of
    // the foot. Let the side faces oxidise without drawing a black lip.
    float flecked=(burst-.48)*detail;
    stockColour*=1.+foot*(.38+.68*agePatch+.36*bloom+.34*flecked)+.41*socket*hollow+.09*toe;
    stockColour*=1.+detail*(.16*toe+.20*rollWear)*(burst-.42);
    // Abraded ends and rolled cheeks see a broad area of the court.
    // The mortise retains its own contact. This belongs in the light
    // integral only, never in the texture colour.
    skyWood.z*=1.+openLip*(.21*outerEnd+.19*rollWear+.12*edge);
    // The corner joint screens the court return at its foot. Leave the
    // exposed rolls and the straight bays on their own sky aperture.
    skyWood.z*=1.-.36*turn*foot;
    float wornNose=outerEnd*(1.-.38*rollWear);
    stockColour*=1.-wornNose*(.17+.24*(.54-burst)+.11*smoothstep(.60,.78,riseWood));
    float wearBand=max(.45*edge,shoulder)*noseBand*openLip;
    vec3 agedSide=valueWood*vec3(1.93,1.55,1.217);
    stockColour=mix(stockColour,agedSide,wearBand*(.32+.35*burst));
    timberFilm*=1.-.52*wearBand;
    timberFilm=mix(timberFilm,.65*coat,.66)*(1.-bare)*(1.-stripped);
    grainRough+=.11*bare-.029*coat;
  }else{
    // Relative preservation of the exposed faces on each storey,
    // shared by the long arms and the returns. The gallery and clear
    // storey timbers have aged differently even in diffuse light.
    vec3 substrate=memberHeight<16.?vec3(1.14,1.13,1.19):
      memberHeight<25.?vec3(1.35,1.30,1.24):memberHeight<34.?vec3(1.50,1.60,1.73):
      memberHeight<42.?vec3(1.12,1.12,1.08):vec3(1.42,1.40,1.49);
    stockColour*=mix(vec3(1.),substrate,.77+.23*openLip);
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
  stockColour*=1.-.47*scar+.37*speck+friable*(.16*grit+.24*pit+.09*fines+.14*scuff);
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
    // Fine grey dust covers a part of the inclined end, interrupting
    // the grain and the coat. Keep a muted iron-red remnant at the
    // highest jump under the wind bell, where the close view shows it.
    float slant=endCut*smoothstep(.24,.53,vTimberNormal.y);
    float deposit=slant*(.34+.44*loose);
    vec3 dryFace=valueWood*vec3(1.52,1.188,1.006);
    stockColour=mix(stockColour,dryFace,deposit);
    // The red patch on the outermost sloping cut survives in corner,
    // ea2 and se2. In c2 (the next hip) more timber is exposed. A height
    // threshold alone painted half of the preceding jump as well.
    float tip=slant*smoothstep(2.17,2.26,reach)*step(memberHeight,16.);
    float eastSouth=step(12.,vTowerPoint.x)*step(2.,vTowerPoint.z);
    float worn=clamp(.45*missing+.46*edgeFibres+.23*lift+.38*scar,0.,1.);
    float lacquer=tip*mix(.26*(1.-missing),1.-.67*worn,eastSouth);
    stockColour=mix(stockColour,valueWood*vec3(3.55,.891,.41),lacquer);
    powder*=1.-.88*lacquer;
    timberFilm=max(timberFilm,.53*lacquer);
    grainRough+=.11*cut-.069*remnant+.067*wash+.065*deposit-.093*lacquer;
  }
  // Fine loess builds on the shoulders of the horizontal arms. On the
  // lower curves it is the old exposed stock, not a fresh layer of dust,
  // that carries a similar earth colour. Keep the cut ends and sockets.
  if(!balcony && memberHeight>11.){
    float hip=smoothstep(-1.25,-.32,abs(vLocalPoint.x)-.41421356*wallRadius);
    float exposed=outside*hip*openLip*vSeason.w;
    float patina=memberHeight<16.?.31:memberHeight<25.?.88:memberHeight<34.?.47:
      memberHeight<42.?.58:.34;
    float dry=exposed*patina*(.54+.32*loose+.14*scoured);
    float roll=clamp(.28+.54*vRollWear+.37*edgeFibres+.32*undercut,.0,1.);
    float stripped=dry*roll;
    // A porous arris has little of the reflective binder found in the
    // centre. Take the coarse grain through the bend at lower contrast.
    vec3 paring=valueWood*vec3(2.82,2.02,1.22);
    stockColour=mix(stockColour,paring,stripped);
    float banked=dry*detail*cheek*(.21+.88*overhang+.46*rollDust);
    powder=max(powder,banked);
    grainAge.b*=1.-.66*stripped;
    grainRough+=.109*stripped;
    timberFilm*=1.-stripped;
    // Short runs below the exposed top lip of an arm. These break
    // before the lower arris and do not coat the underside.
    float fleck=smoothstep(.235,.53,.86*grit+.48*pit+.51*agePatch+.23*grains);
    powder=max(powder,detail*hip*outside*openLip*overhang*cheek*fleck);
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
    stockColour=mix(stockColour,valueWood*vec3(1.94,1.48,1.075),pale);
    stockColour*=1.-tip*(.14+.49*checks);
    grainRough+=tip*(.063+.13*checks);
    // The two short heads above crest4. Measure the cut down from
    // its own top and back from its free edge. Radii are those of
    // the gallery posts, not the eave wall on the storey above.
    float x=dot(vLocalPoint.xz,vec2(.92387953,-.38268343));
    if(detail>0. && vLocalPoint.x>3.8 && abs(x)<.090){
      float station=dot(vLocalPoint.xz,vec2(.38268343,.92387953));
      vec3 cap=memberHeight<21.?vec3(17.171324,.318,12.765860):
               memberHeight<30.?vec3(25.950845,.317333,12.239315):
               memberHeight<38.?vec3(34.664675,.322667,11.693172):
                                vec3(42.832786,.327,11.102605);
      float tier=floor((memberHeight-cap.x+.24)/cap.y);
      bool low=tier<.5;
      float run=cap.z+.39*tier-station;
      float drop=cap.x+tier*cap.y-memberHeight;
      float face=dot(vTimberNormal.xz,vec2(.38268343,.92387953));
      if(tier>=0. && tier<2. && min(run,drop)>-.0001 && run<.1001 && drop<.718*cap.y+.0001 && face>.16){
        // Shallow radial checks in the exposed cross section. Their
        // openings peter out over the last facets of the 100 mm roll.
        float t=drop/(.718*cap.y);
        float azimuth=dot(vTowerPoint.xz,vec2(.38268343,.92387953))/(station+.001);
        float phase=sin(6.7*cap.x+4.14*tier+3.73*sector+7.1*azimuth);
        float keeper=memberHeight>42.&&sector>.99?1.:0.;
        float turn=mix(phase,low?.53:-.34,keeper);
        float bend=.004*fines+.002*grit+.0006*pit;
        float w=max(.00025,.53*max(length(dxWood),length(dyWood)));
        float s=clamp((t-.28)/.66,0.,1.);
        float lip=smoothstep(.34,.94,t+.21*phase+.11*fines);
        float heart=(.041-.008*turn)*turn;
        float vein=abs(x+heart+bend+s*.023*turn);
        float split=(1.-smoothstep(.0,w+.0004+.0023*lip,vein))*lip*min(1.,.0022/w);
        float nick=abs(x-.028-.015*turn-.025*s+.61*bend);
        float fine=(1.-smoothstep(0.,.0018+w,nick))*smoothstep(.48,.91,t+.09*fines)*min(1.,.0016/w);
        float worn=smoothstep(.05,.40,.82*flank+.54*agePatch+.28*grit+.23*threads);
        float band=1.-smoothstep(.043,.25,abs(t-(low?.36:.20)-.43*x+.128*fines+.081*pit+.05*agePatch));
        float weak=band*(1.-.55*worn);
        float paint=weak*mix(.18+.14*turn,low?.82:.27,keeper);
        vec2 fibre=(vec2(178.*(x+.49*bend),9.*t)+vec2(7.43*phase,39.*tier)+.5)/256.;
        float ribs=textureGrad(firingField,fibre,vec2(1.39*w,0.),vec2(0.,.31*w)).r-.5;
        float cool=mix(.32,.61,keeper);
        float patina=smoothstep(-.31,.39,.48*flank+.48*agePatch+.51*fines-.38*ribs);
        float flake=smoothstep(.05,.39,.86*ribs+.54*grit+.48*grains+.13*threads);
        float lifted=flake*(.54+.46*patina)*(1.-.75*weak)*min(1.,.006/w);
        float age=detail*smoothstep(.14,.50,face)*(1.-smoothstep(.026,.099,run));
        vec3 bare=vec3(.221,.161,.126)*(.69+.45*patina+.21*ribs+.15*grit);
        vec3 oxide=vec3(.376,.196,.144)*(.92+.14*grains+.32*fines);
        vec3 timber=mix(mix(stockColour,bare,cool),oxide,paint);
        float upper=abs(x+bend+.046*turn+.013+.044*t);
        float nick2=(1.-smoothstep(.0003,.0025+w,upper))*(1.-smoothstep(.04,.39,t+.12*fines))*min(1.,.0027/w);
        timber*=max(.22,1.-.52*lifted-.76*max(split,max(fine,nick2))*(1.-.68*weak));
        stockColour=mix(stockColour,timber,age);
        grainRough+=age*(.11*lifted+.14*split-.079*paint);
        timberFilm=max(timberFilm,age*.51*paint);
      }
    }
  }
  // wing4 / wing5: a thin pale edge along the pared upper cut, a dark
  // lower plane. Use the two mirrored diagonal members in upper-corners,
  // including the 20 / 34 mm noses. The stronger broken deposit in wing5 is
  // confined to the photographed end of the east facade.
  if(!balcony && memberHeight>39. && vLocalPoint.x>2.64){
    bool five=memberHeight>46.;
    float dx=vLocalPoint.x-.41421356*wallRadius;
    float axis=dx<0.?.5*(radial-dx):.70710678*dx;
    float crossArm=dx<0.?.70710678*abs(radial+dx):abs(radial);
    float run=(five?1.10:1.365)-axis;
    // Run is along the facade. The fourth-storey blade tapers
    // 44 mm per cheek over 450 mm along the diagonal, with
    // 260 mm rise over 790 mm. Allow 2 mm at the exposed edge.
    float lipY=five?47.093+(dx<0.?-.0015:.0015):39.655;
    float plane=memberHeight-lipY-(five?.034:.020)-run*(five?.853:.46544);
    float halfBlade=five?.089:min(.089,.045+.13828*max(run,0.));
    float blade=step(-.002,run)*(1.-smoothstep(.06,.34,run))
      *step(crossArm,halfBlade+.002)*(1.-smoothstep(.018,.052,abs(plane+.009*fines)));
    float eastTip=five && vTowerPoint.x>10. && vTowerPoint.z<0.?1.:0.;
    float fleck=blade*detail*(.22+.49*eastTip)*(.34+.66*loose);
    powder=max(powder,fleck);
    stockColour=mix(stockColour,valueWood*vec3(2.,1.84,1.38),fleck*openLip);
    grainRough+=.15*fleck;
  }
  // Two rows of continuous cheeks near the heads. Accumulation along
  // the protected upper arris, paler rubbed lower bevel and a few
  // irregular vertical streaks visible in the uncropped east plate.
  if(memberHeight>22.45&&memberHeight<23.01&&vLocalPoint.z>11.7){
    vec2 axis=vec2(.38268343,.92387953);
    float U=abs(dot(vLocalPoint.xz,vec2(axis.y,-axis.x)));
    float D=dot(vLocalPoint.xz,axis)-11.946363;
    float H=memberHeight-21.272;
    // The bare face under the lime return is well above the ang cut.
    // Loose material on the leading edge breaks up the short timber lip
    // without extending the painted surface down the bevel.
    if(D>2.475 && D<2.496 && H>1.208 && H<1.264 && U<.0926){
      float rim=smoothstep(2.48,2.494,D);
      float powder=smoothstep(-.36,.22,.78*grit+.51*fines+.48*agePatch+.19*grains+.051);
      float flush=step(12.,vTowerPoint.z)*step(2.,-vTowerPoint.x);
      float film=(.36+.52*powder)*rim*(.32+.68*flush);
      stockColour=mix(stockColour,valueWood*vec3(2.27,1.74,1.18),film);
      grainRough+=.085*film;
    }
    float X=dot(vec2(U,D),vec2(.92387953,.38268343))-.782;
    float V=dot(vec2(U,D),vec2(-.38268343,.92387953))-.830;
    float L=dot(vec2(U,D-1.988),vec2(.92387953,.38268343))-.45;
    float W=dot(vec2(U,D-1.988),vec2(-.38268343,.92387953));
    bool low=abs(X)<.1451&&abs(V)<.1317&&H>1.1819&&H<1.3752;
    bool upper=abs(L)<.1451&&abs(W)<.1317&&H>1.4139&&H<1.6221;
    // The flat shoulder has a dark weathered edge. Its underside is
    // bevelled, so the exposed width decreases towards the lower bed.
    if(low||upper){
      float dh=(low?1.373:1.622)-H;
      float face=low?V:W;
      float mask=smoothstep(.073,.11,face);
      float base=smoothstep(.084,.121,dh+.031*fines);
      float exposure=step(10.,vTowerPoint.x)*step(2.,vTowerPoint.z);
      float rust=.36*scuff+.27*agePatch+.34*grit;
      vec3 rich=mix(vec3(1.65,.89,.508),vec3(1.46,.62,.365),smoothstep(-.25,.15,rust));
      vec3 bare=mix(vec3(1.85,1.17,.811),vec3(2.39,1.73,1.10),.72*loose);
      float stain=mask*(1.-base)*(.65+.35*exposure);
      stockColour=mix(stockColour,valueWood*mix(rich,bare,base),mask*(.69+.19*exposure));
      float x=(low?X:L)+.83*sign(vLocalPoint.x-.41421356*vLocalPoint.z);
      vec2 st=vec2(1.94*x+.0051*fines+.0024*grit,.198*dh);
      float line=textureGrad(firingField,st,vec2(1.94*length(dxWood.xz),.198*dxWood.y),
         vec2(1.94*length(dyWood.xz),.198*dyWood.y)).r-.50;
      float mark=smoothstep(.152,.32,line+.39*fines+.31*pit-.29*agePatch);
      float drip=mark*mask*(1.-smoothstep(.001,low?.056:.031,dh+.065*agePatch+.061*grit+.013*pit));
      stockColour*=1.-.28*stain;
      float lip=mask*smoothstep(.085,.139,dh+.031*scuff+.022*fines);
      stockColour*=1.+.58*lip;
      powder*=1.-.80*stain;
      stockColour=mix(stockColour,valueWood*vec3(4.1,3.7,3.2),drip*exposure*detail);
      grainRough+=.07*base-.14*stain+.13*drip;
      timberFilm=max(.44*stain,timberFilm*(1.-base))*(1.-drip);
    }
  }
  ${sectionSurface}
  if(!balcony && upright){
    float x=vLocalPoint.x-sign(vLocalPoint.x)*1.8245;
    float t=(47.103-memberHeight)/.268;
    float phase=sin(21.35*14.420+2.56*sign(vLocalPoint.x)+6.41*sector);
    float fall=1.-abs(t-.706)*1.44;
    float limit=smoothstep(.10,.90,fall+.22*phase+.12*fines);
    float path=x-.021*phase-(.018+.056*phase)*(t-.46)+.007*fines+.002*pit;
    float width=.0016+.0024*limit;
    float px=max(.0001,.47*max(length(dxWood),length(dyWood)));
    float split=limit*(1.-smoothstep(.0,width+px,abs(path)))*min(1.,width/px);
    float lifted=smoothstep(.055,.36,.81*grit+.58*pit+.43*agePatch);
    float fibre=textureGrad(firingField,dustPlane*vec2(1.23,.19),vec2(dot(dxWood.xz,vec2(.92388,-.38268))*1.23,dxWood.y*.19),vec2(dot(dyWood.xz,vec2(.92388,-.38268))*1.23,dyWood.y*.19)).r-.5;
    float weather=clamp(1.+.10*grit+.19*grains+.13*fines+.19*agePatch+.43*fibre,.76,1.31);
    // The cut above the east capital is grey ochre. The old surface
    // continues across the curve, thinning towards its lower end.
    float face=smoothstep(.465,.649,radial);
    vec3 base=stockColour*vec3(.38,.54,.645)+valueWood*vec3(.19,.17,.145);
    stockColour=mix(stockColour,base,face*(.94-.32*lifted));
    float amount=face*detail;
    weather=mix(1.,weather,.77);
    stockColour*=mix(1.,weather*(1.-.74*split),amount);
    grainRough+=amount*(.086*lifted+.13*split);
    powder*=1.-.75*split;
  }
  // beam / e5. Only the two east capitals have this reference. Their
  // ears and the projecting end above have short pale vertical deposits.
  // Do not transfer them to the dark groove, the arms or adjacent facets.
  // wing4 shows a separate curtain of pale runs on the exposed edge
  // of one outer block. The opposite side of this corner remains bare.
  bool lowerTip=memberHeight>40.005&&memberHeight<40.134&&vTowerPoint.z>11.&&vTowerPoint.x>4.
    &&abs(vLocalPoint.x-4.37)<.111
    &&abs(dot(vLocalPoint.xz,vec2(.70710678))-11.1931)<.001;
  if(lowerTip||(memberHeight>46.708 && vTowerPoint.x>9.76 && vTimberNormal.z>.98)){
    float dx=abs(abs(vLocalPoint.x)-1.8245);
    float ear=step(.084,dx)*step(dx,.277)*step(abs(radial-.2576),.002);
    float head=step(dx,.086)*step(abs(radial-.99086),.002);
    float drop=(lowerTip?40.133:mix(46.85,47.47,head))-memberHeight;
    vec2 scale=(lowerTip?vec2(397.,14.):vec2(131.,17.))/256.;
    float trail=textureGrad(firingField,vLocalPoint.xy*scale,dxWood.xy*scale,dyWood.xy*scale).r;
    float track=trail+.23*pit+.19*grit;
    float chalk=(lowerTip?1.:ear+head)*detail*step(-.001,drop)*
      (1.-smoothstep(.007,mix(.149,.053,head),drop+.036*fines))*
      smoothstep(lowerTip?.61:.46,.83,track+.11*head);
    if(lowerTip){
      stockColour*=vec3(1.53,1.26,1.16);
      skyWood.x+=.083;
      chalk=min(1.,chalk*(1.04+.66*grit));
    }
    stockColour=mix(stockColour,valueWood*(lowerTip?vec3(6.4,5.1,3.5):vec3(5.05,4.42,3.67)),chalk*openLip);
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
    ${turned?`
    // An oblique planar sample degenerates on a few angled cuts.
    // Use the section axes here. A change of instance may change the
    // field origin but cannot tilt a crack or stretch the dust.
    bool sectionEnd=bracketWood&&vSeason.z>2.;
    bool upright=bracketWood && memberHeight>46.841 && memberHeight<47.11 &&
      abs(abs(vLocalPoint.x)-1.8245)<.086 && radial>.46 && radial<.78 && vDustUp<.1;
    float sector=dot(vLocalPoint.xz,vTowerPoint.xz)/max(.001,dot(vLocalPoint.xz,vLocalPoint.xz));
    if(sectionEnd)dustPlane=vSeason.xy+vec2(sector,vSeason.z);
    if(upright)dustPlane=vec2(vLocalPoint.x+.6*sector,memberHeight+radial*.51);
    `:''}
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
