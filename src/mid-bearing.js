import {BufferAttribute,BufferGeometry} from 'three'
import {carveCrossArm} from './upper-corners.js'

// b2/c2, b3/c3. The lower arm determines where the foot goes, not
// which way to cut the two channels. Local u crosses the diagonal,
// v follows it. Each row is the position of one pair, in metres.
// Li et al. tables 6/8 give the third eave arm width and the combined
// neck + ear height. Slot directions come from the actual upper members.
const wings=[
  // foot, bed, x inward, z outward, centre of transverse, half width
  [.47064,.568762,.405,.403,0,0],
  [.816405,.914526,.779,.778,.78,.0935],
  [1.162167,1.260289,1.154,1.153,1.153,.083]
]
const sideAng=[[.83231,.933,.799,.799,.83,.0935]]
const firstFork=[[.83231,.933,.805,.805,.85,.084]]
export function sideSlots(g,level){
  const first=level===1,second=level===2
  const {position:p,normal:n,tangent:t,uv}=g.attributes
  const base=first?12.531:second?21.272:30.034,r=first?11.5375:second?11.037:10.6585
  const x0=r*(Math.SQRT2-1),s=Math.SQRT1_2
  const patch=new BufferGeometry(),ids=new Map(),points=[],seam=new Set()
  for(let i=0;i<p.count;i++){
    const h=p.getY(i)-base
    if(h<.47||h>1.346)continue
    for(const [foot,bed,inset,out,d,b] of first?firstFork:second?sideAng:wings){
      if(!near(h,foot)&&!near(h,foot+.7*(bed-foot))&&!near(h,bed)&&
         !near(h,bed-.004)&&!near(h,bed+.085))continue
      const x=p.getX(i)-x0,z=p.getZ(i)-r,right=x>0
      const X=(right?(z-x)*s:x)+inset,Z=(right?(z+x)*s:z)-out
      const u=(X+Z)*s,v=(Z-X)*s,a=Math.abs(u),q=Math.abs(v)
      const low=near(h,foot),ear=near(h,bed-.004)||near(h,bed+.085)
      const W=first?.14765:second?.145:.1465,D=first?.13975:second?.1315:.14
      if(Math.abs(a-(low?.105:W))>.001&&!(ear&&Math.abs(a-(first?.0935:second?.0895:.08025))<.001))continue
      if(Math.abs(q-(low?.095:D))>.001&&!(ear&&Math.abs(q-(first?.084:second?.085:.083))<.001))continue
      let A=X-inset,B=Z+out
      if(first){
        // #13: a third diagonal continues between the transverse
        // and projecting arms. Retain only the two clear corners.
        // The foot stays centred on the second diagonal. Offset
        // the top to match the 192 x 168 mm crossing above it.
        if(ear&&(u*v<0||g.userData.sid===158))seam.add(i)
        A=-(low?.805:.804)+Math.sign(u)*(low?.105:a>.11?W:.096)
        B=(low?out:d)+Math.sign(v)*(low?.095:q>.11?D:b)
      }else if(second){
        // The 170 mm side ang and 187 mm transverse cross square.
        // Turn the sole with the body, including its separate cap.
        A=-.795+Math.sign(u)*(low?.105:a>.11?W:.085)
        B=d+Math.sign(v)*(low?.095:q>.11?D:b)
      }else if(!low){
        if(near(h,bed+.085))p.setY(i,base+foot+.7*(bed-foot)+.1075)
        const edge=Math.sign(u)*(a>.11?W:.08025)
        if(b){
          // Both shoulders parallel the crossing. Leave the foot on
          // its old diagonal. The outer edges belong to the same cut.
          B=d+Math.sign(v)*(q>.11?D:b)
          A=edge*Math.SQRT2-B-.001
        }else{
          // The first seat is the only one without a transverse.
          // Join like corners at a common station on the diagonal.
          const reach=ear&&q<.11?0:Math.sign(v)*D
          if(!reach)seam.add(i)
          A=(edge-reach)*s-.4045
          B=(edge+reach)*s+.4035
        }
      }
      const xx=x0+(right?(B-A)*s:A),zz=r+(right?(B+A)*s:B)
      ids.set(i,points.length/3)
      points.push(xx,p.getY(i),zz)
      p.setXYZ(i,xx,p.getY(i),zz)
    }
  }
  if(!ids.size)return
  const indices=[],ix=g.index.array
  for(let j=0;j<ix.length;j+=3){
    const a=ix[j],b=ix[j+1],c=ix[j+2]
    if(ids.has(a)&&ids.has(b)&&ids.has(c)&&!(seam.has(a)&&seam.has(b)&&seam.has(c)))
      indices.push(ids.get(a),ids.get(b),ids.get(c))
  }
  drop(g,seam)
  if(!n)return
  patch.setAttribute('position',new BufferAttribute(new Float32Array(points),3))
  patch.setIndex(indices)
  patch.computeVertexNormals()
  if(t&&uv){
    const tex=new BufferAttribute(new Float32Array(ids.size*2),2)
    for(const [i,j] of ids)tex.setXY(j,uv.getX(i),uv.getY(i))
    patch.setAttribute('uv',tex)
    patch.computeTangents()
  }
  for(const [i,j] of ids){
    const normal=patch.attributes.normal,tan=patch.attributes.tangent
    if(first&&seam.has(i))continue
    n.setXYZ(i,normal.getX(j),normal.getY(j),normal.getZ(j))
    if(tan)t.setXYZW(i,tan.getX(j),tan.getY(j),tan.getZ(j),tan.getW(j))
  }
}

