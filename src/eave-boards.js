import {append} from './upper-corners.js'
import rebates from './eave-rebates.json' with {type:'json'}
import {fitLining} from './eave-lining.js'
import {rebateBoards,rebateRail,rebated} from './eave-rebates.js'
import {seatHeads} from './flying-seats.js'
import {BufferAttribute,BufferGeometry} from 'three'
import {eaveGrid,bindEaves} from './lip.js'
import {endWear,paintWear} from './eave-wear.js'
import {porchSeat,porchNose} from './rafter-layout.js'
import {fitTips} from './rafter-tips.js'

// Control stations on one side of the octagon in the GLB. Each row gives
// eave elevation, apothem, cover depth (m) and the rise at each station (mm).
const stations=[0,.2,.4,.5,.6,.68,.75,.8,.85,.89,.93,.957,.98,1]
export const innerFascia=(level,coarse)=>rebateRail(level,coarse,courses,stations)
export const courses=[
  [9.035,17.785,0.294,[0.0,1.99,7.0,14.38,29.0,55.26,93.0,134.71,195.0,265.67,353.0,416.02,473.41,523.0]],
  [13.824,15.475,0.216,[0.0,0.92,3.0,4.86,8.0,12.44,19.0,27.71,44.0,81.02,144.0,207.34,276.29,335.0]],
  [22.57,14.59,0.196,[0.0,14.02,39.0,50.94,64.0,73.25,85.0,109.87,151.0,198.62,257.0,297.16,332.98,364.0]],
  [31.321,13.775,0.174,[0.0,5.79,17.0,23.15,32.0,44.34,61.0,80.66,109.0,141.02,180.0,207.9,233.16,255.0]],
  [39.603,12.995,0.188,[0.0,6.01,21.0,45.1,83.0,115.13,150.0,182.48,224.0,268.88,321.0,356.86,388.55,416.0]],
  [47.205,12.34,0.265,[0.0,19.61,59.0,85.14,119.0,148.98,183.0,219.86,269.0,319.78,380.0,424.45,464.98,500.0]],
]
// The six close views use the same vertical datum as the two boards.
const labels=['副阶','一层','二层','三层','四层','五层']
export const edgeViews={},edgeCameras={},edgePhotos={}
for(const [i,[e,r,cover]] of courses.entries()){
  const id='lip'+i
  edgeViews[id]=['连檐',labels[i]+' · 连檐与飞椽']
  const angle=[-9,17,-20,15,-18,11][i]
  const tilt=[-10,-17,-21,-14,-23,-14][i]
  const span=[.64,.79,.87,.69,.83,.69][i]
  edgeCameras[id]=[0,e+(cover-.145)*.5,r,angle,tilt,span,span*1.54,18,Math.max(1,i)]
  edgePhotos[id]='e'+i
}
const K=Math.tan(Math.PI/8)
const relief=u=>.013+porchNose(u)*.45
// The drips seat on the installed upper board, 8 mm inside the
// lower one. Use its actual radius offsets and top arrises.
const shoulders=courses.map(([e,r,cover,lift],level)=>{
  // Keep only the vertices actually used by the front top edge in
  // rebateBoards. On the fifth roof the last two segments are one.
  const t=level===5?11:12
  return stations.flatMap((u,i)=>{
    if(i>t&&i<13)return []
    const z=r+rebates[level][0][i]*1e-5-.008
    const y=e+lift[i]*.001+cover-.052-(level?0:relief(u))
    return [[u*K*z,y,z,u*K,z+.008-(i<t?89:rebates[level][1])*.001]]
  })
})
export function dripSeat(x,out=[],level=0){
  const shoulder=shoulders[level]
  x=Math.abs(x)
  let i=1
  while(i<shoulder.length-1&&shoulder[i][0]<x)i++
  const a=shoulder[i-1],b=shoulder[i],u=(x-a[0])/(b[0]-a[0])
  out[0]=a[1]+u*(b[1]-a[1])
  out[1]=a[2]+u*(b[2]-a[2])
  return out
}
// On the return, heights increase towards the hips across both
// triangles of the board. The front bearing alone misses the heel.
export function heelHeight(x,z,level){
  x=Math.abs(x)
  const edge=shoulders[level]
  let i=1
  while(i<edge.length-1&&edge[i][3]*z<x)i++
  const a=edge[i-1],b=edge[i],span=b[3]-a[3]
  const u=(x-a[3]*z)/(b[2]*span)
  const v=1-(b[3]*z-x)/(a[4]*span)
  return a[1]+Math.max(u,v)*(b[1]-a[1])
}
// Flying-rafter layout in the model, mirrored about the face centre.
const heads=[52,47,43,41,39,36]
const pitches=courses.map(([,r],i)=>((heads[i]-1)/(2*(1-.305/(K*r)))).toFixed(6))
const names={28:'cedar',37:'eave_red37',38:'end'}
const parts=new Set(Object.values(names))
const roundFits=new WeakSet()

// Fit the two edge boards. The lower one shares its material with
// the flying rafters and the hip beam, whose grain runs inwards instead.
// Both LODs retain the station positions, even when their faces are merged.
export function fitEaveBoards(g,material){
  if(rebated(g))return
  markBoardStock(g,material)
  rebateBoards(g,material,courses,stations,seatHeads)
  fitLining(g,material,courses,innerFascia)
}

// Mortar behind the barrel ends. A sloping run leaves a narrow open
// throat between the two pan cheeks and the top of the apron. Terminate
// on the apron plane; leave the recessed opening below the seal clear.
// Radial offsets of the existing apron at outer stations 6–13, in 0.01 mm.
const depths=[[1929,3645,6356,9307,13189,16542,19856,22700],
  [475,1102,2376,4820,8771,12501,16439,19800],
  [2163,3966,6983,10794,16222,21265,26459,30900],
  [2112,3508,5760,8657,12792,16640,20607,24000],
  [1409,2392,4111,7063,11194,14163,16921,19300],
  [1352,2610,4701,7135,10608,14054,17694,20800]]
