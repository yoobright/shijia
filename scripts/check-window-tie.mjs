// Independent rays on the installed overview, streamed posts and full GLB.
// Coordinates in the SE facade plane are metres. No photos or scores are
// used by this test. It checks the fit, not a load-bearing hypothesis.
import assert from 'node:assert/strict'
import {Box3,DoubleSide,Matrix4,Raycaster,Vector3} from 'three'
import {untextured} from './untextured.mjs'
import {assembleTower} from '../src/assemble.js'
import {installWindowTie} from '../src/window-tie.js'
import {detail} from './bearing-fixtures.mjs'
import {fitStreamPart} from '../src/stream.js'

const rot=Math.PI/4,axis=new Vector3(0,1,0)
const eye=new Vector3(),ray=new Raycaster()
const direction=new Vector3(0,0,-1).applyAxisAngle(axis,rot)
const box=new Box3(new Vector3(-2.53,18.41,10.85),new Vector3(2.53,20.52,11.62))
const hits=(objects,x,h)=>{
  ray.set(eye.set(x,h,11.80).applyAxisAngle(axis,rot),direction)
  return ray.intersectObjects(objects,false).map(f=>11.80-f.distance)
}
for(const mode of ['overview','detail','master']){
  const scene=await untextured(mode==='master'?'yingxian':'overview')
  for(const o of assembleTower(scene))o.updateMatrix()
  installWindowTie(scene)
  scene.updateMatrixWorld(true)
  const local=new Matrix4().makeRotationY(-rot)
  const ties=[],posts=[],screens=[]
  const m=new Matrix4(),one=new Matrix4()
  scene.traverse(o=>{
    if(!o.isMesh)return
    let g=o.geometry
    const {sid,chunk,windowTie}=g.userData
    if(windowTie){
      assert.equal(o.count,1,'only one facade should receive the fitting')
      assert.equal(o.parent.name,'L2_二层')
      assert.equal(chunk,undefined)
      for(const a of Object.values(g.attributes))assert(a.array.every(Number.isFinite))
      ties.push(o)
    }
    if(o.material.name!=='post'&&!/^(red_red62|post_red61|cedar_wood63|timber_wood64|edge_wood65)$/.test(o.material.name))return
    if(mode==='detail'&&sid===203){
      const q=detail({extras:g.userData})
      fitStreamPart(q,g,sid)
      o.geometry=g=q
    }
    if(!g.boundingBox)g.computeBoundingBox()
    for(let i=0;i<(o.isInstancedMesh?o.count:1);i++){
      m.multiplyMatrices(local,o.matrixWorld)
      if(o.isInstancedMesh){o.getMatrixAt(i,one);m.multiply(one)}
      if(g.boundingBox.clone().applyMatrix4(m).intersectsBox(box)){
        ;(o.material.name==='post'?posts:screens).push(o)
        break
      }
    }
  })
  assert.equal(ties.length,2)
  assert(posts.length&&screens.length)
  const iron=ties.filter(o=>o.material.name==='iron')
  const plank=ties.filter(o=>o.material.name==='cedar')
  assert(iron.length&&plank.length)
  for(const o of [...ties,...posts,...screens])o.material.side=DoubleSide
  let gap=0,samples=0
  for(const center of [20.379,18.553])for(const sign of [-1,1]){
    for(const delta of [-.058,-.032,0,.024,.058]){
      const h=center+delta
      for(let i=-10;i<=10;i++){
        const x=sign*(2.116-.035*(h-18.195)/2.907)+.021*i
        const strap=hits(iron,x,h).filter(v=>v>11)
        const post=hits(posts,x,h)[0]
        assert(Number.isFinite(post)&&strap.length>=2)
        gap=Math.max(gap,Math.abs(Math.min(...strap)-post))
        samples++
      }
    }
  }
  assert(gap<.00001,'collar separates from post or cuts into a shaft')
  const h=(18.553+20.379)/2
  const board=hits(plank,0,h),line=hits(iron,0,h),mullion=hits(screens,0,h)
  assert(board.length>=2&&line.length>=2&&mullion.length>0)
  const clear=Math.min(...line)-board[0]
  assert(clear>.032&&clear<.036)
  assert(Math.min(...board)-mullion[0]>.09)
  // No extension through a jamb, reversed brace or unintended second
  // line. Inspect either side of the central crossing independently.
  for(let i=-15;i<=15;i++){
    const x=i*.11
    for(const [side,kit] of [[-1,plank],[1,iron]]){
      const y=h+side*x*.913/1.735
      const r=hits(kit,x,y)
      assert(r.length>=2)
      assert(Math.min(...r)>Math.max(...hits(screens,x,y))+.04)
    }
  }
  const faces=ties.reduce((n,o)=>n+o.geometry.index.count/3,0)
  assert(faces<750)
  console.log(mode,faces,'triangles, strap checks',samples,'max gap mm',+(gap*1000).toFixed(5),
    'clear between wire and timber mm',+(clear*1000).toFixed(2))
}
