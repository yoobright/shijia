import {turnedMember} from './wood-turns.js'
import {courses} from './infill-geometry.js'

// Photo keys refer to the comparison plates. These are relative coverages,
// not physical measurements of the deposit. The first clear storey has
// fewer unobstructed views, so borrow a weaker version of the porch taper.
// Columns share an atlas with flat beams in the small model. Locate the
// shoulder by its height, radial position and the actual rise of the cut.
const falloff=[.88,.48,.77,.62,.43,.68]
const heads=courses.map(({base},i)=>`vec2(${(base-.17).toFixed(3)},${falloff[i]})`)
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

// porch, corner, c3, e3, beam, e5. On a vertical cheek the height
// derivative of distance to an upper arris is negative. Recover that
// derivative in metres on the surface, independent of camera or UV axis.
// This avoids painting a bright outline around every lower cut and seam.
const bearing=`
  vec3 dxWood=dFdx(vLocalPoint),dyWood=dFdy(vLocalPoint);
  vec3 areaWood=cross(dxWood,dyWood);
  vec3 gradWood=cross(dFdx(distanceWood)*dyWood-dFdy(distanceWood)*dxWood,areaWood);
  float towardLip=-gradWood.y/max(1.e-20,dot(areaWood,areaWood));
  float lipSide=smoothstep(.31,.90,towardLip);
  float lipDust=1.-smoothstep(.001,.035+.021*fines,distanceWood);
  float upward=smoothstep(.10,.86,dustUp);
  float bearingDust=max((.25+.36*lipDust)*upward,.58*lipSide*lipDust);
  float outside=smoothstep(-.22,.09,vLocalPoint.z-wallRadius);
  // A sheltered top and the lip just below it form one powder bank.
  // Always leave the underside and the narrow dark seam itself clean.
  float ledgeWear=smoothstep(-.22,.41,.67*bloom+.86*agePatch+.58*scuff+.25*grit);
  float apronDust=1.-smoothstep(.005,.066,distanceWood+.019*fines);
  bearingDust+=.31*ledgeWear*max(apronDust*lipSide,upward);
  powder=max(powder,bearingDust*outside*thinEdge*step(7.4,memberHeight));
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
  const plane=turned?`(paintedWood&&!capPlateWood) ? ${radialPlane} : ${flatPlane}`:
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
