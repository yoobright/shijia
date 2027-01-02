import {finishTimber} from './timber-frame.js'
import {railCourses} from './rail-bearings.js'
import {bore,closedWedge} from './gallery-deck.js'
import {fitGalleryPanels} from './gallery-panels.js'
// Each gallery in local coordinates before instancing. The top of the
// radial arm is the datum for each sole, not the bottom of the floor.
import {BufferAttribute,BufferGeometry} from 'three'
import {remove,replaceStock} from './paired-seats.js'
import {registerContacts} from './return-seats.js'
import {decodeReturns} from './return-codec.js'
import packed from './gallery-rails.json' with {type:'json'}
import spurs from './gallery-spurs.json' with {type:'json'}
import access from './gallery-access.json' with {type:'json'}

const rails=decodeReturns(packed)
const done=new WeakSet(),C=Math.cos(Math.PI/8),S=Math.sin(Math.PI/8),s=Math.SQRT1_2,t=Math.SQRT2-1
const courses=[
  // post line, underside of binder, floor edge, station, old jump,
  // inner and outer face of binder, depth of seat under edging,
  // diagonal offset, half widths and tops of arms (hip, post, mid-bay).
  [11.249028,17.897,12.850,2.135,1.205,1.1223,1.2485,.098,1.117,
    [.0895,.08875,.0878], [17.80732,17.80751,17.80629]],
  [10.762564,26.675,12.480,1.9475,1.200,1.0867,1.2129,.073,1.135,
    [.08025,.0800,.08025],[26.58551,26.58570,26.58448]],
  [10.257993,35.401,11.900,1.8975,1.240,1.0683,1.1945,.088,1.131,
    [.0890,.0850,.0820], [35.31001,35.31020,35.30898]],
  [9.712381,43.252,11.290,1.851, .840, .7747, .9009,.058, .817,
    [.08615,.08485,.0827],[43.15979,43.16007,43.15823]]
].map(([r,y,edge,pitch,old,back,front,lip,d,widths,feet],i)=>({
  i,r,y,edge,pitch,old,back,front,lip,d,widths,feet,X:r*t,patch:{}
}))
const nudge=(a,b)=>Math.abs(a-b)<.00004

// Stock coordinates [across, along, up]. Seed per member, never per
// face. Project the same fibres through the flare and both upper ears.
function timber({r,y,i,lip},tag){
  const course=tag==='throat'||tag==='west'||tag==='north'
  const [sky,mask]=access[i+'-'+tag]||[]
  const values=sky&&atob(sky)
  const positions=[],uv=[],color=[],index=[]
  function member(X,axis,key,turn=false,axisU=0,axisH=0,origin=r,{endW=.365,endH=.455,renderHeight=0}={}){
    const cap=course&&key===16
    const ca=Math.cos(axis),sa=Math.sin(axis),phase=(key*.382+i*.833)%1
    if(cap){endW=.388;endH=.582}
    function face(poly,axis,sign,light,cut=axis===1,flat=axis===2,end=sign){
      const k=positions.length/3
      const [a,b,c]=poly, u=(axis+1)%3,v=(axis+2)%3
      const orientation=(b[u]-a[u])*(c[v]-a[v])-(b[v]-a[v])*(c[u]-a[u])
      // Reordering (x,z,y) reverses the winding.
      const reverse=(orientation*sign>0)!==turn
      for(const [w,q,h] of poly){
        positions.push(X+w*ca+q*sa,y+h,origin+q*ca+(turn?1:-1)*w*sa)
        if(tag==='legs'){
          if(axis===2)uv.push(((key+i)%6+.5)/6+w*.201,.883+q*.238)
          else uv.push(phase+h/2.4,.383+(axis===0?q:w)*.638)
        }else if(tag==='rim'||tag==='crossTips'){
          if(key===31){
            if(cut)uv.push([.049,.215,.394,.544][i]+w*.306,.996-h*.396)
            else uv.push(.517+(q-1.38)/1.105,flat?.767-w*.445:.844-h*.378)
          }else{
            // The far return continues the next bay in reverse.
            const x=key===29?-X-q:X+q
            const cross=key===29?-w:w
            if(cut)uv.push(.51+(cross+1.35)*.176,.988-(h-lip)*.49)
            else uv.push(.13+x/3.5,flat?.768+(cross+1.43)*.2:.8034-(h-lip)*.2778)
          }
        }else if(cut)uv.push(((key*5+i+(end>0?2:0))%6+.5)/6+(w-axisU)*(course&&key===18?.211:endW),.875+(h-axisH)*endH)
        else{
          const across=flat?w-axisU:h-axisH
          if(cap)uv.push(.11+i*.046+q/2.92,.507+.066*phase+across*.623)
          else uv.push(phase+q/2.4,.24+.248*phase+across/1.6)
        }
        const j=color.length/4
        const open=values?((values.charCodeAt(j>>1)>>(4*(j&1)))&15)/15:1
        const shade=values ? .53+.65*open : 1
        // The projecting cut and short exposed sides lose their red hue
        // before the sheltered neck. No cast shadows are stored in the wood.
        const weather=cap?Math.max(0,Math.min(1,(Math.abs(q)-r*t-.14)/.35)):0
        const rear=(tag==='west'||tag==='north')&&renderHeight&&w>.043&&w<.045
        const a=Math.min(248,Math.round((rear?.513:1)*light*shade*(renderHeight?1:.96+.06*phase)*(cap?.628-.286*weather:1)))
        // Opaque stock uses 255 in the spare byte. Only the scribed
        // infills store their local height (0..250). A cut or oblique
        // return carries the very same finish as the front.
        // The scribed return above a diagonal can descend 2 mm
        // below the main field. Never wrap its height into a timber code.
        const surface=renderHeight?Math.max(0,Math.round(250*(.5+(h-axisH)/renderHeight))):255
        color.push(a,Math.round((1.007+.058*weather)*a),Math.round((1.019+.114*weather)*a),surface)
      }
      for(let j=2;j<poly.length;j++){
        if(reverse)index.push(k,k+j,k+j-1)
        else index.push(k,k+j-1,k+j)
      }
    }
    return face
  }
  function finish(){
    const g=new BufferGeometry()
    g.setAttribute('position',new BufferAttribute(new Float32Array(positions),3))
    g.setAttribute('uv',new BufferAttribute(new Float32Array(uv),2))
    g.setAttribute('color',new BufferAttribute(new Uint8Array(color),4,true))
    g.setIndex(index)
    finishTimber(g)
    g.userData.contacts={faces:index.length/3,mask:atob(mask||'')}
    return g
  }
  return {member,finish}
}
function install(g,...patches){
  replaceStock(g,...patches)
  registerContacts(g,patches.map(p=>p.userData.contacts))
}
const plan=(a,b,c,d,h)=>[[a,c,h],[b,c,h],[b,d,h],[a,d,h]]
const row=(a,b)=>[a[0],a[1],b[1],b[0]]
const level=(p,h)=>p.map(([u,v])=>[u,v,h])
function skirt(face,low,high,light){
  face(low,2,-1,119)
  for(let j=0;j<4;j++){
    const k=(j+1)%4
    face([low[j],low[k],high[k],high[j]],1-j%2,j===1||j===2?1:-1,light[j])
  }
}

