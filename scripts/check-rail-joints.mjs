// Cut the assembled overview and the independently loaded stream.
// Distances in local metres. No access to the builder's internal outlines.
import assert from 'node:assert/strict'
import {Matrix4,Ray,Raycaster,Vector3} from 'three'
import {assembleTower} from '../src/assemble.js'
import {packReturnFaces} from '../src/return-seats.js'
import {fitStreamPart} from '../src/stream.js'
import {untextured} from './untextured.mjs'
import {detail} from './bearing-fixtures.mjs'

const levels=[
  [18.375,12.434428,2.135,.565],
  [27.128,11.912364,1.9475,.630],
  [35.869,11.389393,1.8975,.545],
  [43.690,10.957031,1.851,.560]
]
// Bearing line, post line, binder back, upper seat, fascia face,
// exposed width and projection from the railing axis.
const sections=[
  [6.410944,11.249028,12.371328,18.061,12.497528,.160,.368],
  [6.199701,10.762564,11.849264,26.839,11.975464,.151,.427],
  [6.129688,10.257993,11.326293,35.565,11.452493,.138,.402],
  [5.798941, 9.712381,10.896181,43.416,11.017881,.143,.431]
]
const eps=.000012
const near=(x,a)=>Math.abs(x-a)<eps
function match(obs,ref,where){
  assert(obs.length===ref.length&&obs.every((n,i)=>near(n,ref[i])),
    [where,obs.join(', '),'expected',ref.join(', ')].join(' '))
}

function surface(g,h,mat){
  const {position,normal,tangent,uv}=g.attributes
  const vertex=(a,i)=>new Vector3().fromBufferAttribute(a,i)
  const faces=[]
  for(let i=0;i<g.index.count;i+=3){
    const ids=[0,1,2].map(k=>g.index.getX(i+k))
    const [a,b,c]=ids.map(k=>vertex(position,k))
    faces.push([a,b,c])
    const low=Math.max(a.y,b.y,c.y)<=h-.1199
    const end=mat===58&&low&&Math.max(Math.abs(a.x),Math.abs(b.x),Math.abs(c.x))<2.25&&
      Math.max(a.x,b.x,c.x)-Math.min(a.x,b.x,c.x)<.192
    if(mat===57||low&&!end)continue
    const n=new Vector3().subVectors(b,a).cross(new Vector3().subVectors(c,a))
    assert(n.length()>1e-8,'collapsed rail face')
    n.normalize()
    const u=ids.map(k=>uv.getX(k)),v=ids.map(k=>uv.getY(k))
    assert(Math.abs((u[1]-u[0])*(v[2]-v[0])-(v[1]-v[0])*(u[2]-u[0]))>1e-11,
      'zero area in the grain chart')
    for(const j of ids){
      const N=vertex(normal,j),T=vertex(tangent,j)
      assert(n.dot(N)>.70&&Math.abs(T.length()-1)<.001&&Math.abs(T.dot(N))<.001,
        'invalid normal or tangent on the balustrade')
    }
  }
  // Return a sorted set of distances for a line parallel to one axis.
  return (axis,x,y,z)=>{
    const direction=new Vector3().setComponent(axis,1)
    const ray=new Ray(new Vector3(x,y,z).setComponent(axis,-20),direction)
    const p=new Vector3(),hits=[]
    for(const [a,b,c] of faces){
      if(!ray.intersectTriangle(a,b,c,false,p))continue
      const q=p.getComponent(axis)
      if(!hits.some(t=>near(t,q)))hits.push(q)
    }
    return hits.sort((a,b)=>a-b)
  }
}

