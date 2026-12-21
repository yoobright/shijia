// Small visibility buffer, independent of display resolution. Rasterizing the
// resident triangles off-thread avoids reading back a live WebGL frame.
const size=240,depth=new Float32Array(size*size),labels=new Uint16Array(depth.length)
const objects=new Map()
let projected=new Float64Array(0)
function draw(id,points,indices,m){
  if(points.length>projected.length)projected=new Float64Array(points.length)
  const q=projected
  for(let i=0;i<points.length;i+=3){
    const x=points[i],y=points[i+1],z=points[i+2]
    const w=m[3]*x+m[7]*y+m[11]*z+m[15]
    const k=.5*size/w
    q[i]=(m[0]*x+m[4]*y+m[8]*z+m[12])*k+size*.5-.5
    q[i+1]=(m[1]*x+m[5]*y+m[9]*z+m[13])*k+size*.5-.5
    q[i+2]=w<=0?-2:(m[2]*x+m[6]*y+m[10]*z+m[14])/w
  }
  let crossing=false
  for(let i=0;i<indices.length;i+=3){
    const a=3*indices[i],b=3*indices[i+1],c=3*indices[i+2]
    const az=q[a+2],bz=q[b+2],cz=q[c+2]
    if(az< -1||bz< -1||cz< -1){
      // Do not request an entire roof just because the plane behind the
      // camera intersects one of its peripheral faces.
      for(const k of [a,b,c]){
        if(q[k+2]>=-1&&q[k]>=-1&&q[k]<=size&&q[k+1]>=-1&&q[k+1]<=size)crossing=true
      }
      continue
    }
    const ax=q[a],ay=q[a+1],bx=q[b],by=q[b+1],cx=q[c],cy=q[c+1]
    const ux=bx-ax,uy=by-ay,vx=cx-ax,vy=cy-ay
    const area=ux*vy-uy*vx
    if(area<=0)continue
    const loX=Math.max(0,Math.ceil(Math.min(ax,bx,cx))),hiX=Math.min(size-1,Math.floor(Math.max(ax,bx,cx)))
    if(hiX<loX)continue
    const loY=Math.max(0,Math.ceil(Math.min(ay,by,cy))),hiY=Math.min(size-1,Math.floor(Math.max(ay,by,cy)))
    if(hiY<loY)continue
    const dz1=(bz-az)/area,dz2=(cz-az)/area
    for(let y=loY;y<=hiY;y++){
      let u=(loX-ax)*vy-(y-ay)*vx,v=(y-ay)*ux-(loX-ax)*uy
      for(let x=loX;x<=hiX;x++,u+=vy,v-=uy){
        if(u<0||v<0||u+v>area)continue
        const p=y*size+x,z=az+dz1*u+dz2*v
        if(z<depth[p]){depth[p]=z;labels[p]=id+1}
      }
    }
  }
  return crossing
}
self.onmessage=({data})=>{
  if(data.init){
    for(const [id,pos,ix] of data.init)objects.set(id,{pos,ix})
    return
  }
  depth.fill(1);labels.fill(0)
  const visible=new Set()
  for(const [sid,matrices] of data.list){
    const {pos,ix}=objects.get(sid)
    for(const m of matrices)if(draw(sid,pos,ix,m))visible.add(sid)
  }
  for(const label of labels)if(label)visible.add(label-1)
  self.postMessage({ticket:data.ticket,visible:[...visible]})
}
