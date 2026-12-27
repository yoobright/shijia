// Colour ratios below are linear, relative to the scanned stock. No light
// direction or exposure is sampled here. The original vertex contact term
// stays multiplicative, including in recesses. The same masks control the
// roughness of intact paint, oxidised fibres and polished edges.
const rail=`
  // The 2304-pixel railing atlas is laid out by joinery type. The fifth
  // deck shows honey-coloured boards even in shade (E and SE views).
  float cosine=dot(vLocalPoint.xz,vTowerPoint.xz)/max(1.,dot(vLocalPoint.xz,vLocalPoint.xz));
  float south=smoothstep(.81,.99,cosine);
  float upper=step(41.,memberHeight);
  float third=step(23.,memberHeight)-step(32.,memberHeight);
  float fourth=step(32.,memberHeight)-upper;
  float lowerSouth=(1.-step(23.,memberHeight))*south;
  float raw=clamp(.74*upper+.58*lowerSouth+.11+.15*stock+.42*flank+.29*agePatch,0.,1.);
  float bareEdge=smoothstep(.11,.38,loss+.38*pit+.12*threads);
  vec3 onGrain=vec3(1.48,.892,.638);
  vec3 straw=vec3(1.71,.925,.432);
  vec3 oxide=vec3(1.91,.735,.534);
  vec3 ashWood=vec3(1.16,1.015,.895);
  if(woodBand<480.){
    // Thin horizontal remnants of the red wash on the third and fourth
    // balcony. Weathered silver strips follow the actual board fibres.
    float scar=stain(board*vec2(3.8,159.)+stock);
    float seam=smoothstep(.21,.47,scar+.5*flank+.22*threads+.19*pit);
    float rubLine=smoothstep(.48,.76,abs(vRail.z-.25)*3.1+.24*seam+.25*flank);
    vec3 face=mix(oxide,straw*1.63,raw);
    face=mix(face,ashWood*1.31,(.17+.37*third+.26*fourth)*max(rubLine,max(seam,bareEdge)));
    stockColour=mix(stockColour,valueWood*face,.75);
    stockColour*=1.06+.12*scar+.22*seam+.23*fourth+.13*third;
    grainRough+=.045*raw+.08*seam;
  }else if(woodBand<928.){
    // The worn top of the rounded handrail is smoother than its underside.
    float rub=crown*smoothstep(-.43,.20,loss+.33*flank);
    vec3 hand=mix(mix(oxide,onGrain,raw),ashWood*1.55,rub*.77);
    stockColour=mix(stockColour,valueWood*hand,.69);
    stockColour*=1.13+.08*flank;
    grainRough-=.13*rub;
  }else if(woodBand<1232.){
    float rub=smoothstep(.20,.61,loss+.24*scuff+.24*lipWear);
    stockColour=mix(stockColour,valueWood*mix(mix(oxide*1.13,onGrain*1.28,raw),ashWood*1.43,rub),.73);
    grainRough-=.084*rub;
  }else if(woodBand<1584.){
    // Posts lose paint on the head, with streaks down the vertical grain.
    float crownLoss=1.-smoothstep(.01,.19,vRail.y+.044*flank+.019*pit);
    float wearPost=clamp(.66*bareEdge+.66*crownLoss+.16*raw,0.,1.);
    stockColour=mix(stockColour,valueWood*mix(oxide,ashWood*1.48,wearPost),.70);
    grainRough+=.07*wearPost;
  }else if(woodBand<1940.){
    stockColour=mix(stockColour,valueWood*mix(onGrain,straw*1.16,.60+.30*raw),.68);
    stockColour*=1.16+.13*flank;
  }else{
    stockColour=mix(stockColour,valueWood*mix(ashWood*1.24,onGrain,.66-.51*bareEdge),.49);
    grainRough+=.076;
  }
`

