// Second-storey SE bay, seen in se1 and from the south in compare.
// Photographs show the front strap, a broad oblique member, an opposing
// thin line and short ears. The inside half, pins and seats below are a
// fit to that evidence. We have no survey of their concealed fastening.
import {BufferAttribute,BufferGeometry,Mesh} from 'three'

const fitted=new WeakSet()
const sill=18.195, height=21.102-sill, end=1.735, tip=Math.cos(5*Math.PI/16)
const axis=h=>2.116-.035*(h-sill)/height
const face=h=>11.2188504-.1818504*(h-sill)/height
const radius=h=>.302-(.302-.26378)*(h-sill)/(20.742-sill)
const point=(x,h,d)=>[x,h,face(h)+d]
const upper=20.526,lower=18.553
// Use the same shoulders for the soft shadow on the two shafts as
// for the exposed metal. The other seven faces do not have this tie.
export const strapJoints=[lower,upper].map(h=>[h,axis(h),face(h),h===upper?.071:.063])
const rim=h=>tip*radius(h)+.034
const reach=end+.071
const fall=(upper-lower)/(2*end)
const stockHalf=.106,front=.293,back=.208
const endHeight=x=>(upper+lower)/2-x*fall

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
  function strip(edges,shade=190,ears=1,shadeEnds=shade-14){
    for(let i=1;i<edges.length;i++){
      const [a,b,c,d]=edges[i-1],[e,f,g,h]=edges[i]
      // Exposed ears and recessed fastenings retain much less of
      // the broad strap’s paint. Keep the steel and wood responses separate.
      const k=(i===1||i===edges.length-1)?shade*ears:shade
      // Keep reflected light under the return. Subtracting a fixed
      // value from an already shaded strip clipped the underside.
      face4(a,c,g,e,k*.72);face4(b,f,h,d,k)
      face4(c,d,h,g,k+12);face4(a,e,f,b,k*.84)
    }
    const [a,b,c,d]=edges[0],[e,f,g,h]=edges.at(-1)
    face4(a,b,d,c,shadeEnds);face4(e,g,h,f,shadeEnds)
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
  for(const [h,,,half] of [strapJoints[1],strapJoints[0]])for(const s of [-1,1]){
    const edge=fn=>[...fn(h-half),...fn(h+half)]
    // Two opposed straps. The centre of each pin lies *outside* the
    // column, in line with the fixed timber, clear of the moving lights.
    for(const side of [1,-1]){
      const pair=(x,y,a,b)=>side>0?[point(x,y,a),point(x,y,b)]:[point(x,y,-b),point(x,y,-a)]
      const band=[]
      for(let i=-5;i<=5;i++){
        const a=i*Math.PI/16
        band.push(edge(y=>{
          const r=radius(y),x=s*axis(y)+r*Math.sin(a),z=Math.cos(a)*r
          const t=Math.abs(i)===5?0:.018
          const q=pair(x,y,z,t?z+t*Math.cos(a):rim(y))
          q[side>0?1:0][0]+=t*Math.sin(a)
          return q
        }))
      }
      // The rear bar remains straight. The near flange falls towards
      // the low pin. Its upper edge stays behind both projecting ribs.
      const flange=x=>{
        const section=y=>pair(x,y,tip*radius(y),rim(y))
        const top=h===upper&&side>0?(Math.abs(x)>2?-.003:.029):half
        return [...section(h-half),...section(h+top)]
      }
      band.unshift(flange(s<0?-2.466:end))
      band.push(flange(s<0?-end:2.466))
      // The open angular fraction at the back of a slot decreases
      // with the projection of the ribs relative to the mouth.
      iron.strip(band,side>0?(h===upper?198:144):119,h===upper&&side>0?.073:.43,62)
    }

    // Flush shoulders. The narrow tie passes in front of the plank and
    // enters its own seat so that the two profiles never share volume.
    const wire=(h===upper)===(s>0)
    // E2 and se1 put both heads below the strap centreline. The
    // open V between the two short ribs closes on a sloping jaw.
    const upperJaw=h===upper,boss=.281
    const jaw=(x,z,top)=>{
      const pt=y=>[point(s*x,y,rim(y)),point(s*x,y,z)]
      return [...pt(h-half),...pt(h+(upperJaw?top:half))]
    }
    const byX=(a,b)=>a[0][0]-b[0][0]
    const innerZ=wire?.362:.306
    iron.strip([jaw(end,innerZ,.028),jaw(reach,innerZ,.049)].sort(byX),upperJaw?57:102,1,44)
    if(upperJaw){
      iron.strip([jaw(2.398,boss,.028),jaw(2.465,boss,-.007)].sort(byX),56,1,43)
      for(const u of [-1,1]){
        const rib=(inner,atLug)=>{
          const side=inner?-1:1,tail=inner?reach:2.398
          const at=y=>{
            const x=atLug?tail:axis(y)+side*Math.sin(5*Math.PI/16)*radius(y)
            const z=rim(y)
            return [point(s*x,y,z),point(s*x,y,atLug?(inner?innerZ:boss):z+.045)]
          }
          const cy=h+(atLug?u*.030-.018:u*.040-.003)
          return [...at(cy-.01),...at(cy+.01)]
        }
        for(const inside of [false,true])
          iron.strip([rib(inside,false),rib(inside,true)].sort(byX),81,1,52)
      }
    }
    if(!wire){
      // The dark return under the timber is visible beside the upper
      // strap. Carry its slope into a short folded shoe. The concealed
      // lower connection is an inference, not a surveyed fastener.
      const section=[[.076,front],[.076,.306],[-.122,.306],[-.122,.200],
        [.076,.200],[.076,back],[-stockHalf,back],[-stockHalf,front]]
      const seat=(x,i)=>point(x,endHeight(x)+section[i][0],section[i][1])
      const [a,b]=s>0?[end-.084,end]:[-end,-end+.084]
      for(let i=0;i<8;i++){
        const j=(i+1)%8
        iron.face4(seat(a,i),seat(a,j),seat(b,j),seat(b,i),i===1?126:97)
      }
      for(const ids of [[0,1,2,7],[7,2,3,6],[6,3,4,5]]){
        iron.face4(...ids.map(i=>seat(b,i)),143)
        iron.face4(...ids.reverse().map(i=>seat(a,i)),143)
      }
    }
    // Draw only the exposed lengths, stopping on the two jamb faces.
    // Neither bolt crosses solid wood. The part inside the jamb is
    // deliberately unmodelled, as is any interior thread or tenon.
    function pin(x,r1,r2,start,finish,shade,n=6){
      const ring=(r,depth)=>Array.from({length:n},(_,i)=>{
        const a=i*Math.PI*2/n,y=(Math.abs(x)<end?endHeight(x):h-(upperJaw?(Math.abs(x)>2?.053:.047):0.))+r*Math.sin(a)
        return point(x+r*Math.cos(a),y,depth(y))
      })
      const a=ring(r1,start),b=ring(r2,finish)
      for(let j=0;j<n;j++)iron.face4(a[j],a[(j+1)%n],b[(j+1)%n],b[j],shade)
      for(let j=1;j<n-1;j+=2){
        iron.face4(a[0],a[j+2],a[j+1],a[j],shade-12)
        iron.face4(b[0],b[j],b[j+1],b[j+2],shade+14)
      }
    }
    for(const x of [s*2.430,s*1.773]){
      // Four-sided concealed shanks. Keep the exposed heads hexagonal.
      pin(x,.011,.011,()=>.098,y=>tip*radius(y),102,4)
      pin(x,.011,.011,y=>-tip*radius(y),()=>-.057,91,4)
      const inner=Math.abs(x)<2
      const face=inner?()=>wire?.362:.306:h===upper?()=>boss:rim
      pin(x,.012,.009,face,y=>face(y)+.011,21)
      pin(x,.014,.015,y=>-rim(y)-.016,y=>-rim(y),53)
    }
    if(!wire)pin(s*(end-.048),.022,.020,()=>.306,()=>.327,125)
  }
  // A single slender round tie, with vertical cuts against both lugs.
  // Thicken just the terminations. The wire and both ferrules use the
  // same rings at their junction, with no duplicate end discs.
  const n=8
  const loop=(x,r)=>Array.from({length:n},(_,i)=>{
    const a=2*Math.PI*i/n
    return point(x,(upper+lower)/2+x*fall+r*Math.hypot(1,fall)*Math.cos(a),.337+r*Math.sin(a))
  })
  const a=loop(-end,.0215),b=loop(end,.0215)
  const collars=[a,loop(.060-end,.018),loop(.083-end,.0095),
    loop(end-.083,.0095),loop(end-.060,.018),b]
  for(let k=1;k<collars.length;k++)for(let i=0;i<n;i++){
    const j=(i+1)%n,x=collars[k-1],y=collars[k]
    iron.face4(x[i],x[j],y[j],y[i],k===3?251:146)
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
  const bevel=.006, w=stockHalf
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
  // The diagonal is weathered ochre in the shaded southeast bay.
  // Keep the cedar grain and the steel straps on their own finishes.
  plank.color.setRGB(.61,.66,.52)
  // The two exposed straps have a cooler, faded red coating than
  // the adjacent timber in se1. Retain grey worn edges on the steel.
  iron.color.setRGB(.464,.205,.213)
  iron.metalness=.45
  for(const [g,m,name] of [[brace(),plank,'东南窗前斜材'],[fittings(),iron,'东南柱箍及细索']]){
    const o=new Mesh(g,m)
    o.name=name
    o.rotation.y=Math.PI/4
    level.add(o)
    o.updateMatrixWorld(true)
  }
}
