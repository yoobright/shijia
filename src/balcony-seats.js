// The east e5 and e4 photographs show a continuous sill at the feet of
// the first pair of small dou. The narrower red board sits behind it.
// Dimensions below belong to the source model (metres), not a survey.
const bays=[
  [11.249028,16.720,18.195,3],
  [10.762564,25.500,26.973,3],
  [10.257993,34.210,35.699,3],
  [9.712381,42.375,43.550,2]
].map(([r,base,deck,count])=>{
  const top=deck-.298
  const start=base+.195
  const lip=start+(top-start)/count-.035
  const seat=base+.212+.718*(top-base-.212)/count
  return {r,base,top,start,lip,seat,count,pitch:(top-start)/count,step:(top-base-.212)/count}
})
const fitted=new WeakSet()
const near=(a,b)=>Math.abs(a-b)<.00006
const mitre=Math.SQRT2-1
const ids={under:30,timber_wood31:31,timber_wood55:55}

// In so4 (frontal) and e4 (oblique) the backing under the five south
// bearings is set back. Keep the stock depth at that one elevation. This
// is the static run, without a streamed replacement. The stripped and
// textured models, their shadows and section cuts all use the same faces.
export function recessSouth(root){
  const {base,r}=bays[3],extra=[]
  // Called after separateScreens, which updates the root world matrices.
  root.traverse(o=>{
    if(!o.isMesh||o.material.name!=='under'||o.geometry.userData.southRebate)return
    const g=o.geometry
    if(g.userData.chunk)return
    if(!g.boundingBox)g.computeBoundingBox()
    const {min,max}=g.boundingBox
    if(min.y>base||max.y<base||max.x<3.98)return
    const matrix=o.matrixWorld.clone(),batch=o.isInstancedMesh
    const p=g.attributes.position
    let found=false
    for(let i=0;i<p.count&&!found;i++)found=near(p.getY(i),base-.004)&&near(p.getZ(i),r-.088)
    if(!found)return
    for(let k=0;k<(batch?o.count:1);k++){
      if(batch){o.getMatrixAt(k,matrix);matrix.premultiply(o.matrixWorld)}
      if(matrix.elements[10]<.999)continue
      const split=batch&&o.count>1
      const target=split?o.clone():o
      target.geometry=g.clone()
      target.geometry.userData={...g.userData,southRebate:true}
      if(split){
        const data=o.instanceMatrix.array
        target.count=1
        target.instanceMatrix.array.set(data.subarray(16*k,16*k+16),0)
        data.copyWithin(16*k,16*(k+1),16*o.count)
        o.count--
        o.instanceMatrix.needsUpdate=target.instanceMatrix.needsUpdate=true
        o.boundingSphere=o.boundingBox=target.boundingSphere=target.boundingBox=null
        extra.push([o.parent,target])
      }
      break
    }
  })
  for(const [parent,mesh] of extra)parent.add(mesh)
}

