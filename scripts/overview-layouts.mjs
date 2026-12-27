// The shaders can be linked before a single vertex or image arrives. Only
// record attributes affecting Three's program key; all values, texture data
// and draw order will still come from the real GLB.
export function overviewLayouts(json){
  const layouts=new Map()
  for(const {primitives} of json.meshes){
    for(const {material,attributes:a,extras} of primitives){
      if(extras?.chunk==='L6-chains')continue
      const {name,pbrMetallicRoughness:p,normalTexture,extras:e,doubleSided}=json.materials[material]
      if(e?.surface?.startsWith("wind"))continue // windChimes replaces these shaders
      const flags=(p.baseColorTexture?1:0)|(normalTexture?2:0)|(p.metallicRoughnessTexture?4:0)|
        (p.metallicFactor===0?8:0)|(a.TANGENT!==undefined?16:0)|(doubleSided?32:0)
      const layout=[name,e?.surface,flags,e?.nominalRepeatMetres]
      layouts.set(name+'-'+flags,layout)
    }
  }
  return [...layouts.values()]
}
