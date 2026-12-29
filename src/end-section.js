// A texture cell on the cross section, measured perpendicular to the
// fibres. The inclined face and short lip of the same ang share one
// origin. Below them, the rolled second arm is horizontal. Use the
// member width as well as the station so the ears keep their own grain.
// L1 and L2 hip dimensions in metres, see docs/corner-dou.md.
export const sectionVertex=`
    vec3 section=vec3(0.);
    if(bracketWood && position.x>3. && position.z>11.6 &&
       ((position.y>13. && position.y<13.82)||(position.y>21.78 && position.y<22.81))){
      bool first=position.y<16.;
      vec2 axisEnd=vec2(.38268343,.92387953);
      vec2 along=vec2(axisEnd.y,-axisEnd.x);
      float t=dot(position.xz,along);
      float s=dot(position.xz,axisEnd)-(first?12.488100:11.946363);
      float height=position.y-(first?12.531:21.272);
      float j=sign(t);
      bool wing=abs(t)>.2 && !first;
      if(wing){
        axisEnd=j<0.?vec2(0.,1.):vec2(.70710678);
        along=vec2(axisEnd.y,-axisEnd.x);
        t=dot(position.xz,along)+j*(4.571675-.795);
        s=dot(position.xz,axisEnd)-11.037;
      }
      float width=wing?.085:first?.0935:.0895;
      float face=dot(normal.xz,axisEnd);
      float which=wing?(s<1.75?4.:5.):(s<1.94?1.:s<2.392?2.:3.);
      float halfWidth=width+(which==3.?(first?.006:.003):0.);
      if(!wing && abs(abs(t)-width)<.0001 && s>.68 && s<1.06 && height<.85 &&
          face>.50 && normal.y<.01 && normal.y>-.83){
        section=vec3(t,height-.704,6.);
      }else if((!first && !wing && s>2.44 && s<2.74 && abs(t)<.0926 &&
               height<1.21 && (s>2.54 || normal.y>.04) && face>.07) ||
               (s>(wing?1.36:1.51) && s<2.74 && abs(abs(t)-halfWidth)<.0001 && face>.76 &&
               ((normal.y>.50 && normal.y<.67)||abs(normal.y+.407)<.003))){
        vec2 nose=wing?(which==4.?vec2(1.629,.532):vec2(2.102,.671)):
          first?(which==1.?vec2(1.830,.526):which==2.?vec2(2.328,.667):vec2(2.715,.872)):
                (which==1.?vec2(1.785,.526):which==2.?vec2(2.292,.663):vec2(2.718,.835));
        section=vec3(t,.913546*(height-nose.y+.44523*(s-nose.x))-.125,which);
      }
    }`
export const sectionAtlas=`
      float endOrigin=uv.x;
      if(section.z>0.){
        float cell=section.z-.5;
        endOrigin=cell/6.-.394*section.y;
        sideGrain=0.;
        offsetWood.y=.875-.5774*section.x-uv.y;
      }`
// Reuse the end-cut lanes of vSeason. The two coordinates are in
// metres about the centre, plus a whole cell ID. The stock tag is
// constant over each piece and outside the usual [-1,1] interval.
export const sectionStock=`
    if(section.z>0.){
      float j=section.z==4.||section.z==5.?sign(position.x-.41421356*position.z):0.;
      float tag=sin(8.31*section.z+dot(axis,vec2(12.13,17.77))+j*6.89+step(16.,position.y)*7.4);
      vSeason.xyz=vec3(section.xy+vec2(section.z,0.),4.+tag);
    }`

