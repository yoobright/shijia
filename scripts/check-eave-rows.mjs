import {checkFifth} from './check-fifth-courses.mjs'
import {runCount} from '../src/eave-grid.js'
import {checkRoofTiles} from './check-roof-tiles.mjs'
// Verify the drawn vertices, not just the number of named nodes. A stamp
// has one fan, with a split centre and a separate sleeve around the rim.
import {checkDrips} from './check-drips.mjs'
import {registerSeals,samePhotoPairs,modelStation} from './seal-layout.mjs'
import {fitDrips} from '../src/drip.js'
import {BufferAttribute,BufferGeometry} from 'three'
import guide from '../src/seal-guide.json' with {type:'json'}
import layout from '../src/seal-layout.json' with {type:'json'}
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

const {ordinaryPerFace,diameterMm,westPorchShiftMm,eastPorchShiftMm,cornerDiameterMm,eaveRadiusMm,shoulders,recess}=JSON.parse(readFileSync(new URL('../src/eave-rows.json',import.meta.url)))
const bearings=['S','SE','E','NE','N','NW','W','SW']

// Rows contain photographic estimates (count, diameter in mm) for the
// porch and the five storeys. This input stays outside the browser bundle.
const readings=JSON.parse(readFileSync(new URL('./eave-observations.json',import.meta.url)))
function checkInference(){
  for(const [level,r] of eaveRadiusMm.entries()){
    const counts=bearings.map(face=>readings[face][0][level])
    const diameters=bearings.map(face=>readings[face][1][level]).sort((a,b)=>a-b)
    const pitch=n=>2*r*Math.tan(Math.PI/8)/(n+1)
    const mean=counts.reduce((v,n)=>v+pitch(n),0)/counts.length
    const error=n=>counts.reduce((v,x)=>v+Math.abs(x-n),0)
    const [best]=[...counts].sort((a,b)=>error(a)-error(b)||Math.abs(pitch(a)-mean)-Math.abs(pitch(b)-mean))
    assert.equal(best,ordinaryPerFace[level],'Row count at level '+level)
    assert.equal(Math.round((diameters[3]+diameters[4])/2),diameterMm[level],'Row diameter at level '+level)
  }
}

// The first and last discs belong to the hips in both photographs.
// Do not count the foreshortened first disc of the adjoining north run.
// Cross-check the shipped camera ticks against the actual disk centres.
function checkNortheast(xs,centres){
  const {ne0:crop}=JSON.parse(readFileSync(new URL('../src/tile-marks.json',import.meta.url)))
  const {ne0:camera}=JSON.parse(readFileSync(new URL('./survey-cameras.json',import.meta.url)))
  // Horizontal picks on the second, oblique view (Flickr 54197257569).
  // The frame has a different magnification and a different perspective.
  const second=[
    103,111.25,117.75,125.5,133.25,140.88,149.25,157.38,166,174.25,183,191,
    199.75,208.88,216.88,225.62,234.75,243.38,251.6,260.62,269.38,277.6,287.25,296,
    304.9,313.75,322.5,332.4,341.5,350.62,359.75,368.88,376.88,387,396.5,405.62,
    414.5,424.25,433.25,442.62,452,461.12,470.5,480,489.4,498.75,507.62,517
  ]
  const first=[crop.ends[0][0],...crop.marks.filter((_,i)=>!(i%2)),crop.ends[1][0]]
  assert.deepEqual(crop.ends,[[218,505],[2436,558]])
  assert.equal(first.length,second.length)
  assert.equal(xs.length,first.length-2)
  assert.equal(crop.estimated?.length??0,0)
  // A lost or duplicated station produces a double or halved step.
  for(const [row,min,max] of [[first,39,56],[second,5,14]]){
    for(let i=1;i<row.length;i++)assert(row[i]-row[i-1]>=min&&row[i]-row[i-1]<=max)
  }
  const {location,basis,principal,focal}=camera
  let dx=0,dy=0
  for(const [i,x] of xs.entries()){
    const {y,z}=centres.get(x)
    const q=[(z-x)*Math.SQRT1_2,(z+x)*Math.SQRT1_2,y]
    const view=j=>q.reduce((v,t,k)=>v+(t-location[k])*basis[k][j],0)
    const u=principal[0]-focal*view(0)/view(2),v=principal[1]+focal*view(1)/view(2)
    assert(Math.abs(crop.model[2*i]-u)<.51&&Math.abs(crop.model[2*i+1]-v)<.51)
    dx+=Math.abs(crop.marks[2*i]-u)
    dy+=Math.abs(crop.marks[2*i+1]-v)
  }
  assert(dx/xs.length<6&&dy/xs.length<5)
}

