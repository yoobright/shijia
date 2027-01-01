import {checkGalleryEnds} from './check-gallery-ends.mjs'
import {checkPlaqueTies} from './check-plaque-ties.mjs'
// Ray-test each finished opening after the south and north instances
// have parted. This covers the actual bases of the streamed tier too.
import assert from 'node:assert/strict'
import {Color,DoubleSide,Matrix4,Mesh,Raycaster,Vector3} from 'three'
import {untextured} from './untextured.mjs'
import {chamberLight,courtExposure} from '../src/chamber.js'
import {openNorth} from '../src/north-opening.js'
import {assembleTower} from '../src/assemble.js'

const ray=new Raycaster(),north=new Vector3(0,0,1)
function near(x,y,key){
  assert(Number.isFinite(x)&&Math.abs(x-y)<.00003,key+' '+x+' expected '+y)
}
for(const source of ['overview','yingxian']){
  const root=await untextured(source)
  for(const o of assembleTower(root))o.updateMatrix()
  root.updateMatrixWorld(true)
  checkPlaqueTies(root,source)
  checkGalleryEnds(root,source)
  // A repeated assembly must not remove the south bridge.
  openNorth(root)
  const groups=new Map(),south=new Map()
  const names=['wall','post','postlit','red','edge','photo_ni','board_wood71','under','timber_porch29','stone_rock6','photo_inside_passage_e','photo_inside_passage_w','photo_inner_earth_warm']
  const tmp=new Matrix4()
  root.traverse(o=>{
    if(!o.isMesh||!names.includes(o.material.name))return
    const g=o.geometry
    if(!g.boundingBox)g.computeBoundingBox()
    for(let j=0;j<(o.isInstancedMesh?o.count:1);j++){
      if(o.isInstancedMesh)o.getMatrixAt(j,tmp)
      else tmp.identity()
      tmp.premultiply(o.matrixWorld)
      const {min,max}=g.boundingBox.clone().applyMatrix4(tmp)
      if(min.x>2.5||max.x< -2.5||min.y>12.11||max.y<3.63)continue
      if(o.material.name==='wall'&&min.z>10&&max.z<13){
        if(max.x>1.915&&min.x< -1.915)assert.equal(g.index.count,54,'keep south bridge')
      }
      const pick=max.z>=10&&min.z<=16?south:groups
      if(pick===groups&&(min.z> -10||max.z< -13))continue
      if(g.userData.northOpening){
        assert(!g.userData.chunk,'fitted opening must be resident')
        for(const a of Object.values(g.attributes))assert(a.array.every(Number.isFinite))
      }
      const copy=new Mesh(g,o.material)
      copy.material.side=DoubleSide
      copy.matrixWorld.copy(tmp)
      const key=o.material.name
      if(!pick.has(key))pick.set(key,[])
      pick.get(key).push(copy)
    }
  })
  southGate(south,source)
  const hits=(key,x,h,r)=>{
    ray.set(new Vector3(-x,h,-r),north)
    ray.far=r-9.96
    return ray.intersectObjects(groups.get(key),false).map(hit=>r-hit.distance)
  }
  for(const x of [-1.577,-.362,.269,1.572]){
    for(const y of [7.82,8.978,9.901,11.986]){
      assert(!hits('wall',x,y,13).length&&!hits('photo_inner_earth_warm',x,y,13).length,'earth fills gate')
      const a=hits('postlit',x,y,12.2)
      near(a[0],11.648,'screen face')
      near(a.at(-1),11.58,'screen back')
    }
  }
  let least=Infinity
  // Sample the actual post and both splayed arrises from inside the bay.
  for(const sign of [-1,1]){
    for(const [min,max,back,front] of [[7.675,12.001,11.58,11.648],[7.434,7.675,11.518,11.865]]){
      for(let i=1;i<32;i++)for(let k=1;k<12;k++){
        ray.set(new Vector3(0,min+i*(max-min)/32,-back-k*(front-back)/12),new Vector3(sign,0,0))
        ray.far=2.55
        const post=ray.intersectObjects(groups.get('post'),false)[0]
        const board=ray.intersectObjects(groups.get('postlit'),false)[0]
        assert(board,'missing profile')
        if(!post)continue
        least=Math.min(least,post.distance-board.distance)
      }
    }
    const x=1.003*sign
    const rear=hits('board_wood71',x,7.78,12.8).at(-1)
    near(rear,12.166,'inscription back')
    near(hits('photo_ni',x,7.78,12.8)[0],12.208,'inscription face')
    near(hits('under',x,7.82,12.3)[0],rear,'brace head')
    near(hits('under',x,7.541,12.3).at(-1),hits('postlit',x,7.541,12.3)[0],'brace foot')
    assert(hits('edge',x,7.50,12.5).at(-1)>12.208,'diamond cuts through inscription')
    near(hits('red',x,7.330,12)[0],11.853,'diamond seat')
  }
  assert(Number.isFinite(least)&&least>=.001,'screen across post '+least)
  console.log(source,'north portal, 68 mm board and both brace seats, sampled post clearance (mm)',(least*1000).toFixed(2))
}

