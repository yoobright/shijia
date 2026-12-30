// Third to fifth eaves. Dimensions in metres at the intersection
// of two faces. Keep one corner per course; the viewer instances it eight
// times. The plans of a long and a short jump are NOT interchangeable.
import {BufferAttribute,BufferGeometry} from 'three'
import {fitThirdDou} from './third-dou.js'

const c=Math.cos(Math.PI/8),s=Math.sin(Math.PI/8)
const levels=[
  // Xiao, tables 5–7: 255 + 110 per jump, with 30 of straight neck.
  // Li, table 8: 102.5 includes that neck. The 210 mm seat above the
  // sill is an estimate for this hip, not a measured column-head height.
  {r:10.2255,base:38.745,foot:.210,axis:[.5425,.9155],wing:[.450,.815],secondOffset:.06,
    wall:[.572,1.102],width:.178,face:.166,arm:.255,step:.365,
    cut:1.365,edge:39.655,crown:.1025,block:[.2943,.258,.204,.190],flatNeck:.030},
  {r:9.638,base:46.483,foot:.223,axis:[.7654],wing:[.671],
    // The wall bearing follows the lateral seat. Extending it past that
    // seat pinches the upper part of the painted field (east bay, 2020).
    wall:[.666],width:.1723,face:.1626,arm:.2564,step:.3712,
    cut:1.10,edge:47.093,crown:.1077,block:[.2979,.2727,.2067,.1911]}
]

