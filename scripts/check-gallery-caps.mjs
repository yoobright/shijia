// Actual installed triangles, including the mate of the mitred run in
// the next octant. The third gallery has two centre-bay variants.
import {inspectFrame} from './gallery-frame.mjs'
import assert from 'node:assert/strict'
import {Group,Mesh,InstancedMesh,MeshStandardMaterial,Matrix4,Quaternion} from 'three'
import {doc,overview,detail,read} from './bearing-fixtures.mjs'
import {prepareCorner} from './corner-parts.mjs'
import {fitEaveJoints} from '../src/corner-dou.js'
import {packReturnFaces,hasReturnFaces} from '../src/return-seats.js'
import {separateFourthBays,gallerySamples} from '../src/gallery-caps.js'
import {fitHipCrossing} from '../src/eave-joints.js'
import {fitGallery} from '../src/gallery.js'
import {fitRailBearings} from '../src/rail-bearings.js'
import {continueDouCut} from '../src/dou-grain.js'
import {area,moments,overlap,clearance,side} from './bearing-footprint.mjs'
import fork from '../src/gallery-fork.json' with {type:'json'}
import spurs from '../src/gallery-spurs.json' with {type:'json'}
import access from '../src/gallery-access.json' with {type:'json'}
const files=new Map(doc.meshes.flatMap(m=>m.primitives).map(f=>[f.extras.sid,f]))
const radii=[11.249028,10.762564,10.257993,9.712381]
const blocks=[[221,223,712],[326,328,713],[450,452,714],[570,572,715]]
const beams=[[216,225],[321,330],[445,454],[565,574]]
// The sweep contains eight orientations. The NS pair must appear
// just once per floor, even when the identity is not the first entry.
// Exercise the ordinary mesh path used for photographic exports too.
function uniqueFrames(){
  for(const batch of [false,true])for(const [,last] of beams){
    const f=files.get(last+2),source=doc.nodes.find(n=>doc.meshes[n.mesh]?.primitives.includes(f))
    const q=read(source.extensions.EXT_mesh_gpu_instancing.attributes.ROTATION)
    const root=new Group(),g=batch?overview(f):detail(f),m=new MeshStandardMaterial()
    m.name=doc.materials[f.material].name
    assert.equal(q.count,8)
    const one=new InstancedMesh(g,m,q.count)
    if(batch)root.add(one)
    else delete g.userData.sid
    for(let i=0;i<q.count;i++){
      const turn=new Quaternion().fromBufferAttribute(q,(i+3)%q.count)
      if(batch)one.setMatrixAt(i,new Matrix4().makeRotationFromQuaternion(turn))
      else{
        const arm=new Mesh(g,m)
        arm.quaternion.copy(turn)
        root.add(arm)
      }
    }
    root.updateMatrixWorld(true)
    separateFourthBays(root)
    separateFourthBays(root)
    assert.equal(root.children.length,1,String(last))
    const o=root.children[0],matrix=o.matrixWorld.clone()
    if(batch){
      assert.equal(o.count,1)
      o.getMatrixAt(0,matrix)
    }
    assert(matrix.elements.every((v,k)=>Math.abs(v-Number(k%5===0))<1e-6))
  }
}

