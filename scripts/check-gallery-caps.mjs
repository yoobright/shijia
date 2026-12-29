// Actual installed triangles, including the mate of the mitred run in
// the next octant. The third gallery has two centre-bay variants.
import assert from 'node:assert/strict'
import {doc,overview,detail} from './bearing-fixtures.mjs'
import {prepareCorner} from './corner-parts.mjs'
import {fitEaveJoints} from '../src/corner-dou.js'
import {packReturnFaces,hasReturnFaces} from '../src/return-seats.js'
import {gallerySamples} from '../src/gallery-caps.js'
import {fitGallery} from '../src/gallery.js'
import {fitRailBearings} from '../src/rail-bearings.js'
import {continueDouCut} from '../src/dou-grain.js'
import {area,moments,overlap,clearance,side} from './bearing-footprint.mjs'
import spurs from '../src/gallery-spurs.json' with {type:'json'}
import access from '../src/gallery-access.json' with {type:'json'}
const files=new Map(doc.meshes.flatMap(m=>m.primitives).map(f=>[f.extras.sid,f]))
const radii=[11.249028,10.762564,10.257993,9.712381]
const blocks=[[221,223,712],[326,328,713],[450,452,714],[570,572,715]]
const beams=[[216,225],[321,330],[445,454],[565,574]]
function fixture(i,hi){
  const [id,hip,under]=blocks[i],[first,tails]=beams[i]
  let change=0,saved=0
  const groups={}
  for(const sid of [id,id+1,hip,hip+1,under,first-2,first,first+2,first+3,tails,...(i===1?[374,375,376,385,386,387]:[])]){
    const f=files.get(sid),g=hi&&f.extras.chunk?detail(f):overview(f).clone()
    const mat=g.userData.sid==null?f.material:doc.materials[f.material]
    prepareCorner(g,mat)
    fitEaveJoints(g,mat,sid)
    continueDouCut(g,mat)
    assert(!hasReturnFaces(g),'a second mask would overwrite an existing joint')
    fitRailBearings(g,mat)
    const before=g.index.count
    fitGallery(g,mat,sid)
    const indices=g.index
    fitGallery(g,mat,sid)
    assert.equal(g.index,indices)
    change+=(indices.count-before)/3*(i===1&&sid>=374&&sid<=387?4:8)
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
      saved+=(ix.length-count)/3*(i===1&&sid>=374&&sid<=387?4:8)
    }
  }
  return {groups,change,saved}
}

function rotate([x,y,z]){return [(x+z)*Math.SQRT1_2,y,(z-x)*Math.SQRT1_2]}
function visible(i,groups,variant=374){
  const [first,tails]=beams[i],[id]=blocks[i]
  const out=[]
  for(const [name,faces] of Object.entries(groups)){
    const sid=Number(name)
    if(i===1&&(sid>=374&&sid<=387)&&(sid<variant||sid>variant+2))continue
    out.push(...faces)
    if([first,first+2,first-2,tails,id,id+1].includes(sid))
      for(const f of faces)if(f.some(v=>v[0]<-1))out.push(f.map(rotate))
  }
  return out
}