export function fitBalconySeats(g,m){
  const id=typeof m==='number'?m:ids[m?.name]
  if(![30,31,55].includes(id)||fitted.has(g))return
  fitted.add(g)
  if(!g.boundingBox)g.computeBoundingBox()
  const {min,max}=g.boundingBox
  const p=g.attributes.position
  let changed=false
  for(const {r,base,top,start,lip,seat,count,pitch,step} of bays){
    if(max.y<base-.0041||min.y>top+.0001||max.z<r-.089||min.z>r+.086)continue
    for(let i=0;i<p.count;i++){
      const y=p.getY(i)
      if(y<base-.0041||y>top+.0001)continue
      const x=p.getX(i),z=p.getZ(i),depth=z-r
      if(id===31){
        // Advance the straight wall arms only. The feet reach 95 mm
        // forward of the axis. Keep a 23 mm ledge beyond the tenon.
        if(y<base+.20||Math.abs(x)>3.26||!near(depth,.0855))continue
        p.setZ(i,r+.118)
      }else{
        // The cross joist and the outer bearer were only 2 mm apart.
        // Seat the joist below the bearer instead of leaving flickering
        // overlapping undersides in the foreshortened e5 view.
        if(id===55&&near(y,top-.002)&&depth>.94&&depth<1.57&&Math.abs(x)<2.32){
          p.setY(i,top-.014)
          changed=true
          continue
        }
        if(!near(Math.abs(x),z*mitre))continue
        const k=Math.max(0,Math.min(count-1,Math.floor((y-start+.0001)/pitch)))
        const upper=lip+k*pitch
        let nextZ=z,nextY=y
        if(id===30){
          // The lower backing was recessed 165 mm, leaving a black slot
          // below the sill in e3. Preserve a recessed red fascia.
          if(!near(depth,-.088)||!(near(y,base-.004)||near(y,base+.300)))continue
          if(!g.userData.southRebate)nextZ=r+.043
        }else if((near(y,start+k*pitch)||near(y,upper))&&(near(depth,.077)||near(depth,-.107))){
          if(depth>0)nextZ=r+.100
          if(near(y,upper))nextY=seat+k*step
        }else if((near(y,upper-.003)||near(y,upper+.029))&&(near(depth,.051)||near(depth,-.093))){
          if(depth>0)nextZ=r+.060
          if(near(y,upper-.003))nextY=seat+k*step-.003
        }else continue
        p.setXYZ(i,Math.sign(x)*nextZ*mitre,nextY,nextZ)
      }
      changed=true
    }
  }
  if(changed){
    g.computeBoundingBox()
    g.computeBoundingSphere()
  }
}

// Use the same section for the finish and the mesh. The narrow oxide
// remnant follows the recessed board. Keep the mortises and upper arms
// outside this mask, even where the same wood atlas is shared.
const sections=bays.map(({r,start,seat,lip})=>
  'vec4('+[r,start,seat,lip+.029].map(v=>v.toFixed(6)).join(',')+')')
