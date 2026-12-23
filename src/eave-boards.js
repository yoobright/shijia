import {BufferAttribute} from 'three'

// Control stations on one side of the octagon in the GLB. Each row gives
// eave elevation, apothem, cover depth (m) and the rise at each station (mm).
const stations=[0,.2,.4,.5,.6,.68,.75,.8,.85,.89,.93,.957,.98,1]
const courses=[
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
// Flying-rafter layout in the model, mirrored about the face centre.
const heads=[52,47,43,41,39,37]
const pitches=courses.map(([,r],i)=>((heads[i]-1)/(2*(1-.305/(K*r)))).toFixed(6))
const names={28:'cedar',37:'eave_red37',38:'end'}
const parts=new Set(Object.values(names))

// The original texture origin varies by cut. Locate the true four corners
// independently of that origin so the softened rim stays at the perimeter.
function flyingEnds(g,mark){
  const {position:p,normal:n}=g.attributes,idx=g.index.array
  const mid=(x,y,z)=>(Math.min(x,y,z)+Math.max(x,y,z))*.5
  for(let i=0;i<idx.length;i+=3){
    const a=idx[i],b=idx[i+1],c=idx[i+2]
    if(Math.abs(n.getY(a))>=.09||Math.abs(n.getX(a))>=.38245||n.getZ(a)<.92)continue
    const x=mid(p.getX(a),p.getX(b),p.getX(c)),y=mid(p.getY(a),p.getY(b),p.getY(c))
    for(let j=i;j<i+3;j++){
      const id=idx[j]
      mark.setXYZ(id,Number(p.getX(id)>x),Number(p.getY(id)>y),1)
    }
  }
}

// Fit just the two edge boards. The lower one shares its material with
// the flying rafters and the hip beam, whose grain runs inwards instead.
// Both LODs retain the station positions, even when their faces are merged.
export function fitEaveBoards(g,material){
  const name=typeof material==='number'?names[material]:material?.name
  if(!parts.has(name)||g.hasAttribute('eavePart'))return
  const {position:p,normal:n,uv,tangent:t}=g.attributes
  const mark=new BufferAttribute(new Uint8Array(p.count*3),3,true)
  g.setAttribute('eavePart',mark)
  if(name==='end')return flyingEnds(g,mark)
  const upper=name==='eave_red37',scale=upper?2.58:2.26
  if(!g.boundingBox)g.computeBoundingBox()
  const {min,max}=g.boundingBox
  const row=courses.find(([e,r])=>min.y<e+1 && max.y>e-.10 && max.z>r-.2 && max.z<r+.65)
  if(!row)return
  const [e,r,cover,lift]=row
  // The overview drops different stations on the two strips. Allow for
  // the maximum chord error (14.6 mm vertically, 7.1 mm radially) behind
  // the lower edge only. The full rafters keep the close-fitting seat.
  const simplified=upper&&g.userData.sid!=null
  let changed=false
  for(let i=0;i<p.count;i++){
    const x=p.getX(i),y=p.getY(i),z=p.getZ(i)
    if(z<r-.2||(!upper&&t.getX(i)<.82))continue
    const ratio=x/(K*z)
    const j=stations.findIndex(s=>Math.abs(s-Math.abs(ratio))<.0001)
    if(j<0)continue
    const datum=e+lift[j]*.001,h=y-datum
    if(!upper&&(h<-.024||h>.056))continue
    const top=h>(upper?cover-.10:.015)
    // The wide board closes the variable distance below the tile bed.
    // The 63 mm lower batten stands proud and laps it by 3 mm.
    const high=upper?cover-.052:.062,low=upper ? .059-(simplified ? .016 : 0) : -.001
    const height=top?high:low
    const depth=z-(upper ? .014 : 0)-(simplified&&!top ? .009 : 0)
    p.setXYZ(i,ratio*K*depth,datum+height,depth)
    const a=Math.max(0,j-1),b=Math.min(stations.length-1,j+1)
    const slope=Math.sign(x)*(lift[b]-lift[a])*.001/((stations[b]-stations[a])*K*z)
    // Rebuild the tangent frame along the swept board for all PBR maps.
    const nx=n.getX(i),ny=n.getY(i),nz=n.getZ(i)
    const dot=nx+slope*ny
    const tx=1.-dot*nx,ty=slope-dot*ny,tz=-dot*nz
    const length=Math.hypot(tx,ty,tz)
    t.setXYZW(i,tx/length,ty/length,tz/length,-1)
    const across=Math.abs(ny)>.65?-Math.sign(ny)*(depth-r):
      -Math.sign(nz)*height
    uv.setXY(i,x/scale+e*.27,across*2/scale+e*.53)
    mark.setXYZ(i,Number(top),(high-low)*4,1)
    changed=true
  }
  if(changed){
    g.computeBoundingBox()
    g.computeBoundingSphere()
  }
}

const cuts=`
  // Pale, checked flying-rafter ends, sheltered just under the red edge.
  vec2 tip=vEavePart.xy;
  float mm=min(min(tip.x,1.-tip.x)*.093,min(tip.y,1.-tip.y)*.097);
  float support=1.-smoothstep(.64,1.,tip.y);
  vec2 cutUV=vMapUv*vec2(88.,93.)+vTowerPoint.xz;
  float grain=stain(cutUV*2.28),chip=stain(cutUV*.64)+grain*.31;
  float wear=1.-smoothstep(.001,.011,mm+.008*chip);
  float fade=smoothstep(-.35,.20,chip+.29*wear+.36*wearCut);
  float value=dot(diffuseColor.rgb,vec3(.28,.58,.14));
  vec3 worn=mix(diffuseColor.rgb*vec3(.89,.80,.77),value*vec3(1.17,1.13,1.10),.46+.46*fade);
  // Split from one edge towards the pith. Distort growth rings and
  // interrupt the edge highlight where the weathered wood has broken off.
  vec2 heart=(vMapUv-.47)*4.4;
  vec2 axis=vec2(cos(vCutOrigin*8.3),sin(vCutOrigin*8.3));
  float split=abs(dot(heart,axis)+.025*chip+.012*grain);
  float openCheck=(1.-smoothstep(.003,.019,split))*smoothstep(.04,.35,dot(heart,vec2(-axis.y,axis.x)));
  float rings=sin(length(heart)*134.+1.2*chip+grain);
  float pixel=fwidth(tip.x)+fwidth(tip.y);
  float detail=1.-smoothstep(.035,.19,pixel);
  float corner=length(max(abs(tip-.5)-.37,vec2(0.)));
  float roundOff=smoothstep(.097,.18,corner+.028*chip);
  worn*=1.+.17*grain+.20*chip+.22*wearCut-.24*wear;
  worn*=mix(.36,1.,support)*(1.-.58*roundOff);
  worn*=1.+detail*(.119*rings-.61*openCheck+.24*wear*fade);
  float roundEnd=step(.10,-tipNormal.y)*step(abs(tipNormal.x),.38245);
  diffuseColor.rgb*=mix(vec3(1.),vec3(.66,.68,.72)*(1.+.18*chip),roundEnd);
  diffuseColor.rgb=mix(diffuseColor.rgb,worn,vEavePart.z);
`
function board(upper){
  return `
    vec2 q=vec2(vLocalPoint.x,vEavePart.x*vEavePart.y*.25);
    float depth=vEavePart.y*.25;
    float fromTop=depth-q.y;
    vec2 seed=vTowerPoint.xz*.21+vLocalPoint.y;
    float wash=stain(q*vec2(7.,24.)+seed);
    float nick=stain(q*vec2(45.,121.)+seed);
    float pore=stain(q*vec2(160.,305.)+seed);
    float rub=.63*wash+.75*nick+.56*pore;
    float px=max(.0001,fwidth(q.x)+fwidth(q.y));
    float visible=1.-smoothstep(.004,.022,px);
    // A narrow dark joint at the board seat, flecks on the exposed lip,
    // and occasional scarf lines. Fade the thin marks before subpixel size.
    float foot=1.-smoothstep(.001,.015,q.y+.005*rub);
    float head=1.-smoothstep(.001,.012,fromTop+.003*rub);
    float segment=q.x+.047*seed.x+${upper?'1.14':'1.89'}+vLocalPoint.y*.056;
    float seam=abs(mod(segment+.035*q.y+.0015*nick,2.73)-1.365);
    float splice=1.-smoothstep(.0005,.0026+px*.26,seam);
    float worn=smoothstep(.06,.58,rub+foot*.32);
    float face=smoothstep(.51,.91,vTimberNormal.z);
    float scrape=stain(q*vec2(11.,226.)+seed);
    float scab=smoothstep(.24,.68,rub+.49*scrape);
    float chipped=1.-smoothstep(.001,.008,q.y+.004*nick+.008*wash);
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
    wood*=1.-.49*shelter-.58*foot-.24*head;
    wood*=1.+tall*visible*(.34*rim-.70*groove);
    wood*=1.+.16*scrape+.23*scab;
    wood*=1.+.21*wash+.28*nick+.24*pore;
    `:`
    vec3 wood=lum*vec3(.81,.339,.286);
    wood=mix(wood,lum*vec3(1.46,1.10,.836),worn*(.29+.67*chipped)*face);
    wood*=1.+.21*wash+.24*nick+.25*pore-.30*head+.24*scrape+.36*scab;
    // A few recessed fastening marks centre on the flying rafters.
    float y=vLocalPoint.y;
    int level=y<12.?0:y<18.?1:y<28.?2:y<37.?3:y<44.?4:5;
    const float stations[6]=float[6](${pitches.join(',')});
    float post=vLocalPoint.x/(.41421356*vLocalPoint.z)*stations[level]+(level==0?.5:0.);
    float strike=sin(2.46*floor(post+.5)+.39*seed.x+y*3.12);
    vec2 pin=vec2(.27*(fract(post+.5)-.5)-.005*strike,q.y-.034-.009*strike);
    float hole=1.-smoothstep(.002,.005+px*.21,length(pin)+.0015*pore);
    float trail=1.-smoothstep(.001,.0023+px*.21,abs(pin.x+.18*pin.y+.002*nick));
    trail*=smoothstep(-.008,.018,pin.y);
    wood*=1.-visible*smoothstep(-.25,.72,strike)*(.80*hole+.73*trail);
    wood*=mix(.72,1.,face);
    wood*=1.+face*(.19*chipped-.31*max(0.,foot-chipped));
    `}
    wood*=1.-.65*splice*visible;
    diffuseColor.rgb=wood;
  `
}

export function eaveBoardFinish(m){
  if(!m.map||!parts.has(m.name))return
  const prior=m.onBeforeCompile,key=m.customProgramCacheKey()
  m.customProgramCacheKey=()=>key+'-edge-'+m.name
  m.onBeforeCompile=function(shader,renderer){
    prior.call(this,shader,renderer)
    const vary='varying vec3 vEavePart;\n'
    shader.vertexShader='attribute vec3 eavePart;\n'+vary+shader.vertexShader.replace(
      '#include <begin_vertex>','#include <begin_vertex>\n vEavePart=eavePart;')
    const detail=m.name==='end'
      ? 'float wearCut=sin(vCutOrigin*13.8);'+cuts
      : 'if(vEavePart.z>.5){'+board(m.name==='eave_red37')+'}'
    shader.fragmentShader=vary+shader.fragmentShader.replace('#include <roughnessmap_fragment>',`
      #include <roughnessmap_fragment>
      {
        ${detail}
      }
    `)
  }
}
