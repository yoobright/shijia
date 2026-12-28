import assert from 'node:assert/strict'
import {BufferAttribute,BufferGeometry,Vector3} from 'three'
import {fitEaveBoards} from '../src/eave-boards.js'

// Exercise the renderer's actual vertex fit on both levels of detail.
// A simplified edge must not leave a gap, rotate the long grain or move
// a bearing that shares the cedar material with the flying rafters.
export function checkBoards(doc,attribute,name){
  let returns=0
  const wingEdges=new Map()
  const heights=[9.035,13.824,22.570,31.321,39.603,47.205]
  const rows=heights.map(()=>({upper:new Map(),lower:new Map(),bed:new Map(),cuts:new Set(),sides:new Set(),ends:0}))
  const ratioAt=(x,z)=>1000*x/z/Math.tan(Math.PI/8)
  const stationAt=(x,z)=>Math.round(ratioAt(x,z))
  // The unbroken closure at the tile bed gives the original radius.
  for(const mesh of doc.meshes)for(const part of mesh.primitives){
    if((part.extras?.mat??part.material)!==35)continue
    const p=attribute(part.attributes.POSITION),n=attribute(part.attributes.NORMAL)
    for(let j=0;j<p.length;j+=3){
      if(n[j+2]<.5)continue
      const row=rows[heights.findIndex(e=>Math.abs(e-p[j+1])<1)]
      row.bed.set(stationAt(p[j],p[j+2]),p[j+2])
    }
  }
  for(const mesh of doc.meshes)for(const part of mesh.primitives){
    const mat=part.extras?.mat??part.material
    if(![28,37,38].includes(mat))continue
    const {POSITION,NORMAL,TANGENT,TEXCOORD_0}=part.attributes
    const points=attribute(POSITION)
    const g=new BufferGeometry()
    g.setAttribute('position',new BufferAttribute(points.slice(),3))
    g.setAttribute('normal',new BufferAttribute(attribute(NORMAL).slice(),3))
    g.setAttribute('uv',new BufferAttribute(attribute(TEXCOORD_0).slice(),2))
    g.setAttribute('tangent',new BufferAttribute(attribute(TANGENT).slice(),4,!!doc.accessors[TANGENT].normalized))
    g.setIndex(new BufferAttribute(attribute(part.indices),1))
    g.userData=part.extras||{}
    fitEaveBoards(g,mat)
    const {position:p,normal:n,uv,tangent,eavePart:mark}=g.attributes
    const indices=g.index.array
    if(mat!==38){
      // A duplicated station at the front-to-soffit fold must have one
      // paint coordinate, even if it has two different face normals.
      const fronts=new Map()
      const key=i=>[p.getX(i),p.getY(i),p.getZ(i)].join()
      for(let i=0;i<p.count;i++){
        if(mark.getZ(i)&&n.getZ(i)>.65)fronts.set(key(i),uv.getY(i))
      }
      for(let i=0;i<p.count;i++){
        if(!mark.getZ(i)||Math.abs(n.getY(i))<=.65||!fronts.has(key(i)))continue
        assert(Math.abs(uv.getY(i)-fronts.get(key(i)))<1e-5,name+' grain split at '+key(i))
        returns++
      }
    }
    const isTip=i=>mat===38?mark.getZ(i):mat===28&&!mark.getZ(i)&&mark.getX(i)
    const face=(data,j)=>{
      const at=k=>new Vector3().fromArray(data,3*indices[j+k])
      const a=at(0)
      return at(1).sub(a).cross(at(2).sub(a))
    }
    for(let j=0;j<indices.length;j+=3){
      const code=mark.getZ(indices[j])+mark.getZ(indices[j+1])+mark.getZ(indices[j+2])
      assert(code===0||code===3,name+' mixed rafter and edge board')
      if(isTip(indices[j])||isTip(indices[j+1])||isTip(indices[j+2])){
        assert(face(points,j).dot(face(p.array,j))>0,name+' folded flying rafter')
      }
    }
    for(let i=0;i<p.count;i++){
      const xyz=[p.getX(i),p.getY(i),p.getZ(i)]
      const row=rows[heights.findIndex(e=>Math.abs(e-xyz[1])<1)]
      if(isTip(i)){
        const delta=xyz.map((v,j)=>v-points[3*i+j])
        const [dx,dy,dz]=delta
        const station=stationAt(points[3*i],points[3*i+2])
        if(row===rows[4]&&Math.abs(station)>520){
          // The same cut may occur in separate side and end primitives.
          // Pair its original vertical edges before testing the new rake.
          if(mark.getY(i))assert(Math.abs(dy)<.012&&Math.hypot(dx,dz)<.0015)
          if(mat===38){
            const key=points[3*i]+','+points[3*i+2]
            if(!wingEdges.has(key))wingEdges.set(key,[])
            wingEdges.get(key)[mark.getY(i)]=xyz
          }
        }else if(mark.getY(i))assert.deepEqual(delta,[0,0,0],name+' rafter seat moved')
        else if(mat===28&&mark.getX(i)<1){
          const d=Math.hypot(dx,dz)
          assert(dy>.0003&&dy<.0029&&d>.0118&&d<.0131&&dz<0)
        }else{
          assert(dy>.0048&&dy<.0082&&dz<0&&Math.hypot(dx,dz)<.0058)
        }
        assert(Math.abs(new Vector3().fromBufferAttribute(n,i).length()-1)<.001)
        if(mat===38){row.ends++;row.cuts.add(xyz.join())}
        else if(mark.getX(i)===1)row.sides.add(xyz.join())
        continue
      }
      if(!mark.getZ(i)){
        for(let k=3*i;k<3*i+3;k++)assert.equal(p.array[k],points[k])
        continue
      }
      assert(Number.isFinite(tangent.getX(i)))
      if((mat===37)===!!mark.getX(i))continue // select the mating edges
      const station=stationAt(p.getX(i),p.getZ(i))
      assert(row.bed.has(station),name+' missing tile bed')
      if(p.getZ(i)<row.bed.get(station))continue
      const scale=mat===37?2.58:2.26
      assert(Math.abs(uv.getX(i)-points[3*i]/scale-heights[rows.indexOf(row)]*.27)<.0001)
      const edge=mat===37?row.upper:row.lower
      const point={z:p.getZ(i),y:p.getY(i)}
      if(!edge.has(station)||edge.get(station).z<point.z)edge.set(station,point)
    }
  }
  assert.deepEqual(rows.map(r=>r.ends/4),[52,47,43,41,39,37])
  // Sample both polylines at every break, even if only one retains it.
  function sample(edge,u){
    if(edge.has(u))return edge.get(u)
    const keys=[...edge.keys()].sort((a,b)=>a-b)
    const a=keys.findLast(k=>k<u),b=keys.find(k=>k>u)
    const left=edge.get(a),right=edge.get(b)
    assert(left&&right,name+' incomplete board')
    const t=(u-a)*left.z/((u-a)*left.z+(b-u)*right.z)
    return {y:left.y+t*(right.y-left.y),z:left.z+t*(right.z-left.z)}
  }
  // Nine heads each side, including the transition into the straight bay.
  assert.equal(wingEdges.size,2*9*2)
  for(const [[bx,by,bz],[x,y,z]] of wingEdges.values()){
    const bottom=sample(rows[4].lower,ratioAt(x,z)).y-.063
    assert(y-bottom>.0005&&y-bottom<.022,name+' flying-rafter seat outside batten')
    const span=Math.hypot(bx-x,by-y,bz-z)
    assert(span>.086&&span<.099,name+' distorted wing cut')
    if(Math.abs(stationAt(x,z))>740){
      assert((bx-x)*Math.sign(x)>0&&z-bz>.015,name+' wing cut leans out')
    }
  }
  for(const {upper,lower,cuts,sides,ends} of rows){
    assert.equal(cuts.size,ends,name+' coincident tips')
    assert.deepEqual(cuts,sides,name+' detached flying-rafter ends')
    for(const edge of [upper,lower])assert(edge.has(-1000)&&edge.has(1000))
    for(const u of new Set([...upper.keys(),...lower.keys()])){
      const a=sample(upper,u),b=sample(lower,u)
      assert(b.y>=a.y,name+' open seam at '+u)
      assert(b.z>a.z,name+' inverted board step at '+u)
      if(!doc.scenes[0].extras?.stream){
        assert(Math.abs(b.y-a.y-.003)<.0001)
        assert(b.z-a.z>.0065&&b.z-a.z<.0081)
      }
    }
  }
  assert(returns>0)
  console.log(name,'verified six edge profiles and flying-rafter counts, aligned returns',returns)
}
