import {Vector3} from 'three'

// Side and end grain live in different primitives. Both retain the exact
// 97 mm vertical cut edges, even when the overview collapses the next
// cross section (104 mm). Match those edges before changing either skin.
export function fitTips(g,mark,courses,end){
  const {position:p,normal:n}=g.attributes,lines=new Map()
  const groups=new Map()
  for(let i=0;i<p.count;i++){
    if(end&&Math.abs(n.getY(i))>.09)continue
    const x=p.getX(i),y=p.getY(i),z=p.getZ(i)
    const key=Math.round(x*1e5)*1e7+Math.round(z*1e5)
    let edge=lines.get(key)
    if(!edge)lines.set(key,edge={x,z,lo:y,hi:y,ids:[]})
    edge.lo=Math.min(edge.lo,y)
    edge.hi=Math.max(edge.hi,y)
    edge.ids.push(i)
  }
  for(const edge of lines.values()){
    const h=Math.round((edge.hi-edge.lo)*10000)
    if(h!==970&&(end||h!==1040))continue
    const level=courses.findIndex(([e])=>Math.abs(edge.lo-e)<.9)
    if(level<0)continue
    const key=level*2+Number(h===1040)
    if(!groups.has(key))groups.set(key,[])
    groups.get(key).push(edge)
  }
  if(!groups.size)return false
  const touched=new Uint8Array(p.count)
  for(const [key,edges] of groups){
    const shoulder=key%2,width=shoulder ? .101 : .093
    edges.sort((a,b)=>a.x-b.x)
    for(let j=1;j<edges.length;j+=2){
      const a=edges[j-1],b=edges[j]
      const u=(b.x-a.x)/width,v=(b.z-a.z)/width
      if(Math.abs(Math.hypot(u,v)-1)>.001)continue
      // Fourth-storey wing. Wang's 3DM, flying rafter #21642, retreats
      // 26.42 for a drop of 75.51 in the facade plane. Use that rake
      // and fit the roll separately to the two photographed cheeks.
      // Pivot both skins about the seat and leave the shaft root fixed.
      const station=(a.x+b.x)/((a.z+b.z)*Math.tan(Math.PI/8))
      const t=(key>>1)===4?Math.max(0,Math.min(1,(Math.abs(station)-.52)/.4)):0
      const sweep=t*t*(3-2*t),roll=Math.sign(station)*.224*sweep
      const rake=26.42/75.51*sweep,scale=1/Math.hypot(1,rake)
      const sin=Math.sin(roll),cos=Math.cos(roll)
      for(const [side,edge] of [a,b].entries()){
        const wear=Math.sin(edge.x*77.2+edge.lo*21.9)
        const inset=(1-2*side)*((shoulder ? .0057 : .0036)+.0012*wear)
        const rise=shoulder ? .0016+.0012*wear : .0065+.0016*wear
        const back=shoulder ? .011 : .003
        for(const id of edge.ids){
          const top=Number(p.getY(id)>edge.lo)
          if(end)mark.setXYZ(id,side,top,1)
          else mark.setXY(id,shoulder ? .97 : 1,top)
          if(roll){
            const half=(side-.5)*width
            const across=half+(top?0:inset),drop=top?0:(edge.hi-edge.lo-rise)*scale
            const shift=across*cos+drop*sin-half,depth=top?0:back
            p.setXYZ(id,edge.x+u*shift+v*depth,edge.hi+across*sin-drop*cos,edge.z+v*shift-u*depth-drop*rake)
            touched[id]=1
          }else if(!top){
            p.setXYZ(id,edge.x+u*inset+v*back,edge.lo+rise,edge.z+v*inset-u*back)
            touched[id]=1
          }
        }
      }
    }
  }
  refitFaces(g,touched,end,mark)
  return true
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