const topEdges=courses.map(([y,z,h,rise],k)=>stations.slice(6).map((t,i)=>{
  const d=z+depths[k][i]*1e-5
  return [K*t*d,y+h+.001*rise[i+6],d]
}))
function coverThroat(g){
  const {position:p,uv,color}=g.attributes,n=p.count/4
  if(g.userData.clayBed||!Number.isInteger(n)||n<29||n>51||g.index?.count!==n*6)return
  const k=courses.findIndex(([y,z,h])=>p.getY(0)>y&&p.getY(0)<y+h+.53&&p.getZ(0)>=z)
  if(k<0)return
  const edge=topEdges[k],hip=edge.at(-1)[0]+.02448
  const coords=[],map=[],colour=[],faces=[]
  const centre=i=>i<0?-hip:i>=n?hip:.5*(p.getX(i*4)+p.getX(i*4+2))
  for(const i of [0,1,2,n-3,n-2,n-1]){
    const x=centre(i),left=centre(i-1),right=centre(i+1)
    if(x<=left||x>=right)continue
    let j=4*i
    for(let a=4*i+1;a<4*i+4;a++)if(p.getZ(a)<p.getZ(j))j=a
    const y=p.getY(j),d=p.getZ(j)
    // The two cheek planes stand at 5.8% of the respective pitches.
    // Stay 0.025 mm inside them to allow for the two packed precisions.
    const sign=Math.sign(x),u=sign*x
    const lo=u-.058*Math.abs(x-(sign<0?right:left))+.000025
    const hi=u+.058*Math.abs(x-(sign<0?left:right))-.000025
    for(let m=1;m<edge.length;m++){
      const a=edge[m-1],b=edge[m]
      let w=Math.max(a[0],lo),v=Math.min(b[0],hi)
      if(v<=w)continue
      const at=(r,l)=>a[l]+(b[l]-a[l])*(r-a[0])/(b[0]-a[0])
      // Trim on the actual sloping arris, including a station break
      // inside the joint. There is no strip if the apron already closes.
      const z=d-.00008
      if(at(w,2)>=z)continue
      if(at(v,2)>z)v=a[0]+(z-a[2])*(b[0]-a[0])/(b[2]-a[2])
      if(v-w<.00016||d-at(w,2)<.00025)continue
      const start=coords.length/3
      for(const r of (sign<0?[v,w]:[w,v])){
        const q=sign*r,h=Math.min(y,at(r,1))-.00045
        coords.push(q,y,d,q,h,at(r,2))
        for(const down of [0,1]){
          map.push(uv.getX(j)+(q-x)*.4,uv.getY(j)+(d-at(r,2))*.4*down)
          colour.push(color.getX(j),color.getY(j),color.getZ(j),1)
        }
      }
      for(const o of [0,1,3,3,2,0])faces.push(start+o)
    }
  }
  if(!faces.length)return
  const patch=new BufferGeometry()
  patch.setAttribute('position',new BufferAttribute(new Float32Array(coords),3))
  patch.setAttribute('uv',new BufferAttribute(new Float32Array(map),2))
  patch.setAttribute('color',new BufferAttribute(new Float32Array(colour),4))
  patch.setAttribute('dripFace',new BufferAttribute(new Uint8Array(coords.length/3),1,true))
  patch.setIndex(faces)
  patch.computeVertexNormals()
  patch.computeTangents()
  append(g,patch)
  g.userData.clayBed=n
}

// The lower end of the roof lining and the backing behind the front
// boards meet at the same arris.
// Keep the upper edge at the tile bed. Stop the vertical lining on
// the top of the fascia, including the raised shoulders of the hips.
function closeApron(g){
  const {position:p}=g.attributes
  let mark
  for(let i=0;i<p.count;i++){
    const y=p.getY(i),z=p.getZ(i),u=p.getX(i)/(K*z)
    const j=stations.findIndex(t=>Math.abs(t-Math.abs(u))<.0001)
    if(j<0)continue
    for(const [e,r,h,lift] of courses){
      if(z<r-.001||z>r+.32)continue
      const offset=y-e-lift[j]*.001
      if(e<10&&Math.abs(offset-h)<.0001){
        mark??=new BufferAttribute(new Uint8Array(p.count),1,true)
        mark.setX(i,1)
      }
      if(Math.abs(offset)>.0001)continue
      const up=h-.052-(e<10?relief(u):0)
      p.setY(i,y+up)
    }
  }
  if(mark)g.setAttribute('dripFace',mark)
  else coverThroat(g)
  g.computeBoundingBox()
  if(g.boundingSphere)g.computeBoundingSphere()
}
function porchEdge(g){
  const {position:p,normal:n}=g.attributes
  const [e,r,,lift]=courses[0]
  if(!g.boundingBox)g.computeBoundingBox()
  if(g.boundingBox.max.z<r-.001||g.boundingBox.min.y>e+.55)return
  // The other side of the porch lining follows the raised seat.
  let changed=false
  for(let i=0;i<p.count;i++){
    const z=p.getZ(i)
    if(z<r-.0001||z>r+.23)continue
    const u=Math.abs(p.getX(i))/(K*z)
    const j=stations.findIndex(s=>Math.abs(s-u)<.0001)
    if(j<0)continue
    const dy=p.getY(i)-e-lift[j]*.001
    if(Math.abs(dy)>.0001)continue
    p.setY(i,p.getY(i)+porchSeat)
    if(Math.abs(n.getY(i))>.5){
      const x=n.getX(i),y=n.getY(i),z=n.getZ(i)-y*porchSeat/.65
      const a=Math.hypot(x,y,z)
      n.setXYZ(i,x/a,y/a,z/a)
    }
    changed=true
  }
  if(changed){
    g.computeBoundingBox()
    g.computeBoundingSphere()
  }
}

