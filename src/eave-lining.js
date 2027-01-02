// Match the exposed lining to the actual upper arrises of each flying
// rafter. The short tail and the projecting arm use different planes.
// Keep the original deck behind the tails and at both hip beams.
import {BufferAttribute,Vector3} from 'three'
import {topRows} from './flying-seats.js'

const fitted=new WeakSet()
const ca=Math.cos(Math.PI/8),sa=Math.sin(Math.PI/8)
// Low point of the soffit against each child hip in its own section.
// Millimetres across the cheek, up, and along the hip. The first and
// last points on the bevel use the installed wood, not a radial clamp.
const cheeks=[
  [[0.0,9788.15,18251.5],[104.86,9745.62,18381.79],[114.0,9741.18,18431.97],[106.71,9727.79,18823.78]],
  [[0.0,14385.23,15648.64],[102.85,14329.79,15796.89],[112.08,14329.7,15829.06],[104.01,14283.24,16225.71]],
  [[0.0,23115.92,14971.54],[105.14,23071.7,15089.04],[114.0,23057.89,15157.48],[106.71,23016.43,15573.22]],
  [[0.0,31832.65,13785.73],[107.69,31791.94,13884.11],[116.9,31770.37,13965.08],[110.76,31732.21,14373.42]],
  [[0.0,40410.03,12684.71],[115.0,40371.77,12684.71],[106.02,40250.3,12994.0],[104.97,40144.07,13294.83],[92.54,40117.0,13694.61]],
  [[0.0,47915.7,12339.52],[102.75,47877.98,12457.38],[111.11,47869.44,12521.36],[102.67,47839.31,12920.62]]
]
const distant=[
  [[[0.0,9788.02,18251.88],[69.41,9759.91,18337.98],[102.15,9746.44,18381.79],[105.48,9745.23,18385.79],[110.23,9742.35,18431.97],[114.02,9739.54,18470.68],[112.68,9737.35,18535.96],[108.23,9727.22,18823.78],[102.72,9672.32,19137.21],[95.91,9629.05,19387.76]],[[0.0,9788.02,18251.88],[104.63,9745.63,18381.74],[108.65,9742.88,18431.97],[109.93,9741.78,18448.79],[112.68,9737.35,18535.96],[110.43,9727.91,18788.61],[109.81,9726.7,18823.78]]],
  [[[0.0,14385.06,15649.08],[77.31,14343.45,15760.34],[101.07,14330.31,15796.89],[103.19,14329.76,15798.55],[108.33,14330.87,15829.06],[112.08,14323.64,15877.38],[110.44,14315.33,15948.91],[106.09,14282.48,16225.71],[100.95,14214.9,16497.73],[91.82,14125.25,16860.54]],[[0.0,14385.06,15649.08],[102.62,14329.81,15796.82],[106.77,14331.38,15829.06],[108.18,14328.0,15852.56],[110.44,14315.33,15948.91],[108.53,14281.68,16225.71],[107.06,14255.24,16331.43]]],
  [[[0.0,23115.78,14971.87],[64.58,23088.67,15043.92],[101.71,23072.76,15089.04],[105.95,23070.27,15095.9],[110.1,23059.11,15157.48],[113.99,23053.27,15200.6],[106.77,23016.34,15573.22],[102.74,22953.87,15830.11]],[[0.0,23115.78,14971.87],[104.91,23071.71,15088.99],[108.52,23059.63,15157.48],[109.91,23057.06,15177.49],[112.65,23046.44,15269.5],[106.77,23016.34,15573.22],[101.87,22940.42,15885.44]]],
  [[[0.0,31832.53,13786.0],[62.95,31808.78,13843.4],[103.59,31793.22,13884.11],[108.7,31789.34,13893.69],[112.46,31771.76,13965.08],[116.65,31766.45,14005.05],[115.68,31760.73,14066.38],[111.94,31731.75,14373.42],[105.56,31617.15,14837.5],[101.23,31570.5,15027.7]],[[0.0,31832.53,13786.0],[107.46,31791.95,13884.06],[110.84,31772.3,13965.08],[112.44,31769.8,13985.08],[115.68,31760.73,14066.38],[113.8,31737.9,14304.69],[112.85,31731.45,14373.42]]],
  [[[0.0,40409.59,12684.68],[84.75,40381.66,12684.68],[90.86,40255.23,12994.0],[105.28,40215.56,13092.54],[101.0,40145.31,13294.83],[104.89,40140.89,13335.06],[92.6,40116.91,13694.6],[88.28,40038.57,14026.97],[84.95,40009.09,14153.39]],[[0.0,40409.59,12684.68],[114.68,40371.78,12684.68],[114.71,40371.29,12685.96],[112.61,40342.7,12758.76],[104.77,40250.64,12994.0],[99.52,40145.8,13294.83],[101.05,40143.68,13315.53],[102.84,40136.89,13395.02],[92.59,40116.91,13694.61],[89.18,40055.02,13957.21]]],
  [[[0.0,47914.71,12366.83],[67.67,47889.49,12457.38],[105.62,47871.18,12521.36],[106.8,47870.63,12523.29],[104.16,47864.95,12602.8],[99.9,47840.15,12920.62],[93.85,47775.42,13136.08],[88.08,47681.9,13443.14]],[[0.0,47914.71,12366.83],[17.53,47908.4,12384.07],[78.15,47886.03,12457.38],[102.68,47874.53,12495.04],[103.02,47872.04,12521.36],[104.16,47864.95,12602.8],[99.9,47840.15,12920.62],[93.85,47775.42,13136.08],[88.08,47681.9,13443.14]]]
]
function conform(g,level,courses,far,board){
  const old=g.attributes,src=old.position,faces=g.index.array
  const {upper,saddle,foot}=topRows(level,courses,far)
  const depth=Math.min(...foot.map(q=>q.z))-.153-(level===4?.31:level===5?.03:0)
  const guard=.16
  const hip=q=>sa*q.z-ca*Math.abs(q.x)-guard
  const coords=Array.from({length:src.count},(_,i)=>new Vector3().fromBufferAttribute(src,i))
  const ix=[],add=q=>coords.push(q)-1
  const tri=(a,b,c)=>ix.push(a,b,c)
  const dist=k=>coords[k].z-depth
  const abscissa=k=>coords[k].x
  // Clip only the row crossed by the rear seam. Each original cut
  // is shared by its two neighbours; the two guard stations also
  // split the retained triangle, keeping the seam continuous.
  const cuts=new Map(),patch=[],back=new Set(),ends=[new Set(),new Set()]
  const limit=(sa*depth-guard)/ca
  function record(k){
    const x=abscissa(k)
    if(Math.abs(x)<=limit+1e-8)back.add(k)
    if(Math.abs(x)>=limit-1e-8)ends[x>0?1:0].add(k)
  }
  for(let j=0;j<faces.length;j+=3){
    const a=faces[j],b=faces[j+1],c=faces[j+2]
    if(dist(a)<=0&&dist(b)<=0&&dist(c)<=0){tri(a,b,c);continue}
    patch.push(j)
    if(dist(a)>0&&dist(b)>0&&dist(c)>0)continue
    const keep=[]
    let from=c,u=dist(from)
    for(let z=j;z<j+3;z++){
      const to=faces[z],v=dist(to)
      if(u*v<0){
        const key=Math.min(from,to)*src.count+Math.max(from,to)
        let k=cuts.get(key)
        if(k==null){
          k=add(coords[from].clone().lerp(coords[to],u/(u-v)))
          cuts.set(key,k);record(k)
        }
        keep.push(k)
      }
      if(!v)record(to)
      if(v<=0)keep.push(to)
      from=to;u=v
    }
    if(keep.length<3)continue
    while(Math.abs(dist(keep[0]))<1e-8)keep.push(keep.shift())
    for(let m=2;m<keep.length;m++){
      let i=keep[m-1]
      const k=keep[m]
      if(Math.abs(dist(i))<1e-8&&Math.abs(dist(k))<1e-8){
        const x=abscissa(i),y=abscissa(k)
        const stop=x<0?-limit:limit
        if((x-stop)*(y-stop)<0){
          const p=add(coords[i].clone().lerp(coords[k],(stop-x)/(y-x)))
          record(p);tri(keep[0],i,p);i=p
        }
      }
      tri(keep[0],i,k)
    }
  }
  const offset=.00006
  const seat=q=>{q.y+=offset;return add(q)}
  const rear=foot.map(seat),crest=saddle.map(seat)
  const xsort=(a,b)=>abscissa(a)-abscissa(b)
  // Stitch strips with different knot counts, following the shorter
  // diagonal. Use the same diagonal as the upper face on each timber.
  function bridge(a,b,flip){
    let i=0,j=0
    const valid=(u,v,w)=>{
      const x=coords[u],y=coords[v],z=coords[w]
      return (flip?-1:1)*((y.x-x.x)*(z.z-x.z)-(z.x-x.x)*(y.z-x.z))>1e-8
    }
    const face=(u,v,w)=>flip?tri(w,v,u):tri(u,v,w)
    while(i+1<a.length||j+1<b.length){
      if(j+1===b.length||i+1<a.length&&(!valid(a[i],b[j+1],b[j])||valid(a[i],a[i+1],b[j])&&
         coords[a[i+1]].distanceToSquared(coords[b[j]])<coords[a[i]].distanceToSquared(coords[b[j+1]]))){
        face(a[i],a[i+1],b[j]);i++
      }else{
        face(a[i],b[j+1],b[j]);j++
      }
    }
  }
  const start=[...back].sort(xsort)
  const seam=[start[0]]
  for(let j=1;j<start.length;j++){
    const a=start[j-1],b=start[j]
    const n=Math.ceil((abscissa(b)-abscissa(a))/.85)
    if(n>1){
      const line=[a]
      for(let k=1;k<n;k++){
        const v=add(coords[a].clone().lerp(coords[b],k/n))
        line.push(v);seam.push(v)
      }
      line.push(b)
      for(let k=0;k<ix.length;k++){
        if(ix[k]!==b)continue
        const j=k-k%3
        if(ix[j+(k+1)%3]!==a)continue
        const c=ix[j+(k+2)%3]
        ix[j+(k+1)%3]=line[n-1]
        for(let q=1;q<n;q++)tri(line[q],line[q-1],c)
        break
      }
    }
    seam.push(b)
  }
  bridge(seam,rear,false)
  // The board is monotone across each flying head. Intersect the line
  // in plan with its enclosing segment rather than iterating to a fit.
  function reach(i,k){
    const a=coords[crest[i]],q=upper[k]
    const slope=(q.x-a.x)/(q.z-a.z)
    let lo=0,hi=board.length-1
    while(hi-lo>1){
      const mid=(lo+hi)>>1,p=board[mid]
      if(p[0]<a.x+(p[2]-a.z)*slope)lo=mid
      else hi=mid
    }
    const left=board[lo],right=board[hi]
    const u=left[0]-a.x-(left[2]-a.z)*slope
    const v=right[0]-a.x-(right[2]-a.z)*slope
    const end=new Vector3().fromArray(left).lerp(new Vector3().fromArray(right),u/(u-v))
    const t=(end.z-a.z)/(q.z-a.z),over=end.z>q.z-.0001
    const dev=end.y-a.y-(q.y+offset-a.y)*t
    return {a,q,t,over,end,dev}
  }
  function post(p,straight){
    const {a,q,t,over,end}=p
    const x=add(end)
    if(straight)return [x,x]
    const d=over?.995:t*.845,stop=a.clone().lerp(q,d)
    stop.y+=d*offset+(over?.00027:0)
    return [add(stop),x]
  }
  const outer=[],limits=[],straight=[]
  for(let i=0;i<crest.length;i+=2){
    const a=reach(i,i),b=reach(i+1,i+1),m=reach(i+1,i)
    const flat=[a,b,m].every(p=>!p.over&&p.dev>=-.000045&&p.dev<=.000055)
    outer.push(post(a,flat),post(b,flat))
    limits.push(post(m,flat))
    straight.push(flat)
  }
  let mark=1
  for(let i=0;i+1<rear.length;i++){
    const j=i+1
    tri(rear[i],rear[j],crest[i]);tri(crest[i],rear[j],crest[j])
    const [a,l]=outer[i],[b,r]=outer[j]
    const outside=[]
    while(mark<board.length&&board[mark][0]<=abscissa(l)+1e-7)mark++
    while(mark<board.length&&board[mark][0]<abscissa(r)-1e-7){
      outside.push(add(new Vector3().fromArray(board[mark++])))
    }
    if(i%2===0){
      const [m,mid]=limits[i/2]
      tri(crest[i],crest[j],m)
      if(straight[i/2]){
        if(!outside.length){
          tri(crest[i],m,l);tri(crest[j],r,m)
        }else{
          bridge([crest[i]],[l,...outside.filter(t=>abscissa(t)<abscissa(mid)),mid],false)
          bridge([crest[j]],[mid,...outside.filter(t=>abscissa(t)>=abscissa(mid)),r],false)
        }
        continue
      }
      tri(crest[i],m,a);tri(crest[j],b,m)
      if(abscissa(mid)-abscissa(l)<.0001){
        tri(a,m,l)
        bridge([m,b],[l,...outside,r],false)
        continue
      }
      bridge([a,m],[l,...outside.filter(t=>abscissa(t)<abscissa(mid)),mid],false)
      bridge([m,b],[mid,...outside.filter(t=>abscissa(t)>=abscissa(mid)),r],false)
    }else{
      if(a!==l)tri(crest[i],crest[j],a)
      if(b!==r)tri(a===l?crest[i]:a,crest[j],b)
      bridge([a===l?crest[i]:a,b===r?crest[j]:b],[l,...outside,r],false)
    }
  }
  // Reach the actual cheek, and turn the outer edge down onto the
  // back of the fascia. Split the short seam at every board station.
  function divide(a,b,line){
    if(!line.length)return
    for(let k=ix.length-1;k>=0;k--){
      if(ix[k]!==a)continue
      const i=k-k%3,j=i+(k+1)%3,m=i+(k+2)%3
      if(ix[j]!==b&&ix[m]!==b)continue
      const forward=ix[j]===b,opposite=forward?ix[m]:ix[j]
      ix[forward?j:m]=line[0]
      for(let n=0;n<line.length;n++){
        const x=line[n],y=line[n+1]??b
        if(forward)tri(x,y,opposite)
        else tri(y,x,opposite)
      }
      return
    }
    throw Error('Missing lining edge')
  }
  for(const j of [0,rear.length-1]){
    const sign=j?1:-1
    const i=j?start.at(-1):start[0]
    const offsets=j?board:board.slice().reverse()
    const [r,l]=outer[j]
    const extra=offsets.filter(q=>sign*(q[0]-abscissa(l))>1e-7)
    let a=coords[l],mid=[],tip=[]
    for(const y of extra){
      const b=new Vector3().fromArray(y)
      if(hip(a)>0&&hip(b)<=0){
        const x=add(a.clone().lerp(b,hip(a)/(hip(a)-hip(b))))
        mid.push(x)
      }
      if(hip(b)>0)mid.push(add(b))
      else tip.push(add(b))
      a=b
    }
    const stop=mid.pop()
    const run=[rear[j],crest[j],r,l]
    const axis=q=>ca*q.z+sa*Math.abs(q.x)
    const border=[i]
    const station=(s,h,d)=>{
      const z=d*ca+guard*sa
      const x=sign*(d*sa-guard*ca)
      let y=h-.33*(guard-s)
      for(let k=1;k<run.length;k++){
        const a=coords[run[k-1]],b=coords[run[k]]
        const u=(d-axis(a))/(axis(b)-axis(a))
        if(u<0||u>1)continue
        const high=a.y+u*(b.y-a.y)
        const width=hip(a)+u*(hip(b)-hip(a))
        y=h+(high-h)*(guard-s)/(guard+width-s)
        break
      }
      border.push(add(new Vector3(x,y,z)))
    }
    const section=cheeks[level]
    if(level===4)station(.115,section[1][1]*.001+.004,12.6715)
    for(const [s,h,d]of section.slice(-3))station(s*.001,h*.001,d*.001)
    border.push(stop)
    bridge(border,run,!j)
    divide(l,stop,mid)
    const guide=far?distant[level][j?1:0]:cheeks[level]
    const cheek=guide.map(([s,h,d])=>add(new Vector3(sign*(sa*d-ca*s)*.001,h*.001,(ca*d+sa*s)*.001)))
    const back=[...ends[j?1:0]].filter(k=>k!==i).sort((a,b)=>sign*xsort(a,b))
    const end=tip.pop()
    if(level===4){
      bridge([...back,...cheek.slice(0,2)],border.slice(0,2),!j)
      bridge([...cheek.slice(1),end],border.slice(1),!j)
    }else bridge([...back,...cheek,end],border,!j)
    divide(stop,end,tip)
  }
  // Bucket the old texture chart along the eave. Only a few original
  // triangles can cover each new socket or cut. Retain source order
  // on shared edges and a full-chart fallback for rounding at a corner.
  const bins=[],map=new Int32Array(coords.length)
  map.fill(-1)
  const refs=[],bucket=x=>Math.floor((x+9)*5)
  for(const j of patch){
    const a=faces[j],b=faces[j+1],c=faces[j+2]
    const p=coords[a],q=coords[b],r=coords[c]
    const dx=q.x-p.x,dz=q.z-p.z,ex=r.x-p.x,ez=r.z-p.z
    const det=dx*ez-ex*dz
    if(Math.abs(det)<1e-13)continue
    const ref={a,b,c,p,dx,dz,ex,ez,det}
    const first=bucket(Math.min(p.x,q.x,r.x)),last=bucket(Math.max(p.x,q.x,r.x))
    for(let i=first;i<=last;i++)(bins[i]??=[]).push(ref)
    refs.push(ref)
  }
  const placed=[]
  for(let j=0;j<ix.length;j++){
    const id=ix[j]
    if(map[id]<0){map[id]=placed.length;placed.push(id)}
    ix[j]=map[id]
  }
  const count=placed.length,out=new Float32Array(3*count)
  const ids=new Uint16Array(3*count),weights=new Float64Array(3*count)
  for(let i=0;i<count;i++){
    const id=placed[i],q=coords[id],j=3*i
    q.toArray(out,j)
    if(id<src.count){
      ids[j]=id;weights[j]=1
      continue
    }
    let best=-Infinity
    for(let pass=0;pass<2&&best< -1e-7;pass++)for(const ref of (pass?refs:bins[bucket(q.x)]||[])){
      const x=q.x-ref.p.x,z=q.z-ref.p.z
      const v=(x*ref.ez-z*ref.ex)/ref.det,w=(z*ref.dx-x*ref.dz)/ref.det,u=1-v-w
      const min=Math.min(u,v,w)
      if(min<=best)continue
      best=min
      ids[j]=ref.a;ids[j+1]=ref.b;ids[j+2]=ref.c
      weights[j]=u;weights[j+1]=v;weights[j+2]=w
      if(best>=-1e-7)break
    }
  }
  for(const key of ['uv','normal','color','tangent']){
    const a=old[key],w=a.itemSize,tag=key==='color'
    const data=tag?new Uint8ClampedArray(w*count):new Float32Array(w*count)
    const input=a.array,stride=a.isInterleavedBufferAttribute?a.data.stride:w
    const step=a.isInterleavedBufferAttribute?a.offset:0
    const scale=!tag&&a.normalized&&input instanceof Int16Array?1/32767:1
    let pos=0
    for(let j=0;j<ids.length;j+=3){
      const A=ids[j]*stride+step,B=ids[j+1]*stride+step,C=ids[j+2]*stride+step
      const u=weights[j]*scale,v=weights[j+1]*scale,z=weights[j+2]*scale
      for(let t=0;t<w;t++){
        const n=input[A+t]*u+input[B+t]*v+input[C+t]*z
        data[pos++]=tag?Math.round(n):n
      }
    }
    g.setAttribute(key,new BufferAttribute(tag?new Uint8Array(data.buffer):data,w,tag))
  }
  g.setAttribute('position',new BufferAttribute(out,3))
  g.setIndex(ix)
  alignChart(g,ix,out,count)
  g.computeBoundingBox();g.computeBoundingSphere()
}

