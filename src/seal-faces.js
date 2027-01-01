import {BufferAttribute} from 'three'
import {sectors,lengths} from './eave-grid.js'
import {eaves} from './roof-tiles.js'
import impressions from './seal-layout.json' with {type:'json'}

// One fan is shared by several bearings in both models. Keep the station
// fixed when the visibility pass compacts the instances. Three bits per side
// in S, SE, E, NE, N, NW, W, SW order. Code 0 = unclassified, 1 = return,
// 2 = coil, 3/4 = their shallow-rim variants, 5/6 = coil with surviving
// lower/upper arc. Hip caps and the recessed northwest station keep their
// original UVs. See scripts/seal-layout.mjs for the survey register.
// A first-storey run and a second-storey run can have the same count.
// Choose by local height before the exploded view translates the floors.
const byLevel=lengths.map((list,level)=>Array.from({length:Math.max(...list)},(_,i)=>{
  let word=0
  for(const [s,face] of sectors.entries()){
    const mark=impressions[face+level]?.[i]
    word|='?RCrcLU'.indexOf(mark??'?')<<(3*s)
  }
  return 1+word // reserve zero for other stamp charts, largest word 0xdb6db6
}))

export function fitSeals(g){
  const p=g.attributes.position
  // Each fan has one more vertex than triangles. Both the packed octagons
  // and full hexadecagons are ordered from the observer's left to right.
  const n=p.count-g.index.count/3,level=eaves.findIndex(f=>p.getY(0)<f.below)
  if(!lengths[level]?.includes(n))return
  const words=byLevel[level]
  const stride=p.count/n
  const a=new Float32Array(p.count)
  for(let i=0;i<n;i++)a.fill(words[i],i*stride,(i+1)*stride)
  // Reuse the drip chart binding, not a new varying or draw. A highp float holds
  // all 24 bits exactly, also on devices with only mediump fragment ints.
  g.setAttribute('dripFace',new BufferAttribute(a,1))
}
