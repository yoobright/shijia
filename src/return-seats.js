import {finishTimber} from './timber-frame.js'
// Gallery side of the outer posts. Pre-carved timber templates are shared
// by every octant. The browser only orients and textures them. In particular
// no boolean operations are run when the user opens the section view.
import {BufferAttribute,BufferGeometry} from 'three'
import {decodeReturns} from './return-codec.js'
import encoded from './return-data.json' with {type:'json'}
import masks from './return-mask.json' with {type:'json'}
import contact from './return-access.json' with {type:'json'}
import {housePostArms} from './return-boards.js'
import {remove,replaceStock} from './paired-seats.js'

const data=decodeReturns(encoded)
const c=Math.cos(Math.PI/8),s=Math.sin(Math.PI/8),tan=s/c
const cuts=new WeakMap()
const done=new WeakSet(),near=(x,t)=>Math.abs(x-t)<.00002
const diagonal=Math.SQRT1_2
const axes=[[1,0],[0,1],[c,-s],[-c,-s],[c,s],[-c,s],[diagonal,diagonal],[-diagonal,diagonal]]
const floors=[8.212,12.731,21.472,30.234,38.940,46.8013]
const hipFloors=[8.212,12.754,21.495,30.257,38.955,46.706]
const limits=[[.558,.816,.691,.950],[.554,.811,.577,.833],
  [.554,.811,.577,.833],[.536,1.155,.568,1.162],
  [.559,1.194,.574,.831],[.363,.621,.357,.615]]

function assembly(g,level,index){
  const light=atob(contact[data.indexOf(level)][index]||"")
  const {r,x,y}=level
  const pos=[],uv=[],colors=[],indices=[]
  let seed=0
  function part(name,[dir,v,faces],hip,sign,line=x,base=r){
    // Local u runs along the face, d points into the gallery. The
    // negative flat post mirrors the whole joint, including the skew
    // where the inner and outer column lines differ.
    const C=hip?c:1,S=hip?s:0,X=hip?base*tan:line*sign
    const [a,b]=axes[dir],tag=++seed
    const endU=((tag*5)%6+.5)/6,u0=tag*.381966%1
    let min=Infinity,max=-Infinity,sideMin=Infinity,sideMax=-Infinity
    for(let i=0;i<v.length;i+=3){
      const h=v[i+2],w=a*v[i+1]-b*v[i]
      min=Math.min(min,h);max=Math.max(max,h)
      sideMin=Math.min(sideMin,w);sideMax=Math.max(sideMax,w)
    }
    const middle=(min+max)/2,plane=(sideMin+sideMax)/2
    const v0=.30+.13*((7*tag)%11)/11
    const wood=name.startsWith("ring")||name==='beam'||name==='tie',block=name==='first'||name==='joint'
    const tone=(index>2?135:wood?136:block?155:174)*(1+.044*Math.sin(tag*16))
    for(let k=0;k<faces.length;k+=3){
      const i=3*faces[k],j=3*faces[k+1],l=3*faces[k+2]
      const dx=v[j]-v[i],dz=v[j+1]-v[i+1],dy=v[j+2]-v[i+2]
      const Xl=v[l]-v[i],Zl=v[l+1]-v[i+1],Yl=v[l+2]-v[i+2]
      const u=dz*Yl-dy*Zl,d=dy*Xl-dx*Yl,h=dx*Zl-dz*Xl
      const n=Math.sqrt(u*u+d*d+h*h)
      const side=Math.abs(a*d-b*u)
      const end=Math.abs(a*u+b*d)>Math.max(side,Math.abs(h))
      const flat=!end&&Math.abs(h)>side
      const gain=end?1.07:flat?(h<0?.81:.68):.96
      const m=pos.length/3
      indices.push(m,m+(sign<0?2:1),m+(sign<0?1:2))
      for(let q=0;q<3;q++){
        const off=3*faces[k+q],U=sign*v[off],D=v[off+1],H=v[off+2]
        pos.push((X+(C*U-S*D)/100)/1000,(y+H/100)/1000,(base-(S*U+C*D)/100)/1000)
        const along=a*v[off]+b*D,across=a*D-b*v[off]-plane
        if(end)uv.push(endU+across*.0000033,.875+(H-middle)*.0000040)
        else uv.push(u0+along/240000,v0+(flat?across:H-middle)/160000)
        const offset=m+q
        const open=((light.charCodeAt(offset>>1)>>(4*(offset&1)))&15)/15
        const ambient=index>2?.23+.89*open*open:.28+1.06*open*open
        const value=Math.min(249,tone*gain*(1-.08*h/n)*ambient*(D<-1000?1.11:1))
        colors.push(value,value*1.01,value*1.019,255)
      }
    }
  }
  function finish(){
    const patch=new BufferGeometry()
    patch.setAttribute('position',new BufferAttribute(new Float32Array(pos),3))
    patch.setAttribute('uv',new BufferAttribute(new Float32Array(uv),2))
    patch.setAttribute('color',new BufferAttribute(new Uint8Array(colors),4,true))
    patch.setIndex(indices)
    finishTimber(patch)
    const start=replaceStock(g,patch)
    const mask=atob(masks[data.indexOf(level)][index]||'')
    const faces=indices.length/3
    registerContacts(g,[{faces,mask}])
    return start
  }
  return {part,finish}
}

