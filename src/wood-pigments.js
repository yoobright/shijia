import {turnedMember} from './wood-turns.js'
import {seatFinish,sillFinish} from './balcony-seats.js'
import {settledWood} from './wood-dust.js'
import {courses,pitchOf} from './infill-geometry.js'

// Colour ratios below are linear, relative to the scanned stock. No light
// direction or exposure is sampled here. The original vertex contact term
// stays multiplicative, including in recesses. The same masks control the
// roughness of intact paint, oxidised fibres and polished edges.
const rail=`
  // The 2304-pixel railing atlas is laid out by joinery type. The fifth
  // deck shows honey-coloured boards even in shade (E and SE views).
  float radius2=max(1.,dot(vLocalPoint.xz,vLocalPoint.xz));
  float cosine=dot(vLocalPoint.xz,vTowerPoint.xz)/radius2;
  // Fade the south wash across the two hips. Keep the individual
  // run's orientation below for the knots and checks on specific bays.
  float south=smoothstep(.81,.99,normalize(vTowerPoint.xz).y);
  float turn=dot(vTowerPoint.xz,vec2(vLocalPoint.z,-vLocalPoint.x))/radius2;
  bool southwest=turn<-.5 && cosine>.5;
  float upper=step(41.,memberHeight);
  float third=step(23.,memberHeight)-step(32.,memberHeight);
  float fourth=step(32.,memberHeight)-upper;
  float lowerSouth=(1.-step(23.,memberHeight))*south;
  // Pale wood is also visible on the top gallery in diffuse daylight.
  // Use the scanned long grain, not the colour of the sunset in the film.
  float bleached=upper*(.73+.23*smoothstep(-.29,.37,.76*bloom+.55*stock+.35*flank));
  float raw=clamp(.74*upper+.58*lowerSouth+.11+.15*stock+.42*flank+.29*agePatch,0.,1.);
  float bareEdge=smoothstep(.11,.38,loss+.38*pit+.12*threads);
  // The side facing the large inscription still has a red wash (00:20).
  // On the other elevation (00:34) the fourth deck is much greyer than
  // the one above. Do not reproduce the filmed shadow across the corner.
  float greyBoard=fourth*(1.-.74*south);
  float closeRail=1.-smoothstep(.005,.028,fwidth(vRail.x)+fwidth(vRail.z));
  float fleck=closeRail*smoothstep(.36,.57,pit+.53*scuff+.24*agePatch+.29*threads);
  // Roll off the strongest pale patches in the scan. Retain its checks,
  // fine grain and dark contact values, especially where boards overlap.
  float wornTone=min(1.25,.252/(.137+valueWood));
  vec3 onGrain=vec3(1.48,.892,.638);
  vec3 straw=vec3(1.71,.925,.432);
  vec3 oxide=vec3(1.71,.793,.645);
  vec3 ashWood=vec3(1.16,1.015,.895);
  if(woodBand<480.){
    // A scanned bleached course is useful evidence for the grain
    // and raised fibres, but copying its losses to every bay would
    // turn a few streaks of bare wood into a continuous white stripe.
    float seamY=.300-.005*(step(23.,memberHeight)+step(32.,memberHeight)+upper);
    float gap=vRail.z-seamY+.002*scuff+.003*flank;
    float split=closeRail*(1.-smoothstep(.0007,.0047,abs(gap)));
    float scar=stain(board*vec2(3.8,159.)+stock);
    float lower=1.-smoothstep(.125,.218,vRail.z+.044*flank+.024*scuff);
    float seam=1.-smoothstep(.004,.043,abs(gap+.012*agePatch+.005*scar));
    float line=.54*flank+.37*scar+.27*threads+.13*pit;
    // Across the centre post on the SW third gallery the two fields
    // weather differently. Long strips of paint survive down to the
    // bottom edge. At the next joint the exposed fibres run along the
    // seam. Use a per-board wash, then break it locally with the grain.
    float openBay=1.-smoothstep(.43,.79,cut);
    float whole=.98*railField+.62*bloom+.24*agePatch+.28*(openBay-.5);
    float scoured=smoothstep(-.12,.24,whole+.36*line+.11*seam+.047*lower);
    float lossPatch=smoothstep(.099,.34,whole+.33*line+.075*lower+.16*seam);
    float splinter=smoothstep(.15,.38,line+.13*whole+.11*seam);
    float weather=clamp(.046+.67*lossPatch+.54*splinter*(.19+.81*scoured)
                        +(.078*lower+.18*seam)*scoured,0.,1.);
    float coat=(1.-weather)*(1.-.74*upper);
    filmCoverage=.75*coat;
    grainAge.b*=1.-.73*coat;
    grainAge.a=mix(grainAge.a,.502,.60*coat);
    // Limit the broad chalk streak already in the base scan on intact
    // paint. Cracks, sparse exposed edges and the lower seam stay sharp.
    float density=min(.129,.041+.354*valueWood);
    float grain=density*smoothstep(.0,.013,valueWood);
    vec3 wash=vec3(1.63,.759,.601)*grain*(1.+.23*railField+.083*flank);
    vec3 dry=mix(vec3(1.53,1.075,.75),ashWood*1.25,.12+.40*third+.31*greyBoard);
    // Broad losses already reveal a pale layer in the scan. Limit
    // the extra lift on bare fibres, keeping the narrow scratches.
    vec3 fibres=valueWood*dry*wornTone*(1.+.18*line+.11*lower+.28*fleck);
    // Retained iron oxide and broad losses in adjoining runs.
    // Pale broken edges remain local, even far below the deck.
    float openRun=1.-upper;
    float lossField=smoothstep(-.37,.46,whole-.11*lower);
    vec3 worn=mix(wash,fibres,weather);
    stockColour=worn*(1.+openRun*(.07+.23*lossField)*vec3(1.24,.92,.92));
    float scratch=closeRail*smoothstep(.30,.56,line+.27*pit+.14*whole);
    stockColour+=vec3(.146,.122,.088)*scratch*weather;
    // Keep pale tears next to a split without painting the entire
    // joint white. The lower edge of the plank has scattered losses.
    float tear=seam*scoured*smoothstep(.02,.33,whole+.62*line+.32*pit)*closeRail;
    stockColour+=vec3(.074,.065,.053)*tear;
    // Keep the honey tint on five without lifting the entire gallery
    // above the worn red boards below. Let the scanned grain carry
    // the highlights on the boards, cross rails and posts alike.
    vec3 unpainted=(.059+.417*valueWood)*vec3(1.69,1.025,.688);
    stockColour=mix(stockColour,unpainted*(1.+.19*line+.22*fleck),upper);
    stockColour*=1.-.59*split;
    grainRough+=.107*weather+.075*split-.05*coat;
    if(third>.5 && southwest && vRail.x>.08 && vRail.x<1.4){
      // railphoto. A knot and a smaller open check interrupt the two
      // planks immediately right of the central post. Work in metres
      // on this one bay so the scars stay put through a UV restart.
      vec2 hole=(vRail.xx-vec2(.409,.547))*vec2(29.,21.);
      vec2 drift=vRail.zz-vec2(.347,.149)+vec2(.004,-.005)*hole+.009*flank+.005*pit;
      vec2 radii=hole*hole+drift*drift*vec2(4230.,2330.);
      float ring=min(radii.x,radii.y);
      float rim=1.-smoothstep(.63,2.17,ring+.86*flank+.47*pit);
      float hollow=1.-smoothstep(.14,.77,ring+.44*pit);
      float join=vRail.z-.226+.012*flank+.005*scuff+.008*agePatch;
      float lengthwise=smoothstep(.09,.145,vRail.x)*(1.-smoothstep(.61,1.07,vRail.x));
      float slit=lengthwise*(1.-smoothstep(.0008,.0062,abs(join)));
      float chips=1.-smoothstep(.002,.024,abs(join-.008));
      stockColour+=vec3(.159,.139,.106)*(lengthwise*closeRail*chips)*(.61+.67*pit+.65*flank+.35*agePatch);
      float openWood=max(hollow,slit)*closeRail;
      float broken=rim*closeRail;
      float peel=smoothstep(-.19,.24,.7*flank-.44*agePatch+.51*pit);
      stockColour+=vec3(.114,.101,.078)*broken*(.19+.94*peel);
      stockColour*=1.-.28*openWood;
      grainAge.b=max(grainAge.b,.83*openWood);
      grainAge.a+=.17*broken*clamp(115.*(radii.x<radii.y?drift.x:drift.y),-1.,1.);
      grainRough+=.11*openWood;
      filmCoverage*=1.-broken;
    }
    if(upper>.5 && closeRail>0.){
      // One knothole with a tapering check in an outer bay (01:00).
      // The position is inferred. Keep it off the adjacent upright and
      // vary the position by facet, even after instance compaction.
      float along=(turn<-.16?-1.:1.)*vRail.x;
      float centre=mix(vRail.w,vRailEnds.x,.32+.19*(1.-cosine)+.10*turn);
      float dx=along-centre;
      float dy=vRail.z-.343-.042*turn-.016*dx+.010*flank+.006*scuff+.003*pit;
      vec2 offset=vec2(dx*21.,dy*36.);
      float eye=dot(offset,offset);
      float trail=(1.-smoothstep(.001,.012,abs(dy)))*(1.-smoothstep(.12,.31,abs(dx+.18)));
      float split=closeRail*max(1.-smoothstep(.06,.89,eye),trail);
      float lip=closeRail*(1.-smoothstep(.57,1.86,eye));
      stockColour*=1.-.42*split+.19*lip;
      grainAge.b=max(grainAge.b,.78*split);
      grainAge.a+=clamp(135.*dy,-1.,1.)*(.28*split+.11*lip);
      grainRough+=.11*split;
    }
  }else if(woodBand<928.){
    // The worn top of the rounded handrail is smoother than its underside.
    float rub=crown*smoothstep(-.43,.20,loss+.33*flank);
    float polished=1.-smoothstep(.022,.046,vRail.y+.014*flank+.011*scuff);
    float worn=max(polished,rub);
    vec3 hand=mix(mix(oxide,onGrain,.60*raw),ashWood*1.55,worn*.77);
    float plain=min(.151,.041+.46*valueWood);
    stockColour=mix(stockColour,mix(plain,valueWood,worn)*hand,.80);
    // On the uppermost deck the pale grip wraps onto the outside of
    // the rail. The underside keeps its darker red-brown finish.
    float grip=(1.-smoothstep(.043,.114,vRail.y+.017*flank))*(upper+.31*greyBoard);
    // In e4 the sides of the handrail retain rose-red pigment even
    // where the top has been rubbed smooth by hands.
    float red=fourth*south*(1.-.42*rub);
    stockColour=mix(stockColour,vec3(1.83,.786,.762)*(.103+.58*valueWood),.88*red);
    stockColour=mix(stockColour,valueWood*vec3(2.14,1.73,1.13),.84*grip);
    stockColour*=mix(1.,wornTone,worn)*(.98+.13*worn+.08*flank+.30*fleck);
    stockColour=mix(stockColour,valueWood*vec3(1.71,1.47,1.24),.86*bleached);
    grainAge.b*=.48;
    filmCoverage=(.78-.41*worn)*(1.-.46*raw);
  }else if(woodBand<1232.){
    // The narrow lower frame is painted. A broken line of exposed
    // wood remains along its lip, independently of the larger joist.
    float edge=max(lipWear,1.-smoothstep(.004,.022,abs(vRail.z-.102+.009*scuff)));
    float wound=.81*railField+.37*flank+.49*agePatch+.22*threads+.16*pit;
    float rub=smoothstep(.063,.434,wound+.18*edge+.12*lowerSouth);
    vec3 dull=vec3(1.59,.778,.597)*min(.136,.045+.38*valueWood);
    vec3 worn=(.027+.87*valueWood)*vec3(1.36,1.06,.86)*(.92+.17*flank+.34*fleck);
    // e4. Above the pale posts on the south, both grip and short
    // collars keep a dull red face. Most of the white losses follow
    // the upper edge of the long bar, broken up along the grain.
    float redLip=fourth*south*(1.-smoothstep(.43,.53,vRail.y));
    rub*=1.-.70*redLip;
    dull*=1.+redLip*vec3(.43,-.05,.01);
    stockColour=mix(dull,worn,.16+.76*rub);
    float weathered=closeRail*smoothstep(.13,.37,wound+.31*scuff+.14*flank);
    float arris=1.-smoothstep(.003,.058,abs(vRail.y-.354+.032*scuff+.015*pit));
    stockColour+=redLip*arris*weathered*vec3(.138,.133,.12);
    stockColour=mix(stockColour,(.043+.44*valueWood)*vec3(1.68,1.0,.664),upper);
    grainRough+=.095*rub+.07*fleck;
    grainAge.b*=.28+.51*rub;
    filmCoverage=.69*(1.-rub);
  }else if(woodBand<1584.){
    // Posts lose paint on the head, with streaks down the vertical grain.
    float crownLoss=1.-smoothstep(.01,.19,vRail.y+.044*flank+.019*pit);
    float wearPost=clamp(.66*bareEdge+.66*crownLoss+.16*raw,0.,1.);
    float upright=smoothstep(.09,.46,flank+.45*agePatch+.15*threads);
    float wash=max(wearPost,(.85*greyBoard+.72*upper)*upright);
    // South gallery four. The short upper post is painted and
    // sits on the bare lower frame, with an abrupt change of stock.
    float collar=fourth*south*smoothstep(.51,.59,vRail.z);
    wash*=1.-.70*collar;
    stockColour=mix(stockColour,valueWood*mix(oxide,ashWood*1.48,wash),.70);
    stockColour=mix(stockColour,vec3(1.81,.779,.727)*(.075+.48*valueWood),.68*collar);
    stockColour*=wornTone*(1.-.21*(1.-smoothstep(.10,.23,vRail.z+.07*flank))+.30*fleck);
    float foot=fourth*south*(1.-smoothstep(.27,.54,vRail.z+.17*flank+.056*pit));
    stockColour=mix(stockColour,vec3(1.26,1.09,.898)*(.077+.86*valueWood),foot*(.67+.25*upright));
    grainRough+=.07*wash+.09*foot;
    filmCoverage=.50*(1.-wash)*(1.-foot);
    stockColour=mix(stockColour,(.059+.48*valueWood)*vec3(1.63,1.063,.78),.95*upper);
  }else if(woodBand<1940.){
    stockColour=mix(stockColour,valueWood*mix(onGrain,straw*1.16,.60+.30*raw),.68);
    // The fascia under the panel has local losses at its lower edge.
    // Keep the thin cover above and the perpendicular end cuts separate.
    float rim=1.-smoothstep(-.371,-.266,vRail.z+.052*agePatch+.027*scuff);
    float chips=rim*smoothstep(.02,.39,bloom+.76*flank+.38*agePatch);
    float pores=closeRail*chips*smoothstep(.13,.46,scuff+.76*pit+.28*threads);
    stockColour*=mix(vec3(.975,.974,1.025),vec3(.98,.88,.74),upper)+.115*flank;
    stockColour=mix(stockColour,valueWood*vec3(1.78,1.42,1.09),.60*bleached);
    float bareTone=dot(stockColour,vec3(.30,.56,.14));
    stockColour*=mix(1.,clamp(.57+.117/max(.044,bareTone),.73,1.21),.60);
    stockColour*=1.-.15*chips-.44*pores;
    stockColour=mix(stockColour,vec3(1.63,1.08,.73)*(.13+.31*valueWood),
                    .37*third*(1.-chips));
    // railphoto. The fascia ends 12 mm short of the plank above.
    // This narrow reveal is the edge of the deck, with a dull paint
    // return and local pale interruptions, not a strip of fresh end grain.
    float deckLip=smoothstep(-.034,-.012,vRail.z)*(1.-smoothstep(.005,.033,vRail.z));
    float scrub=smoothstep(-.12,.38,.56*agePatch+.67*flank+.56*scuff+.13*pit);
    vec3 lipWood=mix(vec3(.104,.063,.052),vec3(.336,.252,.188),scrub);
    stockColour=mix(stockColour,lipWood*(1.+.17*threads+.25*bloom),.80*deckLip);
    grainRough+=.081*deckLip;
    // Long open checks in the exposed bearer, especially below the
    // southwest third gallery. Their lips interrupt the lighter fibres.
    float broadSplit=closeRail*smoothstep(-.21,.21,flank+.53*bloom+.16*agePatch)*
      (1.-smoothstep(.001,.007,abs(vRail.z+.342+.004*threads+.005*bloom+.002*scuff)));
    if(third>.5 && southwest && vRail.x<.0){
      // A long drying check opens in the exposed bearer below the
      // same bay. The lower lip scales away in shorter segments.
      float extent=smoothstep(-1.79,-1.04,vRail.x)*(1.-smoothstep(-.25,-.085,vRail.x));
      float path=vRail.z+.333+.017*bloom+.012*flank+.005*scuff+.003*threads;
      float chip=stain(vec2(84.*vRail.x+17.*path,12.*path));
      float gap=abs(path);
      float lip=smoothstep(.035,.41,chip+.52*pit+.48*agePatch);
      float margin=1.-smoothstep(.003,.015+.016*lip,gap);
      float scar=extent*closeRail*(1.-smoothstep(.002,.009+.002*lip,gap));
      float fleck=lip*(1.-smoothstep(.001,.036,abs(path+.014)));
      stockColour+=vec3(.119,.103,.083)*closeRail*extent*(margin*(.37+.51*lip)+.63*fleck);
      float nib=smoothstep(.19,.54,chip+.26*pit)*(1.-smoothstep(.002,.040,-path+.011*flank));
      scar=max(scar,nib*extent*closeRail*(1.-smoothstep(-.004,.003,path)));
      grainAge.b=max(grainAge.b,.85*scar);
      grainAge.a+=clamp(path*94.,-1.,1.)*.27*margin*extent;
      broadSplit=mix(broadSplit,scar,extent);
    }
    stockColour*=1.-.55*broadSplit;
    grainRough+=.14*broadSplit;
    grainRough+=.11*chips+.09*pores;
  }else{
    stockColour=mix(stockColour,valueWood*mix(ashWood*1.24,onGrain,.66-.51*bareEdge),.49);
    float frayed=smoothstep(-.05,.45,.65*agePatch+scuff+.54*pit);
    float cornerCut=smoothstep(-.49,-.12,abs(vRail.x)-vRailEnds.x);
    // Unpainted joist ends below the planks have tight cross grain.
    // Leave their end checks intact without the large, cloudy patches
    // taken from the ochre paint on the caps in the same atlas strip.
    float joist=1.-step(.0,vRail.z);
    vec3 bareEnd=(.128+.33*valueWood)*vec3(1.51,1.06,.79);
    stockColour=mix(stockColour,bareEnd,.85*joist);
    stockColour*=(.934+.076*joist)-.17*cornerCut-(.19-.11*joist)*frayed;
    stockColour=mix(stockColour,vec3(1.47,1.047,.71)*(.087+.52*valueWood),.85*upper);
    grainRough+=.076+.084*frayed;
  }
`

