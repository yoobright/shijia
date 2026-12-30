// Offline, complementary lap cuts at the outer hips. Use one template for
// the stream and the packed overview. No CSG or per-frame mesh changes.
import {BufferAttribute,BufferGeometry} from 'three'
import stock from './eave-stock.json' with {type:'json'}
import visibility from './eave-access.json' with {type:'json'}
import {decodeReturns} from './return-codec.js'
import {replaceStock} from './paired-seats.js'
import {registerContacts,editContacts} from './return-seats.js'
import {courses} from './infill-geometry.js'

const [,...floors]=decodeReturns(stock)
const cuts=Object.assign({},...floors),rows=Object.entries(cuts)
const c=Math.cos(Math.PI/8),s=Math.sin(Math.PI/8)
const used=new WeakSet(),cache=new Map()
const types={mud:21,cedar:28,dark:25,under:30,timber:26,timber_wood31:31,cedar_wood32:32,puzuoUnder:133}

export function member(sid,row){
  if(cache.has(sid))return cache.get(sid)
  const {level,mat,frame}=row,{base,r}=courses[level],x=r*s/c
  const pos=[],uv=[],color=[],indices=[]
  const [values,hidden]=visibility[sid]??[]
  const light=atob(values||'')
  let number=0
  for(const [key,[k,slope,points,faces]] of Object.entries(row.stock)){
    const id=frame?number++:Number(key)
    const a=Math.cos(k*Math.PI/8),b=Math.sin(k*Math.PI/8),cos=1/Math.sqrt(1+slope*slope)
    const phase=(Number(id)*.117+level*.297+mat*.147)%1
    const ids=new Map()
    // Code 9 is a short vertical post. Project the two square ends
    // on the horizontal section. All four cheeks have upright fibres.
    const post=k===9
    // ea0 / se0: dark, sheltered scrolls lie just above the plate. The
    // short upright weathers more on its cheeks. Leave the raised saddle
    // above the next eave alone. Keep the sky term and the end cuts.
    const scroll=k===1&&level<2&&(row.stock[id+16]?.[0]===9||row.stock[id+32]?.[0]===9)
    const surface=scroll?(level?.76:.46):post&&level<2?(level?.87:.54):1
    let umin=Infinity,umax=-Infinity,vmin=Infinity,vmax=-Infinity,hmin=Infinity,hmax=-Infinity
    for(let i=0;i<points.length;i+=3){
      if(post){
        const u=a*points[i]+b*points[i+1]
        umin=Math.min(u,umin);umax=Math.max(u,umax)
      }
      const v=a*points[i+1]-b*points[i]
      const h=cos*(points[i+2]-slope*(a*points[i]+b*points[i+1]))
      vmin=Math.min(v,vmin);vmax=Math.max(v,vmax)
      hmin=Math.min(h,hmin);hmax=Math.max(h,hmax)
    }
    const centre=(vmin+vmax)*.5,mid=(hmin+hmax)*.5
    const board=mat===26||mat===30||frame
    // Integer U periods identify the painted pieces without a new vertex
    // stream. The wood still repeats at the same metric coordinates.
    // The longest original cedar UV reaches 15.051 before instance shift,
    // so reserve the whole first 24 periods for unpainted timbers.
    const stripe=!frame?0:/^(ridge|lowOct|upperOct|square|dwarf|button|wallHead)/.test(key)?32:
      /^(triangle|wallPost|sideBack|cheek|shortBoard|lining|wallPanel|five|upper-|upper1)/.test(key)?64:0
    // Grain follows the inclined timber even through its shoulder.
    // Crosscuts on one block share the same pith and ring projection.
    const uScale=Math.min(.00000355,.145/(vmax-vmin))
    const hScale=Math.min(.00000445,.208/(hmax-hmin))
    // A shifted shoulder still screens the cheek while the arm spans
    // the wall plane. Check the section: the centre of each second
    // arm at the fourth hip sits 42 mm off that plane after fitting.
    const wallArm=!board&&(k===1||k===7)&&vmin<=0&&vmax>=0&&vmax-vmin<23100
    // Three pairs at 338, 703 and 1035 mm. The first arm lies
    // below a wider shoulder. The upper one reaches past it again.
    const hipSeat=wallArm&&level===4
    const screen=hipSeat?(mid<50000?1.369:mid<81000?.614:.439):
      wallArm?Math.min(1,Math.max(0,(mid-29000)/44000)):0
    const toe=!board&&hmin<=0&&hmax<=39500
    const rollGain=hipSeat&&mid<81000?.135:.40
    const band=.344+.068*phase
    for(let j=0;j<faces.length;j+=3){
      const i=3*faces[j],l=3*faces[j+1],m=3*faces[j+2]
      const u=points[l]-points[i],v=points[l+1]-points[i+1],h=points[l+2]-points[i+2]
      const U=points[m]-points[i],V=points[m+1]-points[i+1],H=points[m+2]-points[i+2]
      const nx=v*H-h*V,nv=h*U-u*H,ny=u*V-v*U
      const mag=Math.sqrt(nx*nx+nv*nv+ny*ny)
      const normal=a*nx+b*nv,side=Math.abs(a*nv-b*nx)
      const along=cos*(normal+slope*ny),height=cos*(ny-slope*normal)
      const end=post?Math.abs(ny)>.8*mag:Math.abs(along)>Math.max(.87*side,.82*Math.abs(height))
      const flat=!end&&Math.abs(height)>side
      const cell=((Number(id)*5+level+((post?ny:along)>0?2:0))%6+.5)/6
      const normalId=Math.round(nx/mag*100)*65536+Math.round(nv/mag*100)*256+Math.round(ny/mag*100)
      const projection=k===8
        ?Math.abs(ny)>Math.max(Math.abs(nx),Math.abs(nv))?2:Math.abs(nv)>Math.abs(nx)?0:1
        :end?1:flat?2:0
      // The recessed face sees less sky than the lip and roll exposed
      // beyond it. Leave the per-vertex opening from the ray bake intact.
      const down=hipSeat?Math.max(0,-ny/mag):0
      const plane=Math.max(0,Math.min(1,(down-.928)/.054))
      const shadow=screen*side/mag*(level ? .35 : .66)
      const cheek=hipSeat&&mid>=81000?1-shadow+down*.175:
        1-Math.max(shadow,down*(mid<50000?.42:.254))
      const endLoss=!board&&!level&&end?Math.min(.32,Math.max(0,(mid-31000)*.000010)):0
      const faceId=(normalId*8+projection)*4096
      for(let n=0;n<3;n++){
        // u,v,h -> x,y,z swaps the last two axes. Reverse winding.
        const p=faces[j+(3-n)%3],label=faceId+p
        let index=ids.get(label)
        if(index===undefined){
          index=pos.length/3
          ids.set(label,index)
          const start=3*p,t=points[start],d=points[start+1],y=points[start+2]
          if(frame)pos.push(t*1e-5,46+y*1e-5,d*1e-5)
          else pos.push(x+(c*t+s*d)*1e-5,base+y*1e-5,r+(c*d-s*t)*1e-5)
          const run=a*t+b*d,w=a*d-b*t-centre
          const L=cos*(run+slope*y),z=cos*(y-slope*run)-mid
          if(post){
            const u=run-(umin+umax)*.5
            if(end)uv.push(cell+u*.00000355,.875+w*.00000445)
            else uv.push(phase+y/240000,band+(Math.abs(normal)>side?w:u)/160000)
          }else if(mat===21){
            // Project across the cheek rather than stretching the
            // front through its return. The mud shader has no end cut.
            uv.push((flat||Math.abs(nx)<=Math.abs(nv)?t:d)/165000,(flat?d:y)/165000)
          }else if(k===8)uv.push((projection===2?t:y)/226000+phase+stripe,
            (projection===0?t:d)/113000+.57)
          else if(frame){
            const tint=key.startsWith('lid')&&ny<-.65*mag?48:stripe
            uv.push((end?w:L)/226000+phase+tint,(flat?w:-z)/113000+.57)
          }
          else if(board){
            // Keep both the beam neck and the sheltered checks in local grain.
            uv.push((end?w:L)/226000+.181,(flat?w:-cos*(y-slope*run))/113000+.57)
          }
          else if(end)uv.push(cell+w*uScale,.875+z*hScale)
          else uv.push(phase+L/240000,band+(flat?w:z)/160000)
          const openness=light?((light.charCodeAt(index>>1)>>(4*(index&1)))&15)/15:.68
          const roll=wallArm?Math.max(0,-ny/mag)*Math.max(0,Math.min(1,(Math.max(c*d-s*t,c*d+s*t)-30000)/59000)):0
          const foot=toe?Math.max(0,-ny/mag)*(openness-.40):0
          let sky=cheek
          if(plane&&mid<81000){
            // The outside edge sees more court than the same
            // horizontal face behind it. Mirror the two wings.
            const rim=.5+Math.sign(a)*w/(vmax-vmin)
            sky+=plane*(rim-.608)*(mid<50000?.448:.17)
          }
          const shade=(.39+.72*openness)*sky*(1+rollGain*roll+.63*foot-endLoss)
          const tone=frame?(mat===68?222:flat?161:172):(mat===30?140:board?149:mat===31?175:161)*(end?1.02:flat?.89:1)
          const shade8=Math.min(247,Math.round(tone*shade*surface*(.95+phase*.08)))
          if(mat===21){
            const clay=Math.round(255*(.46+.51*openness))
            color.push(clay,Math.round(.992*clay),Math.round(.985*clay),255)
          }else color.push(shade8,Math.round(1.006*shade8),Math.round(1.014*shade8),255)
        }
        indices.push(index)
      }
    }
  }
  const g=new BufferGeometry()
  g.setAttribute('position',new BufferAttribute(new Float32Array(pos),3))
  g.setAttribute('uv',new BufferAttribute(new Float32Array(uv),2))
  g.setAttribute('color',new BufferAttribute(new Uint8Array(color),4,true))
  g.setIndex(indices)
  g.computeVertexNormals()
  g.computeTangents()
  g.userData.contacts={faces:indices.length/3,mask:atob(hidden||'')}
  if(!frame)cache.set(sid,g)
  return g
}