const pitches=bays.map(({pitch,step,count})=>'vec3('+[pitch,step,count-1].map(v=>v.toFixed(6)).join(',')+')')
export function seatFinish(m,turned=false){
  const id=ids[m.name]
  if(!id)return ''
  const depth=turned?'(bracketWood?.118:.100)':id===30?'.043':id===31?'.118':'.100'
  return `
    vec4 shelf=memberHeight<22.?${sections[0]}:memberHeight<31.?${sections[1]}:
      memberHeight<39.?${sections[2]}:${sections[3]};
    vec3 coursePitch=memberHeight<22.?${pitches[0]}:memberHeight<31.?${pitches[1]}:
      memberHeight<39.?${pitches[2]}:${pitches[3]};
    float shelfRow=clamp(floor((memberHeight-shelf.y+.0001)/coursePitch.x),0.,coursePitch.z);
    shelf.yzw+=coursePitch.xyx*shelfRow;
    float offsetSeat=vLocalPoint.z-shelf.x;
    float edgeSeat=memberHeight-shelf.z;
    float onFace=smoothstep(.94,.997,vTimberNormal.z);
    float ledge=1.-smoothstep(.001,.005,abs(offsetSeat-${depth}));
    float seatFront=ledge*step(shelf.y-.001,memberHeight)*step(edgeSeat,.001);
    float redStrip=${turned?'bracketWood?0.:':''}${id===55?`(1.-smoothstep(.001,.004,abs(offsetSeat-.060)))*
      step(-.0035,edgeSeat)*step(memberHeight,shelf.w+.001)`:id===30?`ledge*
      step(shelf.y-.200,memberHeight)*step(memberHeight,shelf.y)`:'0.'};
    float scuffed=smoothstep(-.39,.43,.63*loss+agePatch+.31*scuff+.29*threads);
    vec3 fadedSill=mix(stockColour,vec3(1.28,1.045,.97)*valueWood,.78);
    fadedSill*=1.22+.43*scuffed+.17*bloom;
    // The exposed arris is lighter where the heel interrupts runoff.
    // Use the centres of the six feet, including the wider middle bay.
    float acrossSeat=abs(vLocalPoint.x);
    float columnX=shelf.x>11.?2.135:shelf.x>10.5?1.9475:shelf.x>10.?1.8975:1.851;
    float footX=min(abs(acrossSeat-(shelf.x>10.5?.395:.497)),
      abs(abs(acrossSeat-columnX)-(shelf.x>10.?.395:.354)));
    if(shelfRow>.5){
      if(shelf.x>10.5)footX=min(abs(acrossSeat-.7925),abs(abs(acrossSeat-columnX)-.7925));
      else{
        float sharedSeat=shelf.x>10.?(shelfRow>1.5?1.02025:1.0225):1.0415;
        float sideSeat=shelf.x>10.?(shelfRow>1.5?.772:.777):.698;
        footX=min(abs(acrossSeat-sharedSeat),abs(acrossSeat-columnX-sideSeat));
      }
    }
    float heel=1.-smoothstep(.081,.159,footX+.026*agePatch);
    float apronSeat=1.-smoothstep(.004,.095,abs(edgeSeat+.035*agePatch+.012*scuff));
    fadedSill+=vec3(.031,.021,.018)*(.39+.74*scuffed+apronSeat*(.63+.84*heel));
    stockColour=mix(stockColour,fadedSill,seatFront*onFace);
    vec3 redGround=vec3(1.82,.60,.41)*valueWood+vec3(.061,.011,.006);
    float sillRub=smoothstep(-.21,.46,loss+.5*flank+.36*threads+.42*scuff+.54*agePatch);
    vec3 redWear=mix(redGround,stockColour*1.21+vec3(.069,.050,.041),.76*sillRub);
    ${id===30?`
    // 16–17 s: traces of oxide on the backing behind the feet. At
    // 58–62 s the lowest lip on five has lost patches of this layer.
    // Only the inset backing receives this, never the timber in front.
    float unseat=memberHeight-(shelf.y-.195);
    float lowLip=1.-smoothstep(.077,.155,unseat+.056*agePatch+.021*pit);
    float exposurePatch=.34*bloom+.42*flank+.37*agePatch+.21*scuff+.12*pit;
    float barePatch=step(41.,memberHeight)*lowLip*smoothstep(.16,.37,exposurePatch+.13*heel);
    redWear=mix(redWear,vec3(.37,.252,.17)*(1.+.55*pit+.37*agePatch),barePatch);
    float reveal=1.-smoothstep(.004,.038,abs(unseat+.013*pit+.018*scuff));
    float veil=reveal*redStrip*onFace*smoothstep(-.28,.27,.61*agePatch+.72*flank+.44*pit);
    redWear=mix(redWear,vec3(.21,.166,.129)*(.94+.31*pit),.52*veil);
    grainRough+=.104*barePatch*onFace*redStrip+.135*veil;
    // Recessed back of the four bays at the south face. The sunk
    // surface takes light and real occlusion from the shoulders above.
    if(unseat>-.005 && unseat<.30 && abs(offsetSeat+.088)<.001 && onFace>.94){
      float tuck=smoothstep(.006,.095,min(unseat,.195-unseat));
      stockColour*=vec3(.28,.255,.24)*(.68+.32*tuck);
      grainRough+=.09;
    }
    ${outsideBearer}
    `:''}
    // Four-storey gallery, b3 and 00:15–16. Worn wood stays lighter
    // than the interrupted oxide behind it. Do not tint the mortises.
    float fourthSeat=step(34.,memberHeight)*step(memberHeight,36.);
    redWear*=mix(vec3(1.),vec3(1.72,1.91,2.11),fourthSeat);
    stockColour*=1.+.75*fourthSeat*onFace*seatFront;
    stockColour=mix(stockColour,redWear,(.94-.26*heel)*onFace*redStrip);
    float settledLip=1.-smoothstep(.002,.032,abs(edgeSeat+.017*agePatch+.009*pit));
    float gather=settledLip*(.62+.27*scuffed)+.29*apronSeat*heel;
    // Fines collect at the back of the exposed seat and along the
    // returns of the upright. A close seam still occludes the light.
    float sideOfFoot=abs(footX-.105);
    float besideStem=abs(min(acrossSeat,abs(acrossSeat-columnX))-.084);
    float shelterSeat=min(sideOfFoot,besideStem);
    float fanDust=1.-smoothstep(.02,.165,shelterSeat+.029*agePatch+.013*pit);
    float dustLine=abs(edgeSeat+.026*agePatch+.013*scuff+.012*pit);
    float banked=1.-smoothstep(.006,.022+.044*fanDust,dustLine);
    float seatShelf=step(.057,offsetSeat)*step(offsetSeat,.119)*smoothstep(.45,.94,vTimberNormal.y);
    float footDust=(.28+.82*fanDust)*banked;
    float gapShade=1.-smoothstep(.002,.019,shelterSeat);
    float tray=max(seatFront*onFace,seatShelf);
    float pocket=max(tray,redStrip*onFace);
    float tight=1.-smoothstep(.000,.012,abs(edgeSeat+.004*pit));
    float seamAO=max(.36*gapShade*banked,.55*tight*heel);
    stockColour*=1.-seamAO*pocket;
    boardDust=max(boardDust,max(gather*tray,footDust*pocket)*(1.-.57*gapShade)*(1.-seamAO));
    ${turned?'if(!bracketWood){'+deckFinish+'}':id===55?deckFinish:''}
  `
}

