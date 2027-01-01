import {finishTimber} from './timber-frame.js'
// Liang Sicheng, 第二层斗拱 (丙), 第三层内正面补间铺作.
// A fork carries two successive *different* openings. The first one
// follows the diagonal. The next receives a continuous transverse arm.
// The lower bearing and the two cheeks belong to the same piece of wood.
//
// Plan from Wang et al. (2024), 33322/56, 33359/63 and 33113/16/21/24.
// Retain the existing column lines, projected jumps and bed elevations.
// Dimensions in the bay's own coordinates, before octagonal instancing.
import {BufferAttribute,BufferGeometry} from 'three'
import access from './paired-access.json' with {type:'json'}
import {openBacking,notchLime,wallGap,wallSeats} from './paired-wall.js'

const slope=Math.SQRT2-1,cos=Math.cos(Math.PI/8),tip=.085*cos
const levels=[
  {r:11.037,y:21.832,first:.486,out:.830,back:.817,offset:.0024405,
    half:.0878/cos,arm:.085,span:.918,step:.4165,
    seat:{head:.21,foot:.145,H:.18,ear:.09,front:.108,back:.0845}},
  {r:6.12486,y:30.234,first:.477,out:.800,back:.800,offset:.0007065,
    half:.086/cos,arm:.083,span:.969,step:.442,
    // The third-storey cardinal infill sits on the same low hump as
    // the diagonal bay. Its two splayed arms fit a smaller capital.
    oldSeat:{head:.26,foot:.185,H:.20,ear:.12},
    seat:{head:.21,foot:.145,H:.132,neck:.052,ear:.09,front:.083,back:.083}}
]
const done=new WeakSet()
const near=(a,b)=>Math.abs(a-b)<.00002

// Only live vertices need the extra tangent and edge attributes. Keeping
// the unused stock (especially in the inner assembly) almost doubles
// what woodLookup processes again on every stream-in.
export function replaceStock(g,...patches){
  // A corner may replace a cross, its seats and the wing above them.
  // Compact the retained vertices and attributes only once per mesh.
  let added=0,indexCount=g.index.count
  for(const patch of patches){
    added+=patch.attributes.position.count
    indexCount+=patch.index.count
  }
  const links=new Uint32Array(g.attributes.position.count)
  const tri=g.index.array
  let start=0
  for(let k=0;k<tri.length;k++)links[tri[k]]=1
  for(let i=0;i<links.length;i++)if(links[i])links[i]=++start
  for(const [key,src] of Object.entries(g.attributes)){
    const n=src.itemSize
    const out=new src.array.constructor((start+added)*n)
    const stride=src.isInterleavedBufferAttribute?src.data.stride:n
    const attr=new BufferAttribute(out,n,src.normalized)
    const input=src.array
    if(stride===n){
      // Removed members usually leave runs of hundreds of vertices.
      // Copy the surviving spans as bytes, including normalized colour.
      for(let i=0;i<links.length;){
        if(!links[i]){i++;continue}
        const j=i
        do{i++}while(i<links.length&&links[i])
        out.set(input.subarray(j*n,i*n),(links[j]-1)*n)
      }
    }else{
      let j=0
      for(let i=0,k=src.offset;i<links.length;i++,k+=stride){
        if(links[i])for(let d=0;d<n;d++)out[j++]=input[k+d]
      }
    }
    let offset=start
    for(const patch of patches){
      const a=patch.attributes[key]
      if(a.array.constructor===out.constructor&&a.normalized===src.normalized)out.set(a.array,offset*n)
      else if(out instanceof Int16Array&&src.normalized&&a.array instanceof Float32Array&&
        !a.normalized&&!a.isInterleavedBufferAttribute&&a.itemSize===n){
        // Three.js SNORM16 conversion for freshly cut normals/tangents.
        const data=a.array,base=offset*n
        for(let j=0;j<data.length;j++)out[base+j]=Math.round(data[j]*32767)
      }else for(let i=0;i<a.count;i++)for(let d=0;d<n;d++)attr.setComponent(offset+i,d,a.getComponent(i,d))
      offset+=a.count
    }
    g.setAttribute(key,attr)
  }
  const indices=start+added>65535?new Uint32Array(indexCount):new Uint16Array(indexCount)
  for(let i=0;i<tri.length;i++)indices[i]=links[tri[i]]-1
  let vertex=start,offset=tri.length
  for(const patch of patches){
    const a=patch.index.array
    for(let i=0;i<a.length;i++)indices[offset++]=vertex+a[i]
    vertex+=patch.attributes.position.count
  }
  g.setIndex(new BufferAttribute(indices,1))
  g.computeBoundingBox()
  g.computeBoundingSphere()
  return start
}