// At the outer end, scribe the two sides of the roll to the binder,
// parallel to the cheeks above it. In the arm coordinates [u,q] the
// two limits are q+u = (back+front)/sqrt(2) ± 98.45 mm. The lower
// contacts, not the upper housings, differ from 3DM 1915 and 4510.
function parallelShift(layer,tip){
  return (layer.back+layer.front)*s+.09845-tip
}
function diagonal(layer){
  const {y,i,X,front,back,lip,widths,feet}=layer
  const height=Math.min(.081,lip-.005)
  const edges=[[1.4814,1.6783],[1.5061,1.703],[1.5011,1.698],[1.0574,1.2543]][i]
  const {member,finish}=timber(layer,'diagonal')
  for(let k=0;k<(i===3?2:4);k++){
    const flip=k%2,inner=k>1
    const d=inner?(i===2&&!flip?1.1565:1.1475):(edges[0]+edges[1])*s/2
    const x=inner?(i===2&&!flip?-.0645:-.040):-d
    const w=inner?[.835,.805,.830][i]:0
    const a0=inner?(i===0?.085:.083):widths[0]
    const q0=inner?(i===2&&!flip?.8625:.8397):d/s
    const delta=inner?(flip?.005:.001):.002
    // Coordinates on the adjacent side of the octagon are reflected,
    // including the cut planes on the far side of the hip.
    const face=member(X,flip?Math.PI/2:-Math.PI/4,3+k,!!flip,w)
    const sole=plan(w-a0,w+a0,q0-.09845,q0+.09845,feet[0]-delta-y)
    if(i<3&&!inner){
      const shift=parallelShift(layer,edges[1])
      for(const p of sole)p[1]+=shift-p[0]
    }
    const rear=i===0&&!inner?-.1495:-.1695
    const heel=i===3?[[-.0728,-.1788],[.415,-.1635]]:[[-.1695-rear,rear],[.1695-rear,rear]]
    const toe=i===3?[[-.415,.1635],[.0728,.1788]]:[[-.339,.1695],[0,.1695]]
    function cut(z){
      return heel.map(([x,b],k)=>[x+(toe[k][0]-x)*(z-d-b)/(toe[k][1]-b),z-d])
    }
    function lift(p,h){return p.map(([a,z])=>[(a+z+x+d)*s,(z-a+d-x)*s,h])}
    const neck=row(lift(heel,-.026),lift(toe,-.026))
    const backCut=cut(back),frontCut=cut(front)
    const rearTop=lift(heel,height),a=lift(backCut,height),b=lift(backCut,0),c=lift(frontCut,0),
          e=lift(frontCut,height),end=lift(toe,height)
    skirt(face,sole,neck,[143,185,213,188])
    const rings=[[neck[0],neck[1]],rearTop,a,b,c,e,end,[neck[3],neck[2]]]
    for(let k=0;k<7;k++){
      const horizontal=k%2
      face(row(rings[k],rings[k+1]),horizontal?2:1,k===0||k===4?-1:1,[140,128,89,108,132,188,231][k])
    }
    for(const j of [0,1]){
      const side=rings.map(v=>v[j])
      for(const p of [[0,1,2,3],[0,3,4,7],[7,4,5,6]])face(p.map(k=>side[k]),0,j?1:-1,193)
    }
  }
  return finish()
}

// On the third gallery only one of the two centre-bay patterns has
// diagonal arms. The fourth has them in every bay. Their feet follow
// the rolled arm, but the single slot must follow the transverse beam.
function obliqueCentre(layer){
  const {i,r}=layer
  const h=i===1?.140:.129,w=i===1?.1465:.14715
  const half=i===1?.08025:.082
  const {member,finish}=timber(layer,'oblique')
  for(const sign of [-1,1]){
    const theta=sign*(i===1?.918275:.778605)
    const face=member(sign*.853,theta,sign>0?26:27,false,0,0,r+rear[i])
    const sole=plan(-half,half,-.095,.095,i===1?-.09252:-.09403)
    const outline=plan(-w,w,-h,h,-.026)
    skirt(face,sole,outline,[139,195,208,181])
    const ca=Math.cos(theta),sa=Math.sin(theta)
    function clip(poly,k,outside=false){
      const out=[]
      const value=([x,q])=>k*(q*ca-x*sa)-.083
      for(let j=0;j<poly.length;j++){
        const a=poly[j],b=poly[(j+1)%poly.length],u=value(a),v=value(b)
        const inside=s=>outside?s>=0:s<=0
        if(inside(u))out.push(a)
        if(inside(u)!==inside(v))out.push(a.map((c,t)=>c+u*(b[t]-c)/(u-v)))
      }
      return out
    }
    function wall(loop,lo,hi){
      const a=level(loop,lo),b=level(loop,hi)
      for(let j=0;j<a.length;j++){
        const k=(j+1)%a.length
        const x=a[k][1]-a[j][1],q=a[j][0]-a[k][0]
        const end=Math.abs(q)>Math.abs(x)
        face([a[j],a[k],b[k],b[j]],end?1:0,Math.sign(end?q:x),end?196:176)
      }
    }
    wall(outline,-.026,0)
    face(level(clip(clip(outline,-1),1),0),2,1,127)
    for(const k of [-1,1]){
      const ear=clip(outline,k,true)
      wall(ear,0,.085)
      face(level(ear,.085),2,1,174)
    }
  }
  return finish()
}

// On the fifth gallery several older widths were assigned to the
// shoulders of a single 166 mm binder. Adjust the two inside faces
// in the corresponding bay's coordinates, keeping the outside fixed.
function heelCheeks(g,{y,r,X}){
  const p=g.attributes.position
  for(let j=0;j<p.count;j++){
    const x=p.getX(j),z=p.getZ(j),h=p.getY(j)-y
    if(!nudge(h,-.004)&&!nudge(h,.085))continue
    const next=x>X+.12,u=next?(x-X+z-r)*s:z-r
    const d=u-rear[3],a=Math.abs(d)
    if(!nudge(a,.0777)&&!nudge(a,.0813)&&!nudge(a,.0828))continue
    const change=Math.sign(d)*(.083-a)
    if(next)p.setXYZ(j,x+s*change,p.getY(j),z+s*change)
    else p.setZ(j,z+change)
  }
}

// The mitre between adjacent eaves is the axis of the hip. The binder
// turns there. Its two housing lines must turn too.
function radial(layer,kind){
  const {i,y,front,back,pitch,widths,feet,X,lip}=layer
  const {member,finish}=timber(layer,'seat'+kind)
  const hip=kind===0
  const post=kind===1
  const w=.1535,half=i===3?widths[kind]:hip?.09845:.093
  const reach=i===3?.812:hip?1.137:1.131
  const mid=hip?reach/C:reach
  const stepped=hip&&i<3
  const toe=front/C+.044
  const B=stepped?toe+.045:Math.max(mid+w,hip?(front-half*S)/C+.044:front+.045)
  const A=stepped?B-.320:Math.min(mid-w,hip?(back-w*S)/C-.050:back-.05)
  const height=Math.min(lip-.005,.081)
  const q=d=>hip?(d-half*S)/C:d
  const end=d=>hip?(d-w*S)/C:d
  for(const o of post?[-pitch,pitch]:[hip?X:0]){
    const face=member(o,hip?Math.PI/8:0,hip?5:!post?7:o>0?11:17)
    const sole=plan(-widths[kind],widths[kind],mid-.095,mid+.095,feet[kind]-y)
    const shoulder=plan(-w,w,A,B,-.026)
    skirt(face,sole,shoulder,[155,186,212,181])
    face(plan(-half,half,A,stepped?toe:B,0),2,1,106)
    if(stepped){
      // A solid ledge in front of the housing. The new radial end
      // rests on this bed, above the hollow between the rear ears.
      const h=lip+.016
      face(plan(-half,half,toe,B,h),2,1,121)
      face([[-half,toe,0],[half,toe,0],[half,toe,h],[-half,toe,h]],1,-1,143)
    }
    for(const sign of [-1,1]){
      const L=sign*w,R=sign*half
      const cut=[[L,A],[R,A],[R,q(back)],[L,end(back)],[L,end(front)],[R,q(front)],[R,B],[L,B]]
      face(level(cut.slice(2,6),0),2,1,95)
      // The four posts grow out of the same timber. Leave a full width
      // below the bed instead of intersecting separate ear blocks.
      for(const side of [-1,1]){
        const p=cut.slice(side<0?0:4,side<0?4:8)
        const frontEar=stepped&&side===1
        const bottom=level(p,0),top=level(p,frontEar?lip+.016:height)
        face(top,2,1,175)
        for(let j=0;j<4;j++){
          const k=(j+1)%4
          if(frontEar&&j===2)continue
          if(frontEar&&j===1){
            face([bottom[1],[R,toe,0],[R,toe,lip+.016],top[1]],0,-sign,126)
            continue
          }
          face([bottom[j],bottom[k],top[k],top[j]],j%2?0:1,j%2?(j===1?-sign:sign):j===0?-1:1,
            [143,126,side<0?148:216,179][j])
        }
      }
    }
    for(let j=0;j<4;j++){
      const k=(j+1)%4
      // Keep the vertical face a single cut through both ears and
      // the ledge. A hidden line at the shoulder can cross the face
      // as a change of UV or occlusion under grazing light.
      const top=stepped&&j===2?lip+.016:0
      face([shoulder[j],shoulder[k],level([shoulder[k]],top)[0],level([shoulder[j]],top)[0]],
        1-j%2,j===1||j===2?1:-1,[141,177,213,179][j])
    }
  }
  return finish()
}

