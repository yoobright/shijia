import {checkBearerContact} from './check-bearer-contact.mjs'
import {checkFanSeat} from './check-fan-seat.mjs'
import {checkHipSleeve} from './check-hip-sleeve.mjs'
import {checkBalconySeats} from './check-balcony-seats.mjs'
import {checkPanBed} from './check-pan-bed.mjs'
import {detail,overview} from './bearing-fixtures.mjs'
import {checkTurns} from './check-wood-turns.mjs'
import {checkTopBearing} from './check-top-bearing.mjs'
import {checkUpperCorners} from './check-upper-corners.mjs'
// Rebuild the streamed scene in isolation using the published texture mipmaps.
// Compare the decoded GLBs and check every generated file before removing the scratch copy.
import assert from 'node:assert/strict'
import { mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { restoreShelter } from '../src/shelter.js'
import { gunzipSync } from 'node:zlib'
import { BufferAttribute, BufferGeometry, Vector3 } from 'three'
import {fitLotus} from '../src/lotus-geometry.js'
import { seatSlope } from '../src/spire.js'
import { buildBase } from './build-base.mjs'
import { checkEaveRows } from './check-eave-rows.mjs'
import { checkBoards } from './check-boards.mjs'
import {checkInfill} from './check-infill.mjs'
import {checkWindows} from './check-windows.mjs'
import {checkEntryDoors} from './check-entry-doors.mjs'
import { checkBells } from './check-bells.mjs'

const assets = fileURLToPath(new URL('../assets/', import.meta.url))
// The volume is shared by the overview and all streamed timber. Guard
// against an omitted asset, overlapping cores or an empty bake on one tier.
const bounds = JSON.parse(readFileSync(new URL('../src/timber-bounds.json',import.meta.url),'utf8'))
const wire = gunzipSync(readFileSync(join(assets,'timber-light.bin.gz')))
const width=144, height=40, depth=56
assert.equal(wire.toString('ascii',0,4),'YXL1')
const probes=restoreShelter(wire)
assert.equal(restoreShelter(probes),probes)
assert.throws(()=>restoreShelter(wire.subarray(0,-1)),/Invalid light volume/)
assert.throws(()=>restoreShelter(new Uint8Array(wire.length)),/Invalid light volume/)
// Verify the inverse in GPU order, independently of the decoder's loop.
for(let i=0;i<probes.length;i++){
  const q=Math.floor(i/(width*height)), tile=Math.floor(q/(depth*5))
  const column=(tile*5+q%5)*width*height+i%(width*height)
  if(probes[i]!==wire[4+column*depth+Math.floor(q/5)%depth])
    throw Error('Probe layout mismatch at '+i)
}
assert.equal(bounds.length,10)
assert.equal(probes.length,width*height*depth*bounds.length)
for(const [i,[half,low,high,inner,outer]] of bounds.entries()){
  // The volume edges include a 28 cm blend zone above and below each core.
  assert(half>0 && low+.56<high && inner<outer && (!i || bounds[i-1][2]<low+.28))
  let min=255,max=0
  for(let z=0;z<depth;z++){
    const start=width*height*((Math.floor(i/5)*depth+z)*5+i%5)
    for(let k=start;k<start+width*height;k++){
      min=Math.min(min,probes[k])
      max=Math.max(max,probes[k])
    }
  }
  assert(max-min>64,`Invalid timber visibility range in band ${i}`)
}
console.log('timber lighting bands',bounds.length)
// Both products now contain the finished crest. Reapplying the old browser
// shear would lift the seats away from the animals and invert the end tiles.
// Check actual indexed surfaces and the plate-derived returns in each LOD.
function checkHips(doc, attribute, name) {
  const levels = new Map()
  for (const mesh of doc.meshes) for (const p of mesh.primitives) {
    const material = doc.materials[p.material]
    if (!['ridge_lime44', 'course', 'cap2_ceramic47'].includes(material.name)) continue
    const vertices = new BufferAttribute(attribute(p.attributes.POSITION), 3)
    const uv = new BufferAttribute(attribute(p.attributes.TEXCOORD_0), 2)
    const original = new BufferGeometry().setAttribute('position', vertices).setAttribute('uv', uv)
    const byName = original.clone(), byId = original.clone()
    seatSlope(byName, material)
    seatSlope(byId, p.extras?.mat ?? p.material)
    const fitted = byName.attributes.position
    assert.deepEqual(vertices.array, fitted.array, name + ' repeated hip deformation')
    byName.computeBoundingBox()
    for (const key of ['position', 'uv']) {
      assert.deepEqual(byId.attributes[key].array, byName.attributes[key].array)
      assert(byName.attributes[key].array.every(Number.isFinite))
    }
    const indices = attribute(p.indices)
    const at = (points, i) => new Vector3().fromBufferAttribute(points, indices[i])
    function normal(points, i) {
      const a = at(points, i)
      return at(points, i + 1).sub(a).cross(at(points, i + 2).sub(a))
    }
    for (let i = 0; i < indices.length; i += 3) {
      const prev = normal(vertices, i)
      assert(prev.lengthSq() > 1e-18, name + ' collapsed hip face in ' + material.name)
    }
    const level = [13, 19, 28, 37, 45, 55].findIndex(y => byName.boundingBox.max.y < y)
    assert(level >= 0)
    if (material.name === 'course') {
      const expectedEnd = [18.909, 16.355, 15.569, 14.672, 13.499, 12.405][level]
      const expectedTop = [12.214, 16.395, 25.198, 33.872, 42.098, 53.815][level]
      const courses = [6, 6, 7, 8, 3, 1][level]
      let end = 0, top = -Infinity, seams = 0
      for (const i of indices) {
        const r = vertices.getX(i) * Math.sin(Math.PI / 8) + vertices.getZ(i) * Math.cos(Math.PI / 8)
        end = Math.max(end, r)
        top = Math.max(top, vertices.getY(i))
        // The top and bottom charts have a different scale from the sides.
        if (Math.abs(uv.getY(i) + .38) > .001) seams = Math.max(seams, -6 * uv.getY(i))
      }
      assert(Math.abs(end - expectedEnd) < .008, name + ' misplaced hip toe ' + level)
      assert(Math.abs(top - expectedTop) < .008, name + ' misplaced hip crest ' + level)
      assert(Math.abs(seams - courses) < .01, name + ' wrong masonry UVs ' + level)
    }
    levels.set(level, (levels.get(level) || 0) + 1)
  }
  assert(levels.size === 6 && [...levels.values()].every(n => n === 3))
  if (!doc.scenes[0].extras?.stream) {
    for (const [label, count] of [['卷尾脊兽', 8], ['短吻套兽', 1], ['青釉套兽', 2], ['灰陶套兽', 6], ['八道铁链', 8]]) {
      const mesh = doc.meshes.findIndex(m => m.name.endsWith(label))
      assert(mesh >= 0 && doc.nodes.filter(n => n.mesh === mesh).length === count, label)
    }
    assert(!doc.meshes.some(m => m.name.startsWith('L5_') && m.name.includes('脊兽')))
  }
  console.log(name, 'verified hip profiles on all six roofs')
}

// Both LODs use the same brick silhouette. Check the actual primitive
// selection, triangle orientation and property counts in both GLBs.
function checkLotus(doc,attribute,name){
  let found=0,original=0,triangles=0
  for(const mesh of doc.meshes)for(const f of mesh.primitives){
    const mat=doc.materials[f.material]
    if(!['iron','bronze'].includes(mat.name))continue
    const init=()=>{
      const g=new BufferGeometry()
      for(const [key,type,width] of [['position','POSITION',3],['normal','NORMAL',3],['uv','TEXCOORD_0',2],['color','COLOR_0',4]]){
        g.setAttribute(key,new BufferAttribute(attribute(f.attributes[type]),width,key==='color'))
      }
      return g
    }
    const g=init(),packed=init()
    const hit=fitLotus(g,mat)
    assert.equal(fitLotus(packed,f.extras?.mat??f.material),hit)
    if(!hit)continue
    found++
    const {position,normal}=g.attributes
    for(const [key,attr] of Object.entries(g.attributes)){
      assert.equal(attr.count,position.count)
      assert.deepEqual(attr.array,packed.attributes[key].array)
      assert(attr.array.every(Number.isFinite))
    }
    if(mat.name==='iron'){
      // Count crests of the supporting iron lotus independently of the
      // sixteen meridians and the two octagonal brick courses below.
      const petals=new Set()
      for(let j=0;j<position.count;j++){
        const x=position.getX(j),z=position.getZ(j)
        if(Math.abs(position.getY(j)-56.635)>.0001||Math.hypot(x,z)<1.1305)continue
        const phi=Math.atan2(x,z)*9/Math.PI
        assert(Math.abs(phi-Math.round(phi))<.0001)
        petals.add((Math.round(phi)+18)%18)
      }
      assert.equal(petals.size,18,name+' iron petals')
    }
    const idx=g.index.array
    assert.deepEqual(idx,packed.index.array)
    assert(fitLotus(g,mat)&&g.index.array===idx)
    for(let i=0;i<idx.length;i+=3){
      const vertex=j=>new Vector3().fromBufferAttribute(position,idx[i+j])
      const cross=vertex(1).sub(vertex(0)).cross(vertex(2).sub(vertex(0)))
      assert(cross.lengthSq()>1e-17)
      assert(cross.normalize().dot(new Vector3().fromBufferAttribute(normal,idx[i]))>.98)
    }
    triangles+=idx.length/3
    original+=doc.accessors[f.indices].count/3
  }
  assert.equal(found,2)
  assert(triangles<original)
  console.log(name,'brick seat',original,'to',triangles,'triangles')
}

// Compare against the actual independently streamed rows. Barrel vertices
// may be reordered and quantized, but must keep every section. Pan normals
// must stay dense for interpolation. Keep plaster charts and the baked
// shadows on projecting brackets anchored to the same vertices.
function checkZoomSurfaces(doc){
  const seen=new Set()
  for(const mesh of doc.meshes)for(const part of mesh.primitives){
    const {surface}=doc.materials[part.material].extras
    const {chunk}=part.extras
    const bracket=part.material===31&&/-balcony-(brackets|corners)$/.test(chunk)
    if(!chunk||!bracket&&!['pan','roll','lime','render','course'].includes(surface))continue
    const base=overview(part),near=detail(part)
    const name=surface+' '+part.extras.sid
    seen.add(surface)
    assert.equal(base.index.count,near.index.count,name+' lost triangles')
    assert.equal(base.attributes.position.count,near.attributes.position.count,name+' lost stations')
    if(surface==='roll')continue
    assert.deepEqual(base.index.array,near.index.array,name+' changed topology')
    for(const [key,a] of Object.entries(near.attributes)){
      assert.deepEqual(base.attributes[key].array,a.array,name+' changed '+key)
    }
  }
  assert.deepEqual(seen,new Set(['pan','roll','lime','render','course','puzuo']))
}

// A valid triangle can still interpolate from side grain into an end cut
// after simplification. Check the actual coordinates after packing, for
// both the streamed overview and the full-resolution download.
function checkGeometry(glb, name, fullBells, drips, rafterJoints) {
  const size = glb.readUInt32LE(12)
  const doc = JSON.parse(glb.toString('utf8', 20, 20 + size))
  function attribute(id) {
    const a = doc.accessors[id], view = doc.bufferViews[a.bufferView]
    const offset = glb.byteOffset + 28 + size + (view.byteOffset || 0) + (a.byteOffset || 0)
    assert(!a.sparse)
    // Overview normals occupy three normalized shorts and a padding short.
    if(view.byteStride){
      assert(a.componentType===5122 && a.normalized && a.type==='VEC3' && view.byteStride===8)
      const packed=new Int16Array(glb.buffer,offset,a.count*4)
      return Float32Array.from({length:a.count*3},(_,i)=>packed[i+Math.floor(i/3)]/32767)
    }
    const Type = {5121: Uint8Array, 5122: Int16Array, 5123: Uint16Array, 5125: Uint32Array, 5126: Float32Array}[a.componentType]
    return new Type(glb.buffer, offset, a.count * ({VEC2: 2, VEC3: 3, VEC4: 4, SCALAR: 1}[a.type]))
  }
  checkHips(doc, attribute, name)
  checkHipSleeve(doc, attribute, name)
  if(name==='overview.glb')checkZoomSurfaces(doc)
  checkPanBed(doc,attribute,name)
  checkLotus(doc,attribute,name)
  checkTurns(doc, attribute, name)
  checkBalconySeats(doc, attribute, name)
  checkFanSeat(doc, attribute, name)
  checkBearerContact(doc, attribute, name)
  checkEaveRows(doc, attribute, name, drips)
  checkBoards(doc, attribute, name, rafterJoints)
  checkUpperCorners(doc, attribute, name)
  checkTopBearing(doc, attribute, name)
  checkInfill(doc, attribute, name)
  checkWindows(doc, attribute, name)
  checkEntryDoors(doc, attribute, name)
  const wood = new Set(['wood','red','porch','puzuo','balustrade','end'])
  const surfaces = new Set()
  let end = 0, side = 0
  for (const mesh of doc.meshes) for (const p of mesh.primitives) {
    const {surface,nominalRepeatMetres:repeat} = doc.materials[p.material].extras || {}
    if (!wood.has(surface)) continue
    surfaces.add(surface)
    assert(repeat?.length === 2 && repeat.every(d => Number.isFinite(d) && d > 0), name + ' missing wood scale')
    assert(p.attributes.TANGENT != null && p.attributes.TEXCOORD_0 != null, name + ' missing grain direction')
    if (surface !== 'puzuo' && surface !== 'balustrade') continue
    const uv = attribute(p.attributes.TEXCOORD_0), indices = attribute(p.indices)
    function island(id) {
      const u = uv[id * 2], v = uv[id * 2 + 1]
      // Rail ends keep their UVs while the long faces shift per bay.
      if (surface === 'balustrade') return v * 2304 < 1940 ? -1 : 0
      assert(v > .01 && v < .99 && Math.abs(v - .75) > .01, 'Missing atlas margin')
      if (v < .75) return -1
      assert(u >= 0 && u < 1, 'End grain outside atlas')
      return Math.floor(6 * u)
    }
    for (let i = 0; i < indices.length; i += 3) {
      const cut = island(indices[i])
      assert(cut === island(indices[i + 1]) && cut === island(indices[i + 2]), 'Mixed grain triangle')
      if (cut < 0) side++
      else end++
    }
  }
  assert.deepEqual(surfaces, wood)
  assert(side && end)
  console.log(name, 'wood sides', side, 'and end cuts', end)
  return checkBells(doc, attribute, name, fullBells)
}

const work = mkdtempSync(join(tmpdir(), 'shijia-check-'))
try {
  let fullBells
  const drips=new Map(),rafterJoints=new Map()
  for (const name of ['yingxian.glb', 'overview.glb']) {
    const glb = gunzipSync(readFileSync(join(assets, name + '.gz')))
    fullBells = checkGeometry(glb, name, fullBells, drips, rafterJoints)
    writeFileSync(join(work, name), glb)
  }
  const overview = join(work, 'overview.glb')
  const rebuilt = buildBase(join(work, 'yingxian.glb'), overview, work)
  assert(rebuilt.equals(readFileSync(overview)), 'Overview or stream manifest changed')
  for (const dir of ['parts', 'details', 'murals']) {
    const paths = readdirSync(join(work, 'assets', dir))
    for (const file of paths) {
      const bytes = readFileSync(join(work, 'assets', dir, file))
      assert(bytes.equals(readFileSync(join(assets, dir, file))), file)
    }
    console.log(dir, paths.length)
  }
} finally {
  rmSync(work, { recursive: true, force: true })
}
