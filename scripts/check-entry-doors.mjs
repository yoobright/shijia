import assert from 'node:assert/strict'
import {BufferGeometry,BufferAttribute,Vector3,Mesh,MeshBasicMaterial,Raycaster,DoubleSide} from 'three'
import {fitVestibule} from '../src/vestibule.js'
import {fitEntryDoors} from '../src/entry-doors.js'

// Probe the real overview and streamed primitives, including the panels
// that share these materials with the timber on the upper storeys.
export function checkEntryDoors(doc,attribute,name){
  const overview=name.startsWith('overview')
  const gates=[new Map(),new Map()]
  let delta=0,feet=0
  for(const mesh of doc.meshes)for(const f of mesh.primitives){
    const id=f.material
    if(id===6&&doc.accessors[f.attributes.POSITION].count===48){
      const g=new BufferGeometry()
      const p=new BufferAttribute(attribute(f.attributes.POSITION).slice(),3)
      g.setAttribute('position',p)
      fitVestibule(g,overview?doc.materials[id]:id)
      if(g.attributes.position!==p){
        const at=g.attributes.position
        g.computeBoundingBox()
        assert(Math.abs(g.boundingBox.min.z-12.16)<.0001)
        assert(Math.abs(g.boundingBox.max.z-15.154)<.0001)
        fitVestibule(g,overview?doc.materials[id]:id)
        assert.equal(g.attributes.position,at)
        feet++
      }
    }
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
  assert.equal(feet,1,'expected only the south low walls')
  for(const [side,rows] of gates.entries()){
    assert.equal(rows.size,6)
    const sill=rows.get(28).boundingBox.max.y
    const gap=rows.get(25).boundingBox.min.y-sill
    assert(Math.abs(gap-.012)<.0001,'sill clearance')
    if(side){
      const pins=rows.get(27).attributes.position
      assert(pins.array.some((v,i)=>i%3===1&&v>7.333),'missing raised diamond')
      for(let i=0;i<pins.count;i++)if(pins.getZ(i)<=12.208)
        assert(pins.getY(i)<7.444,'pin crosses north inscription')
    }
    const backs=rows.get(26).attributes.position
    const r=side?11.835:15.07,half=side?1.243:1.34
    const heels=new Set()
    for(let i=0;i<backs.count;i++){
      const x=backs.getX(i),y=backs.getY(i),z=backs.getZ(i)
      if(Math.abs(x)<.5)continue
      if(Math.abs(z-(r-.104))<.0001)
        heels.add(Math.sign(x)*Math.round(y))
    }
    assert.equal(heels.size,6,'batten heel does not reach jamb')
    const material=new MeshBasicMaterial({side:DoubleSide})
    const doors=Array.from({length:6},(_,i)=>new Mesh(rows.get(23+i),material))
    const ray=(o,d,targets=doors)=>new Raycaster(new Vector3(...o),new Vector3(...d)).intersectObjects(targets)
    for(const sign of [-1,1]){
      assert(ray([sign*1.48,5.55,16],[0,0,-1]).length,'missing jamb')
      const cap=ray([sign*2,sill-.05,r+.08],[-sign,0,0],[doors[5]])[0]
      assert(cap&&Math.abs(cap.distance-.09)<.0001,'missing sill end')
      for(const h of [.055,1.37,2.96]){
        for(const t of [0,.46,.98])
          assert(!ray([sign*t*half,sill+h,16],[0,0,-1]).length,'blocked passage')
        // Prove each leaf remains in the scene, parallel to the opening
        // and full thickness from the hanging stile to the free edge.
        for(const distance of [.16,.54,.91,half+.06]){
          const hit=ray([0,sill+h,r-distance],[sign,0,0],[doors[2]])
          assert.equal(hit.length,2,'board faces')
          assert(Math.abs(hit[0].distance-half+.009)<.0001,'leaf not fully open')
          assert(Math.abs(hit[1].distance-hit[0].distance-.110)<.0001,'leaf thickness')
        }
      }
      for(const y of [sill+.006,side?7.165:6.96]){
        const at=sign*(half+.046)
        assert(ray([0,y,r-.149],[sign,0,0],[doors[3]]).some(h=>Math.abs(h.point.x-at)<.03),'missing pivot')
      }
    }
    material.dispose()
  }
  assert(delta<=650,'door triangle budget')
  console.log(name,'verified south and north openings, 12 mm sill clearances, triangle delta',delta)
}