// In e5 a darker soffit separates two successive front faces. The deck
// liner duplicated the outer beam and projected into the space behind it
// (up to 196 mm on level 5). Keep one continuous outward profile. Liner
// and bearer can be in separate streaming groups, so match them by their
// individual section coordinates, without relying on traversal order.
const decks=[
  [18.195,11.249028,12.850,1.205,.180],
  [26.973,10.762564,12.480,1.200,.155],
  [35.699,10.257993,11.900,1.240,.170],
  [43.550, 9.712381,11.290,1.270,.140]
]
const merged=new WeakSet()
export function fitDeckBeams(g,m){
  if((m!==30&&m?.name!=='under')||merged.has(g)||!g.index)return
  merged.add(g)
  if(!g.boundingBox)g.computeBoundingBox()
  const {min,max}=g.boundingBox,p=g.attributes.position
  for(const [deck,r,edge,reach,offset] of decks){
    if(max.y<deck-.3021||min.y>deck-.1279||max.z<edge-.626)continue
    const liner=new Set()
    let moved=false
    for(let i=0;i<p.count;i++){
      const y=p.getY(i)-deck
      if(y<-.3021||y>-.1279)continue
      const x=p.getX(i),z=p.getZ(i)
      if(!near(Math.abs(x),mitre*z))continue
      if((near(y,-.298)||near(y,offset-.323))&&(near(z,edge-.625)||near(z,edge-.175))){
        liner.add(i)
      }else if((near(y,-.302)||near(y,-.128))&&near(z,r+reach+.128)){
        const front=edge-.175
        p.setXYZ(i,Math.sign(x)*front*mitre,p.getY(i),front)
        moved=true
      }
    }
    if(liner.size){
      const keep=[],ix=g.index.array
      for(let i=0;i<ix.length;i+=3){
        if(!liner.has(ix[i])||!liner.has(ix[i+1])||!liner.has(ix[i+2]))keep.push(ix[i],ix[i+1],ix[i+2])
      }
      g.setIndex(keep)
    }
    if(moved){
      g.computeBoundingBox()
      g.computeBoundingSphere()
    }
  }
}

// Thin traces of red finish on the transverse beams seen between dou.
// Preserve orientation-dependent lighting on the now exposed upright faces.
const deckFinish=`
    float belowBoard=memberHeight-(shelf.x>11.?17.897:shelf.x>10.5?26.675:shelf.x>10.?35.401:43.252);
    float boardStep=shelf.x>11.?.835:shelf.x>10.5?.805:shelf.x>10.?.830:.840;
    float reachRing=abs(offsetSeat-.083);
    float stepEdge=min(abs(reachRing-boardStep),abs(reachRing-boardStep*(1.3/2.3)));
    float beamEnd=(1.-smoothstep(.001,.005,stepEdge))*step(-.001,belowBoard)*step(belowBoard,.171)*onFace;
    vec3 thinOxide=mix(vec3(1.79,.73,.54),vec3(1.51,1.01,.78),sillRub);
    stockColour=mix(stockColour,thinOxide*(valueWood*1.22+.026),.71*beamEnd);
    stockColour*=1.+beamEnd*(.24+.18*sillRub);
    grainRough+=.052*beamEnd;
`

