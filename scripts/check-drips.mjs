import assert from 'node:assert/strict'
import {BufferAttribute,BufferGeometry,Vector3} from 'three'
import {fitDrips} from '../src/drip.js'
import {sectionFor} from '../src/tile-sections.js'

// Check the actual two packed layouts. The front is separated from the
// upper and lower strips for shading, but every joint must remain closed.
export function checkDrips(part,attribute,count,far,socket=false){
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
    const strength=chart.getZ(base+(far?10:18)),deep=strength>.8
    assert(strength>0)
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
      // A folded cheek can lean behind its endpoint while still
      // agreeing with all three interpolated normals.
      if(socket&&j<count-1&&chart.getZ(a)>0)assert(face.z>0,'Reversed front arris')
    }
    for(let k=base;k<base+size;k++){
      const pt=point(k).toArray().join()
      if(chart.getZ(k)>0){
        edge.push(pt)
        if(chart.getX(k)===0||chart.getX(k)===1)anchors.add(pt)
      }else{
        matches.add(pt)
        const underside=k>=base+(far?20:edge.length===23?35:36)
        // The first 25 codes mark the porch waterway. None can
        // enter the sleeve (.12) or underside (.95) shader branch.
        if(fit.cheek&&!underside){
          const centre=.5*(p.getX(base)+p.getX(base+(far?9:deep?4:8)))
          const code=Math.round(12+12*(p.getX(k)-centre)/.156)
          assert.equal(Math.round(chart.getX(k)*255),Math.max(0,Math.min(24,code)))
        }else assert.equal(chart.getX(k),+underside,'Collar on fold')
      }
    }
    assert.equal(anchors.size,4)
    assert(edge.every(pt=>matches.has(pt)),'Detached drip return')
    const before=far?[10,11,18,19]:[18,26,27,35]
    for(const k of before)assert(anchors.has(new Vector3().fromArray(source,3*(base+k)).toArray().join()),'Moved drip shoulder')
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
    // At measured sockets the top and bottom are 20 and 12 mm
    // lower in the centre. The shared hip half-tiles stay fixed.
    const field=socket&&j<count-1
    assert(Math.abs(hollow-fit.hollow*(j>=count-1?.53:1)-(field?20:0))<3.02,'Valley depth')
    // At the centre the crest of the folded return is raised 5 mm.
    // A scallop samples the two sides at 0.067 of half the span,
    // interpolated between the centre and the first 1/4 station.
    const shoulder=deep&&!far?.268*(4-5):0
    const petal=fold-fit.thickness+(field?8+shoulder:0)
    assert(deep?petal>7.9&&petal<13.15:Math.abs(petal)<1.53,'Unexpected centre thickness')
    assert(p.getY(top)>p.getY(bottom)+.038,'Exposed centre closed')
    if(field){
      // Sightline from the courtyard (#414, ~42°). Subtract the chord
      // between the two arrises to remove wing lift and average paired
      // stations. Face winding alone missed an inverted W in projection.
      const points=[]
      for(let i=base;i<base+size;i++){
        if(chart.getZ(i)>0&&chart.getY(i)===1)points.push(i)
      }
      points.sort((a,b)=>chart.getX(a)-chart.getX(b))
      const scallop=points.length>10
      const y=i=>p.getY(i)+.896*p.getZ(i)
      const a=y(points[0]),b=y(points.at(-1))
      const level=i=>y(i)-a-(b-a)*chart.getX(i)
      const pair=f=>(level(points[f])+level(points.at(-f-1)))*.5
      const trough=pair((points.length-1)>>1)
      const quarter=pair(scallop?4:far?1:2)
      assert(quarter-trough>.001,'Reversed drip in projection')
      if(!far){
        const inner=pair(scallop?5:3)
        assert(inner-trough>.001,'Inverted drip centre')
        if(!scallop)assert(quarter-inner>.0001,'Double valley in drip')
      }
    }
    for(const k of ids)assert(Math.abs(new Vector3().fromBufferAttribute(normal,k).length()-1)<.1,'Normal')
    impressions.push(strength)
  }
  assert(impressions.some(k=>k>.8)&&impressions.some(k=>k<.7),'Lost variation between drips')
  return impressions
}