// Check the installed solids, not the inferred profiles used to cut them.
// Weld UV seams by position. Every edge needs exactly one opposite edge.
function paired(g){
  const edges=new Set(),id=[]
  const {position:p}=g.attributes
  for(const attr of Object.values(g.attributes))assert(attr.array.every(Number.isFinite))
  for(let j=0;j<p.count;j++)id.push([p.getX(j),p.getY(j),p.getZ(j)].join(','))
  const ix=g.index.array
  for(let j=0;j<ix.length;j+=3)for(let k=0;k<3;k++){
    const a=id[ix[j+k]],b=id[ix[j+(k+1)%3]],e=a+' '+b
    assert(a!==b&&!edges.has(e),'collapsed or repeated return')
    edges.add(e)
  }
  for(const edge of edges)assert(edges.has(edge.split(' ').reverse().join(' ')),'open wall joint')
}

function southGate(rows,source){
  const up=new Vector3(0,1,0)
  const get=kind=>rows.get(kind)
  const trim=get('wall').filter(m=>m.geometry.boundingBox.max.z>15)
  const plinth=get('stone_rock6').filter(m=>Math.abs(m.geometry.boundingBox.max.z-15.154)<.0001)
  assert.equal(trim.length,1)
  assert.equal(plinth.length,1)
  for(const o of [...trim,...plinth])paired(o.geometry)
  const count=(trim[0].geometry.index.count+plinth[0].geometry.index.count)/3
  assert(count<=440,'wall triangle budget')
  const height=objects=>ray.intersectObjects(objects,false).map(hit=>hit.point.y)
  for(const sign of [-1,1]){
    for(const x of [.0547,1.183,1.6185,1.7973]){
      ray.set(new Vector3(sign*x,6.92,14.953),up)
      ray.far=1
      const wood=height(get('post'))
      near(wood[0],7.345,'vestibule soffit')
      near(wood[1],7.492,'ceiling top')
      near(wood[2],wood[1],'architrave seat')
      if(x<1.62)near(height(get('red')).filter(h=>h<7.49).at(-1),wood[0],'door head')
    }
    for(const r of [12.47,13.23,14.57,15.05]){
      for(const x of [1.746,1.795,1.839]){
        ray.set(new Vector3(sign*x,7.11,r),up)
        ray.far=.55
        near(height(trim)[0],7.345,'masonry shoulder')
        near(height(get('post'))[0],7.345,'ceiling on wall')
      }
    }
  }
  let gap=Infinity
  for(const sign of [-1,1])for(let i=0;i<96;i++){
    const h=3.635+(i+.5)*3.856/96
    const o=new Vector3(2.235*sign,h,15.038)
    ray.far=.76
    for(let k=-8;k<=8;k++){
      const a=k*.155
      ray.set(o,new Vector3(Math.sin(a),0,-Math.cos(a)))
      const pole=ray.intersectObjects(get('timber_porch29'),false)[0]
      const shell=ray.intersectObjects(h<4.215?plinth:trim,false)[0]
      assert(pole&&shell,'missing column or masonry')
      gap=Math.min(gap,shell.distance-pole.distance)
    }
  }
  assert(gap>.0005&&gap<.008,'pillar cut '+gap)
  for(const key of ['photo_inside_passage_w','photo_inside_passage_e']){
    near(get(key)[0].geometry.boundingBox.max.z,12.16,'mural return')
  }
  console.log(source,'south vestibule, paired walls,',count,'triangles, sampled clearance (mm)',(gap*1000).toFixed(2))
}

// Approach and section views recover the registered base colours, including
// materials installed while streaming. The left and right sills in the
// porch share one scalar with the chamber, even in a cutaway.
const light=chamberLight()
const swatch=['photo_gate_sill','photo_inner_dado','坐像','photo_ni'].map(name=>({name,color:new Color(.7,.6,.5)}))
for(const entry of swatch)light.register(entry)
let previous=0
for(let k=0;k<=280;k++){
  light.expose({position:{x:0,z:30-.1*k}},false,true)
  const r=swatch[0].color.r
  assert(r>=previous&&r-previous<.018,'non-monotonic opening exposure')
  previous=r
}
for(const x of [30,11,0])for(const open of [false,true]){
  light.expose({position:{x,z:0}},open,true)
  if(open||x<=11){
    near(courtExposure.value,0,'interior transition')
    for(const {color} of swatch)near(color.r,.7,'recovered material')
  }else near(courtExposure.value,1,'exterior exposure')
}
