// All colour, relief and weathering live inside the glTF. Never tint a second time.
export function palette(){
  const seen=new WeakSet()
  return m=>{
    if(seen.has(m))return
    seen.add(m)
    for(const texture of new Set([m.map,m.normalMap,m.roughnessMap,m.metalnessMap])){
      if(texture)texture.anisotropy=4
    }
  }
}