export function markBoardStock(g,material){
  if(material===35||material?.name==='eave')return closeApron(g)
  if(material===30||material?.name==='under')return porchEdge(g)
  const name=typeof material==='number'?names[material]:material?.name
  if(material===26||name==='timber'){
    if(roundFits.has(g))return
    roundFits.add(g)
    if(!g.boundingBox)g.computeBoundingBox()
    const {min,max}=g.boundingBox
    if(courses.some(([e,r])=>min.y<e+.85&&max.y>e&&max.z>r-.8&&max.z<r+.05)
        &&fitTips(g,null,courses,false,true)){
      g.computeBoundingBox()
      g.computeBoundingSphere()
    }
    return
  }
  if(!parts.has(name)||g.hasAttribute('eavePart'))return
  const {position:p,normal:n,uv,tangent:t}=g.attributes
  const mark=new BufferAttribute(new Uint8Array(p.count*3),3,true)
  g.setAttribute('eavePart',mark)
  if(name==='end'){
    // Hip end UV charts have different pith offsets on every floor.
    // Use their own local extents, with no extra vertex channels.
    const hips=new Map()
    for(let i=0;i<p.count;i++)if(Math.abs(n.getX(i))>=.38245){
      const level=courses.findIndex(([e])=>Math.abs(p.getY(i)-e)<1.)
      if(!hips.has(level))hips.set(level,[])
      hips.get(level).push(i)
    }
    for(const ids of hips.values()){
      let u0=Infinity,v0=Infinity,u1=-Infinity,v1=-Infinity
      for(const i of ids){
        const u=uv.getX(i),v=uv.getY(i)
        u0=Math.min(u0,u);u1=Math.max(u1,u)
        v0=Math.min(v0,v);v1=Math.max(v1,v)
      }
      if(u1>u0&&v1>v0)for(const i of ids)
        mark.setXY(i,(uv.getX(i)-u0)/(u1-u0),(uv.getY(i)-v0)/(v1-v0))
    }
    if(fitTips(g,mark,courses,true)){
      g.computeBoundingBox()
      g.computeBoundingSphere()
    }
    return
  }
  const upper=name==='eave_red37'
  if(!g.boundingBox)g.computeBoundingBox()
  const {min,max}=g.boundingBox
  const row=courses.find(([e,r])=>min.y<e+1 && max.y>e-.10 && max.z>r-.2 && max.z<r+.65)
  if(!row)return
  const [e,r,,lift]=row
  // Identify the source faces before splicing in the rebated stock.
  // The flying heads and child hip sharing this material must survive.
  for(let i=0;i<p.count;i++){
    const z=p.getZ(i)
    if(z<r-.2||(!upper&&t.getX(i)<.82))continue
    const ratio=Math.abs(p.getX(i)/(K*z))
    const j=stations.findIndex(s=>Math.abs(s-ratio)<.0001)
    if(j<0)continue
    const h=p.getY(i)-e-lift[j]*.001
    if(upper||(h>=-.024&&h<=.056))mark.setZ(i,1)
  }
  if(!upper&&fitTips(g,mark,courses,false)){
    g.computeBoundingBox()
    g.computeBoundingSphere()
  }
}