// Through arms enter the lower half of the binder. The risers, bed and
// top are explicit surfaces in both levels of detail.
const rear=[.835,.805,.830,.47478]
function binder(layer,lock=false){
  const {r,i,pitch,widths,front,back,lip}=layer
  const {member,finish}=timber(layer,lock?'lock':i===3&&front>1?'edge':'binder'),face=member(0,Math.PI/2,4,false,-(back+front)/2,.082)
  const [h,p,c]=lock&&i===3?[.080]:i===3?widths:[.09845,.093,.093]
  function span(d){
    const end=t*(r+d)
    if(lock)return [-end,-end+h/C,end-h/C,end]
    return [-end,-end+h/C,-pitch-p,-pitch+p,-c,c,pitch-p,pitch+p,end-h/C,end]
  }
  const A=span(back),B=span(front),top=.164
  const corner=(j,z)=>[[-back,A[j],z],[-front,B[j],z]]
  const end=A.length-1
  face(row(corner(0,top),corner(end,top)),2,1,103)
  function depth(j){
    if(j%2)return 0
    if(lock||i===3&&front<1&&(j===0||j===end-1))return .082
    return lip
  }
  for(let j=0;j<end;j++){
    const base=depth(j)
    const a=corner(j,base),b=corner(j+1,base),c=corner(j,top),d=corner(j+1,top)
    face(row(a,b),2,-1,141)
    for(const k of [0,1])face([a[k],b[k],d[k],c[k]],0,k?-1:1,k?212:104)
    if(!j)face(row(a,c),1,-1,94)
    if(j===end-1)face(row(b,d),1,1,93)
    if(j<end-1)face(row(b,corner(j+1,depth(j+1))),1,j%2?1:-1,120)
  }
  return finish()
}
// The piercings are cut offline. Convert each sloping face back into
// stock coordinates so that a single grain runs through the shoulders.
function scribed(layer,member,part,opposite=false){
  const {i,r,X}=layer
  const [verts,faces]=spurs[i][part]
  const angle=part===0||part===4?Math.PI/2:part===1?-Math.PI/4:Math.PI/8
  const plate=part===4,end=part===3
  const offset=plate?(opposite?-X:X):X
  const U=part<2?(part===0?-1:1)*(railCourses[i].r-r):0
  const emit=member(offset,angle,28+part,false,U,.110)
  // Both outer spans are the same wood as the two inner spans.
  if(part<2){
    const side=part===0?-1:1
    putSolid((p,axis,sign)=>{
      // At the western four corners the lower end comes within 24 mm
      // of the 565 mm projection above. Retain the whole fitted lap,
      // including the shoulder. The last free section is straight.
      if(layer.nearEnds)p=p.map(([w,q,h])=>[w,q>.90?q+.112:q,h])
      emit(p,axis,sign,axis===0&&sign===side?229:axis===1?214:123)
    },verts,faces,angle)
  }else putSolid(emit,verts,faces,angle,opposite,plate,end)
}

function putSolid(emit,verts,faces,angle,opposite=false,plate=false,end=false,base=0,rollCut=null){
  const ca=Math.cos(angle),sa=Math.sin(angle)
  const coords=[]
  for(let k=0;k<verts.length;k+=3){
    const u=(opposite?-1:1)*verts[k]*1e-6,d=verts[k+1]*1e-6
    coords.push([u*ca-d*sa,u*sa+d*ca,verts[k+2]*1e-6+base])
  }
  for(let k=0;k<faces.length;k+=3){
    const a=coords[faces[k]],b=coords[faces[k+(opposite?2:1)]],c=coords[faces[k+(opposite?1:2)]]
    let axis=0,mag=0
    for(let j=0;j<3;j++){
      const u=(j+1)%3,v=(j+2)%3
      const x=(b[u]-a[u])*(c[v]-a[v])-(b[v]-a[v])*(c[u]-a[u])
      if(Math.abs(x)>Math.abs(mag)){axis=j;mag=x}
    }
    // The growth figure on the steep end continues around the
    // cross-cut. Match the actual arc, not the distant rear mitre.
    if(rollCut&&axis===2&&mag<0){
      const [end,low]=rollCut
      const outer=([,q,h])=>Math.abs(q)>end-.10002&&Math.abs(q)<end+.00002&&h<low+.10002&&h>low-.00002
      if(outer(a)&&outer(b)&&outer(c)&&Math.max(a[2],b[2],c[2])-Math.min(a[2],b[2],c[2])>.00001){
        emit([a,b,c],axis,-1,190,true,false,a[1])
        continue
      }
    }
    const light=plate?(axis===2?127:mag<0?229:123):end?(axis===1?243:149):
      axis===2?mag>0?102:190:axis===1?194:183
    emit([a,b,c],axis,Math.sign(mag),light)
  }
}

function crossTips(layer){
  const {member,finish}=timber(layer,'crossTips')
  scribed(layer,member,0)
  scribed(layer,member,1)
  return finish()
}

function outerPlank(layer){
  const {pitch,r,lip,i}=layer
  const {rear,front}=railCourses[i]
  const {member,finish}=timber(layer,'rim')
  scribed(layer,member,3)
  for(const right of [false,true]){
    if(i===3)scribed(layer,member,4,right)
    const f=member(0,Math.PI/2,32)
    const dx=right?-pitch:0
    const a=plan(r-front,r-rear,dx+.0955,dx+pitch-.0955,.164)
    const b=level(a,lip+.260)
    skirt(f,a,b,[123,123,123,229])
    f(b,2,1,122)
  }
  return finish()
}

// The heel passes under the next continuous binder back from
// the head. Both octants cut one half of the same housing.
function heelLock(layer){
  return binder({...layer,back:rear[layer.i]-.083,front:rear[layer.i]+.083},true)
}

function outriggers(layer){
  const {r,i,pitch,back,lip,widths}=layer
  const {member,finish}=timber(layer,'ties')
  for(const x of [-pitch,0,pitch]){
    const face=member(x,0,x===0?2:x>0?5:6)
    const w=i===3?widths[x===0?2:1]:.093
    const inner=i===3?.558:back-.146,outer=railCourses[i].front-r+.158
    const low=plan(-w,w,inner,outer,0),high=level(low,lip)
    skirt(face,low,high,[128,176,195,163])
    face(high,2,1,120)
  }
  if(i===3)scribed(layer,member,2)
  return finish()
}

