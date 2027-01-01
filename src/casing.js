import {finishTimber} from './timber-frame.js'
// External window work, levels 2–5. All three representations use the
// same column lines. Each row gives height, half central span, apothem
// and radius in mm, sampled on the actual turned shafts after shoulder
// fitting. The corner post is shared with the neighbouring octant.
// These are model sections, not measurements of hidden joints.
import {BufferAttribute,BufferGeometry,Vector2,ShapeUtils} from 'three'
import {replaceStock} from './paired-seats.js'
import {editContacts} from './return-seats.js'

const forms=[
  [
    [18195,2116,11218.8501,302],
    [20742,2085.3344,11059.5202,263.78],
    [20916,2082.8059,11046.3834,263],
    [20996.601,2082.0234,11042.3174,257.4999],
    [21042.48,2081.578,11040,246.5001],
    [21075.96,2081.2528,11038.3139,224],
    [21094.561,2081.0722,11037.3755,199],
    [21102,2081,11037,173.4999]
  ],
  [
    [26973,1927.5001,10760.15,288],
    [29504,1902.5489,10671.1578,257.62],
    [29690,1900.4788,10663.7745,257],
    [29765.4,1899.8379,10661.4885,251.5],
    [29808.319,1899.4732,10660.1877,240.5],
    [29839.64,1899.2071,10659.2383,218],
    [29857.04,1899.0591,10658.711,193],
    [29864,1899,10658.4997,173.5]
  ],
  [
    [35699,1890.4999,10271.2717,265],
    [38215,1866.0048,10231.2293,246.38],
    [38399.498,1863.9603,10227.8872,246],
    [38475.552,1863.3275,10226.8529,240.5],
    [38518.841,1862.9673,10226.264,229.5],
    [38550.43,1862.7045,10225.8344,207],
    [38567.982,1862.5585,10225.5955,182],
    [38575,1862.5,10225.4996,171]
  ],
  [
    [43550,1848.5,9742.5585,255],
    [45953,1827.6271,9651.6232,240.79],
    [46125.496,1825.803,9643.6763,240.5],
    [46206.749,1825.2383,9641.2168,235],
    [46253,1824.917,9639.8163,224],
    [46286.751,1824.6824,9638.7949,201.5],
    [46305.5,1824.5521,9638.227,176.5],
    [46313,1824.5,9638,165.5]
  ]
]

const K=Math.SQRT2-1,step=Math.PI/16
const floorY=[18422,27175,35916,43737],headY=[20700,29482,38198,45941]
const names={post:22,under:30,cedar_red57:57,post_red61:61,red_red62:62}
const mix=(a,b,t)=>a+(b-a)*t
const fitted=new WeakSet()
const point=(x,y,z)=>[x,y,z]

function shaft(form,y){
  let k=1
  while(k<form.length-1&&form[k][0]<y)k++
  const a=form[k-1],b=form[k],f=(y-a[0])/(b[0]-a[0])
  return [mix(a[1],b[1],f),mix(a[2],b[2],f),mix(a[3],b[3],f)+.01]
}

// The exposed walk is 47 mm below the sill. Reuse its section
// for the shadow at the feet, including the shared corner post.
export const walkBeds=forms.map((form,i)=>{
  const y=floorY[i]-47
  return [y,...shaft(form,y)].map(x=>x/1000)
})

// Use the actual flat facets. A circular cut leaves a thin repeating
// crescent of daylight, particularly at the corner seen from inside.
function edge(x,z,r,sign,d){
  const i=Math.floor(Math.asin((d-z)/r)/step)
  const angle=step*(i+.5)
  return x+sign*(r*Math.cos(.5*step)-(d-z)*Math.sin(angle))/Math.cos(angle)
}