function fourth(){
  const source=files.get(451)
  const node=doc.nodes.find(n=>doc.meshes[n.mesh]?.primitives.includes(source))
  const orientation=read(node.extensions.EXT_mesh_gpu_instancing.attributes.ROTATION)
  const root=new Group()
  const batch=new InstancedMesh(overview(source),new MeshStandardMaterial(),orientation.count)
  root.add(batch)
  for(let j=0;j<orientation.count;j++)
    batch.setMatrixAt(j,new Matrix4().makeRotationFromQuaternion(new Quaternion().fromBufferAttribute(orientation,j)))
  root.updateMatrixWorld(true)
  separateFourthBays(root)
  separateFourthBays(root)
  const map={}
  for(const o of root.children){
    if(o===batch)continue
    const tag=o.geometry.userData.fourth
    assert.equal(o.count,4)
    for(let j=0;j<4;j++){
      const m=new Matrix4()
      o.getMatrixAt(j,m)
      assert.equal(Math.min(Math.abs(m.elements[8]),Math.abs(m.elements[10]))<1e-5,tag==='cardinal')
    }
    map[tag]=o.geometry
  }
  assert.deepEqual(Object.keys(map).sort(),['cardinal','chamfer'])
  return map
}
function fixture(i,hi){
  const [id,hip,under]=blocks[i],[first,tails]=beams[i]
  let change=0,saved=0,hiddenRim
  const groups={}
  for(const sid of [id,id+1,hip,hip+1,under,first-9,first-8,first-6,first-1,tails+1,tails+2,first-2,first,first+1,first+2,first+3,tails,...(i===1?[374,375,376,385,386,387]:[])]){
    const f=files.get(sid),g=hi&&f.extras.chunk?detail(f):overview(f).clone()
    const mat=g.userData.sid==null?f.material:doc.materials[f.material]
    prepareCorner(g,mat)
    fitEaveJoints(g,mat,sid)
    continueDouCut(g,mat)
    assert(!hasReturnFaces(g),'a second mask would overwrite an existing joint')
    fitRailBearings(g,mat)
    // The post line and the lower sills belong to the adjoining eave.
    // Install their finished joints before inspecting the gallery.
    const adjoining=sid===first-6
    if(adjoining)fitHipCrossing(g,mat,sid)
    const before=g.index.count
    const copies=sid===tails+2?1:i===1&&sid>=374&&sid<=387?4:8
    fitGallery(g,mat,sid)
    // Empty streamed placeholders can still enter the framing walk.
    // Preserve a finite position bound as their paired ends move.
    if(!g.index.count){
      g.computeBoundingBox()
      assert(!g.boundingBox.isEmpty()&&Number.isFinite(g.boundingBox.min.y),sid+' empty bounds')
    }
    const indices=g.index
    fitGallery(g,mat,sid)
    assert.equal(g.index,indices)
    change+=(indices.count*copies-before*(sid===tails+2?8:copies))/3
    const p=g.attributes.position,ix=g.index.array
    const vertices=Array.from({length:p.count},(_,j)=>[p.getX(j),p.getY(j),p.getZ(j)])
    const faces=[]
    for(let j=0;j<ix.length;j+=3)faces.push([vertices[ix[j]],vertices[ix[j+1]],vertices[ix[j+2]]])
    groups[sid]=faces
    if(hasReturnFaces(g)){
      const count=packReturnFaces(g)
      assert.equal(count,packReturnFaces(g))
      assert.equal(count%3,0)
      assert(count>=0&&count<ix.length)
      // The section must be able to restore exactly the original set of triples.
      const after=[]
      for(let j=0;j<ix.length;j+=3)after.push([vertices[ix[j]],vertices[ix[j+1]],vertices[ix[j+2]]])
      assert.deepEqual(faces.map(faceKey).sort(),after.map(faceKey).sort())
      if(f.material===58)hiddenRim=after.slice(count/3).map(faceKey)
      if(!adjoining)saved+=(ix.length-count)/3*copies
    }
  }
  if(i===2)for(const [key,g] of Object.entries(fourth())){
    groups[key]=pieces(g).flat()
    change+=g.index.count/3*4
    if(hasReturnFaces(g))saved+=(g.index.count-packReturnFaces(g))/3*4
  }
  return {groups,change,saved,hiddenRim}
}

function rotate([x,y,z]){return [(x+z)*Math.SQRT1_2,y,(z-x)*Math.SQRT1_2]}
function visible(i,groups,variant=374){
  const [first,tails]=beams[i],[id]=blocks[i]
  const out=[]
  for(const [name,faces] of Object.entries(groups)){
    const sid=Number(name)
    if(i===1&&(sid>=374&&sid<=387)&&(sid<variant||sid>variant+2))continue
    if(i===2&&name===(variant===385?'cardinal':'chamfer'))continue
    out.push(...faces)
    if([first,first+2,first-2,first-9,first-8,first-1,tails,tails+1,id,id+1,376,387].includes(sid)||name==='cardinal'||name==='chamfer')
      for(const f of faces)if(f.some(v=>v[0]<-1))out.push(f.map(rotate))
  }
  return out
}

