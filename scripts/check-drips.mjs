import assert from 'node:assert/strict'
import {BufferAttribute,BufferGeometry,Vector3} from 'three'
import {fitDrips} from '../src/drip.js'
import {sectionFor} from '../src/tile-sections.js'

// Check the actual two packed layouts. The front is separated from the
// upper and lower strips for shading, but every joint must remain closed.
export function checkDrips(part,attribute,count,far){
  const g=new BufferGeometry()
  g.userData=part.extras||{}
  const at=part.attributes
  const source=attribute(at.POSITION)
  for(const [key,input,size] of [['position','POSITION',3],['normal','NORMAL',3],['uv','TEXCOORD_0',2],['tangent','TANGENT',4],['color','COLOR_0',4]]){
    const data=attribute(at[input]).slice()
    g.setAttribute(key,new BufferAttribute(data,size,key==='color'||data instanceof Int16Array))
  }
  const raw=attribute(part.indices)
  g.setIndex(new BufferAttribute(raw.slice(),1))
  fitDrips(g,42)
  const {dripFace:chart,position:p,normal}=g.attributes
  const size=far?28:54,tri=far?22:48,first=p.count-size*(count+1)
  const off=raw.length-3*tri*(count+1)
  assert.equal(g.index.count,raw.length)
  assert.deepEqual(p.array.subarray(0,first*3),source.subarray(0,first*3),'Round seal moved')
  const point=k=>new Vector3().fromBufferAttribute(p,k)
  const fit=sectionFor(count,g.attributes.position.getY(0))
  for(let j=0;j<first;j+=far?18:34){
    const mid=.5*(p.getZ(j)+p.getZ(j+(far?2:1)))
    for(let k=j;k<j+(far?18:34);k++){
      assert.equal(chart.getX(k),p.getZ(k)>mid?.8:.2,'Sleeve chart')
      assert.equal(chart.getZ(k),0)
    }
  }
  const impressions=[]
  for(let j=0;j<=count;j++){
    const base=first+j*size
    const matches=new Set(),edge=[],anchors=new Set()
    const ids=g.index.array.subarray(off+3*j*tri,off+3*(j+1)*tri)
    for(let h=0;h<ids.length;h+=3){
      const [a,b,c]=ids.subarray(h,h+3)
      const face=point(b).sub(point(a)).cross(point(c).sub(point(a)))
      const mean=new Vector3()
      for(const k of [a,b,c]){
        assert(k>=base&&k<base+size,'Crossed drip tiles')
        assert.equal(chart.getZ(k),chart.getZ(a),'Stamp leaking onto pan')
        mean.add(new Vector3().fromBufferAttribute(normal,k))
      }
      assert(face.dot(mean)>0,'Inverted drip triangle')
    }
    for(let k=base;k<base+size;k++){
      const pt=point(k).toArray().join()
      if(chart.getZ(k)>0){
        edge.push(pt)
        if(chart.getX(k)===0||chart.getX(k)===1)anchors.add(pt)
      }else{
        matches.add(pt)
        assert.equal(chart.getX(k),+(k>=base+(far?20:edge.length===23?35:36)),'Collar on fold')
      }
    }
    assert.equal(anchors.size,4)
    assert(edge.every(pt=>matches.has(pt)),'Detached drip return')
    const before=far?[10,11,18,19]:[18,26,27,35]
    for(const k of before)assert(anchors.has(new Vector3().fromArray(source,3*(base+k)).toArray().join()),'Moved drip shoulder')
    const strength=chart.getZ(base+(far?10:18))
    assert(strength>0)
    const deep=strength>.8
    assert.equal(edge.length,far?10:deep?23:18)
    // Measure both folds at the centre against the uncut GLB. At the
    // hip the last half-pan must still clear its inclined end support.
    const top=base+(far?15:deep?15:22),bottom=base+(far?14:deep?26:31)
    const hollow=1000*(source[3*(base+(far?15:22))+1]-p.getY(top))
    const old=id=>source[3*(base+id)+1]
    const centre=old(far?14:31)
    // The two innermost petal stations straddle the axis at ±.067.
    const beforePetal=deep&&!far?centre+.268*(old(30)-centre):centre
    const fold=1000*(beforePetal-p.getY(bottom))-hollow
    assert(Math.abs(hollow-fit.hollow*(j>=count-1?.53:1))<3.02,'Valley depth')
    const petal=fold-fit.thickness
    assert(deep?petal>7.9&&petal<13.15:Math.abs(petal)<1.53,'Unexpected centre thickness')
    assert(p.getY(top)>p.getY(bottom)+.038,'Exposed centre closed')
    for(const k of ids)assert(Math.abs(new Vector3().fromBufferAttribute(normal,k).length()-1)<.1,'Normal')
    impressions.push(strength)
  }
  assert(impressions.some(k=>k>.8)&&impressions.some(k=>k<.7),'Lost variation between drips')
  return impressions
}
