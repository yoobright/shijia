import {finishTimber} from './timber-frame.js'
// Second eave. Coordinates in the plane of each of the two adjacent
// fronts. The far end of each transverse arm crosses the corner axis.
import {BufferAttribute,BufferGeometry} from 'three'
import {remove,replaceStock} from './paired-seats.js'

import {fitReturnSeats} from './return-seats.js'
import stock from './corner-stock.json' with {type:'json'}

const done=new WeakSet()
const {rings,access}=stock
const angle=Math.PI/8,slope=.44523,cos=1/Math.hypot(1,slope)
function finish(positions,uv,colors,index){
  const patch=new BufferGeometry()
  patch.setAttribute('position',new BufferAttribute(new Float32Array(positions),3))
  patch.setAttribute('uv',new BufferAttribute(new Float32Array(uv),2))
  const rgb=colors?new Uint8Array(colors):new Uint8Array(positions.length/3*4).fill(255)
  patch.setAttribute('color',new BufferAttribute(rgb,4,true))
  patch.setIndex(index)
  finishTimber(patch)
  return patch
}
// Use the same roll in the two representations. Its lower flat must
// extend at least as far as the outer corners of the four-way housing.
// The centre of the arm straddles the tongue of the projecting head.
const seatLine=1.804258,seatRise=1.201195

// Cosine-weighted sky visibility sampled on the finished joints.
function contact(g,encoded,earth=false){
  const a=g.attributes.color
  if(!encoded)return g // unlit template during offline generation
  const field=atob(encoded)
  if(field.length!==a.count)throw Error('bearing light mismatch')
  for(let i=0;i<a.count;i++){
    const sky=field.charCodeAt(i)/255
    const v=earth?.46+.51*sky:.135+.75*sky**1.42
    a.setXYZ(i,v,v*.992,v*.985)
  }
  return g
}

function joinery(arm){
  const positions=[],uv=[],index=[]
  for(const j of [-1,1]){
    const basis=(j+1)*angle
    const X=4.571675088+.795*j*Math.cos(basis)+seatLine*Math.sin(basis)
    const Z=11.037-.795*j*Math.sin(basis)+seatLine*Math.cos(basis)
    const a=basis-(arm?0:Math.PI/2),c=Math.cos(a),s=Math.sin(a)
    const width=arm?.085:.0895,pts=[],sides=[]
    if(arm){
      const half=[[-.4795,.260],[-.4795,.17056],[-.464178,.10816],[-.409084,.04992],
        [-.30346,.01352],[-.1535,0],[-.0895,0],[-.0895,.126]]
      pts.push(...half,...half.map(([x,y])=>[-x,y]).reverse())
      for(let t=1;t<7;t++)sides.push(0,t,t+1,15,14-t,15-t)
      sides.push(0,7,8,0,8,15)
    }else{
      pts.push([-.260,0],[.220,0],[.329,.091],[.329,.252],[.085,.252],
        [.085,.126],[-.085,.126],[-.085,.252],[-.260,.252])
      sides.push(0,1,5,0,5,6,1,2,3,1,3,4,1,4,5,0,6,7,0,7,8)
    }
    function face(corners,plane,ix=[0,1,2,0,2,3]){
      const base=positions.length/3
      for(const [x,y,z] of corners){
        positions.push(X+c*x+s*z,21.272+seatRise+y,Z-s*x+c*z)
        if(plane===2)uv.push((x>0?.77:.23)+.414*z,.80+y*.54)
        else uv.push((arm?.32:.69)+j*.041+x*.49,.26+(plane?z:y)*.56+.11*j)
      }
      for(const i of ix)index.push(base+i)
    }
    for(const k of [-1,1])face(pts.map(([x,y])=>[x,y,width*k]),0,k>0?sides:sides.slice().reverse())
    for(let i=0;i<pts.length;i++){
      const [x,y]=pts[i],[u,v]=pts[(i+1)%pts.length]
      const end=x===u||(!arm&&y!==v)
      face([[x,y,-width],[u,v,-width],[u,v,width],[x,y,width]],end?2:1)
    }
  }
  return contact(finish(positions,uv,null,index),access[arm?'236-crosses':'235-crosses'])
}
function oldCross(x,y,z){
  const h=y-21.272
  if(h<1.2011||h>1.4613||x<3.20||z<11.31)return false
  const side=x>4.571675088
  const t=side?(x-z)*Math.SQRT1_2+4.571675088:4.571675088-x
  const d=(side?(x+z)*Math.SQRT1_2:z)-11.037
  return Math.abs(Math.abs(t-.795)-.0895)<.00001 &&
    (Math.abs(d-1.544258)<.00001||Math.abs(d-2.024258)<.00001||Math.abs(d-2.133258)<.00001)||
    Math.abs(Math.abs(d-seatLine)-.085)<.00001&&t>.3154&&t<1.2746
}

