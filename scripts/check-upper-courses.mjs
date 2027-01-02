// Check installed clay and timber directly, without importing the fitting
// equations from drip.js or the fascia station tables. Units below are mm.
import {Matrix4} from 'three'
import assert from 'node:assert/strict'
import {assembleTower} from '../src/assemble.js'
import {eaves} from '../src/roof-tiles.js'
import {sectors,runCount} from '../src/eave-grid.js'
import {untextured} from './untextured.mjs'

const cross=(a,b,p)=>(b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0])
function triangles(g,start=0,end=g.index.count){
  const p=g.attributes.position,result=[]
  const point=i=>{
    const k=g.index.getX(i)
    return [1000*p.getX(k),1000*p.getZ(k),1000*p.getY(k)]
  }
  for(let i=start;i<end;i+=3){
    const a=point(i),b=point(i+1),c=point(i+2)
    const det=cross(a,b,c)
    const v=det>0?[a,b,c]:[a,c,b]
    const x0=Math.min(a[0],b[0],c[0]),x1=Math.max(a[0],b[0],c[0])
    const y=q=>a[2]+(cross(a,q,c)*(b[2]-a[2])+cross(a,b,q)*(c[2]-a[2]))/det
    result.push({v,det,x0,x1,y})
  }
  return result
}

// The height difference is linear on each polygon of overlap. Its minimum
// occurs at a vertex, including intersections with a sloping return edge.
function clearance(below,above){
  let min=Infinity
  for(const a of below)for(const b of above){
    if(a.x0>b.x1||b.x0>a.x1)continue
    let q=a.v
    for(let k=0;k<3&&q.length;k++){
      const u=b.v[k],v=b.v[(k+1)%3],out=[]
      let p=q.at(-1),d=cross(u,v,p)
      for(const e of q){
        const f=cross(u,v,e)
        if((f>=0)!==(d>=0)){
          const t=d/(d-f)
          out.push([p[0]+t*(e[0]-p[0]),p[1]+t*(e[1]-p[1])])
        }
        if(f>=0)out.push(e)
        d=f
        p=e
      }
      q=out
    }
    for(const p of q)min=Math.min(min,b.y(p)-a.y(p))
  }
  return min
}

async function inspect(file){
  const root=await untextured(file)
  for(const o of assembleTower(root))o.updateMatrix()
  root.updateMatrixWorld(true)
  const rows=eaves.map(()=>sectors.map(()=>({})))
  root.traverseVisible(m=>{
    if(!m.isMesh)return
    const key=({cap2_ceramic42:'drip',eave_red37:'board'})[m.material.name]
    if(!key)return
    const g=m.geometry
    if(!g.boundingBox)g.computeBoundingBox()
    const level=eaves.findIndex(e=>g.boundingBox.min.y<e.below)
    if(level<1||(key==='drip'&&g.attributes.position.count<1000))return
    for(let j=0;j<(m.isInstancedMesh?m.count:1);j++){
      const a=new Matrix4()
      if(m.isInstancedMesh)m.getMatrixAt(j,a)
      a.premultiply(m.matrixWorld)
      const i=(8+Math.round(4*Math.atan2(a.elements[8],a.elements[10])/Math.PI))%8
      assert(!rows[level][i][key],file+' duplicate '+key)
      rows[level][i][key]=g
    }
  })
  const far=file==='overview',depths=[],gauges=[]
  for(let level=1;level<rows.length;level++)for(const [i,{board,drip}] of rows[level].entries()){
    const side=sectors[i],n=runCount(side,level)
    const edge=triangles(board).filter(t=>t.det<-.01)
    const stride=far?28:54,first=n*(far?18:34),step=far?66:144
    assert.equal(drip.attributes.position.count,first+(n+1)*stride)
    for(let j=0;j<=n;j++){
      const start=n*(far?48:96)+j*step,end=start+step
      const deep=!far&&drip.attributes.dripFace.getZ(first+j*stride+18)>.8
      const top=triangles(drip,start,start+(far?24:deep?30:48))
      const underside=triangles(drip,end-(far?18:deep?51:48),end)
      const code=file+' '+side+level+' drip '+j
      assert(top.every(t=>t.det<0)&&underside.every(t=>t.det>0),code+' reversed fold')
      const depth=-clearance(edge,underside)
      const gauge=clearance(underside,top)
      assert(depth>.3&&depth<3,code+' heel off bearing '+depth)
      assert(Number.isFinite(gauge)&&gauge>15,code+' thin or crossed return '+gauge)
      depths.push(depth)
      gauges.push(gauge)
    }
  }
  console.log(file,depths.length,'upper drips, heel bedding',
    Math.min(...depths).toFixed(3),Math.max(...depths).toFixed(3),
    'mm, minimum vertical thickness',Math.min(...gauges).toFixed(3),'mm')
}
for(const name of ['overview','yingxian'])await inspect(name)