function marks(form,lo,hi,limits,extra=[]){
  const a=[lo,...form.map(r=>r[0]).filter(y=>y>lo&&y<hi),...extra,hi].sort((a,b)=>a-b)
  const out=[a[0]]
  // A change of the facet nearest an arris is another genuine corner.
  // Split at the crossing itself, including on a steep chamfer.
  for(let i=1;i<a.length;i++){
    const y0=a[i-1],y1=a[i],u=limits(y0),v=limits(y1)
    const [,z0,r0]=shaft(form,y0),[,z1,r1]=shaft(form,y1)
    for(let k=-4;k<=4;k++){
      const s=Math.sin(k*step)
      for(let j=0;j<u.length;j++){
        const p=u[j]-z0-r0*s,q=v[j]-z1-r1*s
        if(p*q<0)out.push(mix(y0,y1,p/(p-q)))
      }
    }
    out.push(y1)
  }
  out.sort((a,b)=>a-b)
  return out.filter((h,i)=>!i||h-out[i-1]>.002)
}

// Build the horizontal and vertical pieces with the same end cutter.
// The opposite edges of the stiles stay on the original window reveals.
function beam(draw,form,lo,hi,limits,left,right,breaks){
  function row(y){
    const [x,z,r]=shaft(form,y),[rear,front]=limits(y)
    function side(id,sign){
      if(typeof id==='function'){
        const px=id(y)
        return [point(px,y,rear),point(px,y,front)]
      }
      const axis=Math.sign(id)*(Math.abs(id)===1?x:z*K)
      const at=d=>point(edge(axis,z,r,sign,d),y,d)
      const chain=[at(rear)]
      for(let k=-3;k<=3;k++){
        const d=z+r*Math.sin(k*step)
        chain.push(at(Math.max(rear,Math.min(front,d))))
      }
      chain.push(at(front))
      return chain
    }
    return [side(left,1),side(right,-1)]
  }
  const layers=marks(form,lo,hi,limits,breaks)
  let prev=row(lo)
  draw.cap(prev[0].concat(prev[1].slice().reverse()),false)
  for(const h of layers.slice(1)){
    const next=row(h)
    for(let k=0;k<2;k++){
      const a=prev[k],b=next[k],post=typeof (k?right:left)!=='function'
      for(let i=1;i<a.length;i++)draw.quad(a[i-1],a[i],b[i],b[i-1],k,post)
    }
    for(const k of [0,-1])draw.quad(prev[0].at(k),prev[1].at(k),next[1].at(k),next[0].at(k),!k)
    prev=next
  }
  draw.cap(prev[0].concat(prev[1].slice().reverse()),true)
}

// The thin underlay and the walking surface wrap round the posts.
// Adjacent sectors share half an opening on the octant bisector.
function walk(draw,form,lo,hi,front,back){
  function row(y){
    const [x,z,r]=shaft(form,y),limit=back(y)[0]
    const p=[point(-front*K,y,front)],masked=[false]
    function arc(axis,a,b){
      if(a===-7){
        p.push(point(edge(axis,z,r,-1,limit),y,limit))
        masked.push(false)
      }
      for(let i=a;i<=b;i++){
        const t=i*step,d=Math.max(limit,z+r*Math.cos(t))
        p.push(point(edgeAt(i,d),y,d));masked.push(true)
      }
      if(b===7){
        p.push(point(edge(axis,z,r,1,limit),y,limit))
        masked.push(true)
      }
      function edgeAt(i,d){
        return d===limit?edge(axis,z,r,Math.sign(i),limit):axis+r*Math.sin(i*step)
      }
    }
    arc(-z*K,-2,7)
    arc(-x,-7,7)
    arc(x,-7,7)
    arc(z*K,-7,2)
    p.push(point(front*K,y,front))
    masked.push(false)
    return {p,masked}
  }
  const levels=marks(form,lo,hi,back)
  let a=row(lo)
  draw.cap(a.p,false)
  for(const y of levels.slice(1)){
    const b=row(y)
    for(let i=0;i<a.p.length;i++){
      const j=(i+1)%a.p.length
      draw.quad(a.p[i],a.p[j],b.p[j],b.p[i],true,a.masked[j]&&i>0)
    }
    a=b
  }
  draw.cap(a.p,true)
}

