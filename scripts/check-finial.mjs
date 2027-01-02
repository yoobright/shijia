import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {Box3,Ray,Triangle,BufferAttribute,BufferGeometry,InterleavedBuffer,InterleavedBufferAttribute,Vector3} from 'three'
import {fitIronwork} from '../src/ironwork.js'

import {fitStay,sag,stay} from '../src/stays.js'

function vertices(g){
  const p=g.attributes.position
  return Array.from({length:p.count},(_,i)=>new Vector3().fromBufferAttribute(p,i))
}

// Use complete mesh sections for these checks. On the high stem, radii
// are measured normal to the inclined axis, not in the global XZ plane.
function crown(g,label){
  const points=vertices(g)
  const radius=p=>Math.hypot(p.x,p.z)
  const planes=new Set(),tips=new Set(),rays=new Set()
  const axis=new Vector3(.064,1,.022).normalize()
  const first=new Vector3(0,62.495,0)
  const profile=[]
  for(const p of points){
    const a=Math.atan2(p.x,p.z)*180/Math.PI
    if(p.y>61.31&&p.y<61.65&&radius(p)>.676)planes.add(Math.round((a-51+360)/90)%4)
    if(p.y<62.497)continue
    const d=p.clone().sub(first),h=d.dot(axis)
    const r=d.addScaledVector(axis,-h).length()
    const station=h*axis.y+62.495
    const b=Math.atan2(d.x,d.z)*180/Math.PI
    if(r>.415&&station>62.68&&station<62.84)tips.add(Math.round((b+12+360)/90)%4)
    if(r>.061&&r<.078&&Math.abs(station-63.907)<.015)rays.add(Math.round((b-12+360)/60)%6)
    profile.push([station,r])
  }
  assert.deepEqual([...planes].sort(),[0,1,2],label+' halo sectors')
  assert.equal(tips.size,4,label+' moon points')
  assert.equal(rays.size,6,label+' small parasol spokes')
  for(const [h,r] of [[62.772,.22],[63.435,.184],[63.907,.31],[64.40,.154],[64.952,.093],[65.49,.116]]){
    const max=Math.max(...profile.filter(([y,r])=>Math.abs(y-h)<.025&&(h>63||r<.31)).map(([,x])=>x))
    assert(Math.abs(max-r)<.012,label+' profile '+h+' m, got '+max)
  }
  assert(Math.abs(g.boundingBox.max.y-65.77)<.002,label+' tip')
}

// Count crossings of each oriented mouth by the centreline of the next
// piece. Neighbouring bounds alone cannot distinguish hooked links from
// two loose wires beside one another.
function crossings(loop,wire){
  const n=loop[1].clone().sub(loop[0]).cross(loop[2].clone().sub(loop[0])).normalize()
  const height=p=>n.dot(p.clone().sub(loop[0]))
  let count=0
  for(let k=1;k<wire.length;k++){
    const a=wire[k-1],b=wire[k],u=height(a),v=height(b)
    if(u*v>=0)continue
    const p=a.clone().lerp(b,u/(u-v))
    if(loop.every((c,j)=>n.dot(c.clone().sub(p).cross(loop[(j+1)%loop.length].clone().sub(p)))>0))count++
  }
  return count
}

