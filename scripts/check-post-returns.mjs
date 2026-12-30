import assert from 'node:assert/strict'
import {gunzipSync} from 'node:zlib'
import {readFileSync} from 'node:fs'
import {BufferGeometry,BufferAttribute,Vector3,InterleavedBuffer,InterleavedBufferAttribute} from 'three'
import {fitUpperCorners} from '../src/upper-corners.js'
import {fitPostReturns} from '../src/post-returns.js'
import {courses} from '../src/infill-geometry.js'

const close=(a,b)=>Math.abs(a-b)<.0001
const offsets=[2.226,2.114,2.081,1.899,1.8625,1.8245]

// A lintel crossing a column will also reach the correct height. Require
// actual bearing triangles on all three shafts in each local octant.
function bearings(g,level){
  const {r,base}=courses[level],p=g.attributes.position,idx=g.index.array
  const corner=r*(Math.SQRT2-1)
  return [corner,-offsets[level],offsets[level]].map(axis=>{
    let area=0
    for(let i=0;i<idx.length;i+=3){
      const a=idx[i],b=idx[i+1],c=idx[i+2]
      if(![a,b,c].every(j=>close(p.getY(j),base-.17)&&
        Math.hypot(p.getX(j)-axis,p.getZ(j)-r)<.25))continue
      const x=j=>p.getX(j)-p.getX(a),z=j=>p.getZ(j)-p.getZ(a)
      area+=.5*Math.abs(x(b)*z(c)-x(c)*z(b))
    }
    return area
  })
}

function verify(name){
  const buffer=gunzipSync(readFileSync(new URL('../assets/'+name+'.glb.gz',import.meta.url)))
  const size=buffer.readUInt32LE(12),doc=JSON.parse(buffer.toString('utf8',20,20+size))
  function read(id){
    const a=doc.accessors[id],v=doc.bufferViews[a.bufferView]
    const offset=buffer.byteOffset+28+size+(v.byteOffset||0)+(a.byteOffset||0)
    const Type={5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array}[a.componentType]
    const width={SCALAR:1,VEC2:2,VEC3:3,VEC4:4}[a.type]
    const stride=v.byteStride?v.byteStride/Type.BYTES_PER_ELEMENT:width
    const data=new Type(buffer.buffer,offset,a.count*stride).slice()
    return stride===width?new BufferAttribute(data,width,a.normalized):
      new InterleavedBufferAttribute(new InterleavedBuffer(data,stride),width,0,a.normalized)
  }
  const plates=[],posts=[],contacts=[]
  for(const mesh of doc.meshes)for(const f of mesh.primitives){
    if(![22,23,29].includes(f.material))continue
    const g=new BufferGeometry()
    for(const [k,v] of Object.entries({position:'POSITION',uv:'TEXCOORD_0',normal:'NORMAL',tangent:'TANGENT'})){
      g.setAttribute(k,read(f.attributes[v]))
    }
    g.setIndex(read(f.indices))
    const m=name==='overview'?doc.materials[f.material]:f.material
    fitUpperCorners(g,m)
    const {position:p,normal:n,tangent:t,uv}=g.attributes
    const original=p.clone(),idx=g.index.array.slice()
    fitPostReturns(g,m)
    assert.deepEqual(g.index.array,idx)
    if(f.material===29)contacts.push(...bearings(g,0))
    if(original.array.every((x,j)=>x===p.array[j]))continue
    const {min,max}=g.boundingBox
    const plate=f.material===23
    const level=courses.findIndex(row=>close(row.base-.17,plate?min.y:max.y))
    assert(level>=0)
    const {r,base}=courses[level]
    if(plate)plates.push(level)
    else if(f.material===22){
      posts.push(level)
      contacts.push(...bearings(g,level))
    }else assert.equal(name,'overview')
    if(plate){
      const width=(max.x-r*(Math.SQRT2-1))*Math.cos(Math.PI/8)*2+.37*Math.sin(Math.PI/8)
      assert(close(min.x,-max.x))
      assert(Math.abs(width-[1.55,0,1.35,1.18,1.22][level])<.01,'diagonal span')
      for(const hand of [-1,1]){
        const root=[]
        for(let j=0;j<p.count;j++){
          if(!close(p.getY(j),base-.167)||hand*p.getX(j)<0)continue
          const gap=(hand*p.getX(j)-r*(Math.SQRT2-1)+p.getZ(j)-r)*Math.SQRT1_2-.185
          if(gap<.01)root.push(gap)
        }
        assert(close(Math.max(...root),0)&&close(Math.min(...root),-.002*Math.SQRT1_2),'45 degree joint')
      }
    }
    for(let j=0;j<p.count;j++){
      if(plate)assert.equal(p.getY(j),original.getY(j))
      else{
        assert.equal(p.getX(j),original.getX(j))
        assert.equal(p.getZ(j),original.getZ(j))
        if(p.getY(j)!==original.getY(j)){
          const h=base-.17-original.getY(j)
          if(f.material===22){
            // The contact ring below the upper landing survives in both
            // models. Collapsing it into the seat now crosses the lintel.
            const scale=[0,0,1.24,1.16,1.17,1.25][level]
            assert(h>0&&h<.1501)
            assert(close(p.getY(j),base-.17-h*scale),'incorrect roll under the post top')
          }else if(name==='overview'&&close(h,.006))assert(close(p.getY(j),base-.17))
          else assert(h>0&&h<.1501&&p.getY(j)<original.getY(j))
        }
      }
      const normal=new Vector3().fromBufferAttribute(n,j),tangent=new Vector3().fromBufferAttribute(t,j)
      assert(Math.abs(normal.length()-1)<.001&&Math.abs(tangent.length()-1)<.001&&Math.abs(normal.dot(tangent))<.001,'tangent frame')
    }
    for(let i=0;i<idx.length;i+=3){
      const [a,b,c]=idx.subarray(i,i+3)
      function face(attr){
        const point=j=>new Vector3().fromBufferAttribute(attr,j)
        return point(b).sub(point(a)).cross(point(c).sub(point(a)))
      }
      assert(face(p).dot(face(original))>0,'inverted or collapsed face')
      if(plate){
        const x=j=>uv.getX(j)-uv.getX(a),y=j=>uv.getY(j)-uv.getY(a)
        const density=Math.abs(x(b)*y(c)-y(b)*x(c))/face(p).length()
        assert(density>.15&&density<.45,'stretched plate UV')
      }
    }
    const once=p.array.slice()
    fitPostReturns(g,doc.materials[f.material].name)
    assert.deepEqual(p.array,once)
  }
  assert.deepEqual(plates,[0,2,3,4])
  assert.deepEqual(posts,[2,3,4,5])
  assert.equal(contacts.length,15)
  assert(contacts.every(area=>area>.01),'missing column contact '+contacts)
  console.log(name,'minimum flat post top in square metres',Math.min(...contacts))
  console.log(name,'verified four pairs of plate ends and four post profiles per octant, unchanged index buffers')
}
for(const name of ['overview','yingxian'])verify(name)
