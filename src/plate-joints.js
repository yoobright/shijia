// Both projections belong to the same timber as the long plate.
// The two ends are halved on opposite faces. Nothing is carved at
// render time. The section is the same in the gallery and the viewer.
import {BufferAttribute,Vector3} from 'three'
import stock from './plate-stock.json' with {type:'json'}
import {courses} from './infill-geometry.js'

const k=Math.SQRT2-1
const near=(a,b)=>Math.abs(a-b)<.00004

// Carry all four old faces (UV and corner lighting) out over the
// newly exposed ends, in their original longitudinal direction.
function addPlate(out,source,level){
  const {position:p,normal:n,color:c,uv}=source,{r,base}=courses[level]
  const [raw,idx]=stock[level]
  const sides=[[],[],[],[]]
  for(let i=0;i<p.count;i++){
    const x=p.getX(i),y=p.getY(i),z=p.getZ(i)
    if(!near(Math.abs(x),z*k)||!near(Math.abs(z-r),.185)||
       !(near(y,base)||near(y,base-.17)))continue
    const plane=n.getZ(i)>.999?0:n.getZ(i)<-.999?1:
      n.getY(i)>.999?2:n.getY(i)<-.999?3:-1
    if(plane<0)continue
    const high=plane<2?near(y,base):z>r
    sides[plane][2*Number(high)+Number(x>0)]=i
  }
  if(sides.some(a=>a.length!==4||a.includes(undefined)))return false
  const pt=j=>new Vector3(raw[3*j]*1e-6,base+raw[3*j+1]*1e-6,r+raw[3*j+2]*1e-6)
  const a=new Vector3(),b=new Vector3()
  for(let t=0;t<idx.length;t+=3){
    const vs=[pt(idx[t]),pt(idx[t+1]),pt(idx[t+2])]
    const n=a.subVectors(vs[1],vs[0]).cross(b.subVectors(vs[2],vs[0])).normalize()
    const flat=Math.abs(n.y)>.999
    const end=!flat&&Math.abs(n.x)>.01
    const plane=flat?(n.y>0?2:3):(n.z<-.999?1:0)
    const [l,r0,h,r1]=sides[plane],front=p.getX(r0)
    const start=out.xyz.length/3
    for(const {x,y,z} of vs){
      const low=.5+x/(2*front),high=.5+x/(2*p.getX(r1))
      const up=flat?(z-r+.185)/.37:(y-base+.17)/.17
      const mix=(i,j,f)=>i+(j-i)*f
      function sample(get){
        return mix(mix(get(l),get(r0),low),mix(get(h),get(r1),high),up)
      }
      out.xyz.push(x,y,z)
      if(end){
        // Distinct end grain. Use the depth of the cut, including
        // the diagonal lap and the small bevel at the fourth return.
        out.uv.push((z-r)/n.x/2.58,(base-y)/1.29)
      }else out.uv.push(sample(i=>uv.getX(i)),sample(i=>uv.getY(i)))
      for(let j=0;j<3;j++){
        let tone=c?sample(i=>c.getComponent(i,j)):.59
        if(end)tone*=Math.abs(n.x)>.99?.94:.77
        out.tone.push(Math.round(255*Math.min(1,Math.max(0,tone))))
      }
      out.tone.push(255)
    }
    out.tri.push(start,start+1,start+2)
  }
  return true
}

export function lapPlates(g){
  const {min,max}=g.boundingBox
  const levels=[]
  for(let l=0;l<courses.length;l++){
    const {base}=courses[l]
    if(base-.17>=min.y-.0001&&base<=max.y+.0001)levels.push(l)
  }
  // The overview batches the first two eaves. In the archive each
  // has its own primitive. Wall boards using this material are separate.
  if(!levels.length||!near(min.y,courses[levels[0]].base-.17)||
      !near(max.y,courses[levels[levels.length-1]].base)||
      g.index.count!==levels.reduce((n,l)=>n+(l===4?132:108),0))return false
  const out={xyz:[],tone:[],uv:[],tri:[]}
  for(const l of levels)if(!addPlate(out,g.attributes,l))return false
  const attr=(a,w)=>new BufferAttribute(new Float32Array(a),w)
  g.setAttribute('position',attr(out.xyz,3))
  g.setAttribute('uv',attr(out.uv,2))
  g.setAttribute('color',new BufferAttribute(new Uint8Array(out.tone),4,true))
  g.setIndex(out.tri)
  // The 55.8-degree cut is an arris, not part of a rolled arm.
  g.userData.lapPlate=true
  g.deleteAttribute('normal')
  g.deleteAttribute('tangent')
  g.computeVertexNormals()
  g.computeTangents()
  return true
}