// One floor frame, eight bays. A joist can hide a face on one
// azimuth but leave it exposed on the other seven. Keep those faces
// on all repeated stock. The two west windows and the recessed south
// panel also cannot be used as common occluders.
function samples(){
  const result=radii.map((_,i)=>{
    const {groups}=fixture(i,true),parts=gallerySamples(i,true)
    const [first,tails]=beams[i],query={},render={}
    for(const [key,g] of Object.entries(parts)){
      const {position,normal,color}=g.attributes
      query[key]=[Array.from(position.array),Array.from(normal.array),Array.from(g.index.array)]
      // Exclude all timber, including the uncovered bearing planes.
      for(let j=0;j<color.count;j++)if(color.getW(j)<.99&&normal.getZ(j)>.999)
        (render[key]??=[]).push(j)
    }
    function group(g){
      const stock={...g}
      delete stock[tails+2]
      // The western wall on the second gallery is slightly deeper.
      // Keep shared contact faces visible if either variant exposes them.
      const near=visible(i,stock),alternate=i===0?
        visible(i,{...stock,222:pieces(parts.west).flat()}):
        i===1||i===2?visible(i,stock,385):null
      let common=stock
      if(i!==1){
        const y=i===0?16.72:i===2?34.210:42.375
        common={...stock,[first]:stock[first].filter(t=>t.every(v=>v[1]>y+.31))}
      }
      const refs=[visible(i,common)]
      if(i===0)refs.push(visible(i,{...common,222:pieces(parts.west).flat()}))
      else if(alternate)refs.push(visible(i,common,385))
      const north=i===2?visible(i,{...stock,451:pieces(parts.north).flat()}):null
      if(north)refs.push(visible(i,{...common,451:pieces(parts.north).flat()}))
      const radial=[[],[]]
      for(const [name,faces] of Object.entries(stock)){
        const list=faces.filter(t=>t.some(([x,y,z])=>Math.hypot(x,z)<7.55))
        const a=name==='cardinal'||[374,375,376].includes(+name)
        const b=name==='chamfer'||[385,386,387].includes(+name)
        if(!b)radial[0].push(...list)
        if(!a)radial[1].push(...list)
      }
      return {refs,near,north,alternate,radial,core:g[tails+2]}
    }
    const {near,north,alternate,refs,radial,core}=group(groups)
    const far=group(fixture(i,false).groups)
    return {near,north,alternate,refs:[...refs,...far.refs],radial,core,outer:far.radial,distant:far.core,query,render}
  })
  process.stdout.write(JSON.stringify(result))
}
function faceKey(vertices){
  return vertices.map(v=>v.join()).join('|')
}
function pieces(g,rail=false){
  const p=g.attributes.position,uv=g.attributes.uv,n=g.attributes.normal,t=g.attributes.tangent
  const vertex=Array.from({length:p.count},(_,i)=>{
    const u=uv.getX(i),v=uv.getY(i)
    assert(Number.isFinite(u+v+t.getX(i)+t.getY(i)+t.getZ(i)))
    assert(v>0&&v<1&&(rail||v<.727||v>.776),'end-grain strip '+[u,v])
    if(v>.75&&!rail)assert(Math.abs(6*u-Math.round(6*u))>.07,'end atlas seam')
    assert(Math.hypot(n.getX(i),n.getY(i),n.getZ(i))>.999)
    return [p.getX(i),p.getY(i),p.getZ(i)]
  })
  const links=new Map(),owner=new Map(),ix=g.index.array
  const find=k=>links.has(k)?find(links.get(k)):k
  for(let j=0;j<ix.length;j+=3){
    const tri=[vertex[ix[j]],vertex[ix[j+1]],vertex[ix[j+2]]]
    for(const p of tri){
      const key=p.join()
      if(owner.has(key)){
        const a=find(tri),b=find(owner.get(key))
        if(a!==b)links.set(a,b)
      }
      owner.set(key,tri)
    }
    owner.set(j,tri)
  }
  const result=new Map()
  for(let j=0;j<ix.length;j+=3){
    const tri=owner.get(j),k=find(tri)
    if(!result.has(k))result.set(k,[])
    result.get(k).push(tri)
  }
  return [...result.values()]
}

function flat(triangles){
  const out=[]
  for(const tri of triangles){
    const h=tri[0][1]
    if(tri.some(p=>Math.abs(p[1]-h)>.000008))continue
    const plan=tri.map(([x,y,z])=>[x*1e3,z*1e3]),s=side(...plan)
    if(Math.abs(s)<.0001)continue
    out.push({up:s<0,h,plan:s<0?plan.reverse():plan})
  }
  return out
}