// Preserve the old grain, scale and baked colour on the visible faces.
// Interpolate in the original chart, including the inclined reveals.
function patch(g){
  const {position:p,color,uv}=g.attributes,ix=g.index.array
  const pos=[],tex=[],rgb=[],tri=[],mask=[],ranges=[]
  const sample=i=>[p.getX(i)*1e3,p.getY(i)*1e3,p.getZ(i)*1e3]
  const different=(a,b)=>Math.abs(a[0]-b[0])+Math.abs(a[1]-b[1])+Math.abs(a[2]-b[2])>.003
  function source(start,count){
    ranges.push(start,count)
    const charts=[]
    for(let t=3*start;t<3*(start+count);t+=3){
      const i=ix[t],j=ix[t+1],k=ix[t+2]
      const a=sample(i),b=sample(j),c=sample(k)
      for(let u=0;u<3;u++){
        const v=(u+1)%3,w=(u+2)%3
        const bx=b[v]-a[v],by=b[w]-a[w],cx=c[v]-a[v],cy=c[w]-a[w]
        const det=bx*cy-by*cx,off=2*u+Number(det>0)
        if(Math.abs(det)<1||Math.abs(det)<=Math.abs(charts[off]?.det||0))continue
        charts[off]={i,j,k,a,v,w,bx,by,cx,cy,det}
      }
    }
    function face(points,indices,reverse,hidden=false){
      const [a,b,c]=indices.map(i=>points[i])
      const dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2]
      const u=c[0]-a[0],v=c[1]-a[1],w=c[2]-a[2]
      const n=[dy*w-dz*v,dz*u-dx*w,dx*v-dy*u]
      let side=0
      for(let i=1;i<=2;i++)if(Math.abs(n[i])>Math.abs(n[side]))side=i
      if(Math.abs(n[side])<.01)return
      const key=side*2+Number(reverse?n[side]<0:n[side]>0)
      const src=charts[key]||charts[key^1]||charts.find(Boolean)
      const {i,j,k}=src,offset=pos.length/3
      for(const v of points){
        const x=v[src.v]-src.a[src.v],y=v[src.w]-src.a[src.w]
        const beta=(x*src.cy-y*src.cx)/src.det,gamma=(y*src.bx-x*src.by)/src.det
        const blend=(att,d)=>{
          const a=att.getComponent(i,d)
          return a+beta*(att.getComponent(j,d)-a)+gamma*(att.getComponent(k,d)-a)
        }
        pos.push(v[0]/1e3,v[1]/1e3,v[2]/1e3)
        tex.push(blend(uv,0),blend(uv,1))
        for(let d=0;d<4;d++)rgb.push(Math.round(Math.max(0,Math.min(1,blend(color,d)))*255))
      }
      for(let j=0;j<indices.length;j+=3){
        const n=tri.length/3
        if(hidden)mask[n>>3]=(mask[n>>3]||0)|(1<<(n&7))
        tri.push(offset+indices[j],offset+indices[j+(reverse?2:1)],offset+indices[j+(reverse?1:2)])
      }
    }
    return {
      quad(a,b,c,d,reverse,hidden){
        if(!different(a,b)){
          if(different(c,d))face([a,c,d],[0,1,2],reverse,hidden)
        }else if(!different(c,d))face([a,b,c],[0,1,2],reverse,hidden)
        else face([a,b,c,d],[0,1,2,0,2,3],reverse,hidden)
      },
      cap(points,top){
        const q=points.filter((x,i)=>different(x,points.at(i-1)))
        const loop=q.map(p=>new Vector2(p[0],p[2]))
        face(q,ShapeUtils.triangulateShape(loop,[]).flat(),top)
      }
    }
  }
  function finish(){
    if(!ranges.length)return
    const part=new BufferGeometry()
    part.setAttribute('position',new BufferAttribute(new Float32Array(pos),3))
    part.setAttribute('uv',new BufferAttribute(new Float32Array(tex),2))
    part.setAttribute('color',new BufferAttribute(new Uint8Array(rgb),4,true))
    part.setIndex(tri)
    finishTimber(part,!!g.attributes.tangent)
    mask.length=Math.ceil(tri.length/24)
    editContacts(g,[0,...ranges],[{faces:tri.length/3,mask:String.fromCharCode(...mask)}])
    replaceStock(g,part)
  }
  return {source,finish,sample:t=>sample(ix[t])}
}

