// Independent rays on the installed overview, streamed posts and full GLB.
// Coordinates in the SE facade plane are metres. No photos or scores are
// used by this test. It checks the fit, not a load-bearing hypothesis.
import assert from 'node:assert/strict'
import {mkdirSync} from 'node:fs'
import {Box3,DoubleSide,Matrix4,Raycaster,Vector3} from 'three'
import {untextured} from './untextured.mjs'
import {assembleTower} from '../src/assemble.js'
import {installWindowTie} from '../src/window-tie.js'
import {checkWindowCuts} from './check-window-cuts.mjs'

const rot=Math.PI/4,axis=new Vector3(0,1,0)
const eye=new Vector3(),ray=new Raycaster()
const direction=new Vector3(0,0,-1).applyAxisAngle(axis,rot)
const box=new Box3(new Vector3(-2.53,18.41,10.85),new Vector3(2.53,20.79,11.62))
const hits=(objects,x,h)=>{
  ray.set(eye.set(x,h,11.80).applyAxisAngle(axis,rot),direction)
  return ray.intersectObjects(objects,false).filter(f=>f.distance<1.2).map(f=>11.80-f.distance)
}
if(process.argv[2])mkdirSync(process.argv[2],{recursive:true})
for(const mode of ['overview','detail','master']){
  const scene=await untextured(mode==='master'?'yingxian':'overview')
  for(const o of assembleTower(scene))o.updateMatrix()
  installWindowTie(scene)
  scene.updateMatrixWorld(true)
  checkWindowCuts(scene,mode,process.argv[2]&&process.argv[2]+'/'+mode+'.json')
  const local=new Matrix4().makeRotationY(-rot)
  const ties=[],posts=[],screens=[]
  const m=new Matrix4(),one=new Matrix4()
  scene.traverse(o=>{
    if(!o.isMesh)return
    const g=o.geometry
    const {chunk,windowTie}=g.userData
    if(windowTie){
      assert.equal(o.count,1,'only one facade should receive the fitting')
      assert.equal(o.parent.name,'L2_二层')
      assert.equal(chunk,undefined)
      for(const a of Object.values(g.attributes))assert(a.array.every(Number.isFinite))
      ties.push(o)
    }
    if(o.material.name!=='post'&&!/^(red_red62|post_red61|cedar_wood63|timber_wood64|edge_wood65)$/.test(o.material.name))return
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
  let gap=0,samples=0,pins=0,seats=0
  for(const center of [20.526,18.553])for(const sign of [-1,1]){
    for(const delta of [-.058,-.032,0,.024,.058]){
      const h=center+delta
      for(let i=-10;i<=10;i++){
        const x=sign*(2.116-.035*(h-18.195)/2.907)+.021*i
        const strap=hits(iron,x,h),post=hits(posts,x,h)
        assert(post.length>=2&&strap.length>=4)
        // Deduplicate any shared triangle edge at a ray hit.
        for(const z of [post[0],post.at(-1)]){
          const layer=strap.filter(u=>Math.abs(u-z)<.04)
          assert(layer.length>=2,JSON.stringify({x,h,post,strap,z}))
          gap=Math.max(gap,Math.abs((z===post[0]?Math.min(...layer):Math.max(...layer))-z))
          samples++
        }
      }
    }
  }
  assert(gap<.00001,'collar separates from post or cuts into a shaft')
  // Look up through the open lips, clear of the strap behind them.
  // Each slot has two solid ribs. Its ends narrow towards the fastening.
  let openings=0
  for(const sign of [-1,1]){
    for(const [near,far] of [[1.855,1.814],[2.322,2.389]]){
      let last=Infinity
      for(let i=0;i<=4;i++){
        const x=sign*(near+(far-near)*i/4)
        ray.set(eye.set(x,20.40,11.284).applyAxisAngle(axis,rot),axis)
        const cuts=ray.intersectObjects(iron,false)
          .map(r=>r.distance).filter(y=>y<.22)
          .filter((y,j,a)=>j===0||y-a[j-1]>.00001)
        assert.equal(cuts.length,4,'a folded rib is absent or blocks the slot')
        const gap=cuts[2]-cuts[1]
        for(const j of [0,2])assert(Math.abs(cuts[j+1]-cuts[j]-.020)<.0006)
        assert(gap>.0399&&gap<.0601&&gap<last,'expected tapered lug slots')
        last=gap
        openings++
      }
    }
  }
  const h=(18.553+20.526)/2, fall=(20.526-18.553)/(2*1.735)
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
      const y=h+side*x*fall
      const r=hits(kit,x,y)
      assert(r.length>=2)
      assert(Math.min(...r)>Math.max(...hits(screens,x,y))+.04)
    }
  }
  // The stubs stop against fixed jambs on both sides. A ray down
  // the pin axis must not run through either the post or the lattice.
  for(const center of [18.553,20.526])for(const sign of [-1,1]){
    for(const x of [sign*1.773,sign*2.430]){
      const y=center+.002-(center>20?(Math.abs(x)>2?.053:.047):0.)
      const rail=hits(screens,x,y),clamp=hits(iron,x,y)
      assert(rail.length>=2&&clamp.length>=4)
      assert.equal(hits(posts,x,y).length,0)
      for(const z of [rail[0],rail.at(-1)]){
        const delta=Math.min(...clamp.map(t=>Math.abs(z-t)))
        assert(delta<.00001,'pin fails to meet fixed jamb')
        pins++
      }
      assert(!clamp.some(t=>t>rail.at(-1)+.00001&&t<rail[0]-.00001))
    }
  }
  // Check the bottom and the 16 mm return below it separately. End
  // area on a vertical cut alone cannot establish bearing from beneath.
  for(const sign of [-1,1])for(let i=0;i<9;i++){
    const x=sign*(1.735-.004-.0095*i),bottom=h-x*fall-.106
    const face=11.21885-.1818504*(bottom-18.195)/2.907
    for(const depth of [.219,.24,.26,.28]){
      ray.set(eye.set(x,17.96,face+depth).applyAxisAngle(axis,rot),axis)
      const levels=o=>ray.intersectObjects(o,false).map(r=>17.96+r.distance)
      const underside=levels(plank)[0],shoe=levels(iron)
      assert(Math.abs(underside-bottom)<.00001)
      for(const y of [underside,underside-.016]){
        assert(shoe.some(a=>Math.abs(a-y)<.00001),'shoe separates from plank')
      }
      seats++
    }
  }
  const faces=ties.reduce((n,o)=>n+o.geometry.index.count/3,0)
  // One local assembly including opposed straps, the pin ends and both shoes.
  assert(faces<=1710)
  console.log(mode,faces,'triangles, strap checks',samples,'max gap mm',+(gap*1000).toFixed(5),
    'lug slots',openings,'jamb faces',pins,'bearing checks',seats,'clear between wire and timber mm',+(clear*1000).toFixed(2))
}