export const sectionSurface=`
  // Earlywood and latewood in an eccentric log. Project onto the
  // section through the tree, losing contrast as the pixel footprint
  // grows. No sun, view direction or screen position enters the colour.
  vec2 dxCut=dFdx(vSeason.xy),dyCut=dFdy(vSeason.xy);
  if(!balcony && sectionEnd){
    float key=floor(vSeason.x+.5);
    vec2 face=vSeason.xy-vec2(key,0.);
    float seed=vSeason.z-4.;
    bool east=memberHeight>20.&&vTowerPoint.x>10.&&vTowerPoint.z>2.;
    // The registered east image resolves the larger checks but cannot
    // resolve growth increments. Vary the pith and spacing per timber.
    vec2 pith=vec2(.088*sin(7.97*seed),.133*seed);
    if(east){
      if(key==1.)pith=vec2(-.011,.034);
      if(key==2.)pith=vec2(.004,.057);
      if(key==3.)pith=vec2(.009,-.037);
    }
    vec2 fromHeart=face-pith;
    float skew=.087*sin(4.7*seed+key);
    vec2 q=vec2(fromHeart.x+skew*fromHeart.y,fromHeart.y*(.962+.119*seed));
    float px=max(.00008,max(length(dxCut),length(dyCut)));
    float d=length(q);
    float strain=.0024*sin(49.*q.x+37.*q.y+4.3*seed)+.0012*sin(91.*q.y-15.*q.x+66.*d);
    float r=d+strain*smoothstep(.001,.043,d)+.00078*fines+.00017*grit;
    float rate=264.+54.*seed+348.*r;
    float phi=r*rate+1.02*sin(84.*r+3.74*seed)+.71*sin(136.*r+key)+.32*sin(313.*r-3.7*seed);
    float band=fract(phi);
    float weight=1.-smoothstep(.21,.61,px*(rate+348.*r));
    float contrast=clamp(.46+.99*agePatch+.41*fines-.52*pit+.13*sin(25.*q.y+33.*q.x),.048,1.);
    float summer=smoothstep(.57,.89,band)-smoothstep(.89,1.,band);
    float group=.048*sin(223.*r+2.*sin(71.*r+key))+.032*sin(481.*r+4.9*seed);
    float wood=contrast*(group-.276*weight*(summer-.225));

    // Checks follow the radial plane and narrow towards the heart.
    // Keep separate fracture directions for successive projecting heads.
    float turn=east&&key<3.5?0.:seed*1.78;
    vec2 axis=vec2(cos(turn),sin(turn));
    vec2 link=vec2(dot(fromHeart,axis),dot(fromHeart,vec2(-axis.y,axis.x)));
    float chip=.0087*fines+.0036*grit+.0032*pit;
    vec3 angles=vec3(.21+.26*seed,-.55+.39*seed,.28-.51*seed);
    if(east&&key<3.5)angles=key==1.?vec3(-.77,-.24,.34):key==2.?vec3(-.36,-.48,.012):vec3(.024,-.002,.298);
    vec3 path=link.x+link.y*angles;
    path+=chip*vec3(1.,-.78,.56)+.0024*sin(link.y*vec3(79.,52.,39.)+vec3(key,-seed,4.23));
    vec3 run=vec3(link.y,-link.y,-link.y);
    vec3 start=vec3(.019,.026,.061)+seed*vec3(.014,-.021,.030);
    if(east&&key<3.5)start=key==1.?vec3(.014,.08,.003):key==2.?vec3(.008,.011,.061):vec3(.016,.032,.030);
    vec3 show=smoothstep(start,start+vec3(.072,.047,.065),run+.032*grit);
    vec3 w=vec3(.0021,.00181,.00158)*(.29+.71*show);
    vec3 fissure=(1.-smoothstep(.12*w,w+.46*px,abs(path)))*show*min(vec3(1.),w/px*1.43);
    float slope=east&&key==1.?-.34:.55+.69*seed;
    float diag=abs(link.y-link.x*slope-chip*.67);
    float side=smoothstep(.016,.072,-link.x+.021*seed)*(1.-smoothstep(.0002,.0018+.43*px,diag))*min(1.,.0025/px);
    if(east){
      if(key==1.)fissure*=vec3(.77,.42,.81);
      if(key==2.)fissure*=vec3(1.,1.,.91);
      if(key==3.)fissure*=vec3(1.,.15,.26);
      if(key==2.||key==3.)side*=.23;
    }
    float opening=max(side,max(fissure.x,max(fissure.y,fissure.z)));
    // A short radial check can fork as it reaches a vulnerable edge.
    float limb=abs(link.x+.035*seed+link.y*(.57*seed-.34)-chip);
    float branch=smoothstep(.023,.067,abs(link.y)+.031*pit)*(1.-smoothstep(.0001,.0017+.5*px,limb));
    opening=max(opening,(east?.32:.58)*branch*min(1.,.0018/px));
    if(east&&key<3.5){
      vec2 local=fromHeart+vec2(.74*chip,.35*chip);
      float edge=length(local);
      vec2 split=key==1.?vec2(local.x+.54*local.y,local.x-.48*local.y):
        key==2.?vec2(local.x+.36*local.y,local.x+.58*local.y):vec2(local.x+.23*local.y,local.x-.44*local.y);
      vec2 taper=smoothstep(vec2(.010,.036),vec2(.063,.091),vec2(edge)+.032*grit);
      vec2 shallow=(1.-smoothstep(.0001,.0015+.41*px,abs(split)))*taper;
      if(key==1.||key==2.)shallow*=1.-smoothstep(-.041,.0,local.y);
      if(key==2.)shallow*=1.-smoothstep(.07,.133,-local.y);
      if(key==3.)shallow*=vec2(.17,smoothstep(.025,.093,local.y));
      opening=max(opening,max(shallow.x,shallow.y)*min(.63,.0012/px));
    }
    if(key==3.)opening*=mix(1.,.48,smoothstep(.05,.11,-link.y));
    float lifted=smoothstep(.06,.38,.55*grit+.76*pit+.52*agePatch+.36*fines);
    float chipEdge=smoothstep(.061,.098,abs(face.x)+.034*grit);
    float loss=smoothstep(.17,.42,.29*grit+.34*scuff+.61*agePatch+.28*pit+.23*chipEdge);
    float coat=.13*timberFilm;
    float dry=1.-coat;
    float bleaching=.035+.061*smoothstep(.01,.16,-face.y+.043*grit);
    float warm=key==1.?.19:key==2.?.31:.085;
    // Most of the old cut is continuous grey. Reduce the legacy
    // atlas mottling, preserving wide changes in exposure and pores.
    float tone=valueWood;
    vec3 ash=tone*mix(vec3(1.18,1.085,1.085),vec3(1.63,1.23,.91),warm);
    ash*=1.+bleaching*1.7;
    vec3 flesh=valueWood*vec3(2.22,1.66,1.23);
    vec3 layer=mix(ash,flesh,.05+.71*loss+.15*chipEdge);
    if(key==6.)layer=mix(layer,flesh,.74);
    stockColour=mix(stockColour,layer,.89*dry);
    timberFilm=max(timberFilm*(1.-loss),.53*coat);
    float amount=detail*dry*(key==6.?.42:1.);
    stockColour*=1.+amount*(wood+.082*grit+.20*grains+.048*lifted-.038*agePatch);
    stockColour*=1.-.77*opening*amount;
    grainRough+=amount*(.066*lifted+.12*opening-.051*wood);
    powder*=1.-.89*max(coat,opening);
  }`
