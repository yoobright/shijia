import assert from 'node:assert/strict'
import {BufferAttribute,BufferGeometry,Vector3} from 'three'
import {fitSleeve} from '../src/hip-sleeve.js'
import {fitRidgeCreature} from '../src/ridge-creature.js'

const s=Math.sin(Math.PI/8),c=Math.cos(Math.PI/8)
const radius=p=>p.x*s+p.z*c
const side=p=>Math.abs(p.x*c-p.z*s)
const beamEnds=[9.666,14.189,22.944,31.564,40.021,47.784]
const feet=[10.441,15.003,23.782,32.448,41.000]
const attributes={position:'POSITION',normal:'NORMAL',tangent:'TANGENT',color:'COLOR_0',uv:'TEXCOORD_0'}

// Use the actual split charts. A single primitive can hold a sleeve and
// an upright figure, or even the figures from two different eaves.
export function checkHipSleeve(doc,attribute,name){
  const eyes=doc.materials.find(m=>m.extras?.surface==='windTongue').extras.pivots.flat()
    .map(pin=>new Vector3().fromArray(pin))
  const fixed=new Set(),lower=beamEnds.map(()=>new Set()),upper=feet.map(()=>new Set())
  const tiles=beamEnds.map(()=>Infinity),sleeves=beamEnds.map(()=>-Infinity)
  const cuts=[19.734326,17.197198,16.421123,15.400427,14.504206,13.829876]
  const shoulders=beamEnds.map(()=>[0,0,0])
  let tip=-Infinity,seat=-Infinity
  let ear=0,neck=0,breast=0,lip=0,faces=0
  const a=new Vector3(),b=new Vector3(),d=new Vector3(),before=new Vector3()
  for(const mesh of doc.meshes)for(const f of mesh.primitives){
    const material=doc.materials[f.material],id=f.extras?.mat??f.material
    const eye=material.extras?.surface==='windMount'
    if(!eye&&![28,38,43,45,48,49,50,51].includes(id))continue
    const bounds=doc.accessors[f.attributes.POSITION]
    if(bounds.max[0]<4.8||bounds.max[2]<11.9)continue
    const g=new BufferGeometry()
    for(const [key,sem] of Object.entries(attributes)){
      const index=f.attributes[sem]
      if(index==null)continue
      const data=attribute(index).slice()
      const width=data.length/doc.accessors[index].count
      g.setAttribute(key,new BufferAttribute(data,width,!!doc.accessors[index].normalized))
    }
    const ix=attribute(f.indices)
    g.setIndex(new BufferAttribute(ix.slice(),1))
    const original=g.attributes.position.clone(),other=g.clone()
    function fit(geometry,m){
      fitSleeve(geometry,m)
      fitRidgeCreature(geometry,m)
    }
    fit(g,material)
    fit(other,id)
    fit(other,id)
    assert.deepEqual(g.index.array,ix)
    assert.deepEqual(other.index.array,ix)
    for(const [key,attr] of Object.entries(g.attributes)){
      assert.deepEqual(attr.array,other.attributes[key].array,name+' repeated or mismatched fit '+key)
    }
    assert.deepEqual(g.attributes.uv.array,attribute(f.attributes.TEXCOORD_0))
    const {position:p,normal:n,tangent:t}=g.attributes
    const moved=new Uint8Array(p.count)
    for(let i=0;i<p.count;i++){
      a.fromBufferAttribute(original,i)
      b.fromBufferAttribute(p,i)
      if(eye){
        assert(a.equals(b),'moved suspension eye')
        for(const pin of eyes)if(pin.distanceTo(a)<.05)fixed.add(pin)
        continue
      }
      if(id===43&&side(a)<.09){
        const tier=beamEnds.findIndex(y=>a.y-y>.08&&a.y-y<.44)
        if(tier>=0&&radius(a)>cuts[tier]-.22&&radius(a)<cuts[tier]+.05){
          assert(a.equals(b),'moved terminal round tile')
          tiles[tier]=Math.min(tiles[tier],b.y)
        }
      }
      if(a.equals(b))continue
      moved[i]=1
      const level=beamEnds.findIndex(y=>Math.abs(y-a.y)<(id===28?.37:.17))
      if(id===28){
        assert(level>=0,'upper beam outside a roof')
        const d=cuts[level]-radius(a)
        if(d>.2){
          assert(d<1.5&&side(a)<=.13501,'moved unrelated cedar')
          assert(Math.abs(radius(b)-radius(a))<.00001,'beam axis changed')
          if(d>.39)assert.equal(a.y,b.y,'moved upper beam seat')
          const j=d<.39?0:d<1.1?1:2
          shoulders[level][j]=Math.max(shoulders[level][j],2*side(b)/side(a)*[.124,.135,.134][j])
        }
      }
      if(level>=0){
        assert([28,38,48,49,50,51].includes(id))
        lower[level].add(id)
        for(const pin of eyes)assert(pin.distanceTo(b)>.08,'tenon touches suspension eye')
        if(id>=48)sleeves[level]=Math.max(sleeves[level],b.y)
        if(level===4){
          if(id===38){
            assert(Math.abs(a.y-b.y-.102)<.008,'incorrect drop at fourth beam end')
            assert(side(b)<.092,'beam end wider than sleeve')
          }
        }
      }else{
        const tier=feet.findIndex(y=>a.y>y-.35&&a.y<y+.57)
        assert(tier>=0&&[45,48,49,50,51].includes(id),'displaced shaft or summit')
        upper[tier].add(id)
        if(tier===4){
          if(id===45&&radius(b)>13.40){
            seat=Math.max(seat,b.y)
            if(b.y>40.93)lip=Math.max(lip,side(b))
          }
          if(id===48)breast=Math.max(breast,side(b))
          if(id===49&&b.y>41.15&&b.y<41.21)neck=Math.max(neck,side(b))
          if(id===50)ear=Math.max(ear,side(b))
          if(id>=48)tip=Math.max(tip,b.y)
        }
      }
      a.fromBufferAttribute(n,i)
      assert(Math.abs(a.length()-1)<.001,'non-unit hip normal')
      if(t){
        b.fromBufferAttribute(t,i)
        assert(Math.abs(b.length()-1)<.001&&Math.abs(a.dot(b))<.001,'invalid hip tangent')
      }
    }
    function face(points,i){
      a.fromBufferAttribute(points,ix[i])
      b.fromBufferAttribute(points,ix[i+1]).sub(a)
      d.fromBufferAttribute(points,ix[i+2]).sub(a)
      return b.cross(d)
    }
    for(let i=0;i<ix.length;i+=3){
      if(!moved[ix[i]]&&!moved[ix[i+1]]&&!moved[ix[i+2]])continue
      before.copy(face(original,i))
      assert(before.dot(face(p,i))>0,name+' collapsed or inverted hip face '+material.name)
      faces++
    }
  }
  for(const row of lower)assert.deepEqual(row,new Set([28,38,48,49,50,51]))
  for(const row of upper)assert.deepEqual(row,new Set([45,48,49,50,51]))
  assert.equal(fixed.size,12)
  for(const [level,[mouth,pin,back]] of shoulders.entries()){
    // The fifth overview joins the pin directly to the last ring.
    const short=doc.scenes[0].extras?.stream&&level===5
    assert(mouth>.16&&pin>mouth&&(short?back===0:back>pin&&back<.24),
      name+' upper beam taper '+level+' '+shoulders[level])
    if(level===4)assert(Math.abs(pin-.185)<.001,'fourth timber silhouette at #73')
  }
  // Vertical separation of the two silhouettes, not the 3D distance
  // between the parts. Allow the small difference between LODs.
  const gaps=tiles.map((y,i)=>Math.round(1000*(y-sleeves[i])))
  for(const [i,target] of [33,50,54,57,93,36].entries())
    assert(Math.abs(gaps[i]-target)<=5,'terminal clearance at eave '+i)
  assert(Math.abs(seat-40.946)<.009&&Math.abs(tip-41.368)<.009,'fourth figure height')
  assert(neck>.04&&neck<ear&&ear<breast&&breast<lip&&lip<.09,'fourth figure profile')
  console.log(name,'hip faces checked',faces,'eave clearances',gaps.join('/'),'mm')
}
