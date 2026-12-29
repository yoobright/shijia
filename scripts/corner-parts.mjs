import {fitTopBearing} from '../src/top-bearing.js'
import {fitMidBearing} from '../src/mid-bearing.js'
import {fitPairedSeats} from '../src/paired-seats.js'
import {fitLowerBearing} from '../src/lower-bearing.js'
import {fitBearerContact} from '../src/bearer-contact.js'
import {fitFanSeat} from '../src/fan-seat.js'
import {fitGalleryBeds,fitBalconySeats,fitDeckBeams,fitSharedSeats} from '../src/balcony-seats.js'
import {fitPostReturns} from '../src/post-returns.js'
import {fitBaseDou} from '../src/third-dou.js'
import {fitUpperCorners} from '../src/upper-corners.js'

// Use the viewer ordering before replacing the corner. Some primitives
// also carry seats that belong to the neighbouring bay.
export function prepareCorner(g,mat){
  fitBaseDou(g,mat)
  fitGalleryBeds(g,mat)
  fitUpperCorners(g,mat)
  fitFanSeat(g,mat)
  fitPostReturns(g,mat)
  fitSharedSeats(g,mat)
  fitBalconySeats(g,mat)
  fitDeckBeams(g,mat)
  fitBearerContact(g,mat)
  fitLowerBearing(g,mat)
  fitMidBearing(g,mat)
  fitTopBearing(g,mat)
  fitPairedSeats(g,mat)
}
