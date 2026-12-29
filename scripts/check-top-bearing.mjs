import assert from 'node:assert/strict'
import {BufferGeometry,BufferAttribute,Vector3} from 'three'
import {fitBearerContact} from '../src/bearer-contact.js'
import {fitTopBearing} from '../src/top-bearing.js'

// Check indexed faces, not vertices alone. In particular, unreferenced
// vertices of a removed block must not masquerade as a second sole.
const near=(a,b)=>Math.abs(a-b)<.00001
function plane(g,x,z,y,up=false){
  const p=g.attributes.position,idx=g.index.array
  const a=new Vector3(),b=new Vector3(),c=new Vector3()
  for(let i=0;i<idx.length;i+=3){
    a.fromBufferAttribute(p,idx[i])
    if(!near(a.y,y))continue
    b.fromBufferAttribute(p,idx[i+1]).sub(a)
    c.fromBufferAttribute(p,idx[i+2]).sub(a)
    if(!near(b.y,0)||!near(c.y,0))continue
    const det=b.x*c.z-b.z*c.x
    if(up?det>=0:det<=0)continue
    const u=((x-a.x)*c.z-(z-a.z)*c.x)/det,v=((z-a.z)*b.x-(x-a.x)*b.z)/det
    if(u>=0&&v>=0&&u+v<=1)return true
  }
  return false
}

export function checkTopBearing(doc,attribute,name){
  const far=name.startsWith('overview')
  const probes=[
    [31,1.868,10.282,far?38.945:38.940],[31,.064,10.282,38.967],
    [32,1.868,10.282,far?38.945:38.940],[32,.064,10.282,38.967],
    [31,.462,10.222,39.305],[31,1.398,10.222,39.305],
    [31,1.871,9.601,46.7123],[31,.018,9.596,46.8083],
    [31,1.871,9.602,46.8469],[31,.018,9.602,46.8983],
    [32,1.871,9.604,46.8469],[32,.018,9.604,46.8983],
    [31,1.871,9.602,47.2181],[32,1.871,10.285,47.2181],
    [31,.030,9.997,47.2625],[31,.037,10.061,47.2625],
    [32,.037,10.300,47.2625],[32,.037,9.992,47.2625]
  ]
  const found=new Set()
  let delta=0,soles=0
  for(const mesh of doc.meshes)for(const f of mesh.primitives){
    if(![31,32,133].includes(f.material)||!/^L[45]_/.test(mesh.name))continue
    const g=new BufferGeometry()
    g.userData=f.extras||{}
    const m=far?doc.materials[f.material]:f.material
    for(const [key,sem,w] of [['position','POSITION',3],['normal','NORMAL',3],['tangent','TANGENT',4]]){
      if(sem in f.attributes)g.setAttribute(key,new BufferAttribute(attribute(f.attributes[sem]).slice(),w))
    }
    g.setIndex(new BufferAttribute(attribute(f.indices),1))
    fitBearerContact(g,m)
    const before=g.index.count,p=g.attributes.position
    fitTopBearing(g,m)
    const index=g.index
    fitTopBearing(g,m)
    assert.equal(g.index,index)
    delta+=(index.count-before)/3
    if(index.count!==before){
      for(const side of [-1,1]){
        const x=side*.93125
        if(f.material===133){
          assert(plane(g,x,10.226,39.555))
          assert(!plane(g,side*.748,10.226,39.555))
          soles++
        }else{
          assert(plane(g,x,10.226,39.670,true))
          for(const d of [-.067,.067])assert(plane(g,x+d,10.226,39.557,true))
        }
      }
    }
    if(f.material===133)continue
    for(const [i,[id,x,z,y]] of probes.entries()){
      if(f.material===id&&plane(g,x,z,y)&&plane(g,-x,z,y))found.add(i)
    }
    for(let i=0;i<index.count;i+=3){
      const [a,b,c]=[0,1,2].map(j=>new Vector3().fromBufferAttribute(p,index.array[i+j]))
      assert(b.sub(a).cross(c.sub(a)).lengthSq()>1e-15,'collapsed upper bearing')
    }
  }
  // Four replaced blocks now carry 12 faces even at screen distance.
  assert.equal(delta,far?-72:-88)
  assert.equal(soles,2)
  for(const [i,probe] of probes.entries())assert(found.has(i),'unseated '+name+' '+probe)
  console.log(name,'verified upper wall joints and',2*found.size,'post and intermediate bearing faces')
}