// A wire can run through the correct hole and still cut into its rim.
// Check the facets after Float32 quantisation. Work in millimetres near
// the contact so the segment and face tests resolve the sub-mm clearance.
function checkWireClearance(g,p,label,extra,shells){
  const index=g.index.array
  const groups=[]
  const facet=(pos,ids,i)=>{
    const corners=[0,1,2].map(j=>pos[ids[i+j]].clone().sub(p[0]).multiplyScalar(1000))
    const triangle=new Triangle(...corners)
    return {triangle,corners,bounds:new Box3().setFromPoints(corners).expandByScalar(.18)}
  }
  function stock(start,count){
    const faces=[]
    for(let i=3*start;i<3*(start+count);i+=3){
      faces.push(facet(p,index,i))
    }
    groups.push(faces)
  }
  const pairs=[]
  if(extra){
    let offset=g.userData.returnStart/3
    for(let i=0;i<77;i++){
      stock(offset,48)
      if(i)pairs.push([i-1,i])
      offset+=48
    }
    for(const [i,link] of [0,76,21,31,44].entries()){
      const count=i<2?44:36
      stock(offset,count)
      pairs.push([link,77+i])
      offset+=count
    }
    assert.equal(index.length,3*offset,label+' unexpected return chain geometry')
  }else{
    stock(0,40)
    for(let i=0;i<96;i++)stock(40+48*i,48)
    stock(40+48*96,44)
    assert.equal(index.length,3*(40+48*96+44))
    for(let k=1;k<groups.length;k++)pairs.push([k-1,k])
  }
  const ray=new Ray(),hit=new Vector3(),foot=new Vector3()
  function edges(a,b,best){
    const t=b.triangle
    for(let j=0;j<3;j++){
      const u=a.corners[j],v=a.corners[(j+1)%3]
      t.closestPointToPoint(u,hit)
      best=Math.min(best,u.distanceToSquared(hit))
      ray.origin.copy(u)
      ray.direction.subVectors(v,u).normalize()
      const length2=u.distanceToSquared(v)
      if(ray.intersectTriangle(t.a,t.b,t.c,false,hit)&&u.distanceToSquared(hit)<=length2)return 0
      for(let k=0;k<3;k++){
        const d=ray.distanceSqToSegment(b.corners[k],b.corners[(k+1)%3],foot)
        if(u.distanceToSquared(foot)<=length2)best=Math.min(best,d)
      }
    }
    return best
  }
  const gaps=[]
  for(const [i,k] of pairs){
    let best=Infinity
    for(const a of groups[i])for(const b of groups[k]){
      if(!a.bounds.intersectsBox(b.bounds))continue
      best=edges(a,b,best)
      best=edges(b,a,best)
    }
    const gap=Math.sqrt(Math.max(0,best))
    assert(gap>.02&&gap<.35,label+' stay clearance '+k+' = '+gap+' mm')
    gaps.push(gap)
  }
  if(extra){
    const bounds=groups.map(faces=>faces.reduce((box,f)=>box.union(f.bounds),new Box3()))
    const extent=bounds.reduce((box,b)=>box.union(b),new Box3())
    const body=[]
    for(const {g,count} of shells){
      const pos=vertices(g)
      for(let i=0;i<count;i+=3){
        const face=facet(pos,g.index.array,i)
        if(face.bounds.intersectsBox(extent))body.push(face)
      }
    }
    const loose=body.map(f=>f.triangle)
    // All ten ends including the two upper hangers bear on the
    // actual fitted shell. Probe the four corners and the centre.
    for(let i=77;i<groups.length;i++){
      for(const side of [5,i<79?11:9]){
        const [a,b]=groups[i].slice(2*side,2*side+2)
        for(const v of [...a.corners,...b.corners,a.corners[0].clone().lerp(a.corners[2],.5)]){
          assert(loose.some(t=>t.closestPointToPoint(v,hit).distanceTo(v)<.002),
            label+' unseated fastener '+i+' side '+side)
        }
      }
    }
    for(let i=0;i<77;i++){
      const near=body.filter(f=>bounds[i].intersectsBox(f.bounds))
      const clear=(faces,part)=>{
        for(const a of groups[i])for(const b of faces){
          if(!a.bounds.intersectsBox(b.bounds))continue
          assert(Math.min(edges(a,b,Infinity),edges(b,a,Infinity))>.02**2,
            label+' link '+i+' intersects '+part)
        }
      }
      clear(near,'shell')
      for(let k=i+1;k<groups.length;k++){
        if(bounds[i].intersectsBox(bounds[k])&&!pairs.some(([u,v])=>u===i&&v===k))clear(groups[k],k)
      }
    }
  }
  console.log(label,'wire clearances (mm)',gaps.length,Math.min(...gaps).toFixed(3),Math.max(...gaps).toFixed(3))
}

