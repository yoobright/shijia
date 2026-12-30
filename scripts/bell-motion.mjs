// Emit just the fitted metal in a pin-centred, millimetre frame.
// The two detail levels come from the released base and stream chunks.
import {doc,overview,detail} from './bearing-fixtures.mjs'
import {fitBell,bellPivots,bellScales} from '../src/bell-profile.js'
import {bellTurns,vaneSeat} from '../src/bell-vane.js'
import {stops} from '../src/gust.js'
import assert from 'node:assert/strict'
import {Vector3} from 'three'

const raw=doc.materials.find(m=>m.extras?.surface==='windTongue').extras.pivots
const pins=bellPivots(raw).flat()
const bells=pins.map(([x,y,z,axis],i)=>({
  pin:[x,y,z],axis,scale:bellScales[i],turn:bellTurns[i],seat:vaneSeat[i],
  stop:stops[i>>1][i%2],hinge:(i>>1)===4?367:293,plate:[],rod:[],shell:[],mount:[]
}))
const origins=bells.map(b=>new Vector3(...b.pin))
const near=process.argv.includes('--detail')
const v=new Vector3()
for(const m of doc.meshes)for(const f of m.primitives){
  const {mat}=f.extras
  if(mat<130||mat>132)continue
  const base=overview(f)
  fitBell(base,mat,raw)
  const g=near?detail(f):base
  if(near)fitBell(g,mat,base)
  const {position:p,uv}=g.attributes,ix=g.index.array
  for(let i=0;i<ix.length;i+=3){
    v.fromBufferAttribute(p,ix[i])
    let k=0
    for(let j=1;j<pins.length;j++){
      if(v.distanceToSquared(origins[j])<v.distanceToSquared(origins[k]))k=j
    }
    const b=bells[k],tri=[]
    let kind
    for(let j=i;j<i+3;j++){
      const a=ix[j]
      v.fromBufferAttribute(p,a).sub(origins[k]).multiplyScalar(1000/b.scale)
      const sail=uv.getX(a)-((k>>1)*3%8)/8>.62&&v.y<-.93*b.hinge
      const face=mat===130?'mount':mat===131?'shell':sail?'plate':'rod'
      if(kind)assert.equal(face,kind,'a face crosses two moving bodies')
      kind=face
      tri.push(v.toArray())
    }
    b[kind].push(tri)
  }
}
process.stdout.write(JSON.stringify(bells))
