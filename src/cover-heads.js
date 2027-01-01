// A dark spot seen on axis may be a head, a stain or a recess. Only
// projections above the cover in multiple photographs earn geometry here.
// Each level reuses the existing dark fitting material and one draw.
import {BufferAttribute,BufferGeometry,Float32BufferAttribute,Mesh} from 'three'
import register from './cover-seats.json' with {type:'json'}

const codes=new Map()
for(const [id,marks] of Object.entries(register.spots))for(const station of marks){
  const index=Number(id)*2+(station>>5)
  codes.set(index,(codes.get(index)??0)|(1<<(station&31)))
}

// Match the orientation used by the eave grid, including after instance
// compaction. The crown with a projecting head needs no second painted dot.
export const recordedHeads=`
  bool hasShortTrace(int level,int side,float bay){
    int station=int(floor(bay+.5))+(ordinary[level]+1)/2;
    int index=(level*8+side)*2+(station>>5);
    highp uint bit=1u<<uint(station&31);
    return ${[...codes].map(([id,bits])=>'(index=='+id+' && (bit&'+(bits>>>0)+'u)!=0u)').join(' ||\n           ')};
  }
`

function headStock(rows){
  const p=[],normal=[],indices=[],g=new BufferGeometry()
  const n=6
  for(const [x,y,z,h,d,code,lean=0] of rows){
    const offset=p.length/3
    const bearing=(code>>6)*Math.PI/4
    const dx=Math.sin(bearing)*lean/h,dz=Math.cos(bearing)*lean/h
    // A nonzero lean is the horizontal shift of the tip in millimetres.
    // Embed the foot below the curved crest. The short widening at
    // the top is visible even where no shank can be distinguished.
    for(const [height,radius,cap] of [[-6,.42*d],[h-3,.42*d],[h,.625*d],[h,.625*d,true]]){
      for(let i=0;i<n;i++){
        const a=i*2*Math.PI/n,c=Math.cos(a),s=Math.sin(a)
        p.push((x+dx*height+radius*c)*.001,(y+height)*.001,(z+dz*height+radius*s)*.001)
        if(cap)normal.push(0,1,0)
        else if(!lean)normal.push(c,0,s)
        else {
          // The shank is sheared relative to its horizontal base.
          // Its normals stay perpendicular to the inclined axis.
          const up=-dx*c-dz*s,scale=1/Math.sqrt(1+up*up)
          normal.push(c*scale,up*scale,s*scale)
        }
      }
    }
    for(let j=0;j<2;j++)for(let i=0;i<n;i++){
      const a=offset+n*j+i,b=offset+n*j+(i+1)%n
      indices.push(a,a+n,b,b,a+n,b+n)
    }
    const top=offset+3*n
    for(let i=1;i<n-1;i++)indices.push(top,top+i+1,top+i)
  }
  g.setAttribute('position',new Float32BufferAttribute(p,3))
  g.setAttribute('normal',new Float32BufferAttribute(normal,3))
  // Match the existing fittings' normalized RGBA. Three otherwise
  // links a separate RGB program for only these three small draws.
  g.setAttribute('color',new BufferAttribute(new Uint8Array(p.length/3*4).fill(255),4,true))
  g.setIndex(indices)
  g.userData.coverHeads=true
  g.computeBoundingBox()
  g.computeBoundingSphere()
  return g
}

const done=new WeakSet()
export function installCoverHeads(root){
  if(done.has(root))return
  let finish
  root.traverse(o=>{if(!finish&&o.isMesh&&o.material.name==='black')finish=o.material})
  if(!finish)return
  done.add(root)
  for(const [level,rows] of Object.entries(register.seats)){
    const group=root.children.find(o=>o.name.startsWith('L'+level+'_')&&!o.isMesh)
    if(!group)continue
    const mesh=new Mesh(headStock(rows),finish)
    mesh.name='檐口筒瓦露头'
    group.add(mesh)
    mesh.updateMatrixWorld(true)
  }
}