// Relative colours from the registered plates. No photographed shadow
// or highlight is baked into the grain. The three puzuo stocks share the
// same map, including the end-grain islands in its last quarter.
const bracket=`
  float reach=smoothstep(.13,1.35,stockDepth);
  float endWood=1.-vSeason.w;
  float bare=smoothstep(-.16,.49,loss+.22*flank+.12*threads+.15*reach);
  float flake=smoothstep(.02,.46,.32*stock-.79*agePatch-.65*flank+.24*pit-.17*reach);
  float rub=clamp(.48*bare+.31*endWood+.17*scuffed,0.,1.);
  // e0, e1, e2, e3, wing4, e5. The high east bay retains a redder
  // coat, while the south return on three is more grey than its cuts.
  float red=memberHeight<11.?.64:memberHeight<16.?.46:memberHeight<25.?.29:
    memberHeight<34.?.19:memberHeight<42.?.27:.65;
  vec3 earth=mix(vec3(1.42,.945,.70),vec3(1.79,.685,.54),red*(.34+.66*flake));
  vec3 worn=mix(vec3(1.51,1.08,.735),vec3(1.27,1.045,.92),.47*endWood+.27*bare);
  vec3 hue=mix(earth,worn,rub);
  if(memberHeight>45.)hue*=vec3(1.08,.965,1.055);
  stockColour=mix(stockColour,valueWood*hue*(1.11+.13*rub),.88);
  // Film follows the sheltered long grain. Keep the same mask through
  // the dust and lighting stages. End cuts and eroded rolls are porous.
  timberFilm=outerStock*vSeason.w*(1.-bare)*(.26+.74*flake)
    *(1.-.72*scuffed)*(.48+.52*red)*(1.-.47*reach);
  grainRough+=.064*bare+.073*endWood-.021*flake;
`

