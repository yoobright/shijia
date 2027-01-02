// Mirror prelink's material layout using the resident GLB. All members
// sharing a Three program must generate identical GLSL, even if the first
// visible material changes on a direct section link or a close-up.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {DoubleSide,MeshStandardMaterial,ShaderLib,Texture} from 'three'
import {overviewLayouts} from './overview-layouts.mjs'
import {walkBeds} from '../src/casing.js'
import {palette} from '../src/finishes.js'
import {prepareSectionMaterial} from '../src/section.js'

const data=gunzipSync(readFileSync(new URL('../assets/overview.glb.gz',import.meta.url)))
const manifest=JSON.parse(data.toString('utf8',20,20+data.readUInt32LE(12)))
const finish=palette(),texture=new Texture(),materials=new Map(),sources=new Map()
const groups=[
  ['timber','timber_wood55','timber_wood31','post','red','cedar_wood32','puzuoUnder'],
  ['dark','cedar','edge','under'],
  ['board','photo_gate_timber','postlit','panel','cedar_red57'],
  ['edge_red58','end_red59','postlit_red60'],
  ['post_red61','red_red62','postlit_red66'],
  ['photo_s3','photo_s4','photo_s5','photo_e5','photo_n5','photo_inner_dado'],
  ['wall','mud'],
  ['tile','cap','cap2'],
  ['trim','cap2_ceramic42','eave','cap_ceramic41'],
  ['paving','stone','stone2','stone3']
]
const selected=new Set(groups.flat())
for(const [name,surface,flags,nominalRepeatMetres] of overviewLayouts(manifest)){
  if(!selected.has(name))continue
  const m=new MeshStandardMaterial({name,vertexColors:true})
  m.userData={surface,nominalRepeatMetres,geometryMaterial:name}
  if(flags&1)m.map=texture
  if(flags&2)m.normalMap=texture
  if(flags&4)m.roughnessMap=m.metalnessMap=texture
  if(!(flags&8))m.metalness=1
  if(flags&32)m.side=DoubleSide
  finish(m)
  prepareSectionMaterial(m,{value:null})
  const key=m.customProgramCacheKey()+'-'+flags
  const shader={...ShaderLib.standard,uniforms:{}}
  m.onBeforeCompile(shader)
  const {vertexShader,fragmentShader,uniforms}=shader
  const signature=[vertexShader,fragmentShader,Object.keys(uniforms).sort()]
  if(sources.has(key))assert.deepEqual(signature,sources.get(key),name)
  else sources.set(key,signature)
  assert.equal(uniforms.taps.value.length,3*uniforms.towerTaps.value)
  if(surface!=='photo')assert.equal(uniforms.firstStain.value,0)
  materials.set(name,{key,uniforms})
}
assert.equal(sources.size,groups.length)
// The porch roof occludes ambient light. Its pan and both cover materials
// must still use Three's normal direct-light pass, even with the sun off.
const tiles=sources.get(materials.get('tile').key)[1]
assert.doesNotMatch(tiles,/directionalLights\s*\[\s*\d|reflectedLight\.direct(?:Diffuse|Specular)\s*[*+\-/]?=/)
// Keep the direct-light loop intact. Resolve a narrow watercourse for
// one beam at a time, never dim the whole pan by the first light.
assert(tiles.includes('dot(directLight.direction,vAcross)'))
assert(tiles.includes('dot(directLight.direction,slopeN)'))
assert(tiles.includes('directLight.color*=1.-shade;'))
assert(tiles.includes('max(crest,max(arc30,arc60))'))
assert(tiles.includes('(lapDistance-.5)*cut.x*openEdge'))
assert(tiles.includes('shoulderCut*(1.-collarMask)'))
assert(tiles.includes('dot(directLight.direction,downRoof)*lipPitch'))
// The overlying course hides the sky. Its shadow on the direct beam
// is already accounted for by the slope test above, once per light.
assert.doesNotMatch(tiles,/material\.diffuseColor\s*\*=.*(?:pocketLight|tileContact)/)
assert(tiles.includes('vec3 ambientContact=tileContact*pocketLight;'))
assert(tiles.includes('diffuseColor.rgb=ceramicBody;'))
assert(tiles.includes('reflectedLight.indirectDiffuse*=skyCut*ambientContact;'))
const roofVertex=sources.get(materials.get('tile').key)[0]
assert(roofVertex.includes('(vMapUv.y-tileSize.z)*gauge'))
assert(roofVertex.includes('1.52/(7.*gauge)'))
assert(roofVertex.includes('float packedRow=abs(uv.y);'))
assert(roofVertex.includes('bool closeLaid=packedRow<40.;'))
assert(roofVertex.includes('vFiredBay.w=sign(uv.y)*(closeLaid?'))
assert(roofVertex.includes('vMapUv.y=(closeLaid?2.*packedRow:packedRow)/7.;'))
assert(tiles.includes('float lapLength=abs(vFiredBay.w);'))
assert(tiles.includes('bool rolledLip=vFiredBay.w<0.'))
assert(tiles.includes('reflectedLight.indirectSpecular*=skyCut;'))
// On either side of a gallery corner the two normals differ by 45 degrees.
// The pigment must follow the same tower position. Only the sun uses the
// orientation of the individual run to cast the lip shadow.
const rail=sources.get(materials.get('edge_red58').key)[1]
assert(rail.includes('q=vTowerPoint.xz'))
assert.match(rail,/float east=smoothstep\([^;]*normalize\(q\)\.x\)/)
assert.match(rail,/float south=smoothstep\([^;]*normalize\(vTowerPoint\.xz\)\.y\)/)
assert(rail.includes('dot(railNormal,directLight.direction)'))
// A bay boundary may change the scan on separate planks, never midway
// along the continuous timbers above and below them.
assert.match(rail,/float bay=planks\?[^;]+:0\.;/)
assert.match(rail,/float cut=fract\([^;]*\*bay\+[^;]*\);/)
// The plank walk shares the plain-wood program. It alone receives
// occlusion at these four post bases, including the common corner.
assert.deepEqual(walkBeds.map(row=>row[0]),[18.375,27.128,35.869,43.69])
for(const name of ['board','postlit','photo_gate_timber','panel','cedar_red57']){
  const {key,uniforms}=materials.get(name)
  assert.equal(key,materials.get('board').key)
  assert.equal(uniforms.walkSurface.value,name==='cedar_red57')
}
const plain=sources.get(materials.get('board').key)[1]
for(const row of walkBeds)assert(plain.includes('vec4('+row.map(x=>x.toFixed(5)).join(',')+')'))
assert(plain.includes('reflectedLight.indirectDiffuse*=shade'))
assert.equal(materials.get('mud').uniforms.drumRender.value,false)
assert.equal(materials.get('wall').uniforms.drumRender.value,true)
// The red infill is resident with the pale mud panels. It must still use
// the drum's base colour, physical texture scale and normal gain.
{
  const [wall,panels]=['wall','mud'].map(name=>manifest.materials.find(m=>m.name===name))
  for(const m of [wall,panels])assert.equal(m.extras.surface,'render')
  for(const k of ['baseColorTexture','metallicRoughnessTexture']){
    assert.deepEqual(panels.pbrMetallicRoughness[k],wall.pbrMetallicRoughness[k])
  }
  assert.deepEqual(panels.normalTexture,wall.normalTexture)
  assert.deepEqual(panels.extras.nominalRepeatMetres,wall.extras.nominalRepeatMetres)
  assert.deepEqual(wall.extras.nominalRepeatMetres,[1.65,1.65])
  const [,fragment]=sources.get(materials.get('mud').key)
  const pigment=fragment.match(/baseRender=drumRender\?diffuse:vec3\(([^)]+)\)/)
  assert(pigment)
  const channels=pigment[1].split(',').map(Number)
  assert.equal(channels.length,3)
  channels.forEach((v,i)=>assert(Math.abs(v-wall.pbrMetallicRoughness.baseColorFactor[i])<1e-6))
  assert(fragment.includes('mapN.xy *= normalScale * ((drumRender || pocket) ? .42 : 1.)'))
}
for(const group of groups){
  const key=materials.get(group[0]).key
  for(const name of group)assert.equal(materials.get(name).key,key,name)
}
for(const [name,props] of Object.entries({
  post:{paintedWood:true,capPlateWood:false,gateFrame:false},
  red:{paintedWood:true,capPlateWood:true,gateFrame:true},
  timber:{bracketWood:false,paintedWood:false,seatedWood:false},
  timber_wood55:{bracketWood:false,seatedWood:true},
  timber_wood31:{bracketWood:true,seatedWood:true},
  puzuoUnder:{bracketWood:true,seatedWood:false},
  dark:{doorLeaf:true,doorSill:false},
  cedar:{doorLeaf:false,doorSill:true},
  under:{doorLeaf:false,doorSill:false,seatedWood:true},
  edge:{doorLeaf:false,doorSill:false,seatedWood:false},
  board:{paintedWood:false},postlit:{paintedWood:true},
  post_red61:{inscribedJamb:false},red_red62:{inscribedJamb:false},postlit_red66:{inscribedJamb:true},
  photo_s3:{southTablet:false},photo_s4:{southTablet:true},photo_inner_dado:{southTablet:false},
  tile:{tileCover:false},cap:{tileCover:true},cap2:{tileCover:true},
  paving:{pavingPlan:true},stone:{pavingPlan:false}
})){
  for(const [flag,value] of Object.entries(props))
    assert.equal(materials.get(name).uniforms[flag].value,value,name+' '+flag)
}
function program(edit=()=>{}){
  const m=new MeshStandardMaterial({map:new Texture(),normalMap:new Texture(),roughnessMap:new Texture()})
  edit(m)
  const shader={...ShaderLib.standard,uniforms:{}}
  prepareSectionMaterial(m,{value:null})
  m.onBeforeCompile(shader)
  return [m.customProgramCacheKey(),shader.fragmentShader]
}
const [key,shared]=program()
const alias='#define vNormalMapUv vMapUv'
assert(shared.includes(alias))
assert(shared.includes('#undef RE_IndirectSpecular'))
assert(!program(m=>m.envMap=new Texture())[1].includes('#undef RE_IndirectSpecular'))
// The bells add sky and stone reflection to the radiance accumulator.
const bell=program(m=>{
  m.customProgramCacheKey=()=>'chime-false'
  m.onBeforeCompile=s=>{s.uniforms.bellDaylight={value:1}}
})[1]
assert(!bell.includes('#undef RE_IndirectSpecular'))
assert(!shared.includes('#include <transmission_fragment>'))
for(const edit of [
  m=>m.normalMap.channel=1,
  m=>m.roughnessMap.repeat.x=2,
  m=>m.normalMap.matrixAutoUpdate=false,
  m=>m.metalness=.4
]){
  const [other,shader]=program(edit)
  assert.notEqual(other,key)
  assert(!shader.includes(alias))
}
assert(program(m=>m.envMap=new Texture())[1].includes('#include <envmap_physical_pars_fragment>'))
assert.equal(materials.get('timber').uniforms.timberBoxes.value.length,4*10)
assert.equal(materials.get('timber').uniforms.timberFrames.value.length,4*10)
console.log('Verified shared shader sources, shadow kernel and per-material selectors')
