import {gunzipSync} from 'fflate'

// A CDN may already have decoded the .gz file via Content-Encoding. Inspect
// the actual bytes, even when the gzip signature straddles two packets.
const gzip=(first,next)=>first[0]===31&&(first[1]??next?.[0])===139

async function streamBuffer(body,signal){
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
  let stream=body.pipeThrough(new TransformStream({
    start(controller){for(const chunk of head)controller.enqueue(chunk)}
  }),{signal})
  if(gzip(...head))stream=stream.pipeThrough(new DecompressionStream('gzip'),{signal})
  return new Response(stream).arrayBuffer()
}

export async function unpack(path,signal){
  const response=await fetch(path,{signal})
  if(!response.ok)throw Error('无法读取模型 '+response.status)
  let buffer
  if(response.body&&typeof DecompressionStream==='function'){
    buffer=await streamBuffer(response.body,signal)
  }else{
    buffer=await response.arrayBuffer()
    const bytes=new Uint8Array(buffer)
    if(gzip(bytes)){
      const raw=gunzipSync(bytes)
      buffer=raw.byteLength===raw.buffer.byteLength?raw.buffer:raw.slice().buffer
    }
  }
  if(buffer.byteLength<8)throw Error('模型数据不完整')
  return buffer
}