export function hipStock(){
  return Object.fromEntries(rows.filter(([,row])=>row.mat!==133&&Object.keys(row.stock).length).map(([sid,row])=>[sid,member(sid,row)]))
}
function match(g,rule,y){
  if(!g.index||g.index.count!==3*rule[0])return false
  let low=Infinity
  const p=g.attributes.position,idx=g.index.array
  // An append-only row keeps its original triangles (the third level mud band).
  if(rule.length===1){
    if(!g.boundingBox)g.computeBoundingBox()
    return Math.abs(1000*g.boundingBox.min.y-y)<1
  }
  for(let i=1;i<rule.length;i+=2){
    const limit=3*(rule[i]+rule[i+1])
    for(let j=rule[i]*3;j<limit;j++)low=Math.min(low,p.getY(idx[j]))
  }
  return Math.abs(1000*low-y)<1
}
// Rim of the fifth roof. Round tails stop on the vertical cheeks of
// the 310 mm hip. Slide only the cut rings down their own raking axes.
// Three intervening polygon rings would fold behind that bevel. Keep
// them at least 60 mm further down the roof along the same generators.
function fall(z){
  return .75151*z-.1278*Math.max(0,z-3.52355)
    -.1035*Math.max(0,z-5.6627)-.059*Math.max(0,z-7.6574)
}
// Lower chords on the rectangular roof purlins. The first one
// follows the sweep towards the hip. Heights include the 46 m datum.
function rise(x){
  if(x<1.99)return x*.004/1.99
  if(x<3.01)return .004+(x-1.99)*.006/1.02
  if(x<3.53)return .010+(x-3.01)*.006/.52
  return .016+(Math.min(x,4.1)-3.53)*.011/.57
}
const beds=[
  [9.63655,48.232,.462,.012],[7.65735,49.151,.48,.012],
  [5.66265,50.1888,.57,.024],[3.52355,51.523,.673,.012]
]
function land(p,n,t,uv,i,x,z){
  const y=p.getY(i)
  if(z<1.4){
    // Scribe the three through rafters to the plinth. At the adjacent
    // two corners one point falls on the intersection with the hip.
    const end=y-.75151*(1.4-z)
    if(x>.40)p.setX(i,Math.sign(p.getX(i))*(s*1.4-.155)/c)
    p.setY(i,end<53.111?53.106:end)
    p.setZ(i,1.4)
    if(x<.40&&n.getZ(i)<-.76){
      n.setXYZ(i,0,0,-1)
      if(t){
        const a=t.getX(i),b=t.getY(i)+t.getZ(i)*.75151
        const d=Math.hypot(a,b)
        if(d)t.setXYZ(i,a/d,b/d,0)
      }
    }
    return
  }
  // Points on the cheek are already on their correct oblique cut.
  if(s*z-c*x<=.156)return
  for(let j=0;j<4;j++){
    const [r,h,pitch,step]=beds[j]
    if(Math.abs(z-r)>=.056)continue
    const top=h+(j===0?rise(x):0)
    if(y-top+(z-r)*pitch<=.003){
      p.setZ(i,r-step)
      p.setY(i,top)
      uv.setX(i,uv.getX(i)+(z-r+step)*Math.sqrt(1+pitch*pitch)/2.26)
    }
    break
  }
}
export function hipTails(g,indices=g.index.array){
  const {position:p,normal:n,tangent:t,uv}=g.attributes
  const seen=new Uint8Array(p.count)
  for(const i of indices){
    if(seen[i])continue
    seen[i]=1
    const x=Math.abs(p.getX(i)),z=p.getZ(i)
    const target=(c*x+.155)/s
    if(z>=target+.06){land(p,n,t,uv,i,x,z);continue}
    const ring=x>1.27&&x<1.42&&z>3.48||x>2.09&&x<2.24&&z>5.5||x>2.87&&x<3.02&&z>7.5
    const trim=ring?target+.06:target
    if(z>=trim){land(p,n,t,uv,i,x,z);continue}
    const dz=trim-z,dy=fall(z)-fall(trim)
    if(n.getZ(i)<-.76){
      // The back cut has its own normal, separate from the radial
      // normals of the round shaft. Incline its UV frame with the cut.
      const side=p.getX(i)<0?-1:1
      n.setXYZ(i,side*c,0,-s)
      if(t){
        const u=t.getX(i),w=side*c/s*u,v=t.getY(i)+(w-t.getZ(i))*dy/dz
        const inv=1/Math.hypot(u,v,w)
        t.setXYZ(i,u*inv,v*inv,w*inv)
      }
    }else uv.setX(i,uv.getX(i)-Math.hypot(dz,dy)/2.26)
    p.setY(i,p.getY(i)+dy)
    p.setZ(i,trim)
    land(p,n,t,uv,i,x,trim)
  }
  if(!g.userData.sid){
    g.computeBoundingBox()
    g.computeBoundingSphere()
  }
}
// A few complete rows are identical at both resolutions. Install the
// final geometry directly, including its full-precision tangent frame,
// without constructing then throwing away the standard bracket blanks.
export function fitCompleteEave(g,sid=g.userData.sid){
  if(sid!==121&&sid!==460&&sid!==584)return false
  if(used.has(g))return true
  const patch=member(String(sid),cuts[sid])
  used.add(g)
  registerContacts(g,[patch.userData.contacts])
  for(const [k,a] of Object.entries(patch.attributes))g.setAttribute(k,a.clone())
  g.setIndex(patch.index.clone())
  g.computeBoundingBox()
  g.computeBoundingSphere()
  g.userData.fullEave=true
  return true
}

