import {streamBuffer} from './stream-buffer.js'
import {restoreOverview} from './transport.js'

// The HTML starts this job in place of the preload, before the renderer
// bundle is parsed. No second fetch or structured clone of the tower.
self.onmessage=async({data:path})=>{
  try{
    const res=await fetch(path)
    if(!res.ok||!res.body)throw Error('overview')
    const total=res.headers.get('content-encoding')?0:Number(res.headers.get('content-length'))||0
    let bytes=0,last=0
    const buffer=await streamBuffer(res.body,undefined,n=>{
      bytes=n
      if(n-last>=131072){last=n;self.postMessage([n,total])}
    })
    if(path.includes('.pack.gz'))restoreOverview(buffer)
    self.postMessage([bytes,total])
    self.postMessage(buffer,[buffer])
  }catch{self.postMessage(null)}
}