// Dimensions here are in metres in the two existing eave assemblies.
// c2/e2: the long arms above the column and the wing meet under a single
// bearing. Their old tips overlapped 140 mm and their two 290 mm blocks
// overlapped 200 mm. Fit both rolls to the midpoint, retaining one block
// with its original grain and its separately batched underside.
const join=(3.0265+2.886675)/2
const near=(a,b)=>Math.abs(a-b)<.00001
const done=new WeakSet()

function meet(g,corner,cap){
  const p=g.attributes.position,remove=new Set()
  for(let i=0;i<p.count;i++){
    const h=p.getY(i)-21.272
    if(h<1.2699||h>1.7111)continue
    const x=p.getX(i),z=p.getZ(i)
    // The neighbouring octant supplies the post assembly on the right.
    const skew=x>5.9
    const u=skew?(z-x)*Math.SQRT1_2:Math.abs(x)
    if(u<2.69||u>3.22)continue
    const v=Math.abs((skew?(z+x)*Math.SQRT1_2:z)-11.867)
    let dx=0
    if((corner||cap)&&h>=1.5199&&h<=1.6901&&
       (near(Math.abs(u-3.011675),.145)||near(Math.abs(u-3.011675),.105))&&
       (near(v,.1315)||near(v,.085)||near(v,.095))){
      remove.add(i)
    }else if(!corner&&!skew&&h>=1.5159&&
       ((near(Math.abs(u-2.9215),.145)&&(near(v,.1315)||near(v,.085)))||
       (near(Math.abs(u-2.9215),.105)&&near(v,.095)))){
      dx=join-2.9215
    }else if(!cap){
      // Carry the full curved profile with each end. Leave a millimetre
      // of clearance so the two vertical end-grain faces never coincide.
      if(corner&&near(v,.0985)&&u>2.8866&&h<1.5261)dx=join+.0005-2.886675
      if(!corner&&near(v,.085)&&u<3.0266&&h<1.5181)dx=join-.0005-3.0265
    }
    if(!dx)continue
    if(skew){p.setX(i,x-dx*Math.SQRT1_2);p.setZ(i,z+dx*Math.SQRT1_2)}
    else p.setX(i,x+Math.sign(x)*dx)
  }
  drop(g,remove)
}

