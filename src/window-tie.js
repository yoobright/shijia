// Second-storey SE bay, seen in se1 and from the south in compare.
// Only the projecting portions of the straps are documented. Stop the
// returns at the window cheeks, without inventing iron inside the wall.
import {BufferAttribute,BufferGeometry,Mesh} from 'three'

const fitted=new WeakSet()
const sill=18.195, height=21.102-sill, end=1.735, tip=Math.cos(5*Math.PI/16)
const axis=h=>2.116-.035*(h-sill)/height
const face=h=>11.2188504-.1818504*(h-sill)/height
const radius=h=>.302-(.302-.26378)*(h-sill)/(20.742-sill)
const point=(x,h,d)=>[x,h,face(h)+d]
const upper=20.379,lower=18.553
const rim=h=>tip*radius(h)+.034
const reach=end+.071

// Small closed profiles. All coordinates are in the *local* facade
// frame, so a single 45-degree transform also carries the grain and AO.
function stock(){
  const position=[],uv=[],color=[],index=[]
  function face4(a,b,c,d,shade=190,chart){
    const start=position.length/3
    for(const [i,p] of [a,b,c,d].entries()){
      position.push(...p)
      color.push(shade,shade,shade,255)
      uv.push(...(chart?chart(p,i):[i===1||i===2?1:0,i>1?1:0]))
    }
    index.push(start,start+1,start+2,start,start+2,start+3)
  }
  // Connect ordered strips. For increasing x, edges 0/1 are the
  // back/front at the lower height, 2/3 the same pair above.
  function strip(edges,shade=190){
    for(let i=1;i<edges.length;i++){
      const [a,b,c,d]=edges[i-1],[e,f,g,h]=edges[i]
      face4(a,c,g,e,shade-25);face4(b,f,h,d,shade)
      face4(c,d,h,g,shade+12);face4(a,e,f,b,shade-20)
    }
    const [a,b,c,d]=edges[0],[e,f,g,h]=edges.at(-1)
    face4(a,b,d,c,shade-14);face4(e,g,h,f,shade-14)
  }
  function finish(mat){
    const g=new BufferGeometry()
    for(const [k,a,w] of [['position',position,3],['uv',uv,2]])
      g.setAttribute(k,new BufferAttribute(new Float32Array(a),w))
    g.setAttribute('color',new BufferAttribute(new Uint8Array(color),4,true))
    g.setIndex(index)
    g.computeVertexNormals()
    if(mat===28)g.computeTangents()
    g.computeBoundingSphere();g.computeBoundingBox()
    g.userData={windowTie:true,mat}
    return g
  }
  return {face4,strip,finish}
}