// Local timber axes are d along the fibres, h up and w across the piece.
// A single cut uses the same end-grain projection through foot, shoulder
// and ear. The projected diagonal end is cut parallel to the eave.
function tools(g,inside,arm){
  // One four-bit local visibility sample per corner. No RGB baked
  // lighting and no runtime texture or per-fragment work. The dense
  // profile and the overview have their own silhouettes and samples.
  const key=(inside?383:233)+(arm?1:0)
  const values=atob(access[g.userData.sid==null?1:0][key])
  const patch=new BufferGeometry(),positions=[],uv=[],colors=[],index=[]
  let serial=0
  function timber(z,y,hand,project,scale=1){
    const tag=++serial
    const start=(tag*.381966)%1,band=.21+.29*((tag*7)%13)/13
    // The cardinal forks and the diagonal inner bays share a course
    // of timber. Leave local darkness to the assembled contact field.
    const tone=(inside?132:hand>0?206:110)*(.98+.08*Math.sin(36*tag))
    // Points are ordered around the material in a right-handed frame.
    // Optional mitre clips the inner corners of the lower pair at the bay
    // centre. Avoid cutting the through slot or the bottom of the dou.
    const cut=[]
    function face(points,end=0,flat=false,light=1,mitre=0,triangles){
      if(mitre){
        const out=[]
        for(let i=0;i<points.length;i++){
          const a=points[i],b=points[(i+1)%points.length]
          const l=project(a)[0]*mitre-.0005,r=project(b)[0]*mitre-.0005
          if(l>=0)out.push(a)
          if((l<0)!==(r<0)){
            const p=a.map((v,j)=>v+(b[j]-v)*l/(l-r))
            out.push(p)
            cut.push(p)
          }
        }
        points=out
      }
      if(points.length<3)return
      const k=positions.length/3
      for(let j=0;j<points.length;j++){
        const [d,h,w]=points[j],[x,q]=project(points[j])
        positions.push(x,y+h,z+q)
        if(end)uv.push(((tag*5+(end>0?3:0))%6+.5)/6+w*.36*scale,.875+(h*scale-.11)*.49)
        else uv.push(start+d/2.4,band+(flat?w:h*scale-.1)/1.6)
        const sample=k+j
        const open=((values.charCodeAt(sample>>1)>>(4*(sample&1)))&15)/15
        const reflectance=.20+1.02*open*open
        const a=Math.min(249,tone*reflectance*light*(1-.12*h))
        colors.push(a,a*1.01,a*1.025,255)
        if(j>1&&!triangles)index.push(k,k+j-1,k+j)
      }
      if(triangles)for(const [a,b,c] of triangles)index.push(k+a,k+b,k+c)
    }
    function closeMitre(hand){
      if(!cut.length)return
      const pts=cut.filter((a,i)=>!cut.slice(0,i).some(b=>a.every((v,k)=>near(v,b[k]))))
      const a=pts.reduce((s,p)=>s+p[0],0)/pts.length,b=pts.reduce((s,p)=>s+p[1],0)/pts.length
      pts.sort((m,n)=>hand*(Math.atan2(m[1]-b,m[0]-a)-Math.atan2(n[1]-b,n[0]-a)))
      // Fan from the side opposite the split neck. Three points
      // can lie on one vertical edge after clipping.
      let best=0,quality=0
      for(let k=0;k<pts.length;k++){
        let area=Infinity
        for(let i=1;i+1<pts.length;i++){
          const p=pts[k],q=pts[(k+i)%pts.length],r=pts[(k+i+1)%pts.length]
          area=Math.min(area,Math.abs((q[0]-p[0])*(r[1]-p[1])-(r[0]-p[0])*(q[1]-p[1])))
        }
        if(area>quality){best=k;quality=area}
      }
      face([...pts.slice(best),...pts.slice(0,best)],0,false,.72)
    }
    return {face,closeMitre}
  }
  function finish(){
    patch.setAttribute('position',new BufferAttribute(new Float32Array(positions),3))
    patch.setAttribute('uv',new BufferAttribute(new Float32Array(uv),2))
    patch.setAttribute('color',new BufferAttribute(new Uint8Array(colors),4,true))
    patch.setIndex(index)
    finishTimber(patch)
    return replaceStock(g,patch)
  }
  return {timber,finish}
}