// Clip an area once, then pass only the uncovered fragments to the
// next triangle. Crossing arms at the same level must not count twice.
function split(poly,a,b,out){
  const next=[],rest=[]
  for(let j=0;j<poly.length;j++){
    const p=poly[j],q=poly[(j+1)%poly.length]
    const L=side(a,b,p),R=side(a,b,q)
    if(L>=0)next.push(p)
    if(L<=0)rest.push(p)
    if(L*R<0){
      const d=p.map((v,k)=>v+(q[k]-v)*L/(L-R))
      next.push(d);rest.push(d)
    }
  }
  if(area(rest)>.000001)out.push(rest)
  return next
}
function opposed(stock,face){
  const parts=[]
  let open=[face.plan]
  for(const seat of stock){
    if(seat.up===face.up||Math.abs(seat.h-face.h)>.00001)continue
    const next=[]
    for(let p of open){
      const t=seat.plan
      if(area(overlap(p,t))<.000001){next.push(p);continue}
      for(let j=0;j<3;j++)p=split(p,t[j],t[(j+1)%3],next)
      parts.push(p)
    }
    if(next.length===0)break
    open=next
  }
  return parts
}

function measure(stock,triangles,label,terminal){
  const faces=flat(triangles)
  const foot=faces.filter(t=>!t.up)
  assert.equal(foot.length,2,label+' bottom')
  const size=foot.reduce((a,f)=>a+area(f.plan),0)
  const actual=foot.flatMap(f=>opposed(stock,f)).reduce((a,p)=>a+area(p),0)
  assert(size>30000&&size<36000&&Math.abs(actual-size)<4,JSON.stringify({label,size,actual}))
  const up=faces.filter(t=>t.up)
  const low=Math.min(...up.map(t=>t.h))
  let load=0,mx=0,mz=0
  for(const f of up){
    const parts=opposed(stock,f)
    for(const p of parts){
      const [a,x,z]=moments(p)
      load+=a;mx+=x;mz+=z
    }
  }
  assert(load>25000,JSON.stringify({label,load}))
  if(terminal){
    const toe=/^[012]-seat0-0$/.test(label)?196.9*45:0
    const full=toe+up.filter(f=>Math.abs(f.h-low)<.00001).reduce((a,f)=>a+area(f.plan),0)
    assert(Math.abs(load-full)<4,JSON.stringify({label,load,full}))
  }
  const point=[mx/load,mz/load]
  const margin=clearance(foot.map(f=>f.plan),point)
  assert(margin>1.7,JSON.stringify({label,margin}))
  // The 3DM 1915/4510 reference has a 1.85 mm margin. The exposed
  // arris in the photos is parallel to the binder. Check both hands
  // of the new foot, while keeping the same housing and footprint area.
  if(/^[012]-diagonal-[01]$/.test(label)){
    const width=[179,160.5,178][Number(label[0])]
    const n=label.endsWith('-0')?[0,1]:[Math.SQRT1_2,Math.SQRT1_2]
    const half=98.45*Math.SQRT1_2
    const corners=foot.flatMap(f=>f.plan)
    for(const [x,z] of corners){
      const d=(x-point[0])*n[0]+(z-point[1])*n[1]
      assert(Math.abs(Math.abs(d)-half)<.02,label+' binder-parallel foot')
    }
    const [a,b]=foot.map(f=>moments(f.plan))
    const offset=Math.hypot((a[1]+b[1])/size-point[0],(a[2]+b[2])/size-point[1])
    assert(offset<.02&&Math.abs(margin-half)<.02,JSON.stringify({label,offset,margin}))
    assert(Math.abs(size-width*196.9)<1,label+' oblique foot')
    assert(Math.abs(load-42836.935)<60,label+' binder contact')
    let common=0
    for(const f of up)for(const p of opposed(stock,f))for(const b of foot)
      common+=area(overlap(p,b.plan))
    assert(common>.90*size&&common<=size+.01,JSON.stringify({label,common,size}))
  }
  return {label,size,actual,load,point,margin,foot:foot.map(f=>f.plan),height:low}
}
// Surface of contact between two independently extracted groups.
// Unit conversion in flat() makes all areas here square millimetres.
function contact(owner,mate,up,height=-1){
  const stock=flat(mate),patches=[]
  for(const f of flat(owner))if(f.up===up&&(height===-1||Math.abs(height-f.h)<.00001))patches.push(...opposed(stock,f))
  return patches.reduce((a,p)=>a+area(p),0)
}