// The X axis of each local timber runs along its grain. Faces must never
// interpolate from a side into one of the six end-grain islands at V>.75.
export function stock(g,{r,width,block,crown,flatNeck},five=false,far=false){
  const x=r*s/c,position=[],uv=[],color=[],indices=[]
  let seed=five?9:0
  function wood([x0,z0],[x1,z1],y,exposure,soft=false){
    const length=Math.hypot(x1-x0,z1-z0),u=(x1-x0)/length,v=(z1-z0)/length
    const start=++seed*.397,band=.195+.34*((seed*13)%17)/16
    const tone=exposure*(1+.09*Math.sin(seed*73.3))
    // Each polygon is planar and convex. Separate normals on cut edges.
    function polygon(points,end=false,soffit=false,gain=1,plane=null){
      const first=position.length/3
      for(let j=0;j<points.length;j++){
        const [d,h,w]=points[j]
        const X=x0+u*d-v*w,Z=z0+v*d+u*w
        position.push(X,y+h,Z)
        const fade=Math.min(1,Math.max(0,Math.hypot(X,Z)-r/c+.05))
        const a=Math.min(251,(points[j][3]??gain)*tone*(soft?.94+.14*fade:.73+.34*fade)*(end?1.08:1)*(h>.20?.80:1)*(soffit&&h<.01?.84:1))
        color.push(a,a*.997,a*.988,255)
        if(soft&&end)uv.push(start+w/2.4,band+(h-.10)*.395)
        else if(end)uv.push(((seed+2)%6+.5)/6+w*.211,.874+(h-.119)*.42)
        else uv.push(start+d/2.4,band+(soffit?w:h-.10+(plane??w))*.395)
        if(j>=2)indices.push(first,first+j-1,first+j)
      }
    }
    return {length,polygon}
  }
  // Two concave cuts meeting at a point on the outward cheek.
  // Keep the flat bed through the socket. Replace the cheek itself so
  // that the bevel turns in the light without a coplanar overlay.
  function carved(polygon,face,w,carving){
    const [hand,centre,span,rise,depth=.016]=carving
    const plane=hand*w/2
    const bevel=[],rim=[]
    const cuts=far?[[-1,0],[-.35,.225],[0,1],[.35,.225],[1,0]]:
      [[-1,0],[-.56,.086],[-.25,.31],[-.085,.61],[0,1],[.085,.61],[.25,.31],[.56,.086],[1,0]]
    for(const [u,f] of cuts){
      const d=centre+u*span
      // Protected wood above the edge is darker than its worn lip.
      rim.push([d,f*rise,plane,1-.36*Math.sqrt(f)])
      bevel.push([d,f*rise-Math.min(.032,f*rise*.72),plane+hand*depth*(1-Math.abs(u))])
    }
    // A fan from the cusp sees both halves of the compound
    // curve. Preserve the same grain coordinates across the carving.
    const j=face.findIndex(q=>q[1]===0)+1
    const fan=(points,gain=1)=>polygon(hand>0?points:[points[0],...points.slice(1).reverse()],false,false,gain,plane)
    const mid=(rim.length-1)/2
    fan([...rim.slice(mid),...face.slice(j),...face.slice(0,j),...rim.slice(0,mid)])
    const end=rim.length-1,base=[centre,0,plane+hand*depth]
    for(let i=0;i<end;i++){
      const edge=[bevel[i],bevel[i+1]]
      if(i+1!==end)edge.push(rim[i+1].slice(0,3))
      if(i!==0)edge.push(rim[i].slice(0,3))
      fan(edge,1.56)
    }
    fan([base,...bevel.slice().reverse()],1.41)
    const floor=[rim[0],rim[end],base]
    polygon(hand>0?floor:floor.reverse(),false,true)
  }
  function cheek(a,b,y,profile,cut,light){
    const {polygon}=wood(a,b,y,light)
    carved(polygon,profile,0,cut)
  }
  // A squared root, horizontal upper bed and rolled underside, or a
  // shallow blade with its top pared away. The blade is a separate timber.
  function timber(a,b,y,w,h,roll,light,tip=null,both=false,carving=null){
    const {length:L,polygon}=wood(a,b,y,light)
    const profile=[]
    if(both){
      profile.push([0,.666*h])
      if(!far)profile.push([roll*.083,.399*h])
      profile.push([roll*.276,.188*h])
      if(!far)profile.push([roll*.59,.047*h])
      profile.push([roll,0])
    }else profile.push([0,0])
    if(tip){
      // The underside is level all the way across the diagonal seat.
      // The cut begins beyond its outer corner. Fan the concave profile
      // from the upper heel, keeping the ramp out of the bearing plane.
      profile.unshift([0,h])
      profile.push([tip[3],0],[L,tip[0]],[L,tip[0]+tip[1]],[L-tip[2],h])
    }else{
      const l=Math.min(roll,.73*L)
      profile.push([L-l,0])
      if(!far)profile.push([L-.59*l,.047*h])
      profile.push([L-.276*l,.188*h])
      if(!far)profile.push([L-.083*l,.399*h])
      profile.push([L,.666*h],[L,h])
    }
    if(!tip)profile.push([0,h])
    const side=j=>profile.map(([d,t])=>[d,t,w*j/2])
    const lo=side(-1),hi=side(1)
    if(carving?.[0]===1)carved(polygon,hi,w,carving)
    else polygon(hi)
    if(carving?.[0]===-1)carved(polygon,lo,w,carving)
    else polygon(tip?[lo[0],...lo.slice(1).reverse()]:[...lo].reverse())
    for(let j=0;j<hi.length;j++){
      const k=(j+1)%hi.length
      // Worn end of the blade and a darker underside at the socket.
      const gain=tip?(j===3?1.49:j===1||j===2?.68:.925):1
      polygon([lo[j],lo[k],hi[k],hi[j]],lo[j][0]===lo[k][0],true,gain)
    }
  }
  // Tapered dou with a straight neck, split ears and an actual bearing
  // surface. Both the axial and oblique blocks end at the next arm.
  function dou(p,dir,y,height,large=false,through=false,hand=0,
    gap=large?.19:width,socket=.17,eccentricity=0,openDiagonal=0,footShift=0){
    const lateral=hand!==0
    // The diagonal seats have longer, shouldered sides in the
    // oblique photographs. Keep the small square purlin blocks separate.
    const firstSeat=lateral&&!five&&y<39.3
    const [W,D,w,d]=large?[.620,.620,.470,.470]:
      firstSeat?[.28,.368,.204,.276]:
      lateral&&!five?[.2943,.358,.204,.2785]:
      lateral?[block[1],.417,block[3],.305]:block
    const {polygon:face}=wood(p,dir,y,large||lateral?234:r>10.6?226:192,large||lateral)
    // Both sockets follow their own crossing. The neck stays on the
    // upper arm and the foot returns towards the supporting arm. Mirror
    // the 45 degree skew, including each of the four cheeks.
    const heel=firstSeat?.042:five?0:-.036
    const polygon=lateral?(pts,...args)=>face(pts.map(([d,h,w])=>
      [d+hand*w-(h===0?heel:0),h,w]),...args):face
    function ring(a,b,h){
      return [[-b,h,-a],[b,h,-a],[b,h,a],[-b,h,a]].map(([q,y,z])=>[q/2,y,z/2])
    }
    function link(a,b){
      for(let j=0;j<4;j++){
        const k=(j+1)%4
        polygon([a[j],b[j],b[k],a[k]],j%2===1)
      }
    }
    const collar=!large&&flatNeck?flatNeck:height*.32
    const low=ring(w,d,0),neck=ring(W,D,height-collar),top=ring(W,D,height)
    if(footShift)for(const point of low)point[2]+=footShift
    // The octagonal array of large blocks retains its original bottom cap.
    if(!openDiagonal){
      if(!large)polygon(low,false,true)
      link(low,neck)
      link(neck,top)
      polygon(top.reverse())
    }
    // Li et al., tables 7–8. The reported 102.5/107.7 mm includes
    // the straight neck. Only the balance rises above the bed.
    const ear=openDiagonal?.085:large?.139:crown?crown-collar:.082
    for(const j of [-1,1])for(const k of through?[-1,1]:[0]){
      // A through joint needs both cheeks in either stream. The
      // open-diagonal case leaves only the corners clear of the arm.
      if(openDiagonal&&j*k!==-openDiagonal)continue
      const offset=k?(D+socket)*k*.25:0
      // Keep both outer arrises at the edges of the neck when an
      // off-centre through member calls for unequal cheeks.
      const inside=eccentricity+j*gap/2
      const band=h=>ring(W/2-j*inside,k?(D-socket)*.5:D,h)
        .map(([d,t,w])=>[d+offset,t,w+j*W/4+inside/2])
      const lid=band(height+ear)
      const bottom=band(height-.002)
      // Two cheeks face directly into the timber in a cross socket.
      for(let a=0;a<4;a++){
        if(!large&&((j===1&&a===0)||(j===-1&&a===2)||(k===1&&a===3)||(k===-1&&a===1)))continue
        const b=(a+1)%4
        polygon([bottom[a],lid[a],lid[b],bottom[b]],a%2===1)
      }
      polygon(lid.reverse())
    }
  }
  function finish(){
    g.setAttribute('position',new BufferAttribute(new Float32Array(position),3))
    g.setAttribute('uv',new BufferAttribute(new Float32Array(uv),2))
    g.setAttribute('color',new BufferAttribute(new Uint8Array(color),4,true))
    g.setIndex(indices)
    g.setAttribute('normal',new BufferAttribute(new Float32Array(position.length),3))
    g.deleteAttribute('tangent')
    g.computeVertexNormals()
    g.computeTangents()
    g.computeBoundingBox()
    g.computeBoundingSphere()
  }
  return {x,wood,timber,dou,cheek,finish}
}