function cut(rows,[h,r,pitch,extension],section){
  const [deck,sill,rail,posts]=[57,58,59,60].map(m=>surface(rows.get(m),h,m))
  const slab=surface(rows.get(56),h,56)
  const [inner,line,front,base,fascia,width,reach]=section
  const X=Math.tan(Math.PI/8)*r,half=h<30 ? .11809 : .07844
  for(const i of [-1,0,1]){
    const x=i*pitch,back=i?line+.350:inner
    const z=front-.093,probe=x+.0197
    match(sill(2,probe,base+.056,0),[back,r+reach],'continuous projecting member')
    match([slab(2,probe,base+.056,0).at(-1)],[back],'no slab through the tail')
    match(sill(1,probe,0,z),[base,base+.134],'inboard section')
    match(slab(1,probe,0,z),[],'clear housing')
    for(const sign of [-1,1]){
      match(slab(1,x+sign*.101,0,z),[base,base+.134],'full shoulder')
      const at=x+sign*(width/2+.006)
      const overhang=r+half>fascia+.037 ? [h-.12,h+.002] : []
      match(sill(1,at,0,fascia+.037),overhang,'sill over exposed end')
      match(sill(1,at,0,r+half+.006),[],'narrower exposed end')
    }
    match(sill(1,x,0,r+reach*.83),[h-.38,h-.12],'solid projecting end')
  }
  match(sill(0,0,base+.047,fascia+.067).filter(x=>Math.abs(x)<pitch+.20),
    [-pitch,0,pitch].flatMap(x=>[x-width/2,x+width/2]),'end widths')
  match(sill(0,0,base+.047,front-.048).filter(x=>Math.abs(x)<pitch+.20),
    [-pitch,0,pitch].flatMap(x=>[x-.0955,x+.0955]),'housing widths')
  // The two spans between the ends share the x coordinates of their
  // shoulders. A selection across multiple ends can erase both spans.
  for(const x of [-pitch*.41,pitch*.41]){
    match(sill(1,x,0,front+.07).filter(y=>y<=h-.1199),[base,h-.12],'fascia height')
    match(sill(2,x,h-.218,0),[front,fascia],'fascia span')
  }
  match([deck(2,.51,h-.046,0).at(-1)],[r-half],'floor against sill')
  // Full end faces, including the first free section beyond the lap.
  for(const sign of [-1,1]){
    const tip=sign*(X+extension-.003)
    match(sill(2,tip,h-.061,0),[r-half,r+half],'exposed sill width')
  }
  // A full depth timber on one diagonal must meet the corresponding
  // half-depth seat on the other. Neither side may be solid through.
  for(const s of [-1,1]){
    const x=s*X+.009,z=r+.006
    match(sill(1,x,0,z).filter(y=>y>h-.121),
      s>0?[h-.12,h-.059]:[h-.059,h+.002],'crossed sill')
    match([sill(0,0,h-.087,r+.005).at(s>0?-1:0)],[s*(X+extension)],'sill end')
    const q=s*(X-.14)
    match(posts(1,q,0,z),[h+.002,h+.422,h+.544,h+.8817],'side baluster')
    match([rail(1,q,0,z)[0]],[h+.8817],'corner handrail support')
  }
  match(posts(1,X+.017,0,r+.03),[h+.002,h+1.16],'round upright')
  match(posts(2,X,h+.215,0),[r-.093,r+.093],'round diameter')
  for(const x of [-pitch,0,pitch]){
    match(posts(1,x+.021,0,r+.006),[h+.002,h+.422,h+.544,h+.8817],'continuous post')
    match(sill(1,x+.021,0,r+.006).filter(y=>y>h-.121),
      [h-.12,h+.002,h+.422,h+.544],'both bearing levels')
    match([rail(1,x+.021,0,r+.006)[0]],[h+.8817],'handrail seat')
    for(const sign of [-1,1]){
      const edge=x+sign*.111,level=h+.215
      // A 22.22 mm plank runs into a 16 mm groove, with 0.5 mm
      // transverse and 2 mm longitudinal clearance, leaving a solid core.
      match(sill(2,edge,level,0),[r,r+.02222],'plank')
      match(posts(2,edge,level,0),[r-.059885,r-.0005,r+.02272,r+.059885],'groove')
    }
  }
  const ends=[-X+.2168-.014],cores=[]
  for(const x of [-pitch,0,pitch]){
    ends.push(x-.10409,x+.10409)
    cores.push(x-.10209,x+.10209)
  }
  ends.push(X-.2168+.014)
  match(sill(0,0,h+.25,r+.011),ends,'four separate planks')
  const cheek=posts(0,0,h+.25,r+.011)
  match(cheek.filter(x=>Math.abs(x)<pitch+.15),cores,'three solid cores')
  match([cheek[1],cheek.at(-3)],[-X+.2008,X-.2008],'corner grooves')
  match(sill(2,.38,h+.47,0),[r-.07844,r+.07844],'lip')
}

