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
  const levels=[14.9825,11.5375,11.037,10.6585,10.2255,9.638]
  const ends=levels.map(()=>new Set())
  // The soles are in a separate, untouched primitive. Check the actual
  // forward corners, not an expected placement generated from the arm.
  const soles=[]
  for(const mesh of doc.meshes)for(const f of mesh.primitives){
    if(f.material!==133)continue
    const p=new BufferAttribute(attribute(f.attributes.POSITION),3)
    for(let i=0;i<p.count;i++){
      if(levels.some(r=>Math.abs(p.getZ(i)-r-.095)<.001))
        soles.push([p.getX(i),p.getY(i),p.getZ(i)])
    }
  }
  let advanced=0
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
      assert.equal(p.getX(i),before.getX(i))
      if(p.getZ(i)!==before.getZ(i)){
        const x=p.getX(i),y=p.getY(i),z=p.getZ(i)
        const level=levels.findIndex(r=>Math.abs(z-r-.108)<.00001)
        assert(level>=0&&Math.abs(x)<=3.145)
        assert(Math.abs(z-before.getZ(i)-.0225)<.00001)
        assert.equal(y,before.getY(i))
        assert(g.boundingBox.containsPoint(new Vector3(x,y,z)))
        advanced++
        if(n.getY(i)>.99){
          const foot=soles.find(([u,v,w])=>Math.abs(x-u)<.00001&&Math.abs(y-v-.002)<.00001&&Math.abs(z-w)<.014)
          assert(foot,name+' unpaired wall arm at '+[x,y,z])
          assert(foot[2]-before.getZ(i)>.009)
          assert(z-foot[2]>.012&&z-foot[2]<.0131)
          ends[level].add(x+','+y)
        }
      }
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
    const fitted=p.clone()
    fitBearerContact(g,31)
    assert.deepEqual(p.array,fitted.array)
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
  }
  assert.deepEqual(ends.map(s=>s.size),[12,12,12,12,12,10])
  assert.equal(advanced,70*(far?9:15))
  assert.deepEqual(found.sort(),[3,5])
  console.log(name,'bearer contact: 70 supported wall ends, eight socket probes closed, unchanged index buffers')
}