// e3 and c3, flanking the central bay: one small block sits directly
// over the seam. Preserve the two curved arms below it. Here the ends
// were 114 mm *apart*. The post's cross-arm is 7.7 mm lower, so plane
// down the upper face of the intermediate arm to take the same sole.
function wallJoint(g,cap){
  const p=g.attributes.position,remove=new Set()
  for(let i=0;i<p.count;i++){
    const h=p.getY(i)-30.034
    if(h<.5365||h>.9636)continue
    const x=p.getX(i),u=Math.abs(x),v=p.getZ(i)-10.6585
    if(u<.7094||u>1.3836||Math.abs(v)>.1401)continue
    if(!cap&&(near(v,-.0805)||near(v,.0855)||near(v,.108))){
      const inner=u<1.0465
      p.setX(i,x+Math.sign(x)*(inner?.0565:-.0565))
      if(inner&&near(h,.786606))p.setY(i,30.034+.778889)
    }else if(h>.7768){
      const d=Math.abs(v)
      if(!near(d,.095)&&!near(d,.14)&&!near(d,.083))continue
      if(u<1.0465)remove.add(i)
      else p.setX(i,x-Math.sign(x)*.162)
    }
  }
  drop(g,remove)
}

function drop(g,remove){
  if(remove.size){
    const keep=[],ix=g.index.array
    for(let i=0;i<ix.length;i+=3){
      if(!remove.has(ix[i])||!remove.has(ix[i+1])||!remove.has(ix[i+2]))keep.push(ix[i],ix[i+1],ix[i+2])
    }
    g.setIndex(keep)
  }
}

// Restore the flat beds lost when the original curved profiles were
// reduced. Each pair is the old underside and the matching socket in
// the streamed part, relative to the local column plate. For skew arms
// the reduction kept opposite corners of two different profile rings.
const beds={
  233:[[.22499,.2],[.57999,.555],[.584401,.56],[.938794,.914]],
  234:[[.216831,.2],[.256355,.2]],
  235:[[1.298272,1.286],[1.302272,1.29]],
  236:[[.944051,.931],[.948053,.935]],
  338:[[.223748,.2],[.560311,.536562],[.245161,.222],[.573422,.550259]],
  339:[[.215994,.2],[.253554,.2],[.237599,.222],[.274233,.222],
    [1.22321,1.209689],[1.25961,1.209689],[1.220299,1.206779],[1.256699,1.206779]],
  341:[[.239294,.223],[.27756,.223],[.925213,.912526],[.929215,.916526]]
}

// b2/c2 and e3: the bottom of the projecting head is 15 mm above the
// block, despite the transverse arm being at the right height. Keep the
// nose and its end grain, and turn the slanted cut to the new slope.
const length=Math.hypot(.109,.091)
function seatHead({position:p,normal:n,tangent:t},i,base,h,seat){
  if(near(h,seat+.015))p.setY(i,base+seat)
  else if(!near(h,seat+.091))return
  if(!n||Math.abs(n.getY(i)+.82)>.003)return
  const scale=Math.hypot(n.getX(i),n.getZ(i))
  const x=n.getX(i)/scale,z=n.getZ(i)/scale
  n.setXYZ(i,x*.091/length,-.109/length,z*.091/length)
  if(t)t.setXYZ(i,x*.109/length,.091/length,z*.109/length)
}

// Second eave, the six neighbouring dou under the same luohanfang.
// Both sides of a linked arm share a bed. The post stock used to reach
// 21 mm into the rail while the corner's slot height was already right.
// Maintain the measured 210 x 190 foot, a 30 mm neck and 85 mm ears.
// The return wing is in the next octant, in the same geometry.
function railBeds(g){
  const {position:p,normal:n,tangent:t}=g.attributes
  for(let i=0;i<p.count;i++){
    const y=p.getY(i)
    if(y<22.7879||y>22.9831)continue
    const x=p.getX(i),z=p.getZ(i),returning=x>5.0
    const u=returning?(z-x)*Math.SQRT1_2:Math.abs(x)
    const depth=returning?(x+z)*Math.SQRT1_2:z
    const v=depth-11.867,d=Math.abs(v)
    if(d>.13152)continue
    if(near(y,22.794)||near(y,22.798)){
      if(near(d,.0985))p.setY(i,22.790)
      continue
    }
    const post=u<3.2
    const dx=Math.abs(u-(post?(u<2?1.2405:join):4.390675))
    const foot=post?22.788:returning?22.796:22.792
    const oldBed=post?22.898:22.877
    const neck=foot+.70*(oldBed-foot)
    if(near(dx,.105)&&near(d,.095)&&near(y,foot))p.setY(i,22.790)
    else if(near(dx,.145)&&(near(d,.1315)||near(d,.085))){
      if(near(y,neck))p.setY(i,22.847)
      else if(near(y,oldBed)||near(y,oldBed-.004))p.setY(i,22.877)
      else if(near(y,oldBed+.085))p.setY(i,22.962)
      else continue
      if(near(d,.085)){
        const delta=Math.sign(v)*.001
        if(returning)p.setXYZ(i,x+delta*Math.SQRT1_2,p.getY(i),z+delta*Math.SQRT1_2)
        else p.setZ(i,z+delta)
      }
    }else continue
    // The bevel shrank in height. Apply inverse scale to its normal
    // and the direct scale to its grain tangent.
    if(!n||n.getY(i)>-.01||n.getY(i)<-.99)continue
    const scale=.057/(neck-foot)
    function stretch(a,s){
      const x=a.getX(i),y=a.getY(i)*s,z=a.getZ(i),r=1/Math.hypot(x,y,z)
      a.setXYZ(i,x*r,y*r,z*r)
    }
    stretch(n,1/scale)
    if(t)stretch(t,scale)
  }
}