// A double roll on the front and rear skins, not a through-cut V.
// Wang 33350 face 48 retains a flat central core. Each relief is 15.3 mm
// deep. The corresponding ledges on 33359 are part of the seat below.
const relief=.0153
const roll=[[0,.153],[.013,.1166],[.0573,.0725],[.125,.0334],[.212,.0073],[.272,0]]

function rise(x){
  for(let i=1;i<roll.length;i++){
    const [b,v]=roll[i]
    if(x<=b){
      const [a,u]=roll[i-1]
      return u+(x-a)*(v-u)/(b-a)
    }
  }
  return 0
}

// A profile swept across a timber. d = distance along the timber, with
// only a shallow layer carved at the two exposed faces of a linggong.
function member(draw,width,H,profile){
  const {face}=draw
  const center=profile.findIndex(([x,h,c])=>x===0&&c)
  const ends=center<0?[profile]:[profile.slice(0,center+1),profile.slice(center)]
  for(const t of [-1,1]){
    const w=t*width,v=t*(width-relief)
    const [x,h]=profile.at(t<0?0:-1)
    const end=[[x,h,-width],[x,H,-width],[x,H,width],[x,h,width]]
    face(t<0?end.reverse():end,t)
    const side=(p,flat=false,tone=1)=>face(t<0?p.reverse():p,0,flat,tone)
    for(const half of ends){
      const l=half[0][0],r=half.at(-1)[0]
      side([[r,H,w],[l,H,w],...half.map(([x,h])=>[x,h,w])])
      if(t>0)face([[l,H,-width],[l,H,width],[r,H,width],[r,H,-width]],0,true,.74)
      if(center>=0){
        const inset=half.filter(q=>q[2])
        const arc=inset.map(([x,h])=>[x,h,v])
        face([[0,0,v],...(t>0?arc.reverse():arc)],0,false,.68)
      }
    }
    for(let k=0;k<profile.length-1;k++){
      const [l,a,cut]=profile[k],[r,b,next]=profile[k+1]
      if(cut&&next)side([[l,a,v],[r,b,v],[r,b,w],[l,a,w]],true,.77)
      else if(t>0){
        const bottom=[[l,a,-width],[r,b,-width],[r,b,width],[l,a,width]]
        // Terminate the two stepped edges on the same line as the core.
        if(next)bottom.splice(2,0,[r,b,-v],[r,b,v])
        if(cut){
          bottom.push([l,a,v],[l,a,-v])
          bottom.push(bottom.shift())
        }
        face(bottom,0,true,.78)
      }
    }
  }
  if(center>=0){
    const v=width-relief,d=roll.at(-1)[0]
    for(const l of [-d,0])face([[l,0,-v],[l+d,0,-v],[l+d,0,v],[l,0,v]],0,true,.78)
  }
}

// Narrow ties (栔) fill the space between the dou above an arm. Ends
// are scribed to the spreading foot, leaving the shoulder vertical.
// Wang 33324/26, 33351–54 and 33108–11. Do not duplicate the tenon
// embedded in the arm: start on the actual upper face in this model.
function tie(draw,l,r,left,right,width,h,clip=0,j=1){
  const {face}=draw
  const outline=[[l,0],[r,0]]
  if(right)outline.push([r-right,h-.030])
  outline.push([r-right,h],[l+left,h])
  if(left)outline.push([l+left,h-.030])
  for(const t of [-1,1]){
    const side=outline.map(([x,y])=>[x,y,t*width])
    if(t<0)side.reverse()
    // At a sloping shoulder the final vertical step is a reflex corner.
    // A fan from the foot would fold a triangle across this visible edge.
    const split=left&&right?cheeks(outline):null
    face(side,0,false,.79,clip,t<0&&split?split.map(row=>row.map(i=>side.length-1-i).reverse()):split)
  }
  for(let i=0;i<outline.length;i++){
    const [x,y]=outline[i],[v,w]=outline[(i+1)%outline.length]
    const end=w===y?0:w>y?1:-1
    face([[x,y,-width],[v,w,-width],[v,w,width],[x,y,width]],end,!end,.68,clip)
  }
  if(clip)draw.closeMitre(clip*j)
}