function frame(g,level,arms){
  const {r,base,foot,axis,wing,wall,width,face,arm,step,cut,edge}=level
  const five=axis.length===1
  const {x,timber,dou,finish}=stock(g,level,five,g.userData.sid!=null)
  const axisAt=d=>[x+s*d,r+c*d]
  const blockTop=base+foot
  const start=blockTop+(five?.1346:0),cap=start+step*axis.length
  const top=.255
  // Preserve the existing underside of the purlin support when moving
  // the hip assembly. Only the final blocks bridge to the roof.
  const rise=five?.114:40.073-(cap+top)
  const mid=axis.at(-1)
  if(!arms)dou(axisAt(0),axisAt(1),base,foot,true,true)
  if(arms&&five)timber(axisAt(-.438),axisAt(.438),blockTop,width,.1346,.21,162)
  for(let k=0;k<axis.length;k++){
    const y=start+step*k
    if(arms)timber(axisAt(-.48),axisAt(axis[k]+.117),y,width,arm,.348,188)
    else dou(axisAt(axis[k]),axisAt(2),y+arm,step-arm,false,true,0,
      k===axis.length-1?width+.012:width,face)
  }
  if(!arms){
    const d=cap+top+rise-.001
    timber(axisAt(mid-.227),axisAt(mid+.135),d,.206,five?.20:.055,.093,121)
  }
  if(arms){
    timber(axisAt(-.08),axisAt(mid+.38),cap,width+.012,top,.266,166)
  }else dou(axisAt(mid),axisAt(2),cap+top,rise,false,true,0,.206)

  for(const sign of [-1,1]){
    // t points inwards along one facade, d outwards perpendicular to it.
    // Mirror about the hip, not about either facade's own perpendicular.
    const at=(t,d)=>sign<0?[x-t,r+d]:[x+(t+d)*Math.SQRT1_2,r+(d-t)*Math.SQRT1_2]
    const dz=sign*.0015,seat=level.secondOffset??0
    // wing4: between the first hip and wing seats a cross arm carries
    // a dou under the existing short return. Keep both bearings in the
    // sockets of the first wing and the short return above, respectively.
    if(!five){
      const bed=start+step,head=bed+arm
      if(arms)timber(at(-.225,wing[0]),at(.690,wing[0]),bed,face,head-bed,.148,183,null,false,
        [sign,.225+.18,.196,.113])
      else dou(at(.219,.441),at(1,.441),head,cap+.005+dz-head,false,false,0,face)
    }
    // On five the diagonal sits on a short arm above the large block.
    if(five&&!arms)timber(at(-.065,-.065),at(.343,.343),blockTop,.1726,.1346,.214,173)
    for(let k=0;k<axis.length;k++){
      const y=start+k*step,t=wing[k]
      // At four the first and uppermost arms meet the corner axis.
      // The intervening arm is set in along the facade. Its offset also
      // governs the two plain blocks on the return.
      if(arms){
        const offset=k?seat:0
        timber(at(offset-.065,-.065),at(t+offset+.119,t+.119),y,width,arm,.356,220)
      }else{
        timber(at(0,.018),at(wall[k]+.11,.018),y,face,arm-.003,.30,143)
        dou(at(t+(k?0:seat),t),at(t+1,t),y+arm,step-arm,false,true,sign,face,width*Math.SQRT2)
        const inset=seat*Math.SQRT1_2,centre=k?0:-inset
        dou(at(wall[k],centre),at(2,centre),y+arm-.003,step-arm+.003,false,false,0,
          k+1<axis.length?face:width,.17,0,0,(k?-sign:sign)*inset)
      }
    }
    if(arms){
      const t=wing.at(-1)
      const flat=(.253+level.block[1]/2)*Math.SQRT2+width/2
      timber(at(t-.253,t-.253),at(cut,cut),cap,width,top-.005,0,129,
        // Four photographs show a shallower, thinner nose below
        // the fourth return. The cheeks are pared after the bearing.
        [edge-cap,five?.034:.020,five?.555:.790,flat])
      // The transverse members belong ABOVE the diagonals. A short rear
      // wing, and the longer outer arm passing across the hip line.
      const d=wing.at(-1)
      timber(at(-.964,d),at(five?1.21:1.323,d),cap,face,top-.003,.325,158,null,true,
        // Wing5 (#215) has a much shallower return behind the blade.
        // Preserve the surveyed 162.6 mm transverse and its flat seat.
        five?[sign,.964+.252,.219,.082,.010]:[sign,.964+.34,.382,.092])
      if(!five)timber(at(-.035,.441),at(.975,.441),cap+.005+dz,face,top-.01,.274,126)
    }else{
      const d=wing.at(-1)
      for(const t of [five?.13:.174,five?1.092:1.215]){
        const y=cap+top-.004
        const bed=five?47.58:(t<.2?40.088:40.057)
        // Five has a shallow bearing timber between the block and purlin.
        dou(at(t,d),at(t+1,d),y,bed-y,false,false,0,five?.167:width)
      }
      if(five){
        timber(at(-.291,d),at(1.26,d),47.578+dz,.167,.116,.179,127)
      }else{
        const seat=cap+top-.005+dz
        for(const t of [.082,.865])dou(at(t,.441),at(t+1,.441),seat,40.048-seat)
      }
    }
  }
  finish()
}