function storey(first){
  const r=first?11.5375:11.037,u0=r*Math.tan(angle),h0=first?12.531:21.272
  const stock=[]
  function block(j,u,v,foot,bed,settings={}){
    // X across the mortise, Z parallel to it. In this frame the two
    // angles with the facades are 0 and 45 degrees, not both 22.5.
    const a=j===0?angle:(j+1)*angle
    const x=u0+u*Math.cos(a)+v*Math.sin(a),z=r-u*Math.sin(a)+v*Math.cos(a)
    stock.push({x,z,foot,bed,axis:a,...settings})
  }
  if(!first)for(const j of [-1,1]){
    // All three seats bear on the same 187 mm short arm. The second
    // arm is 197 mm thick. The far seat already crossed onto the return.
    const cross=(t,T,d,foot,bed)=>block(j,t*j,.830,foot,bed,
      {lip:t>1?j:0,across:true,width:.263,length:.290,sole:.187,depth:.210,gap:.197,
        old:[T*j,d,1.182,T<0?1.288:1.286]})
    const foot=1.184+.002*j,bed=1.288+.002*j
    cross(-.782,-.79549513,.82802204,foot,bed)
    cross(.211,.211,.830,foot,bed)
    cross(1.207,1.213,.830,foot,bed)
  }
  // Wang 1531, 1515 and 1523/1507. Both lower faces follow the timber,
  // stopping before the planed nose. Shift the foot back from the head.
  function inclined(j,u,old,newStation,d1,h1,d2,h2,width){
    const low=d=>h1+(d1-d)*slope+.274
    const high=d=>h2+(d2-d)*slope
    block(j,u,newStation,low(newStation),high(newStation),
      {sole:width,depth:.190*cos,width:first?.2953:.290,length:(first?.2795:.263)*cos,
        gap:first?(newStation>1.8?.199:.187):j?.170:newStation>1.8?.185:.179,
        pitch:slope,back:.0344,old:[u,old,low(old)-.002,high(old)]})
  }
  if(first){
    inclined(0,0,1.44546,1.44546,1.830,.526,2.328,.667,.187)
    inclined(0,0,1.988195,1.988195,2.328,.667,2.715,.872,.187)
  }else{
    inclined(0,0,1.478073,1.3875,1.785,.526,2.292,.663,.179)
    inclined(0,0,2.046562,1.9375,2.292,.663,2.718,.835,.179)
    for(const j of [-1,1])inclined(j,j*.795,1.224,1.224,1.629,.532,2.102,.671,.170)

    // The upper side ang supports both the transverse arm and a
    // projecting tie. Move the mouth, not the angled foot, to the crossing.
    for(const j of [-1,1]){
      const foot=d=>.671+.274+(2.102-d)*slope
      block(j,j*.795,1.804258,foot(1.804258),1.201195,
        {sole:.170,depth:.190*cos,gap:.179,cross:.170,footPitch:slope,back:.048258,
          old:[j*.795,1.756,foot(1.756)-.002,1.201195]})
    }
  }
  // The former boxes had a separate bottom cap and ear pieces. Match their
  // actual five ring elevations on both LODs, regardless of vertex order.
  const old=stock.map(({axis:a,old:[u,v,foot,bed]})=>[
    u0+u*Math.cos(a)+v*Math.sin(a), r-u*Math.sin(a)+v*Math.cos(a),
    [foot,.3*foot+.7*bed,bed,bed-.004,bed+.085]
  ])
  function obsolete(x,y,z){
    const h=y-h0
    if(h<.934||h>1.69||x<u0-1.5||z<r-.5)return false
    for(const [X,Z,levels] of old){
      if((x-X)**2+(z-Z)**2>.205**2)continue
      for(const H of levels)if(Math.abs(h-H)<.00001)return true
    }
    return false
  }

  function make(far){
    const positions=[],colors=[],uv=[],index=[]
    for(const [id,b] of stock.entries()){
      const {axis,across=false,foot,bed,pitch=0,back=0,gap,depth,sole,width=.290,length=.263}=b
      const a=axis+(across?Math.PI/2:0),c=Math.cos(a),s=Math.sin(a)
      const w=width/2,d=length/2,u=sole/2,v=depth/2,k=gap/2
      const h=bed-foot
      const start=.22+.55*((id*.61803+.13)%1),band=.14+.44*((id*.4852)%1)
      const tone=across?154:181
      function face(corners,plane,light=1,ix){
        const base=positions.length/3
        for(const [x,y,z] of corners){
          positions.push(b.x+x*c+z*s,h0+bed+y-pitch*z,b.z-x*s+z*c)
          const shade=tone*light*(1-.13*Math.sin(55*z+14*x+id))*(y>0?.89:1)
          colors.push(shade,shade*.998,shade*.99,255)
          if(plane===2)uv.push(((id+(z>0?3:0))%6+.5)/6+x*.388,.880+y*.454)
          else uv.push(start+z/2.15,band+(plane===1?x:y)*.59)
        }
        if(ix)for(const i of ix)index.push(base+i)
        else for(let i=2;i<corners.length;i++)index.push(base,base+i-1,base+i)
      }
      // One solid from the sole through the flaring body and both ears.
      // The two upright faces are continuous, including across the socket.
      const ring=[[-1,-1],[1,-1],[1,1],[-1,1]]
      const bottom=ring.map(([i,j])=>{
        const z=j*v-back
        return [u*i,-h-((b.footPitch??pitch)-pitch)*z,z]
      })
      const neck=ring.map(([i,j])=>[w*i,-.030,j*d])
      face(bottom,1,.66)
      for(let i=0;i<4;i++){
        const j=(i+1)%4
        face([bottom[i],neck[i],neck[j],bottom[j]],i%2?0:2,.90)
      }
      const zface=[0,1,2,0,2,3,0,3,4,0,4,7,7,4,5,7,5,6]
      // The far block catches the first roll of the long arm. The
      // reduced mesh retains a longer flat. Follow each actual underside.
      const roll=b.lip&&!far?b.lip:0
      const rise=z=>Math.max(0,roll*z-.0815875)*.012272/.1499595
      const e=.085
      for(const j of [-1,1]){
        const Z=d*j
        face([[-w,-.03,Z],[-w,e,Z],[-k,e,Z],[-k,rise(Z),Z],[k,rise(Z),Z],[k,e,Z],[w,e,Z],[w,-.03,Z]],
          2,.93,j<0?zface:zface.slice().reverse())
        const A=w*j,B=k*j
        function side(q,m,g){face(j>0?q:q.reverse(),m,g)}
        if(b.cross){
          // A real second crossing: the transverse linggong intersects
          // the longitudinal shuatou. Four intact corners, one T-free bed.
          const L=.5*b.cross
          face([[A,-.03,-d],[A,e,-d],[A,e,-L],[A,0,-L],[A,0,L],[A,e,L],[A,e,d],[A,-.03,d]],
            0,.98,j>0?zface:zface.slice().reverse())
          for(const h of [-1,1]){
            const lo=h<0?-d:L,hi=h<0?-L:d
            side([[B,e,lo],[B,0,lo],[B,0,hi],[B,e,hi]],0,.68)
            side([[A,e,lo],[B,e,lo],[B,e,hi],[A,e,hi]],1,.88)
            const r=[[B,0,h*L],[B,e,h*L],[A,e,h*L],[A,0,h*L]]
            face(h===j?r:r.reverse(),2,.68)
          }
          continue
        }
        side([[A,-.03,-d],[A,e,-d],[A,e,d],[A,-.03,d]],0,1.)
        const rim=[[B,e,-d],[B,rise(-d),-d]]
        if(roll)rim.push([B,0,roll*.0815875])
        side([...rim,[B,rise(d),d],[B,e,d]],0,.66)
        side([[A,e,-d],[B,e,-d],[B,e,d],[A,e,d]],1,.88)
      }
      if(b.cross){
        const L=.5*b.cross
        face([[-k,0,-d],[-k,0,-L],[-w,0,-L],[-w,0,L],[-k,0,L],[-k,0,d],
          [k,0,d],[k,0,L],[w,0,L],[w,0,-L],[k,0,-L],[k,0,-d]],1,.57,
          [0,1,10,0,10,11,1,2,3,1,3,4,1,4,7,1,7,10,4,5,6,4,6,7,7,8,9,7,9,10])
        continue
      }
      const stops=roll?[-d,roll*.0815875,d]:[-d,d]
      for(let i=1;i<stops.length;i++){
        const lo=stops[i-1],hi=stops[i]
        face([[-k,rise(lo),lo],[-k,rise(hi),hi],[k,rise(hi),hi],[k,rise(lo),lo]],1,.57)
      }
    }
    return finish(positions,uv,colors,index)
  }
  const patches=[]
  return {obsolete,stock:far=>patches[far]??=make(far)}
}
const first=storey(true),second=storey(false)
// The current purlins meet at a mitre. The replacement follows
// the same bearing facets on both representations. See scripts/carve-corner.py.
const c=Math.cos(angle),s=Math.sin(angle)
function oldCrown(x,y,z,arm){
  const h=y-21.272
  if(h<1.3043||h>1.753||x<3.20||z<11.26)return false
  const u=Math.abs(x*c-z*s),d=x*s+z*c-11.946362715
  if(arm)return u<.550&&d>1.695&&d<2.122&&h<1.5535
  if(u<.146&&d>1.915&&d<2.179&&h>1.405)return true
  if(u>.233&&u<.603&&d>1.642&&d<1.997&&h>1.551)return true
  const t=u*c-d*s,v=u*s+d*c
  return h>1.459&&t>.275&&t<1.315&&v>1.659&&v<1.95
}

