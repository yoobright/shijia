import assert from 'node:assert/strict'
import {Box3,DoubleSide,Mesh,MeshBasicMaterial,Raycaster,Vector3} from 'three'
import {detail,doc} from './bearing-fixtures.mjs'
import {fitStreamPart} from '../src/stream.js'

// The first triple locates the starting ring on the assembled
// sign. The other end must meet the named support in all three views.
// Coordinates in millimetres, relative to one face of the octagon.
const members=[
  [197,[-4655.6,8337.18,15611.16],[-4710,9272,15043],'under'],
  [201,[4655.6,8334.68,15615.49],[4710,9272,15043],'under'],
]
for(const hand of [-1,1]){
  for(const [sid,x,y,z] of [[297,1130,21863.51,12627.03],[303,986,21805.25,12033.77],
    [291,969,21833.43,11953.99],[307,972.4,21867.72,11956.56]]){
    members.push([sid,[hand*x,y,z],[hand*1200,22627,11867],'timber_wood31'])
  }
  const upper3=[hand*826,30508,12159],lower3=[hand*826,29635,11213]
  const arm3=[hand*1844,30783,11498],rail3=[hand*1267,30003,10820]
  members.push([405,upper3,arm3,'cedar_wood32'],[405,arm3,upper3,'board_wood74'])
  members.push([405,lower3,rail3,'red'],[405,rail3,lower3,'board_wood74'])
  members.push([543,[hand*900,40050.083,11035.500],
    hand<0?[-1806.975,39498.668,11274.692]:[1855.578,39496.687,11275.551],'board_wood76'])
  members.push([543,[hand*1700,38657,10396.5],
    hand<0?[-1804.979,38708.815,10534.322]:[1840.790,38712.794,10544.904],'board_wood76'])
  const upper=[hand*2008.561,47069.458,10824.896]
  members.push([638,[hand*1334.889,47510.867,10392.785],upper,'board_wood76'])
  members.push([638,upper,[hand*1334.889,47510.867,10392.785],'timber_wood31'])
  members.push([638,[hand*1700,46395,9809],[hand*1849.596,46458.628,9913.077],'board_wood76'])
}

function section(g,centre,radius,sides=8){
  const p=g.attributes.position,points=[]
  for(let i=0;i<p.count;i++){
    const v=new Vector3().fromBufferAttribute(p,i)
    if(v.distanceTo(centre)>.016)continue
    if(points.every(q=>q.distanceTo(v)>.0001))points.push(v)
  }
  assert.equal(points.length,sides,'incomplete section at '+centre.toArray())
  const mid=new Box3().setFromPoints(points).getCenter(new Vector3())
  assert(mid.distanceTo(centre)<.000025,'displaced ring')
  assert(points.every(q=>Math.abs(q.distanceTo(mid)-radius)<.000025),
    'distorted section at '+centre.toArray())
  return [mid,...points]
}

function mount(mesh,a,b,sid){
  const g=mesh.geometry
  const upper=sid===543?a.y>39:a.y>47
  const radius=sid===405 ? .005 : sid<543 ? .013 : upper ? .005 : .0055
  const fixed=section(g,a,radius),moving=section(g,b,radius)
  if(sid===638&&a.y>47){
    // The upper main tie and its neighbour are separate members.
    // Their entire swept sections must be separated, even between
    // the points sampled by the ray checks below.
    const sign=Math.sign(a.x)
    const main=[
      section(g,new Vector3(sign*1.190,47.113958,10.867595),.008,10),
      section(g,new Vector3(sign*1.112,47.609415,10.299849),.008,10)
    ]
    const inner=Math.max(...main.flat().map(p=>sign*p.x))
    const outer=Math.min(...fixed.concat(moving).map(p=>sign*p.x))
    assert(outer>inner,'upper plaque stays cross on side '+sign)
  }
  const axis=b.clone().sub(a).normalize()
  if(g.userData.sid!=null)assert(!g.userData.chunk,'ties must be resident')
  for(const r of [fixed,moving]){
    for(const v of r)assert(Math.abs(v.clone().sub(r[0]).dot(axis))<.00002,'leaning end')
  }
  const world=mesh.matrixWorld
  return [fixed[0].applyMatrix4(world),moving.map(q=>q.applyMatrix4(world))]
}

const primitives=new Map(doc.meshes.flatMap(m=>m.primitives).map(p=>[p.extras?.sid,p]))
const solid=new MeshBasicMaterial({side:DoubleSide})
function scenePieces(root){
  const pieces=[]
  root.traverseVisible(m=>{
    if(!m.isMesh)return
    const g=m.geometry
    if(!g.boundingBox)g.computeBoundingBox()
    for(let i=0;i<(m.isInstancedMesh?m.count:1);i++){
      const mat=m.matrixWorld.clone()
      if(m.isInstancedMesh){
        m.getMatrixAt(i,mat)
        mat.premultiply(m.matrixWorld)
      }
      const visible=new Mesh(g,solid)
      visible.matrixWorld.copy(mat)
      visible.name=m.material.name
      pieces.push({visible,box:g.boundingBox.clone().applyMatrix4(mat)})
    }
  })
  return pieces
}
function detailed(item){
  const {visible}=item,base=visible.geometry
  const {sid,chunk}=base.userData
  if(!chunk)return visible
  if(!item.high){
    const g=detail(primitives.get(sid))
    fitStreamPart(g,base,sid)
    item.high=new Mesh(g,solid)
    item.high.matrixWorld.copy(visible.matrixWorld)
    item.high.name=visible.name
  }
  return item.high
}

