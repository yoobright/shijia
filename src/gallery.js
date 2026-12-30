import {fitGalleryCaps} from './gallery-caps.js'
import {fitScreens} from './screens.js'
import {fitBalustrade} from './rail-infill.js'

export function fitGallery(g,m,sid){
  fitGalleryCaps(g,m,sid)
  fitBalustrade(g,m)
  fitScreens(g,m)
}
