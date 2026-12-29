import {FrontSide,BackSide} from 'three'
// Reorder triangle indices once. The winding, vertex attributes and
// section geometry never change. Contact masks stay at the tail.
const ranges=new WeakMap()
const opaque=new WeakSet()
export function hasPlanes(row){
  const {mesh,base,instances}=row
  if(!row.original||!instances.length||mesh.material.side!==FrontSide||
    !mesh.material.depthWrite||mesh.material.transparent||mesh.material.displacementMap||
    row.surface?.startsWith('wind')||row.surface==='pan'||base.userData.chunk==='L6-chains')return false
  const dy=instances[0].transform.elements[13]
  if(!instances.every(({transform})=>{
    const e=transform.elements
    return e[1]===0&&e[9]===0&&e[5]===1&&e[13]===dy&&transform.determinant()>0
  }))return false
  if(base.index?.count<480&&!base.userData.chunk)return false
  opaque.add(base)
  return true
}
export function sortHorizontals(g,detail=false){
  if(!(detail||opaque.has(g))||!g.index||g.index.count<480||ranges.has(g)||g.groups.length)return
  const p=g.attributes.position,tri=g.index.array,pos=p.array
  if(p.isInterleavedBufferAttribute||p.itemSize!==3)return
  const end=g.userData.exposedCount??tri.length
  const order=new Int8Array(end/3)
  let up=0,down=0,lo=Infinity,hi=-Infinity
  for(let i=0;i<end;i+=3){
    const a=3*tri[i],b=3*tri[i+1],c=3*tri[i+2]
    const h=pos[a+1]
    if(h!==pos[b+1]||h!==pos[c+1])continue
    const sign=(pos[b+2]-pos[a+2])*(pos[c]-pos[a])-(pos[b]-pos[a])*(pos[c+2]-pos[a+2])
    if(sign>1e-10){up+=3;order[i/3]=1;lo=Math.min(lo,h)}
    if(sign< -1e-10){down+=3;order[i/3]=-1;hi=Math.max(hi,h)}
  }
  if(up+down<240)return
  const next=tri.slice(0,end)
  let t=0,m=up,u=end-down
  for(let i=0;i<end;i+=3){
    const v=order[i/3]
    let j=v>0?t:v<0?u:m
    next[j]=tri[i];next[j+1]=tri[i+1];next[j+2]=tri[i+2]
    if(v>0)t+=3
    else if(v<0)u+=3
    else m+=3
  }
  tri.set(next)
  ranges.set(g,{lo,hi,up,down,end})
}
// Map-local height stays the same through every octant rotation.
// The shadow pass uses its own camera AND sidedness. Select the range
// immediately before that draw, then re-evaluate for the colour pass.
export function horizontal(row){
  const {mesh,instances}=row
  const y0=instances[0].transform.elements[13]
  row.band=(intact)=>{
    const g=mesh.geometry,n=g.userData.exposedCount
    g.setDrawRange(0,intact?(n??Infinity):Infinity)
    row.active=intact&&!row.level.position.y&&ranges.get(g)
  }
  function select(camera,g,side){
    const range=row.active
    if(!range)return
    let start=0,end=range.end
    if(side===FrontSide||side===BackSide){
      if(camera.isOrthographicCamera){
        const h=camera.matrixWorld.elements[9]*(side===FrontSide?1:-1)
        if(h<-.00001)start=range.up
        if(h>.00001)end-=range.down
      }else if(camera.isPerspectiveCamera&&side===FrontSide){
        const y=camera.matrixWorld.elements[13]-y0
        if(y<range.lo-.012)start=range.up
        if(y>range.hi+.012)end-=range.down
      }
    }
    g.setDrawRange(start,end-start)
  }
  mesh.onBeforeRender=(_r,_s,camera,g,material)=>select(camera,g,material.side)
  mesh.onBeforeShadow=(_r,_o,_c,light,g,depth)=>{
    mesh.count=row.shadowCount
    select(light,g,depth.side)
  }
}
