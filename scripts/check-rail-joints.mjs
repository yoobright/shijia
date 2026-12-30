// Cut the assembled overview and the independently loaded stream.
// Distances in local metres. No access to the builder's internal outlines.
import assert from 'node:assert/strict'
import {Ray,Vector3} from 'three'
import {assembleTower} from '../src/assemble.js'
import {fitStreamPart} from '../src/stream.js'
import {untextured} from './untextured.mjs'
import {detail} from './bearing-fixtures.mjs'

const levels=[
  [18.375,12.720,2.135,.570],
  [27.128,12.320,1.9475,.560],
  [35.869,11.770,1.8975,.545],
  [43.690,11.160,1.851,.520]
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
    if(mat===57||Math.max(a.y,b.y,c.y)<=h-.1199)continue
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

function cut(rows,[h,r,pitch,extension]){
  const [deck,sill,rail,posts]=[57,58,59,60].map(m=>surface(rows.get(m),h,m))
  const X=Math.tan(Math.PI/8)*r,half=.07844
  match([deck(2,.51,h-.046,0).at(-1)],[r-half],'floor against sill')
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
  match(sill(2,.38,h+.47,0),[r-half,r+half],'lip')
}

const root=await untextured('overview'),tiers=levels.map(()=>[new Map(),new Map()])
for(const obj of assembleTower(root)){
  const g=obj.geometry,{mat,sid,chunk}=g.userData
  if(![57,58,59,60].includes(mat))continue
  if(!g.boundingBox)g.computeBoundingBox()
  const k=levels.findIndex(([h])=>Math.abs(g.boundingBox.min.y-h)<1.16)
  if(k===-1)continue
  const [base,nearby]=tiers[k]
  assert.equal(obj.count,8)
  assert(!base.has(mat))
  base.set(mat,g)
  const installed=chunk?detail({extras:g.userData}):g
  if(chunk)fitStreamPart(installed,g,sid)
  nearby.set(mat,installed)
}
for(const [k,pair] of tiers.entries()){
  for(const rows of pair){
    assert.equal(rows.size,4)
    cut(rows,levels[k])
  }
}
console.log('Crossed sills, floor, grooved posts, infill, lip and rail checked on four levels in both paths.')
