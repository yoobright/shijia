// A reversible byte filter on selected vertex/index views. Inflate directly
// into the destination, then undo one view at a time. No float operations,
// regenerated normals, triangle reordering or lossy quantisation.
export function restoreOverview(buffer){
  const view=new DataView(buffer)
  const length=view.getUint32(8,true)
  if(length<28||length>buffer.byteLength||(buffer.byteLength-length)%12)throw Error('模型数据不完整')
  const bytes=new Uint8Array(buffer,0,length)
  let work=new Uint8Array(0)
  for(let at=length;at<buffer.byteLength;at+=12){
    const start=view.getUint32(at,true),n=view.getUint32(at+4,true),stride=view.getUint16(at+8,true)
    const mode=view.getUint16(at+10,true)
    if(!stride||n%stride||start+n>length||mode>5)throw Error('无效的模型数据块')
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
