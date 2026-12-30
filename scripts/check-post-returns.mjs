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

// Test the installed stock, including the overview which batches
// the first two roofs. Pair every oriented edge geometrically because
// vertices at the arrises belong to different UV charts.
function checkLap(g,levels){
  const {position:p,normal:n}=g.attributes
  const idx=g.index.array,edges=new Set()
  const extension=[.765,.26896,.652,.562,.584,.50327]
  const count=new Set()
  for(let l=0;l<courses.length;l++){
    const {r,base}=courses[l],mid=r*(Math.SQRT2-1)
    const xs=[[],[]],lap=[0,0]
    for(let i=0;i<idx.length;i+=3){
      const tri=idx.subarray(i,i+3)
      if(!tri.every(k=>p.getY(k)<=base+.00001&&p.getY(k)>=base-.17001))continue
      count.add(i)
      const a=tri[0],b=tri[1],c=tri[2]
      for(const j of tri){
        const z=p.getZ(j)-r,y=p.getY(j)-base
        assert(Math.abs(z)<=.18501&&close(Math.round(y/.085)*.085,y),'not a half lap')
        if(close(Math.abs(z),.185))xs[+(z>0)].push(p.getX(j))
      }
      if(tri.every(j=>close(p.getY(j),base-.085))){
        const dx=k=>p.getX(k)-p.getX(a),dz=k=>p.getZ(k)-p.getZ(a)
        const d=dz(b)*dx(c)-dz(c)*dx(b)
        const side=+(p.getX(a)>0)
        assert.equal(Math.sign(d),Math.sign(n.getY(a)))
        assert.equal(Math.sign(d),side?-1:1,'mismatched end lap')
        lap[side]+=.5*Math.abs(d)
      }
      const key=j=>[p.getX(j),p.getY(j),p.getZ(j)].join(',')
      for(let j=0;j<3;j++){
        const u=key(tri[j]),v=key(tri[(j+1)%3])
        assert(u!==v&&!edges.has(u+' '+v))
        if(!edges.delete(v+' '+u))edges.add(u+' '+v)
      }
    }
    if(!xs[0].length)continue
    levels.push(l)
    const expected=l===1?.162039:.193606
    assert(lap.every(area=>Math.abs(area-expected)<.000008),'missing lap bed '+l+' '+lap)
    for(const [face,x] of xs.entries()){
      const bevel=l===5?(face?-.1258:.1258):l===4&&!face?-.032:0
      assert(close(Math.min(...x),-Math.max(...x)),'non-symmetric stock')
      assert(close(Math.max(...x)-mid,extension[l]+bevel),'wrong plate projection')
    }
    if(l!==1&&l!==5){
      const width=extension[l]*Math.cos(Math.PI/8)*2+.37*Math.sin(Math.PI/8)
      assert(Math.abs(width-[1.55,0,1.35,1.18,1.22][l])<.01,'diagonal span')
    }
  }
  assert.equal(count.size,idx.length/3)
  assert.equal(edges.size,0,'open cut')
}

function verify(name){
  const buffer=gunzipSync(readFileSync(new URL('../assets/'+name+'.glb.gz',import.meta.url)))
  const size=buffer.readUInt32LE(12),doc=JSON.parse(buffer.toString('utf8',20,20+size))
  function read(id){
    const a=doc.accessors[id],v=doc.bufferViews[a.bufferView]
    const offset=buffer.byteOffset+28+size+(v.byteOffset||0)+(a.byteOffset||0)
    const Type={5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array}[a.componentType]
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
    for(const [k,v] of Object.entries({position:'POSITION',color:'COLOR_0',uv:'TEXCOORD_0',normal:'NORMAL',tangent:'TANGENT'})){
      if(f.attributes[v]!==undefined)g.setAttribute(k,read(f.attributes[v]))
    }
    g.setIndex(read(f.indices))
    const m=name==='overview'?doc.materials[f.material]:f.material
    fitUpperCorners(g,m)
    const original=g.attributes.position.clone(),before=g.index.array.slice()
    fitPostReturns(g,m)
    const {position:p,normal:n,tangent:t,uv}=g.attributes,idx=g.index.array
    const plate=f.material===23
    if(!plate)assert.deepEqual(idx,before)
    if(f.material===29)contacts.push(...bearings(g,0))
    if(original.array.length===p.array.length&&original.array.every((x,j)=>x===p.array[j]))continue
    const {min,max}=g.boundingBox
    const level=courses.findIndex(row=>close(row.base-.17,plate?min.y:max.y))
    assert(level>=0)
    const {base}=courses[level]
    if(plate)checkLap(g,plates)
    else if(f.material===22){
      posts.push(level)
      contacts.push(...bearings(g,level))
    }else assert.equal(name,'overview')
    for(let j=0;j<p.count;j++){
      if(!plate){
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
      if(!plate)assert(face(p).dot(face(original))>0,'inverted or collapsed face')
      if(plate){
        assert(face(p).dot(new Vector3().fromBufferAttribute(n,a))>0)
        const x=j=>uv.getX(j)-uv.getX(a),y=j=>uv.getY(j)-uv.getY(a)
        const density=Math.abs(x(b)*y(c)-y(b)*x(c))/face(p).length()
        assert(density>.15&&density<.45,'stretched plate UV')
      }
    }
    const once=p.array.slice()
    fitPostReturns(g,doc.materials[f.material].name)
    assert.deepEqual(p.array,once)
  }
  assert.deepEqual(plates,[0,1,2,3,4,5])
  assert.deepEqual(posts,[2,3,4,5])
  assert.equal(contacts.length,15)
  assert(contacts.every(area=>area>.01),'missing column contact '+contacts)
  console.log(name,'minimum flat post top in square metres',Math.min(...contacts))
  console.log(name,'verified six closed lap joints and four upper post profiles per octant')
}
for(const name of ['overview','yingxian'])verify(name)