function arms(make,level,j,far){
  const {r,y,out,back,arm,half,first,offset,span}=level
  const range=j>0?out:back
  for(const side of [-1,1])for(const hi of [false,true]){
    const reach=(hi?range-offset:first)+tip
    // Flat from the previous support to its full outer edge. The nose
    // stops flush with the next foot. A square-cut prism would miss the
    // acute corner of the foot on a 22.5 degree fork.
    const begin=hi?first+2*tip:reach-.252
    const curve=far?[[0,0],[.55,.044],[.92,.111],[1,.155]]:
      [[0,0],[.26,.0072],[.57,.032],[.80,.0717],[.954,.115],[1,.155]]
    // The central wall arm already occupies the middle of this joint.
    const wall=j>0?level.seat.front:level.seat.back
    const p=[[wall,0],...curve.map(([v,h])=>[begin+v*(reach-begin),h])]
    const frame=([d,h,w])=>[side*d*slope-j*w,j*d]
    const draw=make(r,y+(hi?.354:0),j,frame)
    member({face:(points,end,flat,tone)=>draw.face(points,end,flat,tone,side)},half,.252,p)
    draw.closeMitre(side*j)
    tie(make(r,y+(hi?.606:.252),j,frame),wall,reach-2*tip,0,tip,.066,.102,side,j)
  }
  const tipShape=far?[[span-.272,0],[span-.108,.039],[span,.153]]:
    [[span-.272,0],[span-.2072,.0073],[span-.1288,.0322],[span-.0573,.0725],[span-.013,.1166],[span,.153]]
  const right=[...roll.map(([x,h])=>[x,h,true]),...tipShape]
  const profile=right.slice(1).reverse().map(([x,h,c])=>[-x,h,c]).concat(right)
  const frame=([d,h,w])=>[d,w]
  member(make(r+j*range,y+.708,j,frame),arm,.24885,profile)
  const height=(level===levels[0]&&j>0?.337:.340)-.24885
  for(let k=-2;k<2;k++)
    tie(make(r+j*range,y+.708+.24885,j,frame),k*level.step+.085,(k+1)*level.step-.085,.085,.085,.059,height)
}

// The lower seat is a single timber, with four ears around the cross arm
// and the two splayed arms. Use the measured shoulder and foot. The skew
// cuts follow the actual arms instead of two overlapping rectangular slots.
function baseSeat(make,level,hand=1){
  const {y,r,half,seat:{head:A,foot:a,H,ear,front,back}}=level
  const {face}=make(r,y-H,hand,([d,h,w])=>[d,w],A>.22?.86:1)
  const band=H-(level.seat.neck??(level.seat.straight?.030:.070)),top=H+ear
  const square=(k,h,d=k)=>[[-k,h,-d],[k,h,-d],[k,h,d],[-k,h,d]]
  const foot=square(a,0,level.seat.depth),shoulder=square(A,band)
  face(foot,0,true,.65)
  for(let i=0;i<4;i++){
    const k=(i+1)%4
    face([foot[i],shoulder[i],shoulder[k],foot[k]],i===1?1:i===3?-1:0,false,.86)
  }
  const clear=d=>level.seat.straight?half:half+d*slope+.00002
  const toe=clear(A)
  const fx=clear(front),bx=clear(back)
  for(const side of [-1,1]){
    const u=side*A
    const turn=(q,cut=0)=>face(side<0?[q[1],q[0],...q.slice(2).reverse()]:q,cut)
    turn([[-A,band,u],[A,band,u],[A,H,u],[toe,H,u],[-toe,H,u],[-A,H,u]])
    turn([[u,band,A],[u,band,-A],[u,H,-A],[u,H,-back],[u,H,front],[u,H,A]],side)
  }
  // Floor under the through member, subdivided at the two arm lines.
  for(const s of [-1,0,1]){
    const k=s+1,near=[-A,-bx,bx,A],far=[-A,-fx,fx,A]
    face([[near[k],H,-back],[far[k],H,front],[far[k+1],H,front],[near[k+1],H,-back]],0,true,.57)
  }
  for(const j of [-1,1]){
    const v=j>0?front:-back,x=clear(Math.abs(v)),q=j*A
    const bed=[[-x,H,v],[-toe,H,q],[toe,H,q],[x,H,v]]
    face(j<0?bed.reverse():bed,0,true,.57)
    for(const s of [-1,1]){
      const f=s*A,l=s*x,t=s*toe
      // Clockwise plan for the four cheeks, including the diagonal cut.
      const p=[[l,H,v],[t,H,q],[f,H,q],[f,H,v]]
      const cap=p.map(([u,h,w])=>[u,top,w])
      for(let k=0;k<4;k++){
        const n=(k+1)%4,pts=[p[k],p[n],cap[n],cap[k]]
        face(s*j<0?pts.reverse():pts,k===2?s:k===0?-s:0,false,k===0||k===3?.59:1)
      }
      face(s*j<0?cap.reverse():cap,0,true,.82)
    }
  }
}