const screen=`
  // Sheltered heads, exposed sill and old vertical water tracks.
  // Vary the wash by storey and piece without following the sun.
  float exposure=memberHeight<24.?.84:memberHeight<32.?.94:memberHeight<41.?.76:.88;
  float weathered=exposure*(.56+.28*smoothstep(.08,1.8,vRebate.z)+.16*stock);
  float streak=stain(vec2(48.*(vTowerPoint.x+.57*vTowerPoint.z),2.4*memberHeight));
  float raw=smoothstep(.16,.51,loss+.36*scuff+.19*pit+.16*streak+.27*(weathered-.55));
  // In the 20–22 s and 34 s views the shaded fourth-storey lattice
  // keeps a brown-grey film. More honey-coloured grain shows on five.
  float highLeaf=step(41.,memberHeight);
  float fourthLeaf=step(34.,memberHeight)-highLeaf;
  float strippedLeaf=smoothstep(.12,.56,raw*.42+streak*.39+.63*agePatch+.26*threads);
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
    // Worn roll above the lattice. The recessed land immediately
    // behind it is matte. Both masks turn with the physical moulding.
    float arris=crown*(.41+.47*strippedLeaf);
    float stainEdge=1.-smoothstep(.001,.040,rim.x+.006*flank);
    wash*=1.-.10*stainEdge+.13*arris;
    grainRough+=.045*weathered-.06*clean-.093*arris+.034*stainEdge;
  }else if(tag<4.5){
    float barePanel=tag>3.5?.28:.64;
    wash=mix(stained,fresh,barePanel+.26*raw)*1.09;
    if(tag<3.5){
      // A head panel is sheltered. Horizontal wear at waist height is
      // interrupted by the stiles and does not run across the recess.
      float waist=step(.52,vRebate.z);
      float rubbed=waist*smoothstep(.0,.053,rim.x)*(.38+.6*strippedLeaf);
      wash*=1.055+.18*rubbed;
      grainRough+=.046*(1.-waist)-.058*rubbed;
    }else{
      // The skirt below the grid is streaked vertically in the side
      // light at 58–62 s. Colour loss dies back into the covered rebate.
      float broken=strippedLeaf*smoothstep(.003,.031,depthWood);
      float wick=1.-smoothstep(.0,.29,vCuts.z+.065*agePatch+.027*scuff);
      wash=mix(wash,vec3(1.80,1.26,.837),broken*(.49+.32*highLeaf));
      wash*=1.-wick*(.19+.13*streak);
      grainRough+=.068*broken+.041*wick;
    }
    grainRough+=.05*raw;
  }else{
    wash=mix(vec3(1.48,.93,.768),vec3(1.21,1.,.87),.35+.54*raw);
    float ash=smoothstep(.24,.91,vDustUp);
    // Keep rubbed edges from brightening the whole face of a thin muntin.
    wash*=vec3(.87,.90,.96)*(.95+.062*stock+.088*ash);
    wash=mix(wash,vec3(1.10,1.,.91),.31*fourthLeaf*(1.-raw));
    grainRough+=.044;
  }
  wash*=mix(vec3(1.),vec3(.82,.87,.91),fourthLeaf);
  wash*=mix(vec3(1.),vec3(1.024,1.,.946),highLeaf);
  // Broad rails and the sheltered recessed panel hold a lighter, matte
  // dressing. A lattice stick exposes less of it than a horizontal rail.
  float panel=step(2.5,tag)*(1.-step(3.5,tag));
  wash*=mix(vec3(1.),vec3(1.22,1.14,1.04),panel);
  wash*=vec3(1.023,1.05,1.067);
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
  // The broad red planks are more intact at the protected head than on
  // the flanks. Quiet the pale wash near the inscription but leave checks.
  float protectedHead=1.-smoothstep(.14,.77,vRebate.z+.11*agePatch);
  float washLoss=smoothstep(.08,.56,.43*flank+.45*agePatch+.27*pit+.54*loss);
  vec3 redFilm=vec3(1.53,.837,.757)*(.48*valueWood+.057);
  stockColour=mix(stockColour,redFilm,(.54+.21*protectedHead)*(1.-.73*washLoss));
  stockColour*=vec3(.975,1.040,1.055);
  grainAge.b*=.31+.53*washLoss;
  grainRough+=.064*washLoss;
  filmCoverage=(.44+.19*protectedHead)*(1.-washLoss);
  if(vJamb.z>.5 && vTowerPoint.z>10.34){
    vec2 st=vec2((2.5+51.*vJamb.x)/112.+.5*step(0.,vLocalPoint.x),vJamb.y/1.46);
    vec4 ink=texture2D(jambInk,st);
    // The photographed handrail was excluded from the mask. Continue
    // the wood and the faded ground through obscured areas, not text.
    float letters=(ink.r-.753)*ink.a*(1.-smoothstep(.974,1.,st.y));
    float nick=smoothstep(.44,.76,.42*loss+.52*agePatch+.24*pit+.21*scuff);
    float cutEdge=1.-smoothstep(.0,.042,min(vJamb.x,1.-vJamb.x));
    vec3 lapis=mix(vec3(.080,.112,.157),vec3(.146,.166,.184),peeled);
    lapis*=clamp(1.+1.31*letters,.18,1.36)*(.79+1.5*valueWood);
    stockColour=mix(lapis,stockColour,.035+.47*nick+.29*cutEdge);
    grainRough+=.048+.041*letters+.067*nick;
    filmCoverage*=nick;
    grainAge.b*=.28;
  }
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
  if(memberHeight<11.){
    // A red-brown layer survives under the projecting plate.
    float intact=beam*(1.-.75*stripped);
    stockColour*=mix(vec3(1.),vec3(.96,1.018,.99),intact);
    float rubbed=smoothstep(-.05,.41,bloom+.50*flank+.35*agePatch+.20*pit);
    float kept=(.93-.56*rubbed)*beam;
    stockColour=mix(stockColour,valueWood*vec3(1.81,1.06,.99),kept);
    float lowerBeam=smoothstep(.012,.084,gap)*(1.-smoothstep(.147,.278,gap));
    stockColour*=1.+.28*lowerBeam*beam;
    timberFilm=outerStock*intact*(.59-.27*rubbed);
    // EA0. The broad architrave is more fibrous than the plate directly
    // above it. Long troughs erode along the grain, with short dark lips.
    if(!capPlateWood && abs(vTowerPoint.x-15.0675)<.001 &&
       abs(vLocalPoint.z-15.0675)<.001 && gap>.0 && gap<.35){
      float timberDetail=1.-smoothstep(.009,.027,fwidth(memberHeight));
      vec2 fibre=vec2(vLocalPoint.x*14.6,gap*39.+.38*flank+.31*agePatch+.21*threads);
      float rift=stain(fibre)+.087*pit+.23*threads+.22*scuff;
      float depression=smoothstep(.034,.32,-rift)*timberDetail;
      float fray=smoothstep(.05,.33,rift)*timberDetail;
      float weathered=smoothstep(1.07,3.16,vLocalPoint.x);
      stockColour*=vec3(1.16,1.18,1.20)*(1.+(1.+.282*weathered)*(.249*fray-.376*depression));
      timberFilm*=1.-.58*fray;
      grainRough+=.087*fray+.059*depression;
    }
  }
  // e2 / beam / e5 show an older grey-red layer on the east posts.
  // Shoulders and the beam soffit retain a connected dull film. Expose
  // streaks of grey fibres rather than tinting every grain bright red.
  if(memberHeight>17. && !capPlateWood){
    float second=1.-step(24.,memberHeight);
    float reach=1.-beam;
    // A connected film survives around the shaft. On a post the
    // isolated dry streaks follow the upright grain, even at the taper.
    float age=.69*bloom+.38*flank+.13*stock+.24*agePatch;
    float opening=smoothstep(.14,.54,age+.10*pit+.07*reach);
    float binder=clamp(.96-.63*opening-.13*edgeFibres,.0,1.);
    vec3 coat=mix(vec3(1.752,.756,.658),vec3(1.49,.768,.766),step(41.,memberHeight));
    vec3 timber=vec3(1.205,.998,.922);
    float ground=.51*valueWood+min(.032,.45*valueWood);
    float covered=ground*(1.-.08*beam);
    stockColour=mix(valueWood*timber,covered*coat,binder);
    // A weathered shaft still retains its red wash under the faded
    // grain. Compress the brightest flecks, independent of exposure.
    stockColour*=1.-.19*smoothstep(.09,.23,valueWood)*reach;
    stockColour*=1.-.092*second*reach;
    float chip=smoothstep(.42,.67,pit+.44*scuff+.32*threads)*(.095+.91*opening);
    float scratch=smoothstep(.26,.56,flank+.46*threads+.20*agePatch);
    stockColour=mix(stockColour,valueWood*vec3(1.26,1.01,.84),.58*scratch*reach*(.22+.78*opening));
    stockColour+=chip*vec3(.164,.152,.125);
    grainRough+=.064*opening+.10*chip;
    grainAge.b*=1.-.59*binder;
    timberFilm=outerStock*binder*.59*(1.-chip);
    // e2 / corner. There is still red in the long cheeks of the post.
    // The rounded head has lost much more of its film. On the beam the
    // tear follows the bottom arris horizontally and stops at the joint.
    if(second>.5 && gap>-.02 && gap<1.64 && stockDepth>-.28){
      // Alongside the hip are two straight posts at ±2.081 m in
      // each bay (part 203). Both project in front of the beam.
      float x=abs(vLocalPoint.x);
      float axis=min(abs(x-.41421356*wallRadius),abs(x-2.081));
      // The lintel is one flat plane, 85 mm outside the post line.
      // A cylindrical mask alone would also reach its visible cheeks.
      float face=step(.8,vTimberNormal.z)*(1.-smoothstep(.0001,.0015,abs(stockDepth-.085)));
      float shaft=(1.-face)*(1.-smoothstep(.292,.327,length(vec2(axis,stockDepth))));
      float easting=smoothstep(7.8,10.2,vTowerPoint.x);
      float south=smoothstep(9.85,10.6,vTowerPoint.z);
      // b2, c2 and e2. The protected face beside the south plaque
      // retains a full wash. The next bay has scattered losses, then
      // a deep grey, split shoulder on the east. Follow vertical fibres
      // well below the lintel and taper the wear within the shaft.
      float wearZone=shaft*(1.-.82*south)*(.73+.28*easting);
      float run=stain(vec2(14.7*(vTowerPoint.x-.68*vTowerPoint.z),2.72*memberHeight));
      float shoulder=(1.-smoothstep(.22,1.16,gap+.35*agePatch+.21*flank+.36*run))*wearZone;
      float member=(1.-shaft)*(1.-smoothstep(.323,.39,gap));
      float bottom=member*smoothstep(.122,.303,gap+.128*flank+.057*scuff);
      float positionLoss=.78*agePatch+.42*bloom+.47*flank+.28*scuff+.24*pit+shaft*.51*run;
      float flakes=smoothstep(.062,.34,positionLoss+.39*shoulder+.30*bottom+.08*wearZone);
      float reachDown=1.-smoothstep(.72,1.47,gap+.14*agePatch);
      float wear=clamp((.46*wearZone+.65*shoulder+.67*bottom+.34*member)*flakes,.0,1.)*reachDown;
      float plain=shaft*south*reachDown;
      stockColour=mix(stockColour,vec3(1.71,.792,.676)*(.051+.29*valueWood),.75*plain);
      grainAge.b*=1.-.77*plain;
      vec3 stockGrey=valueWood*vec3(1.11,.967,.943)*(.82+.31*scuff+.32*threads);
      stockColour=mix(stockColour,stockGrey,wear);
      stockColour*=1.-.21*shoulder-(.21-.19*run)*wearZone*reachDown;
      float flint=smoothstep(.30,.55,.81*pit+.67*scuff+.28*threads+.25*run);
      float edge=wear*(.17+.86*flint);
      stockColour+=vec3(.086,.071,.054)*edge;
      grainAge.b*=1.+.61*wear-.52*shaft;
      grainAge.a=mix(grainAge.a,.502,.25*shaft);
      timberFilm*=1.-wear;
      grainRough+=.092*wear;
    }
  }
  // The broad horizontal below the third-storey dragon. The worn
  // upper half continues past the plaque in b3, c3 and e3. Stop
  // at the column cheeks and leave the adjacent return in its own coat.
  // Identify the flat face by stock depth. Its vertex normal rolls
  // towards the underside long before the real lower arris.
  if(!capPlateWood && abs(vTowerPoint.z-vLocalPoint.z)<.001 && abs(stockDepth-.085)<.001 &&
     memberHeight>29.51 && memberHeight<29.865){
    float edge=gap+.061*agePatch+.068*flank+.039*scuff+.052*threads+.053*bloom;
    float pale=(1.-smoothstep(.142,.256,edge))*
      smoothstep(.006,.077,gap)*(1.-smoothstep(3.57,4.12,abs(vLocalPoint.x)));
    float binder=smoothstep(-.44,.47,loss*.38+.48*agePatch+.46*flank+.26*threads);
    float opened=pale*(.506+.201*binder)*(1.-.129*smoothstep(1.37,2.41,vLocalPoint.x));
    stockColour*=vec3(.924,1.084,1.047);
    // A warm light ground over the horizontal wood grain. Residual
    // paint remains on the lower edge and in recesses of the grain.
    vec3 grain=vec3(1.52,1.002,.804)*(.100+1.34*valueWood)*(.97+.19*flank+.16*scuff);
    stockColour=mix(stockColour,grain,opened);
    timberFilm*=1.-.87*opened;
    grainRough+=.096*opened;
    grainAge.b*=1.-.64*opened;
  }
  // Porch, e2 and beam. The plate under the feet has a worn upper
  // edge and scattered pale runs. Never drag them down the round posts.
  // The splayed fifth-storey end is a continuation of the ledge.
  // Its exposed grain catches the same chalky runs as the face.
  bool cutPlate=memberHeight>46.31 && vTimberNormal.z>.51 && vTimberNormal.z<.62 &&
    abs(vTimberNormal.x)>.78 && abs(vLocalPoint.x)>4.26;
  if(capPlateWood && gap<.001 && gap>-.171 && (vTimberNormal.z>.98||cutPlate)){
    float drop=gap+.170;
    float detail=1.-smoothstep(.004,.025,fwidth(memberHeight));
    float along=vLocalPoint.x+.29*vTowerPoint.x+.37*vTowerPoint.z;
    float line=stain(vec2(along*108.+1.76*bloom+.86*agePatch+.43*flank,drop*5.+memberHeight));
    float deckMark=step(45.,memberHeight)*step(9.,vTowerPoint.x);
    float cornerMark=step(20.,memberHeight)*step(memberHeight,22.)*
      smoothstep(2.38,2.98,abs(vLocalPoint.x));
    // e5 and beam show a much darker cap under the plaster, flecked
    // from above. Follow the true 185 mm face, not the overhanging
    // blocks or the vertical column behind. Retain the lower red beam.
    float fascia=cutPlate?1.:1.-smoothstep(.002,.008,abs(vLocalPoint.z-wallRadius-.185));
    float lowPorch=1.-step(10.,memberHeight);
    // The east fifth gallery shows clusters below the bearings and
    // a quieter centre. On two a shorter splash survives at the hip.
    float seatDistance=abs(abs(vLocalPoint.x)-1.8245);
    float beside=smoothstep(.18,.34,seatDistance+.069*flank+.027*scuff);
    // Perching and runoff produce groups of marks, with clear timber
    // between them. The grain breaks up their lower ends independently.
    float perch=smoothstep(-.093,.212,.76*bloom+agePatch+.28*flank);
    float trailArea=deckMark*beside*(.16+.84*perch);
    if(cutPlate)trailArea=max(trailArea,deckMark*(.68+.32*perch));
    float atHip=abs(abs(vLocalPoint.x)-.41421356*wallRadius);
    cornerMark*=smoothstep(.088,.267,atHip)*(1.-smoothstep(1.5,2.03,atHip));
    float scale=mix(.095,1.,max(trailArea,cornerMark*(.19+.81*perch)));
    float cluster=smoothstep(-.15,.32,agePatch+.31*bloom+.35*flank+.47*line);
    float reach=.018+(.034+.126*cluster)*scale;
    float trail=1.-smoothstep(.003,reach,drop+.041*pit+.046*scuff);
    float streak=detail*trail*smoothstep(.21,.46,line+.22*scuff+.38*pit)*scale;
    float chip=smoothstep(.13,.51,flank+.64*threads+.54*scuff+.31*pit);
    float arris=detail*(1.-smoothstep(.002,.024,abs(drop+.017*agePatch)));
    vec3 bare=mix(vec3(1.21,1.03,.96)*valueWood,vec3(.24,.178,.124),.32);
    stockColour=mix(stockColour,bare,chip*(.24+.64*arris));
    // Oxide survives on the sheltered lower return. On the porch,
    // pale specks interrupt its darker umber surface. Only the
    // east fifth-storey plate carries closely spaced chalky trails.
    float lowerEdge=smoothstep(.123,.166,drop+.011*scuff+.006*pit);
    float ashSpot=detail*smoothstep(.34,.54,pit+.5*scuff+.3*flank);
    float chalk=trailArea*detail*smoothstep(-.083,.38,line+.37*scuff+.34*pit)
                *(1.-smoothstep(.026,.143,drop+.092*agePatch+.056*scuff));
    float wash=cornerMark*detail*perch*smoothstep(.084,.34,line+.29*scuff+.12*pit)
        *(1.-smoothstep(.065,.187,drop+.036*agePatch));
    if(cutPlate)chalk+=.52*detail*trailArea*smoothstep(.07,.42,line+.5*pit+.26*flank)*trail;
    float deposit=fascia*min(1.,.58*chalk+.41*ashSpot*(lowPorch+trailArea)+streak+.61*wash);
    vec3 film=mix(vec3(.88,.9,.96),vec3(.55,.63,.83),max(lowPorch,deckMark));
    film=mix(film,vec3(.85,.90,.84),lowPorch);
    film=mix(film,vec3(.44,.475,.54),cornerMark*(.87-.29*chip));
    // The projected short return at a capital and the cap in the bay
    // share a dull ground. No bright rectangle over the corner post.
    vec3 umber=valueWood*mix(vec3(1.22,.79,.74),vec3(1.33,1.04,.87),chip);
    stockColour=mix(stockColour,umber,lowPorch*(.64-.23*arris));
    if(lowPorch>.5 && abs(vTowerPoint.x-vLocalPoint.z)<.001)
      film*=vec3(.724,.823,1.16);
    stockColour*=mix(vec3(1.),film*(1.-.30*lowerEdge),fascia);
    timberFilm*=1.-max(chip,deposit);
    stockColour=mix(stockColour,vec3(.52,.462,.385)*(.91+.48*pit+.27*scuff),deposit);
    grainRough+=.14*deposit+.071*chip-.056*lowerEdge*fascia;
    grainAge.a+=.19*deposit*pit;
    // B3/C3/E3 and porch: pale at top and foot even on opposing
    // elevations. The oblique east view has no resolved side face.
    // See docs/plate-marks.md for the missing and ambiguous stations.
    if(fascia>.99 && (lowPorch>.5 || abs(memberHeight-29.949)<.09)){
      vec2 widthXY=max(fwidth(vec2(vLocalPoint.x,drop)),vec2(.0003));
      float ax=abs(vLocalPoint.x);
      if(abs(ax-(lowPorch>.5?4.9:3.12))<.49){
        const vec4 marks[16]=vec4[16](
          // Left position, contrast, right position, contrast.
          // Porch then storey 3, starting south and turning east.
          vec4(0.,0.,4.86,.95),vec4(4.75,.75,5.06,.62),
          vec4(4.958,.72,4.922,.93),vec4(4.734,.75,4.771,.69),
          vec4(5.048,.70,4.837,.72),vec4(0.),vec4(5.,.65,4.927,.61),vec4(0.),
          vec4(3.144,.39,3.106,.67),vec4(3.15,.75,3.14,.9),
          vec4(3.154,.78,0.,0.),vec4(3.163,.65,0.,0.),
          vec4(3.074,.7,0.,0.),vec4(3.145,.19,3.06,.17),
          vec4(3.119,.49,3.132,.46),vec4(3.14,.64,3.14,.56));
        int dir=int(floor(1.273239545*atan(vTowerPoint.x,vTowerPoint.z)+8.5))%8;
        vec4 row=marks[dir+(lowPorch>.5?0:8)];
        vec2 at=vLocalPoint.x<0.?row.xy:row.zw;
        vec2 delta=abs(vec2(ax-at.x,drop-.091));
        vec2 aa=clamp((.051-delta)/widthXY+.5,0.,1.);
        aa*=min(vec2(1.),.102/widthXY);
        float tip=smoothstep(-.58,.58,(delta.y-delta.x)/length(widthXY));
        // Compare each patch with its own flanking timber. Patches
        // on the north-west third have darkened even on the pale tips.
        float value=dot(stockColour,vec3(.30,.56,.14));
        vec3 ground=vec3(1.11,1.,.92)*(.022+.82*value);
        vec3 signColour=ground*mix(.32-.136*at.y,.507+3.16*at.y*at.y,tip);
        float dye=(.78+.16*at.y+.11*scuff+.058*threads)*aa.x*aa.y;
        // On the eastern porch the right mark survives as two
        // narrow strokes in 13 and tapers at the centre in 214/245.
        if(lowPorch>.5 && dir==2 && vLocalPoint.x>0.){
          float band=abs(delta.y-.034+.003*flank);
          float wear=1.-smoothstep(.010,.022+widthXY.y*.5,band);
          float neck=smoothstep(-.011,.008,delta.y+.01-.65*delta.x);
          // In all three images the two tips are paler than
          // the plate. Very little of either dark side survives.
          signColour=mix(ground*.83,ground*vec3(4.13,3.73,3.21),neck);
          dye*=.22+.78*wear;
        }
        stockColour=mix(stockColour,signColour,clamp(dye,0.,1.));
        timberFilm*=1.-.89*dye;
      }
    }
  }

`