function crown(material,west=false){
  const positions=[],uv=[],index=[]
  const part=stock.profiles
  function piece(id,hand,a,b){
    // Templates in the right handed transverse, outwards, up frame.
    // Conversion to Three.js swaps the last two axes.
    const [points,faces]=west?stock.west[0]:part[id]
    const pad=id>=7
    const tag=2*id+hand
    let low=Infinity,high=-Infinity,left=Infinity,right=-Infinity
    for(let i=0;i<points.length;i+=3){
      const u=a*points[i+1]-b*points[i]
      left=Math.min(left,u);right=Math.max(right,u)
      low=Math.min(low,points[i+2]);high=Math.max(high,points[i+2])
    }
    const mid=(left+right)*.5,y=(low+high)*.5
    const key=(tag*.381966)%1,band=pad?.47:id===1?.57:.32
    const cell=(tag%6+.5)/6
    const ids=new Map()
    for(let i=0;i<faces.length;i+=3){
      const l=faces[i]*3,p=faces[i+1]*3,q=faces[i+2]*3
      const x=points[p]-points[l],d=points[p+1]-points[l+1],h=points[p+2]-points[l+2]
      const X=points[q]-points[l],D=points[q+1]-points[l+1],H=points[q+2]-points[l+2]
      const nx=d*H-h*D,nd=h*X-x*H,ny=x*D-d*X
      const n=Math.hypot(nx,nd,ny)
      const side=Math.abs(a*nd-b*nx)
      const end=Math.abs(a*nx+b*nd)>Math.max(.87*side,.82*Math.abs(ny))
      const flat=!end&&Math.abs(ny)>side
      for(let j=0;j<3;j++){
        const i0=faces[i+(hand>0?(3-j)%3:j)],k=3*i0
        const label=i0+256*(256*Math.round(100*nx/n)+65536*Math.round(100*nd/n)+Math.round(100*ny/n))
        if(!ids.has(label)){
          ids.set(label,positions.length/3)
          const t=points[k],v=points[k+1],z=points[k+2]
          positions.push(4.571675088+(hand*t*c+s*v)*.00001,21.272+z*.00001,
            11.037+(c*v-hand*t*s)*.00001)
          // The top ang is cut out of a raking member. Project its
          // side grain into that member's frame, not the level datum.
          // Its bevel and the rolled lip share the same end-grain cell.
          const U=id===1?cos*(v-slope*(z-y)):a*t+b*v,V=a*v-b*t-mid
          const height=id===1?cos*(z-83500+slope*(v-271800))-12500:z-y
          if(material===21){
            const bed=Math.abs(ny)>Math.max(Math.abs(nx),Math.abs(nd))
            uv.push((bed||Math.abs(nx)<=Math.abs(nd)?t:v)/165000,(bed?v:z)/165000)
          }else if(end)uv.push(cell+V*.0000038,.875+height*.0000051)
          else uv.push(key+U*.00000424,band+(flat?V:height)*.0000051)
        }
        index.push(ids.get(label))
      }
    }
  }
  if(material===21)piece(6,1,0,1)
  else if(material===32){
    piece(1,1,0,1)
    piece(2,1,c,s)
    piece(3,1,c,-s)
  }else{
    piece(0,1,0,1)
    piece(4,1,c,s)
    piece(5,1,c,-s)
    for(const j of [1,-1]){
      for(const i of [7,8,9])piece(i,j,-c,-s)
      for(const i of [10,11])piece(i,j,c,s)
    }
  }
  return contact(finish(positions,uv,null,index),west?stock.west[1]:access[material===21?'212-crowns':material===31?'235-crowns':'236-crowns'],material===21)
}