// Keep the broad smooth lighting of the original deck. At a steep
// housing pull the old normal towards the actual face and project the
// fibre back onto this plane. No split vertices or shader work.
function alignChart(g,ix,p,count){
  const n=g.attributes.normal.array,t=g.attributes.tangent.array
  for(let i=0;i<ix.length;i+=3){
    const a=ix[i]*3,b=ix[i+1]*3,c=ix[i+2]*3
    const u=p[b]-p[a],v=p[b+1]-p[a+1],w=p[b+2]-p[a+2]
    const r=p[c]-p[a],s=p[c+1]-p[a+1],h=p[c+2]-p[a+2]
    const x=v*h-w*s,y=w*r-u*h,z=u*s-v*r
    const f=1/Math.sqrt(x*x+y*y+z*z)
    for(let j=i;j<i+3;j++){
      const k=3*ix[j],d=f*(n[k]*x+n[k+1]*y+n[k+2]*z)
      if(d>.91)continue
      const m=(2.195*Math.sqrt(1-d*d)-d)*f
      n[k]+=m*x;n[k+1]+=m*y;n[k+2]+=m*z
      const q=1/Math.sqrt(n[k]*n[k]+n[k+1]*n[k+1]+n[k+2]*n[k+2])
      n[k]*=q;n[k+1]*=q;n[k+2]*=q
    }
  }
  for(let i=0;i<count;i++){
    const j=3*i,k=4*i
    const x=n[j],y=n[j+1],z=n[j+2],m=1/Math.sqrt(x*x+y*y+z*z)
    n[j]=x*m;n[j+1]=y*m;n[j+2]=z*m
    const dot=(t[k]*x+t[k+1]*y+t[k+2]*z)*m*m
    const a=t[k]-x*dot,b=t[k+1]-y*dot,c=t[k+2]-z*dot
    const s=1/Math.sqrt(a*a+b*b+c*c)
    t[k]=a*s;t[k+1]=b*s;t[k+2]=c*s
    t[k+3]=t[k+3]<0?-1:1
  }
}

export function fitLining(g,m,courses,innerFascia){
  if(m!==30&&m?.name!=='under'||fitted.has(g))return
  if(!g.boundingBox)g.computeBoundingBox()
  const {min,max}=g.boundingBox
  const level=courses.findIndex(([e,r])=>min.y>=e-.1&&min.y<e+.2&&max.z>r&&max.z<r+.36)
  if(level<0)return
  const far=g.index.count<600
  conform(g,level,courses,far,innerFascia(level,far))
  fitted.add(g)
}
