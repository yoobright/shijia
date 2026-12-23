import assert from 'node:assert/strict'
import {Box3,BufferAttribute,BufferGeometry,Group,InstancedMesh,Matrix4,Mesh,Quaternion,Ray,Vector3} from 'three'
import {fitGallery} from '../src/gallery.js'
import {separateScreens} from '../src/screens.js'

// Source meshes separate the two pivoting leaves. The overview batches
// them with the fixed lights on levels 4 and 5. Compare in facade space.
function instances(node,g,mat,attribute){
  const id=node.extensions?.EXT_mesh_gpu_instancing?.attributes.ROTATION
  const q=id==null?null:attribute(id)
  const mesh=q?new InstancedMesh(g,mat,q.length/4):new Mesh(g,mat)
  if(q)for(let i=0;i<mesh.count;i++){
    mesh.setMatrixAt(i,new Matrix4().makeRotationFromQuaternion(new Quaternion().fromArray(q,4*i)))
  }
  if(node.rotation)mesh.quaternion.fromArray(node.rotation)
  return mesh
}

function geometry(doc,attribute,part){
  const g=new BufferGeometry()
  const layout={position:['POSITION',3],normal:['NORMAL',3],tangent:['TANGENT',4],uv:['TEXCOORD_0',2],color:['COLOR_0',4]}
  for(const [key,[source,n]] of Object.entries(layout)){
    const id=part.attributes[source]
    const data=attribute(id).slice()
    g.setAttribute(key,new BufferAttribute(data,n,!!doc.accessors[id].normalized&&!(data instanceof Float32Array)))
  }
  const indices=attribute(part.indices)
  g.setIndex(new BufferAttribute(indices.slice(),1))
  g.userData=part.extras||{}
  return g
}

function fitted(g,m,attribute,part,removed){
  const indices=attribute(part.indices)
  fitGallery(g,m)
  // The recessed headers are appended in the surround material only.
  const extra=g.index.count-indices.length
  if(part.material===62)assert.equal(extra,indices.length/2,'one recessed header per opening')
  else assert.equal(extra+36*removed.length,0,'window triangle count changed')
  // Shortened lights omit only the last transverse bar of the indicated leaves.
  let next=0
  for(let i=0;i<indices.length;i+=36){
    if(removed.includes(i/36))continue
    for(let j=i;j<i+36;j++)assert.equal(g.index.array[next++],indices[j],'window index order changed')
  }
  const onceIndex=g.index.array.slice()
  const once=Object.fromEntries(Object.entries(g.attributes).map(([k,a])=>[k,a.array.slice()]))
  fitGallery(g,m)
  assert.deepEqual(g.index.array,onceIndex,'repeated window fit changed indices')
  for(const [key,a] of Object.entries(g.attributes)){
    assert.equal(a.count,g.attributes.position.count,'invalid window attribute count')
    assert(a.array.every(Number.isFinite),'invalid window '+key)
    assert.deepEqual(a.array,once[key],'repeated window fit changed '+key)
  }
  return g
}

// A bar has 12 triangles and a chamfered stile has 20. Vertex counts
// vary at UV seams. Measure U along the largest face, avoiding end grain.
function members(g,mat){
  const {position:p,normal,uv,tangent}=g.attributes
  const points=Array.from({length:p.count},(_,i)=>new Vector3().fromBufferAttribute(p,i))
  const idx=g.index.array,out=[]
  for(let i=0;i<idx.length;){
    const piece=out.length
    const count=mat===63&&piece%7<2?20:12
    const box=new Box3(),triangles=[]
    let largest=0,grain
    for(let n=0;n<count;n++,i+=3){
      const a=idx[i],b=idx[i+1],c=idx[i+2]
      const x=points[a],y=points[b],z=points[c]
      box.expandByPoint(x).expandByPoint(y).expandByPoint(z)
      triangles.push([x,y,z])
      const u=y.clone().sub(x),v=z.clone().sub(x)
      const face=new Vector3().crossVectors(u,v)
      assert(face.dot(new Vector3().fromBufferAttribute(normal,a))>1e-10,'folded window face')
      if(face.lengthSq()<=largest)continue
      largest=face.lengthSq()
      grain=u.multiplyScalar(uv.getY(c)-uv.getY(a)).addScaledVector(v,uv.getY(a)-uv.getY(b)).normalize()
      assert(Math.abs(grain.dot(new Vector3().fromBufferAttribute(tangent,a)))>.95,'invalid window tangent')
    }
    const height=box.max.y-box.min.y
    if(mat===63||mat===64||mat===65){
      const upright=mat===63?piece%7<2:mat===64?piece%3===2:height>.65
      assert(upright?Math.abs(grain.y)>.95:Math.abs(grain.y)<.15,'cross-grain window '+mat+' part '+piece)
    }
    out.push({box,triangles,height,center:box.getCenter(new Vector3())})
  }
  return out
}

