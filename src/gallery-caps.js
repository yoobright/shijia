// Each gallery in local coordinates before instancing. The top of the
// radial arm is the datum for each sole, not the bottom of the floor.
import {BufferAttribute,BufferGeometry} from 'three'
import {remove,replaceStock} from './paired-seats.js'
import {registerContacts} from './return-seats.js'
import fork from './gallery-fork.json' with {type:'json'}
import spurs from './gallery-spurs.json' with {type:'json'}
import access from './gallery-access.json' with {type:'json'}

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
  const [sky,mask]=access[i+'-'+tag]||[]
  const values=sky&&atob(sky)
  const positions=[],uv=[],color=[],index=[]
  function member(X,axis,key,turn=false,axisU=0,axisH=0,origin=r){
    const ca=Math.cos(axis),sa=Math.sin(axis),phase=(key*.382+i*.833)%1
    function face(poly,axis,sign,light,cut=axis===1,flat=axis===2,pathOffset=null){
      const k=positions.length/3
      const [a,b,c]=poly, u=(axis+1)%3,v=(axis+2)%3
      const orientation=(b[u]-a[u])*(c[v]-a[v])-(b[v]-a[v])*(c[u]-a[u])
      // Reordering (x,z,y) reverses the winding.
      const reverse=(orientation*sign>0)!==turn
      for(const [w,q,h] of poly){
        positions.push(X+w*ca+q*sa,y+h,origin+q*ca+(turn?1:-1)*w*sa)
        if(tag==='rim'){
          if(key===31){
            if(cut)uv.push(.049+w*.302,.984-(h-lip)*.469)
            else uv.push(.517+(q-1.38)/1.105,flat?.767-w*.445:.824-(h-lip)*.435)
          }else{
            const x=X+q
            if(cut)uv.push(.51+(w+1.35)*.176,.988-(h-lip)*.49)
            else uv.push(.13+x/3.5,flat?.768+(w+1.43)*.2:.8034-(h-lip)*.2778)
          }
        }else if(cut)uv.push(((key*5+i+(sign>0?2:0))%6+.5)/6+(w-axisU)*.365,.875+(h-axisH)*.455)
        else{
          const trace=pathOffset?pathOffset(q,h):q
          uv.push(phase+trace/2.4,.24+.248*phase+(flat?w-axisU:h-axisH)/1.6)
        }
        const j=color.length/4
        const open=values?((values.charCodeAt(j>>1)>>(4*(j&1)))&15)/15:1
        const shade=values ? .53+.65*open : 1
        const a=Math.min(248,Math.round(light*shade*(.96+.06*phase)))
        color.push(a,Math.round(1.007*a),Math.round(1.019*a),255)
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
    g.computeVertexNormals()
    g.computeTangents()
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

// Outer diagonal arms. Foot follows the 45-degree arm. The two upper
// cheeks run parallel to the pierced binder, not to the foot.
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
  const w=.1535,half=i===3?widths[kind]:.093
  const reach=i===3?.812:hip?1.137:1.131
  const mid=hip?reach/C:reach
  const A=Math.min(mid-w,hip?(back-w*S)/C-.050:back-.05)
  const B=hip&&i===0?1.373:Math.max(mid+w,hip?(front-half*S)/C+.044:front+.045)
  const height=Math.min(lip-.005,.081)
  const q=d=>hip?(d-half*S)/C:d
  const end=d=>hip?(d-w*S)/C:d
  for(const o of post?[-pitch,pitch]:[hip?X:0]){
    const face=member(o,hip?Math.PI/8:0,hip?5:!post?7:o>0?11:17)
    const sole=plan(-widths[kind],widths[kind],mid-.095,mid+.095,feet[kind]-y)
    const shoulder=plan(-w,w,A,B,-.026)
    skirt(face,sole,shoulder,[155,186,212,181])
    face(plan(-half,half,A,B,0),2,1,106)
    for(const sign of [-1,1]){
      const L=sign*w,R=sign*half
      const cut=[[L,A],[R,A],[R,q(back)],[L,end(back)],[L,end(front)],[R,q(front)],[R,B],[L,B]]
      face(level(cut.slice(2,6),0),2,1,95)
      // The four posts grow out of the same timber. Leave a full width
      // below the bed instead of intersecting separate ear blocks.
      for(const side of [-1,1]){
        const p=cut.slice(side<0?0:4,side<0?4:8)
        const bottom=level(p,0),top=level(p,height)
        face(top,2,1,175)
        for(let j=0;j<4;j++){
          const k=(j+1)%4
          face([bottom[j],bottom[k],top[k],top[j]],j%2?0:1,j%2?(j===1?-sign:sign):j===0?-1:1,
            [143,126,side<0?148:216,179][j])
        }
      }
    }
    for(let j=0;j<4;j++){
      const k=(j+1)%4
      face([shoulder[j],shoulder[k],level([shoulder[k]],0)[0],level([shoulder[j]],0)[0]],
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
  const [h,p,c]=lock&&i===3?[.080]:i===3?widths:[.093,.093,.093]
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
  const {i,r,X,edge}=layer
  const [verts,faces]=spurs[i][part]
  const angle=part===0||part===4?Math.PI/2:part===1?-Math.PI/4:Math.PI/8
  const plate=part===4,end=part===3
  const offset=plate?(opposite?-X:X):X
  const U=part<2?(part===0?-1:1)*(edge-r-.166):0
  const emit=member(offset,angle,28+part,false,U,.110)
  const ca=Math.cos(angle),sa=Math.sin(angle)
  const coords=[]
  for(let k=0;k<verts.length;k+=3){
    const u=(opposite?-1:1)*verts[k]*1e-6,d=verts[k+1]*1e-6
    coords.push([u*ca-d*sa,u*sa+d*ca,verts[k+2]*1e-6])
  }
  for(let k=0;k<faces.length;k+=3){
    const a=coords[faces[k]],b=coords[faces[k+(opposite?2:1)]],c=coords[faces[k+(opposite?1:2)]]
    let axis=0,mag=0
    for(let j=0;j<3;j++){
      const u=(j+1)%3,v=(j+2)%3
      const x=(b[u]-a[u])*(c[v]-a[v])-(b[v]-a[v])*(c[u]-a[u])
      if(Math.abs(x)>Math.abs(mag)){axis=j;mag=x}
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
  const {pitch,r,front,lip,edge}=layer
  const {member,finish}=timber(layer,'rim')
  scribed(layer,member,3)
  for(const right of [false,true]){
    scribed(layer,member,4,right)
    const f=member(0,Math.PI/2,32)
    const dx=right?-pitch:0
    const a=plan(r-edge-.01,-front,dx+.0955,dx+pitch-.0955,lip)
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
  const {r,i,edge,pitch,back,lip,widths}=layer
  const {member,finish}=timber(layer,'ties')
  for(const x of [-pitch,0,pitch]){
    const face=member(x,0,x===0?2:x>0?5:6)
    const w=i===3?widths[x===0?2:1]:.093
    const inner=i===3?.558:back-.146,outer=edge-r-.17
    const low=plan(-w,w,inner,outer,0),high=level(low,lip)
    skirt(face,low,high,[128,176,195,163])
    face(high,2,1,120)
  }
  scribed(layer,member,2)
  return finish()
}

// The outline data describe the endpoints, not an excavated lap or a
// curve between the two endpoints. Preserve the original four roll cuts.
const arc=[[0,0],[.382683,.07612],[.707107,.292893],[.92388,.617317],[1,1]]
const oldRoll=[[0,0],[.34,.066],[.64,.221],[.86,.460],[1,.688]]
function stations(layer){
  const {y,i}=layer,base=[16.720,25.500,34.210,42.375][i]
  const count=i===3?2:3,pitch=(y-base-.223)/count
  const q=[[.8383,1.2583,1.6783],[.8383,1.2583,1.7030],[.7183,1.0469,1.6980],[.7258,1.2543]][i]
  return q.map((tip,j)=>{
    const low=base+.223+j*pitch-y
    return {low,high:low+.718*pitch,source:[.590,.980,1.330][j],tip}
  })
}
function cornerArms(layer,far){
  const {X,widths}=layer,w=widths[0]
  const {member,finish}=timber(layer,far?'far':'near')
  for(const [j,{low,high,source,tip}] of stations(layer).entries()){
    for(let k=0;k<3;k++){
      const hip=k===0
      const face=member(X,hip?Math.PI/8:k===1?-Math.PI/4:Math.PI/2,8+j*3+k,k===2,0,low+.11)
      const start=low+(hip?0:.002),end=high-(hip?0:.002)
      const front=hip?source:tip
      const tail=hip?j?-.834:-.520:-.25456
      const path=[[tail,end]]
      const stride=far?2:1
      if(hip)for(let j=4;j>=0;j-=stride){
        const [t,h]=oldRoll[j]
        path.push([tail+.358*(1-t),start+h*(end-start)])
      }
      else path.push([tail,start])
      for(let j=0;j<=4;j+=stride){
        const [t,h]=arc[j]
        path.push([front-.100*(1-t),start+h*.100])
      }
      path.push([front,end])
      // Carry the underside along the true arc length at the cut.
      const roll=(q,h)=>q<=front-.1?q:front-.1+.1*Math.atan2(q-front+.1,start+.1-h)
      const side=d=>path.map(([q,h])=>[d,q,h])
      const a=side(-w),b=side(w)
      for(const d of [-1,1])face(d<0?a:b,0,d,183,false)
      for(let j=0;j<path.length;j++){
        const next=(j+1)%path.length,cap=next===0,left=j===0,right=j===path.length-2
        face([a[j],b[j],b[next],a[next]],left||right?1:2,cap||right?1:-1,
          cap?150:left?103:right?204:165,left||right,!left&&!right,cap?null:roll)
      }
    }
  }
  return finish()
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
const ids={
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
  const {r,y,front,edge,lip,pitch,patch}=layer
  const p=g.attributes.position
  const floor=part===8
  if(!floor){
    // The return blocks and their covers have already been fitted.
    // Trim only the abutting plank and the old diagonal end below it.
    remove(g,(x,h,z)=>{
      const d=h-y
      if(nudge(Math.abs(x),t*z)&&
        (nudge(z,edge-.46)||nudge(z,edge+.01))&&(nudge(d,lip)||nudge(d,lip+.26)))return true
      return x>3&&nudge(Math.abs(C*x-S*z),.122)&&(nudge(d,lip+.002)||nudge(d,lip+.260))
    })
  }
  let moved=false
  for(let j=0;j<p.count;j++){
    const x=p.getX(j),z=p.getZ(j),h=p.getY(j)-y
    if(floor&&nudge(Math.abs(x),t*z)&&nudge(z,edge-.24)&&(nudge(h,.164)||nudge(h,.298))){
      p.setXYZ(j,Math.sign(x)*(r+front)*t,y+h,r+front)
      moved=true
    }else if(!floor&&(nudge(h,lip+.002)||nudge(h,lip+.293))&&
        nudge(Math.abs(x-pitch*Math.round(x/pitch)),.0955)&&Math.abs(x)<3){
      p.setXYZ(j,x,nudge(h,lip+.002)?y+lip:y+lip+.260,Math.max(z,r+front))
    }else if(!floor&&nudge(z,edge-.210)&&nudge(Math.abs(x),t*z)&&
        (nudge(h,lip+.260)||nudge(h,lip+.368))){
      // The 19 mm projecting trim covers the front of the floor.
      // The joists meet its base, never the inside of the floor.
      const side=edge+.022
      p.setXYZ(j,Math.sign(x)*side*t,y+h,side)
    }
  }
  if(!floor)install(g,patch.rim??=outerPlank(layer))
  else if(moved){
    g.computeBoundingBox()
    g.computeBoundingSphere()
  }
}
// The finish floor, the bedding and the octagonal slab must be
// consecutive courses. The original dark bedding extended through all
// three and into the perimeter plank. Keep the outside surfaces fixed.
function fitBedding(g,{i,r,y,edge,front,lip}){
  const outer=r+(i===3?1.3055:front),p=g.attributes.position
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

// One of the two outside corners of each third-storey oblique arm
// collapsed down the roll cut in the overview. Preserve the two arms
// in the first draw, including the UVs on their end faces.
function restoreFork(g){
  if(!g.attributes.normal.normalized)return
  if(!remove(g,(x,y,z)=>y>26.355&&y<26.583&&z>10.873&&z<11.695&&
    [-1,1].some(d=>Math.abs(Math.abs((d*x-.853)*Math.cos(.918275)-
      (z-11.567564)*Math.sin(.918275))-.08025)<.00002)))return
  const patch=new BufferGeometry()
  for(const [key,[size,bytes]] of Object.entries(fork)){
    const data=Uint8Array.from(atob(bytes),c=>c.charCodeAt(0))
    if(key==='index')patch.setIndex(new BufferAttribute(data,1))
    else if(key==='color')patch.setAttribute(key,new BufferAttribute(data,size,true))
    else patch.setAttribute(key,new BufferAttribute(new Float32Array(data.buffer),size))
  }
  replaceStock(g,patch)
}

export function fitGalleryCaps(g,m,sid=g.userData.sid){
  if(sid===376&&!done.has(g)){
    done.add(g)
    restoreFork(g)
    return
  }
  const id=sid==null?unpartitioned(g,m):ids[sid]
  if(!id||done.has(g))return
  done.add(g)
  const [i,part]=id,layer=courses[i]
  const {r,y,old,X,d,widths,pitch,patch}=layer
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
    const far=!!g.attributes.normal.normalized
    if(remove(g,(x,h,z)=>h<y+.002&&h>y-(i===3?.67:1.084))){
      const arms=patch['arms'+far]??=cornerArms(layer,far)
      const oldPair=remove(g,(x,h,z)=>h>y+.011&&h<y+.186&&x>X-.04&&z>r+.87)
      if(oldPair)install(g,arms,patch.tips??=crossTips(layer))
      else install(g,arms)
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
  if(!removed||side)return
  const pieces=[]
  if(across)pieces.push(patch.diag??=diagonal(layer),patch.hip??=radial(layer,0),patch.steps??=lowerCaps(layer))
  if(post)pieces.push(patch.post??=radial(layer,1))
  if(seen)pieces.push(patch.oblique??=obliqueCentre(layer))
  if(mid)pieces.push(patch.mid??=radial(layer,2))
  install(g,...pieces)
}

// The photo renderer reads the continuous reference .glb. There the
// timber material and bounding box identify the same pieces, before
// packaging combined the three underside groups into one.
function unpartitioned(g,m){
  const id={timber_wood31:31,puzuoUnder:133,cedar_wood32:32,under:30,timber_wood55:55,
    edge_red58:58,timber_red56:56,end_red59:59}[m?.name]
  if(!id)return
  if(!g.boundingBox)g.computeBoundingBox()
  const {min,max}=g.boundingBox
  const i=courses.findIndex(({r,y})=>max.y>y-.11&&min.y<y+.13&&max.z>r+.88)
  if(i<0)return
  const {r,y}=courses[i]
  if(id===31&&nudge(max.y,y+.085))return [i,min.x>2?2:max.x>1.6?3:4]
  if(id===133&&max.y<y-.07)return [i,i===1&&max.x<1.6?6:5]
  if(id===55&&nudge(max.y,y+.174))return [i,i===3?0:1]
  if(id===32&&min.x>2.85&&max.z>r+1.32&&max.x>5)return [i,11]
  if(id===32&&i===3&&max.z>r+1.33)return [i,9]
  if(id===30&&nudge(max.y,y+courses[i].lip+.264))return [i,13]
  if(id===30&&nudge(max.y,y+.170)&&i===3)return [i,10]
  if(id===30&&nudge(max.y,y+.170))return [i,0]
  if(id===59&&min.y>y)return [i,12]
  if(id===58&&min.y>y)return [i,7]
  if(id===56&&nudge(max.y,y+.298))return [i,8]
}

// Offline lighting and diagnostic sections only. Tree-shaken in the app.
export function gallerySamples(index){
  const a=courses[index]
  return {
    diagonal:diagonal(a),lower:lowerCaps(a),seat0:radial(a,0),seat1:radial(a,1),seat2:radial(a,2),
    binder:binder(a),ties:outriggers(a),lock:heelLock(a),far:cornerArms(a,true),near:cornerArms(a,false),
    ...((index===1||index===2)?{oblique:obliqueCentre(a)}:{}),
    crossTips:crossTips(a),rim:outerPlank(index===3?{...a,front:1.3055}:a),
    ...(index===3?{edge:binder({...a,back:1.1838,front:1.3055})}:{})
  }
}