// Photography only establishes the short line segments and the loop locations.
// Check the assembled mesh through the actual opening and twice on the
// forged rim. Follow every edge through the bends, including the side
// nearest the bracket. A straight centreline alone can miss interference.
function checkEyes(mesh,start,end,targets){
  const g=mesh.geometry,matrix=mesh.matrixWorld
  const diff=end.clone().sub(start),len=diff.length(),axis=diff.clone().normalize()
  const side=new Vector3(-axis.z,0,axis.x).normalize(),up=side.clone().cross(axis)
  for(const [t,drop] of (start.x>0?[[.149,.005],[.615,.024]]:[[.184,.033]])){
    const centre=start.clone().addScaledVector(diff,t).addScaledVector(up,-drop)
    for(const y of [-.012,0,.012]){
      const a=centre.clone().addScaledVector(up,y).addScaledVector(side,-.025).applyMatrix4(matrix)
      const ray=new Raycaster(a,side.clone().transformDirection(matrix),0,.05)
      const hits=ray.intersectObject(mesh,false)
      assert(y===0?hits.length===0:hits.length>=2,'closed eye or missing rim')
    }
  }
  const p=g.attributes.position
  const pts=Array.from({length:p.count},(_,i)=>new Vector3().fromBufferAttribute(p,i))
  const along=pts.map(v=>v.clone().sub(start).dot(axis))
  const inside=pts.map((v,i)=>v.distanceTo(start.clone().addScaledVector(axis,along[i]))<.058&&
    along[i]>-.001&&along[i]<len+.001)
  const edges=new Map()
  const a=g.index.array
  let volume=0
  for(let i=0;i<a.length;i+=3){
    if(!inside[a[i]])continue
    const [v,w,x]=[a[i],a[i+1],a[i+2]]
    assert(inside[w]&&inside[x])
    const cross=pts[w].clone().sub(pts[v]).cross(pts[x].clone().sub(pts[v]))
    assert(cross.length()>1e-8)
    volume+=pts[v].clone().sub(start).dot(cross)/6
    for(const [j,k] of [[v,w],[w,x],[x,v]]){
      const key=j+','+k
      assert(!edges.has(key))
      edges.set(key,k+','+j)
      // End rings are seated. Only test edges from the first exposed
      // cross section to the last. The cut faces are tested separately.
      if(j>k||along[j]<.04||along[k]<.04||along[j]>len-.04||along[k]>len-.04)continue
      const origin=pts[j].clone().applyMatrix4(matrix)
      const d=pts[k].clone().applyMatrix4(matrix).sub(origin)
      const ray=new Raycaster(origin,d.clone().normalize(),.00001,d.length())
      assert.equal(ray.intersectObjects(targets,false).length,0,'obstructed bend or eye')
    }
  }
  for(const reverse of edges.values())assert(edges.has(reverse),'open seam')
  assert(volume>0)
  assert.equal(inside.filter(Boolean).length-edges.size/6,start.x>0?-2:0,'stay topology')
}

export function checkPlaqueTies(root,source){
  const pieces=scenePieces(root)
  for(const streamed of source==='overview'?[false,true]:[false]){
    let rays=0,smallest=Infinity,largest=0
    for(const [sid,from,to,wood]of members){
      const local=new Vector3(...from).multiplyScalar(.001)
      const end=new Vector3(...to).multiplyScalar(.001)
      const candidates=pieces.filter(({visible:m})=>{
        if(m.name!=='iron')return false
        const g=m.geometry
        if(source==='overview')return g.userData.sid===sid
        const p=g.attributes.position
        for(let i=0;i<p.count;i++){
          if(new Vector3().fromBufferAttribute(p,i).distanceTo(local)<.016)return true
        }
        return false
      })
      assert.equal(candidates.length,1,'rod '+sid)
      const [foot,head]=mount(candidates[0].visible,local,end,sid)
      const path=new Box3().setFromPoints([foot,...head]).expandByScalar(.06)
      const targets=pieces.filter(p=>p!==candidates[0]&&p.box.intersectsBox(path))
        .map(p=>streamed?detailed(p):p.visible)
      const bent=sid===405&&local.y>30.42
      if(bent&&local.y<end.y)checkEyes(candidates[0].visible,local,end,targets)
      // Both ends of each bent stay are straight for at least 66 mm.
      const d=head[0].clone().sub(foot)
      const span=d.length(),reach=bent ? .065 : .75*span
      for(const tip of head){
        // From the free shaft follow the centreline and all eight
        // generators of the rod, including the side nearest the soffit.
        const start=tip.clone().addScaledVector(d,-reach/span)
        const ray=new Raycaster(start,d.clone().normalize(),0,reach)
        const hits=ray.intersectObjects(targets,false)
        assert(hits.length>0,'open tie '+sid)
        assert(hits.every(h=>h.object.name===wood),'obstruction '+sid+' '+hits.map(h=>h.object.name))
        const depth=reach-hits[0].distance
        assert(depth>.006&&depth<.065,'edge or through bearing '+sid+' '+depth)
        assert(hits.every(h=>Math.abs(h.distance-hits[0].distance)<.0001),'exits support '+sid)
        smallest=Math.min(depth,smallest)
        largest=Math.max(depth,largest)
        rays++
      }
    }
    console.log(streamed?'streamed':source,members.length,'plaque rod ends,',rays,
      'seat checks, depth range in mm',+(1000*smallest).toFixed(1),+(1000*largest).toFixed(1))
  }
}