// The outline data describe the endpoints, not an excavated lap or a
// curve between the two endpoints. Preserve the original four roll cuts.
function stations(layer){
  const {y,i}=layer,base=[16.720,25.500,34.210,42.375][i]
  const count=i===3?2:3,pitch=(y-base-.223)/count
  const q=[[.8383,1.2583,1.6783],[.8383,1.2583,1.7030],[.7183,1.0469,1.6980],[.7258,1.2543]][i]
  return q.map((tip,j)=>{
    const low=base+.223+j*pitch-y
    return {low,high:low+.718*pitch,source:[.590,.980,1.330][j],tip}
  })
}
// Intermediate slant dou. On an uninterrupted arm the side cheek
// continues through. Only open the second slot when a transverse member
// actually crosses the bed. The matched arm on the adjacent face stands
// 4 mm higher on its own lower crosspiece.
function lowerCaps(layer){
  const {i,X,widths}=layer,b=widths[0],w=.1695*s
  const {member,finish}=timber(layer,'lower')
  const tiers=stations(layer)
  for(let j=0;j<tiers.length-1;j++){
    const {high,tip,source}=tiers[j],bed=tiers[j+1].low
    const last=j===tiers.length-2,short=i===3
    const mid=tip-.09845
    const start=mid-.1695/s,end=mid+.1695/s
    for(let flip=0;flip<2;flip++){
      const face=member(X,flip?Math.PI/2:-Math.PI/4,18+2*j+flip,!!flip,0,high+.085)
      const low=high-.002,flat=bed+.002
      const origin=flat-.026,height=low+.1732
      const sole=plan(-b,b,tip-.1969,tip,low)
      const line=(u,z,h)=>[u,z-u,h]
      const rect=(u,v,n,f,h)=>[line(u,n,h),line(v,n,h),line(v,f,h),line(u,f,h)]
      const neck=rect(-w,w,start,end,origin)
      skirt(face,sole,neck,[142,187,207,174])
      const center=short?.47478:[.835,.805,.830][i]
      const depth=short?.0813:i===0?.085:.083
      const lo=(center-depth)/s,hi=(center+depth)/s
      const L=last?Math.max(start,lo):end,R=last?Math.min(end,hi):end
      // On the fourth gallery the back of the second dou also
      // receives the nearer crosspiece. Cut just its overlap.
      const strips=last&&i===2?[[start,.55214/s,1],[.55214/s,L,0]]:[[start,L,0]]
      if(last){
        strips.push([L,R,1])
        if(R<end-.0001)strips.push([R,end,2])
      }
      for(const [n,f,part] of strips){
        const cross=part===1,middle=cross&&!flip?flat-.004:flat
        const z=cross?middle:height
        for(const [u,v,top] of [[-w,-b,z],[-b,b,middle],[b,w,z]]){
          face(rect(u,v,n,f,top),2,1,top===height?183:111)
          if(n===start)face(row([line(u,n,origin),line(v,n,origin)],[line(u,n,top),line(v,n,top)]),1,-1,138)
          if(f===end)face(row([line(u,f,origin),line(v,f,origin)],[line(u,f,top),line(v,f,top)]),1,1,205)
          if(cross){
            const step=(u===-b?flat:height)
            if(step>top)for(const [q,d] of [[n,1],[f,-1]]){
              if(q>start&&q<end)face(row([line(u,q,top),line(v,q,top)],[line(u,q,step),line(v,q,step)]),1,d,159)
            }
          }
        }
        for(const hand of [-1,1]){
          const side=(u,a,c,dir,tone)=>face([line(u,n,a),line(u,f,a),line(u,f,c),line(u,n,c)],0,dir,tone)
          side(hand*w,origin,z,hand,191)
          if(!cross)side(hand*b,flat,z,-hand,135)
        }
      }
    }
    // Hip. The two skew crosspieces meet here on the upper jump. Leave
    // the shared flat shoulder free of upright blades through their ends.
    const face=member(X,Math.PI/8,24+j,false,0,high+.085)
    const centre=source-.09845,half=.1535
    const heel=centre-half,toe=centre+half
    const z=last&&!short?bed-.002:bed
    const foot=plan(-b,b,source-.1969,source,high)
    // Splay the back of the fifth-gallery cheeks between the
    // two returning timbers. Their square ends finish 24 mm past
    // the origin on each of the adjacent faces.
    const rear=short?(S*heel-.024)/C:half
    const u=x=>Math.abs(x)===half?Math.sign(x)*rear:x
    const neck=[[-rear,heel,z-.026],[rear,heel,z-.026],[half,toe,z-.026],[-half,toe,z-.026]]
    skirt(face,foot,neck,[141,188,217,186])
    const cap=last&&!short?z:high+.1732
    for(const [x,v,y] of [[-half,-b,cap],[-b,b,z],[b,half,cap]]){
      face([[u(x),heel,y],[u(v),heel,y],[v,toe,y],[x,toe,y]],2,1,157)
      for(const [d,n] of [[heel,-1],[toe,1]]){
        const left=n<0?u(x):x,right=n<0?u(v):v
        face([[left,d,z-.026],[right,d,z-.026],[right,d,y],[left,d,y]],1,n,n<0?145:214)
      }
    }
    for(const k of [-1,1]){
      const side=(w,f,tone,n)=>face([[u(w),heel,f],[w,toe,f],[w,toe,cap],[u(w),heel,cap]],0,n,tone)
      side(k*half,z-.026,183,k)
      if(cap>z)side(k*b,z,136,-k)
    }
  }
  return finish()
}

// Mesh keys in the overview and the detailed streams. Each value is
// [gallery index, stock family]. The two middle bays on the third
// gallery have separate IDs. Undersides also have their own material.
const sole=[16.72,25.5,34.21,42.375]
const endPlane=[1.475,1.473,1.489,1.175]
const innerDepth=[4.838084,4.562863,4.128305,3.91344]

// Match the 134 mm course and its edge in carve-rails.py, plate().
export function joistSeat(i){
  const {r,y}=courses[i]
  return {below:y+.164,above:y+.298,inner:r-innerDepth[i],side:r+.350,
          front:railCourses[i].rear}
}
const hip=Math.PI/8,along=Math.PI/2

// All courses use the same upward datum, including the small rise
// between the straight and angular seats. Decode in the member's own
// frame so the cut grain continues through the ears and hidden laps.
function assembly(layer,tag){
  const {i,y}=layer,b=sole[i]-y
  const {member,finish}=timber(layer,tag)
  const put=([v,f],x,angle,key,mirror=false,roll=null,offset=0,field=null)=>{
    let low=Infinity,high=-Infinity
    const extent=field?.[0]||v
    for(let j=2;j<extent.length;j+=3){
      low=Math.min(low,extent[j]);high=Math.max(high,extent[j])
    }
    const h=b+(low+high)*.5e-6
    const face=member(x,angle,key,false,offset,h,layer.r,{renderHeight:field?(high-low)*1e-6:0})
    let emit=face
    // Third run only. Classify end grain on the uncut arc before the
    // mitre, then keep the same stock coordinates through the cut.
    if(i<3&&roll&&angle===along&&key===25){
      const edge=roll[0],shift=parallelShift(layer,edge-layer.X)
      if(i===0){
        // Flip one internal diagonal of the side face. With the old
        // split (0,33,3), (3,33,19), one triangle turns inside out.
        if(f[30]!==0||f[31]!==33||f[32]!==3||f[48]!==3||f[49]!==33||f[50]!==19)
          throw Error('gallery side split')
        f=f.slice()
        f[31]=19;f[48]=0
      }
      const scribe=([u,q,h])=>[u,q+Math.sign(q)*(shift+u),h]
      const map=p=>Math.abs(p[1])>edge-.10002?scribe(p):p
      emit=([a,b,c],...args)=>face([map(a),map(b),map(c)],...args)
    }
    putSolid(emit,v,f,angle,mirror,false,false,b,roll)
  }
  // Tag only the solid between the two mitred beams. The lower
  // apron, sill, end blocks and the dark ventilation slots stay separate.
  // Keep inserted slivers and the main field on the same height
  // scale, even if the third-gallery fork cuts off a sliver's crest.
  const infill=(mesh,key,mirror=false,field=mesh)=>put(mesh,0,along,key,mirror,null,0,field)
  return {put,infill,finish}
}
// Four cardinal and four intercardinal bays share the upper pair of
// slants. Keep the lower alternatives in two small instanced meshes, so
// a streamed replacement of the long beams cannot change the pattern.
function branches(put,a,b,angle,offset,key){
  put(a,0,angle,key,false,null,offset)
  put(b,0,-angle,key+1,true,null,-offset)
}
const skew=.778605
const sideOffset=.853*Math.cos(skew)-.830*Math.sin(skew)
function fourthBays(name){
  const {put,finish}=assembly(courses[2],name)
  const [run,arm,wing,head,low,high,a,b,back,sill]=rails[2].variant[name]
  put(run,0,along,21,false,[courses[2].X+1.0469,stations(courses[2])[1].low+.002])
  put(arm,0,0,10)
  put(wing,0,along,52,false,null,-.46913)
  put(head,0,0,13)
  put(low,0,along,63,false,null,innerDepth[2])
  if(high)put(high,0,along,65,false,null,innerDepth[2])
  if(a)branches(put,a,b,skew,sideOffset,41)
  if(back)put(back,0,0,64)
  put(sill,0,along,67,false,null,3.538305)
  const g=finish()
  registerContacts(g,[g.userData.contacts])
  g.userData.mat=32
  g.userData.fourth=name
  g.computeBoundingBox()
  g.computeBoundingSphere()
  return g
}
// Only the second gallery. Both arms at the south/east corners have
// a conspicuously recessed lower end. In the western half the two
// end faces nearly line up. Keep those observations on their own
// octants, including when the editable GLB supplies separate nodes.
function separateEnds(o,add){
  const g=o.geometry
  if(g.userData.sid==null){
    if(o.material.name!=='edge_red58')return
    const key=unpartitioned(g,o.material)
    if(key?.[0]!==0||key[1]!==7)return
  }else if(g.userData.sid!==218)return
  const batch=o.isInstancedMesh,mat=o.matrixWorld.clone()
  let other
  for(let i=(batch?o.count:1)-1;i>=0;i--){
    if(batch){o.getMatrixAt(i,mat);mat.premultiply(o.matrixWorld)}
    const {8:x,10:z}=mat.elements
    // The positive local corner of the N, NW, W and SW groups.
    if(x>.001||Math.abs(x)<.001&&z>0)continue
    if(!other){
      other=batch?o.clone():o
      other.geometry=g.clone()
      // The only simplified strips here are removed on refitting.
      // All surviving vertices and indices match the detail mesh.
      other.geometry.userData={...g.userData,chunk:'',nearEnds:true}
      other.name='二平座 · 西半圈封边与出头木'
      if(!batch)return
      other.count=0
      other.boundingBox=other.boundingSphere=null
      add.push([o.parent,other])
    }
    const data=o.instanceMatrix.array
    other.instanceMatrix.array.set(data.subarray(i*16,i*16+16),16*other.count++)
    data.copyWithin(i*16,(i+1)*16,16*o.count)
    o.count--
    o.boundingBox=o.boundingSphere=null
    o.instanceMatrix.needsUpdate=other.instanceMatrix.needsUpdate=true
  }
}