// On three, the corner already owns the large block and the three
// oblique arms. Only the two lower wall returns were missing (c3, e3).
// Their end blocks share the beds of the adjoining column assembly.
// Lengths are photo estimates using the 1.16 / 1.84 m arm family.
const third={r:10.6585,base:30.034,width:.166,crown:.1075,block:[.28,.293,.19,.21]}
const beds=[
  // old half-length, new half-length, block underside, next bearing
  [.459,.580,.440325,.536562],
  [.7955,.920,.776888,.873125]
]
function thirdReturns(g){
  const extra=new BufferGeometry()
  const {r,base}=third
  const {x,timber,dou,finish}=stock(extra,third)
  for(const sign of [-1,1]){
    const at=(t,d=0)=>sign<0?[x-t,r+d]:[x+(t+d)*Math.SQRT1_2,r+(d-t)*Math.SQRT1_2]
    let course=.223
    for(const [,end,sole,seat] of beds){
      // Inset the root into the corner, keep the front clear of the
      // wall and leave 2 mm of engagement beneath the end block.
      timber(at(.015,.025),at(end,.025),base+course,.166,sole-course+.002,.257,150)
      dou(at(end-.105),at(2),base+sole,seat-sole,false,false,0,.166,.17,
        seat===beds[0][3]?sign*.025:0)
      course=seat
    }
  }
  finish()
  append(g,extra)
}