function oldUpper(x,y,z){
  const u=Math.abs(x*c-z*s)
  if(Math.abs(u-.0925)>.00001|| y<22.106||y>23.227)return false
  const d=x*s+z*c-11.946362715
  return Math.abs(d-.820)<.00002||Math.abs(d-2.474)<.00002||
    Math.abs(d-2.718)<.00002||Math.abs(d-2.732247)<.00002
}
function oldEnd(x,y,z){
  if(y<22.874||y>23.272)return false
  const u=Math.abs(x)*c-z*s,d=Math.abs(x)*s+z*c-11.946362715
  return u>-.63&&d>1.566&&d<2.15
}
const crosses=[],crowns=[],rails=[]
// The coarser shell already has the same UV islands. Refit only its
// purlin and hip rail to the cut surfaces before streaming. Each
// hexagonal station stores xyz in microns and two sets of UV + shade.
export function railProfile(stock,hip=0){
  const positions=[],uv=[],colors=[],index=[]
  const limit=stock.length-(hip?48:0)
  function add(i,a){
    positions.push(stock[i]*1e-6,stock[i+1]*1e-6,stock[i+2]*1e-6)
    uv.push(stock[a]*.00001,stock[a+1]*.00001)
    const shade=stock[a+2]
    colors.push(shade,shade,shade,255)
    index.push(index.length)
  }
  for(let i=0;i<limit-54;i+=9){
    const j=i%54===45?i-45:i+9
    add(i,i+3); add(j,i+6); add(j+54,i+60)
    add(i,i+3); add(j+54,i+60); add(i+54,i+57)
  }
  for(let i=limit;i<stock.length;i+=4)add(limit-54+9*stock[i],i+1)
  return finish(positions,uv,colors,index)
}
function installRail(g,hip){
  g.setIndex(new BufferAttribute(g.index.array.subarray((hip?48:52)*3),1))
  replaceStock(g,rails[hip]??=railProfile(rings[hip],hip))
}
// Used by the offline visibility bake on the same vertex order.
export function cornerBlanks(){
  return {'212-crowns':crown(21),'235-crowns':crown(31),'235-crosses':joinery(false),
    '236-crowns':crown(32),'236-crosses':joinery(true)}
}