const bays=new WeakSet()
export function separateFourthBays(root){
  if(bays.has(root))return
  bays.add(root)
  const add=[],parts={},omit=[]
  root.traverse(o=>{
    if(!o.isMesh)return
    const g=o.geometry
    separateEnds(o,add)
    // The central floor frame has bilateral symmetry. Retain a
    // single complete assembly aligned with the building, not eight
    // radial copies. The editable GLB has eight distinct mesh nodes.
    if(g.userData.sid!=null?ids[g.userData.sid]?.[1]===18:
      o.material.name==='cedar_wood32'&&unpartitioned(g,o.material)?.[1]===18){
      const matrix=o.matrixWorld.clone(),batch=o.isInstancedMesh
      for(let j=0;j<(batch?o.count:1);j++){
        if(batch){o.getMatrixAt(j,matrix);matrix.premultiply(o.matrixWorld)}
        if(matrix.elements[10]<.99999)continue
        if(batch){
          o.instanceMatrix.array.copyWithin(0,j*16,j*16+16)
          o.instanceMatrix.needsUpdate=true
          o.count=1
          o.boundingBox=o.boundingSphere=null
        }
        o.name='塔心承重梁与抹角梁'
        return
      }
      omit.push(o)
      return
    }
    if(g.userData.sid!=null?g.userData.sid!==451:
      o.material.name!=='cedar_wood32'||unpartitioned(g,o.material)?.[1]!==14||
      !nudge(g.boundingBox.min.y,sole[2]+.212))return
    const batch=o.isInstancedMesh,matrix=o.matrixWorld.clone(),groups={}
    for(let j=0;j<(batch?o.count:1);j++){
      if(batch){o.getMatrixAt(j,matrix);matrix.premultiply(o.matrixWorld)}
      const x=Math.abs(matrix.elements[8]),z=Math.abs(matrix.elements[10])
      const key=Math.min(x,z)<.001?'cardinal':'chamfer'
      let mesh=groups[key]
      if(!mesh){
        mesh=groups[key]=o.clone()
        mesh.geometry=parts[key]??=fourthBays(key)
        mesh.name=key==='cardinal'?'四平座 · 正面瓜子栱':'四平座 · 隅面翼形栱与斜栱'
        if(batch){
          mesh.count=0
          mesh.boundingBox=mesh.boundingSphere=null
        }
        add.push([o.parent,mesh])
      }
      if(batch){
        mesh.instanceMatrix.array.set(o.instanceMatrix.array.subarray(j*16,j*16+16),16*mesh.count++)
        mesh.instanceMatrix.needsUpdate=true
      }
    }
  })
  for(const o of omit)o.removeFromParent()
  for(const [parent,mesh] of add)parent.add(mesh)
}

function throat(layer,tag='throat'){
  const {i,X,pitch}=layer,levels=stations(layer)
  const {put,infill,finish}=assembly(layer,tag)
  const {rows,heads,fill}=rails[i]
  for(const [j,[run,mid,post,angle,ears]] of rows.entries()){
    const {source,tip,low}=levels[j]
    if(run)put(run,0,along,17+j*4,false,[X+tip,low+.002])
    if(mid)put(mid,0,0,7+j*3)
    put(post,pitch,0,11+j*5)
    put(post,-pitch,0,5+j*5,true)
    put(angle,X,hip,14+j*5,false,[source,low])
    if(ears)put(ears,X,hip+along,18)
    const field=tag==='north'&&j===0?rails[i].north:fill[j]
    infill(field,27+j,false,fill[j])
    infill(tag==='west'&&j<2?rails[i].west[j]:field,31+j,true,fill[j])
  }
  if(i===2){
    const [a,b]=rails[i].variant.upper
    branches(put,a,b,skew,sideOffset,44)
  }
  for(const [j,k,g] of heads){
    const x=[0,pitch,X][k],turn=k===2?hip:0
    put(g,x,turn+along,36+j*4+k)
    if(k===1)put(g,-x,along,39+j*4,true)
  }
  // Share the bracket atlas, including its six cuts across the end grain.
  put(rails[i].capital,0,along,16)
  return finish()
}
function alternate(layer,forked){
  const {put,infill,finish}=assembly(layer,forked?'forked':'plain')
  for(const [j,[arm,core,insert,relief]] of Object.values(rails[1].profiles).entries()){
    put(forked?arm:core,0,0,10+j*3)
    if(forked){
      infill(insert,28+j,false,rails[1].fill[j+1])
      infill(insert,32+j,true,rails[1].fill[j+1])
    }else if(relief)put(relief,0,along,21+j*4)
  }
  const [a,b,slant,plain]=rails[1].branch
  if(forked)branches(put,a,b,.918275,.853*Math.cos(.918275)-.805*Math.sin(.918275),24)
  const {low,tip}=stations(layer)[2]
  put(forked?slant:plain,0,along,25,false,[layer.X+tip,low+.002])
  return finish()
}
function forks(layer){
  const {i,X,pitch}=layer,{put,finish}=assembly(layer,'legs')
  const [post,corner]=rails[i].stems
  put(post,pitch,0,12)
  put(post,-pitch,0,21,true)
  put(corner,X,hip,23)
  return finish()
}
// The two main beams and the diagonal pairs use the same vertex
// contract as the gallery arms. Cut UVs stay inside one atlas cell.
function floorFrame(layer){
  const {i,y}=layer,b=sole[i]-y
  const {member,finish}=timber(layer,'joists')
  const {pieces,templates}=rails[i].inner.frame
  for(let k=0;k<pieces.length;k++){
    const [,shape,direction,across,along]=pieces[k],angle=direction*hip
    const ca=Math.cos(angle),sa=Math.sin(angle)
    const x=(across*ca+along*sa)*.000001,z=(along*ca-across*sa)*.000001
    const [v,f]=templates[shape]
    let span=0,low=Infinity,high=-Infinity
    for(let j=0;j<v.length;j+=3){
      span=Math.max(span,Math.abs(v[j]))
      low=Math.min(low,v[j+2]);high=Math.max(high,v[j+2])
    }
    const width=Math.min(.365,64000/span),height=Math.min(.455,181000/(high-low))
    const face=member(x,angle,k+62,false,0,b+(low+high)*.5e-6,z,{endW:width,endH:height})
    putSolid(face,v,f,0,false,false,false,b)
  }
  return finish()
}
function rearTies(layer,tag='rear'){
  const {i,X,pitch}=layer,{put,finish}=assembly(layer,tag)
  if(tag==='joists')return floorFrame(layer)
  const {upper,ring}=rails[i].inner
  if(tag==='crest'){
    for(const [j,g] of ring.entries())if(g)put(g,0,along,61+j,false,null,innerDepth[i])
  }else{
    put(upper[0],0,along,10)
    put(upper[1],0,0,12)
    put(upper[2],pitch,0,13)
    put(upper[2],-pitch,0,14,true)
    put(upper[3],X,hip,15)
  }
  return finish()
}
// Retain the two real third-gallery patterns. The crossing housings
// are carried with the arm that actually appears in that octant.
function frontArms(layer,part){
  const {i,pitch,X}=layer,third=part===4||part===5
  const {put,finish}=assembly(layer,'front'+part)
  const [mid,post,left,right]=rails[i].crosses
  const jump=[.47196,.455,.46913,.47478][i]
  if(part===2){
    for(const [j,g] of left.entries())put(g,X,along,48+j,false,null,-(j?rear[i]:jump))
    for(const [j,g] of right.entries())put(g,X,along+Math.PI/4,50+j,false,null,-(j?rear[i]:jump))
  }else{
    const centres=third?Object.values(rails[i].profiles).flatMap(q=>q[part]):mid
    for(const [j,g] of centres.entries())put(g,0,along,52+j,false,null,-(j===1||i===2?rear[i]:jump))
    if(!third)for(const [j,g] of post.entries()){
      const d=j===1?rear[i]:jump
      put(g,pitch,along,55+j,false,null,-d)
      put(g,-pitch,along,60+j,true,null,-d)
    }
  }
  return finish()
}