function leaves(bars){
  const out=[]
  for(let i=0;i<bars.length;){
    // A pair of mouldings, then all uprights and all transoms.
    const base=bars[i++],head=bars[i++],vertical=[],across=[]
    assert(base.center.y<head.center.y)
    while(bars[i]?.height>.65)vertical.push(bars[i++])
    // The next bottom moulding lies below the previous row of bars.
    while(i<bars.length&&bars[i].center.y>base.center.y&&bars[i].center.y<head.center.y)across.push(bars[i++])
    assert(vertical.length>=2&&across.length>=6,'incomplete lattice')
    const axis=vertical.at(-1).center.clone().sub(vertical[0].center)
    const angle=Math.atan2(axis.z,axis.x)*180/Math.PI
    out.push({x:base.center.x,vertical,across,angle})
  }
  return out
}

// Probe the centre of each cell through a 20 cm slab around its leaf.
// The finite depth excludes the opposite door. Interpolate the column
// batter along the uprights, including on the partially opened leaves.
function sightlines({vertical,across},all,width,height,label){
  function at(bar,y){
    const low=new Box3(),high=new Box3()
    for(const tri of bar.triangles)for(const point of tri)(point.y<bar.center.y?low:high).expandByPoint(point)
    return low.getCenter(new Vector3()).lerp(high.getCenter(new Vector3()),(y-bar.box.min.y)/bar.height)
  }
  const ys=across.map(bar=>bar.center.y)
  const pitch=(ys.at(-1)-ys[0])/(ys.length-1)
  assert(Math.abs((ys.length+1)*pitch-height)<.001,label+' lattice height')
  // Allow for the small taper on either side of the mid-height plane.
  assert(Math.abs(vertical[0].height-height-.004)<.001,label+' vertical shoulders')
  const middle=(ys[0]+ys.at(-1))*.5
  const span=at(vertical.at(-1),middle).distanceTo(at(vertical[0],middle))
  assert(Math.abs(span*(vertical.length+1)/(vertical.length-1)-width)<.013,label+' clear width')
  assert(pitch>.06&&pitch<.19)
  assert(ys.every((y,i)=>Math.abs(ys[0]+pitch*i-y)<.004),'uneven row spacing')
  for(let j=0;j<=ys.length;j++){
    const y=ys[0]+(j-.5)*pitch
    const a=at(vertical[0],y),b=at(vertical.at(-1),y)
    const step=b.sub(a).divideScalar(vertical.length-1)
    assert(step.length()>.055&&step.length()<.20)
    assert(vertical.every((bar,i)=>at(bar,y).distanceTo(a.clone().addScaledVector(step,i))<.004),'uneven column spacing')
    const perpendicular=new Vector3(-step.z,0,step.x).normalize()
    const possible=all.filter(({box})=>box.min.y<=y&&y<=box.max.y)
    const hit=new Vector3()
    for(let k=0;k<=vertical.length;k++){
      const through=new Ray(a.clone().addScaledVector(step,k-.5).addScaledVector(perpendicular,-.1),perpendicular)
      for(const {box,triangles} of possible){
        if(!through.intersectsBox(box))continue
        for(const tri of triangles){
          if(through.intersectTriangle(...tri,false,hit))assert(hit.distanceTo(through.origin)>.20,'obstructed lattice cell')
        }
      }
    }
  }
}

// Facade sequence starts at south. The leftmost light is 0, the four
// central leaves are 2–5, and the two right lights are 6 and 7.
function expected(floor,face,j){
  const outer=j<2||j>=6
  if(outer){
    if(face===6&&floor>=4)return [4,7]
    if(floor===5)return [4,face===7||(face===5&&j===6)?7:8]
    return [5,9]
  }
  if(face%2===0){
    if(floor===5&&((face===6&&j===5)||(face===2&&j===2)))return [3,8]
    return [floor===2?4:3,9]
  }
  if(face===7&&floor===3)return [j<4?5:4,9]
  if(face===7&&floor===4)return [j<4?4:5,j===3?8:9]
  if(floor===5)return [4,face===7&&j===2?7:8]
  return [floor===3?4:5,9]
}