// Section cuts include hidden contact triangles. Probe the actual visible
// range separately, from straight on and from both adjoining corners.
function visibleBatch(obj,g,h){
  const count=packReturnFaces(g)
  assert(count>0&&count<g.index.count,'expected contacts below the sill')
  g.setDrawRange(0,count)
  const mesh=obj.clone(false)
  mesh.geometry=g
  mesh.boundingSphere=null
  const sectors=new Set()
  for(let i=0;i<mesh.count;i++){
    const mat=new Matrix4()
    mesh.getMatrixAt(i,mat)
    const {8:x,10:z}=mat.premultiply(mesh.matrixWorld).elements
    sectors.add((8+Math.round(Math.atan2(x,z)*4/Math.PI))%8)
  }
  const want=h===18.375?(g.userData.nearEnds?[4,5,6,7]:[0,1,2,3]):[0,1,2,3,4,5,6,7]
  assert.deepEqual([...sectors].sort(),want)
  return mesh
}

function visibleRail(meshes,[h,r,pitch]){
  // The left panel of one face belongs to the previous octant.
  // Cast into both runs at their shared mitre.
  const halfSpan=r*Math.tan(Math.PI/8)
  assert.equal(meshes.reduce((n,o)=>n+o.count,0),8)
  for(let side=0;side<8;side++){
    const pose=new Matrix4().makeRotationY(side*Math.PI/4)
    // The sill now overhangs the plank. Probe the exposed vertical
    // skin below the overhang, and the sill face independently.
    const fascia=sections[levels.findIndex(row=>row[0]===h)][4]
    for(const sign of [-1,1])for(const x of [pitch/2,(pitch+halfSpan)/2]){
      const start=new Vector3(sign*x,h-.186,fascia+.5).applyMatrix4(pose)
      const axis=new Vector3(0,0,-1).transformDirection(pose)
      const [hit]=new Raycaster(start,axis,0,1).intersectObjects(meshes,false)
      assert(hit&&near(hit.distance,.5),'missing fascia front '+[h,side,sign*x])
    }
    for(const tilt of [-1,0,1]){
      const dir=new Vector3(tilt*Math.tan(Math.PI/8),.3*tilt,-1).transformDirection(pose)
      function probe(x,y,depth){
        const target=new Vector3(x,h+y,r+depth).applyMatrix4(pose)
        const ray=new Raycaster(target.addScaledVector(dir,-2),dir,0,2.1)
        const [hit]=ray.intersectObjects(meshes,false)
        assert(hit&&near(hit.distance,2),'missing rail face '+[h,side,tilt,x,y])
        return hit.uv.x
      }
      for(const sign of [-1,1]){
        for(const x of [pitch/2,(pitch+halfSpan)/2])probe(sign*x,.21,.02222)
      }
      // The 3.5 m repeat continues across the centre of every upright.
      for(const x of [-pitch,0,pitch])for(const y of [-.059,.483]){
        const cheek=h<30&&y<0 ? .11809 : .07844
        const span=probe(x+.003,y,cheek)-probe(x-.003,y,cheek)
        assert(near(span,.006/3.5),'discontinuous rail grain '+[h,side,tilt,x,y])
      }
    }
  }
}

const endFaces=[],frames=[]
const root=await untextured('overview'),tiers=levels.map(()=>[new Map(),new Map()])
for(const obj of assembleTower(root)){
  const g=obj.geometry,{mat,sid,chunk}=g.userData
  if(![56,57,58,59,60].includes(mat))continue
  if(!g.boundingBox)g.computeBoundingBox()
  const k=levels.findIndex(([h])=>Math.abs(g.boundingBox.min.y-h)<1.16)
  if(k===-1)continue
  const [base,nearby]=tiers[k]
  const split=k===0&&mat===58
  assert.equal(obj.count,split?4:8)
  if(split&&g.userData.nearEnds){
    assert(!chunk,'western ends use the common fitted profile')
    endFaces.push(obj)
    continue
  }
  assert(!base.has(mat))
  base.set(mat,g)
  const installed=chunk?detail({extras:g.userData}):g
  if(chunk)fitStreamPart(installed,g,sid)
  nearby.set(mat,installed)
  if(mat===58)frames[k]=obj
}
assert.equal(endFaces.length,1)
for(const [k,pair] of tiers.entries()){
  for(const rows of pair){
    assert.equal(rows.size,5)
    const level=levels[k],batches=[visibleBatch(frames[k],rows.get(58),level[0])]
    if(k===0){
      const west=endFaces[0]
      batches.push(visibleBatch(west,west.geometry,level[0]))
      cut(new Map(rows).set(58,west.geometry),level,sections[k])
    }
    visibleRail(batches,level)
    cut(rows,level,sections[k])
  }
}
console.log('Projecting joists, fascia, crossed sills, floor, grooved posts, infill, lip and rail checked on four levels in both paths.')
