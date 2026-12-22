// Builds optional component files for an already-instanced overview, before
// stripping its construction-only extras.sources. No scene is rewritten here.
import assert from 'node:assert/strict'
import {separateStatue} from './separate-statue.mjs'
import {createHash} from 'node:crypto'
import {mkdirSync,readFileSync,writeFileSync} from 'node:fs'
import {join} from 'node:path'
import {gzipSync} from 'node:zlib'

const hash=bytes=>createHash('sha256').update(bytes).digest('hex').slice(0,12)

function parse(path){
  const file=readFileSync(path),size=file.readUInt32LE(12)
  assert(file.toString('ascii',0,4)==='glTF'&&file.readUInt32LE(4)===2&&
    file.toString('ascii',16,20)==='JSON'&&file.toString('ascii',size+24,size+28)==='BIN\0')
  const doc=JSON.parse(file.toString('utf8',20,20+size))
  separateStatue(doc,file.subarray(28+size))
  function view(i){
    const v=doc.bufferViews[i],offset=size+28+(v.byteOffset||0)
    assert(!v.buffer&&offset+v.byteLength<=file.length)
    return file.subarray(offset,offset+v.byteLength)
  }
  // The measured input uses dense little-endian accessors. Refuse a changed
  // layout rather than silently packing offsets into the wrong attributes.
  function data(i,type,component,count){
    const a=doc.accessors[i],v=doc.bufferViews[a.bufferView]
    const stride=({SCALAR:1,VEC2:2,VEC3:3,VEC4:4})[type]*({5121:1,5123:2,5125:4,5126:4})[component]
    assert(a.type===type&&a.componentType===component&&a.count===count&&!a.sparse)
    assert(!!a.normalized===(component===5121)&&(!v.byteStride||v.byteStride===stride))
    const start=a.byteOffset||0,end=start+stride*count
    assert(end<=v.byteLength)
    return view(a.bufferView).subarray(start,end)
  }
  return {doc,view,data}
}

const layout=[
  ['POSITION','VEC3',5126],['NORMAL','VEC3',5126],['TEXCOORD_0','VEC2',5126],
  ['COLOR_0','VEC4',5121],['TANGENT','VEC4',5126]
]

// YXP1, little endian. Each record starts with u32 sid, vertex count, index
// count and flags. Then tightly packed position, normal, UV, normalized RGBA8,
// optional tangent (bit 0) and u16 or u32 (bit 1) indices. All float data is
// copied verbatim, retaining UV seams and per-corner frames in source order.
function record(original,byIndex,primitive){
  const {doc,data}=original
  const {sid,sources}=primitive.extras
  const rows=sources.map(id=>{
    const p=byIndex.get(id)
    assert(p&&p.material===primitive.material&&(!('mode' in p)||p.mode===4))
    const a=doc.accessors[p.indices]
    assert(a.count%3===0&&(a.componentType===5123||a.componentType===5125))
    return {p,a,n:doc.accessors[p.attributes.POSITION].count}
  })
  const tangent=rows[0].p.attributes.TANGENT!==undefined
  const vertices=rows.reduce((sum,r)=>sum+r.n,0)
  const count=rows.reduce((sum,r)=>sum+r.a.count,0)
  const wide=vertices>65535
  const head=Buffer.alloc(16)
  head.writeUInt32LE(sid,0);head.writeUInt32LE(vertices,4)
  head.writeUInt32LE(count,8);head.writeUInt32LE((tangent?1:0)|(wide?2:0),12)
  const parts=[head]
  for(const [key,type,component] of layout){
    if(key==='TANGENT'&&!tangent)continue
    for(const {p,n} of rows)parts.push(data(p.attributes[key],type,component,n))
  }
  const bytes=count*(wide?4:2)
  const indices=Buffer.alloc((bytes+3)&~3)
  let at=0,base=0
  for(const {p,a,n} of rows){
    assert(Object.keys(p.attributes).length===(tangent?5:4))
    const raw=data(p.indices,'SCALAR',a.componentType,a.count)
    for(let i=0;i<a.count;i++){
      const local=a.componentType===5123?raw.readUInt16LE(i*2):raw.readUInt32LE(i*4)
      assert(local<n)
      if(wide)indices.writeUInt32LE(base+local,at++*4)
      else indices.writeUInt16LE(base+local,at++*2)
    }
    base+=n
  }
  parts.push(indices)
  return parts
}

function exportMaps(master,low,out){
  const mips=new Map(low.doc.images.map(i=>[i.name,low.view(i.bufferView)]))
  const urls=new Map(),textures={}
  const dir=join(out,'assets/details')
  mkdirSync(dir,{recursive:true})
  for(const [i,image] of master.doc.images.entries()){
    const {name}=image,bytes=master.view(image.bufferView)
    const mip=mips.get(name)
    assert(mip&&image.mimeType==='image/jpeg'&&/^[\w-]+$/.test(name))
    if(bytes.equals(mip))continue
    writeFileSync(join(dir,name+'.jpg'),bytes)
    urls.set(i,'assets/details/'+name+'.jpg?v='+hash(bytes))
  }
  for(const [id,m] of low.doc.materials.entries()){
    const pbr=m.pbrMetallicRoughness,slots={}
    assert(m.name===master.doc.materials[id].name)
    for(const [slot,tex] of Object.entries({
      map:pbr.baseColorTexture,normalMap:m.normalTexture,
      metalnessMap:pbr.metallicRoughnessTexture,roughnessMap:pbr.metallicRoughnessTexture
    })){
      if(!tex)continue
      const source=low.doc.textures[tex.index].source
      assert(low.doc.images[source].name===master.doc.images[source].name)
      if(urls.has(source))slots[slot]=urls.get(source)
    }
    if(Object.keys(slots).length)textures[id]=slots
  }
  return textures
}

export function buildStream(input,overview,out){
  const master=parse(input),low=parse(overview)
  const byIndex=new Map(master.doc.meshes.flatMap(m=>m.primitives.map(p=>[p.indices,p])))
  const buckets=new Map(),seen=new Set(),chunks={}
  for(const mesh of low.doc.meshes)for(const p of mesh.primitives){
    const {sid,sources,chunk}=p.extras
    assert(Number.isInteger(sid)&&sid>=0&&!seen.has(sid))
    seen.add(sid)
    if(chunk==='')continue
    assert(typeof chunk==='string'&&/^[\w-]+$/.test(chunk)&&Array.isArray(sources)&&sources.length)
    if(!buckets.has(chunk))buckets.set(chunk,[])
    buckets.get(chunk).push(p)
  }
  mkdirSync(join(out,'assets/parts'),{recursive:true})
  for(const [id,primitives] of buckets){
    const head=Buffer.alloc(8)
    head.write('YXP1');head.writeUInt32LE(primitives.length,4)
    const parts=[head]
    for(const p of primitives)parts.push(...record(master,byIndex,p))
    const gz=gzipSync(Buffer.concat(parts),{level:9})
    const url='assets/parts/'+id+'.'+hash(gz)+'.bin.gz'
    writeFileSync(join(out,url),gz)
    chunks[id]=url
  }
  return {chunks,textures:exportMaps(master,low,out)}
}
