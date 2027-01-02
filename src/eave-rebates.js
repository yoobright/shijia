// Scribe the underside of the lower fascia to the actual flying heads.
// The two boards meet on a common arris. The upper board runs over the
// child hip, while the lower one finishes against its cheek.
import {BufferAttribute,BufferGeometry} from 'three'
import {porchSeat,porchNose} from './rafter-layout.js'
import {replaceStock} from './paired-seats.js'
import cuts from './eave-rebates.json' with {type:'json'}

const done=new WeakSet(),patterns=[],steep=Math.tan(Math.PI/8)
export const rebated=g=>done.has(g)
const lerp=(a,b,t)=>a+(b-a)*t

function frame(level,coarse,course,stops,sign){
  const [e,r,,lift]=course
  // Front offsets, depth, hip stop fractions, hip clearance,
  // then joint stations and the shared front visibility for both LODs.
  const [offset,depth,stopsAt,arch,table]=cuts[level]
  const last=level===5?11:12
  // A section carries X,H,R, registration along the board, height
  // above the lower edge, recess behind its outer face and colour.
  const state=(i,q,h)=>{
    const y=e+lift[i]*.001+(level?0:porchSeat)-.001
    const z=r+offset[i]*1e-5-q*.001
    return [sign*stops[i]*steep*z,y+h*.001,z,i,h,q,0]
  }
  const mix=(a,b,t)=>a.map((x,j)=>lerp(x,b[j],t))
  function row(j,drop,over=false){
    const out=[]
    for(let i=0;i<=last;i++)out.push(state(i,j===3&&i<last?89:[0,8,16,depth][j],drop))
    const apex=state(13,[0,8,16,depth][j],drop)
    const end=mix(out[last],apex,stopsAt[j]*1e-6)
    end[3]=last+1
    out.push(end)
    if(over){
      const high=end.slice(),a=j===1?0:1
      high[3]++;apex[3]=last+3
      high[4]=63+arch[a]*.01;high[1]+=(high[4]-drop)*.001
      apex[4]=63+arch[a+2]*.01;apex[1]+=(apex[4]-drop)*.001
      out.push(high,apex)
    }
    return out
  }
  function seat(edges,j){
    // Each row advances along the section grid, in 1e-5 steps.
    // Positive starts a housing. The odd counts start on a head.
    // Rises in .01 mm: detail back, front, then detail minus
    // overview at the same two points. Accumulate integers only.
    let station=0
    return table.map(values=>{
      station+=Math.abs(values[0])
      const t=station/1e5,i=Math.floor(t)
      const q=t===i?edges[i].slice():mix(edges[i],edges[i+1],t-i)
      q[6]=values[0]>0||(!t&&level!==0&&level!==5)
      q[4]=(values[j]-(coarse?values[j+2]:0))*.01
      q[1]+=q[4]*.001
      return q
    })
  }
  return {row,seat,last}
}

// Inner arris, metres, ascending X. Keep the same stations as the
// actual bearing to meet the lining without fitting a second curve.
export function rebateRail(level,coarse,courses,stations){
  const {row,seat}=frame(level,coarse,courses[level],stations,1)
  const list=seat(row(3,0),1).map(q=>q.slice(0,3))
  return list.slice(1).reverse().map(([x,y,z])=>[-x,y,z]).concat(list)
}

