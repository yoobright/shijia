// Test the display mesh at each resolution. A wall can pass every timber
// contact check and still leak daylight around the roll under a short post.
import assert from 'node:assert/strict'
import {Ray,Vector3} from 'three'
import {doc,detail,overview} from './bearing-fixtures.mjs'
import {prepare} from './paired-fixtures.mjs'
import {fitStreamPart} from '../src/stream.js'
import {hipStock} from '../src/eave-joints.js'
import {gallerySamples} from '../src/gallery-caps.js'
import {woodLookup} from '../src/wood-turns.js'
import {packReturnFaces} from '../src/return-seats.js'

const sources=new Map(doc.meshes.flatMap(m=>m.primitives.map(f=>[f.extras.sid,f])))
const mm=(p,j)=>[p.getX(j)*1000,p.getY(j)*1000-21272,p.getZ(j)*1000-11037]
function profile(g,high=510){
  const {position:p}=g.attributes,indices=g.index.array
  const tris=[]
  const to=packReturnFaces(g)??indices.length
  for(let j=0;j<to;j+=3){
    const t=[0,1,2].map(k=>mm(p,indices[j+k]))
    if(t.every(v=>v[1]>high)||t.every(v=>v[1]<0)||t.every(v=>v[2]<-220))continue
    tris.push(t)
  }
  return tris
}

// Project the exposed triangles onto the plane of the lime at D=+10 mm.
// Keep the actual cut on the rear face out of the front-coverage test.
function scan(tris,yaw,tilt){
  const dx=Math.tan(yaw*Math.PI/180),dy=Math.tan(tilt*Math.PI/180)
  // At a low viewing angle the bed projects in front of the field.
  // Exclude only the portion below the 364.52 mm saddle.
  const start=3+(182.26-10)*dy
  const rows=Array.from({length:1+Math.floor((377-start)/9)},()=>new Uint8Array(325))
  for(const tri of tris){
    if(tri.every(v=>v[2]<9.98))continue
    const t=tri.map(([x,y,z])=>[x+(z-10)*dx,y+(z-10)*dy])
    const [a,b,c]=t
    if((b[0]-a[0])*(c[1]-a[1])<=(c[0]-a[0])*(b[1]-a[1]))continue
    for(let j=0;j<rows.length;j++){
      const y=start+9*j
      let lo=Infinity,hi=-Infinity
      for(let i=0;i<3;i++){
        const [u,v]=t[i],[w,h]=t[(i+1)%3]
        if((v>y)===(h>y))continue
        const x=u+(y-v)*(w-u)/(h-v)
        lo=Math.min(lo,x);hi=Math.max(hi,x)
      }
      // Allow 25 microns for the stock clearance and float32 packing.
      if(lo<=hi)rows[j].fill(1,Math.max(0,Math.ceil((lo+649.975)/4)),Math.max(0,1+Math.floor((hi+650.025)/4)))
    }
  }
  rows.forEach((row,j)=>assert.ok(row.every(Boolean),'saddle gap '+[yaw,tilt,row.indexOf(0)*4-650,start+j*9]))
}

// Ray in bay coordinates, first outward-facing surface in millimetres.
// A continuous but recessed brown back would pass the silhouette test.
function surface(g){
  // Preselect the triangles whose horizontal projection spans each
  // 25 mm column. Still intersect the displayed triangles, never a box.
  const bins=new Map(),bin=x=>Math.floor(x/25)
  for(const t of profile(g,1530)){
    const points=t.map(p=>new Vector3(...p)),xs=points.map(p=>p.x)
    for(let i=bin(Math.min(...xs));i<=bin(Math.max(...xs));i++){
      if(!bins.has(i))bins.set(i,[])
      bins.get(i).push(points)
    }
  }
  const ray=new Ray(new Vector3(),new Vector3(0,0,-1)),point=new Vector3()
  return (x,y)=>{
    ray.origin.set(x,560+y,351)
    let d=-Infinity
    for(const [a,b,c] of bins.get(bin(x))??[]){
      if(ray.intersectTriangle(a,b,c,true,point))d=Math.max(d,point.z)
    }
    return Math.round(d)
  }
}

