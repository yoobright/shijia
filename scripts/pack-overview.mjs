import {readFileSync} from 'node:fs'
import {gunzipSync,deflateRawSync} from 'node:zlib'
import {initSync,gzip} from 'libdeflate-wasm'
import {restoreOverview} from '../src/transport.js'

// Build-time encoder only. The browser still reads an ordinary gzip stream.
initSync(readFileSync(new URL(import.meta.resolve('libdeflate-wasm/libdeflate.wasm'))))

// A carved edge often has one position and several normals. Intern
// identical bit patterns without welding a single vertex. Depending on
// the attribute, the repeating item can be a vector or one coordinate.
// Try the two orders that favour runs of equal values or nearby indices.
function palettes(src,stride,componentType,offer){
  // Treat each four-byte RGBA vertex colour as one word, including
  // its alpha. No colour-space conversion or vertex welding is involved.
  const unit=componentType===5126||componentType===5121?4:componentType===5122?2:0
  if(!unit||stride%4||stride<unit)return
  for(const width of unit===4&&stride>unit?[stride,unit]:[stride]){
    const size=src.length/width
    const limit=Math.min(65535,Math.floor((src.length-4-2*size)/width))
    if(limit<1)continue
    const ids=new Uint16Array(size),lookup=new Map(),first=[]
    for(let i=0;i<size;i++){
      const at=i*width
      const key=width===4?src.readUInt32LE(at):src.toString('latin1',at,at+width)
      let id=lookup.get(key)
      if(id===undefined){
        id=lookup.size
        if(id===limit)break
        lookup.set(key,id)
        first.push(at)
      }
      ids[i]=id
    }
    const entries=lookup.size
    if(entries>=limit)continue
    const bytes=entries*width
    const out=Buffer.alloc(4+bytes+2*size)
    out.writeUInt16LE(entries)
    out[2]=width
    const codes=new Uint16Array(entries)
    const lanes=stride/width
    const order=first.map((_,i)=>i)
    // The lexical order of the byte strings starts with the least
    // significant byte. Also try grouping similar vector components,
    // once from each end. Decoding is independent of palette order.
    const numeric=width>4&&entries>12
    for(const sorted of numeric?[0,1,2,3]:[0,1]){
      if(sorted>=2){
        order.sort((a,b)=>{
          for(let k=0;k<width;k+=unit){
            const t=sorted===2?k:width-unit-k
            const cmp=src.readUIntLE(first[a]+t,unit)-src.readUIntLE(first[b]+t,unit)
            if(cmp)return cmp
          }
          return 0
        })
      }else if(sorted){
        const keys=Array.from(lookup.keys())
        order.sort((a,b)=>keys[a]<keys[b]?-1:keys[a]>keys[b]?1:0)
      }
      const table=Buffer.allocUnsafe(bytes)
      for(let i=0;i<entries;i++){
        const k=order[i]
        codes[k]=i
        src.copy(table,i*width,first[k],first[k]+width)
      }
      // Transpose the dictionary to keep exponents together. Only the
      // build measures both predictors. The worker reads a two-bit tag.
      const raw=Buffer.allocUnsafe(bytes),delta=Buffer.allocUnsafe(bytes)
      let previous=0
      for(let i=0;i<bytes;i+=unit){
        const value=table.readUIntLE(i,unit)
        for(let j=0;j<unit;j++){
          const k=(i%width+j)*entries+Math.floor(i/width)
          raw[k]=table[i+j]
          delta[k]=(value-previous)>>>(j*8)
        }
        previous=value
      }
      const differences=deflateRawSync(delta,{level:5}).length<deflateRawSync(raw,{level:5}).length
      const encoded=differences?delta:raw
      encoded.copy(out,4)
      // In source order the next index is usually adjacent. Sorted
      // tables instead favour literal runs, especially on cut normals.
      for(const predict of [false,true]){
        out[3]=(predict?1:0)+(differences?unit:0)
        let k=bytes+4
        for(let j=0;j<lanes;j++){
          previous=0
          const span=size/lanes
          for(let i=j;i<size;i+=lanes){
            const id=codes[ids[i]],v=predict?id-previous:id
            out[k]=v
            out[k+span]=v>>>8
            k++
            previous=id
          }
          k+=span
        }
        offer(out)
      }
    }
  }
}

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
    if(!block?.target||block.byteLength<172)continue
    const n=block.byteLength,start=binary+(block.byteOffset??0),stride=n/count
    if(!Number.isInteger(stride)||stride>16)continue
    // The normal vectors use six bytes plus two bytes of padding.
    // Preserve the padding exactly. Skip a partial interleaved range.
    if(block.byteStride&&block.byteStride!==stride)continue
    const src=glb.subarray(start,start+n)
    // Some storeys have identical UVs and indices. Others repeat the
    // same topology with a few changed coordinates. Gzip cannot refer
    // across the distance between them. Encode their XOR against the
    // earlier raw bytes when it beats the local predictor.
    const key=componentType+'-'+type+'-'+n
    if(!siblings.has(key))siblings.set(key,[])
    const related=siblings.get(key)
    // An identical view is always cheaper to copy. Mark it before
    // building dictionaries, even if this view has a tiny palette.
    let best=Infinity,choice=0
    for(let mode=0;mode<6;mode++){
      const out=Buffer.allocUnsafe(n)
      let k=0
      const group=mode&1?stride:1
      for(let j=0;j<group;j++)for(let i=j;i<n;i+=group){
        const prior=i>=stride?src[i-stride]:0
        out[k++]=mode&4?src[i]^prior:mode&2?src[i]-prior:src[i]
      }
      const cost=deflateRawSync(out,{level:5}).length
      if(cost+(mode?14:0)<best){
        best=cost
        choice=mode
        if(mode)out.copy(file,start)
      }
    }
    let reference=0,copy=false
    for(let j=related.length-1;j>=0;j--){
      const at=related[j]
      if(at+n>start)continue
      const prev=glb.subarray(at,at+n)
      if(src.equals(prev)){
        file.fill(0,start,start+n)
        best=0
        copy=at<0x40000000
        reference=at
        break
      }
      if(j<related.length-7)continue
      const delta=Buffer.allocUnsafe(n)
      for(let k=0;k<n;k++)delta[k]=src[k]^prev[k]
      const cost=deflateRawSync(delta,{level:5}).length
      if(cost+32<best){
        best=cost
        reference=at
        delta.copy(file,start)
      }
    }
    if(start<0x80000000)related.push(start)
    if(best>128&&!(start&3))palettes(src,stride,componentType,out=>{
      const cost=deflateRawSync(out,{level:5}).length+Math.ceil((n-out.length)/900)
      if(cost+12<best){
        choice=8
        best=cost
        reference=0
        out.copy(file,start)
        file.fill(0,start+out.length,start+n)
      }
    })
    if(!reference&&!choice)continue
    const entry=Buffer.alloc(12)
    entry.writeUInt32LE(start)
    entry.writeUInt32LE(n,4)
    if(reference)entry.writeUInt32LE((copy?0x40000000:0x80000000)+reference,8)
    else{
      entry.writeUInt16LE(stride,8)
      entry.writeUInt16LE(choice,10)
    }
    table.push(entry)
  }
  const packed=Buffer.concat([file,...table])
  const result=Buffer.from(gzip(packed,11))
  // Verify the shipping bytes, including compression and the filter table.
  const decoded=gunzipSync(result)
  const restored=restoreOverview(decoded.buffer.slice(decoded.byteOffset,decoded.byteOffset+decoded.length))
  if(!Buffer.from(restored,0,glb.length).equals(glb))throw Error('Overview round-trip mismatch')
  return result
}