export function fitHipCrossing(g,m,sid=g.userData.sid){
  if(used.has(g))return
  let row,rule
  if(sid==null){
    // The unbatched fallback GLB keeps dark bottoms by storey and
    // has no stream IDs. Match material, index count and bed height.
    const mat=types[m.name]
    if(!mat)return
    if(mat===26&&g.index?.count===4546*3){
      if(!g.boundingBox)g.computeBoundingBox()
      if(g.boundingBox.min.y>47&&g.boundingBox.max.y<54){
        used.add(g)
        hipTails(g)
        return true
      }
    }
    for(const [id,spec] of rows){
      if(spec.mat===mat&&spec.extra&&match(g,...spec.extra)){
        used.add(g)
        editContacts(g,spec.extra[0],[])
        return true
      }
      if(spec.mat!==mat)continue
      if(match(g,spec.full,spec.y))rule=spec.full
      else if(spec.backs&&match(g,...spec.backs))rule=spec.backs[0]
      else continue
      sid=id
      row=spec
      break
    }
    if(!rule)return
  }else{
    row=cuts[sid]
    if(!row)return
    sid=String(sid)
    rule=g.index.count===3*row.near[0]?row.near:row.far
    // The west and northwest gallery lights are installed before this
    // step. They replace only the tail of the shared dark lining.
    if(sid==='216'&&g.userData.eye)rule=[260,...row.near.slice(1)]
    if(sid==='445'&&g.userData.eye){
      rule=[{w:192,nw:232,se:232,n:276}[g.userData.eye],...row.near.slice(1)]
    }
    if(g.index.count!==3*rule[0])return
  }
  used.add(g)
  const patches=[]
  if(Object.keys(row.stock).length)patches.push(member(sid,row))
  editContacts(g,rule,patches.map(p=>p.userData.contacts||{faces:p.index.count/3}))
  if(sid==='598'&&g.index.count)hipTails(g)
  if(patches.length)replaceStock(g,...patches)
  return true
}