// The short blocks and their four-vertex soles are split between wood
// and soffit materials. Both must rest at the same level. Original feet
// were inset 2 mm into the receiving arms (more at stepped crossings).
// The corner block and its sole have different materials. Fit both
// in their common hip frame, leaving the arms at their measured bed.
function sizeHipBlock(g,{r,i,X}){
  const {position:p,normal:n}=g.attributes
  for(let j=0;j<p.count;j++){
    const h=p.getY(j)-sole[i],x=p.getX(j)-X,z=p.getZ(j)-r
    if(h<-.00004||h>.22304||Math.abs(x)>.41||Math.abs(z)>.41)continue
    const base=nudge(h,0),w=base?.235:.310
    if(!nudge(Math.abs(C*x-S*z),w)||!nudge(Math.abs(S*x+C*z),w))continue
    const scale=(base?.1398:.25345)/w
    p.setXYZ(j,X+x*scale,sole[i]+(nudge(h,.14495)?.100:h),r+z*scale)
    if(n&&n.getY(j)<-.1&&n.getY(j)>-.9){
      const slope=1.1365,scale=1/Math.sqrt(1+slope*slope)
      const f=scale/Math.hypot(n.getX(j),n.getZ(j))
      n.setXYZ(j,n.getX(j)*f,-slope*scale,n.getZ(j)*f)
    }
  }
}
function dressSoles(g,part,{i,r,X,y,pitch}){
  const p=g.attributes.position,b=sole[i],n=i===3?2:3
  const first=[.47196,.455,.46913,.47478][i]
  const under=(v,q)=>nudge(Math.abs(v-q),.095)
  const foot=v=>under(v,first)||i<3&&under(v,rear[i])
  const height=(h,t)=>{
    const step=(y-b-t)/n
    const j=Math.round((h-t)/step-.718)
    return t+(j+.718)*step
  }
  for(let j=0;j<p.count;j++){
    const x=p.getX(j),a=Math.abs(x),d=p.getZ(j)-r,h=p.getY(j)-b
    if(h<.42||d<-.6||h>y-b)continue
    if(part===2||part===5){
      const seat=height(h,.223)
      if(nudge(h,seat-.007)&&foot(d)||nudge(h,seat-.003)&&foot((x-X+d)*s)){
        p.setY(j,b+h+.002)
        continue
      }
    }
    if(part===2||(!nudge(Math.abs(d),.095)&&!foot(d)))continue
    const z=height(h,a<pitch*.5?.212:.225)
    // The shared central seats of the fourth and fifth tiers are
    // at the lower of the two beds, just inside the post-side limit.
    if(nudge(h,z-.002)||nudge(h,z-.004)||nudge(h,z-.006)||
       i>1&&a<1.2&&nudge(h,height(h,.212)-.002))p.setY(j,b+h+.002)
  }
}
function angledBed(layer){
  const {i}=layer,{put,finish}=assembly(layer,'angled')
  const bed=rails[i].angled,offset=i===1?-.455:-.46913
  put(bed,0,along,46,false,null,offset)
  put(bed,0,along,47,true,null,offset)
  return finish()
}
function clearArms(g,part,{i,r,X,pitch,y}){
  if(part<2||part>4)return
  const first=[.47196,.455,.46913,.47478][i],last=rear[i]
  const test=(z,w)=>nudge(Math.abs(z-first),w)||i<3&&nudge(Math.abs(z-last),w)
  const w=i===0?.085:.083,base=sole[i],n=i===3?2:3
  remove(g,(x,h,z)=>{
    if(h<base+.530||h>y-.072)return false
    const v=z-r
    if(part===2){
      const edge=i===3?.0813:w
      const seat=y-(y-base-.223)/n
      return h>=seat-.0021&&h<seat+.72*(y-seat)&&
        (test(v,edge)||test((v+x-X)*s,edge))
    }
    const mid=Math.abs(x)<pitch*.5,half=i===3?(mid?.0777:.0828):w
    if(!test(v,half))return false
    // The inner cheek of the dou is on this same plane. Preserve
    // both shoulders, including the two faces against the arm.
    const start=base+(mid?.212:.225),step=(y-start)/n
    const offset=h-start-Math.floor((h-start)/step)*step
    return offset>.0015&&offset<step*.72&&!nudge(offset,.085)
  })
}

// Keep the existing 20-sided upper shaft and its lean. Only move the
// junction of the four cheeks with the round upper shaft up to the cap.
function liftNeck(g,{i,y,r}){
  const p=g.attributes.position,base=sole[i],old=i===3?.935:1.050
  const lean=[[-.019,-.030178],[-.020,-.002414],[-.007,.013279],[-.0025,.030178]][i]
  const scale=(y+.164-base-old)/(endPlane[i]-.370)
  for(let j=0;j<p.count;j++){
    const x=p.getX(j),z=p.getZ(j)
    if(z<r-.35||!nudge(p.getY(j),base+old))continue
    const dx=x>3?t*lean[1]:Math.sign(x)*lean[0]
    p.setXYZ(j,x+scale*dx,y+.164,z+scale*lean[1])
  }
  g.computeBoundingBox()
  g.computeBoundingSphere()
}

// Retire the overlapping body and the old short front profiles. The
// replacement runs through from the tip on one side to the opposite tip.
function clearThroat(g,part,{i,r,X,pitch,widths,y}){
  const b=sole[i]
  if(part===1||part===0&&i===3){
    remove(g,(x,h,z)=>nudge(Math.abs(z-r),.083)&&(nudge(h,y)||nudge(h,y+.170))||
      nudge(h,y-.352)||nudge(h,y+.148)||
      nudge(Math.abs(x),z*t)&&h>b+.19&&h<y-.005&&
      (nudge(z,r-.107)||nudge(z,r+.100)||nudge(z,r-.093)||nudge(z,r+.060)))
  }else if(part===0||part===10){
    remove(g,(x,h,z)=>(nudge(h,b+.295)||nudge(h,y+.014))&&(nudge(z,r-.206)||nudge(z,r-.090)))
  }else if(part===3||part===4){
    const rear=i===0?-.0845:i===3?-.0801:-.0805
    remove(g,(x,h,z)=>h>b+.2119&&h<y-.07&&
      (nudge(z,r+.118)||nudge(z,r+rear)||(i===3&&nudge(z,r-.0699))))
  }else if(part===2){
    remove(g,(x,h,z)=>(nudge(h,b+.219)||nudge(h,b+.370))&&
      Math.abs(x-X)<.406&&Math.abs(z-r)<.406)
  }else if(part===9||part===14){
    remove(g,(x,h,z)=>{
      if(h<b+.2119||h>y-.07||z<r-.835||z>r+1.36)return false
      const j=Math.round(x/pitch)
      return Math.abs(j)<=1&&nudge(Math.abs(x-j*pitch),widths[j?1:2])
    })
  }
}