export function append(g,extra){
  // Append to the existing eight-way instance, retaining the original
  // split faces, vertex exposure, normalized shorts and grain direction.
  const start=g.attributes.position.count
  for(const [name,a] of Object.entries(g.attributes)){
    const b=extra.attributes[name],size=a.itemSize
    const values=new a.array.constructor((start+b.count)*size)
    const joined=new BufferAttribute(values,size,a.normalized)
    if(a.isInterleavedBufferAttribute){
      for(let i=0;i<start;i++)for(let k=0;k<size;k++)
        values[i*size+k]=a.array[i*a.data.stride+a.offset+k]
    }else values.set(a.array)
    for(let i=0;i<b.count;i++)for(let k=0;k<size;k++)
      joined.setComponent(start+i,k,b.getComponent(i,k))
    g.setAttribute(name,joined)
  }
  g.setIndex([...g.index.array,...Array.from(extra.index.array,i=>i+start)])
  g.computeBoundingBox()
  g.computeBoundingSphere()
}

// Continue the neighbouring wall arms towards the corner only. Translate
// the whole rolled end and its small dou, including the separately batched
// bottom cap. Leave the large block, centre bay and projecting arms alone.
function thirdEnds(g){
  const {position:p}=g.attributes
  for(let i=0;i<p.count;i++){
    const x=p.getX(i),t=Math.abs(x)-1.899,y=p.getY(i)-third.base,z=p.getZ(i)-third.r
    if(t<.17||t>.838||y<.1999||y>.959||Math.abs(z)>.141)continue
    const face=Math.abs(z-.0855)<.0001||Math.abs(z+.0805)<.0001
    const j=face?+(t>.51):+(y>.622)
    const [old,end,sole]=beds[j]
    if(!face&&(y<sole-.0001||t<old-.252))continue
    p.setX(i,x+Math.sign(x)*(end-old))
  }
  g.computeBoundingBox()
  g.computeBoundingSphere()
}

