// Test both sources actually consumed by the viewer. Front projections
// alone hide a missing rear ear or a foot balanced on a corner.
import assert from 'node:assert/strict'
import {Ray,Vector3} from 'three'
import access from '../src/paired-access.json' with {type:'json'}
import {doc} from './bearing-fixtures.mjs'
import {prepare} from './paired-fixtures.mjs'

const near=(x,y)=>Math.abs(x-y)<.000004
const multiplicity=new Map()
for(const node of doc.nodes)if(node.mesh!=null){
  const batches=node.extensions?.EXT_mesh_gpu_instancing
  const copies=batches?doc.accessors[Object.values(batches.attributes)[0]].count:1
  for(const {extras:{sid}} of doc.meshes[node.mesh].primitives)
    multiplicity.set(sid,(multiplicity.get(sid)||0)+copies)
}
const slope=Math.SQRT2-1
const levels=[
  {ids:[233,234],r:11.037,y:21.832,foot:.18,head:.210,first:.486,
    front:.83,rear:.817,offset:.0024405,half:.0878/Math.cos(Math.PI/8),arm:.085,step:.4165},
  {ids:[383,384],r:6.12486,y:30.234,foot:.132,head:.210,first:.477,
    front:.80,rear:.800,offset:.0007065,half:.086/Math.cos(Math.PI/8),arm:.083,step:.442}
]

// Ends are independent UV islands. Weld by exact stored float positions,
// and close a component before checking the next piece, since separate
// timbers can legitimately share vertices and entire edges.
function blocks({g,start},{y,r}){
  const {position:p,normal:n,tangent:t,uv}=g.attributes
  assert.equal(new Set(g.index.array).size,p.count,'unused vertices')
  assert(Number.isInteger(start))
  const xyz=[],keys=[],v=new Vector3(),w=new Vector3(),a=new Vector3()
  for(let i=start;i<p.count;i++){
    xyz[i]=new Vector3(p.getX(i),p.getY(i)-y,p.getZ(i)-r)
    keys[i]=xyz[i].toArray().join(',')
    v.fromBufferAttribute(n,i)
    w.fromBufferAttribute(t,i)
    assert(Math.abs(v.length()-1)<.0001&&Math.abs(w.length()-1)<.0001&&Math.abs(v.dot(w))<.0001)
    assert(Number.isFinite(uv.getX(i)+uv.getY(i))&&uv.getY(i)>=0&&uv.getY(i)<=1)
  }
  const edges=new Set(),tri=[]
  let volume=0,count=0
  for(let i=0;i<g.index.count;i+=3){
    const j=g.index.getX(i),k=g.index.getX(i+1),l=g.index.getX(i+2)
    if(j<start){assert(k<start&&l<start);continue}
    for(const [a,b] of [[j,k],[k,l],[l,j]]){
      if(edges.delete(keys[b]+';'+keys[a]))continue
      const pair=keys[a]+';'+keys[b]
      assert(!edges.has(pair))
      edges.add(pair)
    }
    const A=xyz[j],B=xyz[k],C=xyz[l]
    a.crossVectors(v.subVectors(B,A),w.subVectors(C,A))
    assert(a.length()>1e-9,'degenerate face')
    assert(a.dot(v.fromBufferAttribute(n,j))>0,JSON.stringify({label:'flipped normal',count,A,B,C,normal:v}))
    volume+=A.dot(w.crossVectors(B,C))/6
    tri.push([A,B,C])
    if(!edges.size){
      assert(volume>0,'open or reversed solid')
      count++
      volume=0
    }
  }
  assert.equal(edges.size,0)

  return {count,tri}
}

