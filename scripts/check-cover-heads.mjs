// Recompute the crown contact offline for both the packed and streamed tile.
// Depth is measured inland from the disc plane. See docs/tile-course.md.
import {readFileSync,writeFileSync} from 'node:fs'
import traces from './cover-heads.json' with {type:'json'}
import {modelStation} from './seal-layout.mjs'
import assert from 'node:assert/strict'
import {Vector3,Group,BoxGeometry,Mesh,Raycaster,DoubleSide,MeshBasicMaterial} from 'three'
import {doc,read,detail,overview} from './bearing-fixtures.mjs'
import {fitRoof} from '../src/roof-fit.js'
import grid from '../src/eave-rows.json' with {type:'json'}
import counts from './eave-observations.json' with {type:'json'}

const plan=new URL('../src/cover-seats.json',import.meta.url)

function tilt(node){
  const id=node.extensions?.EXT_mesh_gpu_instancing?.attributes.ROTATION
  const q=id==null?node.rotation??[0,0,0,1]:read(id).array
  return Array.from({length:q.length/4},(_,i)=>(Math.round(8*Math.atan2(q[4*i+1],q[4*i+3])/Math.PI)+8)%8)
}
function fitted(side,level){
  const rolls=[],discs=[]
  for(const node of doc.nodes){
    if(node.mesh==null||!tilt(node).includes(side))continue
    for(const f of doc.meshes[node.mesh].primitives){
      if(!f.extras?.chunk?.startsWith('L'+level+'-rows-'))continue
      if([39,40].includes(f.material))rolls.push(f)
      if(f.material===43)discs.push(f)
    }
  }
  assert.equal(discs.length,1)
  assert.equal(rolls.length,2)
  const g=overview(discs[0]),p=g.attributes.position
  const n=grid.ordinaryPerFace[level],stride=p.count/n
  assert.equal(stride,9)
  const faces=[]
  for(let k=0;k<n;k++){
    const lo=new Vector3(Infinity,Infinity,Infinity),hi=lo.clone().negate()
    for(let j=0;j<stride;j++){
      const t=new Vector3().fromBufferAttribute(p,k*stride+j)
      lo.min(t);hi.max(t)
    }
    faces.push(lo.add(hi).multiplyScalar(.5))
  }
  faces.sort((a,b)=>a.x-b.x)
  const gray=new MeshBasicMaterial({side:DoubleSide})
  const modes=[overview,detail].map(load=>rolls.map(f=>{
    const g=load(f).clone()
    fitRoof(g,f.material)
    return new Mesh(g,gray)
  }))
  return (pos,depth)=>{
    const f=faces[pos-1],origin=f.clone()
    origin.z-=depth
    origin.y+=.47
    const hit=new Raycaster(origin,new Vector3(0,-1,0))
    const pair=modes.map(tiles=>hit.intersectObjects(tiles)[0]?.point.y)
    const y=(pair[0]+pair[1])*.5
    const out=new Vector3(f.x,y,origin.z).applyAxisAngle(new Vector3(0,1,0),side*Math.PI/4)
    const diff=(pair[0]-pair[1])*1000
    // After millimetre packing, not just on the ideal centreline,
    // every vertex of the embedded ring must enter its own ceramic.
    const packed=out.clone().multiplyScalar(1000).round()
    const checkFoot=(width,lean,height)=>{
      const r=.42*width
      const a=side*Math.PI/4
      for(let i=0;i<6;i++){
        const angle=i*Math.PI/3
        const v=packed.clone()
        v.x+=r*Math.cos(angle)-6*Math.sin(a)*lean/height
        v.z+=r*Math.sin(angle)-6*Math.cos(a)*lean/height
        v.multiplyScalar(.001).applyAxisAngle(new Vector3(0,1,0),-a)
        v.y+=.1
        const test=new Raycaster(v,new Vector3(0,-1,0))
        for(const m of modes){
          const crown=test.intersectObjects(m)[0]?.point.y
          const stock=(crown*1000-packed.y)+6
          assert(stock>0&&stock<12,'Unseated foot at '+side+' / '+level+' / '+pos)
        }
      }
    }
    return {checkFoot,point:out.toArray().map(a=>Math.round(a*1000)),dif:diff,above:1000*(y-f.y)}
  }
}
const bearings=['S','SE','E','NE','N','NW','W','SW']

const output={}
let n=0
for(const [face,row] of Object.entries(traces.relief)){
  const dir=face.slice(0,-1),side=bearings.indexOf(dir),level=+face.at(-1)
  const at=fitted(side,level),count=counts[dir][0][level]
  const known=new Set()
  for(const [pos,depth,height,width,references,lean] of row){
    assert(pos>0&&pos<=count&&depth>160&&depth<370)
    assert(height>8&&height<160&&width>=5&&width<17)
    assert(new Set(references.split(' ')).size>=2)
    const station=modelStation(face,pos)
    assert(!known.has(station))
    known.add(station)
    const {checkFoot,point,dif,above}=at(station,depth*.001)
    assert(Math.abs(dif)<1.5&&above>115&&above<247,face+' #'+pos+' does not meet a crown in both tiers')
    checkFoot(width,lean??0,height)
    const rowData=output[level]??=[]
    rowData.push([...point,height,width,64*side+station,...(lean?[lean]:[])])
    n++
  }
}