function profile(level,upper,coarse,course,stops,shade){
  const [e,r,cover,lift]=course
  const outside=[],contact=[],p=[],uv=[],tags=[],tone=[]
  let index=outside
  const scale=upper?2.58:2.26
  const foot=upper?8:0
  for(const sign of [-1,1]){
    const {row,seat,last}=frame(level,coarse,course,stops,sign)
    function map(q,kind,c){
      // Share the smooth underside and inside face across bay divisions.
      // A cut edge or change of grain keeps separate corners.
      if((kind==='sole'||kind==='inside')&&q[7]===kind)return q[8]
      const index=p.length/3
      if(kind==='sole'||kind==='inside'){q[7]=kind;q[8]=index}
      const [x,y,z,t,h,d0]=q,d=d0-foot
      let lum
      if(kind==='front'){
        // The new hip stop is between source stations, even though
        // the elevated return has extra knots for triangulation.
        let k=t,blend=0
        if(t>last){
          const u=Math.min(1,Math.abs(x)/(steep*z))
          k=u<stops[12]?11:12
          blend=(u-stops[k])/(stops[k+1]-stops[k])
          if(upper&&!c&&h>63){
            const top=1000*(cover-.051-(level?0:porchSeat+.013+.45*porchNose(u)))
            c=Math.min(1,(h-63)/(top-63))
          }
        }
        const sample=side=>{
          const i=13+k*side
          const lo=lerp(shade[0][i],shade[0][i+side],blend)
          const hi=lerp(shade[1][i],shade[1][i+side],blend)
          return Math.round(lerp(lo,hi,c))
        }
        lum=sample(sign)
      }else lum=({up:134,sole:upper?132:228,inside:118,rake:163,cap:134})[kind]
      p.push(x,y,z)
      const vertical=kind==='inside'?1:-1
      const v=kind==='cap'?h:d*(kind==='up'?1:kind==='rake'||kind==='sole'?-1:0)+h-1
      uv.push((kind==='cap'?sign*d*.001:x)/scale+e*.27,vertical*v*.002/scale+e*.53)
      tags.push(Math.round(c*255),Math.round(d*2.04),255)
      tone.push(lum,Math.min(255,lum+(255-lum)*.043),Math.min(255,lum+(255-lum)*.123),255)
      return index
    }
    function face(a,b,c){if(sign>0)index.push(a,b,c);else index.push(a,c,b)}
    // The extra samples of the sloping seat end on the existing edges
    // of the return and inside face. Keep one continuous closed shell.
    function strip(a,b,kind,u,v,other=false,even=false){
      let i=0,j=0
      const x=a.map(q=>map(q,kind,u)),y=b.map(q=>map(q,kind,v))
      while(i+1<a.length||j+1<b.length){
        const A=a[i+1]?.[3]??Infinity,B=b[j+1]?.[3]??Infinity
        if(even?A+a[i][3]<B+b[j][3]:A<B||A===B&&!other){face(x[i],x[i+1],y[j]);i++}
        else {face(x[i],y[j+1],y[j]);j++}
      }
    }
    function cap(seq,tri,mirror=false){
      const start=p.length/3
      for(const q of seq){map(q,'cap',0);if(mirror)uv[uv.length-2]=2*e*.27-uv[uv.length-2]}
      for(let i=0;i<tri.length;i+=3)face(start+tri[i],start+tri[i+1],start+tri[i+2])
    }
    if(upper){
      const a=row(1,63,true),b=row(3,63,true)
      function top(path){
        const q=path.slice(0,last+1).concat([path.at(-1)])
        return q.map((v,j)=>{
          const i=j>last?13:j
          const high=1000*(cover-.051-(level?0:porchSeat+.013+.45*porchNose(stops[i])))
          const q=v.slice()
          q[1]+=(high-q[4])*.001;q[4]=high
          return q
        })
      }
      const c=top(a),d=top(b)
      strip(a,c,'front',0,1,true)
      strip(c,d,'up',1,1)
      strip(d,b,'inside',1,0,false)
      // The two stock faces coincide exactly. Keep their triangles at
      // the end for sections, out of the intact tower's draw range.
      index=contact
      strip(b.slice(0,-2),a.slice(0,-2),'sole',0,0)
      index=outside
      strip(b.slice(-2),a.slice(-2),'sole',0,0)
      cap([a.at(-3),b.at(-3),b.at(-2),a.at(-2)],[0,1,2,0,2,3])
      cap([a.at(-1),c.at(-1),d.at(-1),b.at(-1)],[0,2,1,0,3,2])
    }else{
      const f=row(0,0),a=row(0,63),b=row(1,63),c=row(3,63)
      const edge=row(2,0),d=seat(row(3,0),1),h=seat(edge,2)
      const g=h.map(q=>[q[0],q[1]-q[4]*.001,q[2],q[3],0,q[5]])
      strip(f,a,'front',0,1)
      strip(a,b,'up',1,1)
      index=contact
      strip(b,c,'up',1,1,true)
      index=outside

      const floor=q=>[q[0],q[1]-q[4]*.001,q[2],q[3],0,q[5]]
      const rear=d.map(floor)
      strip(c,d,'inside',1,0,false,true)
      strip(g,f,'sole',0,0)
      for(let i=0;i<d.length-1;){
        const slot=d[i][6]
        let j=i+1
        while(j+1<d.length&&d[j][6]===slot)j++
        const run=q=>q.slice(i,j+1)
        if(slot){
          for(let m=i;m<j;m++)strip(d.slice(m,m+2),h.slice(m,m+2),'rake',0,0,true)
          strip(run(h),run(g),'inside',0,0)
        }else{
          strip(run(d),run(rear),'inside',0,0)
          strip(run(rear),run(g),'sole',0,0,true)
        }
        if(i)cap([d[i],h[i],g[i],rear[i]],slot?[0,1,2,0,2,3]:[0,2,1,0,3,2],!slot)
        i=j
      }
      cap([f,a,b,c,d,rear,g].map(row=>row.at(-1)),[0,6,1,1,6,2,2,6,5,2,5,4,2,4,3])
    }
  }
  const g=new BufferGeometry()
  g.setIndex(outside.concat(contact))
  g.userData.contact=contact.length
  g.setAttribute('position',new BufferAttribute(new Float32Array(p),3))
  g.setAttribute('uv',new BufferAttribute(new Float32Array(uv),2))
  g.setAttribute('color',new BufferAttribute(new Uint8Array(tone),4,true))
  g.setAttribute('eavePart',new BufferAttribute(new Uint8Array(tags),3,true))
  g.computeVertexNormals()
  const n=g.attributes.normal,t=new Float32Array(n.count*4)
  for(let i=0;i<n.count;i++){
    const x=n.getX(i),y=n.getY(i),z=n.getZ(i)
    const m=Math.hypot(y,z)
    t[4*i]=m;t[4*i+1]=-x*y/m;t[4*i+2]=-x*z/m;t[4*i+3]=-1
  }
  g.setAttribute('tangent',new BufferAttribute(t,4))
  return g
}

