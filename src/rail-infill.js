import {BufferAttribute,BufferGeometry,ShapeUtils,Vector2} from 'three'
import {remove,replaceStock} from './paired-seats.js'
import {editContacts} from './return-seats.js'
import {joistSeat} from './gallery-caps.js'
import {railCourses} from './rail-bearings.js'

// 梁思成《山西应县佛宫寺辽释迦木塔》勾栏. Each octant owns the
// post at its positive end and fits both rails to the adjoining posts.
const fitted=new WeakSet()
const types={cedar_red57:57,edge_red58:58,end_red59:59,postlit_red60:60}
const slope=Math.SQRT2-1
const near=(a,b)=>Math.abs(a-b)<.0001

// Wang et al., level 2, 4652/4660/4676/4684. Retain the cheek depth
// and the 22 mm plank. Each side groove is inferred, allowing 2 mm
// longitudinal play and half a millimetre either side of the board.
const half=.07844,back=0,face=.02222,groove=.016,enter=groove-.002
const post=.11809,depth=.059885,edgePost=.2168
const hip=.093,steps=16,delta=2*Math.PI/steps
// Intersect a given depth with a facet of the round corner post.
// The neighbouring octant sees an identical section turned 45 degrees.
function cut(z){
  const a=delta*(.5+Math.floor(Math.asin(z/hip)/delta))
  return (hip*Math.cos(delta/2)-z*Math.sin(a))/Math.cos(a)
}
function returnEnd(sign,X,d){
  const shape=[-d]
  for(let j=-steps/4;j<=steps/4;j++){
    const z=hip*Math.sin(j*delta)
    if(Math.abs(z)<d)shape.push(z)
  }
  shape.push(d)
  return shape.map(z=>[sign*(X-cut(z)),z])
}
// One indexed patch in the original material and texture charts. Keep
// each sharp cut's UV and normals separate. Vertices on the two sides
// of a joint use the same absolute bearing heights.
function stock(){
  const a=[],uv=[],color=[],ix=[],smooth=[]
  function surface(points,tex,light,triangles=[[0,1,2],[0,2,3]],normal){
    const first=a.length/3
    for(let i=0;i<points.length;i++){
      const p=points[i],l=light(...p)
      a.push(...p)
      uv.push(...tex(...p))
      if(normal)smooth.push([first+i,...normal(...p)])
      color.push(Math.round(l),Math.round(1.055*l),Math.round(1.12*l),255)
    }
    for(const t of triangles)ix.push(first+t[0],first+t[1],first+t[2])
  }
  function close(){
    const g=new BufferGeometry()
    g.setAttribute('position',new BufferAttribute(new Float32Array(a),3))
    g.setAttribute('uv',new BufferAttribute(new Float32Array(uv),2))
    g.setAttribute('color',new BufferAttribute(new Uint8Array(color),4,true))
    g.setIndex(ix)
    g.computeVertexNormals()
    for(const [i,x,y,z] of smooth){
      const len=Math.hypot(x,y,z)
      g.attributes.normal.setXYZ(i,x/len,y/len,z/len)
    }
    g.computeTangents()
    return g
  }
  return {surface,close}
}

function prism(surface,outline,y0,y1,side,cap,light,normal){
  const bottom=outline.map(([x,z])=>[x,y0,z])
  const top=outline.map(([x,z])=>[x,y1,z])
  const tris=ShapeUtils.triangulateShape(outline.map(p=>new Vector2(...p)),[])
  surface(bottom,cap,light,tris)
  surface(top,cap,light,tris.map(([i,j,k])=>[i,k,j]))
  for(let i=0;i<outline.length;i++){
    const j=(i+1)%outline.length
    surface([bottom[i],top[i],top[j],bottom[j]],side(i,j),light,undefined,normal)
  }
}

// Horizontal timbers have longitudinal fibres on the four long faces
// and short end-grain charts. All plate coordinates are in local metres.
function beam(surface,shape,r,y,dy,row){
  const end=(x,Y,z)=>[.685+.25*(Y-y),(2120+950*(z-r))/2304]
  const top=(x,Y,z)=>[.055+x/3.5,(row+1024*(z-r))/2304]
  const side=(x,Y)=>[.055+x/3.5,(row+1024*(dy*.5+y-Y))/2304]
  prism(surface,shape.map(([x,z])=>[x,r+z]),y,y+dy,
    (i,j)=>shape[i][1]===shape[j][1]?side:end,top,()=>row<480?144:134)
}