function legs(g,row,k,hip){
  const group=hip?row.hip:row.post
  const sign=hip?2:0,limit=limits[k]
  const column=(hip?row.r*tan:row.x)/1000
  const changed=(!k&&hip)||remove(g,(x,y,z)=>{
    const h=y-row.y/1000
    if(!hip){
      const u=Math.abs(x)
      if(k===0&&near(u,.083)&&h>.568&&h<.820)return true
      if(k===3&&near(u,.08025)&&h>.550&&h<1.160)return true
      if(k===4&&near(u,.082)&&h>.559&&h<1.194)return true
    }
    if(h<limit[sign]||h>limit[sign+1])return false
    const u=Math.abs(x)-column,v=z-row.r/1000
    // On these two storeys the projecting ang is the same width as
    // the arm. Its sloping tip falls inside the same height interval.
    if((k===1||k===2)&&(hip?u*s+v*c:v)>1.17)return false
    return near(Math.abs(hip?u*c-v*s:u),group.width/2000)
  })
  if(!changed)return
  const stock=assembly(g,row,hip?1:0)
  for(const j of hip?[1]:[-1,1]){
    for(const [name,part] of Object.entries(group.parts)){
      if(name!=='beam'&&name!=='tie')stock.part(name,part,hip,j)
    }
  }
  if(!hip&&row.middle){
    for(const [name,part] of Object.entries(row.middle))stock.part(name,part,false,1,0)
    if(row.outer)for(const j of [-1,1]){
      for(const [name,part] of Object.entries(row.outer))stock.part(name,part,false,j,4215.9774)
    }
  }
  return stock.finish()
}

function beams(g,row,k){
  const low=row.upper/1000
  if(!remove(g,(_,y,z)=>near(y,low)||near(y,low+(k?.5:.388))||
      (k===3&&(near(z,5.84486)||near(z,6.38918))&&(near(y,31.692779)||near(y,31.981779)))))return
  const stock=assembly(g,row,2)
  if(row.hump)stock.part('hump',row.hump,false,1,0,row.ri)
  if(row.binder)stock.part('binder',row.binder,false,1,0,row.ri)
  for(const hip of [false,true]){
    const {beam,tie}=(hip?row.hip:row.post).parts
    for(const j of hip?[1]:[-1,1]){
      stock.part('beam',beam,hip,j)
      if(tie)stock.part('tie',tie,hip,j)
    }
  }
  return stock.finish()
}


// Both LODs use the same column layout. The packed geometry can merge
// different storeys' undersides into a single primitive. Recognise
// those by each individual bed elevation, not by their parent bounds.
const returnsAt=[null,[.38995,.65653,.92312,1.18971,1.52436],
  [.3761,.62347,.87083,1.11820,1.44746],[.37922,.63092,.88261,1.1343,1.46478],
  [.32742,.50717,.68692,.86667,1.177],[.30233,.44723,.59213,.73704,1.00571]]