function crossing(i,parts,groups){
  const [first]=beams[i],rim=groups[first+2]
  // Split by the generator's triangles, not by connected vertices.
  // Two housed timbers share the edges of their bedding plane.
  const g=parts.crossTips
  assert.equal(Boolean(g),i!==3,'paired projecting planks only on galleries 2–4')
  const seq=g?Array.from({length:g.index.count/3},(_,k)=>
    Array.from(g.index.array.slice(3*k,3*k+3),t=>{
      const p=g.attributes.position
      return [p.getX(t),p.getY(t),p.getZ(t)]
    })):[]
  const n=spurs[i][0][1].length/3
  const L=seq.slice(0,n),R=seq.slice(n)
  const tie=pieces(parts.ties).flat(),joists=pieces(parts.rim,true).flat()
  const h=[17.897,26.675,35.401,43.252][i],lip=[.098,.073,.088,.058][i]
  const mid=h+(.164+lip+.260)*.5,finish=h+lip+.260
  const edge=[12.497528,11.975464,11.452493,11.017881][i]
  const front=edge-(i===3?.1217:.1262)
  // The old inner octagon overlapped the principal beams. Check
  // all faces, including those near the tower axis and both skins.
  const slab=groups[first-2]
  // Three additional channels terminate at the timber shoulders.
  assert.equal(slab.length,[320,324,320,320][i],'unexpected plate sections')
  for(const f of slab)for(const [x,y,z] of f)
    assert(y>=h+.164-.00001&&y<=h+.298+.00001,'old octagon below floor')
  const trim=groups[first+1].filter(f=>f.every(a=>a[1]>=h+lip+.20999&&a[1]<=h+lip+.24701))
  assert.equal(trim.length,0,'no floating shadow strip')
  assert(slab.flat().every(v=>v[2]<front+.00001),'slab inside the rim')
  const ends=rim.filter(t=>t.every(v=>Math.abs(v[1]-finish)<.00001))
  const neighbor=ends.map(t=>t.map(rotate))
  const lower=pieces(i===3?parts.edge:parts.binder).flat()
  const hip=joists.filter(t=>t.every(v=>v[0]>3&&(i!==3||v[2]>edge-.2)))
  const head=pieces(parts.seat0).flat()
  const seat=[contact(L,lower,false,h+.164),contact(R,lower.map(f=>f.map(rotate)),false,h+.164)]
  const overlap=contact(L,R,true,mid)
  const pad=[contact(L,ends,true,finish),contact(R,neighbor,true,finish)]
  const top=[i===3?contact(hip,tie,false,h+lip):
    contact(hip,head,false),contact(hip,ends,true,finish)]
  const brace=[contact(L,hip,false),contact(R,hip,false)]
  const label=JSON.stringify({floor:i+2,seat,overlap,pad,top,brace})
  assert(top[0]>42000&&top[1]>(i===3?27000:1600),label)
  if(i!==3){
    // Full-width support on both sides of the step in the radial
    // billet. The two lateral ears must not be counted as the bed.
    const sole=contact(hip,head,false,h),toe=contact(hip,head,false,h+lip+.016)
    assert(Math.abs(sole-196.9*275)<1&&Math.abs(toe-196.9*45)<1,label+' '+[sole,toe])
    assert(seat.every(x=>x>330000)&&pad.every(x=>x>370000),label)
    assert(brace.every(x=>x>3600)&&Math.abs(brace[0]-brace[1])<1,label)
    const width=1000*(edge-front)
    assert(Math.abs(overlap-width*width*Math.SQRT2)<1,label)
    const end=(edge+front)*.5*(Math.SQRT2-1)+[.429,.592,.496][i]
    for(const [piece,axis] of [[L,v=>v[0]],[R,v=>(v[2]-v[0])*Math.SQRT1_2]]){
      assert(Math.abs(Math.max(...piece.flat().map(axis))-end)<.000006,label)
      const tip=piece.flat().filter(v=>Math.abs(axis(v)-end)<.000006)
      const across=tip.map(v=>piece===L?v[2]:(v[0]+v[2])*Math.SQRT1_2)
      const span=1000*(Math.max(...across)-Math.min(...across))
      assert(Math.abs(span-[156.88,236.18,126.2][i])<.01,'tip width '+[i,span])
    }
  }
  const plates=groups[first+3]
  assert(plates.length&&plates.every(tri=>tri.some(v=>v[1]>h+lip+.278||v[2]<radii[i]+1.03)),
    'duplicate false cut at projected tip')
  const heel=pieces(parts.lock).flat()
  const areaLeft=contact(i===3?tie:hip,heel,true,h+.082)
  const areaRight=contact(i===3?tie:hip,heel.map(t=>t.map(rotate)),true,h+.082)
  const target=(i===3?80:98.45)*166/Math.cos(Math.PI/8)
  assert(Math.abs(areaLeft-target)<1&&Math.abs(areaRight-target)<1,
    'inner binder contact '+[i,target,areaLeft,areaRight])
  // The bedding must sit above the octagonal slab and stop at its
  // outside edge. Measure the actual triangles before face culling.
  const bed=groups[first].filter(t=>t.every(([x,y,z])=>z>radii[i]-.17&&
    y>h+.278&&y<finish+.006&&Math.abs(Math.abs(x)-z*(Math.SQRT2-1))<.00001))
  assert.equal(bed.length,12)
  assert(bed.flat().every(([x,y,z])=>y>=h+.29799&&y<=finish+.00001&&z<=front+.00001))
  const base=groups[first-2]
  assert(contact(bed,base,false,h+.298)>6e6)
  // The mitre turns onto the neighbouring face. Use the two outward
  // normals; one z coordinate alone would count a tip on the return
  // as penetrating the slab.
  // The through hip is lower than the slab under its entire run
  // inside the mitre. The step at its heel keys into the lock below.
  assert(rim.flat().every(([x,y,z])=>z<edge-.21-.00001||
    i<3&&Math.abs(Math.cos(Math.PI/8)*x-Math.sin(Math.PI/8)*z)<.09846&&y<=h+.16401||
    y>=finish-.00001||Math.max(z,(z+Math.abs(x))*Math.SQRT1_2)>front-.00001))
  return {seat,overlap,pad,top,brace,heel:[areaLeft,areaRight]}

}

