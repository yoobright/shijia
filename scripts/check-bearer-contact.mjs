import assert from 'node:assert/strict'
import {BufferGeometry,BufferAttribute,Vector3} from 'three'
import {fitBearerContact} from '../src/bearer-contact.js'

// Probe just beyond the transverse timber, still on the block. At this
// point the upper face of the socket and the bottom of the head meet.
function clearance(p,index,x,z,seat){
  let bed=-Infinity,head=Infinity
  const a=new Vector3(),b=new Vector3(),c=new Vector3()
  for(let i=0;i<index.length;i+=3){
    a.fromBufferAttribute(p,index[i])
    b.fromBufferAttribute(p,index[i+1]).sub(a)
    c.fromBufferAttribute(p,index[i+2]).sub(a)
    const det=b.x*c.z-b.z*c.x
    if(Math.abs(det)<1e-9)continue
    const u=((x-a.x)*c.z-(z-a.z)*c.x)/det
    const v=((z-a.z)*b.x-(x-a.x)*b.z)/det
    if(u<0||v<0||u+v>1)continue
    const y=a.y+u*b.y+v*c.y
    if(Math.abs(y-seat)>.020)continue
    if(det>0)head=Math.min(head,y)
    else bed=Math.max(bed,y)
  }
  assert(Math.abs(bed-seat)<.00001)
  return head-bed
}

export function checkBearerContact(doc,attribute,name){
  const far=name.startsWith('overview')
  const found=[]
  for(const mesh of doc.meshes)for(const f of mesh.primitives){
    if(f.material!==31)continue
    const g=new BufferGeometry()
    for(const [key,sem,w] of [['position','POSITION',3],['normal','NORMAL',3],['tangent','TANGENT',4]]){
      const data=attribute(f.attributes[sem]).slice()
      g.setAttribute(key,new BufferAttribute(data,w,data instanceof Int16Array))
    }
    g.setIndex(new BufferAttribute(attribute(f.indices),1))
    const {position:p,normal:n,tangent:t}=g.attributes
    const before=p.clone(),normals=n.clone(),idx=g.index
    fitBearerContact(g,far?doc.materials[31]:31)
    assert.equal(idx,g.index)
    let moved=0,turned=0
    for(let i=0;i<p.count;i++){
      if(p.getY(i)!==before.getY(i)){
        assert(Math.abs(before.getY(i)-p.getY(i)-.015)<.00001)
        moved++
      }
      if(n.getY(i)!==normals.getY(i)){
        const N=new Vector3().fromBufferAttribute(n,i),T=new Vector3().fromBufferAttribute(t,i)
        assert(Math.abs(N.length()-1)<.001&&Math.abs(T.length()-1)<.001)
        assert(Math.abs(N.dot(T))<.001&&Math.abs(N.z/N.y+.091/.109)<.001)
        turned++
      }
    }
    if(!moved&&!turned)continue
    assert.equal(moved,24)
    assert.equal(turned,8)
    const third=g.boundingBox.max.y<36
    const [x,z,seat]=third?[1.899,11.8385,31.243689]:[1.8245,10.299858,47.2181]
    found.push(third?3:5)
    if(far)assert.equal(f.extras.sid,third?338:582)
    else assert.equal(mesh.name,third?'L3_明层·外槽铺作':'L5_明层·外槽铺作')
    for(const side of [-1,1])for(const d of [-.098,.098]){
      const gap=v=>clearance(v,idx.array,x*side,z+d,seat)
      assert(Math.abs(gap(before)-.015)<.00001)
      assert(Math.abs(gap(p))<.00001)
    }
    const fitted=p.clone()
    fitBearerContact(g,31)
    assert.deepEqual(p.array,fitted.array)
  }
  assert.deepEqual(found.sort(),[3,5])
  console.log(name,'bearer contact: eight socket probes closed, unchanged index buffers')
}