// A single through member with a housed lower edge and a scalloped tip.
// In the third interior the square tail is towards the aisle. On the
// second eave there is no equivalent projecting tip on the back.
// Side profiles are concave at the housing: pulling a fan from a corner
// would fill the joint back in. Keep one set of UVs across the whole cut.
function cheeks(points){
  const ids=points.map((_,i)=>i),out=[]
  const turn=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
  while(ids.length>2){
    const k=ids.findIndex((u,i)=>{
      const a=points[ids.at(i-1)],b=points[u],c=points[ids[(i+1)%ids.length]]
      return turn(a,b,c)>1e-10&&!ids.some(j=>{
        const p=points[j]
        return p!==a&&p!==b&&p!==c&&turn(a,b,p)>=-1e-10&&turn(b,c,p)>=-1e-10&&turn(c,a,p)>=-1e-10
      })
    })
    if(k===-1)throw Error('Invalid wing profile')
    out.push([ids.at(k-1),ids[k],ids[(k+1)%ids.length]])
    ids.splice(k,1)
  }
  return out
}

// Third interior, Wang 6134 curved sides in mm. d positive towards the
// tower centre, h from the flat underside. The exposed end is curved
// between Brep vertices. The opposite end remains square.
const inward=[
  [0.0,0.0],[77.1,0.0],[132.2,3.2],[164.8,8.8],[176.9,14.8],
  [194.3,35.1],[199.9,38.1],[206.0,35.2],[226.5,15.7],[241.4,7.3],
  [264.8,1.1],[295.0,-0.9],[323.5,0.9],[348.6,6.4],[369.4,15.3],
  [386.0,27.6],[400.2,45.2],[410.8,67.2],[417.5,92.3],[419.7,119.6],
  [417.9,146.2],[412.4,173.6],[403.5,200.8],[392.6,223.5],[381.9,238.0],
  [369.6,248.6],[350.8,258.1],[334.7,261.8],[329.3,260.7],[325.9,257.2],
  [321.3,231.0],[319.4,227.6],[316.3,226.5],[304.5,230.7],[249.5,260.1],
  [234.9,265.5],[223.6,267.2],[216.6,266.2],[210.2,263.2],[189.9,243.8],
  [183.7,240.8],[179.4,242.5],[170.2,252.6],[163.6,257.3],[154.5,260.5],
  [143.7,261.6],[127.1,259.4],[87.2,245.8],[70.5,243.1],[52.3,246.0],
  [23.1,256.3],[0.0,257.1]]
// Only the frontal width and the projection of the underside are clear on
// no2 / ne2 / c2. Shorter provisional return for the second eave.
const outward=[[0,0],[84,0],[135,13],[162,32],[181,17],[225,12],
  [255,26],[274,57],[280,112],[276,181],[259,236],[224,277],
  [183,264],[140,286],[83,270],[0,287]]

function wing(make,level,far){
  const {r,y,out,back}=level
  const outside=level===levels[0],j=outside?1:-1
  const width=outside?.095:.09845
  const station=outside?out:back,slot=outside?.086:.095
  const height=.708+(outside?.337:.340)
  baseSeat(make,{r:r+j*station,y:y+height,half:width,
    seat:{front:slot,back:slot,H:height-.95685,ear:.085,head:.17,foot:.085,depth:level.arm,straight:true}},j)
  const curve=outside?outward:inward
  const rise=curve.at(-1)[1]*.001
  const root=station+slot
  const clearance=outside?.218:.166
  const from=outside?.160:-out
  const start=station-slot
  const profile=outside?[[from,0]]:[[from,.166],[from+.095,.166],[from+.095,.085],
    [station-.17,.085],[station-.17,0]]
  profile.push([start,0],[start,clearance],[root,clearance])
  for(let i=0;i<curve.length;i++){
    if(far&&!outside&&i%2&&i!==19&&i!==curve.length-1)continue
    const [x,h]=curve[i]
    profile.push([root+x*.001,h*.001])
  }
  // The third-storey ring beam crosses above this short member,
  // between the two wall cheeks. Saddle its actual lower face.
  if(!outside)profile.push([.18,rise],[.18,.146779],[-.18,.146779],[-.18,rise])
  profile.push([from,rise])
  const {face}=make(r,y+height,j,([d,h,w])=>[-j*w,j*d])
  const triangles=cheeks(profile)
  for(const m of [-1,1]){
    const side=profile.map(([d,h])=>[d,h,width*m])
    face(side,0,false,1,0,m<0?triangles.map(([a,b,c])=>[a,c,b]):triangles)
  }
  for(let i=0;i<profile.length;i++){
    const [a,b]=profile[i],[c,d]=profile[(i+1)%profile.length]
    const cut=Math.abs(b-d)>Math.abs(c-a)
    face([[a,b,-width],[c,d,-width],[c,d,width],[a,b,width]],cut?Math.sign(d-b):0,!cut,.89)
  }
}