const rimStations=[0,1.730,1.680,1.530,1.550,1.645]
const innerArms=new Set(['inward','third','chevronL','chevronR','fourth'])
function inside(g,id,min,max){
  const p=g.attributes.position
  let changed=false
  for(let k=1;k<data.length;k++){
    const row=data[k],y=row.y/1000,r=row.ri/1000,lift=row.lift/1000
    const old=returnsAt[k],rim=(row.upper+341)/1000
    if(min.y>y+1.9||max.y<y-.18||min.z>r+.56||max.z<r-2.32)continue
    if(id===133){
      // The former dark sole cards followed the previous supports.
      // Keep the non-repeating ceiling frame, including the L3 fork.
      // This includes the former 370 mm square below the diagonal
      // infill. The new capital has its own sole on the raised hump.
      const cap=(x,h,z)=>Math.abs(z-r)<2.1&&(
        x>-1.1&&(near(h,y)||old.some(q=>near(h,y+q)))||
        x>1.1&&(near(h,rim-.036)||near(h,rim+.176)))
      remove(g,(x,h,z)=>cap(x,h,z)||k===3&&near(Math.abs(x),.092)&&
          (near(h,rim-.036)||near(h,rim+.176))&&z>4.50&&z<6.21)
      for(let i=0;i<p.count;i++){
        const x=p.getX(i),h=p.getY(i),z=p.getZ(i)
        const offset=r-z-rimStations[k]
        if(near(Math.abs(offset),.123)&&near(Math.abs(x),tan*z)&&
           (near(h,rim)||near(h,rim+.186))){
          const depth=z+Math.sign(offset)*.0599
          p.setXYZ(i,Math.sign(x)*tan*depth,k===5&&h>rim+.1?47.7057:h,depth)
          changed=true
          continue
        }
        if(k!==3&&near(Math.abs(x),.092)&&(near(h,rim-.036)||near(h,rim+.176))){
          // The ceiling tie ends at the edge of the inner octagon.
          if(z<r-1.1)p.setZ(i,r-rimStations[k]+.0631)
          if(near(h,rim+.176))p.setY(i,k===5?47.7057:rim+.092)
          else p.setY(i,rim-.019)
          changed=true
          continue
        }
        if(k===5&&z>3.95&&z<5.89&&(near(h,47.7607)||near(h,47.7507))){
          p.setY(i,47.7057)
          changed=true
          continue
        }
        // The four cardinal forks are the only surviving infill
        // supports here. Keep both ends of the top tie at their
        // respective shoulder heights, without a graded translation.
        if(k===3&&Math.abs(x)<1.09&&Math.abs(z-r)<.951&&
            (near(h,y+1.248)||near(h,y+1.414))){
          p.setY(i,h+lift)
          changed=true
        }
      }
      continue
    }
    if(id===22||id===26){
      // Only the inner row and its own sill. Keep the post feet,
      // outer gallery row and the balcony columns in their old places.
      if(!lift||Math.abs(max.z-r)>.56||min.z<r-.62||min.y>=y)continue
      if(id===26&&!near(max.y,y))continue
      if(id===22&&!(near(max.y,y-.176)||near(max.y,y-.170)))continue
      for(let i=0;i<p.count;i++){
        const h=p.getY(i)
        if(h>y-.56)p.setY(i,(id===22&&near(h,y-.176)?y-.170:h)+lift)
      }
      changed=true
      break
    }
    if((id!==31&&id!==32)||min.x<-2.8||max.z>r+1.04||
       min.y<y-.00004||min.y>y+.26||max.y>rim+.16)continue
    const diagonalBay=k===3&&max.x<1.09&&min.z<r-1.4
    if(max.x<1.09&&!diagonalBay){
      if(k!==3||!lift)continue
      // The third floor's four cardinal forks keep all their own
      // bearings. Move them as a unit onto the raised inner sill.
      for(let i=0;i<p.count;i++)p.setY(i,p.getY(i)+lift)
      changed=true
      break
    }
    const hasCorner=max.x>1.10
    if(!hasCorner&&!diagonalBay)continue
    g.setIndex([])
    const stock=assembly(g,row,(diagonalBay?5:3)+(id===32?1:0))
    if(hasCorner){
      for(const [name,part] of Object.entries(row.inside)){
        if(innerArms.has(name)===(id===32))stock.part(name,part,true,1,0,row.ri)
      }
      if(id===31)for(const [name,part] of Object.entries(row.ring))
        stock.part(name,part,false,1,0,row.ri)
    }
    if(k!==3||diagonalBay){
      for(const [name,part] of Object.entries(row.bay)){
        const axial=/^(spoke|diagonal|cross)/.test(name)
        if(axial===(id===32))stock.part(name,part,false,1,0,row.ri)
      }
    }
    return stock.finish()
  }
  if(changed){
    g.computeBoundingBox()
    g.computeBoundingSphere()
  }
}
export function fitReturnSeats(g,m){
  const id=typeof m==='number'?m:m.name==='timber'?26:m.name==='cedar_wood32'?32:
    m.name==='under'?30:m.name==='post'?22:m.name==='timber_wood31'?31:m.name==='puzuoUnder'?133:0
  if((id!==26&&id!==32&&id!==31&&id!==22&&id!==30&&id!==133)||done.has(g))return
  if(!g.boundingBox)g.computeBoundingBox()
  const {min,max}=g.boundingBox
  if(id===30||id===26&&near(min.y,47.081)&&min.z>9){
    if(min.y<47.22&&max.y>47.48&&min.z<9.55&&max.z>9.44){
      done.add(g)
      return housePostArms(g,data[5],id===30)
    }
    return
  }
  // The uppermost board is one whole annulus in the source.
  // Keep the purlins, roof supports and ceiling rim fixed in plan.
  // The ceiling soffit sits on the head ring, the upper face meets
  // the crossing roof beams. The preview batches both in a single GLB.
  if(id===26&&min.y<47.619&&max.y>47.759&&min.z<1.4&&max.z>9.59){
    const p=g.attributes.position
    for(let i=0;i<p.count;i++){
      const y=p.getY(i),z=p.getZ(i)
      if(!near(z,9.600)&&!near(z,1.395))continue
      if(near(y,47.618))p.setY(i,47.7057)
      if(near(y,47.760))p.setY(i,47.734)
    }
    g.computeBoundingBox()
    g.computeBoundingSphere()
  }
  if(id===31&&near(min.y,46.483)&&min.x<0&&min.z>9){
    done.add(g)
    remove(g,(x,y,z)=>Math.abs(Math.abs(x)-1.8245)<.521&&
      y>47.218&&y<47.475&&(near(z,9.746)||near(z,9.5579)))
    return
  }
  if(id===133||id===22||id===31||max.z<7.61){
    done.add(g)
    return inside(g,id,min,max)
  }
  if(id===26){
    const k=data.findIndex((row,k)=>k?near(min.y,row.upper/1000):
      near(min.y,8.57010)&&min.z>11.44&&max.z>16)
    if(k<0){done.add(g);return}
    done.add(g)
    return beams(g,data[k],k)
  }
  const hip=min.x>0
  const k=(hip?hipFloors:floors).findIndex((y,i)=>near(y,min.y)||(!hip&&i===4&&near(min.y,38.945)))
  if(k<0||max.z<data[k].r/1000+.5)return
  done.add(g)
  return legs(g,data[k],k,hip)
}

