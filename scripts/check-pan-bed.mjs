import assert from 'node:assert/strict'
import {BufferGeometry,BufferAttribute} from 'three'
import {fitRoof,widening,spring,chord,coverRise} from '../src/roof-fit.js'
import {fitPanBed} from '../src/pan-bed.js'
import {seatSlope} from '../src/spire.js'
import {sectors,runCount,lengths} from '../src/eave-grid.js'
import {eaves} from '../src/roof-tiles.js'
import rows from '../src/eave-rows.json' with {type:'json'}

function checkPorch(p,front,side){
  // In the straight central runs the west lip can move almost a full
  // pitch. Its shifted centres and both feet still need a nearby chord.
  const knots=side==='W'?rows.westPorchShiftMm:rows.eastPorchShiftMm
  const n=runCount(side,0),mid=(n-1)/2,pitch=2*Math.tan(Math.PI/8)*front/(n+1)
  const lip=[]
  for(let j=0;j<p.count;j++)if(Math.abs(p.getZ(j)-front)<.0001)lip.push(p.getX(j))
  for(let i=Math.ceil(mid-9);i<mid+9;i++){
    const k=knots.findIndex(([at])=>at>i)
    const [a,u]=knots[k-1],[b,v]=knots[k]
    for(const t of [.25,.5,.75]){
      const shift=u+(v-u)*(i+t-a)/(b-a)
      const x=(i+t-mid)*pitch+shift/1000
      assert(lip.some(s=>Math.abs(s-x)<.069*pitch),'Missing porch sample at '+(i+t))
    }
  }
}

// Use the untouched closure and backing centres as the datum. The coarse
// sleeve has different winding and a repeated seam, so compare point sets.
function checkEnds(doc,attribute,detail){
  const totals=rows.diameterMm.map(()=>[0,0,0])
  const closures=new Map(),sockets=[]
  // Three measured runs have bedding behind the lower semicircle.
  // At 22.5° increments check half-width, drop and advance from the
  // raw back plane in mm. The exposed front rim remains fixed.
  const foot=[[90,0,10],[92,53,28],[99,101,34],[68,98,24],[0,87,22]]
  for(const mesh of doc.meshes){
    const back=new Set(),sleeve=new Set()
    for(const part of mesh.primitives){
      const mat=part.extras?.mat??part.material
      const kind=[35,41,42].indexOf(mat)
      if(kind<0)continue
      const raw=attribute(part.attributes.POSITION)
      const level=eaves.findIndex(f=>raw[1]<f.below)
      const r=rows.diameterMm[level]/2000
      const stride=[4,detail?16:8,detail?34:18][kind]
      const tail=[0,8,detail?54:28][kind]
      const n=(raw.length/3-tail)/(stride+tail)
      const g=new BufferGeometry(),p=new BufferAttribute(raw.slice(),3)
      g.setAttribute('position',p)
      fitRoof(g,detail?mat:doc.materials[part.material])
      if(p.count<(mat===35?4:8)*Math.min(...lengths[level])){ // Fascia or separate hip terminal
        assert.deepEqual(p.array,raw)
        continue
      }
      totals[level][kind]+=n
      if(mat===35)closures.set(mesh,p)
      const ring=mat===41?back:sleeve
      const socket=mat!==35&&!level&&(n===50||n===46||n===51&&Math.abs(raw[3*stride*n]+7.16156)<.0001)
      if(socket&&mat===41)sockets.push(n)
      assert(lengths[level].includes(n),'Unexpected end plate count L'+level+' m'+mat+': '+n)
      assert.equal(p.count,stride*n+tail*(n+1))
      assert.deepEqual(p.array.subarray(3*stride*n),raw.subarray(3*stride*n),'Moved drip seat')
      for(let i=0;i<stride*n;i+=stride){
        const k=i+stride/2
        const cx=(raw[3*i]+raw[3*k])/2,cy=(raw[3*i+1]+raw[3*k+1])/2
        // Packed octagons round the two diagonals independently.
        // Use the unmodified backing extents as the seat datum.
        const centre=d=>{
          const axis=[]
          for(let j=i;j<i+stride;j++)if(raw[3*j+2]<raw[3*i+2]+.03)axis.push(raw[3*j+d])
          return .5*(Math.min(...axis)+Math.max(...axis))
        }
        const a=socket?centre(0):cx,b=socket?centre(1):cy
        for(let j=i;j<i+stride;j++){
          const x=p.getX(j),y=p.getY(j),z=p.getZ(j)
          if(mat===35){
            const rear=raw[3*j+2]<Math.max(raw[3*i+2],raw[3*i+5],raw[3*i+8],raw[3*i+11])-.05
            // Four outer rows on each wing also follow the swept heel.
            // Their full contact is checked against each barrel below.
            if(!rear||(i>=16&&i<4*n-16)){
              assert(Math.abs(z-raw[3*j+2]-(rear?.009:0))<.000005,'Closure run')
              assert(Math.abs(y-raw[3*j+1]-(rear?.012:0))<.000005,'Closure height')
            }
            assert(Math.abs(Math.abs(x-cx)-r)<.00002,'Closure width')
            continue
          }
          // Identify the lip on the raw ring. A flared rear point
          // can itself move 34 mm forward, beyond the old midpoint.
          if(mat===42&&raw[3*j+2]>raw[3*i+2]+.03){
            assert.equal(x,raw[3*j])
            assert.equal(y,raw[3*j+1])
            assert.equal(z,raw[3*j+2])
            continue
          }
          if(socket&&raw[3*j+1]<=b+.00001){
            const dx=raw[3*j]-a,dy=b-raw[3*j+1]
            const [w,h,d]=foot[Math.round(Math.atan2(dy,Math.abs(dx))*8/Math.PI)]
            assert(Math.hypot(x-a-Math.sign(dx)*w/1000,y-b+h/1000,z-raw[3*j+2]-d/1000)<.000003,
              'Porch socket section')
          }else{
            assert.equal(z,raw[3*j+2])
            if(mat===41)assert(Math.abs(Math.hypot(x-cx,y-cy)-r)<.00003,'Backing radius')
          }
          ring.add([x,y,z].join())
        }
      }
    }
    assert.deepEqual(sleeve,back,'Sleeve detached from backing')
  }
  assert.deepEqual(sockets.sort(),[46,50,51])
  for(const [caps,backs,sleeves] of totals)assert(caps>0&&caps===backs&&caps===sleeves)
  return closures
}

