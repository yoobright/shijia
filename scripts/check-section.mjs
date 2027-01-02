// Exercise both projection types without a GL context. The browser benchmark
// separately checks program links, draw counts and image parity.
import assert from 'node:assert/strict'
import {BoxGeometry,DirectionalLight,DoubleSide,FrontSide,LessEqualCompare,LinearFilter,Group,InstancedMesh,Matrix4,Mesh,MeshStandardMaterial,OrthographicCamera,
  PerspectiveCamera,Plane,ShaderLib,Vector3} from 'three'
import {shareVertexLayout} from '../src/shared-programs.js'
import {sectionPass,filterSun} from '../src/section.js'
import {statueShadowSpan,sunFrame} from '../src/sun-frame.js'

const mesh=new Mesh(),original=new MeshStandardMaterial(),plaster=new MeshStandardMaterial()
const crop=new Plane(new Vector3(0,0,-1),0)
const statue=new Mesh()
let count=0
mesh.onBeforeShadow=()=>{count++}
original.customProgramCacheKey=()=>'turns'
original.onBeforeCompile=function(s){assert.equal(this,original);s.uniforms.grain={value:1}}
const row={mesh,original,plaster,sectionable:true}
const update=sectionPass([row,{...row,mesh:new Mesh()},{mesh:statue,sectionable:false}],crop)
const shader=()=>({...ShaderLib.standard,uniforms:{}})
const s=shader(),clay=shader()
original.onBeforeCompile(s)
plaster.onBeforeCompile(clay)
assert.match(original.customProgramCacheKey(),/^turns-/)
assert.equal(s.uniforms.grain.value,1)
assert.equal(s.doubleSided,true)
assert.equal(s.uniforms.towerPlane,clay.uniforms.towerPlane)
assert.match(s.fragmentShader,/dot\(vViewPosition,towerPlane.xyz\)/)
assert.match(s.fragmentShader,/vec3 taps\[8\]/)
assert.match(s.fragmentShader,/directLight.visible=dot/)
assert.equal(s.uniforms.towerTaps.value,8)
assert.match(s.fragmentShader,/highp sampler2DShadow towerSunMap/)
const sun=new DirectionalLight()
sun.shadow.mapSize.setScalar(1536)
filterSun(sun.shadow)
const map=sun.shadow.map
assert.equal(map.width,1536)
assert.equal(map.height,1536)
assert.equal(s.uniforms.towerSunMap.value,map.depthTexture)
assert.equal(clay.uniforms.towerSunMap.value,map.depthTexture)
assert.equal(map.depthTexture.compareFunction,LessEqualCompare)
assert.equal(map.depthTexture.minFilter,LinearFilter)
assert.equal(map.depthTexture.magFilter,LinearFilter)
// Compare with the original 17 locations, including both diagonals.
// Keep the strength, spread and fourth moments in each direction.
const centre=Number(s.fragmentShader.match(/shadow=([.\d]+)\*texture\(towerSunMap/)[1])
const values=s.uniforms.taps.value
const native=[[0,0,centre]],packed=[[0,0,1/17]]
for(let k=0;k<values.length;k+=3)native.push(values.subarray(k,k+3))
for(const d of [.5,1])for(const x of [-d,0,d])for(const y of [-d,0,d]){
  if(x||y)packed.push([x,y,1/17])
}
for(let i=0;i<=4;i++)for(let j=0;j<=4-i;j++){
  const moment=points=>points.reduce((a,[x,y,w])=>a+w*x**i*y**j,0)
  assert(Math.abs(moment(native)-moment(packed))<1e-7,`changed shadow moment ${i},${j}`)
}
map.dispose()
// A zoom should neither detach a contact shadow in one step nor change
// the sun direction. Rotate the light, then trace the same zoom both ways.
{
  const cache={needsUpdate:false},fit=sunFrame(sun,cache),lens=sun.shadow.camera
  const target=new Vector3(9,37,7)
  sun.target.position.set(0,31,0)
  const values=()=>[lens.left,lens.right,lens.bottom,lens.top,sun.shadow.normalBias,sun.shadow.bias]
  const wide=[-40,40,-48,53,.042,-.000094]
  for(const [kind,span,radius] of [['timber',5.2,9.5],['stone',4.2,6.65],['bell',1.72,3.85],['statue',2.45,5.3],['facade',8.5,14]]){
    for(const dir of [[1,.08,0],[.02,1,-.22],[-1,.14,.15]]){
      sun.position.set(...dir).normalize().multiplyScalar(118).add(sun.target.position)
      const position=sun.position.clone()
      const path=[]
      for(let i=0;i<=256;i++){
        const half=span*2**(i/256)
        assert.equal(fit(kind,half,target),i<256)
        const frame=values()
        if(!i)assert(Math.abs(lens.right-lens.left-2*radius)<1e-9)
        else{
          const prev=path[i-1]
          assert(frame[1]-frame[0]>=prev[1]-prev[0])
          assert(Math.abs(frame[4]-prev[4])<.00025)
          assert(Math.abs(frame[5]-prev[5])<.0000006)
        }
        path.push(frame)
        cache.needsUpdate=false
        fit(kind,half*(1+1e-14),target)
        assert(!cache.needsUpdate,'a stationary orbit must reuse its shadow')
      }
      assert.deepEqual(values(),wide)
      for(let i=256;i>=0;i--){
        fit(kind,span*2**(i/256),target)
        assert.deepEqual(values(),path[i])
      }
      assert(sun.position.equals(position))
      const left=lens.left,bottom=lens.bottom
      fit(kind,span,target.clone().add(new Vector3(.86,0,.61)))
      for(const shift of [lens.left-left,lens.bottom-bottom]){
        const texels=shift*sun.shadow.mapSize.x/(2*radius)
        assert(Math.abs(texels-Math.round(texels))<1e-8)
      }
      assert.equal(fit(null,Infinity,target),false)
      assert.deepEqual(values(),wide)
    }
  }
}
// In a cut, panning away from the hand must not leave a cropped sun map.
// The other end of the transition is exactly one octave above the close-up.
{
  const hand=new Vector3(-1.22,8.83,1.67)
  assert.equal(statueShadowSpan(1.34,hand),2.45)
  assert.equal(statueShadowSpan(7,hand),7)
  for(const to of [new Vector3(0,9,6),new Vector3(0,16,1),new Vector3(0,2,0)]){
    let prior=2.45
    for(let j=0;j<=256;j++){
      const value=statueShadowSpan(1.34,hand.clone().lerp(to,j/256))
      assert(value>=prior&&value-prior<.11)
      prior=value
    }
    assert.equal(prior,4.9)
  }
}
const depth={}
for(const camera of [new PerspectiveCamera(),new OrthographicCamera()]){
  camera.position.set(61,11,-85)
  camera.lookAt(0,30,0)
  for(const cut of [false,true,true,false]){
    crop.constant+=2.5
    update(camera,cut)
    for(const m of [original,plaster]){
      assert.equal(m.side,cut?DoubleSide:FrontSide)
      assert.equal(m.version,0)
    }
    const v=s.uniforms.towerPlane.value
    for(const dz of [-2,-.001,.001,3]){
      const p=new Vector3(2,40,crop.constant+dz).applyMatrix4(camera.matrixWorldInverse).negate()
      assert.equal(p.dot(v)>v.w,cut&&dz>0)
    }
    mesh.onBeforeShadow(null,null,null,null,null,depth)
    assert.deepEqual(depth.clippingPlanes,cut?[crop]:null)
    assert.equal(statue.onBeforeShadow,Mesh.prototype.onBeforeShadow)
  }
}
assert.equal(count,8)
const mask={}
for(const alphaTest of [0,.42]){
  const packed={isMeshDepthMaterial:true,map:mask,alphaTest}
  mesh.onBeforeShadow(null,null,null,null,null,packed)
  assert.equal(packed.map,alphaTest?mask:null)
}
console.log('Verified shared section planes, side restoration, preserved finish and shadow callbacks')


// A single use of a repeated finish gets only an identity transform,
// including when it has a nontrivial local pose and an exploded parent.
const floor=new Group(),wood=new MeshStandardMaterial(),g=new BoxGeometry()
wood.name='bracket'
const one=new Mesh(g,wood),other=new Mesh(),ring=new InstancedMesh(g,wood,8)
one.position.set(4,3,10)
one.rotation.y=.92
one.scale.set(1.4,1.1,.9)
one.userData.sid=52
floor.position.y=7
floor.add(one,other,ring)
floor.updateMatrixWorld(true)
const placement=one.matrixWorld.clone()
shareVertexLayout(floor)
floor.updateMatrixWorld(true)
const [copy]=floor.children
assert(copy.isInstancedMesh)
assert.equal(copy.geometry,g)
assert.equal(copy.material,wood)
assert.equal(copy.userData.sid,52)
assert.equal(copy.count,1)
const matrix=new Matrix4()
copy.getMatrixAt(0,matrix)
assert(copy.matrixWorld.clone().multiply(matrix).equals(placement))
assert.equal(floor.children[1],other)
assert.equal(floor.children[2],ring)
assert.equal(floor.children.length,3)
console.log('Verified identity draw, geometry, placement, material and sibling ordering')

const separate=new Group()
const solo=new Mesh(g,wood),clear=new Mesh(g,new MeshStandardMaterial({transparent:true}))
clear.material.name='clear'
separate.add(solo,clear)
shareVertexLayout(separate)
assert(separate.children[0].isInstancedMesh)
assert.equal(separate.children[1],clear)
