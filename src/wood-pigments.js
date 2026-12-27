import {turnedMember} from './wood-turns.js'
import {seatFinish} from './balcony-seats.js'
import {settledWood} from './wood-dust.js'
import {courses} from './infill-geometry.js'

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
  // Sheltered heads, exposed sill and old vertical water tracks.
  // Vary the wash by storey and piece without following the sun.
  float exposure=memberHeight<24.?.84:memberHeight<32.?.94:memberHeight<41.?.76:.88;
  float weathered=exposure*(.56+.28*smoothstep(.08,1.8,vRebate.z)+.16*stock);
  float streak=stain(vec2(48.*(vTowerPoint.x+.57*vTowerPoint.z),2.4*memberHeight));
  float raw=smoothstep(.16,.51,loss+.36*scuff+.19*pit+.16*streak+.27*(weathered-.55));
  vec3 stained=vec3(1.55,.856,.752);
  vec3 fresh=vec3(1.36,.994,.773);
  vec3 wash;
  if(tag<2.5){
    // Side stiles retain the dark vermilion stain. Rails and shoulders
    // expose more unpainted wood across the joints.
    wash=mix(stained,fresh,clamp(.18+.28*step(1.5,tag)+.43*raw+.36*bleach,0.,1.));
    // The board over the lattice and the rail below it have similar
    // midtones. Preserve the narrow return shadow at the upper edge.
    if(vStock.y<-.0005)wash=mix(wash,fresh,.36);
    float crown=smoothstep(.039,.044,vStock.w);
    wash=mix(wash,vec3(1.27,1.02,.92),.19*raw+.18*crown);
    grainRough+=.045*weathered-.06*clean-.064*crown;
  }else if(tag<4.5){
    float barePanel=tag>3.5?.28:.64;
    wash=mix(stained,fresh,barePanel+.26*raw)*1.09;
    if(tag<3.5)wash*=1.16;
    grainRough+=.05*raw;
  }else{
    wash=mix(vec3(1.48,.93,.768),vec3(1.21,1.,.87),.35+.54*raw);
    wash*=1.14+.071*stock;
    grainRough+=.044;
  }
  wash*=1.+.13*weathered*(streak+.36*flank);
  stockColour=mix(stockColour,valueWood*wash,.86);
  // A split wider than a muntin reads as a painted stripe. Retain the
  // longitudinal grain without carving large beam checks in the joinery.
  grainAge.b*=tag>4.5?.25:tag<3.5?.46:.72;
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
  // Grey splash mark above the stone foot, interrupted by vertical splits.
  float wick=1.-smoothstep(.08,.24,h+.13*streak+.036*fine+.12*flakes);
  float chalk=wick*smoothstep(-.18,.48,.51*flakes+.78*streak+.31*fine);
  stockColour=mix(stockColour,vec3(1.10,1.,.93)*valueWood,.44*wick);
  stockColour+=vec3(.034,.033,.032)*chalk;
  grainRough+=.13*stripped-.048+.069*chalk;
`

const natural=`
  float apron=1.-smoothstep(.25,1.05,vLocalPoint.z-wallRadius);
  float raw=smoothstep(.07,.42,loss+.27*pit+.22*flank);
  float remnants=smoothstep(.15,.45,flank+.69*stock+.54*agePatch-.42*raw);
  vec3 dry=vec3(1.53,.901,.55);
  vec3 worn=mix(dry,vec3(1.29,.99,.856)*1.26,raw*.81);
  vec3 pig=mix(worn,vec3(1.94,.699,.475),apron*(.18+.54*remnants));
  stockColour=mix(stockColour,valueWood*pig,.68);
  stockColour*=1.16+.10*stock+.118*agePatch;
  grainRough+=.07*raw;