// Read actual meshes, including the packed geometry path used on zoom.
export function checkPanBed(doc,attribute,name){
  const detail=name==='yingxian.glb'
  const closures=checkEnds(doc,attribute,detail)
  const seams=new Map()
  let extra=0,levels=0,rolled=0
  for(const mesh of doc.meshes)for(const part of mesh.primitives){
    const surface=doc.materials[part.material].extras?.surface
    if(surface!=='pan'&&surface!=='roll')continue
    const grade=eaves.findIndex(f=>attribute(part.attributes.POSITION)[1]<f.below)
    let perLevel=0
    for(const run of surface==='pan'?lengths[grade]:[0]){
    const g=new BufferGeometry()
    if(run!==rows.ordinaryPerFace[grade])g.userData.panRun=run
    for(const [key,semantic,size] of [['position','POSITION',3],['normal','NORMAL',3],['uv','TEXCOORD_0',2],['color','COLOR_0',4],['tangent','TANGENT',4]]){
      const id=part.attributes[semantic]
      if(id!=null){
        const data=attribute(id).slice()
        g.setAttribute(key,new BufferAttribute(data,size,key==='color'||data instanceof Int16Array))
      }
    }
    g.setIndex(new BufferAttribute(attribute(part.indices),1))
    const old=g.index,mat=part.extras?.mat??part.material
    seatSlope(g,mat)
    const raw=g.attributes.position.array.slice()
    fitRoof(g,mat)
    const at=eaves.findIndex(fit=>raw[1]<fit.below)
    const front=eaves[at].front
    let feet=0,highest=0
    const pos=g.attributes.position
    for(let k=0;k<pos.count;k++){
      const i=k*3
      const move=Math.abs(pos.getX(k)-raw[i])
      const tail=at===0&&Math.abs(raw[i+2]-11.73)<.00001
      if(tail&&surface==='pan')assert.equal(pos.getX(k),Math.fround(raw[i]*11.8675/raw[i+2]))
      else if(at===0&&surface==='roll'){
        const c=chord(g.attributes.normal.getX(k)),d=front-raw[i+2]
        const t=Math.max(0,Math.min(1,(d-.04)/.85))
        const flare=.019*c**3*t*t*(3-2*t)
        const residual=pos.getX(k)-raw[i]-flare
        assert(Math.abs(residual)<widening[at]+.000005)
        if(d>=0)assert(Math.abs(residual-c*widening[at])<.000005,'Broken porch haunch')
      }else assert(move<widening[at]+.000005)
      assert.equal(pos.getZ(k),tail?Math.fround(11.8675):raw[i+2])
      if(tail){
        assert(pos.getY(k)<12.08,'Tile pierced porch wall head')
        if(surface==='pan')assert.equal(pos.getY(k),Math.fround(raw[i+1]-.519*(11.8675-raw[i+2])))
      }

      if(move>widening[at]-.000005)feet++
      highest=Math.max(highest,pos.getY(k)-raw[i+1])
      if(surface==='pan'&&raw[i+2]>front-.1)assert.equal(pos.getY(k),raw[i+1])
    }
    assert.equal(g.index,old)
    if(surface==='roll'){
      assert(mat===39||mat===40)
      if(feet)rolled|=1<<at
      // Register the toe against the unmodified front of each closure.
      // The swept wings may have more than one station past the eave.
      const normals=g.attributes.normal
      const cap=closures.get(mesh),r=rows.diameterMm[at]/2000
      if(!seams.has(mesh))seams.set(mesh,new Set())
      const hits=seams.get(mesh),height=[]
      for(let j=0;j<pos.count;j++){
        const c=chord(normals.getX(j)),x=pos.getX(j),z=pos.getZ(j)
        let toe=false
        if(z>front+.05)for(let k=0;k<cap.count;k+=4){
          const centre=(cap.getX(k)+cap.getX(k+2))/2
          const tip=Math.max(cap.getZ(k),cap.getZ(k+1),cap.getZ(k+2),cap.getZ(k+3))
          if(Math.abs(x-c*r-centre)<.00004&&Math.abs(z-tip)<.00003){
            toe=true
            break
          }
        }
        const foot=Math.abs(c)===1
        // The first courses of the short upper slopes sit on a
        // taller bedding. Check their full arch, including its return
        // to the measured radius. Foot and sleeve are fixed datums.
        const t=Math.max(0,Math.min(1,(front-z-.34)/1.96))
        const haunch=coverRise[at]*(1-t)**2*(1+2*t)*(1-.53*c*c)
        height[j]=Math.sqrt(1-c*c)*r+(foot?(toe?0:-.025):(toe?-.00128:.016+haunch))
        if(!foot||z<front-.001)continue
        for(let k=0;k<cap.count;k++){
          if(Math.abs(x-cap.getX(k))>.00003||Math.abs(z-cap.getZ(k))>.00003)continue
          assert(Math.abs(pos.getY(j)-cap.getY(k))<.0006,'Detached closure edge')
          hits.add(k)
        }
      }
      for(let i=0;i<old.count;i+=3)for(let j=0;j<3;j++){
        const a=old.getX(i+j),b=old.getX(i+(j+1)%3)
        if(Math.abs(pos.getZ(a)-pos.getZ(b))>.0001)continue
        const ca=chord(normals.getX(a)),cb=chord(normals.getX(b))
        const slope=Math.max(0,Math.min(1,(front-pos.getZ(a)-.04)/.85))
        const fan=at===0?.019*slope*slope*(3-2*slope):0
        const delta=(ca-cb)*rows.diameterMm[at]*.0005+fan*(ca**3-cb**3)
        assert(Math.abs(pos.getX(a)-pos.getX(b)-delta)<.00003,'Unequal roll and end')
        const rise=height[a]-height[b]
        assert(Math.abs(pos.getY(a)-pos.getY(b)-rise)<.00003,'Flattened roll crown')
      }
      const first=pos.array.slice()
      fitRoof(g,mat)
      assert.deepEqual(pos.array,first,'Roll widened twice')
      continue
    }
    assert(Math.abs(highest-spring[at])<.00002,'Pan spring')
    assert.equal(mat,34)
    fitPanBed(g,mat)
    const {position:p,normal:n,panBed:bed}=g.attributes
    const level=eaves.findIndex(fit=>p.getY(0)<fit.below)
    levels|=1<<level
    for(const attr of Object.values(g.attributes)){
      assert.equal(attr.count,p.count)
      assert(attr.array.every(Number.isFinite))
    }
    const index=g.index
    fitPanBed(g,{userData:{surface:'pan'}})
    assert.equal(g.index,index)
    // Both paths must retain the source grid and form real channels.
    assert.notEqual(index,old,name+' missing pan profile at level '+level)
    assert(bed.getX(0)>0,name+' missing reference slope')
    const sides=sectors.filter(s=>runCount(s,level)===run)
    const added=sides.length*(index.count-old.count)/3
    perLevel+=added
    extra+=added
    if(level===0)for(const side of sides)if(side==='W'||side==='E')checkPorch(p,front,side)
    for(let j=0;j<index.count;j+=3){
      const a=index.getX(j),b=index.getX(j+1),c=index.getX(j+2)
      const area=(p.getZ(b)-p.getZ(a))*(p.getX(c)-p.getX(a))-
                 (p.getX(b)-p.getX(a))*(p.getZ(c)-p.getZ(a))
      assert(area>0,'Inverted pan or lap')
    }

    // The shoulders enter the roll feet. The centre falls only up-slope
    // of the drip and the roof still meets the unbroken mortar at the hip.
    const pitch=2*Math.tan(Math.PI/8)*front/(run+1)
    let shoulder=0,centre=0,mouth=0
    const phase=new Set()
    for(let j=0;j<p.count;j++){
      const x=p.getX(j),z=p.getZ(j),rise=p.getY(j)-bed.getX(j)
      assert(Math.abs(Math.hypot(n.getX(j),n.getY(j),n.getZ(j))-1)<.001,'Invalid pan normal')
      assert(rise>=-.01601&&rise<=.01301)
      if(Math.abs(x/z-Math.tan(Math.PI/8))<.0001)assert(Math.abs(rise)<.00001)
      if(Math.abs(x)>pitch*1.6)continue
      const bay=x/pitch+(run+1)%2*.5
      if(Math.abs(bay-.5)<.0001)phase.add(Math.round(g.attributes.uv.getY(j)*1e4))
      if(z<front-2.5)continue
      const t=Math.abs(bay-Math.round(bay))
      if(Math.abs(t-.25)<.0001){assert(Math.abs(rise-.013)<.00001);shoulder++}
      if(t>.4999){
        if(z<front-.33){assert(Math.abs(rise+.016)<.00001);centre++}
        if(z>front-.001){assert(Math.abs(rise)<.00001);mouth++}
      }
    }
    assert(shoulder&&centre&&mouth,'Incomplete pan at '+level)
    // A horizontal overlap may never trigger a new mesh subdivision.
    assert.equal(phase.size,level===5?14:9,'Changed slope rings')
    console.log('Pan',level,run,'rings',phase.size,'extra triangles',added)
    }
    assert(perLevel<[37000,25000,25000,24000,23000,22100][grade],'Excess pan triangles at '+grade+' '+perLevel)
  }
  for(const [mesh,cap] of closures)assert.equal(seams.get(mesh)?.size,cap.count,'Missing contact along closure')
  assert.equal(levels,63)
  assert.equal(rolled,63)
  assert(extra<=154560)

  console.log(name,'six pan sections checked, extra triangles on all eight sides',extra)
}