// Three photographs register the same short rolled edge at the west
// end of the south eave. In the packed tower this is one of eight
// instances. The unpartitioned tower uses a shared geometry instead.
export function separateWestToe(root){
  const split=[]
  root.traverse(o=>{
    if(!o.isMesh||o.material.name!=='mud')return
    const g=o.geometry
    if(g.userData.westToe||g.attributes.position.count!==24)return
    if(!g.boundingBox)g.computeBoundingBox()
    const {y,z}=g.boundingBox.max
    if(y<=16.405||y>=16.415||z<=11.45)return
    const matrix=o.matrixWorld.clone()
    for(let i=0;i<(o.isInstancedMesh?o.count:1);i++){
      if(o.isInstancedMesh){o.getMatrixAt(i,matrix);matrix.premultiply(o.matrixWorld)}
      const {8:east,10:south}=matrix.elements
      if(Math.abs(east+Math.SQRT1_2)>.001||Math.abs(south-Math.SQRT1_2)>.001)continue
      const batch=o.isInstancedMesh&&o.count>1
      const target=batch?o.clone():o
      target.geometry=g.clone()
      target.geometry.userData={...g.userData,westToe:true}
      if(batch){
        const a=o.instanceMatrix.array
        target.count=1
        target.instanceMatrix.array.set(a.subarray(i*16,i*16+16))
        a.copyWithin(i*16,(i+1)*16,16*o.count)
        o.count--
        o.instanceMatrix.needsUpdate=target.instanceMatrix.needsUpdate=true
        o.boundingBox=o.boundingSphere=target.boundingBox=target.boundingSphere=null
        split.push([o.parent,target])
      }
      break
    }
  })
  for(const [parent,o] of split)parent.add(o)
}

