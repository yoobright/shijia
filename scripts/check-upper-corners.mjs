import assert from 'node:assert/strict'
import {BufferGeometry,BufferAttribute,Vector3} from 'three'
import {fitUpperCorners} from '../src/upper-corners.js'

function validate(g,original){
  const {position:p,normal:n,tangent:t,uv}=g.attributes
  const idx=g.index.array
  const a=new Vector3(),b=new Vector3(),d=new Vector3()
  const cross=(points,i)=>{
    a.fromBufferAttribute(points,idx[i])
    b.fromBufferAttribute(points,idx[i+1]).sub(a)
    d.fromBufferAttribute(points,idx[i+2]).sub(a)
    return b.cross(d).clone()
  }
  for(let i=0;i<idx.length;i+=3){
    const v=cross(p,i)
    assert(v.lengthSq()>1e-15,'zero-area upper bracket face')
    if(original)assert(v.dot(cross(original,i))>0,'inverted bearing board')
    else{
      const island=k=>uv.getY(k)<.75?-1:Math.floor(uv.getX(k)*6)
      for(const j of [1,2])assert.equal(island(idx[i]),island(idx[i+j]),'mixed end grain')
    }
  }
  for(let i=0;i<p.count;i++){
    a.fromBufferAttribute(n,i)
    b.fromBufferAttribute(t,i)
    assert(Math.abs(a.length()-1)<.001&&Math.abs(b.length()-1)<.001,'missing direction')
    assert(Math.abs(a.dot(b))<.001,'invalid tangent')
  }
}

// Evaluate both the merged preview primitives and the individual close
// meshes. A material or packing change must never select unrelated bays.
export function checkUpperCorners(doc,attribute,name){
  const overview=name.startsWith('overview')
  const counts=[0,0,0,0]
  let delta=0
  for(const mesh of doc.meshes)for(const f of mesh.primitives){
    // Third-storey additions need the full vertex layout and are
    // checked against both source meshes in check-third-dou.
    if(mesh.name?.startsWith('L3_'))continue
    const m=f.material
    if(![23,31,32,133].includes(m))continue
    const g=new BufferGeometry()
    const original=new BufferAttribute(attribute(f.attributes.POSITION),3)
    g.setAttribute('position',original.clone())
    if(m===23)g.setAttribute('uv',new BufferAttribute(attribute(f.attributes.TEXCOORD_0),2))
    g.setIndex(new BufferAttribute(attribute(f.indices),1))
    g.userData=f.extras||{}
    const before=g.index.count
    const material=overview?doc.materials[m]:m
    fitUpperCorners(g,material)
    if(m===23){
      if(g.hasAttribute('tangent')){
        validate(g,original)
        counts[0]++
      }
      continue
    }
    if(g.index.count===before)continue
    if(overview)assert([460,461,584,585,714,715].includes(g.userData.sid))
    else assert(/^L[45]_明层·转角铺作$/.test(mesh.name))
    const four=g.boundingBox.max.y<41
    const diff=(g.index.count-before)/3
    delta+=diff
    if(m===133){
      assert.equal(diff,four?-34:-32,'preserve unrelated underside caps')
      counts[1]++
      continue
    }
    validate(g)
    const p=g.attributes.position
    const index=g.index
    fitUpperCorners(g,material)
    assert.equal(index,g.index)
    if(four){
      // Undo the 45 degree turn on the second face. The new small blocks
      // must sit on the lower cross arms and reach the old upper return.
      for(const sign of [-1,1]){
        const x=10.2255*Math.tan(Math.PI/8),h=39.333+sign*.0015
        function has(t,d,y){
          const X=sign<0?x-t:x+(t+d)*Math.SQRT1_2
          const Z=sign<0?10.2255+d:10.2255+(d-t)*Math.SQRT1_2
          for(let i=0;i<p.count;i++){
            if(Math.abs(p.getY(i)-y)<.00001&&Math.hypot(p.getX(i)-X,p.getZ(i)-Z)<.00001)return true
          }
          return false
        }
        for(const side of [-1,1]){
          if(m===31){
            assert(has(.219+.095,.441+side*.102,h+.255),'lower block seat')
            assert(has(.219+.129,.441+side*.14715,h+.370),'upper block seat')
            // The camera-facing corner of the first cheek. Its two
            // inner edges must meet the .166 and .178 timbers.
            const d=.450+(side<0?.083:.129)
            const lid=39.333+.1025-.1115*.32
            for(const u of [.226,.178*Math.SQRT1_2]){
              assert(has(d+.086-u,d,lid),'missing slanted first-wing cheek')
            }
          }else{
            assert(has(.690,.450+side*.083,h+.255),'lower cross-arm bed')
            assert(has(-.035,.441+side*.083,h+.370),'upper cross-arm bed')
          }
        }
      }
    }
    if(m===31){
      counts[2]++
      continue
    }
    counts[3]++
    // Midpoints of the two thin lower edges in a local octant.
    const [r,cut,y]=four?[10.2255,1.365,39.625]:[9.638,1.1,47.093]
    const x=r*Math.tan(Math.PI/8)
    // Preserve the radial cut; the width centre follows the newly
    // aligned second blade by half of its facade offset on each axis.
    const off=four?.043:0
    for(const [X,Z] of [[x-cut-off,r+cut-off],[x+Math.SQRT2*cut,r-off*Math.SQRT2]]){
      const ends=new Set()
      for(let i=0;i<p.count;i++){
        if(Math.abs(p.getY(i)-y)>.002||Math.hypot(p.getX(i)-X,p.getZ(i)-Z)>.093)continue
        ends.add([p.getX(i),p.getZ(i)].join(','))
      }
      assert.equal(ends.size,2,'missing corner blade')
      for(const j of [0,1]){
        const sum=[...ends].reduce((a,k)=>a+Number(k.split(',')[j]),0)
        assert(Math.abs(sum/2-[X,Z][j])<.0001)
      }
    }
  }
  assert.deepEqual(counts,[1,2,2,2])
  // Two new rolled returns + seated dou on four. Keep their budget
  // separate from the original work on the two upper eaves.
  const extra=overview?2*(20+12):2*(28+36)+8
  // Two visible cheeks on each of the six oblique blocks are retained
  // even in the overview. No tessellation is added to the close parts.
  const cheeks=overview?6*2*6:0
  assert(delta-extra-cheeks<=(overview?100:310),'corner triangle budget')
  console.log(name,'verified 16 upper corners, net triangles per octant',delta)
}