function boards(surface,{start,r,X,bay}){
  for(let i=0;i<4;i++){
    const x=i===0?-X+edgePost-enter:(i-2)*bay+post-enter
    const y=i===3?X-edgePost+enter:(i-1)*bay-post+enter
    beam(surface,[[x,back],[y,back],[y,face],[x,face]],r,start+.122,.420,240)
  }
  beam(surface,[...returnEnd(1,X,half),...returnEnd(-1,X,half).reverse()],r,start+.542,.122,1080)
}

// The positive end is let down and the opposite end let up. At the
// station z, the adjacent sill occupies |x-X+z| <= sqrt(2)*half.
// Its two shoulders travel in opposite directions at the two hips.
function sill(surface,{r,X,start,extension,sillHalf:half}){
  const width=half*Math.SQRT2,x=X+extension,a=X-width,b=X+width
  const H=.122,m=H/2
  // x, height, shoulder skew
  const outline=[
    [-x,0,0],[-b,0,1],[-b,m,1],[-a,m,1],[-a,0,1],[x,0,0],
    [x,H,0],[b,H,-1],[b,m,-1],[a,m,-1],[a,H,-1],[-x,H,0]
  ]
  const edge=z=>outline.map(([u,y,k])=>[u+k*z,start+y,r+z])
  const front=edge(half),rear=edge(-half)
  const tri=ShapeUtils.triangulateShape(outline.map(([u,y])=>new Vector2(u,y)),[])
  const timber=(x,y)=>[.165+x/3.5,(1080+(start+m-y)*1024)/2304]
  const end=(x,y,z)=>[.695+(y-start)*.293,(2134+(z-r)*920)/2304]
  const broad=(x,y,z)=>[.165+x/3.5,(1080+(z-r)*1024)/2304]
  const light=()=>128
  surface(front,timber,light,tri)
  surface(rear,timber,light,tri.map(([i,j,k])=>[i,k,j]))
  for(let i=0;i<front.length;i++){
    const j=(i+1)%front.length
    surface([front[i],rear[i],rear[j],front[j]],front[i][1]===front[j][1]?broad:end,light)
  }
}

function upright(surface,shape,x,{r,start},round=false){
  const lo=start+.122,hi=start+(round?1.28:.542)
  const cap=(X,y,z)=>[.522+(X-x)*.246,(2128+872*(z-r))/2304]
  const grain=(i,j)=>{
    const [a,b]=shape[i],[u,v]=shape[j]
    const len=Math.hypot(u-a,v-b)
    return (X,y,Z)=>[.31+.18*x+(y-lo)/3.5,
      (1408+(round?((i+Math.hypot(X-a,Z-r-b)/len)/steps-.5)*328:((X-x)*(u-a)+(Z-r)*(v-b))/len*829))/2304]
  }
  prism(surface,shape.map(([u,z])=>[u,r+z]),lo,hi,grain,cap,
    (X,y)=>round?158:112+84*(y-lo)/(hi-lo),
    round?(X,y,z)=>[X-x,0,z-r]:null)
}

// The corner post is round and cut straight across. A narrower
// upright to either side receives the board in a single side groove.
function posts(surface,course){
  const {X,bay}=course
  const a=back-.0005,b=face+.0005,d=depth
  const left=x=>[[x,d],[x,b],[x+groove,b],[x+groove,a],[x,a],[x,-d]]
  const mirror=shape=>shape.map(([u,v])=>[-u,v]).reverse()
  for(const x of [-bay,0,bay]){
    const edge=left(-post)
    upright(surface,[...edge,...mirror(edge)].map(([dx,z])=>[x+dx,z]),x,course)
  }
  const shape=[...left(X-edgePost),...returnEnd(1,X,d)]
  upright(surface,shape,X-edgePost*.72,course)
  upright(surface,mirror(shape),-(X-edgePost*.72),course)
  upright(surface,Array.from({length:steps},(_,k)=>
    [X+hip*Math.cos(k*delta),hip*Math.sin(k*delta)]),X,course,true)
}

