import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {BufferAttribute,BufferGeometry,InterleavedBuffer,InterleavedBufferAttribute,Vector3} from 'three'
import {fitGallery} from '../src/gallery.js'
import {fitRailBearings} from '../src/rail-bearings.js'

const close=(a,b)=>Math.abs(a-b)<.00001
function check(g,m,id){
  const count=g.index.count,old=g.attributes.position.array.slice()
  fitRailBearings(g,m)
  if(!g.boundingBox)g.computeBoundingBox()
  const {position:p,normal:n,tangent:t,uv}=g.attributes
  const added=(g.index.count-count)/3
  assert.equal(added,0,'no duplicate supports beneath the crossed ends')
  const deck=[18.375,27.128,35.869,43.690].find(y=>Math.abs(g.boundingBox.min.y-y)<.4)
  let altered=0
  for(let i=0;i<old.length;i++)if(old[i]!==p.array[i]){
    assert.equal(i%3,1)
    const h=p.array[i]-deck
    if(id===59)assert(close(h,-.104))
    else assert(close(h,-.120)||close(h,-.087))
    altered++
  }
  assert.equal(altered,{58:48,59:36,60:0}[id])
  const at=i=>new Vector3().fromBufferAttribute(p,i)
  // All three corners must stay in the same grain island. The shader varies a cut by taking a convex
  // combination with a point inside *that* rectangle.
  function island(i){
    if(uv.getY(i)*2304<1940)return 'side'
    const u=uv.getX(i),red=u>=.687
    assert(u>(red ? .687 : 0)&&u<(red ? .982 : .687))
    return red?'cap':'beam'
  }
  for(let j=0;j<g.index.count;j+=3){
    const a=island(g.index.getX(j))
    assert.equal(island(g.index.getX(j+1)),a)
    assert.equal(island(g.index.getX(j+2)),a)
  }
  for(let j=count;j<g.index.count;j+=3){
    const [a,b,c]=g.index.array.subarray(j,j+3)
    const normal=new Vector3().fromBufferAttribute(n,a)
    const tangent=new Vector3().fromBufferAttribute(t,a)
    assert(at(b).sub(at(a)).cross(at(c).sub(at(a))).dot(normal)>1e-7)
    assert(Math.abs(tangent.dot(normal))<.001)
    const band=i=>uv.getY(i)*2304<1940
    assert(band(a)===band(b)&&band(b)===band(c))
    const U=i=>uv.getX(i)-uv.getX(a),V=i=>uv.getY(i)-uv.getY(a)
    assert(Math.abs(U(b)*V(c)-U(c)*V(b))>1e-8)
  }
  fitRailBearings(g,id)
  assert.equal(g.attributes.position,p)
  // First isolate the rail fitting above. The final cut against the
  // rehoused diagonal pair is verified in check-gallery-caps.mjs.
  fitGallery(g,m)
  return added
}

for(const name of ['overview','yingxian']){
  const glb=gunzipSync(readFileSync(new URL('../assets/'+name+'.glb.gz',import.meta.url)))
  const end=20+glb.readUInt32LE(12),doc=JSON.parse(glb.subarray(20,end))
  function read(index){
    const a=doc.accessors[index],b=doc.bufferViews[a.bufferView]
    const T=({5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array})[a.componentType]
    const width=({SCALAR:1,VEC2:2,VEC3:3,VEC4:4})[a.type]
    const stride=b.byteStride?b.byteStride/T.BYTES_PER_ELEMENT:width
    const offset=glb.byteOffset+end+8+(b.byteOffset||0)+(a.byteOffset||0)
    const array=new T(glb.buffer,offset,a.count*stride)
    if(b.byteStride)return new InterleavedBufferAttribute(new InterleavedBuffer(array,stride),width,0,a.normalized)
    return new BufferAttribute(array,width,a.normalized)
  }
  // Inspect both packed and full meshes. The UV override is for the
  // three sloping noses on the L2 corner, never part of an adjacent arm.
  let tips=0
  for(const mesh of doc.meshes)for(const f of mesh.primitives){
    if(![31,32].includes(f.material))continue
    const p=read(f.attributes.POSITION),n=read(f.attributes.NORMAL),uv=read(f.attributes.TEXCOORD_0)
    const idx=read(f.indices)
    const onCut=i=>{
      const lateral=p.getX(i)-.41421356*p.getZ(i)
      if(p.getY(i)<=21.5||p.getY(i)>=22.7||p.getZ(i)<=12||Math.abs(lateral)>=.14||
         n.getY(i)<=.50||n.getY(i)>=.67||uv.getY(i)>=.75)return 0
      assert(f.material===32&&mesh.name.startsWith('L2_'))
      const v=.875-.5774247*lateral
      assert(v>.75&&v<1)
      return 1
    }
    for(let j=0;j<idx.count;j+=3){
      const count=onCut(idx.getX(j))+onCut(idx.getX(j+1))+onCut(idx.getX(j+2))
      assert(count===0||count===3,'unsplit pith UV triangle')
      if(count)tips++
    }
  }
  assert.equal(tips,6,'three complete sloping end faces')
  let total=0
  for(const mesh of doc.meshes)for(const f of mesh.primitives){
    if(![58,59,60].includes(f.material))continue
    const g=new BufferGeometry().setIndex(read(f.indices))
    const names={POSITION:'position',NORMAL:'normal',COLOR_0:'color',TEXCOORD_0:'uv',TANGENT:'tangent'}
    for(const [k,v] of Object.entries(f.attributes))g.setAttribute(names[k],read(v))
    total+=check(g,name==='overview'?doc.materials[f.material]:f.material,f.material)
  }
  assert.equal(total,0)
  console.log(name,'balcony bearings on 4 tiers, added triangles per octant',total)
}
