import assert from 'node:assert/strict'
import {BufferAttribute,BufferGeometry,Matrix4,Vector3} from 'three'
import {dripSeat,fitEaveBoards,innerFascia} from '../src/eave-boards.js'
import {fitBoardStock} from './board-stock.mjs'

import {packReturnFaces,hasReturnFaces} from '../src/return-seats.js'
import {horizontal,sortHorizontals} from '../src/horizontal.js'

// Check the *installed* cross-sections as well as the untrimmed stock.
// Weld by position only. Cuts, folds and end grain split the vertex buffer.
function installed(g,mat,heights,rows,name){
  const {position:p,eavePart:m,normal:n,tangent:t,uv,color}=g.attributes
  const ids=g.index.array,cut=packReturnFaces(g)
  assert(hasReturnFaces(g)&&cut>0&&cut<ids.length&&cut%3===0)
  const upper=mat===37,level=heights.findIndex(e=>Math.abs(e-p.getY(ids[cut]))<1)
  const row=rows[level],label=name+' fascia '+mat+'/'+level
  const points=new Map(),arcs=new Set(),seam=new Set(),top=new Set()
  const a=new Vector3(),b=new Vector3(),c=new Vector3()
  function vertex(i){
    const key=[p.getX(i),p.getY(i),p.getZ(i)].join()
    if(!points.has(key))points.set(key,points.size)
    if(n.getZ(i)>.65&&m.getY(i)===0){
      row.front.add([mat,key,m.getX(i),uv.getX(i),uv.getY(i),color.getX(i)].join())
      if(m.getX(i)===1){
        top.add(key)
        if(upper&&!level){
          const [y,z]=dripSeat(p.getX(i))
          assert(Math.hypot(y-p.getY(i),z-p.getZ(i))<.000003,label+' drip off bearing')
        }
      }
    }
    return key
  }
  for(let i=0;i<ids.length;i+=3){
    const u=ids[i],v=ids[i+1],w=ids[i+2]
    if(m.getZ(u)!==1){assert(i<cut);continue}
    const keys=[u,v,w].map(vertex)
    a.fromBufferAttribute(p,u)
    b.fromBufferAttribute(p,v).sub(a)
    c.fromBufferAttribute(p,w).sub(a)
    b.cross(c).normalize()
    for(const j of [u,v,w]){
      assert.equal(m.getZ(j),1)
      a.fromBufferAttribute(n,j)
      c.fromBufferAttribute(t,j)
      assert(Math.abs(a.length()-1)<.0001&&Math.abs(c.length()-1)<.0001)
      assert(Math.abs(c.dot(a))<.0001&&b.dot(a)>.9,label+' inverted face or tangent')
    }
    const det=(uv.getX(u)-uv.getX(w))*(uv.getY(v)-uv.getY(w))-
      (uv.getX(v)-uv.getX(w))*(uv.getY(u)-uv.getY(w))
    assert(det< -1e-11,label+' folded chart')
    for(let j=0;j<3;j++){
      const arc=65536*points.get(keys[j])+points.get(keys[(j+1)%3])
      assert(!arcs.has(arc),label+' duplicate edge')
      arcs.add(arc)
    }
    if(i>=cut){
      assert(upper?b.y<0:b.y>0,label+' reversed seat')
      seam.add(keys.sort().join('/'))
    }
  }
  assert.equal(top.size,level===5?25:27,label+' missing front')
  assert.equal(seam.size,level===5?48:52,label+' contact count')
  for(const edge of arcs)assert(arcs.has(65536*(edge%65536)+Math.floor(edge/65536)),label+' open edge')
  if(!upper)for(const q of innerFascia(level,g.userData.sid!=null))
    assert(points.has(q.map(Math.fround).join()),label+' lining off rail')
  assert(!row.seats.has(mat),label+' duplicate')
  row.seats.set(mat,seam)
  // Sorting must never move the hidden contact into the colour pass.
  const hidden=ids.slice(cut)
  sortHorizontals(g,true)
  assert.deepEqual(ids.subarray(cut),hidden)
  const view={mesh:{geometry:g},instances:[{transform:new Matrix4()}],level:{position:{y:0}}}
  horizontal(view)
  for(const whole of [true,false,true]){
    view.band(whole)
    assert.deepEqual(g.drawRange,{start:0,count:whole?cut:Infinity})
  }
}

