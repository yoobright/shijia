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
  const bytes=map.array
  const [i,j]=tri.filter(k=>tri.indexOf(k)!==tri.lastIndexOf(k))
  const raw=(tone[i]+tone[j])/2
  const corrected=raw+.25*(bytes[i*8+5]-128)/63
  assert(Math.abs(corrected-tone.reduce((a,b)=>a+b,0)/4)<.0021)
  assert.equal(bytes[i*8+4]>>2,0,'A shared diagonal is not an exposed edge')
  assert.equal(g.attributes.woodBend.data,map)
  assert.equal(g.attributes.woodChart.data,map)
  assert.equal(g.attributes.woodBend.offset,0)
  assert.equal(g.attributes.woodChart.offset,4)
  assert.equal(g.attributes.woodChart.normalized,false)
  g.dispose()
  return corrected
}
assert(Math.abs(centre([0,1,2,2,3,0])-centre([0,1,3,1,2,3]))<.0041)

function bias(data,i){
  const code=(data[i+4]>>6)|((data[i+6]>>6)<<2)|((data[i+7]>>6)<<4)
  return code>=32?code-64:code
}

// The diagonals of this taper intersect at (1.2,.6), not at the
// midpoint of either one. The texture correction must use that point.
function taper(tri,corners,depth=0){
  const g=new BufferGeometry()
  const tone=[.11,.91,.26,.55]
  g.setAttribute('position',new BufferAttribute(new Float32Array([0,0,0, 3,0,0, 2,1,depth, 0,1,0]),3))
  g.setAttribute('normal',new BufferAttribute(new Float32Array([0,0,1, 0,0,1, 0,0,1, 0,0,1]),3))
  g.setAttribute('color',new BufferAttribute(new Float32Array(tone.flatMap(x=>[x,x,x,1])),4))
  g.setIndex(tri)
  const bytes=woodLookup(g).array
  if(depth){
    assert.equal(bytes[6],0,'A folded pair is not a single board')
  }else{
    const [a,b]=corners,i=8*a,j=8*b
    assert.equal(bias(bytes,i),-bias(bytes,j))
    assert.notEqual(bias(bytes,i),0)
    assert.equal(bytes[i+4]&60,0,'The diagonal is not a return')
    const w=.4/(56+bias(bytes,i)),u=.6/(56+bias(bytes,j))
    const corrected=(w*tone[a]+u*tone[b])/(w+u)+w*u/(w+u)**2*(bytes[i+5]-128)/63
    assert(Math.abs(corrected-tone.reduce((a,b)=>a+b)/4)<.004)
  }
  g.dispose()
}
taper([0,1,2,2,3,0],[0,2])
taper([0,1,3,1,2,3],[1,3])
taper([0,1,3,1,2,3],[1,3],.025)

// The same reversed edge may be a wrapped UV, a different atlas island,
// or a hard return. Never connect faces that merely touch at one vertex.
function joint(shift,fold,shareEdge=true){
  const g=new BufferGeometry()
  const coords=[0,0,0, 1,0,0, 0,1,0, 1,0,0, shareEdge?0:.1,0,0, 0,-Math.cos(fold),-Math.sin(fold)]
  g.setAttribute('position',new BufferAttribute(new Float32Array(coords),3))
  const normals=[...[0,1,2].flatMap(()=>[0,0,1]),...[3,4,5].flatMap(()=>[0,-Math.sin(fold),Math.cos(fold)])]
  g.setAttribute('normal',new BufferAttribute(new Float32Array(normals),3))
  g.setAttribute('uv',new BufferAttribute(new Float32Array([0,0, 1,0, 0,1, 1+shift,0, shift,0, 0,-1]),2))
  const colours=[.25,.25,.25,.75,.75,.75].flatMap(t=>[t,t,t,1])
  g.setAttribute('color',new BufferAttribute(new Float32Array(colours),4))
  g.setIndex([0,1,2,3,4,5])
  const {array:data}=woodLookup(g)
  const mark=i=>data[i*8]&1
  assert.equal(mark(2)+mark(5),0)
  const result={marked:mark(0)+mark(1)+mark(3)+mark(4),contact:data[3]-128}
  g.dispose()
  return result
}
assert.deepEqual(joint(.28,.32),{marked:4,contact:64})
assert.deepEqual(joint(1,0),{marked:0,contact:64})
assert.deepEqual(joint(.28,Math.PI/2),{marked:0,contact:0})
assert.deepEqual(joint(.28,0,false),{marked:0,contact:0})

export function checkTurns(doc,attribute,name){
  let corners=0,bends=0,returns=0,tapered=0,splits=0
  for(const mesh of doc.meshes)for(const p of mesh.primitives){
    const mat=doc.materials[p.material],a=p.attributes
    if(!turnedMember({name:mat.name,userData:mat.extras||{},vertexColors:a.COLOR_0!=null,map:mat.pbrMetallicRoughness?.baseColorTexture}))continue
    const g=new BufferGeometry()
    g.setIndex(new BufferAttribute(attribute(p.indices),1))
    for(const [key,id,width] of [['position',a.POSITION,3],['uv',a.TEXCOORD_0,2],['normal',a.NORMAL,3],['color',a.COLOR_0,4]]){
      g.setAttribute(key,new BufferAttribute(attribute(id),width,!!doc.accessors[id].normalized))
    }
    const before=[g.index,...Object.values(g.attributes)].map(a=>a.array.slice())
    const {array:data,stride,count}=woodLookup(g)
    assert.equal(count,g.attributes.position.count)
    assert.equal(stride,8)
    assert.equal(data.byteLength,count*8)
    assert.equal(g.attributes.woodChart.getW(count-1),data.at(-1))
    for(let i=0;i<g.attributes.position.count*8;i+=8){
      if(data[i+6]){
        corners++
        if(data[i+4]&60)returns++
        if(bias(data,i))tapered++
      }
      if(data[i]&1)splits++
      if((data[i]&254)!==128||data[i+1]!==128||data[i+2]!==128)bends++
    }
    const after=[g.index,...Object.values(g.attributes).filter(a=>!a.isInterleavedBufferAttribute)]
    assert.equal(after.length,before.length)
    after.forEach((a,j)=>assert.deepEqual(a.array,before[j],name+' edge lookup modified source'))
    g.dispose()
  }
  assert(splits>0&&tapered>0&&corners>0&&returns>0&&bends>0&&corners%4===0&&returns%4===0)
  console.log(name,'wood charts',corners/4,'convex returns on',returns/4,'charts, normal adjustments',bends,'taper weights',tapered,'UV splits',splits)
}
