// The full download appends the same self-contained statue as the viewer.
// Check that both products agree before building the architectural LODs.
// The building's buffers precede the statue, so their indices do not change.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

export function separateStatue(doc,bytes){
  const first=doc.nodes.findIndex(node=>node.name==='首层内槽 · 释迦牟尼坐像')
  if(first<0)return
  const glb=readFileSync(new URL('../assets/buddha.glb',import.meta.url))
  const size=glb.readUInt32LE(12)
  const statue=JSON.parse(glb.toString('utf8',20,size+20))
  const data=glb.subarray(28+size)
  const start=bytes.length-data.length
  assert(start>0&&bytes.subarray(start).equals(data),'Statue geometry or textures differ from the download')
  const keys=['nodes','meshes','materials','textures','images','accessors','bufferViews']
  const base=Object.fromEntries(keys.map(key=>[key,doc[key].length-statue[key].length]))
  assert.equal(first,base.nodes)
  const level=doc.nodes.find(n=>n.name?.startsWith('L1_')&&n.children?.includes(first))
  assert(level,'Statue must belong to the first storey')
  for(const n of statue.nodes){
    if(n.children)n.children=n.children.map(i=>i+base.nodes)
    if(n.mesh!==undefined)n.mesh+=base.meshes
  }
  for(const m of statue.meshes)for(const p of m.primitives){
    p.material+=base.materials
    p.indices+=base.accessors
    for(const k of Object.keys(p.attributes))p.attributes[k]+=base.accessors
  }
  for(const m of statue.materials){
    const p=m.pbrMetallicRoughness
    for(const t of [p.baseColorTexture,p.metallicRoughnessTexture,m.normalTexture])if(t)t.index+=base.textures
  }
  for(const t of statue.textures)t.source+=base.images
  for(const a of [...statue.accessors,...statue.images])a.bufferView+=base.bufferViews
  for(const v of statue.bufferViews)v.byteOffset=(v.byteOffset||0)+start
  for(const k of keys)assert.deepEqual(doc[k].slice(base[k]),statue[k],k+' differs from the first-storey asset')
  level.children=level.children.filter(id=>id!==first)
  for(const k of keys)doc[k].length=base[k]
  doc.buffers[0].byteLength=start
}
