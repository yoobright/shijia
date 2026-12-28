import {BufferAttribute} from 'three'

// Restore the break between 斗欹 and 斗平 that the overview collapsed.
// Heights in model metres from the two matching resident/streamed pairs.
// The corner's three oblique jumps occur on both flanks. The sole is a
// separate underside material and the ears already flank the real slot.
const posts=[[30.034,30.234,.65],[30.076,30.256,11/18]]
const corner=[[30.034,30.257,.65],[30.50464,30.602762,.70],
  [30.850405,30.948526,.70],[31.196167,31.294289,.70]]
const near=(x,y)=>Math.abs(x-y)<.00001

export function fitThirdDou(g,m){
  const {sid}=g.userData
  if((sid!==338&&sid!==340)||(m!==31&&m?.name!=='timber_wood31'))return
  splitShoulders(g,sid===338?posts:corner,sid===338?3:7)
}

// Rest of the exterior bases. Use the dimensions of the corresponding
// streamed members. Keys are overview primitive IDs, not floor numbers.
// The porch has two extra side bays. The third gallery uses distinct
// axial and diagonal infill meshes with four instances each.
const bases={
  119:[8.012,.042,.300],156:[12.531,.348],233:[21.272,.380],
  458:[38.745,.042],582:[46.483,.136],
  221:[16.720,.032],326:[25.5],374:[25.5,.032],385:[25.5,.032],
  450:[34.210,.032],570:[42.375,.032]
}
const hips={121:8.012,158:12.531,223:16.720,235:21.272,328:25.5,452:34.210,572:42.375}

export function fitBaseDou(g,m){
  const {sid,chunk}=g.userData
  // Streamed and plate GLBs have their own necks, as do the rebuilt
  // fourth and fifth hips. Third eave is handled with its oblique blocks.
  if(sid==null||(m!==31&&m?.name!=='timber_wood31'))return
  const hip=hips[sid]
  if(hip)return splitShoulders(g,[[hip,hip+.223,.65]],1)
  const base=bases[sid]
  if(!base)return
  const [h,mid,side]=base,levels=[]
  const centreOnly=sid===374||sid===385
  if(!centreOnly)levels.push(sid===582?[h,h+.2293,.1514/.2293]:
    [h,h+(chunk.includes('balcony')?.225:.20),.65])
  if(mid)levels.push(sid===582?[h+mid,h+mid+.1893,.1128/.1893]:
    [h+mid,h+mid+.18,11/18])
  if(side)levels.push([h+side,h+side+.18,11/18])
  splitShoulders(g,levels,(centreOnly?0:2)+(mid?1:0)+(side?2:0))
}

function splitShoulders(g,levels,blocks){
  const src=g.index.array,pos=g.attributes.position,faces=[]
  // Each old facet is two triangles AB-C, A-CD, sometimes split at the
  // diagonal by simplification. Never split a full profile a second time.
  for(const [foot,top,f] of levels){
    for(let i=0;i+5<src.length;i+=3){
      if(!near(pos.getY(src[i]),foot)||!near(pos.getY(src[i+2]),top))continue
      if(!near(pos.getY(src[i+1]),foot)||!near(pos.getY(src[i+3]),foot)||
        !near(pos.getY(src[i+4]),top)||!near(pos.getY(src[i+5]),top))return
      faces.push([i,f])
      i+=3
    }
  }
  if(faces.length!==blocks*4)return

  // Keep the original vertex formats, including the padded short normals.
  const count=pos.count+4*faces.length
  for(const [key,a] of Object.entries(g.attributes)){
    const size=a.itemSize,data=new a.array.constructor(size*count)
    if(a.isInterleavedBufferAttribute){
      for(let j=0,k=a.offset;j<a.count;j++,k+=a.data.stride)
        for(let d=0;d<size;d++)data[j*size+d]=a.array[k+d]
    }else data.set(a.array)
    g.setAttribute(key,new BufferAttribute(data,size,a.normalized))
  }
  const index=new src.constructor(src.length+6*faces.length)
  index.set(src)
  const {position:p,normal:n,uv,tangent:t,color}=g.attributes
  let j=pos.count,k=src.length
  for(const [i,f] of faces){
    const a=src[i],b=src[i+1],c=src[i+2],d=src[i+5]
    const y=p.getY(a),h=p.getY(c)-y
    // Recover the original chart's vertical pitch. End grain is rotated
    // in a 0.348 m square, the longitudinal field repeats at 2.4 x 1.6 m.
    const vertical=uv.getY(a)===uv.getY(b)?1:0
    const width=Math.hypot(p.getX(c)-p.getX(d),p.getZ(c)-p.getZ(d))
    const scale=uv.getY(a)>.75?Math.min(1.04,.348/width):1
    const v=uv.getComponent(a,vertical)
    const dv=Math.sign(uv.getComponent(c,vertical)-v)*h*scale/(vertical?1.6:2.4)
    // The lower edge retains the original inclined frame. Project it
    // onto the vertical face, duplicating the joint to keep a hard arris.
    const nx=n.getX(a),nz=n.getZ(a),len=Math.hypot(nx,nz)
    for(const [bottom,top,at] of [[a,d,j],[b,c,j+1]]){
      n.setXYZ(top,nx/len,0,nz/len)
      t.copyAt(top,t,bottom)
      if(!vertical)t.setXYZ(top,0,Math.sign(t.getY(bottom)),0)
      uv.setComponent(top,vertical,v+dv)
      for(const id of [at,at+2]){
        p.copyAt(id,p,top).setY(id,y+h*f)
        n.copyAt(id,n,id===at?bottom:top)
        t.copyAt(id,t,id===at?bottom:top)
        uv.copyAt(id,uv,top).setComponent(id,vertical,v+dv*f)
        for(let r=0;r<4;r++)color.setComponent(id,r,
          color.getComponent(bottom,r)*(1-f)+color.getComponent(top,r)*f)
      }
    }
    index.set([a,b,j+1,a,j+1,j],i)
    index.set([j+2,j+3,c,j+2,c,d],k)
    j+=4;k+=6
  }
  g.setIndex(new BufferAttribute(index,1))
  g.computeBoundingSphere()
}
