import assert from 'node:assert/strict'
import {BufferGeometry,BufferAttribute,Vector3} from 'three'
import {fitFanSeat} from '../src/fan-seat.js'

export function checkFanSeat(doc,attribute,name){
  const far=name.startsWith('overview')
  let hit=0
  const r=11.037,x=r*(Math.SQRT2-1)
  for(const mesh of doc.meshes)for(const f of mesh.primitives){
    if(f.material!==31)continue
    const g=new BufferGeometry()
    for(const [key,sem,w] of [['position','POSITION',3],['normal','NORMAL',3],['uv','TEXCOORD_0',2],['tangent','TANGENT',4]]){
      const data=attribute(f.attributes[sem]).slice()
      g.setAttribute(key,new BufferAttribute(data,w,data instanceof Int16Array))
    }
    g.setIndex(new BufferAttribute(attribute(f.indices),1))
    const original=g.attributes.position.clone(),before=g.index.count
    const p=g.attributes.position
    const material=far?doc.materials[f.material]:f.material
    fitFanSeat(g,material)
    if(!p.array.some((v,i)=>v!==original.array[i]))continue
    hit++
    if(far)assert.equal(f.extras.sid,235)
    else assert.equal(mesh.name,'L2_明层·转角铺作')
    assert(g.index.count<=before)
    const widths=[[],[]]
    for(let i=0;i<p.count;i++){
      if(p.getX(i)===original.getX(i)&&p.getZ(i)===original.getZ(i))continue
      const y=p.getY(i)-21.272,left=p.getX(i)<x
      assert.equal(p.getY(i),original.getY(i))
      assert(y>.547&&y<.664)
      for(const key of ['normal','tangent']){
        const v=new Vector3().fromBufferAttribute(g.attributes[key],i)
        assert(Math.abs(v.length()-1)<.001,'invalid direction for skew seat')
      }
      const dx=p.getX(i)-x,dz=p.getZ(i)-r
      const u=left?-(dx+dz)*Math.SQRT1_2:-dz
      const v=(left?(dz-dx)*Math.SQRT1_2:dx)-.523*Math.SQRT2
      assert(Math.abs(u)<.12001&&Math.abs(v-u)<.24001)
      if(y>.662)widths[+left].push(Math.round(u*10000))
    }
    for(const w of widths)assert.deepEqual([...new Set(w)].sort((a,b)=>a-b),[-1200,-895,895,1200])
    const idx=g.index.array
    const a=new Vector3(),b=new Vector3(),c=new Vector3(),old=new Vector3()
    function cross(points,i){
      a.fromBufferAttribute(points,idx[i])
      b.fromBufferAttribute(points,idx[i+1]).sub(a)
      c.fromBufferAttribute(points,idx[i+2]).sub(a)
      return b.cross(c)
    }
    for(let i=0;i<idx.length;i+=3){
      old.copy(cross(original,i))
      const current=cross(p,i)
      assert(current.lengthSq()>1e-15,'collapsed skew shoulder')
      assert(current.dot(old)>0,'inverted skew shoulder')
    }
    for(const key of ['normal','tangent'])assert(g.attributes[key].array.every(Number.isFinite))
    const index=g.index
    fitFanSeat(g,material)
    assert.equal(index,g.index)
    console.log(name,'fan seat triangle delta',(index.count-before)/3)
  }
  assert.equal(hit,1)
}