function trim(g,material,courses,stations){
  const upper=material===37||material?.name==='eave_red37'
  if(!upper&&material!==28&&material?.name!=='cedar'||done.has(g))return
  const {position:p,eavePart:m}=g.attributes
  if(!m||!g.index.count)return
  const ix=g.index.array
  let t=0
  while(t<ix.length&&m.array[ix[t]*3+2]!==255)t+=3
  if(t===ix.length)return
  const level=courses.findIndex(([e])=>Math.abs(e-p.getY(ix[t]))<1)
  if(level<0)return
  const keep=new ix.constructor(ix.length)
  keep.set(ix.subarray(0,t))
  let w=t
  for(t+=3;t<ix.length;t+=3)if(m.array[ix[t]*3+2]!==255){
    keep[w++]=ix[t];keep[w++]=ix[t+1];keep[w++]=ix[t+2]
  }
  const coarse=g.userData.sid!=null
  const id=3*level+(upper?0:coarse?1:2)
  const piece=patterns[id]??=profile(level,upper,coarse,courses[level],stations,cuts[level][upper?5:6])
  g.setIndex(new BufferAttribute(keep.subarray(0,w),1))
  return piece
}

// In a streamed row the flights share their stock with the lower board.
// Compact them together; a loose fascia has no flights to replace.
export function rebateBoards(g,material,courses,stations,seatHeads){
  const piece=trim(g,material,courses,stations)
  const fitted=seatHeads(g,material,courses,piece)
  if(!piece)return
  if(!fitted)replaceStock(g,piece)
  g.userData={...g.userData,exposedCount:g.index.count-piece.userData.contact}
  done.add(g)
}
