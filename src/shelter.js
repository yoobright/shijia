// The GPU samples (x, band*y, tile*z). On the wire, keep each band
// together and run the depth samples of a single column consecutively.
// No filtering, resampling or change to the original byte values.
export const W=144,H=40,D=56
export function restoreShelter(bytes){
  const plane=W*H, stride=plane*5, size=stride*2*D
  if(bytes.length===size)return bytes // untransposed bakes through v107
  if(bytes.length!==size+4 || bytes[0]!==89 || bytes[1]!==88 ||
     bytes[2]!==76 || bytes[3]!==49)throw Error('Invalid light volume')
  const gpu=new Uint8Array(size)
  // Read four adjacent depths at once and write four contiguous rows.
  for(let base=0;base<size;base+=stride*D)for(let band=0;band<5;band++){
    const start=base+band*plane
    for(let z=0;z<D;z+=4){
      let j=4+base+band*plane*D+z
      const first=start+z*stride
      for(let i=first;i<first+plane;i++,j+=D){
        gpu[i]=bytes[j];gpu[i+stride]=bytes[j+1]
        gpu[i+2*stride]=bytes[j+2];gpu[i+3*stride]=bytes[j+3]
      }
    }
  }
  return gpu
}
