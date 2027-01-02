// Standalone Node check. --trial exercises odd/even and repeated run counts
// in this process only, before any grid or shader module reads the JSON.
import assert from 'node:assert/strict'
import {InstancedMesh,Group,Matrix4,ShaderLib} from 'three'
import rows from '../src/eave-rows.json' with {type:'json'}
import {doc,overview,detail} from './bearing-fixtures.mjs'
const trial=process.argv.includes('--trial')
const faces=['S','SE','E','NE','N','NW','W','SW']
if(trial)for(const [i,n] of [29,30,31,32,34,36,32,29].entries())
  rows.measuredRuns[faces[i]+5]=n
const {fitPanBed,separatePans}=await import('../src/pan-bed.js')
const {seatSlope}=await import('../src/spire.js')
const {fitRoof}=await import('../src/roof-fit.js')
const {roofFinish}=await import('../src/roof-finish.js')
const {eaves}=await import('../src/roof-tiles.js')
const roof=doc.meshes.flatMap(o=>o.primitives).filter(p=>p.material===34)
const mat={map:true,normalMap:true,userData:{surface:'pan'}}
roofFinish(mat)
const prog={...ShaderLib.standard,uniforms:{}}
mat.onBeforeCompile(prog)
const {fragmentShader:f,vertexShader:v}=prog,table=prog.uniforms.eaveRuns.value
// The pan bed, colour map, slope, direct rays and sky need one pitch.
// Guard against accidentally using the 0/1 crown marker in division.
assert.match(v,/tileSize\.x\s*=\s*\.828427\d+\s*\*\s*tileSize\.w\s*\/\s*count/)
assert.match(v,/pitchOrMark=tileCover\?.*?:tileSize\.x;/)
assert.match(v,/vRoll=vec4\([^;]*pitchOrMark/)
assert.match(v,/!tileCover\) vMapUv\.x=bay\*\.2/)
assert.match(f,/channelSlope=cover\?0\.:.*\/vRoll\.z/)
for(const key of ['toAxis','axes'])assert.match(f,new RegExp(key+'=[^;]*\\*vRoll\\.z;'))
const tau=Math.tan(Math.PI/8)
const expected=(k,side)=>rows.measuredRuns[side+k]??rows.ordinaryPerFace[k]
const near=(a,b)=>Math.abs(a-b)<.00001
let triangles=0,checks=0
for(const hi of [false,true])for(const prim of roof){
  const g=hi?detail(prim):overview(prim).clone()
  const level=eaves.findIndex(q=>g.attributes.position.getY(0)<q.below)
  if(trial&&level!==5)continue
  const group=new Group(),o=new InstancedMesh(g,mat,8),axis=new Matrix4()
  for(let i=0;i<8;i++)o.setMatrixAt(i,axis.makeRotationY(i*Math.PI/4))
  group.add(o)
  const orig=g.index.count/3
  separatePans(group)
  const seen=new Set(),shapes=new Map()
  for(const mesh of group.children){
    if(!mesh.count)continue
    const grid=mesh.geometry,run=grid.userData.panRun??rows.ordinaryPerFace[level]
    for(let i=0;i<mesh.count;i++){
      mesh.getMatrixAt(i,axis)
      const j=(8+Math.round(4*Math.atan2(axis.elements[8],axis.elements[10])/Math.PI))%8
      assert(!seen.has(j));seen.add(j)
      assert.equal(run,expected(level,faces[j]),'Wrong bed on '+faces[j]+level)
      assert.equal(table[6*j+level],run+1,'Wrong shader pitch on '+faces[j]+level)
    }
    if(shapes.has(run)){assert.equal(shapes.get(run),grid);continue}
    shapes.set(run,grid)
    seatSlope(grid,34);fitRoof(grid,34);fitPanBed(grid,34)
    const {position:p,panBed:b,normal:n}=grid.attributes
    const span=2*tau*eaves[level].front,pitch=span/(run+1)
    let pan=0,shoulder=0,riseBad=0,oldBad=0,peak=0
    const first=eaves[level].front
    for(let i=0;i<p.count;i++){
      const x=p.getX(i),z=p.getZ(i)
      if(Math.abs(x)>Math.min(2*pitch,.49*tau*z)||z>first-.34||z<first-2.5)continue
      const axis=x/pitch+(run+1)%2*.5
      const dx=Math.abs(axis-Math.round(axis)),d=.5-dx
      const ref=.013-.029*(1-Math.min(1,16*d*d))
      const lift=p.getY(i)-b.getX(i)
      if(!near(lift,ref))riseBad++
      const old=x/eaves[level].pitch+(rows.ordinaryPerFace[level]+1)%2*.5
      const stale=.013-.029*(1-Math.min(1,16*(old-Math.floor(old)-.5)**2))
      if(Math.abs(lift-stale)>.0001)oldBad++
      peak=Math.max(peak,Math.abs(lift-stale))
      if(near(d,0))pan++
      if(near(d,.25))shoulder++
      assert(Math.abs(Math.hypot(n.getX(i),n.getY(i),n.getZ(i))-1)<.001)
    }
    assert.equal(riseBad,0,'Channel height out of phase '+level+'/'+run)
    assert(pan&&shoulder,'Unresolved channel '+level+'/'+run)
    if(run!==rows.ordinaryPerFace[level])assert(oldBad>0,'Fixture does not distinguish a stale pitch')
    if(level===5 || level===3&&run===37)console.log(hi?'near':'far',level,run,(1000*pitch).toFixed(3),'mm','trough/shoulder',pan,shoulder,'default error',oldBad,(peak*1000).toFixed(2)+' mm','tri',grid.index.count/3)
    triangles+=mesh.count*(grid.index.count/3-orig)
    checks++
  }
  assert.equal(seen.size,8)
}
console.log('Checked',checks,'beds in both LODs. Additional triangles vs source',triangles/2,'per LOD.')