// At the upper wall arms the middle and post sets each supplied an end
// block. On floors 4 and 5 their shoulders intersected by 75–98 mm. The
// profile between adjacent arms in e3/e5 shows one seat, not a double end.
// Keep the lower of the two soles and bridge both arms at their meeting.
const joins=[
  // radius, heel level, top, width, depth, left and right centre
  [10.257993,34.980640,35.164,.2943,.258,.9245,1.1205],
  [10.257993,35.306973,35.486,.2943,.258,.915,1.1255],
  [9.712381,43.156234,43.337,.2979,.2727,.930,1.153]
]
const shared=new WeakSet()
export function fitSharedSeats(g,m){
  const id=typeof m==='number'?m:m.name==='puzuoUnder'?133:ids[m.name]
  if((id!==31&&id!==133)||shared.has(g)||!g.index)return
  shared.add(g)
  if(!g.boundingBox)g.computeBoundingBox()
  const {min,max}=g.boundingBox,p=g.attributes.position
  const discard=new Set()
  for(const [r,foot,top,w,d,left,right] of joins){
    if(max.y<foot-.0001||min.y>top||max.z<r-.14||min.z>r+.14)continue
    for(let i=0;i<p.count;i++){
      const y=p.getY(i),x=p.getX(i)
      if(y<foot-.0001||y>top+.0001)continue
      const depth=Math.abs(p.getZ(i)-r),a=Math.abs(x)
      const sole=near(depth,.095)&&y<foot+.007
      if(!sole&&!near(depth,d/2)&&!near(depth,.083)&&!near(depth,.0777)&&!near(depth,.0828))continue
      const span=sole?.105:w/2
      if(near(Math.abs(a-left),span))p.setX(i,x+Math.sign(x)*(right-left)/2)
      else if(near(Math.abs(a-right),span))discard.add(i)
    }
  }
  if(!discard.size)return
  const keep=[],ix=g.index.array
  for(let i=0;i<ix.length;i+=3){
    if(!discard.has(ix[i])||!discard.has(ix[i+1])||!discard.has(ix[i+2]))keep.push(ix[i],ix[i+1],ix[i+2])
  }
  g.setIndex(keep)
}

// The lowest sill below the brackets is ordinary timber, a different
// draw from either the red backing or the short transverse arms.
const onDeck=fn=>bays.map((v,i)=>(i<3?'memberHeight<'+[22,31,39][i]+'.?':'')+fn(v,i)+(i<3?':':'')).join('')
export const sillFinish=`
  vec2 sill=${onDeck(({r,base})=>'vec2('+r+','+base+')')};
  float dropSill=sill.y-memberHeight;
  float edgeSill=vLocalPoint.z-sill.x;
  if(dropSill>=-.001 && dropSill<.171 && edgeSill>.04 && edgeSill<.186){
    float lip=1.-smoothstep(.002,.034,abs(dropSill+.013*agePatch+.012*scuff));
    float cheek=step(.183,edgeSill)*max(0.,vTimberNormal.z);
    float tray=max(0.,vTimberNormal.y);
    float silvered=smoothstep(-.23,.43,.67*flank+.46*scuff+.62*loss+.31*pit);
    float rub=1.-smoothstep(.002,.025,abs(.165-dropSill+.009*scuff));
    vec3 chestnut=mix(vec3(1.84,.78,.62),vec3(1.38,1.03,.91),silvered);
    vec3 faded=chestnut*(1.08*valueWood+.018)*(1.+.41*rub*silvered);
    // 15–17 s and 58–62 s. The stone flashing is much lighter than
    // the sill above. Retain the warm front on five and the greyed
    // fibres around the bearing on the lower galleries. A narrow
    // seam at the foot interrupts the weathered surface.
    float fifth=step(42.,memberHeight);
    float worn=smoothstep(-.23,.37,.52*agePatch+.57*flank+.39*scuff);
    float footLine=smoothstep(.121,.17,dropSill+.015*flank+.007*pit);
    faded*=mix(vec3(.87,.97,1.03),vec3(1.07,.92,.83),fifth);
    faded*=1.-footLine*(.42-.19*worn)+.21*lip*worn;
    stockColour=mix(stockColour,faded,.89*cheek);
    float grains=(.29+.43*silvered+.18*agePatch)*(.74+.41*worn);
    boardDust=grains*max(lip*cheek,tray*(1.-smoothstep(.08,.18,edgeSill)));
    grainRough+=cheek*(.125*silvered+.067*footLine-.06);
  }
`