// The unpartitioned plate renderer has material names but no streaming
// IDs. Match the envelope in that case. In the viewer use the source IDs
// so that an unrelated return at the same height can never be touched.
const parts=new Set([158,711,212,235,236,237,249,712])
const materials={timber_wood31:31,puzuoUnder:133,cedar_wood32:32,mud:21,timber:26}
export function fitCornerDou(g,m,sid=g.userData.sid){
  if((sid!=null&&!parts.has(sid))||done.has(g))return
  const id=typeof m==='number'?m:materials[m.name]
  if(id!==31&&id!==133&&id!==32&&id!==21&&id!==26)return
  if(!g.boundingBox)g.computeBoundingBox()
  const {min,max}=g.boundingBox
  const far=Number(!!g.attributes.normal.normalized)
  if(id===21){
    // The second storey's earthen panels are resident in the mesh.
    // Both forms use the same ceramic-free mud material and shader.
    if(max.y>16.405&&max.y<16.415&&max.z>11.45){
      done.add(g)
      const west=g.userData.westToe===true
      replaceStock(g,crowns[west?'west':21]??=crown(21,west))
    }
    return
  }
  if(id===26){
    if(min.x< -4.8&&max.x>4.8&&max.y>23.2&&max.y<23.4&&max.z>12.6){
      done.add(g)
      if(far)installRail(g,0)
      else remove(g,oldEnd)
    }else if(far&&min.y>22.55&&min.y<22.61&&max.z>14.42&&max.z<14.46&&max.y<24.37){
      done.add(g)
      installRail(g,1)
    }
    return
  }
  if(max.x<5.9||max.z<12.92||id!==133&&min.x<2.5)return
  const level=min.y<13.52&&max.y>13.78?first:min.y<22.22&&max.y>22.57?second:null
  if(!level)return
  done.add(g)
  const patches=[]
  if(level===second){
    const arm=id===32
    if(id!==133&&remove(g,oldCross))patches.push(crosses[id]??=joinery(arm))
    if(arm)remove(g,oldUpper)
    if(remove(g,(x,y,z)=>oldCrown(x,y,z,arm))&&id!==133)patches.push(crowns[id]??=crown(id))
  }
  if(id!==32&&remove(g,level.obsolete)&&id===31)patches.push(level.stock(far))
  if(patches.length)replaceStock(g,...patches)
}

// packReturnFaces reads a mask aligned with the very last index range.
// The return assembly must follow every new arm in the same primitive,
// including the #236 wing in both the overview and L2-corners stream.
export function fitEaveJoints(g,m,sid){
  fitCornerDou(g,m,sid)
  fitReturnSeats(g,m)
}