const spots={}
let total=0
for(const [face,[marks,refs]] of Object.entries(traces.spots)){
  const side=bearings.indexOf(face.slice(0,-1)),level=Number(face.at(-1))
  assert(side>=0&&refs.length>0)
  const version=level*8+side
  const at=marks.map(j=>modelStation(face,j))
  assert.equal(new Set(at).size,marks.length)
  for(const pos of at){
    assert(!output[level].some(row=>row[5]===64*side+pos),'Trace overlaps a head')
  }
  spots[version]=at
  total+=at.length
}
const register={seats:output,spots}
if(process.argv.includes('--write'))writeFileSync(plan,JSON.stringify(register)+'\n')
else {
  assert.deepEqual(register,JSON.parse(readFileSync(plan,'utf8')))
  await verifyMounts(output)
}
console.log('Verified',total,'dark traces and',n,'first-course projections on',Object.keys(traces.relief).length,'slopes in both models')

// Observe the actual assembled triangles in level coordinates, including
// top winding. A second installation or a misplaced shoulder must fail.
async function verifyMounts(groups){
  // The viewer loads the generated plan. Regeneration must also work
  // before that plan exists, so only import it in verification mode.
  const {installCoverHeads,recordedHeads}=await import('../src/cover-heads.js')
  const root=new Group(),material=new MeshBasicMaterial()
  material.name='black'
  root.add(new Mesh(new BoxGeometry(),material))
  for(const level of Object.keys(groups)){
    const group=new Group()
    group.name='L'+level+'_roof'
    root.add(group)
  }
  installCoverHeads(root)
  installCoverHeads(root)
  const masks=new Map()
  for(const [,id,bits] of recordedHeads.matchAll(/index==(\d+) && \(bit&(\d+)u\)/g))masks.set(+id,+bits)
  for(const [id,marks] of Object.entries(spots))for(const j of marks){
    assert((masks.get(Number(id)*2+(j>>5))>>>j)&1,'Missing registered trace')
  }
  for(const [level,rows] of Object.entries(groups)){
    const layer=root.getObjectByName('L'+level+'_roof')
    assert.equal(layer.children.length,1)
    const [mesh]=layer.children,g=mesh.geometry,p=g.attributes.position
    assert.equal(material,mesh.material)
    assert.equal(p.count,24*rows.length)
    assert.equal(g.index.count,84*rows.length)
    assert(g.userData.coverHeads)
    // The existing black fittings use RGBA. A missing alpha channel
    // requests a second program even when the material itself is shared.
    const tint=g.attributes.color
    assert.equal(tint.itemSize,4)
    assert.equal(tint.count,p.count)
    assert(tint.normalized && tint.array instanceof Uint8Array)
    assert(tint.array.every(x=>x===255))
    for(const [j,[x,y,z,height,d,code,lean=0]] of rows.entries()){
      const position=code%64,side=Math.floor(code/64)
      const index=(Number(level)*8+side)*2+Math.floor(position/32)
      assert(!((masks.get(index)>>>position)&1),'A trace duplicates '+code)
      const along=new Vector3(lean*Math.sin(side*Math.PI/4),height,lean*Math.cos(side*Math.PI/4)).normalize()
      for(let i=0;i<24;i++){
        const normal=new Vector3().fromBufferAttribute(g.attributes.normal,24*j+i)
        assert(Math.abs(normal.lengthSq()-1)<.00001)
        if(i<12)assert(Math.abs(normal.dot(along))<.00001)
        const v=new Vector3().fromBufferAttribute(p,24*j+i).multiplyScalar(1000)
        assert(Math.abs(Math.hypot(v.x-x-lean*Math.sin(side*Math.PI/4)*(v.y-y)/height,v.z-z-lean*Math.cos(side*Math.PI/4)*(v.y-y)/height)-(i<12?.42:.625)*d)<.005)
        assert(Math.abs(v.y-y-(i<6?-6:i<12?height-3:height))<.005)
      }
    }
    for(let t=0;t<g.index.count;t+=3){
      const [a,b,c]=[0,1,2].map(k=>new Vector3().fromBufferAttribute(p,g.index.getX(t+k)))
      const normal=b.sub(a).cross(c.sub(a)).normalize()
      const expected=new Vector3().fromBufferAttribute(g.attributes.normal,g.index.getX(t))
      assert(normal.dot(expected)>.6,'Inverted cap or shaft')
    }
  }
  const setBits=[...masks.values()].reduce((sum,w)=>sum+w.toString(2).replaceAll('0','').length,0)
  assert.equal(total,setBits,'Unmatched crown mask')
}