// Verify the wire after assembly. A staple can be within a small
// clearance of a link while sitting entirely outside its opening.
function returnSeat(g,label,shells){
  const p=vertices(g),start=g.index.getX(g.userData.returnStart)
  checkWireClearance(g,p,label,true,shells)
  const links=[]
  for(let i=0;i<77;i++){
    const loop=[]
    for(let j=0;j<8;j++){
      const k=start+24*i+3*j
      loop.push(p[k].clone().add(p[k+1]).add(p[k+2]).multiplyScalar(1/3))
    }
    if(i)assert.equal(crossings(loop,[...links[i-1],links[i-1][0]]),1,label+' open link '+i)
    links.push(loop)
  }
  let offset=g.userData.returnStart+77*48*3
  for(const [j,id] of [0,76,21,31,44].entries()){
    // Trace the full U, including both legs. A guide can thread
    // the link along a leg instead of through the crossbar.
    const mid=(k,l)=>p[g.index.getX(offset+6*k)].clone()
      .lerp(p[g.index.getX(offset+6*l+2)],.5)
    const other=j<2?[10,9,8,7,6,5]:[8,7,7,6,6,5]
    const span=other.map((k,i)=>mid(i,k))
    assert.equal(crossings(links[id],span),1,label+' loose fastener '+id)
    offset+=3*(j<2?44:36)
  }
  const bottom=Math.min(...links.flat().map(q=>q.y))
  assert(bottom>56.80&&bottom<56.99,label+' unexpected return height')
  const reach=Math.max(...links.flat().map(q=>Math.hypot(q.x,q.z)))
  assert(reach>1.23&&reach<1.35,label+' not following bowl')
}

function chainSeat(g,mat,label,lite){
  assert(fitStay(g,mat),label+' missing chain')
  const cache=g.index
  assert(fitStay(g,mat)&&g.index===cache,label+' chain fitted twice')
  const p=vertices(g)
  assert(Math.abs(g.boundingBox.min.y-48.802)<.001,label+' lower staple')
  assert(Math.abs(sag(stay.r0)[0]-stay.y0)<1e-6&&Math.abs(sag(stay.r1)[0]-stay.y1)<1e-6)
  assert(g.index.count/3<=(lite?360:4700),label+' chain budget')
  const mean=(i,count)=>p.slice(i,i+count).reduce((v,q)=>v.add(q),new Vector3()).divideScalar(count)
  const pin=[mean(0,6),mean(6,6)]
  assert(Math.abs(Math.hypot(pin[0].x,pin[0].z)-stay.r0)<.005,label+' pin end')
  if(lite)return
  assert.equal(p.length,28+96*24+24,label+' link sections')
  checkWireClearance(g,p,label)
  let prev=pin
  for(let i=0;i<96;i++){
    const link=Array.from({length:8},(_,j)=>mean(28+i*24+j*3,3))
    assert.equal(crossings(link,prev),1,label+' link '+i+' is loose')
    prev=[...link,link[0]]
  }
  const foot=Array.from({length:6},(_,j)=>mean(p.length-24+j*4,4))
  assert.equal(crossings(prev.slice(0,-1),foot),1,label+' staple misses last link')
}

const load=file=>gunzipSync(readFileSync(new URL('../'+file,import.meta.url)))
const glb=load('assets/overview.glb.gz'),size=glb.readUInt32LE(12)
const doc=JSON.parse(glb.toString('utf8',20,20+size))
const {chunks}=doc.scenes[0].extras.stream
const types={5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array}
function attribute(id,width){
  const a=doc.accessors[id],v=doc.bufferViews[a.bufferView],Type=types[a.componentType]
  const offset=glb.byteOffset+size+28+(v.byteOffset||0)+(a.byteOffset||0)
  const stride=v.byteStride?v.byteStride/Type.BYTES_PER_ELEMENT:width
  const data=new Type(glb.buffer,offset,stride*a.count).slice()
  if(stride!==width)return new InterleavedBufferAttribute(new InterleavedBuffer(data,stride),width,0,a.normalized)
  return new BufferAttribute(data,width,a.normalized)
}

