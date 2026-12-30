// Test the delivered loader transforms, not just the carving profiles.
// XY here means plan XZ, last coordinate is height. Millimetres.
import assert from 'node:assert/strict'
import {doc,overview,detail} from './bearing-fixtures.mjs'
import {prepareCorner} from './corner-parts.mjs'
import {overlap,area,side} from './bearing-footprint.mjs'
import {prepare} from './paired-fixtures.mjs'
import {fitReturnSeats,packReturnFaces} from '../src/return-seats.js'
import {fitEaveJoints,fitCornerDou} from '../src/corner-dou.js'
import {continueDouCut} from '../src/dou-grain.js'
import stock from '../src/corner-stock.json' with {type:'json'}

const source=new Map(doc.meshes.flatMap(m=>m.primitives).map(p=>[p.extras?.sid,p]))
const counts=stock.profiles.map(([,faces])=>faces.length/3)
const materials={158:31,159:32,160:26,212:21,235:31,236:32,237:26,249:26,711:133,712:133}
const near=(v,w,eps,msg)=>assert(Math.abs(v-w)<=eps,msg+' '+v+' / '+w)
const vec=(a,b)=>a.map((v,i)=>b[i]-v)
const dot=([x,y,z],[u,v,w])=>x*u+y*v+z*w
const cross=([x,y,z],[u,v,w])=>[y*w-z*v,z*u-x*w,x*v-y*u]
function facet(t){
  const [a,b,c]=t
  const n=cross(vec(a,b),vec(a,c)),len=Math.hypot(...n)
  return {t,n:n.map(v=>-v/len),magnitude:len,
    bounds:a.map((x,i)=>[Math.min(x,b[i],c[i]),Math.max(x,b[i],c[i])])}
}
function mesh(sid,far,west=true){
  const f=source.get(sid)
  assert.equal(f.material,materials[sid])
  const g=far||!f.extras.chunk?overview(f):detail(f)
  const mat=far||!f.extras.chunk?doc.materials[f.material]:f.material
  prepareCorner(g,mat)
  if(sid===212)g.userData.westToe=west
  const before=g.index.count
  fitCornerDou(g,mat,sid)
  const after=g.index
  fitCornerDou(g,mat,sid)
  assert.equal(g.index,after,'second installation changed '+sid)
  continueDouCut(g,mat)
  const {position:p,uv,normal,tangent}=g.attributes
  for(const a of Object.values(g.attributes))assert.equal(a.count,p.count)
  function triples(i){
    return [0,1,2].map(j=>{
      const k=g.index.getX(3*i+j)
      assert(k<p.count)
      return k
    })
  }
  let grainArea=0
  const faces=Array.from({length:g.index.count/3},(_,i)=>{
    const ids=triples(i)
    return facet(ids.map(j=>[1000*p.getX(j),1000*p.getZ(j),1000*p.getY(j)]))
  })
  return {faces,added:(g.index.count-before)/3,check(start){
    for(let i=start;i<faces.length;i++){
      const ids=triples(i)
      const q=ids.map(j=>[uv.getX(j),uv.getY(j)])
      assert(Math.abs(side(...q))>1e-14,'degenerate UV '+sid+' '+i)
      for(const j of ids){
        const xyz=a=>[a.getX(j),a.getZ(j),a.getY(j)]
        const n=xyz(normal)
        near(Math.hypot(...n),1,.001,'normal')
        // The two lower sloped returns join an inclined foot to a level
        // throat. Their nonplanar quads share a weighted normal on the
        // diagonal. No normal can turn out more than 30 degrees.
        assert(dot(n,faces[i].n)>Math.sqrt(.75),'normal winding '+sid+' '+i)
        if(tangent){
          const t=xyz(tangent)
          // Both sides of the raking upper ang must follow its own
          // fibre direction. A horizontal projection loses this turn.
          if(sid===236&&i>=faces.length-counts[1]-counts[2]-counts[3]&&
            i<faces.length-counts[2]-counts[3]&&Math.abs(n[0]*cs-n[1]*sn)>.9999){
            const along=(t[0]*sn+t[1]*cs-.44523*t[2])/Math.hypot(1,.44523)
            assert(Math.abs(along)>.9999,'upper ang cross grain')
            grainArea+=faces[i].magnitude/6
          }
          near(Math.hypot(...t),1,.001,'tangent')
          near(dot(n,t),0,.001,'orthogonality')
        }
      }
    }
    if(sid===236)assert(grainArea>900000,'missing raking cheeks '+grainArea)
  }}
}
function solid(part,name){
  const edges=new Map()
  let volume=0
  const origin=part[0].t[0]
  for(const {t:[a,b,c],magnitude} of part){
    assert(magnitude>1e-6,name+' degenerate triangle')
    volume-=dot(vec(origin,a),cross(vec(origin,b),vec(origin,c)))/6
    for(const [p,q] of [[a,b],[b,c],[c,a]]){
      const x=p.join(),y=q.join(),k=x+' '+y
      assert(!edges.has(k),name+' repeated half-edge')
      edges.set(k,y+' '+x)
    }
  }
  for(const [a,b] of edges)assert.equal(edges.get(b),a,name+' open edge')
  assert(volume>1000,name+' nonpositive volume')
}
function split(mesh,sizes,label){
  const start=mesh.faces.length-sizes.reduce((a,b)=>a+b,0)
  mesh.check(start)
  const parts=[mesh.faces.slice(0,start)]
  let pos=start
  for(const n of sizes){
    const p=mesh.faces.slice(pos,pos+n)
    solid(p,label+' #'+parts.length)
    parts.push(p)
    pos+=n
  }
  return parts
}
const orient=t=>side(...t)>0?t:t.slice().reverse()
function height({t:[a],n},[x,z]){
  return a[2]-((x-a[0])*n[0]+(z-a[1])*n[1])/n[2]
}
function contact(part,surround,sign){
  // Clip to the opposing triangle first. Only compare heights within
  // the common polygon, including on the actual bowed purlin underside.
  let covered=0,loss=0
  for(const f of part){
    if(sign*f.n[2]<.62)continue
    let hit=0
    for(const g of surround){
      if(dot(f.n,g.n)>-.98)continue
      if(f.bounds.some(([a,b],j)=>g.bounds[j][1]<a-.025||g.bounds[j][0]>b+.025))continue
      const poly=overlap(f.t,orient(g.t)),size=area(poly)
      if(size<.0001||poly.some(p=>Math.abs(height(f,p)-height(g,p))>.025))continue
      hit+=size
    }
    if(hit>.01){
      loss+=Math.abs(area(f.t)-hit)
      covered+=hit
    }
  }
  return {covered,loss}
}
const mirror=faces=>faces.map(({t})=>facet(t.map(([x,z,y])=>
  [(z-x)*Math.SQRT1_2,(x+z)*Math.SQRT1_2,y]).reverse()))
