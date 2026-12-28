import {gunzipSync} from 'fflate'

import {gzip,streamBuffer} from './stream-buffer.js'

export async function unpack(path,signal,onBytes){
  const response=await fetch(path,{signal})
  if(!response.ok)throw Error('无法读取模型 '+response.status)
  // Content-Length is the encoded size. After HTTP decompression the
  // stream may be larger, so only report a ratio for an identity response.
  const total=response.headers?.get('content-encoding')?0:Number(response.headers?.get('content-length'))||0
  let buffer
  if(response.body&&typeof DecompressionStream==='function'){
    buffer=await streamBuffer(response.body,signal,onBytes&&((n)=>onBytes(n,total)))
  }else{
    buffer=await response.arrayBuffer()
    onBytes?.(buffer.byteLength,total)
    const bytes=new Uint8Array(buffer)
    if(gzip(bytes)){
      const raw=gunzipSync(bytes)
      buffer=raw.byteLength===raw.buffer.byteLength?raw.buffer:raw.slice().buffer
    }
  }
  if(buffer.byteLength<8)throw Error('模型数据不完整')
  return buffer
}