const fitted=new WeakSet()
const materialIds={timber_wood31:31,cedar_wood32:32,puzuoUnder:133,red:23}
export function fitUpperCorners(g,m){
  const id=typeof m==='number'?m:materialIds[m?.name]
  // Cut back the two protruding square ends of the fourth-course
  // bearing board. The through part under the corner post is unchanged.
  if(id===23){
    if(fitted.has(g))return
    fitted.add(g)
    if(!g.boundingBox)g.computeBoundingBox()
    if(Math.abs(g.boundingBox.min.y-38.575)>.0001||g.attributes.position.count!==84)return
    const p=g.attributes.position
    for(let i=0;i<p.count;i++){
      const z=p.getZ(i),dx=z-levels[0].r-.182
      if(dx>.01){
        const u=p.getX(i),k=Math.abs(u)-levels[0].r*s/c
        p.setX(i,Math.sign(u)*(levels[0].r*s/c+(k>.5?.532:k>.16?.551:-.04)))
        p.setZ(i,levels[0].r+(k>.5?.249:.295))
      }
    }
    g.computeVertexNormals()
    if(g.hasAttribute('uv'))g.computeTangents()
    g.computeBoundingBox()
    g.computeBoundingSphere()
    return
  }
  if((id!==31&&id!==32&&id!==133)||fitted.has(g))return
  fitted.add(g)
  if(!g.boundingBox)g.computeBoundingBox()
  const {min,max}=g.boundingBox
  if(id===31&&Math.abs(min.y-third.base)<.0001&&min.z>10){
    fitThirdDou(g,m)
    if(min.x>2.69)thirdReturns(g)
    else if(min.x<0)thirdEnds(g)
    return
  }
  if(id===133&&min.y<third.base+.44&&max.y>third.base+.77&&min.x<0&&max.z>third.r)
    thirdEnds(g)
  if(max.y<38.74)return
  if(id===133){
    // In the overview the underside primitive spans the entire storey.
    // Keep the large block's bottom and the other bays and balconies.
    const indices=g.index.array,p=g.attributes.position,keep=[]
    for(let i=0;i<indices.length;i+=3){
      const j=indices[i],x=p.getX(j),y=p.getY(j),z=p.getZ(j)
      if(x>3&&((y>38.75&&y<40.3&&z>9.7)||(y>46.49&&y<47.78&&z>9)))continue
      keep.push(indices[i],indices[i+1],indices[i+2])
    }
    // The separate cap on the large block remains in this material.
    if(keep.length<indices.length)g.setIndex(keep)
    return
  }
  if(min.x<3||min.z<8.90)return
  for(const level of levels){
    // Select by the original GLB height, before fitting the new seat.
    const bottom=level.base+(id===31?0:.223+(level.axis.length===1?.1346:0))
    if(Math.abs(min.y-bottom)<.0001)frame(g,level,id===32)
  }
}

// E1 (#13), E2/C2 (#217, #74), B3/E3 (#56, #88). Local coordinates
// along the fascia, measured from the corner. The cusp comes from
// the photographs; the existing cross sections govern both sockets.
// Replace only the outward cheek, tracing the actual rolled ends of
// this LOD. The opposite face, bottom and all bearing blocks stay put.
export function carveCrossArm(g,r,d,base,height,t,span,rise){
  const p=g.attributes.position,ix=g.index.array
  const far=g.userData.sid!=null,patch=new BufferGeometry()
  const {x,cheek,finish}=stock(patch,{r},false,far),removed=new Set()
  for(const hand of [-1,1]){
    const y=base+hand*.002
    const at=u=>hand<0?[x-u,r+d]:[x+(u+d)*Math.SQRT1_2,r+(d-u)*Math.SQRT1_2]
    const points=new Map(),cut=[]
    for(let i=0;i<p.count;i++){
      const h=p.getY(i)-y
      if(h<-.00001||h>height+.00001)continue
      const a=p.getX(i)-x,b=p.getZ(i)-r
      if(Math.abs((hand<0?b:(a+b)*Math.SQRT1_2)-d)>.00001)continue
      points.set(i,[hand<0?-a:(a-b)*Math.SQRT1_2,Math.abs(h)<.00001?0:h,0])
    }
    // The oblique wing splits individual facet normals, so one
    // position may occur in several UV islands in the source.
    const profile=new Map()
    for(let i=0;i<ix.length;i+=3){
      if(!points.has(ix[i])||!points.has(ix[i+1])||!points.has(ix[i+2]))continue
      cut.push(i)
      for(let k=i;k<i+3;k++){
        const q=points.get(ix[k])
        profile.set(Math.round(q[0]*1e4)+Math.round(q[1]*1e4)*1e5,q)
      }
    }
    if(profile.size!==cut.length+2||!cut.length)continue
    const ring=[...profile.values()]
    const angle=([u,h])=>Math.atan2(h-height/2,u-t)
    ring.sort((a,b)=>angle(a)-angle(b))
    const bed=ring.filter(q=>!q[1])
    if(bed.length!==2||bed[0][0]>=t-span||bed[1][0]<=t+span)continue
    for(const i of cut)removed.add(i)
    cheek(at(0),at(1),y,ring,[hand,t,span,rise,.014],185)
  }
  if(!removed.size)return
  const keep=[]
  for(let i=0;i<ix.length;i+=3)if(!removed.has(i))keep.push(ix[i],ix[i+1],ix[i+2])
  g.setIndex(keep)
  finish()
  append(g,patch)
}
