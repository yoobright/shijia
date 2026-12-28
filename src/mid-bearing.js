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

export function fitMidBearing(g,m){
  const id=typeof m==='number'?m:m?.name==='timber_wood31'?31:m?.name==='cedar_wood32'?32:m?.name==='puzuoUnder'?133:0
  if((id!==31&&id!==32&&id!==133)||done.has(g))return
  const sid=g.userData.sid
  if(id===32&&!beds[sid])return
  if(!g.boundingBox)g.computeBoundingBox()
  const {min,max}=g.boundingBox
  if(id===133){
    if(min.y<22.78&&max.y>22.79&&max.z>12)meet(g,false,true)
    if(min.y<30.81&&max.y>30.82&&max.z>11)wallJoint(g,true)
    done.add(g)
    return
  }
  const second=id===31?near(min.y,21.272):sid<300
  if(id===31&&(min.z<10||!second&&(!near(min.y,30.034)||min.x>0)))return
  done.add(g)
  const corner=min.x>0,base=second?21.272:30.034
  if(id===31){
    if(second)meet(g,corner,false)
    else wallJoint(g,false)
  }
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
  g.computeBoundingBox()
  g.computeBoundingSphere()
}