function checkPhotos(){
  checkInference()
  const plates=JSON.parse(readFileSync(new URL('../src/tile-marks.json',import.meta.url)))
  for(const [sector,levels] of Object.entries(shoulders))for(const [level,fit] of levels.entries()){
    if(!fit || (sector==='NW' && level<3))continue
    const id=({S:'so',N:'no',E:'ea',W:'we'}[sector]??sector.toLowerCase())+level
    const {size,ends,marks,model,observed,estimated=[]}=plates[id]
    for(const suffix of ['real','model']){
      const webp=readFileSync(new URL(`../assets/plates/${id}-${suffix}.webp`,import.meta.url))
      const ext=webp.toString('ascii',12,16)==='VP8X'
      const dimensions=ext?[webp.readUIntLE(24,3)+1,webp.readUIntLE(27,3)+1]
        :[webp.readUInt16LE(26)&16383,webp.readUInt16LE(28)&16383]
      assert.deepEqual(dimensions,size,'Mismatched photo frame '+id)
    }
    assert.equal(model.length,runCount(sector,level)*2,'Wrong number of model ticks '+id)
    for(let i=0;i<model.length;i+=2){
      assert(model[i]>(i?model[i-2]:0) && model[i]<size[0],'Unordered projected marks '+id)
      assert(model[i+1]>=0 && model[i+1]<size[1],'Off-frame projection '+id)
    }
    if(id==='sw0'){
      assert.equal(marks,undefined,'Do not label the obscured southwest porch')
      continue
    }
    assert.equal(observed,readings[sector][0][level],'Photo count '+id)
    assert.equal(marks.length,observed*2,'Wrong number of ticks '+id)
    for(let i=0;i<marks.length;i+=2){
      assert(marks[i]>(i?marks[i-2]:ends[0][0]) && marks[i]<ends[1][0],'Unordered marks '+id)
      assert(marks[i+1]>=0 && marks[i+1]<size[1],'Off-frame mark '+id)
    }
    for(const x of estimated)assert(marks.some((u,i)=>i%2===0 && u===x),'Missing estimated point '+id)
  }
}

// Exercise the CPU attachment on real primitives. Reconstruct station IDs
// independently from the fan centres, in particular after mesh packing.
function checkSeals(points,index,uv,centres,hip,far){
  const g=new BufferGeometry()
  g.setIndex(new BufferAttribute(index,1))
  g.setAttribute('position',new BufferAttribute(points,3))
  fitDrips(g,far?43:{name:'trim'})
  const chart=g.attributes.dripFace
  if(hip){
    assert(!chart,'A hip cap cannot receive an ordinary station')
    return
  }
  assert(chart&&!chart.normalized&&chart.itemSize===1)
  const slots=[...centres].sort(([x],[y])=>x-y)
  const order=new Map(slots.map(([x],i)=>[x,i]))
  const fan=far?9:17
  assert.equal(chart.count,slots.length*fan)
  for(let j=0;j<index.length;j+=3){
    const tri=[index[j],index[j+1],index[j+2]]
    const c=tri.find(i=>order.has(points[3*i]))
    assert(c!==undefined)
    const station=order.get(points[c*3])
    for(const v of tri){
      assert.equal(Math.floor(v/fan),station,'Reordered seal vertex')
      const inset=Math.hypot(uv[2*v]-.5,uv[2*v+1]-.5)<=.108
      assert.equal(inset,slots[station][1].inset,'Recess crosses the chart seam')
    }
  }
  return (key,level)=>{
    const side=bearings.indexOf(key)
    for(let i=0;i<chart.count;i++){
      const station=Math.floor(i/fan)
      const ref=layout[key+level]?.[station]??'?'
      const word=chart.getX(i)
      assert(word>0)
      assert.equal('?RCrcLU'[((word-1)>>(3*side))&7],ref,key+level+' seal '+(station+1))
    }
  }
}