// The cut and its return have different UVs, tangents and materials. Anchor
// the worn strip in the timber itself so both skins meet at the same fibre.
const returnGrain=`
    vec2 foldPoint=vTowerPoint.xz+vec2(.68,-1.17)*vLocalPoint.y;
    float foldGrain=stain(foldPoint*95.);
    float foldLoss=smoothstep(-.21,.36,foldGrain+.61*stain(foldPoint*23.));
    vec3 foldWood=mix(vec3(.289,.248,.213),vec3(.242,.148,.087),foldLoss);
    ${endWear}
    foldWood*=(.23+.77*smoothstep(.12,.65,vColor.g))*(1.+.33*foldGrain);
`
const cuts=`
  // On the flat faces short radial checks break through a pale wash.
  vec2 cutUV=vMapUv*vec2(88.,93.)+vTowerPoint.xz;
  float grain=stain(cutUV*2.28),chip=stain(cutUV*.64)+grain*.31;
  if(vEavePart.z<.5){
    float roundEnd=step(.10,-tipNormal.y)*step(abs(tipNormal.x),.38245);
    // The hip beam ends have their own broad, clipped corners. Reuse
    // the two idle packing channels to register the sawn arrises.
    vec2 hipEdge=min(vEavePart.xy,1.-vEavePart.xy);
    float hip=step(.38245,abs(tipNormal.x));
    float hipWear=hip*(1.-smoothstep(.008,.077,min(hipEdge.x,hipEdge.y)+chip*.023));
    float hipFine=1.-smoothstep(.021,.19,fwidth(vMapUv.x)+fwidth(vMapUv.y));
    diffuseColor.rgb*=1.+hipFine*(.17*hipWear+.12*hip*chip);
    roughnessFactor=mix(roughnessFactor,.91,hipWear*hipFine);
    // Round rafter hearts retain iron-brown fibres under the grey worn rim.
    // Each end occupies only part of the 44 cm sheet. Use the same
    // pith and radial scale as the registered end checks in timber.js.
    float radiusCut=length(vMapUv-.47)*7.2;
    float core=1.-smoothstep(.24,.96,radiusCut+.072*chip);
    wornBevel=-.0011*roundEnd*smoothstep(.71,.94,radiusCut+.053*chip)*
      (1.-smoothstep(.13,.45,fwidth(radiusCut)));
    wornBevel-=.0021*hipWear*hipWear*hipFine;
    // The rear row in the SE close-up reads as ochre end grain, even
    // where the shafts are in shade. Keep the radial checks from timber.js
    // and vary the exposed fibre by the cut, not by the camera angle.
    int row=eaveLevel(vLocalPoint.y);
    const float exposedEnd[6]=float[6](.37,.29,.94,.49,.28,.36);
    float amber=exposedEnd[row]*(.82+.36*wear);
    vec3 heart=mix(vec3(.82,.814,.776),vec3(.77,.68,.59),core);
    vec3 ochre=vec3(.206,.120,.062)*(.24+.76*vColor.g)*(1.+.39*chip+.20*grain);
    vec3 endTone=diffuseColor.rgb*heart*(1.+.23*chip)+ochre*amber*(1.-.46*core);
    // On the recessed row (petals and bell-one) the ragged upper fibres
    // stay shaded under the flying rafters. V runs down the sloping cut.
    // Keep the offsets of the individual piths and the surviving checks.
    float hood=1.-smoothstep(.348,.482,vMapUv.y+.022*chip+.013*wear);
    float fray=hipFine*smoothstep(.73,1.14,radiusCut+.29*chip)*
      smoothstep(.05,.43,-chip+.32*grain-.27*wear);
    if(row==0){
      // Exposed latewood at the rim of the recessed round cuts.
      // Partial arcs and asymmetric checks survive under the flying
      // rafter. Filter the narrow rim independently of the darker heart.
      float radius=radiusCut+.20*chip-.08*grain;
      float w=clamp(.53*fwidth(radiusCut),.04,.28);
      float arc=smoothstep(.61-w,.83+w,radius);
      float broken=smoothstep(-.39,.24,.58*wear+.73*chip+.46*grain);
      float fibre=arc*(.24+.76*broken)*(1.-.6*hood);
      vec3 split=vec3(.355,.269,.184)*(1.+.48*grain+.43*chip);
      endTone=mix(endTone,split,.73*fibre);
    }
    endTone*=1.-.36*hood-.29*fray;
    if(row==0&&roundEnd>.5){
      // Ochre at the open rim turns back with surviving brown pigment.
      // Preserve the individual heart offsets and the sunken checks.
      float radius=radiusCut+.12*grain+.24*chip;
      float edge=smoothstep(.37,.97,radius);
      float worn=smoothstep(.15,.63,.41*wear+.76*chip+.34*grain+.37*edge-.06);
      vec3 face=mix(vec3(.493,.276,.153),vec3(.692,.544,.302),worn);
      float fibre=(1.+.18*grain+.26*chip+.16*wear-.18*core);
      endTone=mix(endTone,face*fibre*(1.-.10*hood)*1.0,.86);
      wornBevel-=.0006*worn*hipFine;
    }
    diffuseColor.rgb=mix(diffuseColor.rgb,endTone,roundEnd);
    roughnessFactor=mix(roughnessFactor,.884+.063*hood+.04*fray,roundEnd*(.68+.26*core));
    wornBevel-=.00046*roundEnd*fray;
  }else{
    ${returnGrain}
    vec2 tip=vEavePart.xy;
    vec2 site=tip+vCutOrigin*vec2(2.5,1.4);
    float streak,torn;
    stains(site*vec2(21.,5.),site*vec2(51.,11.),streak,torn);
    float px=max(fwidth(tip.x),fwidth(tip.y));
    float detail=1.-smoothstep(.035,.16,px);
    vec2 edge=min(tip,1.-tip);
    float rim=1.-smoothstep(.01,.105,min(edge.x,edge.y)+.039*chip);
    float corner=length(max(abs(tip-.5)-.34,vec2(0.)));
    float rubbed=smoothstep(.112,.214,corner+.047*chip);
    float flake=smoothstep(.24,.56,.66*streak+.67*chip+.43*torn+.29*rim);
    vec3 silver=vec3(.344,.323,.309)*(1.+.19*wearCut+.21*grain+.23*chip+.32*streak+.23*torn);
    silver*=.27+.73*smoothstep(.12,.65,vColor.g);
    // A single head may retain a patch of lime above a bare lower arris.
    // Vary by cut first, then break up that coating along the fibres.
    float woodPatch=stain(site*vec2(3.9,2.85));
    float hold=residue+.22*wearCut+.235*sin(35.9*vCutOrigin)+.69*woodPatch+.26*streak+.14*tip.y-.19*rim;
    // The whitewash is broken along the cut's side fibres. The lowest
    // arris is largely bare and often has a surviving tongue at one side.
    float peel=sin(5.53*vCutOrigin);
    float extent=.074+.309*peel;
    float tongue=smoothstep(-.046,.08,tip.y-extent+.18*streak+.51*woodPatch+.34*wearCut*(tip.x-.5));
    float coat=smoothstep(.19,.74,hold-.49*flake)*(.076+.924*tongue);
    vec3 exposedCut=mix(vec3(.202,.128,.090),vec3(.173,.148,.130),weatherGrey);
    exposedCut*=(.27+.73*smoothstep(.12,.65,vColor.g))*(1.+.28*chip+.22*streak+.23*torn);
    vec3 timber=mix(exposedCut,diffuseColor.rgb,.29);
    if(tier==0){
      // A broad surviving wash is bounded by individual broken corners.
      silver*=vec3(1.14,1.085,1.035);
      coat=max(coat,smoothstep(.11,.69,hold-.7*flake)*(.76+.24*tongue));
    }
    vec3 cut=mix(timber,silver,.88*coat);
    float seat=1.-smoothstep(.012,.28,1.-tip.y+.035*chip);
    cut*=1.-seat*.39;
    roughnessFactor+=.048*coat;
    float lossEdge=1.-smoothstep(.008,.095,tip.y+.18*chip+.14*streak-.13*corner+.28*woodPatch-.74*extent);
    cut=mix(cut,exposedCut*vec3(1.03,.99,.98),lossEdge*.67);
    vec2 heart=tip-vec2(.49+.20*wearCut,.45+.16*sin(vCutOrigin*5.3));
    float twist=sin(16.57*vCutOrigin);
    float joint=abs(heart.x+.71*twist*heart.y+.043*chip+.026*torn);
    float check=(1.-smoothstep(.002,.014+.21*px,joint))*smoothstep(.09,.36,-heart.y);
    float pit=1.-smoothstep(.004,.041,length(heart)+.023*grain);
    float nick=max(check*smoothstep(.39,.97,twist),pit*.74)*(.81+.19*wearCut);
    cut*=1.-.29*rubbed-.09*rim;
    cut*=1.-detail*(.62*nick+.25*flake);
    // The grey coating on square ends flakes to a warmer split face.
    cut=mix(cut,cut*vec3(1.09,.911,.767),flake*(.5+.43*lossEdge));
    roughnessFactor=clamp(roughnessFactor+.09*nick+.095*flake-.042,.61,.985);
    float turn=(1.-smoothstep(.0,.079+.064*foldLoss,min(edge.x,edge.y)))*detail;
    // The wash ends at a different height on either cheek. In petals
    // some pale flecks cling to just one side of the square end.
    float sideLoss=smoothstep(.12,.56,(2.*tip.x-1.)*twist+.51*woodPatch+.27*streak);
    float sideChip=detail*sideLoss*(1.-smoothstep(.024,.36,edge.x+.14*torn+.18*woodPatch));
    cut=mix(cut,exposedCut*(.78+.35*grain),.86*sideChip);
    roughnessFactor=mix(roughnessFactor,.94,sideChip);
    // The open fissure is recessed. Suppress roughness sparkle after
    // the corresponding chip in the colour layer has faded.
    wornBevel=-.0025*turn*turn-(.0007*nick+.00023*flake*coat)*detail-.00039*sideChip;
    roughnessFactor=mix(.867,roughnessFactor,detail);
    // On some ends the coating turns onto the bevel. Keep the worn
    // timber visible on others instead of outlining every square.
    float rimCoat=smoothstep(-.38,.73,-peel+.66*wearCut+.75*woodPatch);
    if(tier==0){
      vec3 pale=vec3(.383,.274,.212)*(1.+.20*wearCut+.17*chip+.26*streak+.16*torn);
      float soak=1.-.33*seat-.16*rim;
      float skin=1.-smoothstep(.41,.82,.31*streak+.34*torn+.27*grain+.46*rim+.26*woodPatch);
      cut=mix(cut,pale*soak,.73*skin+.13);
      cut=mix(cut,vec3(.425,.344,.280)*(1.+.34*chip+.19*wearCut+.31*streak+.13*torn-.23*seat),.32);
      cut*=1.+.22*torn+.22*chip+.16*grain-.19*rim;
      // Codes start at 188 on the split F0 in the east porch sequence.
      // The F16 cut has a pale boundary and a dark core in three views.
      // F0, F8 and F9 have splits from the upper arris.
      float id=floor(vEavePart.z*255.+.5)-188.;
      bool east=eaveSide(vLocalPoint,vTowerPoint.xz)==2;
      if(east&&id==16.){
        float washed=smoothstep(.0,.19,min(edge.x,edge.y)+.065*chip+.067*torn+.15*streak);
        cut*=1.-0.677*(.45+.55*washed);
      }
      if(east&&(id==8.||id==9.||id==0.)){
        float fork=id==8.?1.:-1.;
        float v=tip.y+.072*chip+.051*streak;
        float u=tip.x-.5+.137*fork*(1.-v)+.071*torn+.052*streak;
        float high=id==8.?.53:id==0.?.23:.19;
        float split=id==0.?1.:0.;
        u+=.077*fork*(v-.47)+.19*split*(v-.5);
        float hair=1.-smoothstep(.0,.024,abs(u+.17+.13*(v-.55)+.034*chip));
        float radius=.008+.142*smoothstep(high,1.,v)+.021*split+.024*torn;
        float slit=1.-smoothstep(radius-.029,radius+.025+px,abs(u));
        float cleft=slit*smoothstep(high-.17,high+.04,v)*detail;
        cut*=max(.06,1.-.89*cleft-.65*split*hair*detail);
        wornBevel-=.0031*cleft;
      }
    }
    diffuseColor.rgb=mix(cut,foldWood,turn*(.86-.77*rimCoat));
    roughnessFactor=mix(roughnessFactor,.83+.11*foldLoss,turn);
  }
`
const cheeks=`
  // The narrow bevel and the first part of the projecting rafter are
  // warm exposed timber, with a little grey carried around the cut.
  float along=vEavePart.x;
  ${returnGrain}
  float exposed=smoothstep(.07,.68,along);
  float bevel=smoothstep(.967,1.,along+.008*scuff+.006*flank+.008*pit);
  vec3 wood=diffuseColor.rgb;
  float tone=dot(wood,vec3(.29,.56,.15));
  float low=smoothstep(.42,.86,-vTimberNormal.y);
  float slope=low*smoothstep(.91,.985,along+.029*scuff);
  vec3 amber=vec3(.338,.172,.093)*(.29+.71*vColor.g)*(1.+.27*flank+.19*scuff+.11*pit);
  vec3 bare=mix(wood,tone*vec3(1.59,.89,.54),.76)+amber;
  // Direct sunlight reaches the sloping lip, whereas the cheeks are
  // lit by warm roof bounce. Suppress a uniformly lit strip at the cut.
  bare*=1.-.39*slope;
  float rub=smoothstep(.24,.88,bevel+.48*loss+.38*pit);
  vec3 ash=vec3(.325,.288,.249)*(.21+.79*smoothstep(.12,.65,vColor.g));
  bare*=mix(vec3(1.),vec3(.76,.86,.97),weatherGrey*exposed);
  bare=mix(bare,ash*(1.+.29*pit+.22*scuff),(.26+.53*residue-.22*low)*rub);
  float ribbon=smoothstep(.21,.47,flank+.23*threads+.14*scuff);
  bare*=mix(vec3(1.02,.986,.965),vec3(.89,.86,.825),ribbon);
  // Red-brown patches under the projecting rafters survive behind the
  // abraded bevel. At the sheltered upper cheek the same fibres darken.
  float protectedFace=1.-smoothstep(.77,.99,along+.09*scuff);
  float oxide=protectedFace*smoothstep(-.24,.39,flank+.48*scuff+.31*loss);
  bare*=mix(vec3(1.),vec3(.91,.66,.70),oxide*(.51+.49*low));
  bare*=1.-.32*(1.-low)*smoothstep(.65,.98,vEavePart.y);
  // Break the bright orange line under the ends (bell-three/four).
  // A few of the short pale fibres continue from the end onto the side.
  // Keep that return off the underside and out of the back of the bay.
  float dustLip=(1.-low)*smoothstep(.91,.984,along+.016*scuff)*
    smoothstep(-.11,.32,.72*flank+.5*foldGrain+.24*loss)*residue;
  bare=mix(bare,ash*(1.+.30*scuff),.79*dustLip);
  float heel=low*smoothstep(.73,.962,along);
  // Grey fibres wrap onto the underside in short bursts. Break up
  // the hard amber line left by the old continuous bevel treatment.
  float fleck=smoothstep(-.11,.32,flank+.65*foldGrain+.39*pit);
  bare*=mix(vec3(1.),vec3(.46,.58,.71),heel*(.64+.33*fleck+.17*weatherGrey));
  bare=mix(bare,foldWood*(.76+.26*scuff),heel*(.23+.47*fleck));
  roughnessFactor=mix(roughnessFactor,.92,max(dustLip,heel*.71));
  // The side mark runs from .97 at the shoulder to 1 at the cut.
  float turn=smoothstep(.971-.012*foldLoss,1.,along)*
    (1.-smoothstep(.016,.068,fwidth(along)));
  wornBevel=-.0025*turn*turn;
  // Continue the coating from the cut surface along the short
  // bevel. The cut and its two cheeks share a station even when the
  // longer shaft is replaced by the near mesh.
  float wrap=1.-smoothstep(-.74,.58,vEavePart.y+.74*flank+.51*scuff);
  // A few cheeks keep the grey wash around the exposed edge.
  // Others show the dark uncoated end even from below.
  float limeWear=wrap*(.37+.62*residue)*smoothstep(.913,.98,along+.031*foldGrain);
  vec3 lime=ash*vec3(1.,1.08,1.17)*(1.27+.61*scuff+.37*flank+.34*pit);
  bare=mix(bare,foldWood*(1.+.49*flank+.29*foldGrain-.31*low),.71*turn);
  bare=mix(bare,lime,limeWear);
  roughnessFactor+=.033*limeWear;
  // The board and its neighbour occlude most of the upper sky.
  // Grey the weathered projecting portion. Reduce only the warm,
  // exposed surface of the flying rafter under the tile mouth.
  float repair=stain(vTowerPoint.xz*1.12+.34*vLocalPoint.y);
  float old=smoothstep(-.82,.77,vEavePart.y+.82*repair);
  float sheltered=low*(1.-.74*turn);
  bare*=1.-sheltered*(.37+.36*old+.125*repair);
  bare*=1.-(.225+.206*old)*(1.-low)*(1.-turn);
  if(tier==0){
    // The underside has patches of pale ochre where the red layer
    // has broken away. Preserve long fibres across the changes.
    float x=vLocalPoint.x;
    float band=low*(1.-turn)*smoothstep(17.05,17.28,vLocalPoint.z);
    exposed=max(exposed,band);
    float rate=.39-.24*vEavePart.y;
    int slot=int(floor(5.+x/.27693));
    if(eaveSide(vLocalPoint,vTowerPoint.xz)==2&&slot>=0&&slot<16){
      const float exposure[16]=float[16](.41,.53,.65,.85,.18,.29,.91,.74,.41,.29,.66,.82,.65,.54,.63,.66);
      rate=exposure[slot];
    }
    float burr=smoothstep(.57,.88,rate+.52*agePatch+.35*scuff+.61*flank+.23*pit+.17*threads);
    float axis=fract(x/.27693)-.5;
    float edgeLift=smoothstep(.11,.19,abs(axis)+.026*flank+.027*scuff);
    burr=max(burr,.65*edgeLift*smoothstep(.25,.69,rate+flank+.33*threads+.16*pit));
    vec3 dust=mix(vec3(.318,.177,.123),vec3(.613,.455,.257),burr);
    float worn=(.77+.26*vColor.g+.19*scuff+.21*flank+.29*threads+.16*pit+.13*foldGrain);
    float alongS=smoothstep(17.13,17.27,vLocalPoint.z);
    vec3 coat=dust*worn*(.91+.09*alongS)*1.5;
    bare=mix(bare,coat,.875*band);
  }
  diffuseColor.rgb=mix(wood,bare,exposed);
  roughnessFactor=clamp(roughnessFactor+exposed*(.065*ribbon-.064*rub),.59,.995);
  roughnessFactor=mix(roughnessFactor,.83+.11*foldLoss,turn);
`
function board(upper){
  return `
    // Unfold the decorative grain across the upper and lower returns.
    // Their vertical coordinate is constant, so a planar projection would
    // drag one pixel of varnish across the entire thickness of the board.
    float y=vLocalPoint.y;
    int level=eaveLevel(y);
    const float heights[6]=float[6](${courses.map(([,r,h],i)=>(h-.111-(i===0?porchSeat:0)).toFixed(3)).join(',')});
    float depth=${upper?'heights[level]-.003':'.063'};
    ${upper?'if(level==0)depth-=.013+.02025*(1.-smoothstep(.40,.75,abs(vLocalPoint.x)/(.41421356*vLocalPoint.z)));':''}
    float bend=vEavePart.y*.125*step(.65,abs(vTimberNormal.y));
    vec2 q=vec2(vLocalPoint.x,vEavePart.x*depth+bend*(2.*vEavePart.x-1.));
    float fromTop=depth-q.y;
    vec2 seed=vTowerPoint.xz*.21+vLocalPoint.y;
    float wash,nick,pore;
    stains(q*vec2(7.,24.)+seed,q*vec2(45.,121.)+seed,q*vec2(160.,305.)+seed,wash,nick,pore);
    float rub=.63*wash+.75*nick+.56*pore;
    float px=max(.0001,fwidth(q.x)+fwidth(q.y));
    float visible=1.-smoothstep(.004,.022,px);
    // A narrow dark joint at the board seat, flecks on the exposed lip,
    // and occasional scarf lines. Fade the thin marks before subpixel size.
    float foot=1.-smoothstep(.001,.015,abs(q.y)+.005*rub);
    float head=1.-smoothstep(.001,.012,abs(fromTop)+.003*rub);
    // Keep the scarf plane across the bend. A seed depending on height
    // or a modulo on the width would shear it at steep viewing angles.
    float segment=q.x+.047*(seed.x-vLocalPoint.y)+${upper?'1.14':'1.89'}+float(level)*.416;
    ${upper?`if(level==0&&eaveSide(vLocalPoint,vTowerPoint.xz)==2){
      segment=1.365+q.x+.152+.1578*min(0.,q.x+.152);
    }
    `:`if(level==0&&eaveSide(vLocalPoint,vTowerPoint.xz)==2)segment=q.x+.501;
    `}float scarf=segment+.035*q.y+.0015*nick;
    float seam=abs(mod(scarf,2.73)-1.365);
    float width=max(.0001,fwidth(scarf));
    float splice=(1.-smoothstep(.0005,.0026+width*.26,seam))*min(1.,.003/width);
    if(level==0)splice*=${upper?'.26+.74*(1.-smoothstep(.07,.17,abs(q.x+.152)))':'.30'};
    float worn=smoothstep(.06,.58,rub+foot*.32);
    float face=max(smoothstep(.51,.91,vTimberNormal.z),
        abs(vTimberNormal.y)*(1.-smoothstep(.0,.014+.007*wash,bend)));
    wornBevel=-.0024*visible*face*max(foot*foot,head*head)-.0009*splice*visible;
    float scrape=stain(q*vec2(11.,226.)+seed);
    float scab=smoothstep(.24,.68,rub+.49*scrape);
    float chipped=1.-smoothstep(.001,.008,abs(q.y)+.004*nick+.008*wash);
    float lum=dot(diffuseColor.rgb,vec3(.28,.58,.14));
    ${upper?`
    vec3 wood=mix(diffuseColor.rgb,lum*vec3(1.46,.90,.66),.34);
    float shelter=1.-smoothstep(0.,.096,fromTop+.016*wash);
    // The deep porch and fifth-storey closures have a second, set-back
    // strip beneath the drips. Model the fine rebate in the finish.
    float tall=smoothstep(.13,.145,depth);
    float ledge=fromTop-.087+.002*rub;
    float groove=1.-smoothstep(.0008,.0048+px*.25,abs(ledge));
    float rim=1.-smoothstep(.0,.004+px*.25,abs(ledge-.004));
    wood*=level==0?1.-.12*shelter-.22*foot-.13*head:1.-.49*shelter-.58*foot-.24*head;
    wood*=1.+tall*visible*(.34*rim-.70*groove);
    wood*=1.+.16*scrape+.23*scab;
    wood*=1.+.21*wash+.28*nick+.24*pore;
    `:`
    vec3 wood=lum*vec3(.81,.339,.286);
    wood=mix(wood,lum*vec3(1.24,.91,.72),worn*(.18+.57*chipped)*face);
    wood*=1.+.14*wash+.16*nick+.10*pore-.30*head+.18*scrape+.15*scab;
    // A few recessed fastening marks centre on the flying rafters.
    const float stations[6]=float[6](${pitches.join(',')});
    float post=vLocalPoint.x/(.41421356*vLocalPoint.z)*stations[level]+(level==0?.5:0.);
    if(level==5){
      // Half-spacing at the centre. Invert the wing layout twice to
      // keep each mark over the timber as the spacing increases.
      float x=abs(vLocalPoint.x);
      float d=max(x-2.5175,0.),t=min(d/2.3265,1.);
      for(int i=0;i<2;i++)t=(d+.10*t*t*t*t*(1.-t))/(2.259+.0675*t);
      post=.5+sign(vLocalPoint.x)*(min(x,2.5175)/.265+8.*t);
    }
    float strike=sin(2.46*floor(post+.5)+.39*seed.x+y*3.12);
    float pitch=.41421356*vLocalPoint.z/stations[level];
    vec2 pin=vec2(pitch*(fract(post+.5)-.5)-.005*strike,q.y-.034-.009*strike);
    float hole=1.-smoothstep(.002,.005+px*.21,length(pin)+.0015*pore);
    float trail=1.-smoothstep(.001,.0023+px*.21,abs(pin.x+.18*pin.y+.002*nick));
    trail*=smoothstep(-.008,.016,-pin.y);
    float fixing=face*visible*smoothstep(-.65,.46,strike);
    wood*=1.-fixing*(.76*hole+.49*trail);
    wornBevel-=.0014*fixing*hole;
    // The batten below the porch drips wears back to a pale cut.
    // Do not carry the fascia's red film onto the projecting arris.
    if(level==0){
      float worn=smoothstep(-.27,.24,.64*scrape+.34*nick+.52*wash);
      float clear=face*(.23+.52*worn);
      float Y=dot(wood,vec3(.24,.67,.09));
      wood=mix(wood,vec3(1.13,.975,.785)*(.064+.85*Y),clear);
    }
    wood*=mix(.72,1.,face);
    wood*=1.+face*(.19*chipped-.31*max(0.,foot-chipped));
    // The projecting strip stands 50 mm in front of the flying rafter
    // cut. Localise contact on the underside above each 93 mm end.
    float halfSeat=abs(pin.x+.005*strike);
    float pad=smoothstep(.017,.056,bend+.004*wash)*max(0.,-vTimberNormal.y)*
      (1.-smoothstep(.043,.081,halfSeat+.005*nick));
    wood*=1.-.54*pad;
    roughnessFactor=mix(roughnessFactor,.96,pad);
    `}
    ${paintWear(upper)}
    ${upper?`if(level==0){
      float bloom=smoothstep(-.16,.33,.09+.27*h+.67*broad+.48*wash+.25*nick+.16*pore-.41*wet);
      float clay=.53+.45*bloom;
      float ash=(1.+.35*wash+.34*nick+.24*pore+.25*fibre+.17*broad)*(1.-.31*foot-.24*head-.17*streak);
      vec3 crust=vec3(.218,.171,.149)*.93*ash;
      wood=mix(wood,crust,face*clay);
      roughnessFactor=mix(roughnessFactor,.955,face*clay);
      float x=fract(path)-.5;
      float lipWear=stain(q*vec2(15.,176.)+vTowerPoint.xz);
      float roll=4.*x*x;
      float worn=side==2?1.-smoothstep(.09,.23,abs(q.x+.781)):0.;
      float lift=.025*(1.-roll)*(1.-.92*worn);
      lift+=.012*(longGrain*.26+.48*lipWear+.33*wash+.45*nick);
      float edge=fromTop-lift+.002+.009*wash+.004*nick+.003*pore;
      // East E25. A broken edge of the bed persists above the join
      // in both the near view and an independent, oblique view.
      if(side==2)edge+=.013*(1.-smoothstep(-.154,-.151,q.x));
      float chip=smoothstep(-.25,.22,broad+.42*nick+.51*wash-.32*pore);
      float coat=(.47+.49*chip)*(1.-smoothstep(.003,.018,abs(edge)));
      if(side==2)coat*=.19+.81*smoothstep(.071,.206,abs(q.x+.48));
      vec3 chalk=vec3(.399,.288,.183)*1.28*(1.+.28*broad+.37*wash+.43*nick+.29*pore+.19*longGrain);
      float bed=(1.-smoothstep(-.006,.003,edge));
      wood*=1.-.35*bed;
      wood=mix(wood,chalk,coat*face*(.45+.55*visible));
      roughnessFactor=mix(roughnessFactor,.96,coat*face);
      wornBevel+=visible*face*(.00087*bloom+.00043*scab+.0026*coat+.001*bed);
    }
    `:`if(level==0){
      float underside=smoothstep(.42,.83,-vTimberNormal.y);
      wood*=mix(1.,1.56,face);
      float cut=face*(.58+.16*bare);
      wood=mix(wood,vec3(.332,.221,.181)*(1.+.23*wash+.13*nick+.28*broad+.16*scrape+.27*longGrain-.29*head-.23*foot),cut);
      vec3 oak=vec3(.283,.169,.114)*(1.+.25*scrape+.17*fibre+.21*wash+.17*broad-.35*pad);
      wood=mix(wood,oak,.75*underside);
    }
    `}wood*=1.-.65*splice*visible;
    diffuseColor.rgb=wood;
  `
}

