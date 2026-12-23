import assert from 'node:assert/strict'
import {BufferGeometry,BufferAttribute,Vector3,Mesh,MeshBasicMaterial,Raycaster,DoubleSide} from 'three'
import {fitEntryDoors} from '../src/entry-doors.js'

// Probe the real overview and streamed primitives, including the panels
// that share these materials with the timber on the upper storeys.
export function checkEntryDoors(doc,attribute,name){
  const overview=name.startsWith('overview')
  const gates=[new Map(),new Map()]
  let delta=0
  for(const mesh of doc.meshes)for(const f of mesh.primitives){
    const id=f.material
    if(id<23||id>28)continue
    const g=new BufferGeometry()
    g.setAttribute('position',new BufferAttribute(attribute(f.attributes.POSITION),3))
    const input=g.attributes.position
    const material=overview?doc.materials[id]:id
    fitEntryDoors(g,material)
    if(g.attributes.position===input)continue
    const side=g.boundingBox.max.z>14?0:1
    if(overview)assert.equal(f.extras.sid,(side?102:89)+id-23)
    else assert.equal(mesh.name,side?'L1_北门门框':'L1_南门门框')
    const {position:p,normal:n,tangent:t,uv}=g.attributes
    const a=new Vector3(),b=new Vector3()
    for(let i=0;i<p.count;i++){
      a.fromBufferAttribute(n,i)
      b.fromBufferAttribute(t,i)
      assert(Math.abs(a.length()-1)<.001&&Math.abs(b.length()-1)<.001)
      assert(Math.abs(a.dot(b))<.001)
      assert(Number.isFinite(uv.getX(i)+uv.getY(i)))
    }
    const ix=g.index
    delta+=(ix.count-doc.accessors[f.indices].count)/3
    fitEntryDoors(g,material)
    assert.equal(ix,g.index)
    gates[side].set(id,g)
  }
  for(const [side,rows] of gates.entries()){
    assert.equal(rows.size,6)
    const sill=rows.get(28).boundingBox.max.y
    const gap=rows.get(25).boundingBox.min.y-sill
    assert(Math.abs(gap-.012)<.0001,'sill clearance')
    if(side){
      const pins=rows.get(27).attributes.position
      assert(pins.array.some((v,i)=>i%3===1&&v>7.333),'missing raised diamond')
      for(let i=0;i<pins.count;i++)if(pins.getZ(i)<=12.856)
        assert(pins.getY(i)<7.333,'pin crosses north inscription')
    }
    const backs=rows.get(26).attributes.position
    const jamb=rows.get(23).boundingBox
    const heels=new Set()
    for(let i=0;i<backs.count;i++){
      const x=backs.getX(i),y=backs.getY(i),z=backs.getZ(i)
      if(Math.abs(x)<.5)continue
      if(!side&&x<0?Math.abs(x+1.34)<.0001:Math.abs(z-jamb.min.z)<.0001)
        heels.add(Math.sign(x)*Math.round(y))
    }
    assert.equal(heels.size,6,'batten heel does not reach jamb')
    const material=new MeshBasicMaterial({side:DoubleSide})
    const doors=[...rows.values()].map(g=>new Mesh(g,material))
    const hit=x=>new Raycaster(new Vector3(x,5.55,16),new Vector3(0,0,-1)).intersectObjects(doors).length>0
    assert(hit(-1.48)&&hit(1.48),'missing jamb')
    assert.equal(hit(-.61),!side,'south left leaf, north opening')
    assert(!hit(.61),'right opening')
    if(side)assert(!hit(0),'north centre line')
    material.dispose()
  }
  assert(delta<=320,'door triangle budget')
  console.log(name,'verified south and north openings, 12 mm sill clearances, triangle delta',delta)
}
