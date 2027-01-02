// Physical doorway coverage independent of browser lighting. Compare with
// the full GLB along the axis from both courts and just off the axis.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {BufferGeometry,BufferAttribute,DoubleSide,Mesh,Raycaster,Vector3} from 'three'
import {seatOutline} from '../src/seat-outline.js'
import {chamberLight} from '../src/chamber.js'

const glb=readFileSync(new URL('../assets/buddha.glb',import.meta.url))
const end=20+glb.readUInt32LE(12),doc=JSON.parse(glb.subarray(20,end))
function attribute(k){
  const a=doc.accessors[k],view=doc.bufferViews[a.bufferView]
  assert(!view.byteStride)
  const Format=a.componentType===5126?Float32Array:Uint16Array
  const width=a.type==='VEC3'?3:1
  return new BufferAttribute(new Format(glb.buffer,glb.byteOffset+end+8+
    (view.byteOffset||0)+(a.byteOffset||0),a.count*width),width)
}
const original=doc.meshes.flatMap(m=>m.primitives.map(f=>{
  const g=new BufferGeometry()
  g.setAttribute('position',attribute(f.attributes.POSITION))
  g.setIndex(attribute(f.indices))
  const mesh=new Mesh(g)
  mesh.material.side=DoubleSide
  mesh.position.fromArray(doc.nodes[0].translation)
  mesh.updateMatrixWorld()
  return mesh
}))
const proxy=seatOutline()
proxy.updateMatrixWorld()
assert.equal(proxy.visible,false)
assert.equal(proxy.receiveShadow,true)
assert(proxy.geometry.index.count<=2100)
// A near-horizontal side normal blended into the bottom of the figure
// produced a bright stripe across the north doorway. Check winding on
// both shells and keep their end faces optically separate from the sides.
const {index,attributes:{position,normal}}=proxy.geometry
const caps=new Map(),a=new Vector3(),b=new Vector3(),c=new Vector3()
for(let i=0;i<index.count;i+=3){
  const tri=[index.getX(i),index.getX(i+1),index.getX(i+2)]
  a.fromBufferAttribute(position,tri[0])
  b.fromBufferAttribute(position,tri[1])
  c.fromBufferAttribute(position,tri[2])
  if(a.y!==b.y||a.y!==c.y)continue
  const sign=Math.sign(b.sub(a).cross(c.sub(a)).y)
  assert(sign!==0,'degenerate cap at '+a.y)
  for(const j of tri)assert(normal.getY(j)*sign>.9999,
    'doorway cap normal shared with a side or folded at '+a.y)
  const counts=caps.get(a.y)||[0,0]
  counts[sign===1?1:0]++
  caps.set(a.y,counts)
}
// Seat bottom, shared level of seat top and figure bottom, figure top.
assert.deepEqual([...caps].sort(([x],[y])=>x-y).map(([,v])=>v),[[6,0],[10,6],[0,10]])
const chamber=chamberLight()
chamber.register(proxy.material)
chamber.expose({position:new Vector3(0,7,30)},false,true)
assert(proxy.material.color.r<.01)
const ray=new Raycaster()
let rays=0
for(const sign of [-1,1])for(const deg of [-10,-5,0,5,10]){
  const s=sign*Math.sin(deg*Math.PI/180),c=sign*Math.cos(deg*Math.PI/180)
  for(let i=-3;i<=3;i++)for(const h of [.09,.23,.44,.73,1.05,1.44,1.77,2.08,2.5,2.82,3.18]){
    ray.set(new Vector3(s*30+i*.36,3.635+h,c*30),new Vector3(-s,0,-c))
    const a=ray.intersectObjects(original)[0],b=ray.intersectObject(proxy)[0]
    assert(a&&b&&Math.abs(a.distance-b.distance)<1.1,'lost axial cover '+[sign,deg,i,h])
    rays++
  }
  ray.set(new Vector3(s*30+4,4.5,c*30),new Vector3(-s,0,-c))
  assert(!ray.intersectObject(proxy).length)
}
console.log('Seat coverage',rays,'axial rays, 10 outside rays,',proxy.geometry.index.count/3,'triangles')


// Cross the projected model with horizontal lines in the two outer views.
// A central ray can still hit a waist when both lateral shoulders disappear.
function envelope(objects,angle,distance,eye){
  const s=Math.sin(angle),c=Math.cos(angle)
  const edges=Array.from({length:203},()=>[Infinity,-Infinity])
  const v=new Vector3()
  for(const o of objects){
    const g=o.geometry
    const p=Array.from({length:g.attributes.position.count},(_,i)=>{
      v.fromBufferAttribute(g.attributes.position,i).applyMatrix4(o.matrixWorld)
      const k=distance/(distance-s*v.x-c*v.z)
      return [(c*v.x-s*v.z)*k,(v.y-eye)*k+eye-3.635]
    })
    for(let k=0;k<g.index.count;k+=3){
      let a=p[g.index.getX(k+2)]
      for(let j=0;j<3;j++){
        const b=p[g.index.getX(k+j)]
        const lo=Math.max(0,Math.ceil(20*Math.min(a[1],b[1])-.5))
        const hi=Math.min(edges.length,Math.ceil(20*Math.max(a[1],b[1])-.5))
        for(let h=lo;h<hi;h++){
          const x=a[0]+(b[0]-a[0])*((h+.5)/20-a[1])/(b[1]-a[1])
          const edge=edges[h]
          edge[0]=Math.min(edge[0],x)
          edge[1]=Math.max(edge[1],x)
        }
        a=b
      }
    }
  }
  return edges
}
let weakest=1,edgeError=0,worst=0
for(const [distance,eye] of [[46,5.2],[32,7]])for(const axial of [0,180])for(const deg of [-13,-7,0,7,13]){
  const a=(axial+deg)*Math.PI/180
  const fine=envelope(original,a,distance,eye),coarse=envelope([proxy],a,distance,eye)
  let intersection=0,union=0
  const dif=[]
  for(let j=0;j<fine.length;j++){
    const [f0,f1]=fine[j],[c0,c1]=coarse[j]
    assert(Number.isFinite(f0+c0),'axial opening at '+[axial,deg,distance,j])
    intersection+=Math.max(0,Math.min(f1,c1)-Math.max(f0,c0))
    union+=Math.max(f1,c1)-Math.min(f0,c0)
    dif.push(Math.abs(f1-c1),Math.abs(f0-c0))
  }
  dif.sort((x,y)=>x-y)
  const ratio=intersection/union
  weakest=Math.min(weakest,ratio)
  edgeError=Math.max(edgeError,dif[Math.floor(dif.length*.95)])
  worst=Math.max(worst,...dif)
}
console.log('Doorway silhouette, 20 positions',weakest,edgeError,worst)
// Ten directions, two approaches and a second set of vertical samples
// offset from the depth rays. One row here spans 50 mm at the tower axis.
assert(weakest>.975&&edgeError<.16&&worst<.60,
  'Shoulders or knees change contour during sculpture streaming')