// Parallel to the screen batter. The front edge of the clamps follows
// the two different shaft diameters. The strap is flush on the ten
// original post facets and bends out to a short mounting lug at each end.
function fittings(){
  const iron=stock()
  for(const h of [upper,lower])for(const s of [-1,1]){
    const half=h===upper?.071:.063
    const edge=fn=>[...fn(h-half),...fn(h+half)]
    const band=[]
    for(let i=-5;i<=5;i++){
      const a=i*Math.PI/16
      band.push(edge(y=>{
        const r=radius(y),x=s*axis(y)+r*Math.sin(a),z=Math.cos(a)*r
        const t=Math.abs(i)===5?0:.018
        return [point(x,y,z),point(x+t*Math.sin(a),y,t?z+t*Math.cos(a):rim(y))]
      }))
    }
    const flange=x=>edge(y=>[point(x,y,tip*radius(y)),point(x,y,rim(y))])
    band.unshift(flange(s<0?-2.466:end))
    band.push(flange(s<0?-end:2.466))
    iron.strip(band,h===upper?205:182)

    // Flush shoulders. The narrow tie passes in front of the plank and
    // enters its own seat so that the two profiles never share volume.
    const wire=(h===upper)===(s>0)
    const socket=x=>edge(y=>[point(x,y,rim(y)),point(x,y,wire?.362:.306)])
    iron.strip([socket(s*end),socket(s*reach)].sort((a,b)=>a[0][0]-b[0][0]),166)
    for(const [x,z] of [[s*2.416,rim],[s*(end+.035),()=>wire?.362:.306]]){
      // Worn fastener heads. Retain the small return face that catches
      // grazing light without running a separate material on each lug.
      const ring=(r,depth)=>Array.from({length:6},(_,i)=>{
        const a=i*Math.PI/3, y=h+r*Math.sin(a)
        return point(x+r*Math.cos(a),y,z(y)+depth)
      })
      const p=ring(.024,0),q=ring(.022,.021)
      for(let j=0;j<6;j++)iron.face4(p[j],p[(j+1)%6],q[(j+1)%6],q[j],123)
      for(const j of [1,3]){
        iron.face4(p[0],p[j+2],p[j+1],p[j],92)
        iron.face4(q[0],q[j],q[j+1],q[j+2],149)
      }
    }
  }
  // A single slender round tie, with vertical cuts against both lugs.
  const k=(upper-lower)/(2*end),n=8
  const loop=(x,y)=>Array.from({length:n},(_,i)=>{
    const a=2*Math.PI*i/n
    return point(x,y+.0095*Math.hypot(1,k)*Math.cos(a),.337+.0095*Math.sin(a))
  })
  const a=loop(-end,lower),b=loop(end,upper)
  for(let i=0;i<n;i++){
    const j=(i+1)%n
    iron.face4(a[i],a[j],b[j],b[i],251)
  }
  for(let i=1;i<n-1;i+=2){
    iron.face4(a[0],a[i+2],a[i+1],a[i])
    iron.face4(b[0],b[i],b[i+1],b[i+2])
  }
  return iron.finish(52)
}

function brace(){
  // Straight stock with broken arrises and plumb ends. Map the long
  // fibres along the incline rather than down the screen behind it.
  const wood=stock()
  const bevel=.006, w=.106, front=.293, back=.208
  const outline=[[w,front-bevel],[w-bevel,front],[-w+bevel,front],[-w,front-bevel],
    [-w,back+bevel],[-w+bevel,back],[w-bevel,back],[w,back+bevel]]
  const p=(i,j)=>point(i?end:-end,(i?lower:upper)+outline[j][0],outline[j][1])
  const len=Math.hypot(2*end,upper-lower)
  let v=.18
  for(let j=0;j<8;j++){
    const l=(j+1)%8
    const size=Math.hypot(outline[j][0]-outline[l][0],outline[j][1]-outline[l][1])
    wood.face4(p(0,j),p(0,l),p(1,l),p(1,j),[215,246,208,148,150,151,169,197][j],
      (_,i)=>[.33+(i>=2?len/2.26:0),v+((i===1||i===2)?size/1.13:0)])
    v+=size/1.13
  }
  for(let i=0;i<2;i++)for(let j=1;j<7;j+=2){
    const cap=i?[0,j,j+1,j+2]:[0,j+2,j+1,j]
    wood.face4(...cap.map(k=>p(i,k)),117,p=>[p[1]*.54,p[2]*.54])
  }
  return wood.finish(28)
}

export function installWindowTie(root){
  if(fitted.has(root))return
  const level=root.children.find(o=>o.name==='L2_二层')
  if(!level)return
  let wood,metal
  root.traverse(o=>{
    if(!o.isMesh)return
    const m=o.material
    if(m.name==='cedar')wood=m
    if(m.name==='iron')metal=m
  })
  if(!wood||!metal)return
  fitted.add(root)
  const iron=metal.clone(),plank=wood.clone()
  iron.userData.windowTie=true
  plank.color.setRGB(1.,.986,.953)
  iron.color.setRGB(.353,.179,.163)
  iron.metalness=.30
  for(const [g,m,name] of [[brace(),plank,'东南窗前斜材'],[fittings(),iron,'东南柱箍及细索']]){
    const o=new Mesh(g,m)
    o.name=name
    o.rotation.y=Math.PI/4
    level.add(o)
    o.updateMatrixWorld(true)
  }
}
