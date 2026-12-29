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
    // The high bit denotes an earlier view. Both the source and the
    // destination are in this GLB, not in the trailing predictor table.
    if(code&0x80000000){
      const from=code&0x7fffffff
      if(from<28||from+n>start)throw Error('无效的模型引用')
      for(let i=0;i<n;i++)bytes[start+i]^=bytes[from+i]
      continue
    }
    const stride=code&65535,mode=code>>>16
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
