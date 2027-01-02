// Full installed eaves, no renderer. Test registered rays before and after
// the added mortar, plus both bearing lines of every patch in every octant.
import assert from 'node:assert/strict'
import {Box3,Line3,Matrix4,Ray,Triangle,Vector3} from 'three'
import {untextured} from './untextured.mjs'
import {assembleTower} from '../src/assemble.js'
import cameras from './survey-cameras.json' with {type:'json'}

const pins={
  no5:[[84,83.5],[106,91],[861,67.5],[841.5,75]],
  ea5:[[85,170.5],[771.5,179.5]]
}
const world=([x,y,z])=>new Vector3(x,z,-y)
function trace(key,[x,y]){
  const {location,basis,focal,principal:[px,py]}=cameras[key]
  // Marks use zero-based pixel indices, camera projection uses pixel edges.
  const dir=basis.map(([a,b,c])=>(a*(x+.5-px)-b*(y+.5-py))/focal-c)
  return {name:key+' '+x+','+y,ray:new Ray(world(location),world(dir).normalize()),old:0,bed:0}
}

const point=new Vector3(),hit=new Vector3()
function seated(a,b,receivers){
  for(const f of [0,.5,1]){
    point.lerpVectors(a,b,f)
    // Outer aprons span two independent float32 coordinate frames.
    assert(receivers.some(r=>{
      if(r instanceof Triangle)r.closestPointToPoint(point,hit)
      else r.closestPointToPoint(point,true,hit)
      return hit.distanceToSquared(point)<.000025**2
    }),'Detached mortar at '+point.toArray())
  }
}

async function check(mode){
  const tests=Object.entries(pins).flatMap(([k,p])=>p.map(x=>trace(k,x)))
  const aprons=[],seams=[]
  const root=await untextured(mode)
  for(const m of assembleTower(root))m.updateMatrix()
  root.updateMatrixWorld(true)
  const box=new Box3(),matrix=new Matrix4(),tri=new Triangle()
  root.traverseVisible(o=>{
    if(!o.isMesh)return
    const g=o.geometry,p=g.attributes.position,idx=g.index
    const n=g.userData.clayBed,base=n?6*n:Infinity
    const start=g.drawRange.start,end=Math.min((idx??p).count,start+g.drawRange.count,g.userData.exposedCount??Infinity)
    const apron=o.material.name==='eave'&&!n
    if(!g.boundingBox)g.computeBoundingBox()
    for(let j=0;j<(o.isInstancedMesh?o.count:1);j++){
      if(o.isInstancedMesh)o.getMatrixAt(j,matrix)
      else matrix.identity()
      matrix.premultiply(o.matrixWorld)
      box.copy(g.boundingBox).applyMatrix4(matrix)
      const active=tests.filter(t=>t.ray.intersectsBox(box))
      if(!active.length&&!apron&&!n)continue
      const vertex=(i,q=new Vector3())=>q.fromBufferAttribute(p,idx?idx.getX(i):i).applyMatrix4(matrix)
      for(let i=start;i<end;i+=3){
        vertex(i,tri.a);vertex(i+1,tri.b);vertex(i+2,tri.c)
        if(apron)aprons.push(tri.clone())
        for(const t of active){
          if(t.ray.intersectTriangle(tri.a,tri.b,tri.c,true,hit))t[i>=base?'bed':'old']++
        }
      }
      if(!n)continue
      const edges=[]
      for(let i=0;i<base;i+=6)edges.push(new Line3(vertex(i+1),vertex(i+2)))
      for(let i=base;i<end;i+=6){
        // The back of the original four-vertex closure, then the apron.
        const a=vertex(i),b=vertex(i+1),c=vertex(i+2),d=vertex(i+4)
        seated(a,d,edges)
        seams.push([b,c])
      }
    }
  })
  for(const [a,b]of seams)seated(a,b,aprons)
  for(const t of tests){
    assert.equal(t.old,0,'Stale open-ray control '+t.name)
    assert(t.bed>0,'Daylight through '+t.name)
  }
  assert(seams.length>0)
  console.log(mode,tests.length,'registered open rays closed,',seams.length,'mortar returns seated at both edges')
}
for(const mode of ['overview','yingxian'])await check(mode)
