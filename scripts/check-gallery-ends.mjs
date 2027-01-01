import assert from 'node:assert/strict'
import {Matrix4,Vector3} from 'three'
import {detail,doc} from './bearing-fixtures.mjs'
import {fitStreamPart} from '../src/stream.js'

// Both crossing ends of the second gallery, in the local frames
// of the two meeting faces. Check the four corners of each cut.
export function checkGalleryEnds(root,source){
  const count=new Array(8).fill(0),s=Math.SQRT1_2
  const radius=12.434428,corner=radius*(Math.SQRT2-1),soffit=17.98861
  function check(g,octant,view){
    const p=g.attributes.position
    const tip=octant>=4 ? .541 : .429
    for(const branch of [0,1]){
      const pts=[]
      for(let i=0;i<g.index.count;i++){
        const j=g.index.getX(i),x=p.getX(j)-corner,y=p.getY(j),z=p.getZ(j)-radius
        const u=branch?(z-x)*s:x,v=branch?(x+z)*s:z
        if(y>soffit-.00001&&y<18.25501&&u>.36&&Math.abs(v)<.105)pts.push([u,v,y])
      }
      if(!pts.length)throw Error('missing '+[octant,branch,g.userData.sid,view])
      const max=Math.max(...pts.map(v=>v[0]))
      const t=pts.filter(([u])=>Math.abs(u-max)<.000005)
      const label=[octant,branch,view]
      assert(Math.abs(max-tip)<.000004,label)
      for(const v of [-.07844,.07844])for(const h of [soffit,18.255]){
        assert(t.some(([,d,y])=>Math.abs(d-v)<.000004&&Math.abs(y-h)<.000004),label)
      }
    }
  }
  root.traverseVisible(m=>{
    if(!m.isMesh||m.material.name!=='edge_red58')return
    const base=m.geometry
    if(!base.boundingBox)base.computeBoundingBox()
    // The added seat projects below the crossing beam. Its lower edge
    // determines the bound of the combined GLB, not the soffit.
    if(source==='overview'?base.userData.sid!==218:Math.abs(base.boundingBox.max.y-18.919)>.0001)return
    assert(Math.abs(base.boundingBox.min.y-17.897)<.0001)
    let next
    if(base.userData.chunk){
      const row=doc.meshes.flatMap(n=>n.primitives).find(p=>p.extras.sid===218)
      next=detail(row)
      fitStreamPart(next,base,218)
    }
    for(let i=0;i<(m.isInstancedMesh?m.count:1);i++){
      const a=new Matrix4()
      if(m.isInstancedMesh)m.getMatrixAt(i,a)
      a.premultiply(m.matrixWorld)
      const v=new Vector3().setFromMatrixColumn(a,2)
      const j=(8+Math.round(4/Math.PI*Math.atan2(v.x,v.z)))%8
      count[j]++
      check(base,j,source)
      if(next)check(next,j,'detail')
    }
  })
  assert.deepEqual(count,new Array(8).fill(1))
}
