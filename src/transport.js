// A table contains transposed bytes followed by two index bytes per
// item, separated into low and high lanes. Reuse one work area for all
// views. Check lengths before turning an untrusted ID into an address.
function restoreTable(bytes,start,n,stride,work){
  const count=bytes[start]+256*bytes[start+1],width=bytes[start+2],flags=bytes[start+3]
  const parts=stride/width,step=flags&~1
  const table=count*width,total=n/width
  if(n<4||!count||!stride||stride>16||width<4||width%4||stride%width||
     n%stride||(start&3)||![0,2,4].includes(step)||(step&&width%step)||4+table+2*total>n)
    throw Error('无效的模型字典')
  let k=start+4
  for(let j=0;j<width;j++)for(let i=j;i<table;i+=width)work[i]=bytes[k++]
  if(step){
    const dict=new DataView(work.buffer)
    if(step===4){
      for(let i=4;i<table;i+=4)dict.setUint32(i,dict.getUint32(i,true)+dict.getUint32(i-4,true),true)
    }else{
      for(let i=2;i<table;i+=2)dict.setUint16(i,dict.getUint16(i,true)+dict.getUint16(i-2,true),true)
    }
  }
  // Copy the index lanes once so expansion can overwrite the input.
  // A single lookup emits an entire attribute, including padding.
  work.set(bytes.subarray(k,k+total*2),table)
  const src=new Uint32Array(work.buffer,0,table/4)
  const dst=new Uint32Array(bytes.buffer,start,n/4)
  const span=total/parts,words=width/4,advance=stride/4
  for(let j=0;j<parts;j++){
    let previous=0
    const base=table+2*j*span
    for(let i=0,t=j*words;i<span;i++,t+=advance){
      const index=(previous+work[base+i]+256*work[base+i+span])&65535
      if(index>=count)throw Error('无效的模型字典索引')
      if(flags&1)previous=index
      const a=index*words
      dst[t]=src[a]
      if(words>1)dst[t+1]=src[a+1]
      if(words>2)dst[t+2]=src[a+2]
      if(words>3)dst[t+3]=src[a+3]
    }
  }
}

// A reversible byte filter on selected vertex/index views. Inflate directly
// into the destination, then undo one view at a time. No float operations,
// regenerated normals, triangle reordering or lossy quantisation.
export function restoreOverview(buffer){
  if(buffer.byteLength<28)throw Error('模型数据不完整')
  const view=new DataView(buffer)
  const length=view.getUint32(8,true)
  if(length<28||length>buffer.byteLength||(buffer.byteLength-length)%12)throw Error('模型数据不完整')
  const bytes=new Uint8Array(buffer,0,length)
  let work=new Uint8Array(0)
  for(let at=length;at<buffer.byteLength;at+=12){
    const start=view.getUint32(at,true),n=view.getUint32(at+4,true)
    const code=view.getUint32(at+8,true)
    if(!n||start<28||start+n>length)throw Error('无效的模型数据块')
    // The top bit selects an XOR against an earlier view. When
    // only bit 30 is set, the entire view can be copied in one go.
    // Both source and destination stay inside the original GLB.
    if(code&0xc0000000){
      const xor=code&0x80000000
      const from=code&(xor?0x7fffffff:0x3fffffff)
      if(from<28||from+n>start)throw Error('无效的模型引用')
      if(!xor)bytes.copyWithin(start,from,from+n)
      else if(!((from|n|start)&3)){
        const a=new Uint32Array(buffer,start,n/4),b=new Uint32Array(buffer,from,n/4)
        for(let i=0;i<a.length;i++)a[i]^=b[i]
      }else for(let i=0;i<n;i++)bytes[start+i]^=bytes[from+i]
      continue
    }
    const stride=code&65535,mode=code>>>16
    if(mode===8){
      if(n>work.length)work=new Uint8Array(n)
      restoreTable(bytes,start,n,stride,work)
      continue
    }
    if(!stride||n%stride||mode>5)throw Error('无效的模型数据块')
    const part=bytes.subarray(start,start+n)
    if(mode&1){
      if(n>work.length)work=new Uint8Array(n)
      work.set(part)
      let k=0
      for(let j=0;j<stride;j++)for(let i=j;i<n;i+=stride)part[i]=work[k++]
    }
    if(mode&2)for(let i=stride;i<n;i++)part[i]+=part[i-stride]
    if(mode&4)for(let i=stride;i<n;i++)part[i]^=part[i-stride]
  }
  // GLTFLoader reads the GLB length from the header and stops before
  // the filter table. Preserve the original header and chunk offsets.
  return buffer
}