// Probe both the restored face and its backing. A repair over an uncut
// perforated panel can look right from one camera and still block the sky.
function checkRepairs(g,mat,label){
  const panels=mat===53,p=vertices(g),index=g.index.array
  const faces=[]
  for(let i=0;i<index.length;i+=3){
    const a=p[index[i]],b=p[index[i+1]],c=p[index[i+2]]
    if(Math.max(a.y,b.y,c.y)<57.56||Math.min(a.y,b.y,c.y)>58.63)continue
    faces.push([a,b,c])
  }
  function hit(bay,u,y){
    const a=((bay+u)*22.5-6.13)*Math.PI/180
    const ray=new Ray(new Vector3(0,y,0),new Vector3(Math.sin(a),0,Math.cos(a)))
    const h=new Vector3()
    return faces.some(f=>ray.intersectTriangle(...f,false,h)&&Math.hypot(h.x,h.z)>.8)
  }
  for(const [bay,rows,slots] of [
    [14,[57.604,57.699,57.8,57.9],[57.654,57.748,57.842]],
    [15,[58.29,58.395,58.5,58.575],[58.336,58.444,58.537]]
  ]){
    for(const u of [.17,.47,.83]){
      for(const y of rows){
        assert.equal(hit(bay,u,y),!panels,label+' repair lath '+bay+' '+y)
        if(panels)assert(hit(bay-2,u,y),label+' unrelated bay removed')
      }
      for(const y of slots)assert(!hit(bay,u,y),label+' blocked joint '+bay+' '+y)
    }
    if(!panels&&bay===14)slots.forEach((y,i)=>{
      assert(hit(bay,i===1?.69:.30,y),label+' missing tie at '+y)
    })
  }
}

const counts={}
function check(g,mat,label,chain){
  const level=label.split(' ')[0]
  const tally=counts[level]??={original:0,fitted:0,vertices:0,shells:[]}
  const snapshot=()=>[g.index,...Object.values(g.attributes)].map(a=>a.array.slice())
  const original=chain&&snapshot()
  g.computeBoundingBox()
  if(!chain)tally.original+=g.index.count/3
  const role=fitIronwork(g,mat)
  if(chain){
    assert.deepEqual(snapshot(),original,label+' crown fitting affected the chain')
    chainSeat(g,mat,label,level==='overview')
    return
  }
  assert.equal(typeof role,'string',label)
  const {position:p}=g.attributes,idx=g.index.array
  const shell=g.userData.returnStart??idx.length
  tally.fitted+=shell/3
  tally.shells.push({g,count:shell})
  if(shell<idx.length){
    assert.equal(mat,52)
    assert.equal(idx.length-shell,3892*3)
    tally.returnChains=(tally.returnChains??0)+1
    tally.hanging={g,label}
  }
  tally.vertices+=p.count
  assert(idx.length>0&&idx.length%3===0&&idx.every(i=>i<p.count),label)
  for(const attr of Object.values(g.attributes)){
    assert.equal(attr.count,p.count)
    assert(attr.array.every(Number.isFinite),label)
  }
  let low=Infinity,high=-Infinity,shoulder=-Infinity
  const radii=Array(5).fill(0),heights=Array(5).fill(0)
  for(let k=0;k<idx.length;k+=3){
    const [a,b,c]=[0,1,2].map(i=>new Vector3().fromBufferAttribute(p,idx[k+i]))
    const y0=Math.min(a.y,b.y,c.y),y1=Math.max(a.y,b.y,c.y)
    if(k<shell)low=Math.min(low,y0)
    high=Math.max(high,y1)
    if(mat===53||mat===68||y0>60.70)assert(b.clone().sub(a).cross(c.clone().sub(a)).lengthSq()>1e-18,label+' degenerate triangle')
    if(mat!==53)continue
    if(y1<58.70){shoulder=Math.max(shoulder,y1);continue}
    const row=Math.floor((y0-58.802+.002)/.304),start=58.802+.304*row
    assert(row>=0&&row<5&&y0>=start-.002&&y1<=start+.212,label+' blocked wheel gap at '+y0+'–'+y1)
    radii[row]=Math.max(radii[row],...[a,b,c].map(v=>Math.hypot(v.x,v.z)))
    heights[row]=Math.max(heights[row],y1-start)
  }
  if(mat===52||mat===54)assert(low>=60.25,label+' stock shell remains')
  if(mat===52)assert(Math.abs(high-65.77)<.001,label+' lost tip')
  if(mat===53){
    // The bowl bottom touches the top annulus of the iron lotus.
    assert(Math.abs(low-56.711)<.0001&&Math.abs(shoulder-58.626)<.0001,label+' vessel limits')
    const seams=new Set(),rows=new Set()
    const uv=g.attributes.uv
    for(let j=0;j<p.count;j++){
      const h=p.getY(j)
      if(h>58.7)continue
      const edge=Math.abs(uv.getX(j)*2-Math.round(uv.getX(j)*2))
      const course=uv.getY(j)*4%1
      if(Math.abs(course-.964)<.0001)rows.add(Math.round(h*1e4))
      if(edge>.021)continue
      const a=Math.atan2(p.getX(j),p.getZ(j))
      const u=(a*180/Math.PI+6.13)/22.5
      assert(Math.abs(u-Math.round(u))<.0001,label+' seam off rib')
      seams.add(Math.round(u))
    }
    assert.equal(seams.size,16)
    assert.equal(rows.size,10)
    assert.equal([...rows].filter(h=>h<575490).length,5)
    for(let i=0;i<5;i++){
      assert(Math.abs(radii[i]-(1.08-.031*i))<.04,label+' wheel radius '+i)
      assert(Math.abs(heights[i]-.21)<.01,label+' wheel height '+i)
    }
  }
  if(mat===68){
    // Count actual flanks at the waist, not the meridian loop constant.
    const ribs=new Set(),sides=new Set()
    for(let j=0;j<p.count;j++){
      if(Math.abs(p.getY(j)-57.549)>.0001)continue
      const x=p.getX(j),z=p.getZ(j)
      if(Math.abs(Math.hypot(x,z)-1.25)>.0002)continue
      const a=Math.atan2(x,z),u=(a*180/Math.PI+6.13)/22.5
      const k=Math.round(u),err=(u-k)*Math.PI/8
      assert(Math.abs(Math.abs(err)-Math.atan(.013/1.25))<.00001)
      ribs.add(k)
      sides.add([k,Math.sign(err)].join())
    }
    assert.equal(ribs.size,16)
    assert.equal(sides.size,32)
  }
  if(role==='pierced'||role==='stays')checkRepairs(g,mat,label)
  if(mat===52)crown(g,label)
  const once=snapshot()
  fitIronwork(g,mat)
  assert.deepEqual(snapshot(),once,label+' changed on second fit')
}