// Wall arm centres from 33338/42 and 33083/87. Additional end returns on
// the diagonal members stop at these arms, not inside a solid plank.
function wallAssembly(make,level,far){
  const {y,r,seat:{front,back}}=level
  const second=level===levels[0],frame=([d,h,w])=>[d,w]
  const line=second?wallSeats:[.408,.731]
  for(let k=0;k<2;k++){
    const d=line[k],span=d+.085,b=y+.354*k
    // On floor 2 the infill timbers have been scribed directly against
    // these two rolls. Reducing either profile would open a visible joint.
    const rollEnd=far&&!second?[[span-.272,0],[span-.108,.039],[span,.153]]:
      roll.map(([v,h])=>[span-v,h]).reverse()
    const profile=rollEnd.slice().reverse().map(([x,h])=>[-x,h]).concat(rollEnd)
    member(make(r+(front-back)/2,b,1,frame),(front+back)/2,.252,profile)
    tie(make(r,b+.252,1,frame),-d+.085,d-.085,.085,.085,.059,.102)
    for(const side of [-1,1])bearings(make,level,0,k===0,0,0,side*d)
  }
  if(second){
    // The low band at the wall is retained; the one projecting at the
    // height of the linggong is absent in the photos (no2, we2, ne2).
    member(make(r,y+.708,1,frame),.085,.24246,[[-wallGap,0],[wallGap,0]])
    // Recessed back of the panel, clear of the root and both sloping arms.
    for(const s of [-1,1]){
      const a=s<0?-wallGap:.21,b=s<0?-.21:wallGap
      member(make(r-.188,y,-1,frame,.45),.018,.708,[[a,0],[b,0]])
    }
    member(make(r-.188,y+.708,-1,frame),.018,.24246,[[-wallGap,0],[wallGap,0]])
  }else{
    // Third-storey centre line (33090–99): an ordinary full transverse
    // arm, not another pair with carved reliefs in the middle.
    const profile=roll.map(([v,h])=>[-level.span+v,h])
    member(make(r,y+.708,-1,frame),level.arm,.24885,
      profile.concat(profile.slice().reverse().map(([x,h])=>[-x,h])))
    for(let k=-2;k<=2;k++)bearings(make,level,0,false,0,k)
    for(let k=-2;k<2;k++)
      tie(make(r,y+.95685,-1,frame),k*level.step+.085,(k+1)*level.step-.085,.085,.085,.059,.09115)
    member(make(r,y+1.048,-1,frame),.095,.085,[[-1.039,0],[1.039,0]])
  }
}