// Resolve each contact to its own plane in the corner frame. A large
// patch nearer the column must not mask a missing two-sided front joint.
const cs=Math.cos(Math.PI/8),sn=Math.sin(Math.PI/8)
const local=([x,z,y])=>[x*cs-z*sn,x*sn+z*cs-11946.362715,y-21272]
function station(body,axis,at){
  return body.map(f=>{
    const points=f.t.map(local)
    if(!points.every(p=>Math.abs(p[axis]-at)<.015))return null
    // Cyclic permutation preserves handedness. The last coordinate is
    // now perpendicular to the seat or to the shoulder, respectively.
    return facet(axis===1?points.map(([x,d,h])=>[h,x,d]):points)
  }).filter(Boolean)
}
function bedding(tag,item,support,axis,at,expect,matchBoth=false){
  const below=station(item,axis,at),above=station(support,axis,at)
  assert(below.length&&above.length,tag+' missing contact plane')
  const measure=faces=>faces.reduce((sum,f)=>sum+area(f.t),0)
  const face=measure(below),span=measure(above)
  const {covered,loss}=contact(below,above,-1)
  near(face,expect,2,tag+' footprint')
  near(covered,face,1,tag+' incomplete contact')
  if(matchBoth)near(span,face,1,tag+' unpaired shoulder')
  assert(loss<1,tag+' gap or penetration')
  return covered
}
// Cast along the hip in the local elevation. A dark stripe in the
// texture must never count as a visible timber return.
function frontDepth(faces,u,h){
  let max=-Infinity
  for(const {t} of faces){
    const [a,b,c]=t.map(local)
    const s=vec(a,b),r=vec(a,c),x=u-a[0],y=h-a[2]
    const denom=s[0]*r[2]-s[2]*r[0]
    if(Math.abs(denom)<1e-7)continue
    const i=(x*r[2]-y*r[0])/denom,j=(y*s[0]-x*s[2])/denom
    if(i>=-1e-7&&j>=-1e-7&&i+j<=1.0000001)
      max=Math.max(max,a[1]+s[1]*i+r[1]*j)
  }
  return max
}
function toe(stage,board,ang,earth){
  // The exposed centre is taller than the two rolled arrises. The
  // silhouette turns the corner over solid wood at both sides.
  for(const u of [-90,-38,0,38,90]){
    const lip=h=>frontDepth(board,u,h)-frontDepth(earth,u,h)
    assert(frontDepth(board,u,1223)>2480&&lip(1223)>1,stage+' toe closed at '+u)
    assert(lip(1258)<-1,stage+' nose missing at '+u)
    assert(Math.abs(u)>85?lip(1239)<-1:lip(1239)>1,stage+' straight lip at '+u)
  }
  const bed=bedding('level ang seat',board,ang,2,1208,24531,true)
  const stop=bedding('ang shoulder',board,ang,1,2342.5,12613,true)
  const foot=bedding('earth foot',earth,board,2,1264,21312)
  bedding('lower earth return',earth,board,1,2377.5,10578)
  bedding('upper earth return',earth,board,1,2401,10066)
  const plate=station(board,2,1208).flatMap(f=>f.t)
  const rr=plate.map(p=>p[1]),ww=plate.map(p=>p[0])
  near(Math.min(...ww),-92.5,.01,stage+' left lip')
  near(Math.max(...ww),92.5,.01,stage+' right lip')
  const points=ang.flatMap(f=>f.t.map(local))
  // Measure what remains below the step, normal to the inclined
  // underside of the same timber. Use its actual facet at the shoulder.
  const back=Math.min(...rr)
  near(back,2342.5,.01,'rear step')
  near(Math.max(...rr),2475.1,.01,'leading edge')
  const x=back*sn+(11946.362715*sn)
  const z=back*cs+(11946.362715*cs)
  const web=Math.min(...ang.filter(f=>f.n[2]<-.90&&
    f.bounds[0][0]<x&&f.bounds[0][1]>x&&f.bounds[1][0]<z&&f.bounds[1][1]>z)
    .map(f=>dot(f.n,vec([x,z,21272+1208],f.t[0]))))
  near(web,188,.1,stage+' remaining web')
  assert(Math.max(...points.map(p=>p[1]))>2728,stage+' tip receded')
  console.log(stage,'horizontal seat / rear shoulder / level earth foot',
    [bed,stop,foot].map(v=>v.toFixed(1)).join(' / '),'mm²; web',web.toFixed(1),'mm')
}

