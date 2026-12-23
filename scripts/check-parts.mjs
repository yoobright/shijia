// Rebuild the streamed scene in isolation using the published texture mipmaps.
// Compare the decoded GLBs and check every generated file before removing the scratch copy.
import assert from 'node:assert/strict'
import { mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { gunzipSync } from 'node:zlib'
import { BufferAttribute, BufferGeometry, Vector3 } from 'three'
import { seatSlope } from '../src/spire.js'
import { buildBase } from './build-base.mjs'
import { checkEaveRows } from './check-eave-rows.mjs'
import { checkBells } from './check-bells.mjs'

const assets = fileURLToPath(new URL('../assets/', import.meta.url))
// The volume is shared by the overview and all streamed timber. Guard
// against an omitted asset, overlapping cores or an empty bake on one tier.
const bounds = JSON.parse(readFileSync(new URL('../src/timber-bounds.json',import.meta.url),'utf8'))
const probes = gunzipSync(readFileSync(join(assets,'timber-light.bin.gz')))
const width=144, height=40, depth=56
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
// The coarse crest contains long triangles spanning several stations.
// Check the actual indices after fitting, including those lost at full LOD.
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
      if (prev.lengthSq() > 1e-18) {
        assert(prev.dot(normal(fitted, i)) > 0, name + ' inverted hip face in ' + material.name)
      }
    }
    const level = [13, 19, 28, 37, 45, 55].findIndex(y => byName.boundingBox.max.y < y)
    assert(level >= 0 && vertices.array.some((v, i) => Math.abs(v - fitted.array[i]) > .01))
    levels.set(level, (levels.get(level) || 0) + 1)
  }
  assert(levels.size === 6 && [...levels.values()].every(n => n === 3))
  console.log(name, 'verified hip profiles on all six roofs')
}

// A valid triangle can still interpolate from side grain into an end cut
// after simplification. Check the actual coordinates after packing, for
// both the streamed overview and the full-resolution download.
function checkGeometry(glb, name, fullBells) {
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
    const Type = {5123: Uint16Array, 5125: Uint32Array, 5126: Float32Array}[a.componentType]
    return new Type(glb.buffer, offset, a.count * ({VEC2: 2, VEC3: 3, VEC4: 4, SCALAR: 1}[a.type]))
  }
  checkHips(doc, attribute, name)
  checkEaveRows(doc, attribute, name)
  let end = 0, side = 0
  for (const mesh of doc.meshes) for (const p of mesh.primitives) {
    if (doc.materials[p.material].extras?.surface !== 'puzuo') continue
    const uv = attribute(p.attributes.TEXCOORD_0), indices = attribute(p.indices)
    function island(id) {
      const u = uv[id * 2], v = uv[id * 2 + 1]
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
  assert(side && end)
  console.log(name, 'wood sides', side, 'and end cuts', end)
  return checkBells(doc, attribute, name, fullBells)
}

const work = mkdtempSync(join(tmpdir(), 'shijia-check-'))
try {
  let fullBells
  for (const name of ['yingxian.glb', 'overview.glb']) {
    const glb = gunzipSync(readFileSync(join(assets, name + '.gz')))
    fullBells = checkGeometry(glb, name, fullBells)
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