const stock=hipStock(),boards=surface(stock[237])
let samples=0,seams=0
for(const close of [false,true]){
  const f=sources.get(233)
  const g=close?detail(f):stock[233]
  if(close)fitStreamPart(g,overview(f),233)
  const wood=profile(g)
  const bearing=surface(prepare(233,close).g)
  for(const sid of [292,293,299]){
    const panel=prepare(sid,close).g
    const wall=profile(panel),lime=surface(panel)
    for(const sign of [-1,1]){
      // Below the first and second cheek, the outer board continues
      // right up to the roll. The strip above it steps back 73 mm.
      for(const [u,h,d] of [
        [480,21,77],[606,91,77],[630,209,77],[630,228,4],[694,297,4],
        [786,130,77],[786,232,4],[786,347,77],[825,377,77],[925,507,77],
        [938,562,4],[960,629,4],[987,644,77],[1040,885,4]
      ]){
        const x=sign*u,wood=boards(x,h),earth=lime(x,h)
        assert.equal(Math.max(bearing(x,h),wood,earth),d,[x,h,sid,close].join())
        if(d===4){
          assert.equal(earth,d)
          assert.equal(wood,-14,[x,h,sid,close].join())
        }else{
          assert.equal(wood,d)
          assert.equal(earth,-Infinity)
        }
        samples++
      }
      // Probe beyond both former rectangular corners as well as
      // along the long flanks of the shaped rolls, at 4 mm spacing.
      const covered=(x,h)=>Math.max(bearing(x,h),boards(x,h),lime(x,h))>=4
      for(let u=355;u<1003;u+=4)for(let h=3;h<708;h+=4){
        const x=sign*u
        if(!covered(x,h)){
          // Independent float32 edge coordinates differ by up to 4 µm
          // on the roll. Require sound faces on BOTH sides of the seam.
          const e=.008
          assert((covered(x-e,h)&&covered(x+e,h))||(covered(x,h-e)&&covered(x,h+e)),
            'exposed deep backing '+[x,h,sid,close])
          seams++
        }
        samples++
      }
    }
    assert(wall.length>30)
    for(const yaw of [0,-25,25])scan([...wood,...wall],yaw,yaw?12:0)
  }
}

// Each slope change of the scribed seat must survive simplification. An
// unbroken silhouette of the block alone would not detect this error.
let folds=0
for(const [sid,r,y,d] of [
  [221,11.249028,16.72,.1315],[326,10.762564,25.5,.140],
  [374,10.762564,25.5,.140],[385,10.762564,25.5,.140],
  [450,10.257993,34.21,.129],[570,9.712381,42.375,.13635]
]){
  function cuts(g){
    const p=g.attributes.position,out=new Set()
    for(const j of g.index.array){
      const h=p.getY(j)-y,z=p.getZ(j)-r
      if(h<.42||h>1.192||Math.abs(Math.abs(z)-d)>.00001)continue
      out.add([p.getX(j),h,z].map(x=>Math.round(x*1e5)).join())
    }
    return out
  }
  const f=sources.get(sid),a=cuts(overview(f)),b=cuts(detail(f))
  assert(b.size>0)
  assert.deepEqual(a,b,'lost sloping edge '+sid)
  folds+=a.size
}