const figures=[]
for(const far of [false,true]){
  const stage=far?'overview':'close'
  const ids=Object.keys(materials).map(Number)
  const parts=Object.fromEntries(ids.map(id=>[id,mesh(id,far)]))
  const a=split(parts[158],[36,36],'first eave')
  const walls=split(parts[212],[302],'west return')
  const ordinary=mesh(212,far,false)
  const plain=split(ordinary,[counts[6]],'continuous lip')[1]
  assert.equal(plain.length,158)
  const lower=[36,36,far?36:40]
  const upper=counts.slice(7)
  const b=split(parts[235],[32,32,counts[0],counts[4],counts[5],
    ...upper,...upper,...lower,...lower,36,36,36,36,68,68],'second eave')
  const arms=split(parts[236],[60,60,...counts.slice(1,4)],'crossed wings')
  const span=parts[237].faces
  const beams=[...span,...mirror(span)]
  const hip=parts[249].faces
  const timber=[...b,...arms,beams,hip]
  const scores=[]
  let peak=0
  function seat(body,faces,base,bed,tag){
    const foot=contact(body,faces,-1),seat=contact(body,faces,1)
    near(foot.covered,base,2,stage+' '+tag+' foot')
    near(seat.covered,bed,3,stage+' '+tag+' bed')
    peak=Math.max(peak,foot.loss,seat.loss)
    assert(foot.loss<2.6&&seat.loss<2.6,tag+' incomplete landing '+[foot.loss,seat.loss])
    scores.push([foot.covered,seat.covered])
  }
  for(let i=0;i<2;i++)seat(a[i+1],[a[0],parts[159].faces,parts[160].faces].flat(),
    32458,i?50812:47748,'first '+i)
  for(let i=6;i<28;i++){
    const faces=timber.filter(v=>v!==b[i]).flat()
    if(i<16){
      const j=(i-6)%5
      const expected=[53561,53795,53869,50891,50970]
      seat(b[i],faces,j<3?35700:31280,expected[j],'upper '+i)
    }else{
      const base=i<22?39270:i<24?31070:29508
      const bed=i<22?57130:i===22?43007:i===23?44448:i<26?40845:65947
      seat(b[i],faces,base,bed,'lower '+i)
    }
  }
  // Isolate the four blocks from all infill and inspect the whole timber
  // load path. On each side one end is on the far side of the hip.
  for(const [i,j,k] of [[9,4,4],[10,4,4],[14,5,5],[15,5,5]]){
    near(contact(b[i],arms[j],-1).covered,31280,2,'wing foot '+i)
    assert(contact(b[i],b[k],1).covered>49000,'purlin on pad '+i)
  }
  const earth=walls[1]
  assert.equal(walls[0].length,12)
  // Every triangle of the new solid must use the red render, even on
  // its inside step. No ordinary panel may acquire that finish.
  assert.equal(earth.length,302)
  const pocket=([,z,y])=>y>22460&&y<23200&&z>12700
  for(const f of earth)assert(f.t.every(pocket),stage+' missed part of earth return')
  for(const f of walls[0])assert(!f.t.some(pocket),stage+' tinted an ordinary mud panel')
  for(const p of source.values()){
    if(p.material!==materials[212])continue
    const {min,max}=doc.accessors[p.attributes.POSITION]
    assert(max[1]<=22.46||min[1]>=23.2||max[2]<=12.7,'unrelated panel in hip mask')
  }
  toe(stage,b[3],arms[3],earth)
  bedding('unrolled earth foot',plain,b[3],2,1264,18958)
  near(contact(plain,b[3],-1).covered,67477,3,'unrolled return')
  for(const u of [-90,0,90]){
    assert(frontDepth(b[3],u,1258)>frontDepth(plain,u,1258),'lost continuous lip')
  }
  const foot=contact(earth,b[3],-1),upperEdge=contact(earth,[...hip,b[4],b[5]].flat(),1)
  near(foot.covered,69831,4,'board under filling')
  near(upperEdge.covered,10579,3,'return against the hip')
  const crown=contact(b[3],arms[3],-1)
  near(crown.covered,83191,3,'timber board on upper ang')
  assert(crown.loss<1&&foot.loss<1&&upperEdge.loss<1,'partial contact at upper joint')
  near(contact(arms[4],arms[5],1).covered,40869,3,'wing lap')
  near(contact(b[4],b[5],1).covered,48925,3,'purlin lap')
  // The cap undersides and the wall are resident at both resolutions.
  let delta=0
  for(const id of ids){
    const nodes=doc.nodes.filter(n=>doc.meshes[n.mesh]?.primitives.includes(source.get(id)))
    assert.equal(nodes.length,1)
    const rotations=nodes[0].extensions.EXT_mesh_gpu_instancing.attributes.ROTATION
    const count=doc.accessors[rotations].count
    assert.equal(count,8)
    delta+=id===212?parts[id].added+7*ordinary.added:count*parts[id].added
  }
  // #237 carries six extra hexagonal stations to support the post caps.
  const postSoffit=6*6*2*8
  // The six terminal rafter housings straddle the paired corner
  // pieces. Account for both the cheek and the crossing at each hip.
  const splayedSoffit=(4+262)*8
  assert.equal(delta,(far?11232+postSoffit:7008)+splayedSoffit+(302-158),stage+' instanced triangle budget')
  figures.push(scores)
  console.log(stage,scores.length,'seats per corner, max unmatched projection',peak.toFixed(2),
    'mm², summed earth patches under and above',foot.covered.toFixed(1),upperEdge.covered.toFixed(1),'mm², triangle change',delta)
}
for(const [i,score] of figures[0].entries())for(let j=0;j<2;j++)
  near(score[j],figures[1][i][j],.6,'LOD shift '+i)

// The normal (unsectioned) draw omits a subset of the *return*, never
// a wing face. A count alone cannot catch an offset mask. Compare every
// hidden triangle by position to the same source without the new hip.
function hidden(sid,close,withHip){
  const mat=materials[sid]
  const {g}=prepare(sid,close,geo=>{
    if(!withHip)fitReturnSeats(geo,mat)
    else if(close)fitEaveJoints(geo,mat,sid)
    else fitEaveJoints(geo,doc.materials[mat])
  },true)
  const a=g.index.array,p=g.attributes.position
  const start=packReturnFaces(g)??a.length
  const faces=[]
  for(let i=start;i<a.length;i+=3){
    const xyz=[]
    for(let j=i;j<i+3;j++)xyz.push(p.getX(a[j]),p.getY(a[j]),p.getZ(a[j]))
    faces.push(xyz)
  }
  return faces
}
for(const close of [false,true]){
  for(const sid of Object.keys(materials).map(Number)){
    const fixed=hidden(sid,close,true)
    assert.equal(fixed.length,sid===236?86:sid===159?87:0)
    assert.deepEqual(fixed,hidden(sid,close,false),'wrong occlusion mask on '+sid)
  }
}