// At the inner binder, a diagonally cut foot still needs a slot in
// the direction of the rail. Clip actual wall triangles to the open
// interior of the rail; checking vertices alone misses through cuts.
function slots(i,groups){
  if(i===0)return
  const r=radii[i],X=r*(Math.SQRT2-1)
  const height=[0,26.675,35.401,43.252][i]
  const line=[0,.805,.830,.47478][i]
  const plane=(poly,test)=>{
    const out=[]
    for(let k=0;k<poly.length;k++){
      const a=poly[k],b=poly[(k+1)%poly.length]
      const u=test(a),v=test(b)
      if(u>=0)out.push(a)
      if((u>=0)!==(v>=0))out.push(a.map((x,j)=>x+(b[j]-x)*u/(u-v)))
    }
    return out
  }
  function inspect(id,start,stop,neighbor=false){
    const contact=new Set()
    for(const face of groups[id]){
      let tri=face.map(([x,y,z])=>neighbor?[(x-X-z+r)*Math.SQRT1_2,y-height,(x-X+z-r)*Math.SQRT1_2-line]:
        [x,y-height,z-r-line])
      if(tri.every(p=>p[1]<.00002))continue
      tri=plane(tri,p=>p[0]-start)
      tri=plane(tri,p=>stop-p[0])
      tri=plane(tri,p=>p[1]-.00002)
      tri=plane(tri,p=>.08502-p[1])
      for(const p of tri)if(Math.abs(Math.abs(p[2])-.083)<.00002)contact.add(Math.sign(p[2]))
      tri=plane(tri,p=>p[2]+.08298)
      tri=plane(tri,p=>.08298-p[2])
      assert.equal(tri.length,0,JSON.stringify({i,id,neighbor,tri}))
    }
    assert.equal(contact.size,2,JSON.stringify({i,id,start,stop,neighbor,contact:[...contact]}))
  }
  if(i<3){
    for(const sign of [-1,1])inspect(i===1?374:450,sign*.853-.203,sign*.853+.203)
  }else{
    for(const x of [.497,1.497,2.205])for(const sign of [-1,1])inspect(570,sign*x-.15,sign*x+.15)
    for(const x of [.098,.921]){
      inspect(572,X-x-.15,X-x+.15)
      inspect(572,x-.15,x+.15,true)
    }
  }
}

