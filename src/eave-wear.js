// Relative finish controls inferred from e0…5, no0…5 and petals. They are
// neither measured loss percentages nor illumination multipliers.
// Recessed strip, projecting strip, silvering, surviving end wash, water.
export const weathering=[
  [.19, .26, .48, .52, .86], // porch
  [.10, .16, .14, .26, .37],
  [.24, .43, .24, .78, .59],
  [.49, .36, .67, .49, .54],
  [.27, .43, .17, .14, .46],
  [.53, .48, .84, .33, .68]
]
const values=col=>weathering.map(row=>row[col].toFixed(2)).join(',')
const select=(name,col)=>`const float ${name}[6]=float[6](${values(col)});`

// Apply once inside the fitted square cuts and their returns. The roll
// ends, hip timbers and other cedar surfaces do not get a white coating.
export const endWear=`
  int tier=eaveLevel(vLocalPoint.y);
  ${select('endWash',3)}
  ${select('greyWood',2)}
  float weatherGrey=greyWood[tier];
  float residue=endWash[tier];
  foldWood=mix(foldWood,foldWood*vec3(.72,.84,.97),weatherGrey*.62);
`

export function paintWear(upper){
  return `
    ${select('lossRate',upper?0:1)}
    ${select('greyWood',2)}
    ${select('rainfall',4)}
    // Anchor board identity to the scarf and the true rotation. Facade
    // visibility, explosion offsets and movable lights never enter the key.
    int side=eaveSide(vLocalPoint,vTowerPoint.xz);
    vec2 stockKey=vec2(floor(segment/2.73)*13.+float(side)*29.,float(level)*41.+${upper?'23.':'91.'});
    float plank=textureLod(firingField,(stockKey+.5)/256.,0.).r-.5;
    float tilt=q.x/(.41421356*vLocalPoint.z);
    float wing=smoothstep(.68,1.,abs(tilt));
    float h=clamp(q.y/depth,0.,1.);
    float jointLoss=1.-smoothstep(.003,.095,seam+.019*wash);
    // The northern photographs show a worn stretch on the right half of
    // the porch board, and longer patches around the second-floor centre.
    float woodPatch=side==4?(level==0?smoothstep(.03,.34,tilt)*(1.-smoothstep(.53,.86,tilt)):
                 level==2?1.-smoothstep(.16,.51,abs(tilt)):0.):0.;
    vec2 origin=vec2(float(side)*21.,float(level)*31.);
    float broad,longGrain;
    stains(vec2(q.x*1.58,q.y*6.)+origin,q*vec2(3.7,96.)+origin+.27*wash,broad,longGrain);
    float fibre=.46*scrape+.28*nick+.56*longGrain;
    // Runoff follows watercourses, not the axes of the flying rafters.
    // Continue it through the step, with only a few sufficiently wet runs.
    float tilePitch=.82842712*(vLocalPoint.z-${upper?'.0245':'.0325'})/float(ordinary[level]+1);
    float path=tileBay(q.x,level,side,tilePitch);
    float route=stain(vec2(floor(path)+.0,19.)+origin);
    float trace=abs(fract(path)-.5+.061*wash+.034*nick);
    float wet=rainfall[level]*smoothstep(-.28,.32,route+.18*broad)*
      (1.-smoothstep(.011,.109,trace))*(1.-smoothstep(.031,.14,fwidth(path)));
    float streak=wet*(.71+.41*wash+.32*(1.-h));
    // Chipped edges, long exposed fibres and opaque pigment are separate
    // layers. Retain the scanned grain and the contact at both seats.
    float wornEdge=1.-smoothstep(.002,.022,abs(q.y)+.013*wash+.008*fibre);
    float wear=lossRate[level]+.21*plank+.38*broad+.20*woodPatch+.13*wing+.12*jointLoss;
    float bare=smoothstep(.39,.73,wear+.67*fibre+.26*wash+.08*pore+
              ${upper?'.17*(1.-h)-.19*shelter':'.17*(1.-h)+.27*wornEdge'}+.15*streak);
    float bleach=smoothstep(.05,.80,wear+.22*fibre+.27*wash+.24*wornEdge);
    float grey=greyWood[level];
    vec3 redLayer=mix(vec3(1.08,.87,.79),vec3(.99,.98,.98),bleach);
    vec3 paint=wood*redLayer;
    float value=dot(wood,vec3(.27,.58,.15));
    vec3 dust=vec3(1.57,1.01,.81)*(1.+.24*grey);
    vec3 raw=mix(vec3(1.97,1.24,.68),vec3(1.22,1.13,1.04),grey);
    paint=mix(paint,dust*value,(.30+.56*grey)*bleach);
    paint=mix(paint,raw*value*(1.03+.30*fibre+.16*nick),bare*.91);
    wood=mix(wood,paint,face);
    wood*=1.+face*(.19*plank+.14*broad-.38*streak-.13*jointLoss);
    roughnessFactor=clamp(roughnessFactor+face*(.07*bare+.05*bleach-.044*streak-.046),.65,.978);
    wornBevel-=.00048*face*bare*visible;
  `
}