`

// E2, E4 and the infill close-ups show narrow broken strips of earlier
// finish on successive boards. Use the fitted, not original, course pitch.
// Separate the shallow front, the inset 35 mm joint and the proud seats.
// The same bay coordinates work in the compacted eight-way instances.
const stackTable=courses.map(({base,h,cap,n,oxide})=>
  `vec4(${(base+h).toFixed(5)},${((cap+.035-h)/n).toFixed(6)},${n}.,${oxide})`)
const stackFinish=`
  vec4 course=${stackTable.map((data,i)=>i===5?data:`memberHeight<${[11,16,25,34,42][i]}.?${data}:`).join('\n    ')};
  float faceDepth=vLocalPoint.z-wallRadius;
  float heightOnStack=memberHeight-course.x;
  float footprint=max(.0007,fwidth(heightOnStack));
  // Do not sweep the wash across a cantilever turning out of the wall.
  float frontFace=smoothstep(.95,.997,vTimberNormal.z);
  float band=smoothstep(-.021,.008,heightOnStack)*
    (1.-smoothstep(-.036,.0,heightOnStack-course.y*course.z));
  float face=frontFace*band*smoothstep(.041,.050,faceDepth)*(1.-smoothstep(.097,.113,faceDepth));
  face*=1.-smoothstep(.19,.42,cornerColour.g);
  float seat=frontFace*smoothstep(.11,.128,faceDepth)*(1.-smoothstep(.15,.172,faceDepth))*
    smoothstep(-.15,-.04,heightOnStack)*step(heightOnStack,course.y*course.z);
  if(face+seat>0.){
    float pitch=course.y;
    float row=clamp(floor(heightOnStack/pitch),0.,course.z-1.);
    float plank=heightOnStack-row*pitch;
    // The weathered lip and its dust follow the shortened board, never
    // the recessed wall. The top bearing still has the stock joint.
    float joint=memberHeight<11.?${courses[0].reveal}:memberHeight<16.?${courses[1].reveal}:.035;
    float span=pitch-(row<course.z-1.?joint:.035);
    float widthAA=min(.042,footprint);
    float detail=1.-smoothstep(.007,.04,footprint);
    float edge=min(plank,span-plank);
    float gap=1.-smoothstep(-.005-widthAA,.003+widthAA,edge);
    float tooth=.019*agePatch+.013*scuff+.009*pit+.012*threads;
    // Only the upper lip of the fitted board protrudes into the 35 mm gap.
    float upperLip=1.-smoothstep(.002,.025,abs(span-plank-.006+tooth*.6));
    boardDust=.43*face*upperLip*detail;
    float rim=detail*(1.-smoothstep(.001,.013,abs(edge+tooth*.25-.004)));
    // Preserve the original grain and block contact. The base rush of
    // ochre shows at worn lips underneath a discontinuous red layer.
    float flake=.63*bloom+.57*flank-.37*agePatch+.26*threads+.33*scuff+.23*pit;
    float dy=abs(plank-.736*span+tooth);
    float width=min(.039,.135*span);
    float wash=(1.-smoothstep(.37*width,1.33*width+widthAA,dy))*(1.-gap);
    float red=wash*course.w*smoothstep(-.36,.125,flake);
    float ochre=(1.-smoothstep(width,1.47*width+widthAA,dy))*
      smoothstep(-.4,.16,flake+.21*loss)*(1.-red)*course.w;
    float aged=smoothstep(-.14,.47,flank+.45*bloom+.43*threads);
    vec3 timber=stockColour*vec3(1.53,1.44,1.27);
    timber+=vec3(.027,.014,.006)*(.68+aged+.53*agePatch);
    timber=mix(timber,timber*vec3(1.26,1.04,.85)+vec3(.04,.016,.004),.69*ochre);
    timber=mix(timber,vec3(.108,.017,.006)+timber*vec3(1.66,.73,.58),red);
    timber*=1.-.37*gap+.31*rim;
    stockColour=mix(stockColour,timber,face);
    float scoured=smoothstep(-.32,.40,.67*loss+scuff+.31*pit);
    vec3 shoulder=mix(stockColour*vec3(1.35,1.14,.86),valueWood*vec3(1.96,1.36,.87),scoured);
    stockColour=mix(stockColour,shoulder,seat);
    grainRough+=face*(.064*aged-.082*red+.055*gap-.076*rim)+.083*seat*scoured;
  }
`

const roles=new Map([
  ['porch',ground],['balustrade',rail],
  ...['post_red61','red_red62','postlit_red66'].map(k=>[k,surround]),
  ...['cedar_wood63','timber_wood64','edge_wood65'].map(k=>[k,screen]),
  ...['dark','cedar','under','edge'].map(k=>[k,natural])
])
const unique=[...new Set(roles.values())]

// The scanned arms, beams and posts use the same eight correction bytes
// per vertex. Share their weather, contact light, edges and dust. Select
// the stock and its mortises once per draw, independent of the camera.
const joint=`
  if(paintedWood){${posts}}
  else{
    if(bracketWood){${bracket}}else{${natural}}
    if(bracketWood||!seatedWood){${stackFinish}}
    if(seatedWood){${seatFinish({name:'timber_wood55'},true)}}
  }
`
const deck=`
  ${natural}
  if(seatedWood){${seatFinish({name:'under'})}}
`

export function woodPigment(m){
  const {surface}=m.userData
  const turned=turnedMember(m)
  const role=turned?joint:roles.get(surface)||roles.get(m.name)
  if(!role)return {id:-1,code:''}
  const seated=turned?m.name==='timber_wood55'||m.name==='timber_wood31':
    role===natural?m.name==='under':undefined
  const plate=turned?m.name==='red':undefined
  const ring=turned||role===natural
  const dust=settledWood(m)
  const id=turned?'':role===natural?'stock':unique.indexOf(role)
  return {dust,id,seated,plate,code:`
    ${role===natural?'if(!doorLeaf)':''}{
      float memberHeight=vLocalPoint.y;
      float wallRadius=memberHeight<11.?14.9825:memberHeight<16.?11.5375:
        memberHeight<25.?11.037:memberHeight<34.?10.6585:memberHeight<42.?10.2255:9.638;
      float outerStock=${ring?'smoothstep(-1.1,-.34,vLocalPoint.z-wallRadius)':'1.'};
      float valueWood=dot(diffuseColor.rgb,vec3(.30,.56,.14));
      vec3 stockColour=diffuseColor.rgb;
      float boardDust=0.;
      ${role===natural?deck:role}
      ${dust}
      diffuseColor.rgb=mix(diffuseColor.rgb,stockColour,outerStock);
      grainRough*=outerStock;
    }
  `}
}