const bracket=`
  // Positions are in the unrotated bay. Keep the inner ring and its
  // painted ceilings untouched. Differentiate outer arms from wall arms.
  float reach=smoothstep(.13,1.40,vLocalPoint.z-wallRadius+.16*agePatch);
  // Worn balcony arms meet sheltered beams at different heights.
  vec4 seatDist=abs(vec4(memberHeight+.055*agePatch)-vec4(17.4,26.135,34.895,42.85));
  vec4 exposure=1.-smoothstep(vec4(.59,.65,.60,.54),vec4(.92,.98,.92,.87),seatDist);
  float atSeat=dot(exposure,vec4(1.));
  float endWood=1.-vSeason.w;
  float fibres=smoothstep(-.14,.39,loss+.33*flank+.17*threads+.20*reach);
  float stainRed=smoothstep(.06,.50,.33*stock-.71*agePatch-.84*flank+.21*pit+.18*(1.-reach));
  float rub=clamp(.36*reach+.22*atSeat+.35*fibres+.26*endWood,0.,1.);
  vec3 coolCut=vec3(1.225,1.00,.836);
  vec3 honey=vec3(1.635,.947,.496);
  vec3 root=mix(vec3(1.48,.89,.664),vec3(1.91,.672,.49),stainRed*.74);
  vec3 exposed=mix(root,honey,rub);
  exposed=mix(exposed,coolCut,(.32*endWood+.09)*fibres);
  float warmth=mix(1.09,1.72,rub)+.13*atSeat;
  stockColour=mix(stockColour,valueWood*exposed*warmth,.81);
  stockColour*=1.+.15*flank+.16*threads+.17*agePatch;
  grainRough+=.057*fibres+.07*endWood-.04*stainRed;
`

const screen=`
  float raw=smoothstep(.16,.51,loss+.36*scuff+.19*pit);
  vec3 stained=vec3(1.69,.798,.641);
  vec3 fresh=vec3(1.51,.985,.574);
  vec3 wash;
  if(tag<2.5){
    // Side stiles retain the dark vermilion stain. Rails and shoulders
    // expose more unpainted wood across the joints.
    wash=mix(stained,fresh*1.16,clamp(.15+.32*step(1.5,tag)+.53*raw+.36*bleach,0.,1.));
    grainRough-=.06*clean;
  }else if(tag<4.5){
    float barePanel=tag>3.5?.28:.64;
    wash=mix(stained,fresh,barePanel+.26*raw)*1.08;
    grainRough+=.05*raw;
  }else if(tag<5.5){
    wash=fresh*1.22;
  }else{
    wash=mix(vec3(1.57,.898,.67),vec3(1.29,1.,.807),.35+.54*raw);
    wash*=1.29+.085*stock;
    grainRough+=.044;
  }
  stockColour=mix(stockColour,valueWood*wash,.74);
`

const surround=`
  float peeled=smoothstep(.16,.53,.75*loss+.35*pit+.21*flank+.14*threads);
  vec3 paint=mix(vec3(1.824,.709,.621),vec3(1.38,.951,.823)*1.19,peeled);
  stockColour=mix(stockColour,valueWood*paint,.79)*(1.125+.10*flank);
  grainRough+=.091*peeled-.047;
`

const posts=`
  float stripped=smoothstep(.07,.46,loss+.31*flank+.22*pit);
  float gap=(memberHeight<11.?7.842:memberHeight<16.?12.361:memberHeight<25.?21.102:
             memberHeight<34.?29.864:memberHeight<42.?38.575:46.313)-memberHeight;
  float beam=(1.-smoothstep(.31,.41,gap))*(1.-smoothstep(.082,.14,vLocalPoint.z-wallRadius));
  float nearJoint=1.-smoothstep(.01,.13,abs(gap)+.015*pit);
  float plate=smoothstep(-.052,.049,-gap+.018*agePatch+.011*scuff);
  // An exposed column head keeps its vertical streaks across the
  // height of the bearing board. Only the beam takes the horizontal wash.
  plate*=1.-smoothstep(.10,.20,vLocalPoint.z-wallRadius);
  vec3 redwood=mix(vec3(1.89,.719,.647),vec3(1.72,.763,.662),beam);
  vec3 barePost=mix(vec3(1.27,1.,.875),vec3(1.37,.986,.751),plate);
  vec3 surfaceWood=mix(redwood,barePost*1.33,stripped*(.70+.24*plate));
  stockColour=mix(stockColour,valueWood*surfaceWood,.67);
  stockColour*=1.105+.09*flank+.10*agePatch-.06*nearJoint;
  grainRough+=.078*stripped-.034;
`