const ground=`
  // One mineral wash around the ring. Long furrows continue down the
  // shaft, while the protected neck and inner face retain more binder.
  // Do not apply a second orientation threshold to the pigment or gloss.
  float strip=smoothstep(-.32,.41,.29*flakes+.46*streak+.33*loss+.12*fine);
  float stripped=clamp(.799*bare+.122*strip+.089*front+.210*base-.084*neck,0.,1.);
  float solid=(1.-stripped)*(1.-base);
  vec3 washPost=vec3(1.698,.775,.691);
  vec3 fibresPost=vec3(1.064,1.039,.979);
  float postValue=mix(valueWood,.054+.39*valueWood,.73*solid);
  stockColour=mix(stockColour,postValue*mix(washPost,fibresPost,stripped),.84);
  stockColour*=1.+.084*threads+.067*streak;
  // Grey splash mark above the stone foot, interrupted by vertical splits.
  float wick=1.-smoothstep(.08,.24,h+.13*streak+.036*fine+.12*flakes);
  float chalk=wick*smoothstep(-.18,.48,.51*flakes+.78*streak+.31*fine);
  stockColour=mix(stockColour,vec3(1.10,1.,.93)*valueWood,.44*wick);
  stockColour+=vec3(.034,.033,.032)*chalk*(1.-.44*solid);
  grainRough+=.13*stripped-.048+.069*chalk;
  filmCoverage=.42*(1.-stripped)*(1.-chalk);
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
  // The continuous beam behind the top jump is much darker than the
  // exposed lip. Follow the porch course, including its returned ends.
  if(memberHeight>9.20 && memberHeight<9.85){
    float canopy=smoothstep(9.20,9.33,memberHeight)*(1.-smoothstep(9.65,9.85,memberHeight));
    stockColour*=mix(vec3(1.),vec3(.85,.88,.91),canopy);
  }
`