export function eaveBoardFinish(m){
  const stock=['dark','cedar','edge','under'].includes(m.name)
  if(!m.map||(!stock&&!parts.has(m.name)))return
  if(stock)m.defaultAttributeValues={...m.defaultAttributeValues,eavePart:[0,0,0]}
  const prior=m.onBeforeCompile,key=m.customProgramCacheKey()
  m.customProgramCacheKey=()=>key+'-edge-'+(stock?'stock':m.name)
  m.onBeforeCompile=function(shader,renderer){
    prior.call(this,shader,renderer)
    const vary='varying vec3 vEavePart;\n'
    shader.vertexShader='attribute vec3 eavePart;\n'+vary+shader.vertexShader.replace(
      '#include <begin_vertex>','#include <begin_vertex>\n vEavePart=eavePart;')
    if(m.name==='end'||stock){
      // Recover a single station on both triangles, including flared
      // hips where projecting vertices onto the fascia changes pitch.
      shader.vertexShader=shader.vertexShader.replace('vEavePart=eavePart;',`
        vEavePart=eavePart;
        if(${stock?'eavePart.z<.5 && eavePart.y>.5':'eavePart.z>.5'}){
          float y=position.y;
          int level=y<12.?0:y<18.?1:y<28.?2:y<37.?3:y<44.?4:5;
          float cutIndex=floor(eavePart.${stock?'y':'z'}*255.+.5)-192.;
          float station=.4131*cutIndex+1.731*float(level);
          #ifdef USE_INSTANCING
            station+=dot((mat3(modelMatrix)*instanceMatrix[2].xyz).xz,vec2(3.62,7.87));
          #endif
          ${stock?'vEavePart.y=sin(5.53*station);':'vCutOrigin=station;'}
        }
      `)
    }
    const detail=m.name==='end'
      ? 'float wearCut=sin(vCutOrigin*13.8);'+cuts
      : 'if(vEavePart.z>.5){'+board(m.name==='eave_red37')+'}'+
        (stock?'else if(vEavePart.x>.0){'+cheeks+'}':'')
    if(stock)bindEaves(shader)
    // The other two materials already receive eaveGrid via dripShadow.
    const fragment=stock?'#define EAVE_STOCK\n'+eaveGrid:''
    shader.fragmentShader=vary+fragment+shader.fragmentShader.replace('#include <roughnessmap_fragment>',`
      #include <roughnessmap_fragment>
      float wornBevel=0.;
      ${stock?`
      // Stock tags are 0 for flying rafter surfaces, 64 for the
      // transverse rail, and 255 for the fascia. All are constant per face.
      if(eavePieces.x>.5&&vLocalPoint.y<11.&&vLocalPoint.z>16.2){
        float r=smoothstep(16.2,17.09,vLocalPoint.z)*smoothstep(.32,.86,-vTimberNormal.y);
        vec3 stock=vec3(.224,.127,.094)*1.45*(1.+.19*flank+.15*pit+.34*threads+.23*agePatch+.13*scuff);
        diffuseColor.rgb=mix(diffuseColor.rgb,stock,.85*r);
        jointShade=mix(jointShade,1.,.77*r);
      }
      bool crossRail=vEavePart.z>.15&&vEavePart.z<.4;
      float rootFace=0.;
      if(crossRail){
        // The rail is made from the same aged stock as the rafters.
        // Keep residual earth red on the open face and a cooler underside.
        rootFace=smoothstep(.35,.87,normalize(vTimberNormal).z);
        if(vLocalPoint.y<11.){
          float index=floor(vEavePart.y*255.+.5)-54.;
          float face=step(.003,vEavePart.y);
          bool east=eaveSide(vLocalPoint,vTowerPoint.xz)==2;
          float pale=smoothstep(-.51,.16,.16+flank+.63*agePatch+.31*scuff+.22*pit);
          // Surviving pigment, ordered by F on the east face only.
          // A low value darkens the exposed wood, never the whole gap.
          if(east&&face>.5&&index>=-5.&&index<=13.){
            const float loss[19]=float[19](.51,.30,.46,.83,.98,1.,.83,.61,.86,.07,.76,.74,.90,.02,0.,.63,.03,.53,.66);
            pale=clamp(loss[int(index)+5]+.17*flank+.13*scuff+.11*pit,0.,1.);
          }
          vec3 tint=mix(vec3(.132,.054,.031),vec3(.467,.306,.147),pale);
          float pitch=.27694;
          float bay=vLocalPoint.x/pitch;
          float outside=smoothstep(2.7,4.98,abs(vLocalPoint.x));
          float cheek=abs(fract(bay+.5)-.5);
          float corner=smoothstep(.245,.34,cheek+.029*pit+.012*flank);
          float contact=(1.-outside)*rootFace*face*corner;
          float shade=(1.-smoothstep(.0,.11,abs(vColor.g-.42)))*rootFace*face;
          float streak=stain(vLocalPoint.xy*vec2(7.3,298.)+vLocalPoint.z);
          float ring=.857+.18*scuff+.15*flank+.22*pit+.24*threads+.37*streak;
          ring*=1.-.64*contact-.24*shade;
          ring*=1.+.19*agePatch+.11*pit+.17*streak;

          float coat=(.60+.40*rootFace)*(.60+.8*vColor.g)*ring;
          if(east&&face<.5){
            float seam=vLocalPoint.x+.004*scuff;
            float exposed=smoothstep(-.048,.018,seam+.081)*(1.-smoothstep(.017,.12,seam-.08));
            coat*=1.-.35*exposed;
          }
          diffuseColor.rgb=mix(diffuseColor.rgb*vec3(1.18,1.24,1.08),1.68*tint*coat,.86);
          roughnessFactor=mix(roughnessFactor,.92,.7);
        }else{
          diffuseColor.rgb*=mix(vec3(2.47,2.22,1.96),vec3(2.72,2.21,1.82),rootFace);
          // Two dark faces remain visible behind the fifth-east heads
          // in both survey years. Keep their bearing and side faces.
          if(vLocalPoint.y>46.&&vEavePart.y>.03){
            float tooth=floor(vEavePart.y*255.+.5);
            if((tooth==44.||tooth==46.)&&eaveSide(vLocalPoint,vTowerPoint.xz)==2)
              diffuseColor.rgb*=.19;
          }
        }
      }`:''}
      {
        ${stock?'if(doorSill){'+detail+'}':detail}
      }
    `).replace('#include <normal_fragment_maps>',`
      #include <normal_fragment_maps>
      // A shallow rolled edge in view-space normal only. Evaluate both
      // directional derivatives outside the individual tip/board branches.
      ${stock?'if(doorSill){':''}
      vec3 lipDx=-dFdx(vViewPosition),lipDy=-dFdy(vViewPosition);
      vec3 lipU=cross(lipDy,normal),lipV=cross(normal,lipDx);
      float lipDet=dot(lipDx,lipU);
      vec3 lipSlope=(dFdx(wornBevel)*lipU+dFdy(wornBevel)*lipV)*sign(lipDet)/max(abs(lipDet),1e-10);
      normal=normalize(normal-lipSlope*min(1.,.44/max(.00001,length(lipSlope))));
      ${stock?'}':''}
    `)
  }
}