// Spindles between lip and rail. The waist narrows into a stepped head.
// The two against the corner are the visible halves of the pair.
function spindles(surface,{start,r,bay,X}){
  const sides=[
    [.664,post,depth],[.711,.103,.054],[.748,.091,.049],
    [.849,.084,.047],[.865,.106,.062],[.897,.106,.062],
    [.913,.085,.051],[.946,.086,.051],[.960,.105,.057],
    [1.0017,.105,.057]
  ]
  for(const x of [-X,-bay,0,bay,X]){
    const head=Math.abs(x)===X
    const light=(X,y)=>128+46*Math.sin(Math.PI*(y-start-.664)/.338)
    const cap=(X,y,z)=>[.59+.27*(X-x),(2128+924*(z-r))/2304]
    let previous
    for(const [h,u,d] of sides){
      const a=head?(x<0?x+hip:x-u-hip):x-u
      const b=head?(x<0?x+hip+u:x-hip):x+u
      const shape=[[a,-d],[b,-d],[b,d],[a,d]].map(([X,Z])=>[X,start+h,r+Z])
      if(!previous)surface(shape,cap,light)
      else for(let i=0;i<4;i++){
        const j=(i+1)%4
        const uv=(X,y,z)=>[.26+.22*x+(y-start)/3.5,(1408+(i%2?(z-r)*923:(X-x+(head?Math.sign(x)*.148:0))*855))/2304]
        surface([previous[i],shape[i],shape[j],previous[j]],uv,light)
      }
      previous=shape
    }
    surface(previous.reverse(),cap,light)
  }
}

function pole(surface,{start,r,X}){
  const core=start+1.05
  const profile=[.05,.05*Math.cos(Math.PI/8),hip*Math.sin(delta),.013,0]
  const rings=profile.concat(profile.slice(0,4).reverse().map(z=>-z))
  const strip=rings.map(z=>{
    const a=Math.sqrt(Math.max(0,.0025-z*z))
    return [z,Math.abs(z)<=.013?-.0483:-a,a]
  })
  const color=()=>138
  const normal=(x,y,z)=>[0,y-core,z-r]
  const end=(x,y,z)=>[.66+.28*(y-core),(2128+984*(z-r))/2304]
  const point=(k,j,sign)=>{
    const [z,lo,hi]=strip[k]
    return [sign*(X-cut(z)),core+(j?hi:lo),r+z]
  }
  for(let i=1;i<strip.length;i++){
    for(let j=0;j<2;j++){
      const face=[point(i-1,j,-1),point(i-1,j,1),point(i,j,1),point(i,j,-1)]
      const skin=(x,y,z)=>{
        const a=z===r&&y<core?(strip[i][0]<0?-Math.PI:Math.PI):Math.atan2(z-r,y-core)
        return [.46+x/3.5,(704+57*a)/2304]
      }
      surface(j?face:face.reverse(),skin,color,undefined,normal)
    }
    for(const sign of [-1,1]){
      const a=[point(i-1,0,sign),point(i,0,sign),point(i,1,sign),point(i-1,1,sign)]
      if(i===1)a.pop()
      if(i===strip.length-1)a.splice(2,1)
      surface(sign<0?a.reverse():a,end,color,a.length===3?[[0,1,2]]:undefined)
    }
  }
}

