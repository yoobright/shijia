import {gzipSync,deflateRawSync} from 'node:zlib'
import {restoreOverview} from '../src/transport.js'

// Evaluate predictors separately for every attribute. Colour, tangent,
// position and index streams do not all benefit from the same filter.
export function packOverview(glb,json){
  const file=Buffer.from(glb),table=[],visited=new Set(),siblings=new Map()
  const binary=28+file.readUInt32LE(12)
  // Process by byte offset. A sibling reference must always point to a
  // completed, non-overlapping view, even if the accessors are reordered.
  const offset=a=>json.bufferViews[a.bufferView]?.byteOffset??0
  const ordered=[...json.accessors].sort((a,b)=>offset(a)-offset(b))
  for(const {bufferView:id,count,componentType,type} of ordered){
    if(visited.has(id)||!count)continue
    visited.add(id)
    const block=json.bufferViews[id]
    if(!block?.target||block.byteStride||block.byteLength<768)continue
    const n=block.byteLength,start=binary+(block.byteOffset??0),stride=n/count
    if(!Number.isInteger(stride)||stride>16)continue
    const src=glb.subarray(start,start+n)
    // Some storeys have identical UVs and indices. Others repeat the
    // same topology with a few changed coordinates. Gzip cannot refer
    // across the distance between them. Encode their XOR against the
    // earlier raw bytes when it beats the local predictor.
    const key=componentType+'-'+type+'-'+n
    if(!siblings.has(key))siblings.set(key,[])
    const related=siblings.get(key)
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
    let reference=0
    for(let j=related.length-1;j>=0;j--){
      const at=related[j]
      if(at+n>start)continue
      const prev=glb.subarray(at,at+n)
      if(src.equals(prev)){
        file.fill(0,start,start+n)
        reference=at
        break
      }
      if(j<related.length-4)continue
      const delta=Buffer.allocUnsafe(n)
      for(let k=0;k<n;k++)delta[k]=src[k]^prev[k]
      const cost=deflateRawSync(delta,{level:2}).length
      if(cost+32<best){
        best=cost
        reference=at
        delta.copy(file,start)
      }
    }
    if(start<0x80000000)related.push(start)
    if(!reference&&!choice)continue
    const entry=Buffer.alloc(12)
    entry.writeUInt32LE(start)
    entry.writeUInt32LE(n,4)
    if(reference)entry.writeUInt32LE(0x80000000+reference,8)
    else{
      entry.writeUInt16LE(stride,8)
      entry.writeUInt16LE(choice,10)
    }
    table.push(entry)
  }
  const packed=Buffer.concat([file,...table])
  const result=gzipSync(packed,{level:9})
  const restored=restoreOverview(packed.buffer.slice(packed.byteOffset,packed.byteOffset+packed.length))
  if(!Buffer.from(restored,0,glb.length).equals(glb))throw Error('Overview round-trip mismatch')
  return result
}