export function fitMidBearing(g,m){
  const id=typeof m==='number'?m:m?.name==='timber_wood31'?31:m?.name==='cedar_wood32'?32:m?.name==='puzuoUnder'?133:0
  if((id!==31&&id!==32&&id!==133)||done.has(g))return
  const sid=g.userData.sid
  if(id===32&&sid!=null&&!beds[sid])return
  if(!g.boundingBox)g.computeBoundingBox()
  const {min,max}=g.boundingBox
  if(id===32&&sid==null&&!near(min.y,21.495)&&!near(min.y,30.257))return
  if(id===133){
    if(min.y<22.78&&max.y>22.79&&max.z>12){meet(g,false,true);sideSlots(g,2);railBeds(g)}
    if(min.y<30.81&&max.y>30.82&&max.z>11)wallJoint(g,true)
    done.add(g)
    return
  }
  const second=id===31?near(min.y,21.272):sid<300
  // The front of each wall arm was extended to +108 mm to cover
  // the sole. Cut back the inner cheek by the same amount, only
  // where the next member is an arm (not the narrower wall rail).
  if(id===31&&min.x<0&&min.z>9.9&&(second||near(min.y,30.034)||near(min.y,38.745))){
    const fourth=near(min.y,38.745),r=second?11.037:fourth?10.2255:10.6585
    const p=g.attributes.position
    for(let i=0;i<p.count;i++){
      if(!near(p.getZ(i)-r,second?.085:.083))continue
      const h=p.getY(i)-min.y
      if(h>.19&&(h<.66||(second&&h>.909&&h<1&&Math.abs(p.getX(i))<.67)))p.setZ(i,r+.108)
    }
    if(fourth){done.add(g);return}
  }
  if(id===31&&min.x>2.69&&min.z>9.85&&near(min.y,30.034)){
    sideSlots(g,3)
    done.add(g)
    g.computeBoundingBox()
    g.computeBoundingSphere()
    return
  }
  if(id===31&&(min.z<10||!second&&(!near(min.y,30.034)||min.x>0)))return
  done.add(g)
  const corner=min.x>0,base=second?21.272:30.034
  if(id===31){
    if(second){meet(g,corner,false);railBeds(g)}
    else wallJoint(g,false)
  }
  if(id===31&&corner&&second)sideSlots(g,2)
  const p=g.attributes.position,table=beds[sid]
  for(let i=0;i<p.count;i++){
    const h=p.getY(i)-base
    if(table){
      for(const [before,after] of table)if(near(h,before)){p.setY(i,base+after);break}
    }
    if(id===31&&h>1.2&&h<1.31&&(second||Math.abs(p.getX(i))<.081)){
      seatHead(g.attributes,i,base,h,second?corner?1.201195:1.200637:1.206779)
    }
  }
  if(id===32&&min.x>2.69){
    if(near(min.y,21.495))carveCrossArm(g,11.037,.9235,22.205,.251,.315,.284,.114)
    if(near(min.y,30.257))carveCrossArm(g,10.6585,.8735,30.948526,.244,.314,.262,.098)
  }
  g.computeBoundingBox()
  g.computeBoundingSphere()
}
