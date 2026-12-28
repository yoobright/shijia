// A CDN may already have decoded the .gz file via Content-Encoding. Inspect
// the actual bytes, even when the gzip signature straddles two packets.
export const gzip=(first,next)=>first[0]===31&&(first[1]??next?.[0])===139

export async function streamBuffer(body,signal,progress){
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