const ground=`
  // Runnels run down the post, not around the grain. Preserve the dark
  // footing, and keep exposed fibres cooler than the red paint above.
  float strip=smoothstep(.11,.43,.36*flakes+.53*streak+.42*loss+.12*fine+.15*east);
  float stripped=clamp(.71*strip+.39*bare+.28*base,0.,1.);
  vec3 patinaPost=mix(vec3(1.62,.803,.676),vec3(1.235,.992,.87)*1.15,stripped);
  stockColour=mix(stockColour,valueWood*patinaPost,.60);
  stockColour*=1.+.084*threads+.067*streak;
  grainRough+=.13*stripped-.048;
`

const natural=`
  float heightBand=memberHeight-(memberHeight<11.?8.012:memberHeight<16.?12.531:
    memberHeight<25.?21.272:memberHeight<34.?30.034:memberHeight<42.?38.745:46.483);
  float apron=1.-smoothstep(.25,1.05,vLocalPoint.z-wallRadius);
  float raw=smoothstep(.07,.42,loss+.27*pit+.22*flank);
  float remnants=smoothstep(.15,.45,flank+.69*stock+.54*agePatch-.42*raw);
  vec3 dry=vec3(1.53,.901,.55);
  vec3 worn=mix(dry,vec3(1.29,.99,.856)*1.26,raw*.81);
  vec3 pig=mix(worn,vec3(1.94,.699,.475),apron*(.18+.54*remnants));
  // The narrow red remnants are material loss along the board edges.
  float remnantBand=1.-smoothstep(.025,.081,abs(heightBand-.80+.011*pit+.02*agePatch));
  pig=mix(pig,vec3(1.97,.685,.488),.5*remnantBand*apron*remnants);
  stockColour=mix(stockColour,valueWood*pig,.68);
  stockColour*=1.16+.10*stock+.118*agePatch;
  grainRough+=.07*raw;
`

const roles=new Map([
  ['porch',ground],['balustrade',rail],['puzuo',bracket],
  ...['post','red'].map(k=>[k,posts]),
  ...['post_red61','red_red62','postlit_red66'].map(k=>[k,surround]),
  ...['cedar_wood63','timber_wood64','edge_wood65'].map(k=>[k,screen]),
  ...['timber','timber_wood55','cedar','under','edge'].map(k=>[k,natural])
])

const unique=[...new Set(roles.values())]

export function woodPigment(m){
  const s=m.userData.surface
  const role=roles.get(['porch','balustrade','puzuo'].includes(s)?s:m.name)
  if(!role)return {id:-1,code:''}
  const ring=role===posts||role===natural||role===bracket
  return {id:unique.indexOf(role),code:`
    {
      float memberHeight=vLocalPoint.y;
      float wallRadius=memberHeight<11.?14.9825:memberHeight<16.?11.5375:
        memberHeight<25.?11.037:memberHeight<34.?10.6585:memberHeight<42.?10.2255:9.638;
      float outerStock=${ring?'smoothstep(-1.1,-.34,vLocalPoint.z-wallRadius)':'1.'};
      float valueWood=dot(diffuseColor.rgb,vec3(.30,.56,.14));
      vec3 stockColour=diffuseColor.rgb;
      ${role}
      diffuseColor.rgb=mix(diffuseColor.rgb,stockColour,outerStock);
      grainRough*=outerStock;
    }
  `}
}
