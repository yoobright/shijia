import {gzipSync,deflateRawSync} from 'node:zlib'
import {restoreOverview} from '../src/transport.js'

// Evaluate predictors separately for every attribute. Colour, tangent,
// position and index streams do not all benefit from the same filter.
export function packOverview(glb,json){
  const file=Buffer.from(glb),table=[],visited=new Set()
  const binary=28+file.readUInt32LE(12)
  for(const {bufferView:id,count} of json.accessors){
    if(visited.has(id)||!count)continue
    visited.add(id)
    const block=json.bufferViews[id]
    if(!block?.target||block.byteStride||block.byteLength<768)continue
    const n=block.byteLength,start=binary+block.byteOffset,stride=n/count
    if(!Number.isInteger(stride)||stride>16)continue
    const src=glb.subarray(start,start+n)
    let best=Infinity,choice=0
    for(let mode=0;mode<6;mode++){
      const out=Buffer.allocUnsafe(n)
      let k=0
      const group=mode&1?stride:1
      for(let j=0;j<group;j++)for(let i=j;i<n;i+=group){
        const prior=i>=stride?src[i-stride]:0
        out[k++]=mode&4?src[i]^prior:mode&2?src[i]-prior:src[i]
      }
      const cost=deflateRawSync(out,{level:2}).length
      if(cost+(mode?32:0)<best){
        best=cost
        choice=mode
        if(mode)out.copy(file,start)
      }
    }
    if(!choice)continue
    const entry=Buffer.alloc(12)
    entry.writeUInt32LE(start)
    entry.writeUInt32LE(n,4)
    entry.writeUInt16LE(stride,8)
    entry.writeUInt16LE(choice,10)
    table.push(entry)
  }
  const packed=Buffer.concat([file,...table])
  const result=gzipSync(packed,{level:9})
  const restored=restoreOverview(packed.buffer.slice(packed.byteOffset,packed.byteOffset+packed.length))
  if(!Buffer.from(restored,0,glb.length).equals(glb))throw Error('Overview round-trip mismatch')
  return result
}