// Check the source-order fit first. The root cut below changes the index order.
// A simplified edge must not leave a gap, rotate the long grain or move
// a bearing that shares the cedar material with the flying rafters.
export function checkBoards(doc,attribute,name,joints){
  let returns=0,cutRows=0
  const roundStock=new Map()
  const heights=[9.035,13.824,22.570,31.321,39.603,47.205]
  const rows=heights.map(()=>({upper:new Map(),lower:new Map(),bed:new Map(),cuts:new Set(),sides:new Set(),edges:new Map(),round:new Map(),stations:new Map(),returns:new Map(),seats:new Map(),front:new Set()}))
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
    if(![26,28,37,38].includes(mat))continue
    const {POSITION,NORMAL,TANGENT,TEXCOORD_0,COLOR_0}=part.attributes
    let points=attribute(POSITION)
    const g=new BufferGeometry()
    g.setAttribute('position',new BufferAttribute(points.slice(),3))
    g.setAttribute('normal',new BufferAttribute(attribute(NORMAL).slice(),3))
    g.setAttribute('uv',new BufferAttribute(attribute(TEXCOORD_0).slice(),2))
    g.setAttribute('tangent',new BufferAttribute(attribute(TANGENT).slice(),4,!!doc.accessors[TANGENT].normalized))
    g.setIndex(new BufferAttribute(attribute(part.indices),1))
    g.userData=part.extras||{}
    const shared=mat===28||mat===37
    if(shared)g.setAttribute('color',new BufferAttribute(attribute(COLOR_0).slice(),4,true))
    const fresh=shared?g.clone():null
    fitBoardStock(g,mat)
    // The stream and direct paths identify the same material differently.
    const copy=g.attributes.position.array.slice()
    fitBoardStock(g,doc.materials[mat])
    assert.deepEqual(g.attributes.position.array,copy,name+' refitted a shared mesh')
    const {position:p,normal:n,uv,tangent,eavePart:mark}=g.attributes
    const indices=g.index.array
    let normals=mat===38?attribute(NORMAL):null
    // Recover the pre-compaction positions independently of triangle
    // and UV order. Each removed axial section must have the expected
    // circular or square span. Never exempt a moved side from this test.
    if((mat===26||mat===38)&&p.count!==points.length/3){
      const keep=[]
      for(let i=0;i<points.length;i+=3){
        const x=points[i],y=points[i+1],z=points[i+2]
        if(y>47&&Math.abs(x)<.085&&z>(mat===38?11.5:1.2)&&z<12.5){
          assert(Math.abs(x)<.062&&y<53.5,'Non-axial piece removed')
          continue
        }
        keep.push(i,i+1,i+2)
      }
      assert.equal(keep.length,p.count*3,'Mismatched fifth-storey removal')
      if(normals)normals=new Float32Array(keep.map(i=>normals[i]))
      points=new Float32Array(keep.map(i=>points[i]))
    }
    if(mat===28||mat===37){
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
    // Both shaft meshes share materials with stationary structure. Check
    // the full strip up to each purlin, including long simplified faces.
    const moved=i=>p.getX(i)!==points[3*i]||p.getY(i)!==points[3*i+1]||p.getZ(i)!==points[3*i+2]
    for(let j=0;j<indices.length;j+=3){
      if(mark){
        const code=mark.getZ(indices[j])
        if(mat===28&&!code){
          const a=mark.getY(indices[j])
          assert(a===mark.getY(indices[j+1])&&a===mark.getY(indices[j+2]),name+' mixed bevel stations')
        }
        assert(mark.getZ(indices[j+1])===code&&mark.getZ(indices[j+2])===code,name+' mixed stations on one face')
      }
      if(moved(indices[j])||moved(indices[j+1])||moved(indices[j+2])){
        assert(face(points,j).dot(face(p.array,j))>0,name+' folded rafter or board '+mat)
      }
    }
    for(let i=0;i<p.count;i++){
      const xyz=[p.getX(i),p.getY(i),p.getZ(i)]
      const row=rows[heights.findIndex(e=>Math.abs(e-xyz[1])<1)]
      if((mat===26||mat===28&&!mark.getZ(i))&&moved(i)){
        // End cuts lie inside the hip. The surrounding fascia and corner
        // splice, sharing this primitive on the overview, must stay fixed.
        const [x,y,z]=points.subarray(3*i,3*i+3)
        // The fifth roof now projects the corrected plan axis through
        // the first inner purlin. The ring moves only across its bed.
        const firstSeat=mat===26&&Math.abs(z-9.63655)<.046&&Math.abs(y-48.3)<.155&&
          Math.abs(x)<3.86&&xyz[2]===z&&Math.abs(xyz[0]-x)<.36&&Math.abs(xyz[1]-y)<.009
        const inner=mat===26&&y>48.85&&y<51.83&&
          [7.65735,5.66265,3.52355].some(r=>Math.abs(z-r)<.056)&&
          xyz[1]===y&&xyz[2]===z&&Math.abs(xyz[0]-x)<.18
        assert((z>9.7||firstSeat||inner)&&Math.abs(ratioAt(x,z))<975,
          name+' moved unrelated timber')
        if(!doc.scenes[0].extras?.stream)assert(mesh.name.includes('椽列'),name+' moved '+mesh.name)
      }
      if(mat===26){
        if(row){
          const key=points.subarray(3*i,3*i+3).join()
          if(roundStock.has(key))assert.equal(roundStock.get(key),xyz.join(),name+' split round shaft')
          roundStock.set(key,xyz.join())
        }
        continue
      }
      if(isTip(i)){
        assert(Math.abs(new Vector3().fromBufferAttribute(n,i).length()-1)<.001)
        if(mat===38){
          const station=Math.round(mark.getZ(i)*255)-192
          if(!row.stations.has(station))row.stations.set(station,new Set())
          row.stations.get(station).add(xyz.join())
          // Match the top and bottom of each original vertical edge,
          // independent of the order in which triangles were packed.
          const key=points[3*i]+','+points[3*i+2]
          if(!row.edges.has(key))row.edges.set(key,[])
          row.edges.get(key)[mark.getY(i)]=new Vector3(...xyz)
          row.cuts.add(xyz.join())
        }else if(mark.getX(i)===1){
          const station=Math.round(mark.getY(i)*255)-192
          row.sides.add(xyz.join())
          if(!row.returns.has(station))row.returns.set(station,new Set())
          row.returns.get(station).add(xyz.join())
        }
        continue
      }
      if(!mark.getZ(i)){
        if(mat===38&&row&&normals[3*i+1]<-.1){
          const key=points.subarray(3*i,3*i+3).join()
          row.round.set(key,{point:new Vector3(...xyz),normal:new Vector3().fromBufferAttribute(n,i)})
        }else if(mat===38)assert(!moved(i),name+' moved unrelated end grain')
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
    // Now fit the actual installed flights. Compare the entire rim to
    // the raw fit, including bevel identity, and repeat by material name.
    if(shared&&mark){
      const fascia=g.index.array.some(i=>mark.getZ(i)===1)
      function rims(){
        const {position:xyz,eavePart:tag}=g.attributes
        const borders=new Set(),fixed=[]
        for(const j of g.index.array){
          if(tag.getZ(j)!==0)continue
          if(tag.getY(j)<.5)fixed.push(xyz.getX(j),xyz.getY(j),xyz.getZ(j))
          if(tag.getX(j)<.95)continue
          borders.add([xyz.getX(j),xyz.getY(j),xyz.getZ(j),tag.getX(j),tag.getY(j)].join())
        }
        return {borders,fixed}
      }
      const rough=rims()
      const before=g.index
      fitEaveBoards(g,mat)
      if(before!==g.index){
        assert(rough.borders.size>0||fascia,name+' replaced unrelated wood')
        assert.deepEqual(rims(),rough,name+' altered a cut on the eave line')
        if(rough.borders.size)cutRows++
        fitEaveBoards(fresh,doc.materials[mat])
        assert.deepEqual(g.index.array,fresh.index.array)
        for(const [key,attr] of Object.entries(g.attributes))
          assert.deepEqual(attr.array,fresh.attributes[key].array,name+' inconsistent material path '+key)
        if(fascia)installed(g,mat,heights,rows,name)
      }
      const fitted=g.index,coords=g.attributes.position
      fitEaveBoards(g,doc.materials[mat])
      assert.equal(g.index,fitted,name+' cut the same flight twice')
      assert.equal(g.attributes.position,coords,name+' moved the installed root')
    }
  }
  assert.equal(cutRows,6,name+' expected one installed row on each eave')
  const counts=[52,47,43,41,39,36],wings=[11,11,11,12,9,8]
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
  for(const [level,{upper,lower,cuts,sides,edges,round,stations}] of rows.entries()){
    const count=counts[level],wing=wings[level]
    const {seats,front}=rows[level]
    assert.equal(seats.size,2,name+' missing fascia on '+level)
    assert.deepEqual(seats.get(28),seats.get(37),name+' non-coincident hidden contacts '+level)
    assert.equal(cuts.size,4*count,name+' coincident tips')
    assert.equal(stations.size,count,name+' repeated flying-rafter identity')
    for(let k=0;k<count;k++){
      const id=k-Math.floor((count-1)/2)
      assert.deepEqual(stations.get(id),rows[level].returns.get(id),
        name+' cut and bevel on different stations '+level+'/'+id)
      assert.equal(stations.get(id)?.size,4,name+' split finish on flying rafter '+level+'/'+id)
    }
    assert.deepEqual(cuts,sides,name+' detached flying-rafter ends')
    // The cut is permanent. Zoom replaces only the stock behind it.
    // Each model can be closed in isolation while the streamed pair
    // has a gap. Require coincident vertices across those two sources.
    if(joints){
      const rim=new Set([...round.values()].map(({point})=>point.toArray().join()))
      const prior=joints.get(level)
      if(prior){
        assert.deepEqual(prior.front,front,name+' front changed across detail swap '+level)
        let missing=0
        for(const xyz of prior.cuts)if(!sides.has(xyz))missing++
        assert.equal(missing,0,'open square tips after detail swap on eave '+level)
        for(const xyz of prior.rim)assert(rim.has(xyz),'open round tips on eave '+level)
      }else joints.set(level,{cuts,rim,front})
    }
    assert.equal(edges.size,2*count)
    assert.equal(round.size,12*count)
    for(const [key,{point}] of round)
      assert.equal(roundStock.get(key),point.toArray().join(),name+' detached round end')
    for(const [base,top] of edges.values()){
      const bottom=sample(lower,ratioAt(top.x,top.z)).y-.063
      assert(top.y-bottom>0&&top.y-bottom<.03,name+' flying-rafter seat outside batten '+level+' '+(top.y-bottom))
      const span=base.distanceTo(top)
      assert(span>.082&&span<.103,name+' distorted wing cut')
    }
    // The nearest neighbouring head is further away than the full cut
    // diameter. Recover each head by x, without using its fitted index.
    const square=[...edges.values()].sort((a,b)=>a[1].x-b[1].x)
    const circular=[...round.values()].sort((a,b)=>a.point.x-b.point.x)
    let last
    for(let i=0;i<count;i++){
      const [[a,l],[b,r]]=square.slice(i*2,i*2+2)
      const centre=l.clone().lerp(r,.5)
      assert(Math.abs(l.distanceTo(r)-.093)<.0001,name+' changed cut width')
      const ring=circular.slice(i*12,i*12+12)
      const axis=ring.reduce((v,q)=>v.add(q.point),new Vector3()).divideScalar(12)
      for(const {point,normal} of ring){
        assert(Math.abs(point.distanceTo(axis)-.061)<.00001,name+' oval round end')
        assert(Math.abs(normal.length()-1)<.001&&Math.abs(normal.dot(point.clone().sub(axis)))<.0001,
          name+' incorrect end-grain normal')
      }
      const yaw=(l.z-r.z)/(r.x-l.x),n=ring[0].normal,roundYaw=n.x/n.z
      if(last){
        const sqPitch=centre.x-last.centre.x,roundPitch=axis.x-last.axis.x
        assert(sqPitch>.24&&sqPitch<.32&&roundPitch>.21&&roundPitch<.30,name+' irregular head spacing')
        assert(yaw>=last.yaw-.001&&roundYaw>=last.roundYaw-.001,name+' crossed fan')
      }
      last={centre,axis,yaw,roundYaw}
      const rank=Math.min(i,count-1-i),side=Math.sign(centre.x)
      if(rank<wing){
        assert(yaw*side>.02&&(r.y-l.y)*side>.001,name+' reversed wing')
        assert(a.z+b.z<l.z+r.z&&side*(a.x+b.x-l.x-r.x)>0,name+' wing cut leans out')
        if(!rank)assert(Math.abs(yaw)>.35&&Math.abs(roundYaw)>.35,name+' short fan')
      }else assert(Math.abs(yaw)<.001&&Math.abs(r.y-l.y)<.0001,name+' twisted straight run')
    }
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
  console.log(name,'verified six edge profiles, 12 closed boards, 308 paired contacts and 258 paired rafter cuts, aligned returns',returns)
}