// The exposed width is smaller than the width in the fascia. Keep
// the 191 mm shoulders at the existing openings. Behind them the
// projecting member continues through a matching slot in the floor.
function projectingEnds(surface,course){
  const {deck,bay,front:plane,head,projection}=course
  const {below,above,inner,side,front}=joistSeat(railCourses.indexOf(course))
  const halfRoot=.0955,y0=deck-.380,y1=deck-.120
  const nose=plane+projection,w=head/2
  for(let j=-1;j<=1;j++){
    const x=j*bay
    const outline=[
      [x-halfRoot,front],[x+halfRoot,front],[x+halfRoot,plane],[x+w,plane],
      [x+w,nose],[x-w,nose],[x-w,plane],[x-halfRoot,plane]
    ]
    const cut=.355-.0982*j+.0982*(deck>41.?2:deck>23.&&deck<32.?-1:0)
    const along=z=>.48+.388*j+(z-plane)*.61
    const cap=(u,y,z)=>[along(z),(1768.+(u-x)*1024.)/2304.]
    const cheek=(u,y,z)=>[along(z),(1636.+(y1-y)*1014.)/2304.]
    const end=(u,y,z)=>[cut+(u-x)*.301,(1989.+(y1-y)*1068.)/2304.]
    const light=(u,y,z)=>z<plane-.05?(y>y0+.015?82:141):z>plane+.012?226:182
    // Keep a continuous shoulder on the binder. Drop the exposed
    // nose only after clearing its front, never through the bearing.
    const back=j?side:inner
    const low=outline.map(([u,z],i)=>[u,below,i<2?back:z])
    const top=outline.map(([u,z])=>[u,y1,z])
    const foot=outline.map(([u,z])=>[u,y0,z])
    const tris=ShapeUtils.triangulateShape(outline.map(p=>new Vector2(...p)),[])
    surface(top,cap,light,tris.map(([a,b,c])=>[a,c,b]))
    surface([low[0],low[1],low[2],low[3],low[6],low[7]],cap,light,[[0,1,2],[0,2,3],[0,3,4],[0,4,5]])
    surface(foot.slice(3,7),cap,light)
    for(const k of [2,6])surface([low[k],top[k],top[k+1],low[k+1]],end,light)
    const sideCuts=[[0,1,2],[0,2,3],[0,3,4]]
    surface([foot[4],foot[3],low[3],top[3],top[4]],cheek,light,sideCuts)
    surface([foot[5],top[5],top[6],low[6],foot[6]],cheek,light,sideCuts)
    surface([foot[4],top[4],top[5],foot[5]],end,light)
    surface([foot[6],low[6],low[3],foot[3]],end,light)
    const path=[[below,plane],[below,back],[above,back],[above,front],[y1,front],[y1,plane]]
    const face=which=>path.map(([y,z])=>[x+which*halfRoot,y,z])
    const left=face(-1),right=face(1)
    const sideTris=ShapeUtils.triangulateShape(path.map(p=>new Vector2(...p)),[])
    surface(right,cheek,light,sideTris)
    surface(left,cheek,light,sideTris.map(([a,b,c])=>[a,c,b]))
    for(let k=1;k<4;k++)
      surface([left[k],left[k+1],right[k+1],right[k]],k%2?end:cap,light)
  }
}

export function fitBalustrade(g,m){
  const mat=typeof m==='number'?m:types[m?.name]
  if(!mat||mat<57||mat>60||fitted.has(g))return
  if(!g.boundingBox)g.computeBoundingBox()
  const {min,max}=g.boundingBox
  const course=railCourses.find(({deck:h,edge,old})=>mat===57?
    near(max.z,edge)&&near(max.y,h):
    min.z<old&&max.z>old&&min.y<h+.12&&max.y>h+.80&&max.y<h+1.25)
  if(!course)return
  const {deck:h,bay,edge,r,extension}=course
  fitted.add(g)
  // The outward faces of the second and third gallery sills show
  // the broad dimension of the same stock as the short balusters.
  // Sockets, floor and both crossing shoulders follow the actual width.
  const sillHalf=h<30 ? post : half
  const p=g.attributes.position,frame={r,bay,extension,start:h-.120,X:r*slope,sillHalf}
  if(mat===57){
    // The former floor covered the crossed ends. Meet the inner side
    // of the sill on top of the existing supporting member.
    for(let j=0;j<p.count;j++){
      if(!near(p.getZ(j),edge))continue
      const x=p.getX(j)
      p.setZ(j,r-sillHalf)
      if(near(Math.abs(x),edge*slope))p.setX(j,Math.sign(x)*(r-sillHalf)*slope)
    }
    p.needsUpdate=true
    g.computeBoundingBox()
    g.computeBoundingSphere()
    return
  }
  const {surface,close}=stock()
  if(mat===58){
    remove(g,(x,y,z)=>y>h-.015||y>h-.1201&&(near(z,edge)||near(z,edge+.019)))
    projectingEnds(surface,course)
    sill(surface,frame)
    boards(surface,frame)
  }else if(mat===59){
    remove(g,(x,y)=>y>h+.7)
    pole(surface,frame)
  }else{
    g.setIndex([])
    posts(surface,frame)
    spindles(surface,frame)
  }
  const patch=close()
  // The rim is still the last part after removing the old railing.
  // Contact masks count back from the end, so include the unmasked
  // joists, sill and boards that will follow it in this same draw.
  if(mat===58)editContacts(g,[],[{faces:patch.index.count/3}])
  replaceStock(g,patch)
}
