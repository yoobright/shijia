// Exercise the real overview and GLTFLoader. Replace only raster decoding
// so this regression test can also run in Node without a GPU or DOM.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {createHash} from 'node:crypto'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
import {embeddedJPEG} from '../src/embedded.js'

const bytes=gunzipSync(readFileSync(new URL('../assets/overview.glb.gz',import.meta.url)))
const glb=bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength)
globalThis.self=globalThis
const fetchResource=globalThis.fetch
let fetches=0
globalThis.fetch=(...args)=>{fetches++;return fetchResource(...args)}
async function parse(fast,glb){
  const calls=[]
  let release
  const gate=fast?new Promise(r=>{release=r}):Promise.resolve()
  globalThis.createImageBitmap=async(blob,options)=>{
    calls.push(blob)
    await gate
    const hash=createHash('sha256').update(new Uint8Array(await blob.arrayBuffer())).digest('hex')
    return {hash,conversion:options.colorSpaceConversion}
  }
  const loader=new GLTFLoader()
  const ready=fast?embeddedJPEG(loader):null
  const {scene}=await loader.parseAsync(glb,'')
  if(fast){
    release()
    await ready()
  }
  const bindings=[]
  scene.traverse(node=>{
    if(!node.isMesh)return
    for(const [slot,t] of Object.entries(node.material)){
      if(!t?.isTexture)continue
      assert(t.image?.hash,'Missing '+slot+' on '+node.material.name)
      bindings.push([node.material.name,slot,t.image.hash,t.image.conversion,t.colorSpace,
        t.flipY,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.generateMipmaps,t.channel])
    }
  })
  return {count:calls.length,bindings}
}
const statue=readFileSync(new URL('../assets/buddha.glb',import.meta.url))
for(const model of [glb,statue.buffer.slice(statue.byteOffset,statue.byteOffset+statue.byteLength)]){
  const standard=await parse(false,model)
  assert(standard.count>0 && standard.bindings.length>0)
  fetches=0
  const direct=await parse(true,model)
  assert.equal(fetches,0)
  assert.deepEqual(direct,standard)
  console.log('Matched',direct.count,'images and',direct.bindings.length,'texture bindings with zero blob fetches')
}
