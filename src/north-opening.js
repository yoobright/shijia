import {BufferAttribute} from 'three'

// The south and north faces share the same plaster geometry. The north
// inscription is on the board over the inner doorway. The front inscription
// on the porch is separate, even where the overview combines both backs.
const rear=12.166, bottom=7.444
function insert(node,k,g){
  if(node.isInstancedMesh&&node.count>1){
    const other=node.clone()
    other.count=1
    const dst=other.instanceMatrix,src=node.instanceMatrix
    dst.array.set(src.array.subarray(16*k,16*k+16),0)
    src.array.copyWithin(16*k,16*k+16,16*node.count)
    node.count--
    src.needsUpdate=dst.needsUpdate=true
    node.boundingSphere=node.boundingBox=null
    node.parent.add(other)
    node=other
  }
  node.boundingSphere=node.boundingBox=null
  node.geometry=g
}
function update(g){
  g.userData.northOpening=true
  g.attributes.position.needsUpdate=true
  g.computeBoundingBox()
  g.computeBoundingSphere()
}
function outside(wall,k){
  const g=wall.geometry.clone()
  const p=g.attributes.position,ix=g.index.array
  const keep=[]
  for(let i=0;i<ix.length;i+=3){
    const face=ix.subarray(i,i+3)
    if(face.some(v=>Math.abs(p.getX(v))>1.911))keep.push(...face)
  }
  if(keep.length!==36)throw Error('Unexpected north wall aperture')
  // The jamb returns in front of the embedded posts see the open
  // porch. Reuse the outer render and the old lintel's vertex slots,
  // not the interior mural exposure. U follows the depth of the reveal.
  const used=new Set(keep)
  const {normal,tangent,uv,color}=g.attributes
  const free=Array.from({length:p.count},(_,i)=>i).filter(v=>!used.has(v))
  if(free.length<8)throw Error('Incomplete north wall returns')
  for(const dir of [-1,1]){
    const slots=free.splice(0,4)
    const ends=[[4.455,12.696295,12.6963,.76],[4.455,11.585,12.6963,.42],
      [12.08,11.715,11.8675,.25],[12.08,11.8675,11.8675,.43]]
    for(const [j,v] of slots.entries()){
      const [y,z,edge,k]=ends[j]
      p.setXYZ(v,1.91*dir,y,z)
      normal.setXYZ(v,-dir,0,0)
      tangent.setXYZW(v,0,0,-1,dir)
      uv.setXY(v,(edge-z)/1.65,(12.08-y)/1.65)
      color.setXYZW(v,k,k,k,1)
    }
    for(const v of dir<0?[0,1,2,0,2,3]:[2,1,0,3,2,0])keep.push(slots[v])
  }
  g.setIndex(keep)
  update(g)
  insert(wall,k,g)
}
function inside(m){
  const g=m.geometry.clone()
  const p=g.attributes.position
  const side=p.count!==8,returns=p.count!==12
  if(!returns){
    // Full scene stores inside and jambs as separate surfaces.
    g.setIndex(Array.from(g.index.array.subarray(0,12)))
  }else{
    // On each side the post separates the two exposed portions of the
    // reveal. End the plaster at the post instead of passing through it.
    const indices=[],a=[],uv=[],color=[]
    if(side)for(let i=0;i<8;i++){
      a.push(p.getX(i),p.getY(i),p.getZ(i))
      uv.push(g.attributes.uv.getX(i),g.attributes.uv.getY(i))
      const c=g.attributes.color
      if(c)color.push(...c.array.subarray(c.itemSize*i,c.itemSize*i+c.itemSize))
    }
    if(side)indices.push(...g.index.array.subarray(0,12))
    const c=g.attributes.color
    for(const dir of [-1,1]){
      const base=a.length/3
      const at=side?12:0
      for(const [y,z,edge,top] of
        [[4.455,11.240,12.6963,0],[4.455,10.096295,12.6963,0],[12.08,10.9075,11.8675,1],[12.08,11.332,11.8675,1]]){
        a.push(1.91*dir,y,z)
        uv.push(.41+.105*(edge-z),top?.002:.998)
        if(c)color.push(...c.array.subarray(c.itemSize*at,c.itemSize*at+c.itemSize))
      }
      for(const v of dir===-1?[0,1,2,0,2,3]:[2,1,0,3,2,0])indices.push(v+base)
    }
    g.setAttribute('position',new BufferAttribute(new Float32Array(a),3))
    g.setAttribute('uv',new BufferAttribute(new Float32Array(uv),2))
    if(c)g.setAttribute('color',new BufferAttribute(new c.array.constructor(color),c.itemSize,c.normalized))
    g.deleteAttribute('normal')
    g.deleteAttribute('tangent')
    g.setIndex(indices)
    g.computeVertexNormals()
    g.computeTangents()
  }
  update(g)
  m.geometry=g
}
function bringBack(m,brace){
  const g=m.geometry.clone(), p=g.attributes.position
  for(let i=0;i<p.count;i++){
    const z=p.getZ(i)
    if(z>13)continue
    if(brace){
      // The two oblique cleats bear against the front of the header
      // and the back of the board. Both contact faces are vertical.
      const top=z>12.55
      p.setZ(i,top?rear:11.865)
      p.setY(i,(top?7.812:7.548)+(p.getY(i)>(top?7.78:7.46)?.051:-.051))
    }else{
      p.setZ(i,rear+z-12.814)
      p.setY(i,bottom+p.getY(i)-7.333)
    }
  }
  if(brace){
    g.computeVertexNormals()
    if(g.attributes.tangent)g.computeTangents()
  }
  update(g)
  m.geometry=g
}
export function openNorth(root){
  let wall,index
  root.traverse(m=>{
    if(!m.isMesh||m.geometry.userData.northOpening)return
    const name=m.material.name
    if(!['wall','photo_inner_earth_warm','board_wood71','photo_ni','under'].includes(name))return
    const g=m.geometry,count=g.attributes.position.count
    if(![8,12,20,36,40,48].includes(count))return
    if(!g.boundingBox)g.computeBoundingBox()
    const {min,max}=g.boundingBox
    const near=(x,y)=>Math.abs(x-y)<.0004
    if(name==='wall'&&count===36&&near(min.y,4.455)&&near(max.z,12.6963)){
      const matrix=m.matrixWorld.clone()
      for(let k=0;k<(m.isInstancedMesh?m.count:1);k++){
        if(m.isInstancedMesh){m.getMatrixAt(k,matrix);matrix.premultiply(m.matrixWorld)}
        if(matrix.elements[10]<-.999){wall=m;index=k;break}
      }
    }else if(m.matrixWorld.elements[10]<-.999){
      if(name==='photo_inner_earth_warm'&&near(min.z,10.0963)&&near(min.y,4.455)&&
        ((count===8&&near(max.y,7.22))||([12,20].includes(count)&&near(max.y,12.08))))inside(m)
      if((name==='board_wood71'&&near(min.z,12.814)||name==='photo_ni'&&near(min.z,12.852))&&near(min.y,7.333))bringBack(m,false)
      if(name==='under'&&count===48&&near(min.z,12.3574)&&near(min.y,7.4272))bringBack(m,true)
    }
  })
  if(wall)outside(wall,index)
}