// Set aside fully covered contact faces without dropping them. In a
// section the double-sided joints must be shown in their entirety.
// Move indices once, before the first upload, not during a gesture.
export function registerContacts(g,parts){
  if(parts.every(({faces,mask})=>!mask||mask.length===Math.ceil(faces/8))&&parts.some(p=>p.mask)){
    cuts.set(g,parts)
  }
}
// A replacement can land inside an already masked run (the original
// return at the back of an arm). Shift those bits along with the retained
// triangles, then append masks for each new patch.
export function editContacts(g,ranges,add){
  const old=cuts.get(g)||[],count=g.index.count/3
  const removed=new Uint8Array(count)
  for(let i=1;i<ranges.length;i+=2)removed.fill(1,ranges[i],ranges[i]+ranges[i+1])
  let j=count-old.reduce((n,p)=>n+p.faces,0)
  const keep=[],a=g.index.array,mask=new Uint8Array(Math.ceil(count/8))
  let remaining=0
  for(let i=0;i<j;i++)if(!removed[i])keep.push(a[3*i],a[3*i+1],a[3*i+2])
  for(const part of old)for(let i=0;i<part.faces;i++,j++){
    if(removed[j])continue
    keep.push(a[3*j],a[3*j+1],a[3*j+2])
    if(part.mask&&part.mask.charCodeAt(i>>3)&(1<<(i&7)))mask[remaining>>3]|=1<<(remaining&7)
    remaining++
  }
  g.setIndex(keep)
  cuts.delete(g)
  if(remaining)add.unshift({faces:remaining,mask:String.fromCharCode(...mask.subarray(0,Math.ceil(remaining/8)))})
  registerContacts(g,add)
}
export function hasReturnFaces(g){
  return cuts.has(g)||g.userData.exposedCount!=null
}
export function packReturnFaces(g){
  const cut=cuts.get(g)
  if(!cut)return g.userData.exposedCount
  cuts.delete(g)
  const faces=cut.reduce((sum,p)=>sum+p.faces,0),a=g.index.array
  // Preserve the original order within each range. This matters for
  // adjacent coplanar surfaces as well as for the shadow pass.
  const start=a.length-faces*3,inside=new a.constructor(faces*3)
  let offset=start,stored=0,j=start
  for(const {faces,mask} of cut)for(let i=0;i<faces;i++,j+=3){
    const hidden=mask&&mask.charCodeAt(i>>3)&(1<<(i&7))
    const out=hidden?inside:a,k=hidden?stored:offset
    out[k]=a[j];out[k+1]=a[j+1];out[k+2]=a[j+2]
    if(hidden)stored+=3
    else offset+=3
  }
  a.set(inside.subarray(0,stored),offset)
  return g.userData.exposedCount=offset
}
