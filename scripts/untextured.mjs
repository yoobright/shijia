// Preserve the original node and material layout without requiring a DOM.
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'

export async function untextured(name='yingxian'){
  const buf=gunzipSync(readFileSync(new URL('../assets/'+name+'.glb.gz',import.meta.url)))
  const n=buf.readUInt32LE(12)
  const doc=JSON.parse(buf.toString('utf8',20,n+20))
  for(const m of doc.materials){
    delete m.normalTexture
    delete m.emissiveTexture
    delete m.occlusionTexture
    delete m.pbrMetallicRoughness?.baseColorTexture
    delete m.pbrMetallicRoughness?.metallicRoughnessTexture
  }
  const json=Buffer.from(JSON.stringify(doc))
  if(json.length>n)throw Error('GLB JSON overflow')
  buf.fill(32,20,n+20)
  json.copy(buf,20)
  const loader=new GLTFLoader()
  const {scene}=await loader.parseAsync(buf.buffer.slice(buf.byteOffset,buf.byteOffset+buf.length),'')
  return scene
}
