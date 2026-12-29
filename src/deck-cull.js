import {Vector3} from 'three'

// In the resident model these are full octagonal slabs, unlike the roofs,
// open galleries and window walls. [geometry id, mid-height, apothem].
// scripts/check-stream verifies the closed wedges against the actual GLB.
const templates=[[214,18.128,12.61],[319,26.906,12.24],[443,35.632,11.66],[563,43.483,11.05]]
const octant=Math.PI/4
const faceOrder=[0,1,4,0,4,3,1,2,5,1,5,4,2,0,3,2,3,5,0,2,1,4,5,3]
function intactSlab(row,[,height,r]){
  if(!r||!row?.original||row.base.userData.mat!==56||row.instances.length!==8)return false
  const {index,attributes:{position}}=row.base
  if(!index||index.count<24)return false
  // First eight triangles close the fan on all sides. If a new model
  // introduces a stair opening or a missing wedge, disable the shortcut.
  const s=r*Math.tan(octant/2)
  for(let j=0;j<faceOrder.length;j++){
    const corner=faceOrder[j],i=index.getX(j),k=corner%3
    if(!Number.isFinite(position.getX(i)+position.getY(i)+position.getZ(i))||
      Math.abs(position.getX(i)-(k===0?0:k===1?-s:s))>.00001||
      Math.abs(position.getY(i)-height-(corner<3?-.067:.067))>.00001||
      Math.abs(position.getZ(i)-(k===0?0:r))>.00001)return false
  }
  return row.instances.every((v,i)=>aligned(v)&&
    Math.abs(v.transform.elements[10]-Math.cos(i*octant))<.00001&&
    Math.abs(v.transform.elements[8]-Math.sin(i*octant))<.00001)
}
function aligned({transform,offset}){
  const m=transform.elements
  const a=Math.round(Math.atan2(m[8],m[10])/octant)*octant
  const c=Math.cos(a),s=Math.sin(a)
  return Math.abs(m[0]-c)+Math.abs(m[2]+s)+Math.abs(m[8]-s)+Math.abs(m[10]-c)+
    Math.abs(m[1])+Math.abs(m[4])+Math.abs(m[5]-1)+Math.abs(m[6])+Math.abs(m[9])+
    Math.abs(m[12])+Math.abs(offset)+Math.abs(m[14])<.00001
}

// Project one horizontal rectangle of a local box onto the slab along
// rays from the eye. Every instance is a multiple of 45 degrees, so the
// same octagon test works in every local frame. The two rectangles contain
// all eight corners. Their convex hull covers every possible fragment.
function inside(min,max,view,t,r){
  const u=1-t,x=view.deckX*t,z=view.deckZ*t
  const dx=Math.max(Math.abs(x+min.x*u),Math.abs(x+max.x*u))
  if(dx>=r)return false
  const dz=Math.max(Math.abs(z+min.z*u),Math.abs(z+max.z*u))
  return dz<r&&dx+dz<Math.SQRT2*r
}

export function deckCull(rows,views,rotations){
  const floors=templates.map(([sid])=>rows.find(row=>row.sid===sid))
  // The fitted floor stops at the front face of its bearer. Read that
  // radius once and require the complete octagon at the same radius.
  const decks=templates.map(([sid,y,original],i)=>{
    const g=floors[i]?.base
    const r=g?.attributes.position?.getZ(g.index?.getX(1))
    return [sid,y,r>original-.30&&r<original+.00001?r:0]
  })
  const descending=[...decks].reverse()
  if(!floors.every((row,i)=>intactSlab(row,decks[i])))return ()=>{}
  const candidates=[]
  for(const row of rows){
    // Leave all moving, shader-displaced and replacement meshes alone.
    if(!row.original||row.index<1||row.index>5||floors.includes(row)||
      row.surface==='pan'||row.surface?.startsWith('wind')||!row.instances.every(aligned))continue
    const {min,max}=row.bounds
    const above=decks.find(d=>d[1]>max.y+.15)
    const below=descending.find(d=>d[1]<min.y-.15)
    if(above||below)candidates.push({row,above,below,all:(1<<row.instances.length)-1})
  }
  const forward=new Vector3(),centre=new Vector3(0,31,0)
  let active=false
  function clear(){
    if(!active)return
    for(const {row,all} of candidates)rotations(row,all)
    active=false
  }
  return camera=>{
    if(!camera?.isPerspectiveCamera||camera.parent||!floors.every(({mesh,level,base})=>
      level.visible&&!level.position.y&&mesh.visible&&mesh.geometry===base&&mesh.material.visible&&
      !mesh.material.transparent&&mesh.material.depthWrite&&mesh.layers.test(camera.layers)))return clear()
    const eye=camera.position
    // All four slabs fit in a 20 m sphere. Keep it beyond the near clip.
    camera.getWorldDirection(forward)
    const depth=forward.dot(centre)-forward.dot(eye)
    if(depth<Math.max(48,camera.near+21))return clear()
    // Adjacent wedges meet at radial seams. Skip nearly coplanar rays:
    // elsewhere a crossing inside the 134 mm slab also meets a side wall,
    // even if adjacent float vertices differ by a fraction of a micron.
    const x=Math.abs(eye.x),z=Math.abs(eye.z)
    const gap=Math.min(Math.abs(x-.41421356237*z),Math.abs(z-.41421356237*x))
    if(gap<.04*(eye.distanceTo(centre)+20))return clear()
    active=true
    for(const view of views){
      const m=view.transform.elements
      view.deckX=m[0]*eye.x+m[2]*eye.z
      view.deckZ=m[8]*eye.x+m[10]*eye.z
    }
    for(const {row,above,below,all} of candidates){
      const {min,max}=row.bounds
      const deck=eye.y>max.y?above:below
      let mask=all
      if(deck&&row.mesh.geometry===row.base&&
        (deck===above?eye.y>deck[1]+.15:eye.y<deck[1]-.15)){
        const a=(deck[1]-min.y)/(eye.y-min.y),b=(deck[1]-max.y)/(eye.y-max.y)
        const r=deck[2]-.12
        for(let i=0;i<row.instances.length;i++){
          const v=row.instances[i]
          if(inside(min,max,v,a,r)&&inside(min,max,v,b,r))mask&=~(1<<i)
        }
      }
      rotations(row,mask)
    }
  }
}
