// Course at the foot of the first-storey infill. The other, pitched
// portion of this same primitive belongs to the hip. Keep it, including
// its original intersections with the tile pan and the ridge sleeves.
import {BufferAttribute,BufferGeometry} from 'three'

const mitre=Math.SQRT2-1
// In section (depth from axis, elevation). Return over the tile ends,
// out to the washed toe and up to the coping. The back clears the post
// and the heel rests on the masonry, at Y=12.080.
const profile=[
  [11.824,12.080],[11.868,12.080],[11.868,12.016],
  [11.905,11.89],[11.977,11.7767],[12.0644,11.7709],
  [12.110,11.7437],[12.110,11.8937],[12.087,11.981],
  [12.065,12.064],[12.049,12.157],[12.033,12.435],
  [12.044,12.447],[12.042,12.466],[12.024,12.482],
  [11.824,12.482],[11.824,12.361],[11.824,12.340]
]

function body(south){
  const xyz=[],uv=[],idx=[],tint=[]
  const stations=south?[-1.0328,-.9328,.9328,1.0328]:[]
  function row(k){
    const [z,y]=profile[k]
    const d=k===15||k===16?11.869:z
    // Rebates for the projecting ends of both adjacent timbers.
    const xs=[-d*mitre,-4.535,-4.407,...stations,4.407,4.535,d*mitre]
    return xs.map(x=>[x,y,Math.abs(x)>4.5?d:z])
  }
  function quad(a,b,c,d,shade=.70){
    const first=xyz.length/3
    const du=Math.abs(b[0]-a[0])<.0001
    const cap=Math.abs(c[2]-b[2])>Math.abs(c[1]-b[1])&&Math.abs(d[2]-a[2])>Math.abs(d[1]-a[1])
    for(const [x,y,z] of [a,b,c,d]){
      xyz.push(x,y,z)
      uv.push((du?z:x)/1.56,(!du&&cap?z:y)/1.17)
      tint.push(shade,shade,shade,1)
    }
    idx.push(first,first+1,first+2, first,first+2,first+3)
  }
  // The socket cuts one edge of each flanking face in three.
  // Match the two additional vertices without extending a cut
  // across the rest of the roof or leaving T-junctions.
  function cheek(a,b,c,d,p,q,shade){
    const s=xyz.length/3
    for(const [x,y,z] of [a,b,p,q,c,d]){
      xyz.push(x,y,z)
      uv.push(x/1.56,y/1.17)
      tint.push(shade,shade,shade,1)
    }
    for(let i=1;i<=4;i++)idx.push(s,s+i,s+i+1)
  }
  // Intersect each cheek with the two inclined shores of 天柱地軸.
  // Work from their actual lower and upper edges, with 1 mm clearance.
  const tunnel=[]
  function bore(k,x,side){
    const [z0,y0]=profile[k],[z1,y1]=profile[(k+1)%profile.length]
    const root=side?12.3515:12.2545
    const slope=side?.2195/1.2069:.2163/1.1823
    const t=(root-y0-slope*(z0-11.6055))/(y1-y0+slope*(z1-z0))
    return [x,y0+t*(y1-y0),z0+t*(z1-z0)]
  }
  for(let k=0;k<profile.length;k++){
    const a=row(k),b=row((k+1)%profile.length)
    for(let j=0;j+1<a.length;j++){
      const front=k===10
      const shade=k<6?.39:k>=15?.37:.70
      if(south&&(front||k===17)&&(j===2||j===6)){
        const x=a[j===2?j+1:j][0],f=front===(j===2)?0:1
        const p=bore(k,x,f),q=bore(k,x,1-f)
        if(j===2)cheek(a[j],a[j+1],b[j+1],b[j],p,q,shade)
        else cheek(b[j+1],b[j],a[j],a[j+1],p,q,shade)
      }else if(south&&(front||k===17)&&j>=3&&j<=5){
        const f=front?0:1,x=a[j][0],w=a[j+1][0]
        const p=bore(k,x,f),q=bore(k,w,f),r=bore(k,w,1-f),u=bore(k,x,1-f)
        quad(a[j],a[j+1],q,p,shade)
        quad(u,r,b[j+1],b[j],shade)
        if(j===4)quad(p,q,r,u,shade)
        else{
          const i=j===3?0:1
          if(front)tunnel[i]=[p,q,r,u]
          else{
            const ring=tunnel[i],end=[u,r,q,p]
            for(let l=0;l<4;l++){
              const n=(l+1)%4
              quad(ring[l],ring[n],end[n],end[l],.274)
            }
          }
        }
      }else quad(a[j],a[j+1],b[j+1],b[j],shade)
    }
  }
  const g=new BufferGeometry()
  for(const [name,data,n] of [['position',xyz,3],['uv',uv,2],['color',tint,4]])
    g.setAttribute(name,new BufferAttribute(new Float32Array(data),n))
  g.setIndex(idx)
  g.computeVertexNormals()
  g.computeTangents()
  g.userData={mat:44,coping:true}
  g.computeBoundingBox()
  g.computeBoundingSphere()
  return g
}

// Separate the fixed course from the switchable sloping hip. This keeps
// both angled sockets watertight while the rest of a tile chunk changes.
export function installCoping(root){
  const targets=[]
  root.traverse(node=>{
    if(!node.isMesh||node.material.name!=='ridge_lime44')return
    const {position:p}=node.geometry.attributes
    if((p.count===351||p.count===278)&&p.getY(0)<13)targets.push(node)
  })
  if(!targets.length)return
  const node=targets[0]
  if(!node.isInstancedMesh){
    // Original GLB shares its geometry between eight separate meshes.
    const ordinary=body(false),south=body(true)
    for(const row of targets){
      const band=row.clone()
      band.geometry=row.matrixWorld.elements[10]>.999?south:ordinary
      row.parent.add(band)
      band.updateMatrixWorld(true)
    }
    return
  }
  if(node.count!==8)return
  for(const south of [false,true]){
    const band=node.clone()
    band.geometry=body(south)
    band.name=south?'副阶灰脊 · 南面匾撑':'副阶灰脊'
    if(south)band.count=1
    else{
      band.instanceMatrix.array.copyWithin(0,16)
      band.count=7
    }
    band.instanceMatrix.needsUpdate=true
    band.boundingBox=band.boundingSphere=null
    node.parent.add(band)
    band.updateMatrixWorld(true)
  }
}

export function fitCoping(g){
  const p=g.attributes.position
  if(p.count!==351&&p.count!==278)return
  const inside=i=>{
    const z=p.getZ(i)
    return (z<11.62||z>11.9)&&z<12.12&&Math.abs(Math.abs(p.getX(i))-z*mitre)<.00006
  }
  const keep=[],src=g.index.array
  for(let i=0;i<src.length;i+=3){
    if(inside(src[i])&&inside(src[i+1])&&inside(src[i+2]))continue
    keep.push(src[i],src[i+1],src[i+2])
  }
  if((src.length-keep.length)!==(p.count===351?36:52)*3)return
  g.setIndex(keep)
}
