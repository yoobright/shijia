import {fitPorchLaps} from './porch-laps.js'
import {installCoverHeads} from './cover-heads.js'
import {fitBayPacking} from './bay-packing.js'
import {fitPlaqueTies} from './plaque-ties.js'
import {installCoping} from './porch-coping.js'
import {fitCasing} from './casing.js'
import {installWindowTie} from './window-tie.js'
import {installRoofFrame} from './roof-frame.js'
import {fitCompleteEave,fitHipCrossing} from './eave-joints.js'
import {separateFourthBays} from './gallery-caps.js'
import {separateGalleryLights} from './gallery-panels.js'
import {fitBell} from './bell-profile.js'
import {fitRidgeCreature} from './ridge-creature.js'
import {fitSleeve} from './hip-sleeve.js'
import {fitTopBearing} from './top-bearing.js'
import {fitMidBearing} from './mid-bearing.js'
import {fitEaveJoints,separateWestToe} from './corner-dou.js'
import {fitPairedSeats} from './paired-seats.js'
import {continueDouCut} from './dou-grain.js'
import {fitLowerBearing} from './lower-bearing.js'
import {fitBearerContact} from './bearer-contact.js'
import {fitFanSeat} from './fan-seat.js'
import {fitRailBearings} from './rail-bearings.js'
import {recessSouth,fitGalleryBeds,fitBalconySeats,fitDeckBeams,fitSharedSeats} from './balcony-seats.js'
import {fitPostReturns} from './post-returns.js'
import {separatePans,fitPanBed} from './pan-bed.js'
import {fitVestibule} from './vestibule.js'
import {fitEntryDoors} from './entry-doors.js'
import {fitBaseDou} from './third-dou.js'
import {fitUpperCorners} from './upper-corners.js'
import {fitRoof} from './roof-fit.js'
import {fitDrips} from './drip.js'
import {fitEaveBoards} from './eave-boards.js'
import {openNorth} from './north-opening.js'
import {openWest} from './west-opening.js'
import {separateScreens} from './screens.js'
import {fitGallery} from './gallery.js'
import {fitSpire} from './spire.js'
import {fitInfill} from './infill-geometry.js'
import {fitPorch} from './porch.js'
import {shareVertexLayout} from './shared-programs.js'

// The gallery joints, screens and roof fittings precede material allocation.
// Offline sky visibility must trace these same fitted meshes. Yield at each
// primitive so the viewer can still pace work across animation frames.
export function* assembleTower(root,sectionable=true){
  separatePans(root)
  separateScreens(root)
  separateWestToe(root)
  recessSouth(root)
  separateFourthBays(root)
  separateGalleryLights(root)
  openWest(root)
  openNorth(root)
  installRoofFrame(root)
  installCoping(root)
  installWindowTie(root)
  installCoverHeads(root)
  fitBayPacking(root)
  if(sectionable)shareVertexLayout(root)
  const meshes=[]
  root.traverse(node=>{if(node.isMesh)meshes.push(node)})
  const pins=meshes.find(node=>node.material.userData.surface==='windTongue')?.material.userData.pivots
  for(const node of meshes){
    if(node.geometry.userData.coverHeads||node.geometry.userData.windowTie||node.geometry.userData.roofFrame||fitCompleteEave(node.geometry)){yield node;continue}
    fitPlaqueTies(node.geometry,node.material)
    fitBell(node.geometry,node.material,pins)
    node.material=fitSpire(node.geometry,node.material)
    fitRoof(node.geometry,node.material)
    fitPorchLaps(node.geometry,node.material,node)
    fitSleeve(node.geometry,node.material)
    fitRidgeCreature(node.geometry,node.material)
    fitPanBed(node.geometry,node.material)
    fitPorch(node.geometry,node.material)
    fitInfill(node.geometry,node.material)
    fitVestibule(node.geometry,node.material)
    fitEntryDoors(node.geometry,node.material)
    fitBaseDou(node.geometry,node.material)
    fitGalleryBeds(node.geometry,node.material)
    fitUpperCorners(node.geometry,node.material)
    fitFanSeat(node.geometry,node.material)
    fitPostReturns(node.geometry,node.material)
    fitSharedSeats(node.geometry,node.material)
    fitBalconySeats(node.geometry,node.material)
    fitDeckBeams(node.geometry,node.material)
    fitBearerContact(node.geometry,node.material)
    fitLowerBearing(node.geometry,node.material)
    fitMidBearing(node.geometry,node.material)
    fitTopBearing(node.geometry,node.material)
    fitPairedSeats(node.geometry,node.material)
    fitEaveJoints(node.geometry,node.material)
    continueDouCut(node.geometry,node.material)
    fitRailBearings(node.geometry,node.material)
    fitGallery(node.geometry,node.material)
    fitHipCrossing(node.geometry,node.material)
    fitEaveBoards(node.geometry,node.material)
    fitDrips(node.geometry,node.material)
    fitCasing(node.geometry,node.material)
    yield node
  }
}