let checks=0
function cut(tris,axis,x,y,z){
  const ray=new Ray(new Vector3(x,y,z),new Vector3())
  ray.origin[axis]=-3
  ray.direction[axis]=1
  const point=new Vector3(),hits=[]
  for(const [a,b,c] of tris){
    if(ray.intersectTriangle(a,b,c,false,point))hits.push(point[axis])
  }
  return hits.sort((a,b)=>a-b).filter((x,i,xs)=>!i||!near(x,xs[i-1]))
}
function touches(hits,...values){
  for(const y of values){
    assert(hits.some(x=>near(x,y)),JSON.stringify({expected:y,hits}))
    checks++
  }
}
function joint(F,close){
  const {ids,foot,head,first,front,rear,offset,half,arm,step}=F
  const block=prepare(ids[0],close),member=prepare(ids[1],close)
  const A=blocks(block,F),B=blocks(member,F)
  for(const [i,{g,start}] of [block,member].entries()){
    assert.equal(g.attributes.position.count-start,2*atob(access[close?1:0][ids[i]]).length,'contact samples')
    assert(g.attributes.position.count<65535)
  }
  const outside=ids[0]===233
  assert.equal(A.count+B.count,outside?58:65)
  for(const hand of [-1,1]){
    const z=hand>0?front:rear
    for(const side of [-1,1]){
      // The four root ears are tapered to the actual skew arms.
      const d=.141,edge=side*(half+d*slope)
      touches(cut(A.tri,'x',0,.042,hand*d),side*head,edge+side*.00002)
      touches(cut(B.tri,'x',0,.042,hand*d),edge)
      for(const along of [-.053,.047]){
        const s=first+along,c=side*s*slope
        touches(cut(A.tri,'x',0,.398,hand*s),c-half-.00002,c+half+.00002)
        touches(cut(B.tri,'x',0,.398,hand*s),c-half,c+half)
        const x=side*((z-offset)*slope+along)
        const secondCut=cut(A.tri,'z',x,.756,0)
        touches(secondCut,hand*z-arm,hand*z+arm)
        touches(cut(B.tri,'z',x,.756,0),hand*z-arm,hand*z+arm)
        // Both ears have actual material, each side extending roughly
        // 70 mm beyond the slot. No stray sliver crossing the opening.
        for(const m of [-1,1]){
          const cheek=hand*(z-offset)+m*.17*Math.cos(Math.PI/8)
          touches(secondCut,cheek)
          assert(Math.abs(cheek-hand*z)-arm>.068)
        }
      }
      // Sample centre and four edge regions of each foot. Vertical
      // rays must meet the same plane on the lower arm and the dou.
      for(const [d,h] of [[first,.252],[z-offset,.606]]){
        for(const [a,b] of [[.006,.009],[-.075,-.071],[-.075,.071],[.075,-.071],[.075,.071]]){
          const x=side*(d+b)*slope+a
          for(const t of [A,B])touches(cut(t.tri,'y',x,0,hand*(d+b)),h)
        }
      }
    }
    for(let k=-2;k<=2;k++){
      const x=k*step+.039
      for(const t of [A,B])touches(cut(t.tri,'y',x,0,hand*z+.026),.95685)
      if(k<2)touches(cut(B.tri,'y',(k+.5)*step+.008,0,hand*z+.021),.95685,
        outside&&hand>0?1.045:1.048)
    }
    // The visible roll is only a rebate on each face, not a through V.
    touches(cut(B.tri,'z',.003,.743,0),hand*z-arm+.0153,hand*z+arm-.0153)
  }
  touches(cut(A.tri,'y',.019,0,.002),-foot,0)
  const dir=outside?1:-1,center=outside?front:rear
  const hi=outside?1.263:1.214
  touches(cut(A.tri,'y',.012,0,dir*center),hi)
  for(const hand of [-1,1]){
    const z=hand*(hand>0?front:rear)
    for(let k=-2;k<=2;k++){
      const foot=A.tri.filter(v=>v.every(p=>near(p.y,.95685)&&
        Math.abs(p.x-k*step)<.086&&Math.abs(p.z-z)<.086)).flat()
      assert.equal(foot.length,6)
      assert(foot.every(p=>near(Math.abs(p.x-k*step),.085)&&near(Math.abs(p.z-z),arm)))
    }
  }
  assert(A.tri.flat().some(p=>near(p.z*dir,center+(outside?.086+.28:.095+.4197))))
  return block.delta+member.delta
}
for(const close of [false,true]){
  let total=0
  for(const l of levels)total+=joint(l,close)*multiplicity.get(l.ids[0])
  for(const [sid,expected] of [[292,34],[293,34],[299,34],[712,-46],[375,-46],[386,0],[216,0],[237,72],[240,-12],[345,-12]]){
    const {delta}=prepare(sid,close)
    assert.equal(delta,expected,'unexpected cut on '+sid)
    total+=delta*multiplicity.get(sid)
  }
  assert(total<(close?8800:17500))
  console.log(close?'detail':'overview',total,'net triangles across all instances')
}
console.log('Paired bearings, closed profiles and through joints:',checks,'contact checks')

// The straight neck and its bevel are one cut through the same timber.
// Test all detailed islands, including the seams with distinct indices.
// Reduced profiles can have no corresponding neck. Do not move them.
let bevels=0
for(const f of doc.meshes.flatMap(mesh=>mesh.primitives))if(f.material===31){
  let before
  const {g}=prepare(f.extras.sid,true,geo=>{
    const uv=geo.attributes.uv
    before=Array.from({length:uv.count},(_,i)=>uv.getY(i))
  })
  const {normal:n,tangent:t,uv}=g.attributes
  for(let i=0;i<g.index.count;i+=3){
    const ids=[0,1,2].map(k=>g.index.getX(i+k))
    if(ids.every(j=>before[j]===uv.getY(j)))continue
    for(const j of ids){
      assert(before[j]<.75&&uv.getY(j)>.75&&uv.getY(j)<1)
      const u=new Vector3().fromBufferAttribute(t,j)
      assert(Math.abs(u.length()-1)<.00002&&Math.abs(u.dot(new Vector3().fromBufferAttribute(n,j)))<.00002)
      assert.equal(Math.abs(t.getW(j)),1)
    }
    bevels++
  }
}
assert.equal(bevels,484)
console.log('Verified grain direction on',bevels/2,'bevels')