// Ordinary pinch zooms must not move the two slant seats, or drop a
// corner of the bearing surface while waiting for the detailed parts.
let ordinaryFork
function compareFork(groups,hi){
  const arms=groups[376].filter(t=>[-1,1].some(sign=>t.every(([x,y,z])=>
    y>26.355&&y<26.583&&z>10.873&&z<11.695&&Math.abs(Math.abs(
      (sign*x-.853)*Math.cos(.918275)-(z-11.567564)*Math.sin(.918275))-.08025)<.00002)))
  const seats=groups[374].filter(t=>t.every(([x,y,z])=>Math.abs(Math.abs(x)-.853)<.204&&
    y>26.58&&y<26.761&&Math.abs(z-11.567564)<.204))
  const pair=pieces(gallerySamples(1).oblique).flat()
  // The roots are now housed into the cheeks of the radial arm.
  // Verify each of the original sampled tip positions, on both sides.
  const original=new Float32Array(Uint8Array.from(atob(fork.position[1]),c=>c.charCodeAt(0)).buffer)
  const tips=new Set()
  for(let j=0;j<original.length;j+=3){
    const a=original.slice(j,j+3)
    if(a[2]<11.09)continue
    tips.add(a.join())
    assert(arms.flat().some(b=>a.every((x,n)=>Math.abs(x-b[n])<.000008)),
      'third gallery missing rolled corner '+a.join())
  }
  assert.equal(tips.size,24)
  assert.deepEqual(seats.map(faceKey).sort(),pair.map(faceKey).sort(),'duplicate oblique seat')
  const faces=[...arms,...seats].map(faceKey).sort()
  if(!hi)ordinaryFork=faces
  else assert.deepEqual(faces,ordinaryFork,'third gallery changes seat at close range')
}

// Follow a plumb line across each joint independently of triangle winding
// and contact-area integration. Sample a 30 mm square inside the bearing.
// X, Z and hit elevations are in mm. '+' is the neighbouring octant.
function checkVerticalSections(i,{stock,rest}){
  if(i<2)return
  const faces={...stock,...rest}
  const at=(name,x,z)=>{
    if(name.endsWith('+')){
      ;[x,z]=[(x-z)*Math.SQRT1_2,(x+z)*Math.SQRT1_2]
      name=name.slice(0,-1)
    }
    const hits=[]
    for(const [a,b,c] of faces[name]){
      const ux=b[0]-a[0],uz=b[2]-a[2],vx=c[0]-a[0],vz=c[2]-a[2]
      const det=ux*vz-uz*vx
      if(Math.abs(det)<1e-11)continue
      const dx=x*.001-a[0],dz=z*.001-a[2]
      const u=(dx*vz-dz*vx)/det,v=(dz*ux-dx*uz)/det
      if(u< -1e-8||v< -1e-8||u+v>1+1e-8)continue
      hits.push(1000*(a[1]+u*(b[1]-a[1])+v*(c[1]-a[1])))
    }
    assert(hits.length,'missing '+name+' at '+[x,z])
    return hits.sort((a,b)=>a-b).filter((h,k)=>!k||h-hits[k-1]>.0001)
  }
  const points=i===2?[
    [4209.60,11389.39,'wingB1','445'],
    [5065.92,11041.11,'wingA1','445+']
  ]:[
    [3185.21,10550.18,'rail1+','574'],
    [5207.82,9712.39,'rail1','574+'],
    [4357.13,10519.06,'hip1','574']
  ]
  const offsets=[-15,0,15]
  for(const [cx,cz,arm,beam] of points){
    for(const dx of offsets)for(const dz of offsets){
      const x=cx+dx,z=cz+dz
      const top=at(arm,x,z).at(-1),bottom=at(beam,x,z)[0]
      const seat=at(i===2?'452':'572',x,z).filter(h=>h>=top-.01&&h<=bottom+.01)
      assert(seat.length>=2&&bottom-top>0&&Math.abs(seat[0]-top)<.01&&
        Math.abs(seat.at(-1)-bottom)<.01,'bearing on '+arm+' at '+[x,z])
    }
  }
  if(i===3){
    const s=Math.sin(Math.PI/8),c=Math.cos(Math.PI/8)
    for(const r of [11955,12065,12170])for(const d of [-80,.75,80]){
      const x=r*s+d*c,z=r*c-d*s
      assert(Math.abs(at('574',x,z).at(-1)-at('567',x,z)[0])<.01,'terminal at '+[x,z])
    }
  }
}

