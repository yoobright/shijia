import {Matrix3,Vector3} from 'three'

// Original hip frames in mm, same as scripts/ridges/figures.py. The figures
// are instanced around the tower. The uppermost roof only has beam masks.
const feet=[
  [18699.4793,10440.9489],[16158.1640,15002.6739],[15361.4842,23782.4718],
  [14461.9913,32447.8925],[13309.8144,41000.3663]
]
const names={course:45,beast:48,maskSleeve:48,maskSkin:49,maskCrown:50,maskMouth:51}
const done=new WeakSet(),s=Math.sin(Math.PI/8),c=Math.cos(Math.PI/8)
function ramp(x,a,b){
  const f=Math.min(1,Math.max(0,(x-a)/(b-a)))
  return f*f*(3-2*f)
}

// u outward along the hip, v up from the original feet, w across.
// Keep the lower fillet and the back of the seat under the covering roll.
// The fourth roof has three deep courses, rather than six to eight thin ones.
function seat(out,k,u,v,w){
  const end=ramp(u,-245,100)
  const cap=ramp(v,-183,38)*end
  const drop=k===4?73*ramp(v,-347,30)*end:0
  return out.set(u-(k===4?25:11)*cap,v-drop,w*(1-(k===4?.44:.16)*cap))
}

// Fourth-storey front in e4 and obliques in 73/88. Drop the foot into
// the sloping socket, leave the rear curl high and stretch the throat,
// keeping the muzzle close to its photographed height against the bracket.
function curled(out,k,u,v,w){
  const head=ramp(v,145,271),crest=ramp(v,226,295)
  const tail=ramp(-u,77,159),neck=ramp(v,94,178)*(1-head)
  const foot=1-ramp(v,5,184)
  const cheek=ramp(-u,-44,31)*crest
  const ears=ramp(-u,-93,31)*ramp(v,161,280)
  const lip=ramp(u,10,110)*ramp(v,97,165)
  const jaw=ramp(u,58,141)*ramp(v,90,206)
  const chest=ramp(u,6,99)*ramp(v,1,76)*(1-ramp(v,110,162))
  const mid=1-ramp(Math.abs(w),7,42)
  const width=.648+.072*foot-.113*neck-.073*head+.165*cheek+.13*tail+.206*lip+.173*jaw*crest
  return out.set(
    u*(.834-.075*neck+.17*tail)+13*jaw+5*mid*chest,
    v-(45+.158*u)*foot*(1-tail)+7*head+11*jaw*crest+5*chest*mid+60*ears+30*lip*(1-crest),
    w*width
  )
}

// The lower roofs have tall, folded tails. The third has the shorter
// inherited neck. Pull in below the jaw and follow the bows of the
// scale courses down the breast without changing their UV islands.
function standing(out,k,u,v,w){
  const h=v*(k===3?1.085:1)
  const throat=ramp(h,118,254)*(1-ramp(h,275,418))
  const brow=ramp(h,378,500)
  const front=ramp(u,12,88)
  const keel=front*ramp(h,8,74)*(1-ramp(h,194,279))
  const mid=1-ramp(Math.abs(w),4,37)
  const fan=ramp(-u,19,103)*brow
  return out.set(
    u+keel*(6*mid-2)-9*throat+6*brow*front-5*fan,
    v+keel*(7*mid-2)+11*brow*front+5*fan,
    w*(1-.148*throat-.071*brow+.127*fan)
  )
}

function local(t,a,i){
  const x=a.getX(i),z=a.getZ(i)
  return t.set(s*x+c*z,a.getY(i),c*x-s*z)
}
function write(a,i,t){
  a.setXYZ(i,s*t.x+c*t.z,t.y,c*t.x-s*t.z)
}

export function fitRidgeCreature(g,m){
  const id=typeof m==='number'?m:names[m?.name??m]
  if(!(id===45||id>=48&&id<=51)||done.has(g))return
  done.add(g)
  const {position:p,normal:n,tangent:t,color}=g.attributes
  const q=new Vector3(),a=new Vector3(),b=new Vector3(),d=new Vector3()
  const jac=new Matrix3(),normal=new Vector3(),tangent=new Vector3()
  let changed=false
  for(let i=0;i<p.count;i++){
    const y=p.getY(i)
    if(y>42||y<9.9)continue
    const k=y<13?0:y<19?1:y<28?2:y<37?3:4
    const [radius,height]=feet[k]
    const v=y*1000-height
    // The beam masks share these materials and sometimes the very
    // same primitive. Never alter their sockets or the arch of the roof.
    if(v<(id===45?-347:-6)||v>560)continue
    const x=p.getX(i)*1000,z=p.getZ(i)*1000
    const u=s*x+c*z-radius,w=c*x-s*z
    if(Math.abs(u)>245||Math.abs(w)>165)continue
    const shape=id===45?seat:k===4?curled:standing
    shape(q,k,u,v,w)
    if(q.x===u&&q.y===v&&q.z===w)continue

    // One differential on both sides of every UV/material seam.
    // The common finite step cancels when normalising the basis.
    const e=.01
    shape(a,k,u+e,v,w).sub(q)
    shape(b,k,u,v+e,w).sub(q)
    shape(d,k,u,v,w+e).sub(q)
    jac.set(a.x,b.x,d.x,a.y,b.y,d.y,a.z,b.z,d.z)
    if(t)local(tangent,t,i).applyMatrix3(jac)
    if(n){
      local(normal,n,i).applyMatrix3(jac.invert().transpose()).normalize()
      write(n,i,normal)
      if(t)tangent.addScaledVector(normal,-normal.dot(tangent))
    }
    if(t)write(t,i,tangent.normalize())
    q.set((q.x+radius)*.001,(q.y+height)*.001,q.z*.001)
    write(p,i,q)
    // Retain the old fired-clay colours. Deepen the inner mouth, the
    // shadow beneath the ears and the socket rather than baking a sun angle.
    if(color&&id!==45){
      const h=v-(k===4?0:k===3?127:159)
      const cavity=1-ramp(u,56,131)
      const overhang=ramp(h,112,174)*(1-ramp(h,215,275))
      const shade=id===51?.37+.43*ramp(u,61,141):
        id===48?.96-.23*(1-ramp(v,0,78)):
        id===49?.94-.31*overhang*cavity:1
      const factor=k===4?shade*(id===48?.67:id===49?.77+.22*ramp(u,92,141):.95):shade
      color.setXYZ(i,color.getX(i)*factor,color.getY(i)*factor,color.getZ(i)*factor)
    }
    changed=true
  }
  if(!changed)return
  for(const attr of [p,n,t,color])if(attr)attr.needsUpdate=true
  if(g.boundingBox)g.computeBoundingBox()
  if(g.boundingSphere)g.computeBoundingSphere()
}