// The liner above these visible faces projects beyond them. Limit
// the pale runnels to the actual exposed height, not the hidden stock.
const outsideBearer=`
  vec3 rim=${onDeck((v,i)=>'vec3('+[decks[i][0]-.302,decks[i][2]-.175,decks[i][4]-.078].map(k=>k.toFixed(5)).join(',')+')')};
  float fall=rim.x+rim.z-memberHeight;
  float depth=rim.y-vLocalPoint.z;
  if(fall>-.001 && fall<rim.z+.001 && depth>-.002 && depth<.24){
    float front=step(depth,.002)*onFace;
    float scrape=1.-smoothstep(.002,.026,abs(fall-rim.z+.012*scuff+.006*threads));
    float abrasion=smoothstep(-.19,.46,loss+.39*pit+.61*flank);
    float silver=abrasion*(.52+.48*scrape);
    vec3 face=mix(vec3(1.94,.72,.52),vec3(1.51,1.07,.89),silver);
    vec3 coat=face*(1.04*valueWood+.025+.037*scrape*abrasion);
    stockColour=mix(stockColour,coat,.82*front);
    stockColour*=1.-.14*max(0.,-vTimberNormal.y);
    grainRough+=front*(.11*abrasion-.054);
    float trail=stain(vec2(vLocalPoint.x*127.+vTowerPoint.x*18.,memberHeight*8.));
    float deposit=front*(1.-smoothstep(.001,.077,fall+.023*pit))*
      smoothstep(.22,.49,trail+.14*scuff+.18*pit)*smoothstep(.05,.43,bloom+.5*agePatch);
    stockColour+=vec3(.28,.243,.187)*deposit;
    grainRough+=.16*deposit;
  }
`

// Gallery brackets are separate from the six eaves. In the overview the
// simplifier sometimes removed the flat bed and left the first raised cut
// spanning the socket. Return only the surviving vertices of that cut to
// the original bed. Keep the other rolls, including the 3 mm transverse
// join offset, and the two different third-gallery centre sets.
const runs={
  221:0,222:0,223:0,224:0,
  326:1,327:1,328:1,374:1,376:1,385:1,387:1,
  450:2,451:2,452:2,453:2,
  570:3,571:3,573:3
}
export function fitGalleryBeds(g,m){
  const {sid}=g.userData,level=runs[sid]
  if(level==null)return
  const {base,top,count}=bays[level]
  const hip=[223,224,328,452,453,573].includes(sid)
  const radial=m===32||m?.name==='cedar_wood32'
  const cuts=[]
  function course(foot,wallRows,crossRows){
    const bottom=base+foot,step=(top-bottom)/count,h=.718*step
    if(radial){
      // On a simplified radial arm the opposite corners of the bed
      // can come from the 6.6% and 22.1% cuts, respectively.
      cuts.push([bottom+.066*h,bottom],[bottom+.221*h,bottom])
    }else if(hip){
      const y=top-step+.002
      cuts.push([y+.052*(h-.003),y])
    }else{
      for(let k=0;k<wallRows;k++){
        const y=bottom+k*step
        cuts.push([y+.098*h,y])
      }
      for(let k=1;k<=crossRows;k++){
        const y=bottom+k*step+.003
        cuts.push([y+.192*(h-.005),y])
      }
    }
  }
  if(hip)course(.223)
  else{
    if(sid<374||sid>387)course(.225,count,count-1)
    if(sid!==326&&sid!==327)course(.212,sid===374?1:count,level<2?count-1:0)
  }
  const p=g.attributes.position
  for(let i=0;i<p.count;i++){
    const y=p.getY(i)
    for(const [old,bed] of cuts){
      if(Math.abs(old-y)>.000006)continue
      p.setY(i,bed)
      break
    }
  }
  g.computeBoundingBox()
  g.computeBoundingSphere()
}