// Compare the actual vertex inputs, including the contact correction,
// across pieces of a single plaster field. Ignore the oblique returns.
let joins=0
for(let i=0;i<4;i++){
  const {throat,forked,west,north}=gallerySamples(i,true)
  for(const stock of [[throat,forked],...[west,north].filter(Boolean).map(g=>[g])]){
    const values=new Map()
    for(const g of stock.filter(Boolean)){
      woodLookup(g)
      const {position:p,normal:n,color:c,woodBend:b}=g.attributes
      for(let j=0;j<g.index.count;j+=3){
        const ids=[0,1,2].map(k=>g.index.getX(j+k))
        const fill=ids.filter(k=>c.getW(k)<.99)
        assert(fill.length===0||fill.length===3,'mixed timber and wall')
        for(const k of fill){
          if(n.getZ(k)<.999)continue
          const xy=[p.getX(k),p.getY(k),p.getZ(k)].map(x=>Math.round(x*1e5)).join()
          const col=[0,1,2,3].map(a=>Math.round(c.getComponent(k,a)*255)+(a<3?b.getW(k)-128:0))
          if(values.has(xy)){
            assert.deepEqual(col,values.get(xy),'lighting or height split at '+xy)
            joins++
          }else values.set(xy,col)
        }
      }
    }
  }
}
assert(joins>100)
console.log(samples,'stepped infill probes,',seams,'packed edge hits')
console.log('Continuous lime at three viewing angles and both resolutions,',folds,'seat points,',joins,'shared wall vertices')
// The nominal top of the rail is 2 mm above the diagonal that cuts
// through it. Follow that lap in the lime. A missing sliver exposes
// the next ring four metres back, even in an otherwise closed bay.
let beds=0
function checkLap(stock,r,y,top,start,end){
  const ray=new Ray(new Vector3(),new Vector3(0,0,-1)),hit=new Vector3()
  const faces=[]
  for(const g of stock){
    const {position:p,color:c}=g.attributes,idx=g.index.array
    const count=packReturnFaces(g)??idx.length
    for(let j=0;j<count;j+=3){
      const ids=[idx[j],idx[j+1],idx[j+2]]
      if(c.getW(ids[0])>=.99)continue
      const t=ids.map(k=>new Vector3(p.getX(k)*1000,(p.getY(k)-y)*1000,(p.getZ(k)-r)*1000))
      if(t.some(a=>a.y<=top+.2)&&t.some(a=>a.y>=top-2))faces.push(t)
    }
  }
  for(const dir of [-1,1])for(let u=start;u<=end;u+=2)
    for(const h of [top-1.9,top-1,top-.1,top+.1]){
      ray.origin.set(dir*u,h,120)
      assert(faces.some(t=>ray.intersectTriangle(...t,true,hit)&&Math.abs(hit.z-60)<.01),
        'open diagonal housing '+[y,dir*u,h])
      beds++
    }
}
const third=gallerySamples(1,true),fourth=gallerySamples(2,true)
checkLap([third.forked,third.throat],10.762564,25.500,1084.478,167,233)
for(const g of [fourth.throat,fourth.north])checkLap([g],10.257993,34.210,1098.974,83,115)
console.log(beds,'diagonal infill contacts')

// Also check what is *in front* of the infill. In the inner bay of the
// second gallery the rails stand 15 mm proud of the intervening render.
// With either a misplaced face or an incorrect alpha the result is a
// continuous timber screen. This assembly is shared by both resolutions.
function checkSecondBay(g){
  const {position:p,color:c}=g.attributes,idx=g.index.array
  const count=packReturnFaces(g)??idx.length,faces=[]
  for(let j=0;j<count;j+=3){
    const ids=[idx[j],idx[j+1],idx[j+2]]
    const tri=ids.map(k=>new Vector3(p.getX(k)*1000,p.getY(k)*1000-16720,p.getZ(k)*1000-11249.028))
    faces.push({tri,earth:c.getW(ids[0])<.99})
  }
  const ray=new Ray(new Vector3(),new Vector3(0,0,-1)),hit=new Vector3()
  for(const x of [-1043,1043]){
    for(const [h,depth] of [[330,75],[485,60],[633,75],[810,60],[944,75],[1134,60]]){
      ray.origin.set(x,h,400)
      let z=-Infinity,render
      for(const {tri,earth} of faces){
        if(ray.intersectTriangle(...tri,true,hit)&&hit.z>z){z=hit.z;render=earth}
      }
      assert.ok(Math.abs(z-depth)<.01&&render===(depth===60),'second gallery '+[x,h,z,render])
    }
  }
}
checkSecondBay(gallerySamples(0).throat)
console.log('Second gallery alternate timber and render, 12 exposed depths and material tags')
