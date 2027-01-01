import {BufferAttribute} from 'three'
import eaves from './eave-rows.json' with {type:'json'}
import impressions from './seal-layout.json' with {type:'json'}

// One fan is shared by several bearings in both models. Keep the station
// fixed when the visibility pass compacts the instances. Three bits per side
// in S, SE, E, NE, N, NW, W, SW order. Code 0 = unclassified, 1 = return,
// 2 = coil, 3/4 = their shallow-rim variants, 5/6 = coil with surviving
// lower/upper arc. Hip caps and the recessed northwest station keep their
// original UVs. See scripts/seal-layout.mjs for the survey register.
const bearings=['S','SE','E','NE','N','NW','W','SW']
const byCount=new Map(eaves.ordinaryPerFace.map((n,level)=>[n,Array.from({length:n},(_,i)=>{
  let word=0
  for(const [s,face] of bearings.entries()){
    const mark=impressions[face+level]?.[i]
    word|='?RCrcLU'.indexOf(mark??'?')<<(3*s)
  }
  return 1+word // reserve zero for other stamp charts, largest word 0xdb6db6
})]))

export function fitSeals(g){
  const p=g.attributes.position
  // Each fan has one more vertex than triangles. Both the packed octagons
  // and full hexadecagons are ordered from the observer's left to right.
  const n=p.count-g.index.count/3,words=byCount.get(n)
  if(!words)return
  const stride=p.count/n
  const a=new Float32Array(p.count)
  for(let i=0;i<n;i++)a.fill(words[i],i*stride,(i+1)*stride)
  // Reuse the drip chart binding, not a new varying or draw. A highp float holds
  // all 24 bits exactly, also on devices with only mediump fragment ints.
  g.setAttribute('dripFace',new BufferAttribute(a,1))
}