function bearings(make,level,j,first,side,top=0,sill=0){
  const {r,y,out,back,arm,half,step,offset}=level
  const upper=!side
  const station=first?level.first:j>0?out:back
  const dist=station-(first||upper?0:offset)
  const cx=sill||(upper?top*step:side*dist*slope)
  const outer=level===levels[0]&&j>0
  const bed=first?.354:.708
  const foot=upper&&!sill?.708+.24885:bed-.102
  const H=upper&&!sill?(outer?.337:.340)-.24885:.102
  const shoulder=H-.030,ear=H+.085
  const A=first&&!sill?2*tip:.170,B=upper||first?.170:2*tip
  const a=upper?.085:first?tip:half,b=upper?arm:first?half:tip
  const low=first&&sill
  const slot=low?(level.seat.front+level.seat.back)/2:sill?arm:upper?(outer?.086:.095):first?half+.00002:arm
  const middle=low?(level.seat.front-level.seat.back)/2:upper||first?0:j*offset
  const {face,closeMitre}=make(r+j*dist,y+foot,j,([d,h,w])=>{
    if(upper)return [cx+d,w]
    const q=first?d:w
    return [cx+(first?-w:d)+side*j*q*slope,q]
  })
  const clip=first?side:0
  const base=[[-a,0,-b],[a,0,-b],[a,0,b],[-a,0,b]]
  const neck=[[-A,shoulder,-B],[A,shoulder,-B],[A,shoulder,B],[-A,shoulder,B]]
  face(base,0,true,.65)
  for(let k=0;k<4;k++){
    const l=(k+1)%4
    face([base[k],neck[k],neck[l],base[l]],k===1?1:k===3?-1:0,false,.89,clip)
  }
  // Two complete, opposed ears. Only the surface between them is exposed
  // as the seat. No buried boxes, open ends or coplanar internal caps.
  const raised=!upper&&!first
  // Sweep the socket. At both ends of the roll it is level in the
  // middle but scribed to fit the return along the outside 15.3 mm.
  function row(v,scribe){
    const w=middle+v,mid=Math.abs(cx)+j*w*slope
    const spans=raised?[-A,side*(.212-mid),side*(.272-mid),A].sort((l,r)=>l-r):[-A,A]
    return spans.map(d=>[d,H+(scribe?rise(mid+side*d):0),w])
  }
  const rows=[],core=raised?slot-relief:slot
  const sideRows=[]
  for(const m of [-1,1]){
    const w=middle+m*slot
    const floor=row(m*slot,raised)
    const flat=row(m*core,false)
    const lip=raised?row(m*core,true):flat
    rows.push(flat)
    sideRows.push([floor,lip,flat])
    const top=[[-A,ear,w],[A,ear,w]]
    const outside=[[-A,ear,m*B],[A,ear,m*B]]
    function strip(points,level=false,tone=1){
      face(m<0?points.reverse():points,0,level,tone,clip)
    }
    strip([[-A,shoulder,m*B],[A,shoulder,m*B],outside[1],outside[0]])
    strip([top[0],outside[0],outside[1],top[1]],true,.82)
    strip([...top,...floor.slice().reverse()],false,.58)
    for(let k=0;k<floor.length-1;k++){
      const l=floor[k],u=floor[k+1]
      if(!raised)continue
      strip([lip[k],l,u,lip[k+1]],true,.7)
      const a=[flat[k]]
      if(lip[k][1]>H+1e-7)a.push(lip[k])
      if(lip[k+1][1]>H+1e-7)a.push(lip[k+1])
      a.push(flat[k+1])
      if(a.length>2)strip(a,false,.7)
    }
  }
  const [rear,front]=rows
  for(let k=0;k<rear.length-1;k++)
    face([rear[k],front[k],front[k+1],rear[k+1]],0,true,.5)
  for(const t of [-1,1]){
    const d=t*A,k=t<0?0:-1
    function end(points){face(t<0?points.reverse():points,t,false,1,clip)}
    const l=[d,shoulder,-B],rgt=[d,shoulder,B]
    end([l,rear.at(k),front.at(k),rgt])
    for(let i=0;i<2;i++){
      const m=i?1:-1,corner=i?rgt:l
      const [floor,lip,flat]=sideRows[i].map(row=>row.at(k))
      const p=[corner,[d,ear,m*B],[d,ear,floor[2]],floor]
      end(i?p.reverse():p)
      if(raised){
        const fill=[corner,floor]
        if(lip[1]>H+1e-7)fill.push(lip)
        fill.push(flat)
        end(i?fill.reverse():fill)
      }
    }
  }
  if(clip)closeMitre(side)
}

export function remove(g,pick){
  const a=g.index.array,p=g.attributes.position
  const flag=new Uint8Array(p.count)
  for(let i=0;i<p.count;i++)flag[i]=pick(p.getX(i),p.getY(i),p.getZ(i))
  let last=0,used=0,keep
  for(let k=0;k<a.length;k+=3){
    if(!(flag[a[k]]&&flag[a[k+1]]&&flag[a[k+2]]))continue
    if(!keep)keep=new a.constructor(a.length)
    if(k!==last){
      keep.set(a.subarray(last,k),used)
      used+=k-last
    }
    last=k+3
  }
  if(!keep)return false
  if(last<a.length)keep.set(a.subarray(last),used)
  g.setIndex(new BufferAttribute(keep.subarray(0,used+a.length-last),1))
  return true
}