export function checkEaveRows(doc,attribute,name,drips){
  const checkSeams=checkRoofTiles(doc,attribute,name)
  if(name==='overview.glb'){
    checkPhotos()
    const survey=registerSeals()
    assert.deepEqual(survey.layout,layout)
    assert.deepEqual(survey.guide,guide)
    assert.equal(guide.we3[0].slice(13,22),'RRCRR?RCC')
    for(const [id,n] of [['we3',38],['we4',11],['sw2',5]])assert.equal(guide[id][0][n-1],'?')
    assert.equal(guide.we4[1][10],'?')
    assert.equal(guide.sw2[1][4],'?')
    assert.deepEqual(samePhotoPairs(1),{lag:1,CC:210,RR:23,CR:27,RC:25,total:285,different:52})
    assert.equal(samePhotoPairs(1,2).total,114)
    assert.equal(samePhotoPairs(1,2).different,29)
    for(let d=1;d<=12;d++)assert(samePhotoPairs(d,2).different>0)
    assert.equal(layout.SE2.slice(-12),'RRRRRUCCLLRC')
    assert.equal(layout.S4.toUpperCase(),'C'.repeat(36))
    assert.equal(layout.S3.slice(24,31),'RR?CCRR')
    assert.equal(layout.SW3.slice(30),'RR?C?CRR')
    assert.equal(layout.SW2.slice(0,13),'C??CrC?CC?C?R')
    assert.deepEqual([20,21].map(x=>modelStation('W3',x)),[20,21])
    assert.equal(layout.W3.slice(13,22).toUpperCase(),'RRCRR?RCC')
    assert.deepEqual([5,11,32].map(x=>layout.W2[x-1]),['R','R','R'])
    assert.equal(layout.W4[10],'r')
    assert.equal(layout.S2.slice(4,7),'rRR')
    assert.equal(layout.S2.slice(-4),'rRCC')
    assert.equal(layout.E2.slice(0,3),'cCc')
    console.log('Impressions from photos',survey.photo,'multi-photo positions',survey.overlap)
  }
  const seen=new Set(),hips=new Set(),seals=new Set()
  // A smaller round seal closes the fifth roof's upper roll. Only the
  // outer disc, a metre further along the hip, meets the two drip tiles.
  const sealAt=(x,y,z)=>Math.abs(y-48.521)<.001&&Math.abs(Math.hypot(x,z)-12.445)<.002
  const isInset=(uv,i)=>Math.abs(uv[2*i]-.5)+Math.abs(uv[2*i+1]-.5)<.001
  const centreAt=(uv,i)=>isInset(uv,i)||Math.abs(uv[2*i]%.5-.25)+Math.abs(uv[2*i+1]%.5-.25)<.001
  const levelAt=y=>[12,18,28,37,44,60].findIndex(h=>y<h)
  // Terminal faces are instanced around the tower. The first two levels
  // share one primitive in the overview but retain separate centres.
  const terminals=new Map()
  for(const mesh of doc.meshes)for(const p of mesh.primitives){
    if(doc.materials[p.material].name!=='trim')continue
    const uv=attribute(p.attributes.TEXCOORD_0),points=attribute(p.attributes.POSITION)
    for(let i=0;i<uv.length/2;i++){
      if(!centreAt(uv,i)||isInset(uv,i)||uv[2*i]>.5||uv[2*i+1]<.5)continue
      const c=points.subarray(3*i,3*i+3)
      if(!sealAt(...c))terminals.set(levelAt(c[1]),c)
    }
  }
  assert.equal(terminals.size,6)
  const far=name==='overview.glb'
  const sides=far?8:16
  let total=0
  for(const node of doc.nodes){
    if(node.mesh===undefined)continue
    const mesh=doc.meshes[node.mesh]
    const faces=mesh.primitives.filter(p=>doc.materials[p.material].name==='trim'&&
      (far||/·(瓦当与滴水|脊头筒瓦)$/.test(mesh.name)))
    for(const face of faces){
      const id=node.extensions?.EXT_mesh_gpu_instancing?.attributes.ROTATION
      const rotations=id===undefined?node.rotation:attribute(id)
      const points=attribute(face.attributes.POSITION),index=attribute(face.indices)
      const uv=attribute(face.attributes.TEXCOORD_0)
      const centres=new Map()
      const hip=far?!face.extras.chunk.includes('-rows-'):mesh.name.endsWith('·脊头筒瓦')
      for(let j=0;j<index.length;j+=3){
        const tri=[index[j],index[j+1],index[j+2]]
        const c=tri.find(i=>centreAt(uv,i))
        assert(c!==undefined,'Incorrect UV at tile centre')
        const x=points[3*c],y=points[3*c+1]
        const level=levelAt(y)
        assert.equal(uv[2*c]<.5&&uv[2*c+1]>.5,hip,'Wrong stamp cell')
        const z=points[3*c+2]
        const count=centres.get(x)??{level,n:0,y,z,inset:isInset(uv,c)}
        assert.equal(count.level,level)
        count.n++
        centres.set(x,count)
        for(const k of tri)if(k!==c){
          const radius=Math.hypot(uv[2*k]-uv[2*c],uv[2*k+1]-uv[2*c+1])
          assert(Math.abs(radius-(count.inset ? .09375 : .23))<.001,'Wrong UV radius')
          // The stamp is dished. Measure across its own plane, excluding depth.
          const dx=points[3*k]-x,dz=points[3*k+2]-z
          const span=hip?dx*Math.cos(Math.PI/8)-dz*Math.sin(Math.PI/8):dx
          const mm=2000*Math.hypot(span,points[3*k+1]-y)
          count.mm??=mm
          assert(Math.abs(mm-count.mm)<.05,'Uneven rim')
        }
      }
      const stamps=checkSeals(points,index,uv,centres,hip,far)
      if(hip){
        for(const [x,{level,n,mm,y,z}] of centres){
          const seal=sealAt(x,y,z)&&level===5
          assert.equal(n,16)
          assert(Math.abs(mm-cornerDiameterMm[level]*(seal ? .91 : 1))<.05,'Unexpected corner size')
          for(let j=0;j<rotations.length;j+=4){
            const angle=Math.round(Math.atan2(rotations[j+1],rotations[j+3])*8/Math.PI)
            if(seal)seals.add(angle)
            else hips.add(level+'-'+angle)
          }
        }
        continue
      }
      const xs=[...centres.keys()].sort((a,b)=>a-b)
      const {level}=centres.get(xs[0])
      for(const [i,x] of xs.entries()){
        assert.equal(centres.get(x).n,sides)
      }
      const apron=mesh.primitives.find(p=>doc.materials[p.material].name==='cap2_ceramic42'&&(!far||p.extras.chunk===face.extras.chunk))
      const side=bearings[Math.round(Math.atan2(rotations[1],rotations[3])*8/Math.PI)]
      const socket=!level&&['E','SE','NE'].includes(side)
      const impressions=checkDrips(apron,attribute,xs.length,far,socket)
      // At full detail the valley lip has 48 triangles, each rim has 32.
      // The two end valleys meet the separate (shared) corner pieces.
      if(!far){
        const rim=mesh.primitives.find(p=>doc.materials[p.material].extras.geometryMaterial==='cap2')
        assert.equal(attribute(rim.indices).length/3,xs.length*32+(xs.length+1)*48)
        // Both splayed drip edges must tuck under the rear ring of the
        // same hip. Test in the unrotated slope frame, mirrored about X.
        const lip=attribute(rim.attributes.POSITION),tri=attribute(rim.indices)
        const [x,y,z]=terminals.get(level),a=Math.PI/8
        for(const side of [-1,1]){
          const off=3*(xs.length*32+(xs.length-1+(side+1)/2)*48)
          const seated=tri.subarray(off,off+144).some(k=>{
            const u=side*lip[k*3]-x,v=lip[k*3+1]-y,w=lip[k*3+2]-z
            const depth=u*Math.sin(a)+w*Math.cos(a)
            const across=u*Math.cos(a)-w*Math.sin(a)
            return Math.abs(depth+.05)<.001 && v<0 && across<0 &&
              Math.hypot(across,v)<.93*cornerDiameterMm[level]/2000
          })
          assert(seated,'Open corner at '+node.name+' side '+side)
        }
        const roll=doc.nodes.find(n=>n.name===node.name.replace('瓦当与滴水','筒瓦'))
        const closing=doc.meshes[roll.mesh].primitives.find(p=>doc.materials[p.material].extras.geometryMaterial==='eave')
        const xy=attribute(closing.attributes.POSITION),ix=attribute(closing.indices)
        assert.equal(ix.length,xs.length*6)
        for(let j=0;j<xs.length;j++){
          const edges=Array.from(ix.subarray(j*6,j*6+6),k=>xy[k*3])
          assert(Math.abs((Math.min(...edges)+Math.max(...edges))/2-xs[j])<.0001,'Detached roll')
        }
      }else{
        const group=mesh.primitives.filter(p=>p.extras.chunk===face.extras.chunk)
        assert.equal(group.length,5,'Missing roll, stamp, backing or lip')
      }
      for(let j=0;j<rotations.length;j+=4){
        const sector=Math.round(Math.atan2(rotations[j+1],rotations[j+3])*8/Math.PI)
        const key=bearings[sector]
        assert.equal(xs.length,runCount(key,level),key+' eave '+level)
        stamps(key,level)
        checkSeams(level,key,xs)
        if(level===5)checkFifth(key,xs,centres)
        if(key==='NE'&&level===0)checkNortheast(xs,centres)
        const size=diameterMm[level]
        const fit=shoulders[key]?.[level]
        const pitch=2*Math.tan(Math.PI/8)*eaveRadiusMm[level]/(xs.length+1)
        const mid=Math.floor(xs.length/2)
        if((key==='W'||key==='E')&&level===0){
          const knots=key==='W'?westPorchShiftMm:eastPorchShiftMm
          // Check each span between photo control points of the central bay.
          // Remove the plan flare before comparing bay widths.
          const station=x=>1000*x*eaveRadiusMm[level]/(1000*centres.get(x).z-162)
          for(let i=1;i<knots.length;i++){
            const [a,u]=knots[i-1],[b,v]=knots[i]
            const step=pitch+(v-u)/(b-a)
            for(let k=Math.max(a+1,9);k<=Math.min(b,xs.length-9);k++){
              assert(Math.abs(station(xs[k])-station(xs[k-1])-step)<.1,'Unexpected porch spacing '+key)
            }
          }
        }else assert(Math.abs((xs[mid]-xs[mid-1])*1000-pitch)<.1,'Unexpected pitch')
        for(const [i,x] of xs.entries()){
          const c=centres.get(x)
          assert.equal(c.inset,key===recess.sector&&level===recess.level&&i+1===recess.ordinal)
          assert(Math.abs(c.mm-size)<.05,key+' diameter at '+level)
          if(!fit)assert(Math.abs(x+xs.at(-1-i))<.0001,'Asymmetric unmodified row')
          if(i)assert((x-xs[i-1])*1000>size,'Overlapping tile faces')
        }
        // Undo the local flare using the radius of the cover at the eave.
        if(fit)for(const side of [0,1])for(let k=0;k<2;k++){
          const x=side?xs.at(-k-1):xs[k]
          const advance=[29,26,26,30,13,34][level]*(k===0?1:.54)
          const r=1000*centres.get(x).z-162-advance
          const actual=1000*Math.abs(x)*eaveRadiusMm[level]/r
          const nominal=pitch*((xs.length-1)/2-k)
          assert(Math.abs(nominal-actual-fit[2*side+k])<.05,'Wrong cover position '+key+' '+level)
        }
        const tag=key+'-'+level
        assert(!seen.has(tag),'Duplicate slope '+tag)
        if(far)assert.deepEqual(impressions,drips.get(tag),'Drip layout changed at LOD transition '+tag)
        else drips.set(tag,impressions)
        if(level===2&&(key==='SE'||key==='E')){
          const stamp=key==='SE'?36:4
          assert.equal(impressions[stamp],1)
          assert(impressions[stamp-1]<.5&&impressions[stamp+1]<.5)
        }
        seen.add(tag)
        total+=xs.length
      }
    }
  }
  assert.equal(seals.size,8,'Missing fifth-roof roll seal')
  assert.equal(seen.size,48)
  assert.equal(hips.size,48)
  console.log(name,hips.size,'hip terminals,',seen.size,'slopes and',total,'ordinary tile ends and',total+seen.size,'drips')
}