function verify(i,hi){
  const {groups,change,saved,hiddenRim}=fixture(i,hi)
  if(i===1)compareFork(groups,hi)
  slots(i,groups)
  const stock=flat(visible(i,groups))
  const parts=gallerySamples(i),installed=new Set(Object.values(groups).flat().map(faceKey))
  // The rim shares a draw with the railing. Only the rim's own contact
  // triangles may disappear from the intact tower, in either stream.
  const contactsOnRim=[]
  for(const part of [parts.rim,parts.crossTips].filter(Boolean)){
    const {index,attributes:{position:p}}=part
    const {mask}=part.userData.contacts
    const vertex=k=>[p.getX(k),p.getY(k),p.getZ(k)]
    for(let j=0;j<index.count/3;j++){
      if(!(mask.charCodeAt(j>>3)&(1<<(j&7))))continue
      contactsOnRim.push(faceKey(Array.from(index.array.subarray(3*j,3*j+3),vertex)))
    }
  }
  assert.deepEqual(hiddenRim,contactsOnRim,`L${i+2} ${hi?'detail':'overview'} railing contact mask`)
  const fits=[]
  for(const [key,g] of Object.entries(parts)){
    const label=i+'-'+key
    assert.equal(atob(access[label][0]).length,Math.ceil(g.attributes.position.count/2),label+' lighting')
    const set=pieces(g,key==='rim'||key==='crossTips')
    for(const piece of set)for(const tri of piece)assert(installed.has(faceKey(tri)),label+' missing from delivered mesh')
    if(key==='oblique'||key==='diagonal'||key==='lower'||key.startsWith('seat')){
      if(key==='seat2'&&i===1){
        const alt=flat(visible(i,groups,385))
        for(const tri of set[0])assert(groups[385].some(p=>faceKey(p)===faceKey(tri)))
        measure(alt,set[0],label+' alternate',true)
      }
      for(const [j,part] of set.entries())fits.push(measure(stock,part,label+'-'+j,key!=='lower'))
    }
  }
  assert.equal(fits.length,i===3?9:i?16:14)
  const frame=inspectFrame(i,groups,parts,{flat,opposed,faceKey})
  checkVerticalSections(i,frame)
  const {contacts}=frame
  return {change,fits,saved,contacts,joint:crossing(i,parts,groups)}
}
if(process.argv.includes('--stock')){
  const hi=process.argv.includes('--detail')
  const all=radii.map((_,i)=>{
    const {groups}=fixture(i,hi)
    return inspectFrame(i,groups,gallerySamples(i),{flat,opposed,faceKey})
  })
  process.stdout.write(JSON.stringify(all))
}else if(process.argv.includes('--light'))samples()
else{
  uniqueFrames()
  const book=[]
  for(const hi of [false,true]){
    let delta=0,count=0,hidden=0,checked=0
    for(let i=0;i<4;i++){
      const {change,fits,saved,joint,contacts}=verify(i,hi)
      delta+=change
      hidden+=saved
      count+=fits.length*8-(i===1?8:0)
      checked+=Object.keys(contacts).length
      book.push({hi,level:i+2,change,saved,fits,joint,contacts})
    }
    if(!process.argv.includes('--report'))console.log(hi?'detail':'overview',count,'gallery seats,',checked,'member contacts,',delta,'added triangles,',hidden,'hidden at contact, net',delta-hidden)
  }
  if(process.argv.includes('--report'))process.stdout.write(JSON.stringify(book))
}
