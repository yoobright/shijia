import assert from 'node:assert/strict'
import {BufferAttribute,BufferGeometry} from 'three'
import {woodLookup,turnedMember} from '../src/wood-turns.js'

// Relighting a rectangle must not reveal which diagonal was chosen. Both
// triangles contribute their unmodified corner samples at this shared point.
function centre(tri){
  const g=new BufferGeometry()
  const tone=[.17,.86,.35,.67]
  g.setAttribute('position',new BufferAttribute(new Float32Array([0,0,0, 2,0,0, 2,1,0, 0,1,0]),3))
  g.setAttribute('normal',new BufferAttribute(new Float32Array([0,0,1, 0,0,1, 0,0,1, 0,0,1]),3))
  g.setAttribute('color',new BufferAttribute(new Float32Array(tone.flatMap(x=>[x,x,x,1])),4))
  g.setIndex(tri)
  const map=woodLookup(g)
  assert.equal(map,woodLookup(g))
  const bytes=map.image.data
  const [i,j]=tri.filter(k=>tri.indexOf(k)!==tri.lastIndexOf(k))
  const raw=(tone[i]+tone[j])/2
  const corrected=raw+.25*(bytes[i*8+5]-128)/63
  assert(Math.abs(corrected-tone.reduce((a,b)=>a+b,0)/4)<.0021)
  assert.equal(bytes[i*8+4]>>2,0,'A shared diagonal is not an exposed edge')
  let released=false
  map.addEventListener('dispose',()=>{released=true})
  g.dispose()
  assert(released)
  return corrected
}
assert(Math.abs(centre([0,1,2,2,3,0])-centre([0,1,3,1,2,3]))<.0041)

export function checkTurns(doc,attribute,name){
  let corners=0,bends=0,returns=0
  for(const mesh of doc.meshes)for(const p of mesh.primitives){
    const mat=doc.materials[p.material],a=p.attributes
    if(!turnedMember({name:mat.name,userData:mat.extras||{},vertexColors:a.COLOR_0!=null,map:mat.pbrMetallicRoughness?.baseColorTexture}))continue
    const g=new BufferGeometry()
    g.setIndex(new BufferAttribute(attribute(p.indices),1))
    for(const [key,id,width] of [['position',a.POSITION,3],['normal',a.NORMAL,3],['color',a.COLOR_0,4]]){
      g.setAttribute(key,new BufferAttribute(attribute(id),width,!!doc.accessors[id].normalized))
    }
    const before=[g.index,...Object.values(g.attributes)].map(a=>a.array.slice())
    const {width,height,data}=woodLookup(g).image
    assert(width===256&&width*height>=g.attributes.position.count*2)
    for(let i=0;i<g.attributes.position.count*8;i+=8){
      if(data[i+6]){
        corners++
        if(data[i+4]>>2)returns++
      }
      if(data[i]!==128||data[i+1]!==128||data[i+2]!==128)bends++
    }
    const after=[g.index,...Object.values(g.attributes)]
    after.forEach((a,j)=>assert.deepEqual(a.array,before[j],name+' edge lookup modified source'))
    g.dispose()
  }
  assert(corners>0&&returns>0&&bends>0&&corners%4===0&&returns%4===0)
  console.log(name,'wood charts',corners/4,'convex returns on',returns/4,'charts, normal adjustments',bends)
}