for(const chunk of ['L6-spire','L6-chains']){
  const chain=chunk==='L6-chains',rows=new Map()
  for(const mesh of doc.meshes)for(const p of mesh.primitives){
    if(p.extras?.chunk!==chunk)continue
    rows.set(p.extras.sid,p.material)
    const g=new BufferGeometry().setIndex(attribute(p.indices,1))
    g.userData={...p.extras}
    for(const [name,key,w] of [['position','POSITION',3],['normal','NORMAL',3],['uv','TEXCOORD_0',2],['color','COLOR_0',4]])
      g.setAttribute(name,attribute(p.attributes[key],w))
    check(g,p.material,'overview '+p.extras.sid,chain)
  }
  assert.deepEqual([...rows.values()].sort(),chain?[52]:[52,53,54,68])
  const blob=load(chunks[chunk])
  let pos=0
  function read(Type,n){
    const data=new Type(blob.buffer,blob.byteOffset+pos,n)
    pos+=data.byteLength
    return data
  }
  const [magic,count]=read(Uint32Array,2)
  assert.equal(magic,0x31505859)
  assert.equal(count,rows.size)
  for(let i=0;i<count;i++){
    const [sid,n,len,flags]=read(Uint32Array,4),mat=rows.get(sid)
    assert(rows.delete(sid))
    const g=new BufferGeometry()
    for(const [name,w] of [['position',3],['normal',3],['uv',2],['color',4]]){
      const color=name==='color'
      g.setAttribute(name,new BufferAttribute(read(color?Uint8Array:Float32Array,n*w),w,color))
    }
    if(flags&1)g.setAttribute('tangent',new BufferAttribute(read(Float32Array,n*4),4))
    g.setIndex(new BufferAttribute(read(flags&2?Uint32Array:Uint16Array,len),1))
    pos=(pos+3)&~3
    check(g,mat,'detail '+sid,chain)
  }
  assert.equal(pos,blob.length)
}
for(const [level,tally] of Object.entries(counts)){
  assert(tally.fitted<=(level==='overview'?10600:19900),level+' finial budget')
  assert.equal(tally.returnChains,1,level+' hanging chain count')
  returnSeat(tally.hanging.g,tally.hanging.label,tally.shells)
  console.log(level,'ironwork triangles',tally.original,'→',tally.fitted,'plus 3892 on the hanging return, vertices',tally.vertices)
}
console.log('Verified the vessel, five separated wheels, three halo sectors, four upturned leaves, four beads, six parasol spokes, and chain seats at both resolutions')