// Clear dimensions of single lights, after deducting both stiles.
// Columns are side bay, diagonal centre bay and hinged doorway.
const apertures=[
  [[569,1015],[661,1026],[413,989]],
  [[567,967],[499,944],[326,970]],
  [[505,938],[482,932],[318,960]],
  [[413,846],[422,850],[297,932]]
]

export function checkWindows(doc,attribute,name){
  const faces=Array.from({length:32},()=>({lights:[],all:[]}))
  const root=new Group(),records=new Map()
  // Exercise both ordinary nodes and GPU batches through the same split
  // as the viewer. Never infer which elevations changed from the mask itself.
  for(const node of doc.nodes){
    if(node.mesh==null)continue
    const mesh=doc.meshes[node.mesh]
    for(const part of mesh.primitives){
      if(part.material<61||part.material>66)continue
      if(!records.has(part))records.set(part,geometry(doc,attribute,part))
      const obj=instances(node,records.get(part),doc.materials[part.material],attribute)
      obj.name=mesh.name
      obj.userData.source=part.indices
      root.add(obj)
    }
  }
  const sources=new Map([...records.keys()].map(p=>[p.indices,p]))
  separateScreens(root)
  const matrix=new Matrix4(),seen=new Set()
  let delta=0
  root.updateMatrixWorld(true)
  for(const obj of root.children){
    const part=sources.get(obj.userData.source)
    const floor=Number(obj.name[1])
    const sides=[]
    for(let k=0;k<(obj.isInstancedMesh?obj.count:1);k++){
      if(obj.isInstancedMesh){
        obj.getMatrixAt(k,matrix)
        matrix.premultiply(obj.matrixWorld)
      }else matrix.copy(obj.matrixWorld)
      sides.push((8+Math.round(Math.atan2(matrix.elements[8],matrix.elements[10])*4/Math.PI))%8)
    }
    const g=obj.geometry
    const sid=g.userData.sid
    if(sid!=null){
      assert(sid<65535&&!seen.has(sid),'duplicate window visibility ID')
      seen.add(sid)
    }
    const removed=[]
    if(part.material===65&&floor>=4){
      const initial=attribute(part.attributes.POSITION)
      const lateral=Math.max(...initial.filter((_,i)=>i%3===0))
      const outer=lateral>2
      const slant=!outer&&lateral>1.1
      const first=sides[0]
      if(outer&&(first===6||(floor===5&&first===7)))removed.push(11,23,35,47)
      if(outer&&floor===5&&first===5)removed.push(35)
      if(slant&&floor===5&&first===7)removed.push(11)
      if(slant&&floor===4&&first===7)removed.push(25)
      // On the east and west, only one fixed door light loses a bar.
      // The merged geometry puts both fixed leaves before the open pair.
      if(lateral>.65&&lateral<1.1&&floor===5){
        if(first===2)removed.push(11)
        if(first===6)removed.push(23)
      }
    }
    const pieces=members(fitted(g,obj.material,attribute,part,removed),part.material)
    delta+=sides.length*(g.index.count-attribute(part.indices).length)/3
    const grids=part.material===65?leaves(pieces):[]
    for(const side of sides){
      const f=faces[8*(floor-2)+side]
      f.all.push(...pieces)
      f.lights.push(...grids)
    }
  }
  let cells=0
  for(const [i,{lights,all}] of faces.entries()){
    const floor=2+Math.floor(i/8),face=i%8
    assert.equal(lights.length,8,'leaves per face')
    lights.sort((a,b)=>a.x-b.x)
    for(const [j,light] of lights.entries()){
      const [cols,rows]=expected(floor,face,j)
      const opening=floor<=3&&face===4?23:87
      const angle=face%2===0&&(j===3||j===4)?(j===3?-opening:opening):0
      const label=name+' L'+floor+' face '+face+' leaf '+j
      assert(Math.abs(light.angle-angle)<.25,label+' hinge orientation')
      assert.deepEqual([light.vertical.length+1,light.across.length+1],[cols,rows],label+' lattice')
      const type=j<2||j>=6?0:face%2?1:2
      const [w,h]=floor===4&&face===6&&!type?[479.5,902]:apertures[floor-2][type]
      sightlines(light,all,w/1000,h/1000,label)
      cells+=cols*rows
    }
  }
  assert.equal(cells,9626)
  assert.equal(delta,12*(96-17),'window triangle budget')
  console.log(name,'verified 256 leaves across 32 faces,',cells,'clear lattice cells, net triangles',delta)
}
