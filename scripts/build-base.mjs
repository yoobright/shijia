// Generate one permanent set of scene nodes, with the URLs of their optional
// high-resolution buffers and textures embedded in the scene manifest.
import {buildStream} from './build-stream.mjs'
import {execFileSync} from 'node:child_process'
import {createHash} from 'node:crypto'
import {copyFileSync,mkdirSync,mkdtempSync,readFileSync,unlinkSync,rmdirSync} from 'node:fs'
import {join} from 'node:path'
import {tmpdir} from 'node:os'
import {fileURLToPath} from 'node:url'

export function attach(master,seed,out){
  const stream=buildStream(master,seed,out)
  const input=readFileSync(seed),size=input.readUInt32LE(12)
  const doc=JSON.parse(input.toString('utf8',20,20+size))
  doc.asset.generator='佛宫寺释迦塔 · 分层构件 21'
  doc.scenes[0].extras.stream=stream
  // Keep the three courses on each of the six eaves independent. Use
  // the original V coordinate to identify the strip, not the merged node order.
  stream.murals={}
  mkdirSync(join(out,'assets/murals'),{recursive:true})
  for(const m of doc.meshes)for(const p of m.primitives){
    if(doc.materials[p.material].extras.surface==='mural'){
      const a=doc.accessors[p.attributes.TEXCOORD_0],v=doc.bufferViews[a.bufferView]
      const first=size+28+v.byteOffset
      let y=1
      for(let i=0;i<a.count;i++)y=Math.min(y,input.readFloatLE(first+8*i+4))
      const row=Math.floor(y*4096/212),slots={}
      if(!(row>=0&&row<18)||p.extras.chunk)throw Error('Unexpected mural row')
      for(const [slot,kind] of Object.entries({map:'color',normalMap:'normal',roughnessMap:'roughness'})){
        const file='t'+String(row).padStart(2,'0')+'-'+kind+'.jpg'
        const src=fileURLToPath(new URL('../assets/murals/'+file,import.meta.url))
        const hash=createHash('sha256').update(readFileSync(src)).digest('hex').slice(0,12)
        copyFileSync(src,join(out,'assets/murals',file))
        slots[slot]='assets/murals/'+file+'?v='+hash
      }
      slots.metalnessMap=slots.roughnessMap
      stream.murals[p.extras.sid]={row,slots}
    }
    delete p.extras.sources
    p.extras.mat=p.material
  }
  if(new Set(Object.values(stream.murals).map(m=>m.row)).size!==18)throw Error('Missing mural')
  const json=Buffer.from(JSON.stringify(doc)),length=(json.length+3)&~3
  const header=Buffer.alloc(20+length,32)
  input.copy(header,0,0,20)
  header.writeUInt32LE(input.length+length-size,8)
  header.writeUInt32LE(length,12)
  json.copy(header,20)
  console.log('Component groups',Object.keys(stream.chunks).length,'materials',Object.keys(stream.textures).length)
  return Buffer.concat([header,input.subarray(20+size)])
}
export function buildBase(master,mips,out){
  const work=mkdtempSync(join(tmpdir(),'yingxian-')),seed=join(work,'seed.glb')
  try{
    execFileSync(process.execPath,[fileURLToPath(new URL('./build-overview.mjs',import.meta.url)),master,mips,seed,'--stream'])
    return attach(master,seed,out)
  }finally{
    try{unlinkSync(seed)}catch(e){if(e.code!=='ENOENT')throw e}
    rmdirSync(work)
  }
}
