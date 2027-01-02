import {Vector3,BufferAttribute} from 'three'
import {replaceStock} from './paired-seats.js'
import {rafterLayout,purlinRise} from './rafter-layout.js'

// Three materials share the same ring transforms. In an overview primitive
// the shafts may be merged with the hip beam and both sets of cuts merged
// across storeys. Match physical sections, independent of vertex ordering.
export function fitTips(g,mark,courses,end,round=false){
  const {position:p,normal:n,tangent:t}=g.attributes
  let changed=false,level=-1,layout,axial
  const touched=round?null:new Uint8Array(p.count)
  for(let i=0;i<p.count;i++){
    if(!end&&!round&&mark.getZ(i))continue
    const x=p.getX(i),y=p.getY(i),z=p.getZ(i)
    // Only in the unmodified stock is there a complete rafter on the
    // centreline. Record it before moving either neighbour half a bay.
    if(y>47&&y<54&&Math.abs(x)<.064&&z>(round?1.25:11.3)&&z<12.4){
      axial??=new Uint8Array(p.count)
      axial[i]=1
      continue
    }
    if(round&&y>48.85&&y<51.83&&z>3.4&&z<7.8){
      const r=Math.abs(z-7.65735)<.056?7.65735:
              Math.abs(z-5.66265)<.056?5.66265:
              Math.abs(z-3.52355)<.056?3.52355:0
      const seats=r&&rafterLayout(5,courses).bearings[Math.floor(Math.abs(x)*5)]
      if(seats)for(const m of seats){
        if(Math.abs(Math.abs(x)-m.centre)>.068||r-m.stop<.35)continue
        const u=(r-m.stop)/(9.63655-m.stop)
        p.setX(i,x+Math.sign(x)*u*m.dx)
        changed=true
        break
      }
      continue
    }
    if(level<0||Math.abs(courses[level][0]-y)>2.9){
      level=courses.findIndex(([e])=>y>=e-.25&&y<e+2.9)
      if(level<0)continue
      layout=rafterLayout(level,courses)
    }
    if(round&&level===5&&Math.abs(z-9.63655)<.046){
      const w=Math.abs(x)
      const seats=layout.bearings[Math.floor(w*5)]
      if(seats)for(const m of seats){
        if(Math.abs(w-m.x)>.068)continue
        p.setX(i,Math.sign(x)*(w+m.dx))
        p.setY(i,y+purlinRise(w+m.dx)-purlinRise(w))
        changed=true
        break
      }
      continue
    }
    const circular=round||end&&Math.abs(n.getY(i))>.09
    const side=x<0?-1:1,list=layout[+circular][Math.floor(Math.abs(x)*5)]
    if(!list)continue
    for(const m of list){
      const dx=Math.abs(x)-m.x,dy=y-m.y,dz=z-m.z
      if(Math.abs(dx*dx+dy*dy+dz*dz-m.radius)>8e-7)continue
      const X=side*(m.X+dx*m.cos+dz*m.sin),Y=m.Y+dy,Z=m.Z+dz*m.cos-dx*m.sin
      changed=true
      if(circular){
        p.setXYZ(i,X,Y,Z)
        for(const a of [n,t]){
          const nx=a.getX(i),nz=a.getZ(i)
          a.setX(i,nx*m.cos+side*nz*m.sin)
          a.setZ(i,nz*m.cos-side*nx*m.sin)
        }
      }else if(m.i>=2){
        p.setXYZ(i,X,Y,Z)
        mark.setY(i,(192+Math.ceil(side*m.station))/255)
        touched[i]=1
      }else{
        // Pivot the cut and its small chamfer about the top edge.
        // The shoulder and end stay together on the two separate UVs.
        const shoulder=m.i===1,top=Number(dy>0),right=Number(x>side*m.x)
        const half=(right-.5)*(shoulder?.101:.093)
        const u=(X-side*m.X)/half,v=(Z-m.Z)/half
        const wear=Math.sin(x*77.2+(m.y-Math.abs(dy))*21.9)
        const inset=(1-2*right)*((shoulder?.0057:.0036)+.0012*wear)
        const rise=shoulder?.0016+.0012*wear:.0065+.0016*wear
        const across=half+(top?0:inset),back=top?0:shoulder?.011:.003
        const drop=top?0:(-2*dy-rise)/Math.hypot(1,m.rake)
        const sin=side*Math.sin(m.roll),cos=Math.cos(m.roll)
        const shift=across*cos+drop*sin-half
        // The end cap is permanent, while the adjoining bevel and
        // shaft stream separately. Use the same seat on both meshes.
        // Only tuck the top under the long chords of the two widest
        // battens. Keep the visible lower arris on its full-detail line.
        const bed=top&&level<2 ? .006 : 0
        p.setXYZ(i,X+u*shift+v*back,m.Y+bed+Math.abs(dy)+across*sin-drop*cos,Z+v*shift-u*back-drop*m.rake)
        // A splayed end can straddle a pitch boundary. Keep its actual
        // station in the unused seven bits of the square-cut flag. On
        // the porch the two central rafters straddle a half pitch.
        if(end)mark.setXYZ(i,right,top,(192+Math.ceil(side*m.station))/255)
        else mark.setXY(i,shoulder?.97:1,(192+Math.ceil(side*m.station))/255)
        touched[i]=1
      }
      break
    }
  }
  if(changed&&!round)refitFaces(g,touched,end,mark)
  // The source axial pair lies between the two through rafters.
  // Remove it in all three materials, including the separately
  // streamed cut surfaces. Never match a piece by a packed row id.
  if(changed&&axial)dropCentre(g,axial,end||round)
  return changed
}