// Run after the window leaves and the balcony modifications, before
// contact packing. The full model stores lintels separately. The two
// reduced representations append them to the columns instead.
export function fitCasing(g,material){
  const id=typeof material==='number'?material:names[material?.name]
  if(![22,30,57,61,62].includes(id)||fitted.has(g)||!g.index?.count)return
  if(!g.boundingBox)g.computeBoundingBox()
  const {min,max}=g.boundingBox
  if(max.z<9.3||max.x<1.4||max.y<18.18||min.y>46.32)return
  const count=g.index.count/3
  const l=forms.findIndex((f,i)=>{
    const at=(v,n)=>Math.abs(v*1000-n)<.08
    if(id===22)return at(max.y,f[7][0])&&min.x<-3.5&&count>=36
    if(id===61)return at(min.y,f[0][0])&&count===24
    if(id===62)return (at(min.y,floorY[i])||at(min.y,floorY[i]-5))&&[36,48,72].includes(count)
    if(id===57)return count===22&&at(max.y,floorY[i]-47)
    return min.y*1e3<f[0][0]&&max.y*1e3>f[0][0]&&max.x>4.3
  })
  if(l<0)return
  const form=forms[l],[foot,,z0]=form[0],[top,,z1]=form[7]
  const plane=y=>mix(z0,z1,(y-foot)/(top-foot))
  const {source,finish,sample}=patch(g)
  const sill=floorY[l],head=headY[l]
  const from=y=>[plane(y)+114.005]
  const width=(a,b)=>y=>[plane(y)+a,plane(y)+b]
  if(id===61||id===22){
    const bays=(draw,lo,hi,limits,breaks)=>{
      for(const [a,b] of [[-2,-1],[-1,1],[1,2]])beam(draw,form,lo,hi,limits,a,b,breaks)
    }
    if(id===61){
      bays(source(0,12),foot,sill,width(-112,114))
      bays(source(12,12),head,head+52,width(-85,85))
    }else{
      const size=count===60||count===1584?20:12
      const lo=head+52
      const ends=y=>[z1-Math.min(85,69+y-lo),z1+Math.min(85,69+y-lo)]
      for(let k=0;k<3;k++){
        const first=count-(3-k)*size
        if(Math.abs(sample(first*3)[1]-lo)>top-lo+.02)return
        beam(source(first,size),form,lo,top,ends,[-2,-1,1][k],[-1,1,2][k],[lo+16])
      }
    }
  }else if(id===62){
    // Follow the fixed stile on the window side. Keep the genuine
    // variations in doorway width, including the west opening.
    for(let i=0;i<(count===72?4:2);i++){
      const row=Array.from({length:36},(_,j)=>sample(i*36+j))
      const x=row.reduce((a,p)=>a+p[0],0)/36
      const col=(Math.abs(x)>3000?2:1)*Math.sign(x)
      const inside=Math.abs(x)<(Math.abs(col)===2?z0*K:form[0][1])
      const left=inside!==(x<0)
      const near=row.filter(q=>q[1]<sill+10),far=row.filter(q=>q[1]>head-10)
      if(near.length===0||far.length===0)return
      const at=(axis,fn)=>{
        const a=fn(...near.map(q=>q[axis])),b=fn(...far.map(q=>q[axis]))
        return y=>mix(a,b,(y-near[0][1])/(far[0][1]-near[0][1]))
      }
      const jamb=at(0,left?Math.min:Math.max),rear=at(2,Math.min),front=at(2,Math.max)
      beam(source(i*12,12),form,sill,head,y=>[rear(y),front(y)],left?jamb:col,left?col:jamb)
    }
  }else{
    const board=id===57,first=board?12:0,n=board?10:12,lo=board?sill-167:foot,hi=board?sill-47:sill-167
    let front=0
    for(let k=3*first;k<3*(first+n);k++){
      const [,y,z]=sample(k)
      if(Math.abs(y-lo)>.02&&Math.abs(y-hi)>.02)return
      front=Math.max(front,z)
    }
    walk(source(first,n),form,lo,hi,front,from)
  }
  fitted.add(g)
  finish()
}