export function fitPairedSeats(g,m){
  const id=typeof m==='number'?m:m.name==='timber_wood31'?31:m.name==='cedar_wood32'?32:
    m.name==='puzuoUnder'?133:m.name==='under'?30:m.name==='timber'?26:m.name==='mud_mural33'?33:0
  if((id!==31&&id!==32&&id!==133&&id!==30&&id!==26&&id!==33)||done.has(g))return
  if(!g.boundingBox)g.computeBoundingBox()
  const {min,max}=g.boundingBox
  if(id===33){
    notchLime(g)
    done.add(g)
    return
  }
  if(id===26){
    // Each main storey has sixteen column beams and eight corner
    // beams. The generic middle beam occupied the infill brackets.
    // Neither the gallery binders nor the side beams are part of this cut.
    if([13.81636,22.480461,31.259779,39.683,47.2337].some(y=>near(min.y,y)))
      remove(g,(x,y)=>near(Math.abs(x),.17)&&(near(y,min.y)||near(y,min.y+.5)))
    if(min.y<=21.833&&max.y>=22.78&&min.z<10.94&&max.z>11.11)
      openBacking(g,false,wallGap)
    done.add(g)
    return
  }
  if(id===30){
    // The generic backing ring occupied the same space as the second
    // eave arms. Keep the separate load-carrying rail ABOVE the five dou.
    if(min.y<=22.537&&max.y>=22.779&&max.z>11.9)
      remove(g,(x,y,z)=>(near(y,22.536)||near(y,22.780))&&(near(z,11.754)||near(z,11.917)))
    if(min.y<=21.833&&max.y>=22.84&&min.z<10.84&&max.z>10.94)
      openBacking(g,true,wallGap)
    done.add(g)
    return
  }
  if(min.x>=0||max.x<=0)return
  const level=levels.find(({y,r})=>min.y<=y+.002&&max.y>=y+.706&&max.z>r+.82&&min.z<r-.82)
  if(!level||(id===133&&max.x<1))return
  const {y,r}=level
  if(id!==133&&!(level===levels[0]?min.z>9.99&&max.z<13.23:min.z>5.12&&max.z<7.12))return
  done.add(g)
  const arm=id===32,source=level.oldSeat??level.seat
  const changed=remove(g,(x,h,z)=>{
    const u=Math.abs(x),v=Math.abs(z-r),a=h-y-.708
    if(arm)return u<.99&&v<1.03&&a>-.709&&a<.25
    // The old straight tie went into the solid eave rail. The third
    // interior gets a notched tie. The second has an outward wing only.
    if(id===31&&near(u,.105)&&(near(a,.402)||near(a,.568))&&
       (near(v,0)||near(v,level.back)))return true
    if(u<=source.head+.00001&&v<=source.head+.00001){
      const {H,foot,head,ear}=source
      if(near(h,y-H)&&near(u,foot)&&near(v,foot))return true
      if(id===31){
        if((near(h,y-.07)||near(h,y))&&near(u,head)&&near(v,head))return true
        if((near(h,y-.004)||near(h,y+ear))&&(near(u,head)||near(u,level.half*cos)))return true
      }
    }
    if(u<.99&&v<.145&&(
      (id===31&&h>=y-.00002&&h<=y+.794)||near(h,y+.247)||near(h,y+.605)))return true
    if(id===133&&!(near(a,-.458)||near(a,-.104)||near(a,.24685)))return false
    return (u<.601&&v>.286&&v<1.03&&a>-.46&&a<.09)||
      (u<1.004&&v>.626&&v<1.01&&a>.242&&a<.439)
  })
  if(!changed||id===133)return
  if(!arm){
    const p=g.attributes.position
    for(let i=0;i<p.count;i++){
      const u=Math.abs(p.getX(i)),v=Math.abs(p.getZ(i)-r),h=p.getY(i)-y
      if(near(u,.1405)&&near(v,.138)){
        if(near(h,-.1765))p.setY(i,y-level.seat.H)
        if(near(h,-.4275))p.setY(i,y-.424)
      }
    }
  }
  const {timber,finish}=tools(g,level===levels[1],arm)
  if(!arm)baseSeat(timber,level)
  for(const j of [-1,1]){
    if(arm)arms(timber,level,j,g.userData.sid!=null)
    else{
      for(const k of [true,false])for(const s of [-1,1])bearings(timber,level,j,k,s)
      for(let i=-2;i<=2;i++){
        if(i===0&&j===(level===levels[0]?1:-1))wing(timber,level,g.userData.sid!=null)
        else bearings(timber,level,j,false,0,i)
      }
    }
  }
  if(!arm)wallAssembly(timber,level,g.userData.sid!=null)
  return finish()
}