function samples(){
  const result=radii.map((_,i)=>{
    const {groups}=fixture(i,true),parts=gallerySamples(i),geometry=visible(i,groups)
    const query={}
    for(const [key,g] of Object.entries(parts)){
      query[key]=[Array.from(g.attributes.position.array),Array.from(g.attributes.normal.array),Array.from(g.index.array)]
    }
    const far=fixture(i,false).groups
    // Only opposing facets common to the two streams, and to both
    // centre-bay variants, may be omitted in the exterior view.
    const others=[visible(i,far)]
    if(i===1)others.push(visible(i,groups,385),visible(i,far,385))
    return {geometry,others,query}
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
    const full=up.filter(f=>Math.abs(f.h-low)<.00001).reduce((a,f)=>a+area(f.plan),0)
    assert(Math.abs(load-full)<4,JSON.stringify({label,load,full}))
  }
  const point=[mx/load,mz/load]
  const margin=clearance(foot.map(f=>f.plan),point)
  assert(margin>1.7,JSON.stringify({label,margin}))
  // The small residual on the second gallery is present in the reference
  // (1915 against 4510). Centring the slot by eye would reverse this fit.
  // Compare the projected area centroid, not a resultant force.
  if(/^0-diagonal-[01]$/.test(label)){
    assert(Math.abs(margin-1.854)<.1,JSON.stringify({label,margin}))
    assert(Math.abs(size-179*196.9)<1,label+' oblique foot')
    assert(Math.abs(load-42836.935)<60,label+' binder contact')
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
  const g=parts.crossTips,p=g.attributes.position,idx=g.index.array
  const seq=Array.from({length:idx.length/3},(_,k)=>Array.from(idx.slice(3*k,3*k+3),t=>[p.getX(t),p.getY(t),p.getZ(t)]))
  const n=spurs[i][0][1].length/3
  const L=seq.slice(0,n),R=seq.slice(n)
  const tie=pieces(parts.ties).flat(),joists=pieces(parts.rim,true).flat()
  const h=[17.897,26.675,35.401,43.252][i],lip=[.098,.073,.088,.058][i],mid=h+(lip+.185)*.5
  const edge=[12.860,12.490,11.910,11.300][i]
  const ends=rim.filter(t=>t.every(v=>v[2]>edge-.00002&&Math.abs(v[1]-h-.185)<.00001))
  const neighbor=ends.filter(t=>t.every(v=>v[0]<-1)).map(t=>t.map(rotate))
  const seat=[contact(L,tie,false),contact(R,tie,false)]
  const overlap=contact(L,R,true,mid)
  const pad=[contact(L,neighbor,true,h+.185),contact(R,ends,true,h+.185)]
  const top=[contact(L,joists,true,h+.185),contact(R,joists,true,h+.185)]
  const label=JSON.stringify({floor:i+2,seat,overlap,pad,top})
  // The two stocks cross at 45 degrees. On the fifth gallery their
  // common inner shoulder is against the additional binder. Neither
  // tip may cross the back shoulder of the pierced plank.
  const inner=Math.max(edge-radii[i]-.291,i===3?1.3055:0)
  const width=1000*(edge-radii[i]-.094-inner)
  for(const [piece,project] of [[L,([x,y,z])=>z],[R,([x,y,z])=>(x+z)*Math.SQRT1_2]]){
    const z=Math.min(...piece.flat().map(project))
    assert(Math.abs(z-radii[i]-inner)<.000006,label+' '+z)
  }
  // The upper one also bears
  // directly on the radial tie on both sides of the crossing.
  assert(Math.abs(overlap-width*width*Math.SQRT2)<1,label)
  assert(seat[0]>35000&&seat[1]>6000&&top.every(v=>v>55000),label)
  assert(pad.every(v=>Math.abs(v-width*Math.SQRT2*66)<1)&&Math.abs(pad[0]-pad[1])<1,label)
  const plates=groups[first+3]
  assert(plates.length&&plates.every(tri=>tri.some(v=>v[1]>h+lip+.278||v[2]<radii[i]+1.03)),
    'duplicate false cut at projected tip')
  const heel=pieces(parts.lock).flat()
  const areaLeft=contact(tie,heel,true,h+.082)
  const areaRight=contact(tie,heel.map(t=>t.map(rotate)),true,h+.082)
  const target=(i===3?80:93)*166/Math.cos(Math.PI/8)
  assert(Math.abs(areaLeft-target)<1&&Math.abs(areaRight-target)<1,
    'inner binder contact '+[i,target,areaLeft,areaRight])
  // The bedding must sit above the octagonal slab and stop at its
  // outside edge. Measure the actual triangles before face culling.
  const finish=h+lip+.260,front=radii[i]+[1.2485,1.2129,1.1945,1.3055][i]
  const bed=groups[first].filter(t=>t.every(([x,y,z])=>z>radii[i]-.17&&
    y>h+.278&&y<finish+.006&&Math.abs(Math.abs(x)-z*(Math.SQRT2-1))<.00001))
  assert.equal(bed.length,12)
  assert(bed.flat().every(([x,y,z])=>y>=h+.29799&&y<=finish+.00001&&z<=front+.00001))
  const base=groups[first-2]
  assert(contact(bed,base,false,h+.298)>6e6)
  assert(rim.flat().every(([x,y,z])=>z<edge-.21-.00001||
    y>=finish-.00001||z>front-.00001))
  return {seat,overlap,pad,top,heel:[areaLeft,areaRight]}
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
  assert.equal(arms.length,56)
  assert.deepEqual(seats.map(faceKey).sort(),pair.map(faceKey).sort(),'duplicate oblique seat')
  const faces=[...arms,...seats].map(faceKey).sort()
  if(!hi)ordinaryFork=faces
  else assert.deepEqual(faces,ordinaryFork,'third gallery changes seat at close range')
}

function verify(i,hi){
  const {groups,change,saved}=fixture(i,hi)
  if(i===1)compareFork(groups,hi)
  slots(i,groups)
  const stock=flat(visible(i,groups))
  const parts=gallerySamples(i),installed=new Set(Object.values(groups).flat().map(faceKey))
  const fits=[]
  for(const [key,g] of Object.entries(parts)){
    if(key==='near'&&!hi||key==='far'&&hi)continue
    const label=i+'-'+key
    assert.equal(atob(access[label][0]).length,Math.ceil(g.attributes.position.count/2),label+' lighting')
    const set=pieces(g,key==='rim')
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
  return {change,fits,saved,joint:crossing(i,parts,groups)}
}
if(process.argv.includes('--light'))samples()
else{
  const book=[]
  for(const hi of [false,true]){
    let delta=0,count=0,hidden=0
    for(let i=0;i<4;i++){
      const {change,fits,saved,joint}=verify(i,hi)
      delta+=change
      hidden+=saved
      count+=fits.length*8-(i===1?8:0)
      book.push({hi,level:i+2,change,saved,fits,joint})
    }
    if(!process.argv.includes('--report'))console.log(hi?'detail':'overview',count,'gallery seats,',delta,'added triangles,',hidden,'hidden at contact, net',delta-hidden)
  }
  if(process.argv.includes('--report'))process.stdout.write(JSON.stringify(book))
}
