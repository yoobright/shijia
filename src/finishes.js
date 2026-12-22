import { railFinish } from './balustrade.js'
import { timberFinish } from './timber.js'
import {stoneFinish} from "./stone.js"
// All colour, relief and weathering live inside the glTF. Never tint a second time.
export function palette(){
  const seen=new WeakSet()
  return m=>{
    if(seen.has(m))return
    seen.add(m)
    stoneFinish(m)
    timberFinish(m)
    railFinish(m)
    for(const texture of new Set([m.map,m.normalMap,m.roughnessMap,m.metalnessMap])){
      if(texture)texture.anisotropy=4
    }
  }
}