// The six sets of rear rails share their section with the fitter.
// The front of a short arm was only 8.5 mm from the old rail. Broad
// depth tests put its paint, joints and dust across the arm in front.
const byHeight=expr=>courses.map((c,i)=>
  (i===5?'':'memberHeight<'+[11,16,25,34,42][i]+'.?')+expr(c)+(i===5?'':':')).join('\n    ')
const stackFinish=`
  vec4 course=${byHeight(c=>'vec4('+[(c.base+c.h),pitchOf(c),c.reveal,c.board].map(v=>v.toFixed(6)).join(',')+')')};
  float depthRail=vLocalPoint.z-wallRadius;
  float above=memberHeight-course.x;
  float pixelRail=max(.0005,fwidth(memberHeight));
  float backEdge=course.w-depthRail;
  float shelfWidth=${byHeight(c=>(c.board-c.wall).toFixed(5))};
  float limit=${byHeight(c=>(pitchOf(c)*c.n).toFixed(6))};
  if(above>-.001 && above<limit+.001 && backEdge>-.002 && backEdge<.086){
    float rise=mod(above+.0001,course.y);
    float clear=course.y-course.z;
    float up=clear-rise;
    float lip=max(0.,vTimberNormal.y);
    float face=step(backEdge,.002)*smoothstep(.94,.995,vTimberNormal.z);
    float visible=1.-smoothstep(.006,.038,pixelRail);
    float displacement=.014*agePatch+.008*scuff+.005*pit+.009*threads;
    float exposure=smoothstep(-.21,.43,.51*loss+.59*flank+.46*scuff+.31*pit);
    // The upper surface receives dust, and the edge carries a broken
    // spill. On the vertical face leave the lower arris largely bare.
    float drip=1.-smoothstep(.002,.019+.020*exposure,abs(up+displacement));
    // Work back from the exposed lip to the actual lime return. The
    // visible ledge on five is less than half the width on two.
    float run=shelfWidth-backEdge;
    float bank=1.-smoothstep(.003,.024+.015*exposure,run+.006*scuff);
    float pinch=1.-smoothstep(.001,.009,run);
    float tread=lip*step(-.001,run);
    float scatter=smoothstep(-.2,.36,.58*agePatch+.49*flank+.37*pit);
    float ledge=visible*(.33+.54*exposure)*(.54+.61*scatter);
    boardDust=ledge*max(drip*face,tread*(.47+.53*bank)*(1.-.91*pinch));
    stockColour*=1.-.41*pinch*tread;
    float wear=visible*(1.-smoothstep(.001,.014,abs(rise+displacement)))*exposure;
    float sheltered=1.-smoothstep(.0,.039,rise);
    // Faded brown fibres are visible below the orange remnant on b2.
    // The visible red in the recess belongs to the plaster behind.
    float high=step(28.,memberHeight);
    vec3 pale=mix(vec3(1.42,1.24,1.10),vec3(1.22,1.15,1.07),high);
    vec3 wood=stockColour*pale+vec3(.029,.017,.012)*(.6+exposure);
    float oldFinish=smoothstep(.06,.51,.55*bloom-.49*agePatch+.32*flank-.27*loss);
    wood*=mix(vec3(1.),vec3(1.16,.77,.70),oldFinish*(.31+.55*sheltered));
    // In b2/c3 the last strips of pigment sit in the recess above
    // the front board. Desaturate its exposed fibres, strongest on
    // the low porch and third storey. Leave the undercut warm.
    float faded=memberHeight<11.?.69:memberHeight<16.?.32:memberHeight<25.?.45:
                memberHeight<34.?.67:memberHeight<42.?.35:.21;
    float dryGrain=faded*(.47+.53*scatter)*(1.-.74*sheltered);
    wood=mix(wood,vec3(1.25,1.06,.92)*(valueWood+.04),dryGrain);
    wood*=1.-.29*sheltered+.33*wear-.18*smoothstep(.59,1.,above/limit);
    if(memberHeight<11.)wood*=vec3(.97,1.02,1.06);
    stockColour=mix(stockColour,wood,face);
    grainRough+=face*(.092*dryGrain+.055*exposure-.084*oldFinish+.073*wear);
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
    if(!bracketWood&&!seatedWood){${stackFinish}
      ${sillFinish}
    }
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
  const film=role===rail||role===surround||role===ground
  return {dust,id,seated,plate,film,code:`
    ${role===natural?'if(!doorLeaf)':''}{
      float memberHeight=vLocalPoint.y;
      float wallRadius=memberHeight<11.?14.9825:memberHeight<16.?11.5375:
        memberHeight<25.?11.037:memberHeight<34.?10.6585:memberHeight<42.?10.2255:9.638;
      // At an octagonal hip the reflected wing belongs to the next
      // facade. Physical exposure uses the outer envelope of both.
      float stockDepth=vLocalPoint.z-wallRadius;
      ${turned?'if(bracketWood)stockDepth=max(stockDepth,.70710678*(abs(vLocalPoint.x)+vLocalPoint.z)-wallRadius);':''}
      float outerStock=${ring?'smoothstep(-1.1,-.34,stockDepth)':'1.'};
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
