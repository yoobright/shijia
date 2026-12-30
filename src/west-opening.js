// Western bay between the centre and next capital, above the porch roof.
// Two photographs show four uprights and five open lights here. The
// framing depth and sill hidden behind the tiles remain estimates.
import {BufferAttribute,BufferGeometry} from 'three'
import {courses,fitInfill} from './infill-geometry.js'
import {replaceStock} from './paired-seats.js'

const {r,base,h,front}=courses[1]
const left=.650,right=1.486,bottom=base+.009,top=base+h-.009
const back=r-.2,lip=r+front

function patch(){
  const points=[],tex=[],colors=[],index=[]
  function quad(poly,uv,shade){
    const n=points.length/3
    for(let i=0;i<4;i++){
      points.push(...poly[i])
      tex.push(...uv[i])
      colors.push(...shade[i])
    }
    index.push(n,n+1,n+2,n,n+2,n+3)
  }
  function build(){
    const g=new BufferGeometry()
    for(const [k,src,n] of [['position',points,3],['uv',tex,2],['color',colors,4]])
      g.setAttribute(k,new BufferAttribute(new Float32Array(src),n))
    g.setIndex(index)
    g.computeVertexNormals()
    g.computeTangents()
    g.computeBoundingBox()
    g.computeBoundingSphere()
    return g
  }
  return {quad,build}
}

function openWall(g){
  const {quad,build}=patch()
  const {position:p,normal:n,uv,color}=g.attributes
  const old=new Set()
  for(const z of [lip,back]){
    const outer=z===lip
    const f=[]
    for(let i=0;i<p.count;i++)
      if(Math.abs(p.getZ(i)-z)<.00002&&Math.abs(n.getZ(i))>.99)f.push(i)
    if(f.length!==4)return false
    f.sort((a,b)=>p.getY(a)-p.getY(b)||p.getX(a)-p.getX(b))
    for(const i of f)old.add(i)
    const x0=p.getX(f[0]),x1=p.getX(f[1]),y0=p.getY(f[0]),y1=p.getY(f[2])
    // Interpolate both sides from the actual atlas of the selected
    // instance. The jambs use the plain lime strip in every resolution.
    function span(a,b,c,d){
      const pts=[[a,c,z],[b,c,z],[b,d,z],[a,d,z]]
      if(!outer)pts.reverse()
      const tex=[],colors=[]
      for(const [x,y] of pts){
        const u=(x-x0)/(x1-x0),v=(y-y0)/(y1-y0)
        const weights=[(1-u)*(1-v),u*(1-v),(1-u)*v,u*v]
        const value=(attr,k)=>f.reduce((s,i,j)=>s+weights[j]*attr.getComponent(i,k),0)
        tex.push([value(uv,0),value(uv,1)])
        colors.push([value(color,0),value(color,1),value(color,2),1])
      }
      quad(pts,tex,colors)
    }
    span(x0,left,y0,y1)
    span(right,x1,y0,y1)
    span(left,right,y0,bottom)
    span(left,right,top,y1)
  }
  const rim=[[left,bottom],[right,bottom],[right,top],[left,top]]
  for(let i=0;i<4;i++){
    const a=rim[i],b=rim[(i+1)%4]
    const inside=[.15,.14,.13,1],outside=[.43,.39,.34,1]
    quad([[...a,lip],[...b,lip],[...b,back],[...a,back]],
      [[.48,.984],[.55,.984],[.55,.957],[.48,.957]],[outside,outside,inside,inside])
  }
  g.setIndex(Array.from(g.index.array).filter(i=>!old.has(i)))
  replaceStock(g,build())
  return true
}

function woodwork(){
  const {quad,build}=patch()
  const z=lip-.017,w=.055,d=.087,bar=.045,head=.038
  const pitch=(right-left-2*w+bar)/5
  function stick(a,b,c,e,vertical,seed,strip=0){
    const pos=[[a,c],[b,c],[b,e],[a,e]]
    function surface(pts,level){
      const uv=[],colors=[]
      for(const [x,y,v] of pts){
        const end=pts.every(q=>q[vertical?1:0]===pts[0][vertical?1:0])
        const u=end?v:vertical?y:x
        const width=vertical?x-a:y-c
        const cross=end||pts.every(q=>q[2]===pts[0][2])?width: z-v
        uv.push([seed+u/2.26,(strip+cross)/1.13])
        const l=level*(v<z?.58:1)
        colors.push([l*.76,l*1.19,l*1.46,1])
      }
      quad(pts,uv,colors)
    }
    surface(pos.map(p=>[...p,z]),.98)
    surface(pos.map(p=>[...p,z-d]).reverse(),.55)
    for(let i=0;i<4;i++){
      const u=pos[i],v=pos[(i+1)%4]
      surface([[...u,z],[...u,z-d],[...v,z-d],[...v,z]],.51)
    }
  }
  stick(left,right,bottom,bottom+head,false,.228,.09)
  stick(left,right,top-head,top,false,.203,.16)
  for(let j=0;j<=5;j++){
    // A small grille is ripped from adjacent strips. Advance across
    // the grain with x and stagger the ends by one short offcut. The old
    // UV increment put consecutive stiles half a weather cycle apart.
    const x=left+w-bar+j*pitch
    stick(j?x:left,j===5?right:x+bar,bottom+head,top-head,true,.202+j*.005,.234+j*.059)
  }
  const g=build()
  g.userData={mat:26,westStiles:true}
  return g
}

// World matrices were updated in separateScreens. Split only the west
// instance and leave the other seven panels and their UV crops intact.
export function openWest(root){
  let wall,wood,slot
  root.traverse(o=>{
    if(!o.isMesh)return
    if(o.material.name==='timber')wood=o.material
    if(o.material.name!=='mud_mural33'||o.geometry.userData.westOpening)return
    const g=o.geometry
    if(!g.boundingBox)g.computeBoundingBox()
    // Accept the raw stock and the already seated panel. In a shared
    // scene its sibling may have fitted the atlas before this split.
    const bottom=g.boundingBox.min.y-base
    if(Math.min(Math.abs(bottom+.004),Math.abs(bottom))>.00002||g.attributes.position.count!==24)return
    const matrix=o.matrixWorld.clone()
    for(let k=0;k<(o.isInstancedMesh?o.count:1);k++){
      if(o.isInstancedMesh){o.getMatrixAt(k,matrix);matrix.premultiply(o.matrixWorld)}
      if(matrix.elements[8]<-.999){wall=o;slot=k;break}
    }
  })
  if(!wall||!wood)return
  const g=wall.geometry.clone()
  fitInfill(g,wall.material)
  if(!openWall(g))return
  g.userData={...wall.geometry.userData,westOpening:true}
  const split=wall.isInstancedMesh&&wall.count>1
  const target=split?wall.clone():wall
  target.geometry=g
  if(split){
    const data=wall.instanceMatrix.array
    target.count=1
    target.instanceMatrix.array.set(data.subarray(16*slot,16*slot+16),0)
    data.copyWithin(16*slot,16*(slot+1),16*wall.count)
    wall.count--
    wall.instanceMatrix.needsUpdate=target.instanceMatrix.needsUpdate=true
    wall.boundingSphere=wall.boundingBox=null
    wall.parent.add(target)
  }
  target.boundingSphere=target.boundingBox=null
  const frame=target.clone()
  frame.geometry=woodwork()
  frame.material=wood
  frame.name='西面 · 格栅'
  frame.boundingSphere=frame.boundingBox=null
  target.parent.add(frame)
}