const ids={
  217:[0,21],322:[1,21],446:[2,21],566:[3,21],
  207:[0,15],312:[1,15],436:[2,15],556:[3,15],
  208:[0,16],313:[1,16],437:[2,16],557:[3,16],
  215:[0,19],320:[1,19],444:[2,19],564:[3,19],
  227:[0,18],332:[1,18],456:[2,18],576:[3,18],
  226:[0,17],331:[1,17],455:[2,17],575:[3,17],
  222:[0,14],327:[1,14],376:[1,14],387:[1,14],451:[2,14],
  216:[0,0],321:[1,0],445:[2,0],574:[3,0],565:[3,10],571:[3,9],224:[0,11],329:[1,11],453:[2,11],573:[3,11],
  225:[0,1],330:[1,1],454:[2,1],
  223:[0,2],328:[1,2],452:[2,2],572:[3,2],
  221:[0,3],326:[1,3],450:[2,3],570:[3,3],
  374:[1,4],385:[1,4],
  712:[0,5],713:[1,5],714:[2,5],715:[3,5],375:[1,6],386:[1,6],
  218:[0,7],323:[1,7],447:[2,7],567:[3,7],
  219:[0,12],324:[1,12],448:[2,12],568:[3,12],
  214:[0,8],319:[1,8],443:[2,8],563:[3,8]
}
function fitEdges(g,layer,part){
  const {i,y,edge,lip,pitch,patch}=layer
  const p=g.attributes.position
  if(part===8){
    if(closedWedge(g,y+.231,edge-.240))bore(g,layer,sole[i],rails[i].floor)
    return
  }
  // The return blocks and their covers have already been fitted.
  // Remove the three short heads before installing the rim. The
  // adjacent rim end faces would otherwise match their shoulders.
  // rail-infill fits the through members in the same openings.
  remove(g,(x,h,z)=>{
    const d=h-y
    if((nudge(d,lip+.002)||nudge(d,lip+.293))&&
        nudge(Math.abs(x-pitch*Math.round(x/pitch)),.0955)&&Math.abs(x)<3)return true
    if(nudge(Math.abs(x),t*z)&&
      (nudge(z,edge-.46)||nudge(z,edge+.01))&&(nudge(d,lip)||nudge(d,lip+.26)))return true
    return x>3&&nudge(Math.abs(C*x-S*z),.122)&&(nudge(d,lip+.002)||nudge(d,lip+.260))
  })
  for(let j=0;j<p.count;j++){
    const x=p.getX(j),z=p.getZ(j),h=p.getY(j)-y
    if(nudge(z,edge-.210)&&nudge(Math.abs(x),t*z)&&
        (nudge(h,lip+.260)||nudge(h,lip+.368))){
      // The 19 mm projecting trim covers the front of the floor.
      // The joists meet its base, never the inside of the floor.
      const side=edge+.022
      p.setXYZ(j,Math.sign(x)*side*t,y+h,side)
    }
  }
  const rim=patch.rim??=outerPlank(layer)
  if(!railCourses[i].returns)install(g,rim)
  else if(g.userData.nearEnds)install(g,rim,patch.nearTips??=crossTips({...layer,nearEnds:true}))
  else install(g,rim,patch.tips??=crossTips(layer))
}
// The finish floor, the bedding and the octagonal slab must be
// consecutive courses. The original dark bedding extended through all
// three and into the perimeter plank. Keep the outside surfaces fixed.
function fitBedding(g,{i,r,y,edge,lip}){
  const outer=railCourses[i].rear,p=g.attributes.position
  let count=0
  for(let j=0;j<p.count;j++){
    const x=p.getX(j),z=p.getZ(j),h=p.getY(j)-y
    if(!nudge(Math.abs(x),t*z)||z<r-.17||z>edge-.26)continue
    if(!nudge(h,.282)&&!nudge(h,lip+.264))continue
    const d=z>r+.9?outer:z
    p.setXYZ(j,Math.sign(x)*t*d,y+(h<.29?.298:lip+.260),d)
    count++
  }
  if(count){
    g.computeBoundingBox()
    g.computeBoundingSphere()
  }
}

// Retire only the old applied shadow strip. The real joint is now
// formed by the sill overhang. Other material-25 stock is untouched.
function trimFacing(g,{y,lip}){
  const owns=h=>nudge(h,y+lip+.210)||nudge(h,y+lip+.247)
  const p=g.attributes.position
  if(Array.from(g.index.array).filter(j=>owns(p.getY(j))).length===36)
    remove(g,(_,h)=>owns(h))
}

export function fitGalleryCaps(g,m,sid=g.userData.sid){

  if(g.userData.fourth)return
  const id=sid==null?unpartitioned(g,m):ids[sid]
  if(!id||done.has(g))return
  done.add(g)
  const [i,part]=id,layer=courses[i]
  const {r,y,old,X,d,widths,pitch,patch}=layer
  // Inner and outer columns have different load paths. At the
  // inner line the upper column starts on the next floor. The sill
  // and stacked ties below it replace the former post through them.
  if(part===21)return trimFacing(g,layer)
  if(part===15){
    remove(g,(x,h,z)=>z<r-2)
    replaceStock(g)
    liftNeck(g,layer)
    return bore(g,layer,sole[i],rails[i].floor,true)
  }
  if(part===16){
    g.setIndex([])
    return install(g,patch.legs??=forks(layer))
  }
  if(part===17||part===18){
    g.setIndex([])
    const key=part===17?'crest':'joists'
    return install(g,patch[key]??=rearTies(layer,key))
  }
  if(part===19){
    const p=g.attributes.position
    for(let j=0;j<p.count;j++)
      if(p.getZ(j)<r-2&&nudge(p.getY(j),y+.174))p.setY(j,y+.164)
    return
  }
  if(part===20){
    // The unpartitioned GLB retains the underside and longitudinal
    // stock as separate meshes. In the stream both are bundled.
    g.setIndex([])
    return
  }
  if(part===5)remove(g,(x,h,z)=>z<r-2&&h<y+.18&&h>sole[i]-.02)
  if(part===8){
    // The original short octagon stops at 2040 mm. The two continuous
    // NS beams carry this floor now. Keep the slab and the stair trim.
    remove(g,(x,h,z)=>nudge(h,y-.066)||nudge(h,y+.173)||
      (nudge(z,1.8)||nudge(z,2.04))&&Math.abs(x)<.846&&(nudge(h,y-.083)||nudge(h,y+.172)))
    const p=g.attributes.position
    for(let j=0;j<p.count;j++)if(nudge(p.getY(j),y+.172))p.setY(j,y+.164)
  }
  const variant=i===1&&part===14&&g.boundingBox.max.x<1.5
  const forked=variant&&g.boundingBox.max.x>.8
  if(variant)g.setIndex([])
  const diagonalBay=part===4&&g.boundingBox.max.x<1
  clearArms(g,part,layer)
  clearThroat(g,part,layer)
  if(part===2||part===5)sizeHipBlock(g,layer)
  if(part===14){
    if(i===2)remove(g,(x,h,z)=>Math.abs(x)<1&&z>r+.12&&h>sole[i]+.86&&h<y-.091)
    if(i===0&&g.userData.eye==='w')install(g,patch.west??=throat(layer,'west'))
    else if(i===2&&g.userData.eye==='n')install(g,patch.north??=throat(layer,'north'))
    else if(!variant)install(g,patch.throat??=throat(layer))
    else install(g,patch['centre'+forked]??=alternate(layer,forked))
    return
  }
  if(part===0&&i!==3||part===10)fitGalleryPanels(g,i)
  if(part===0||part===10||part===13)fitBedding(g,layer)
  if(part===13)return
  if(part===1||part===0&&i===3){
    const p=g.attributes.position
    for(let j=0;j<p.count;j++){
      if(nudge(p.getY(j),y+.170)&&nudge(Math.abs(p.getX(j)),p.getZ(j)*t)&&p.getZ(j)<r+1.02&&
        (i!==3||p.getZ(j)<r+.745))p.setY(j,y+.164)
    }
  }
  if(part===12){
    // Omit the thin duplicate end plates. The four joists already
    // have closed ends with their own cut grain.
    remove(g,(_,h,z)=>h<y+layer.lip+.277&&h>y+layer.lip+.015&&z>r+1.03)
    return
  }
  if(part===11){
    if(remove(g,(x,h,z)=>h<y+.002&&h>y-(i===3?.67:1.084))){
      remove(g,(x,h,z)=>h>y+.011&&h<y+.186&&x>X-.04&&z>r+.87)
      // Some batches held only the relocated pair. A zero-index
      // placeholder retains its stream identity and finite bounds.
      if(g.index.count)replaceStock(g)
    }
    if(i!==3)return
  }
  if(part===9||part===11){
    // Liang describes two jumps and a long projecting timber, not a
    // third rolled arm sitting inside the projecting timber.
    remove(g,(x,h,z)=>{
      if(h<y-.0021||h>y+.1571)return false
      const j=Math.round(x/pitch)
      if(Math.abs(j)<=1)return nudge(Math.abs(x-j*pitch),widths[j?1:2])
      return nudge(Math.abs(x*C-z*S),widths[0])
    })
    if(part===9)install(g,patch.throat??=throat(layer))
    return
  }
  if(part===10){
    if(remove(g,(x,h,z)=>(nudge(h,y-.004)||nudge(h,y+.170))&&z>r+1.12&&nudge(Math.abs(x),z*t)))
      install(g,patch.outer??=binder({...layer,back:1.1838,front:1.3055}))
    return
  }
  if(part>=7)return fitEdges(g,i===3?{...layer,front:1.3055}:layer,part)
  if(part<2){
    const inboard=part===1||i===3
    const anchor=inboard&&remove(g,(x,h,z)=>nudge(Math.abs(x),z*t)&&
      nudge(Math.abs(z-r-rear[i]),.083)&&(nudge(h-y,0)||nudge(h-y,.164)))
    const removed=remove(g,(x,h,z)=>{
      if(!part){
        if(i===3&&(nudge(h,y-.014)||nudge(h,y-.002)||nudge(h,y+.174))&&z>r+.90)return true
        const match=i===3?nudge(h,y)||nudge(h,y+.170):nudge(h,y-.004)||nudge(h,y+.170)
        return match&&z>r+(i===3?.746:1.025)&&nudge(Math.abs(x),z*t)
      }
      return z>r+.9&&(nudge(h,y-.014)||nudge(h,y-.002)||nudge(h,y+.174))
    })
    if(removed){
      const shape=patch[part]??=(part?outriggers:binder)(layer)
      const add=[shape]
      if(inboard)add.push(patch.rear??=rearTies(layer))
      if(i===3)add.push(patch.tails??=outriggers(layer))
      if(anchor)add.push(patch.lock??=heelLock(layer))
      install(g,...add)
    }
    return
  }
  const across=part===2||part===5
  const post=part===3||part===5
  const mid=part===4||part===6||post&&i!==1
  const side=part>=5
  if(i===3&&(part===2||part===3))heelCheeks(g,layer)
  const slanted=(i===1||i===2)&&mid
  let seen=false
  const levels=across?stations(layer):[]
  const lip=u=>nudge(u,.105)||nudge(u,widths[0])||nudge(u,[.145,.1465,.14715,.14895][i])
  const removed=remove(g,(x,h,z)=>{
    if(h<y-.097&&across){
      const q=x-X,v=z-r
      if(q< -1.09||q>1.34||v<-.158)return false
      for(let j=0;j<levels.length-1;j++){
        const {high}=levels[j]
        if(h<y+high-.0041||h>y+levels[j+1].low+.0851)continue
        const U=Math.abs(q*C-v*S),W=q*S+v*C
        if(lip(U)&&W>.26&&W<1.05)return true
        if(q>0)return lip(Math.abs(v))&&q>.44
        return lip(Math.abs((q+v)*s))&&(v-q)*s>.45
      }
    }
    if(h<y-.097||h>y+.08502)return false
    const v=z-r
    if(slanted&&Math.abs(Math.abs(x)-.853)<.204&&Math.abs(v-rear[i])<.203){
      seen=true
      return true
    }
    if(post||mid){
      const a=Math.abs(x)
      if(Math.abs(v-old)<.141&&((post&&Math.abs(a-pitch)<.15)||(mid&&a<.15)))return true
    }
    if(!across||x<X-d-.21)return false
    const u=x-X
    if(Math.abs(u*C-v*S)<.15&&Math.abs(u*S+v*C-old/C)<.141)return true
    const a=Math.abs(u>0?v:(u+v)*s),b=(u>0?u:(v-u)*s)-d/s
    return Math.abs(b)<.143&&lip(a)
  })
  const skewed=i===1&&(part===4&&!diagonalBay||part===6&&g.boundingBox.max.x>.95)||
    i===2&&(part===3||part===5)
  if(skewed){
    const x0=i===1?.395:.497,d=i===1?.455:.46913
    const h0=sole[i]+(i===1?.75948:.76864)
    remove(g,(x,h,z)=>Math.abs(Math.abs(x)-x0)<.148&&Math.abs(z-r-d)<.141&&h>h0-.0001&&h<h0+.182)
  }
  dressSoles(g,part,layer)
  if(!removed||side)return
  const which=diagonalBay?5:part
  const pieces=[patch['front'+which]??=frontArms(layer,which)]
  if(across)pieces.push(patch.diag??=diagonal(layer),patch.hip??=radial(layer,0),patch.steps??=lowerCaps(layer))
  if(post)pieces.push(patch.post??=radial(layer,1))
  if(skewed)pieces.push(patch.angled??=angledBed(layer))
  if(seen)pieces.push(patch.oblique??=obliqueCentre(layer))
  if(mid)pieces.push(patch.mid??=radial(layer,2))
  install(g,...pieces)
}

