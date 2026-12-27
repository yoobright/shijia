import {gunzipSync} from 'fflate'

// A CDN may already have decoded the .gz file via Content-Encoding. Inspect
// the actual bytes, even when the gzip signature straddles two packets.
const gzip=(first,next)=>first[0]===31&&(first[1]??next?.[0])===139

async function streamBuffer(body,signal,progress){
  const reader=body.getReader(),head=[]
  try{
    let size=0
    while(size<2){
      const {done,value}=await reader.read()
      if(done)throw Error('模型数据不完整')
      if(value.length)head.push(value)
      size+=value.length
    }
  }finally{reader.releaseLock()}
  // Replay just the prefix and let the remaining network stream flow with
  // backpressure. No second, full-size compressed ArrayBuffer or Blob.
  let received=0
  function send(chunk,controller){
    if(progress)progress(received+=chunk.byteLength)
    controller.enqueue(chunk)
  }
  let stream=body.pipeThrough(new TransformStream({
    start(controller){for(const chunk of head)send(chunk,controller)},
    transform:progress?send:undefined
  }),{signal})
  if(gzip(...head))stream=stream.pipeThrough(new DecompressionStream('gzip'),{signal})
  return new Response(stream).arrayBuffer()
}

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
