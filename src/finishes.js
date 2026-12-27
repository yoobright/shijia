import {masonryFinish} from './spire-masonry.js'
import {finishTurns} from './wood-turns.js'
import {entryDoorFinish} from './entry-doors.js'
import {eaveBoardFinish} from './eave-boards.js'
import {ridgeFinish} from './ridge-finish.js'
import {seasonWood} from './seasoning.js'
import {infillFinish} from './infill.js'
import {dadoFinish} from './dado.js'
import {lipFinish} from './lip.js'
import {spireFinish} from './spire.js'
import {facadeFinish} from './facade.js'
import {roofFinish} from './roof-finish.js'
import { railFinish } from './balustrade.js'
import { timberFinish } from './timber.js'
import {stoneFinish} from "./stone.js"
// Retain the glTF base maps. Additional wear and contact terms use model coordinates.
export function palette(){
  const seen=new WeakSet()
  return m=>{
    if(seen.has(m))return
    seen.add(m)
    if(m.userData.seat&&m.userData.seat!=='cover')return masonryFinish(m)
    stoneFinish(m)
    dadoFinish(m)
    infillFinish(m)
    roofFinish(m)
    ridgeFinish(m)
    lipFinish(m)
    spireFinish(m)
    facadeFinish(m)
    timberFinish(m)
    railFinish(m)
    seasonWood(m)
    entryDoorFinish(m)
    eaveBoardFinish(m)
    finishTurns(m)
    for(const texture of new Set([m.map,m.normalMap,m.roughnessMap,m.metalnessMap])){
      if(texture)texture.anisotropy=4
    }
  }
}