// The photo renderer reads the continuous reference .glb. There the
// timber material and bounding box identify the same pieces, before
// packaging combined the three underside groups into one.
function unpartitioned(g,m){
  const id={dark:25,post:22,cedar_red57:57,timber_wood31:31,puzuoUnder:133,cedar_wood32:32,under:30,timber_wood55:55,
    edge_red58:58,timber_red56:56,end_red59:59}[m?.name]
  if(!id)return
  if(!g.boundingBox)g.computeBoundingBox()
  const {min,max}=g.boundingBox
  if(id===25){
    const k=courses.findIndex(({edge,y,lip})=>nudge(min.y,y+lip+.210)&&nudge(max.y,y+lip+.247)&&nudge(max.z,edge+.030))
    if(k>=0)return [k,21]
    return
  }
  if(id===133||id===32||id===55||id===57){
    const k=courses.findIndex(({r,y},i)=>id===133?
      nudge(max.y,y+.175)&&max.z<r-3:id===32?
      nudge(min.y,sole[i]+.225)&&max.z<r-2.85:id===57?
      nudge(min.y,y+.110)&&min.z<r-3:nudge(max.y,y+.148)&&min.z<r-3)
    if(k>=0)return [k,id===32?18:id===57?19:20]
  }
  if(id===22||id===55||id===31){
    const k=courses.findIndex(({r,y},i)=>id===31?
      nudge(max.y,y+.120)&&max.z<r-3.4:
      nudge(min.y,sole[i]+(id===55?.364:i===3?.935:1.05))&&max.z>r+.20&&max.z<r+.36)
    if(k>=0)return [k,id===22?15:id===55?16:17]
  }
  const i=courses.findIndex(({r,y})=>max.y>y-.11&&min.y<y+.13&&max.z>r+.88)
  if(i<0)return
  const {r,y}=courses[i]
  if(id===31&&nudge(max.y,y+.085))return [i,min.x>2?2:max.x>1.6?3:4]
  if(id===133&&max.y<y-.07)return [i,i===1&&max.x<1.6?6:5]
  if(id===55&&nudge(max.y,y+.174))return [i,i===3?0:1]
  if(id===32&&min.x>2.85&&max.z>r+1.32&&max.x>5)return [i,11]
  if(id===32&&min.y<sole[i]+.226&&max.z>r+1.25)return [i,i===3?9:14]
  if(id===30&&nudge(max.y,y+courses[i].lip+.264))return [i,13]
  if(id===30&&nudge(max.y,y+.170)&&i===3)return [i,10]
  if(id===30&&nudge(max.y,y+.170))return [i,0]
  if(id===59&&min.y>y)return [i,12]
  if(id===58&&min.y>y)return [i,7]
  if(id===56&&nudge(max.y,y+.298))return [i,8]
}

// Offline lighting and diagnostic sections only. Tree-shaken in the app.
export function gallerySamples(index,variants=false){
  const a=courses[index]
  return {
    ...(index===0&&variants?{west:throat(a,'west')}:{}),
    ...(index===2&&variants?{north:throat(a,'north')}:{}),
    ...(index===2?{cardinal:fourthBays('cardinal'),chamfer:fourthBays('chamfer')}:{}),
    throat:throat(a),diagonal:diagonal(a),lower:lowerCaps(a),seat0:radial(a,0),seat1:radial(a,1),seat2:radial(a,2),
    binder:binder(a),ties:outriggers(a),lock:heelLock(a),
    front2:frontArms(a,2),front3:frontArms(a,3),
    legs:forks(a),rear:rearTies(a),crest:rearTies(a,'crest'),joists:rearTies(a,'joists'),
    ...(index===1?{forked:alternate(a,true),plain:alternate(a,false),front4:frontArms(a,4),front5:frontArms(a,5)}:{}),
    ...((index===1||index===2)?{oblique:obliqueCentre(a),angled:angledBed(a)}:{}),
    ...(railCourses[index].returns?{crossTips:crossTips(a)}:{}),rim:outerPlank(a),
    ...(index===3?{edge:binder({...a,back:1.1838,front:1.3055})}:{})
  }
}
