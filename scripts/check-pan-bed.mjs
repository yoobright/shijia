import assert from 'node:assert/strict'
import {BufferGeometry,BufferAttribute} from 'three'
import {fitPanBed} from '../src/pan-bed.js'
import {seatSlope} from '../src/spire.js'
import {eaves} from '../src/roof-tiles.js'
import rows from '../src/eave-rows.json' with {type:'json'}

// Read actual meshes, including the packed geometry path used on zoom.
export function checkPanBed(doc,attribute,name){
  const detail=name==='yingxian.glb'
  let extra=0,levels=0
  for(const mesh of doc.meshes)for(const part of mesh.primitives){
    if(doc.materials[part.material].extras?.surface!=='pan')continue
    const g=new BufferGeometry()
    for(const [key,semantic,size] of [['position','POSITION',3],['normal','NORMAL',3],['uv','TEXCOORD_0',2],['color','COLOR_0',4],['tangent','TANGENT',4]]){
      const id=part.attributes[semantic]
      if(id!=null)g.setAttribute(key,new BufferAttribute(attribute(id).slice(),size,key==='color'))
    }
    g.setIndex(new BufferAttribute(attribute(part.indices),1))
    const old=g.index,mat=part.extras?.mat??part.material
    assert.equal(mat,34)
    seatSlope(g,mat)
    fitPanBed(g,mat)
    const {position:p,panBed:bed}=g.attributes
    const level=eaves.findIndex(fit=>p.getY(0)<fit.below)
    levels|=1<<level
    for(const attr of Object.values(g.attributes)){
      assert.equal(attr.count,p.count)
      assert(attr.array.every(Number.isFinite))
    }
    const index=g.index
    fitPanBed(g,{userData:{surface:'pan'}})
    assert.equal(g.index,index)
    if(!detail){
      assert.equal(index,old)
      assert(bed.array.every(v=>v===0))
      continue
    }
    extra+=8*(index.count-old.count)/3
    for(let j=0;j<index.count;j+=3){
      const a=index.getX(j),b=index.getX(j+1),c=index.getX(j+2)
      const area=(p.getZ(b)-p.getZ(a))*(p.getX(c)-p.getX(a))-
                 (p.getX(b)-p.getX(a))*(p.getZ(c)-p.getZ(a))
      assert(area>0,'Inverted channel on roof '+level)
    }
    // The shoulders enter the roll feet. The centre falls only up-slope
    // of the drip and the roof still meets the unbroken mortar at the hip.
    const {front,pitch}=eaves[level]
    let shoulder=0,centre=0,mouth=0
    for(let j=0;j<p.count;j++){
      const x=p.getX(j),z=p.getZ(j),rise=p.getY(j)-bed.getX(j)
      assert(rise>=-.01001&&rise<=.01101)
      if(Math.abs(x/z-Math.tan(Math.PI/8))<.0001)assert(Math.abs(rise)<.00001)
      if(Math.abs(x)>pitch*1.6||z<front-2.5)continue
      const bay=x/pitch+(rows.ordinaryPerFace[level]+1)%2*.5
      const t=Math.abs(bay-Math.round(bay))
      if(Math.abs(t-.25)<.0001){assert(Math.abs(rise-.011)<.00001);shoulder++}
      if(t>.4999){
        if(z<front-.33){assert(Math.abs(rise+.010)<.00001);centre++}
        if(z>front-.001){assert(Math.abs(rise)<.00001);mouth++}
      }
    }
    assert(shoulder&&centre&&mouth,'Incomplete pan at '+level)
  }
  assert.equal(levels,63)
  console.log(name,'six pan sections checked, extra triangles on all eight sides',extra)
}