function dropCentre(g,axial,compact){
  const ix=g.index.array
  let out,n=0
  for(let j=0;j<ix.length;j+=3){
    if(axial[ix[j]]&&axial[ix[j+1]]&&axial[ix[j+2]]){
      out??=ix.slice()
    }else{
      if(out){
        out[n]=ix[j];out[n+1]=ix[j+1];out[n+2]=ix[j+2]
      }
      n+=3
    }
  }
  if(!out)return
  g.setIndex(new BufferAttribute(out.subarray(0,n),1))
  // The square shaft is already compacted along with the new fascia.
  if(compact)replaceStock(g)
}

// Preserve the hard seams and UV charts. Refresh only faces meeting a
// moved vertex, including the original split normals at the bevel.
function refitFaces(g,touched,end,mark){
  const {position:p,normal:n,tangent:t}=g.attributes,idx=g.index.array
  const sums=new Float32Array(p.count*3)
  const a=new Vector3(),b=new Vector3(),c=new Vector3()
  for(let i=0;i<idx.length;i+=3){
    if(!touched[idx[i]]&&!touched[idx[i+1]]&&!touched[idx[i+2]])continue
    a.fromBufferAttribute(p,idx[i])
    b.fromBufferAttribute(p,idx[i+1]).sub(a)
    c.fromBufferAttribute(p,idx[i+2]).sub(a)
    b.cross(c)
    for(let j=i;j<i+3;j++){
      const k=idx[j]*3
      sums[k]+=b.x;sums[k+1]+=b.y;sums[k+2]+=b.z
    }
  }
  for(let i=0;i<p.count;i++){
    a.fromArray(sums,i*3)
    if(a.lengthSq()<1e-17)continue
    a.normalize()
    // Blend the little soffit into the underside at the shoulder. Do
    // not smooth the visible end-grain break or the bearing above it.
    if(!end&&touched[i]&&mark.getX(i)<1&&a.y<-.62){
      // The flying rafters fan out at the corners. The lower cheek
      // should roll back along its own fibre, not along the bay centre.
      const tx=t.getX(i),tz=t.getZ(i)
      const lean=.08/Math.max(.1,Math.hypot(tx,tz))
      a.lerp(c.set(tx*lean,-1,tz*lean),.74).normalize()
    }
    n.setXYZ(i,a.x,a.y,a.z)
    b.fromBufferAttribute(t,i).projectOnPlane(a).normalize()
    t.setXYZ(i,b.x,b.y,b.z)
  }
}
