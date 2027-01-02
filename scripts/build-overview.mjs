// node scripts/build-overview.mjs Yingxian.glb <mip directory> Yingxian-Overview.glb
// Builds a separate screen-distance representation. Never simplify an already
// cropped drawing: caps and seams refer to the complete construction model.
import {separateStatue} from './separate-statue.mjs'
import {readFileSync,writeFileSync} from 'node:fs'
import {join} from 'node:path'
import {MeshoptSimplifier as simplify,MeshoptEncoder as encoder} from 'meshoptimizer'
import {Vector3} from 'three'
import assert from 'node:assert/strict'
import {solidBlocks} from './overview-blocks.mjs'
import {restoreCharts} from './overview-uv.mjs'
import {farIndices} from './roof-lod.mjs'
import {bellScales,strikeArc} from '../src/bell-profile.js'
await Promise.all([simplify.ready,encoder.ready])
const [input,folder,output,mode]=process.argv.slice(2)
const stream=mode==='--stream'
let sid=0
const finishes=[],soffits=[],tileVariants=[],glazedMasks=[]
assert(input&&folder&&output&&input!==output)
const src=readFileSync(input)
const n=src.readUInt32LE(12)
const g=JSON.parse(src.toString('utf8',20,n+20))
separateStatue(g,src.subarray(28+n))
const stride={SCALAR:1,VEC2:2,VEC3:3,VEC4:4}
function data(i){
  const a=g.accessors[i],b=g.bufferViews[a.bufferView]
  assert(!b.byteStride)
  const Type={5126:Float32Array,5123:Uint16Array,5125:Uint32Array,5121:Uint8Array}[a.componentType]
  return new Type(src.buffer,src.byteOffset+28+n+(a.byteOffset||0)+(b.byteOffset||0),a.count*stride[a.type])
}
const out={asset:structuredClone(g.asset),materials:g.materials,textures:g.textures,
  samplers:g.samplers,images:[],accessors:[],bufferViews:[],meshes:[],nodes:[],
  scenes:[{name:g.scenes[0].name,nodes:[],extras:{framing:[]}}],scene:0,
  extensionsUsed:['EXT_mesh_gpu_instancing','KHR_mesh_quantization']}
out.extensionsRequired=out.extensionsUsed
out.asset.generator='佛宫寺释迦塔 · 全塔视图 20'
out.asset.extras.scope='Overview, in metres. For details and measured geometry use the full model.'
const chunks=[]
let length=0
function push(arr,meta={}){
  const bytes=Buffer.from(arr.buffer,arr.byteOffset,arr.byteLength)
  const id=out.bufferViews.push({buffer:0,byteOffset:length,byteLength:bytes.length,...meta})-1
  const padding=(-bytes.length)&3
  chunks.push(bytes,Buffer.alloc(padding))
  length+=bytes.length+padding
  return id
}
function accessor(arr,type,count,fields={},view={}){
  const componentType=arr instanceof Float32Array?5126:arr instanceof Uint32Array?5125:
      arr instanceof Uint16Array?5123:arr instanceof Int16Array?5122:5121
  return out.accessors.push({bufferView:push(arr,view),type,count,componentType,...fields})-1
}
// Reuse the exact mips shipped with the offline overview for online builds.
const mipSource=folder.endsWith('.glb')?readFileSync(folder):null
const mipLength=mipSource?.readUInt32LE(12)
const mipDoc=mipSource&&JSON.parse(mipSource.toString('utf8',20,20+mipLength))
function readMip(name){
  if(!mipSource)return readFileSync(join(folder,name+'.jpg'))
  const raw=mipDoc.images.find(x=>x.name===name)
  const v=mipDoc.bufferViews[raw.bufferView],start=28+mipLength+(v.byteOffset||0)
  return mipSource.subarray(start,start+v.byteLength)
}
for(const map of g.images){
  const bytes=readMip(map.name)
  out.images.push({...map,bufferView:push(bytes),extras:{...map.extras,overview:'Reduced to display size. See the full model for original texture resolution.'}})
}

// Reuse the exact full model's 24 radial supports at each of 16 heights.
// The browser no longer needs to scan millions of rotated vertices on load.
function framing(nodes){
  const lo=[Infinity,Infinity,Infinity],hi=lo.map(v=>-v)
  const parts=[]
  const ring=Array.from({length:24},(_,i)=>[Math.cos(i*2*Math.PI/24),Math.sin(i*2*Math.PI/24)])
  for(const {rotation:[,y,,w],mesh} of nodes){
    const c=1-2*y*y,s=2*y*w
    for(const {attributes} of g.meshes[mesh].primitives){
      const a=g.accessors[attributes.POSITION]
      parts.push([data(attributes.POSITION),c,s])
      // THREE.Box3 expands the 8 corners of each primitive's bounds.
      for(const x of [a.min[0],a.max[0]])for(const z of [a.min[2],a.max[2]]){
        const tx=x*c+z*s,tz=z*c-x*s
        lo[0]=Math.min(lo[0],tx);hi[0]=Math.max(hi[0],tx)
        lo[2]=Math.min(lo[2],tz);hi[2]=Math.max(hi[2],tz)
      }
      lo[1]=Math.min(lo[1],a.min[1]);hi[1]=Math.max(hi[1],a.max[1])
    }
  }
  const support=new Float32Array(16*24).fill(-Infinity),points=[]
  let top=[0,-Infinity],bottom=[0,Infinity]
  for(const [pos,c,s] of parts)for(let j=0;j<pos.length;j+=3){
    const x=c*pos[j]+s*pos[j+2],y=pos[j+1],z=c*pos[j+2]-s*pos[j]
    if(y>top[1])top=[x,y,z]
    if(y<bottom[1])bottom=[x,y,z]
    const offset=Math.min(15,Math.floor(16*(y-lo[1])/(hi[1]-lo[1])))*24
    for(let l=0;l<24;l++){
      const score=ring[l][0]*x+ring[l][1]*z,k=offset+l
      if(score>support[k]){support[k]=score;points[k]=[x,y,z]}
    }
  }
  return {lo,hi,points:[...points.filter(Boolean),top,bottom].flat().map(x=>+x.toFixed(6))}
}

// Millimetre-scale protected zones and different absolute simplification
// tolerances. The tolerance is a quadric error budget, not a survey bound.
function tolerance(name,mat){
  if(name.startsWith('L0_')&&mat==='ash')return .022
  if(mat.startsWith('photo_')||/栱眼壁|格扇|门簪|门框|匾额|立碑|嵌石|踏道/.test(name))return 0
  if(/铁链/.test(name))return .010
  if(/柱础|角石|外柱|内柱|叉柱/.test(name))return .012
  if(/瓦面与望板|角梁与檐边|垂脊|枋檩|楼板与寻杖/.test(name))return .013
  if(/内槽.*铺作/.test(name))return .039
  if(/铺作/.test(name))return .033
  // The hanging rings and the pierced wind plate are much thinner than the shell.
  if(/檐铎/.test(name))return mat==='windMount'?.0025:mat==='windTongue'?.0018:.004
  // Preserve the mouth opening and the slim horns while streaming the high relief.
  // Both first-storey courses share one sleeve batch. Keep its existing ID for cached parts.
  if(mat==='maskSleeve'&&name.startsWith('L1_'))return 0
  if(mat.startsWith('mask'))return mat==='maskSkin'?.009:.005
  if(/脊兽/.test(name))return .019
  if(/椽列|筒瓦|瓦当/.test(name))return .019
  return .014
}

// The tile end, skirt, and back meet across material boundaries. Take every
// other station on all three rings together. Each front centre is retained.
function disks(props){
  const {trim,cap,cap2}=props
  const count=trim.t.length/48
  assert(Number.isInteger(count))
  const annulus=[],face=[],rear=[]
  for(let j=0;j<count;j++){
    const a=j*96,b=j*48,c=j*42
    for(let k=0;k<16;k+=2){
      const i=a+k*6
      const s=cap2.t
      annulus.push(s[i],s[i+7],s[i+8],s[i],s[i+8],s[i+5])
      face.push(trim.t[b+k*3],trim.t[b+k*3+1],trim.t[b+k*3+5])
    }
    // Backwards rear fan starts at vertex 15. Side quads start with 15,0.
    const rim=k=>cap.t[c+(k===0?0:k*3-4)]
    for(let k=2;k<14;k+=2)rear.push(rim(0),rim(k),rim(k+2))
  }
  // Keep the same five stations across both exposed arrises, including
  // the two end caps. The concealed rear edge only needs three.
  const trays=cap2.t.subarray(count*96)
  if(trays.length===(count+1)*3*8*6){
    const band=8*6
    for(let start=0;start<trays.length;start+=3*band){
      for(let j=start;j<start+2*band;j+=12){
        annulus.push(trays[j],trays[j+1],trays[j+8],trays[j],trays[j+8],trays[j+11])
      }
      for(let j=start+2*band;j<start+3*band;j+=24){
        const left=trays[j],mid=trays[j+11],right=trays[j+23]
        const rearLeft=trays[j+1],rearRight=trays[j+20]
        annulus.push(left,rearLeft,mid, mid,rearLeft,rearRight, mid,rearRight,right)
      }
    }
  }else{
    // Preserve the previous layout when rebuilding an earlier master.
    for(const i of trays)annulus.push(i)
  }
  return {trim:face,cap:rear.concat(Array.from(cap.t.subarray(count*42))),cap2:annulus}
}

// An ashlar has two eight-point rings. The overview keeps four corners;
// horizontal bed lines and joint inclinations survive at every distance.
function masonry(at,stones,raw){
  const {POSITION:p,NORMAL:n,TANGENT:t,COLOR_0:c,TEXCOORD_0:uv}=at
  assert(raw.length===stones*66 && p.length===stones*16*3)
  const out=new Uint32Array(stones*6)
  for(let j=0;j<stones;j++){
    const a=j*16
    out.set([a,a+1,a+4, a,a+4,a+5],j*6)
    for(const [u,v] of [[0,7],[1,2],[4,3],[5,6]]){
      const i=a+u,k=a+v
      for(const axis of [0,2])p[3*i+axis]=p[3*k+axis]
      uv[2*i]=uv[2*k]
      for(let h=0;h<3;h++){
        c[4*i+h]=Math.round(c[4*(i+8)+h]*.945)
        n[3*i+h]=n[3*(i+8)+h]
        t[4*i+h]=t[4*(i+8)+h]
      }
    }
  }
  return out
}

// The flared lip doubles back on itself. A collapse across that fold can
// leave a triangle facing against its three shading normals. Protect the
// affected one-ring neighbourhood and retry from the full mesh.
function protectFolds({POSITION:p,NORMAL:n},raw,ix,lock){
  const a=new Vector3(),b=new Vector3(),c=new Vector3(),normal=new Vector3()
  const fold=new Uint8Array(lock.length)
  let retry=false
  for(let i=0;i<ix.length;i+=3){
    const x=ix[i],y=ix[i+1],z=ix[i+2]
    a.fromArray(p,3*x)
    b.fromArray(p,3*y).sub(a).cross(c.fromArray(p,3*z).sub(a))
    normal.fromArray(n,3*x).add(a.fromArray(n,3*y)).add(c.fromArray(n,3*z))
    if(b.dot(normal)>0)continue
    fold[x]=fold[y]=fold[z]=1
    retry=true
  }
  if(retry)for(let i=0;i<raw.length;i+=3){
    const x=raw[i],y=raw[i+1],z=raw[i+2]
    if(fold[x]||fold[y]||fold[z])lock[x]=lock[y]=lock[z]=1
  }
  return retry
}

const audits={}
function reduce(name,prim,forced,refs){
  const at={}
  for(const [key,id] of Object.entries(prim.attributes))at[key]=data(id)
  const {POSITION:pos,NORMAL:norm,TEXCOORD_0:uv}=at
  const mat=g.materials[prim.material].extras.geometryMaterial
  const raw=data(prim.indices)
  if(prim.extras?.stones) {
    const ix=masonry(at,prim.extras.stones,raw)
    return {at,ix,source:prim.indices,changed:true}
  }
  const ix=Uint32Array.from(forced||raw)
  const {surface,nominalRepeatMetres}=g.materials[prim.material].extras
  // Do not simplify the matched rings and troughs independently a second time.
  // Keep both lower arrises of each lintel at its two post beds.
  // A diagonal left by collapsing opposite corners leaves the middle
  // of a bearing above the socket. Keep the original streamed row.
  const housed=prim.material===22&&/^L1_(副阶|明层)·外槽阑额与普拍枋$/.test(name)
  // These narrow boards follow a changing bed-to-drip depth. A
  // chord between the two swept ends projects through the central pans.
  const fascia=prim.material===37&&name==='L1_副阶·角梁与檐边'
  const e=fascia||housed||name.endsWith('·瓦当与滴水')||['lion','beast','dais-steps','ashlar'].includes(surface)?0:tolerance(name,mat)
  let result=ix,err=0
  if(e&&ix.length>=24&&mat!=='trim'){
    const attrs=new Float32Array(pos.length/3*5)
    for(let i=0;i<pos.length/3;i++){
      for(let j=0;j<3;j++)attrs[5*i+j]=norm[3*i+j]
      attrs[5*i+3]=uv[2*i];attrs[5*i+4]=uv[2*i+1]
    }
    // Crossing a hard seam on the bells can seal a piercing or collapse a link.
    const bell=surface?.startsWith('wind')
    // Keep the front and side charts separate. Reprojecting a single
    // masonry vertex rotates a whole course when the near mesh arrives.
    const flags=bell||mat==='course'?['ErrorAbsolute','LockBorder']:['Permissive','ErrorAbsolute','LockBorder']
    const seats=name==='L5_五层·椽列与飞子'&&mat==='timber'
    // Retain both lower generators on either side of the eave
    // purlin. At the fifth roof the first seat also falls between
    // this and the next course inboard.
    const eaveSeat=mat==='timber'&&/^(L1_副阶|L1_一层|L2_二层|L3_三层|L4_四层|L5_五层)·椽列与飞子$/.test(name)
    // The lime fields on the gallery are scribed to the inclined feet.
    // Collapsing one arris on the block alone opens a crescent against
    // that cut. Keep the changes of slope at the wall on both meshes.
    const gallery=prim.material===31&&/^L[2-5]_平座·(外槽|[正斜]面补间)铺作$/.test(name)
    // Sills, headers and deck returns meet the column facets. A
    // collapsed edge here would either admit daylight or push a post
    // through its fitted outline while a different detail level loads.
    const windows=prim.material===22&&/^L[2-5]_明层·外柱$/.test(name)
    const socket=/^L1_(副阶|明层)·外柱$/.test(name)
    const lock=bell||seats||eaveSeat||gallery||windows||socket?new Uint8Array(pos.length/3):null
    // Retain the two arcs swept by the opposed ends of the striker.
    // Collapsing a station here changes the point of first impact.
    if(bell){
      const pins=g.materials.find(m=>m.extras?.surface==='windTongue').extras.pivots
      const tier=pins.findIndex(([pin])=>Math.abs(pin[1]-pos[1])<.5)
      assert(tier>=0,'bell station')
      const pair=pins[tier],mid=(pair[0][2]+pair[1][2])*.5
      for(let i=0;i<lock.length;i++){
        const side=Number(pos[3*i+2]<mid)
        const [x,y,z,axis]=pair[side]
        const h=.096+(y-pos[3*i+1])/bellScales[2*tier+side]
        if(surface==='windShell'){
          if(h<.211)continue
          const angle=Math.atan2(pos[3*i]-x,pos[3*i+2]-z)-axis
          if(strikeArc(angle,tier))lock[i]=1
        }else if(surface==='windMount'){
          // The two crown rings cross at this height.
          if((h>.017&&h<.058)||(tier===4&&h>.008&&h<.071))lock[i]=1
        }else if(surface==='windTongue'){
          // Keep the hook, lower link and pierced neck together.
          if(h>.34)lock[i]=1
        }
      }
    }
    // Keep both inclined posts and their sawn socket perimeter. The
    // adjacent tie can be in a different stream (porch and first floor).
    if(socket){
      const porch=name.includes('副阶'),r=porch?14.9825:11.5375
      const head=porch?7.842:12.361,bed=porch?7.492:12.001
      for(let i=0;i<lock.length;i++){
        const x=pos[i*3],y=pos[i*3+1],z=pos[i*3+2]
        if(y>head-.001||y>bed-.002&&(Math.abs(z-r)<.106||
          x>3.5&&Math.abs((x+z)*Math.SQRT1_2-r)<.106))lock[i]=1
      }
    }
    if(windows){
      const [foot,rise,head,front,back]=[[18.195,20.742,21.102,11.21885,11.037],
        [26.973,29.504,29.864,10.76015,10.6585],
        [35.699,38.215,38.575,10.27127,10.2255],
        [43.55,45.953,46.313,9.74256,9.638]][+name[1]-2]
      for(let i=0;i<lock.length;i++){
        const y=pos[3*i+1],z=pos[3*i+2]
        const r=front+(back-front)*(y-foot)/(head-foot),d=z-r,x=pos[3*i]
        // One corner also supports the next rotated facade. Lock the
        // other cut and the complete top land, so the last 6 mm ring
        // retains its own radius and elevation at viewing distance.
        const corner=x>3.5&&(z+x)*Math.SQRT1_2-r
        const band=Math.abs(y-foot)<.001||Math.abs(y-rise)<.001
        if(Math.abs(y-head)<.001||Math.abs(d)<(band?.177:.151)||
          (x>3.5&&Math.abs(corner)<(band?.177:.151))||
          (band&&(d>0||corner>0||(+name[1]===2&&x<3.5))))lock[i]=1
      }
    }
    if(gallery){
      const [r,y,cheek]=[[11.249028,16.72,.1315],[10.762564,25.5,.14],
        [10.257993,34.21,.129],[9.712381,42.375,.13635]][+name[1]-2]
      for(let i=0;i<lock.length;i++){
        const h=pos[3*i+1]-y
        if(Math.abs(Math.abs(pos[3*i+2]-r)-cheek)<.00001&&h>.42&&h<1.192)lock[i]=1
      }
    }
    if(eaveSeat){
      const porch=name.includes('副阶'),level=porch?0:Number(name[1])
      const back=[13.8,12.25,12,11.05,10.35,9.49][level]
      const normal=[-.14,-.14,.21,-.14,.31,.21][level]
      for(let i=0;i<lock.length;i++){
        const z=pos[3*i+2]
        if(z>back&&norm[3*i+1]<normal)lock[i]=1
        // Return at the second-storey corner. A long simplified
        // chord at the end would pass inside the gallery post.
        if(level===2&&z<=back&&Math.abs(pos[3*i])>4.08)lock[i]=1
      }
    }
    // Preserve the lowest chord where a rafter crosses a purlin. Keeping
    // the whole ring here nearly doubles the cost of the attic rafters.
    if(seats){
      // Two pairs of short rafters end on a hip cheek within the
      // last two purlin widths. Preserve those cuts as well.
      for(let i=0;i<lock.length;i++){
        const x=Math.abs(pos[3*i]),z=pos[3*i+2]
        if(x>.38&&x<.56&&z<1.62||x>1.255&&x<1.435&&z<3.80)lock[i]=1
      }
      for(const [r,y] of [[9.63655,48.232],[7.65735,49.151],[5.66265,50.1888],[3.52355,51.523],[1.33195,53.17]]){
        for(let i=0;i<lock.length;i++){
          const dz=pos[3*i+2]-r
          if(Math.abs(dz)<.034&&pos[3*i+1]+dz*.6<y+(r>9?.028:.004))lock[i]=1
        }
      }
    }
    for(let pass=0;pass<4;pass++){
      const [r,d]=simplify.simplifyWithAttributes(ix,pos,3,attrs,5,[.003,.003,.003,.001,.001],
        lock,Math.ceil(ix.length*.025)*3,e,flags)
      if(bell&&protectFolds(at,ix,r,lock))continue
      if(r.length>0){result=r;err=d}
      break
    }
  }
  // Keep the original stream boundary so a restored box never
  // renumbers another row, or moves its neighbours to a new chunk.
  const changed=housed||result.length!==raw.length||surface==='windTongue'
  // Keep the slope grid used by fitPanBed and all barrel chords. Collapsing
  // either changes the sunlit area at every zoom transition. Long plaster
  // faces, ridge courses and gallery brackets also lose their UV seams or
  // baked contact shadows if their intermediate stations are removed.
  const galleryArm=prim.material===31&&/^L[2-5]_平座·(外槽|转角|[正斜]面补间)铺作$/.test(name)
  const preserve=stream&&(galleryArm||['pan','lime','course','render'].includes(surface))
  if(preserve||stream&&surface==='roll')result=raw
  else if(changed&&surface==='puzuo'&&mat==='timber'){
    result=solidBlocks(pos,raw,result)
  }
  const label=name.split('·').at(-1)
  const counts=audits[label]??={source:0,placed:0,error:0}
  counts.source+=raw.length/3*refs;counts.placed+=result.length/3*refs
  counts.error=Math.max(counts.error,err)
  // U distinguishes the two interlocked loops and separates the sail
  // from its wire. Preserve those coordinates through simplification.
  if(result.length!==raw.length&&mat!=='course'&&surface!=='windTongue'&&surface!=='windMount'){
    const fixes=restoreCharts(at,result,raw,surface==='alloy'?[.78,.78]:nominalRepeatMetres,surface==='puzuo')
    counts.charts=(counts.charts||0)+fixes
  }
  if(stream&&result.length===raw.length)result=raw
  return {at,ix:result,source:prim.indices,changed,preserve}
}
// Limit rounding to subtexel precision. Leave tiny charts unmodified
// whenever it would alter the orientation or materially change the area.
function roundUV(result,idx,material){
  if(['course','photo','mural','seal','lion','beast','mask','ashlar','dais-steps'].includes(g.materials[material].extras.surface))return
  if(g.materials[material].extras.surface?.startsWith('wind'))return
  const rounded=result.map(v=>Math.round(v*4096)/4096)
  function area(uv,k){
    const i=idx[k]*2,j=idx[k+1]*2,l=idx[k+2]*2
    return (uv[j]-uv[i])*(uv[l+1]-uv[i+1])-(uv[l]-uv[i])*(uv[j+1]-uv[i+1])
  }
  let dirty
  do{
    dirty=false
    for(let i=0;i<idx.length;i+=3){
      const ratio=area(rounded,i)/area(result,i)
      if(ratio>.91&&ratio<1.09)continue
      assert(area(result,i)<0)
      for(let j=i;j<i+3;j++){
        const a=2*idx[j]
        rounded[a]=result[a];rounded[a+1]=result[a+1]
      }
      dirty=true
    }
  }while(dirty)
  result.set(rounded)
}
// Keep unmodified surfaces resident at full precision. A batch never crosses
// a level, a material, a rotation pattern or a streamed component boundary.
function component(name){
  const level=name.slice(0,2)
  const deck=/副阶/.test(name)?'-porch':/平座|暗层/.test(name)?'-balcony':''
  const part=/角石/.test(name)?'lion':/柱础/.test(name)?'bases':
    /八道铁链/.test(name)?'chains':level==='L6'?(/刹座/.test(name)?'foot':'spire'):
    /内柱|内槽|墙内附柱|横梁与草乳栿|屋架/.test(name)?'interior':
    /角梁|椽列|檐边/.test(name)?'rafters':/瓦当与滴水/.test(name)?'ends':
    /脊|檐铎|套兽/.test(name)?'ridges':/筒瓦|瓦面/.test(name)?'tiles':
    /转角铺作/.test(name)?'corners':/铺作|枋檩/.test(name)?'brackets':'frame'
  return level+deck+'-'+part
}
function merge({rows,material,chunk,underside,variant}){
  // One call per combination of material, storey and rotation set.
  const count=rows.reduce((s,r)=>s+r.ix.length,0)
  const idx=new Uint32Array(count)
  let n=0,ofs=0
  for(const row of rows){
    for(let i=0;i<row.ix.length;i++)idx[ofs++]=row.ix[i]+n
    n+=row.at.POSITION.length/3
  }
  // fitPanBed interpolates the source rings as dense, unpadded attributes.
  // The many repeated barrel rows still use the compact, reordered format.
  const exact=stream&&(!chunk||rows.some(row=>row.preserve))
  const [remap,total]=exact?[null,n]:encoder.reorderMesh(idx,true,false)
  const indices=total<=65535?Uint16Array.from(idx):idx
  const primitive={material,attributes:{},indices:accessor(indices,'SCALAR',count,{}, {target:34963})}
  if(stream){
    // Append finish IDs last so adding a wall painting keeps previously cached
    // structural parts valid, including all the upper storeys.
    // Give the extra pair of glazed sleeves their IDs after the existing
    // tile rows so their independently cached chunks remain reusable.
    const glazed=rows.every(r=>r.glazed)
    const finish=glazed||underside||variant||rows.every(r=>r.finish)
    primitive.extras={sid:finish?null:sid++,chunk,sources:rows.map(r=>r.source)}
    if(variant)tileVariants.push([variant,primitive.extras])
    else if(finish)(glazed?glazedMasks:underside?soffits:finishes).push(primitive.extras)
  }
  for(const key of Object.keys(rows[0].at)){
    const size=key==='TEXCOORD_0'?2:['COLOR_0','TANGENT'].includes(key)?4:3
    const packed=!exact&&(key==='NORMAL'||key==='TANGENT')
    // Row variants share the LOD seam with the full rings. Limit the
    // position error to 8 micrometres per axis, and the far normal error
    // to 1/1024 per axis. Keep the independent close-up buffers untouched.
    const rowLOD=variant&&!exact
    const steps=rowLOD?512:2048
    const cols=packed?4:size
    const Type=packed?Int16Array:key==='COLOR_0'?Uint8Array:Float32Array
    const result=new Type(total*cols)
    const min=[Infinity,Infinity,Infinity],max=min.map(v=>-v)
    let base=0
    for(const row of rows){
      const src=row.at[key]
      assert.equal(src.length/size,row.at.POSITION.length/3)
      for(let i=0;i<src.length/size;i++){
        const id=exact?base+i:remap[base+i]
        if(id===undefined||id>=total)continue
        for(let c=0;c<size;c++){
          const source=src[i*size+c]
          const v=rowLOD&&key==='POSITION'?Math.round(source*65536)/65536:source
          result[id*cols+c]=packed?Math.max(-32767,Math.min(32767,Math.round(v*steps)*(32768/steps))):v
          if(key==='POSITION'){
            min[c]=Math.min(min[c],v);max[c]=Math.max(max[c],v)
          }
        }
      }
      base+=src.length/size
    }
    if(!exact&&key==='TEXCOORD_0')roundUV(result,idx,material)
    const fields=key==='POSITION'?{min,max}:(packed||key==='COLOR_0'?{normalized:true}:{})
    primitive.attributes[key]=accessor(result,'VEC'+size,total,fields,
      {target:34962,...(cols!==size?{byteStride:cols*2}:{})})
  }
  return primitive
}
// Structural part numbers also address the west grille and the mounting
// points of the plaques. Splitting a run into more directions must not
// create a new earlier slot for a wall or a tie in that direction.
// These are the published rotation sets, in slot order, for the
// floors where a split introduced a single-face group ahead of the wall.
const directions=rot=>rot.map(([,y,,w])=>Math.round(8*Math.atan2(y,w)/Math.PI)).join('')
const structure={
  L1:'04 123567 0 4 01234567 056 1237 057 124 3 6 046 12 357 0134 267 5 1 7 1234567 2 0246 1357',
  L3:'01234567 0246 1357 135 7 0 246 026 4 67 12 0345 134 27 56 1 2 6',
  // Keep the masks before all four plaques. The first new tile-only
  // direction occupies the batch formerly shared by six slopes.
  L5:'01234567 1357 0246 0123 46 57 012346 1 5 7 023457 16 0 2 4 6'
}
function batchesFor(name,bucket){
  const saved=structure[name.split('_')[0]]
  if(!stream||!saved)return bucket
  const slots=new Map(saved.split(' ').map((key,i)=>[key,i]))
  const rank=([key])=>slots.get(directions(JSON.parse(key)))??slots.size
  return [...bucket].sort((a,b)=>rank(a)-rank(b))
}
const rotations=new Map()
for(const parent of g.scenes[0].nodes){
  const layer=g.nodes[parent],children=layer.children.map(i=>g.nodes[i])
  const bucket=new Map(),level={name:layer.name,children:[]}
  out.scenes[0].nodes.push(out.nodes.push(level)-1)
  out.scenes[0].extras.framing.push(framing(children))
  const parts=new Map()
  for(const node of children){
    assert(!node.scale&&!node.translation)
    if(!parts.has(node.mesh))parts.set(node.mesh,[])
    parts.get(node.mesh).push(node.rotation)
  }
  // A previous octant-wide batch now has several rotation sets. Reserve
  // its original slot once, so the other storeys retain their cached URLs.
  const allFaces=JSON.stringify([...parts.values()].find(r=>r.length===8))
  for(const [mesh,rot] of parts){
    const {name,primitives}=g.meshes[mesh]
    const props={}
    for(const p of primitives){
      const m=g.materials[p.material].extras.geometryMaterial
      props[m]={t:data(p.indices),pos:data(p.attributes.POSITION),uv:data(p.attributes.TEXCOORD_0)}
    }
    const part=name.split('·').at(-1)
    const forced=part==='瓦当与滴水'?disks(props):part==='筒瓦'?farIndices(part,props):{}
    const key=JSON.stringify(rot)
    if(!bucket.has(key))bucket.set(key,new Map())
    const groups=bucket.get(key)
    for(const p of primitives){

      const mat=g.materials[p.material].extras.geometryMaterial
      const row=reduce(name,p,forced[mat],rot.length)
      row.glazed=name.endsWith('·青釉套兽')
      row.finish=g.meshes[mesh].extras?.interiorFinish===true||p.extras?.interiorFinish===true
      // Pair the two platforms directly above one another in the same azimuthal sector.
      const sector=g.meshes[mesh].extras?.masonrySector
      // Baked courses and steps share the same small mesh at every distance.
      // The previous per-block layout still supports sector streaming.
      const masonryPart=sector!==undefined && (p.extras?.stones||
        (mat==='ash' && g.materials[p.material].extras.surface!=='dais-steps'))
      const chunk=!stream?'':masonryPart?'L0-masonry-'+sector:row.changed?component(name):''
      const groupKey=p.material+'#'+chunk
      const variant=stream&&rot.length<8&&(part==='筒瓦'||part==='瓦当与滴水')
      if(variant){
        const shared=bucket.get(allFaces)
        if(!shared.has(groupKey))shared.set(groupKey,{slot:true,chunk,material:p.material})
      }
      // Keep the roll, stamp and trough on one slope in the same request.
      // Only fetch their other azimuths if those are also visible.
      const sectors=variant?directions(rot):''
      // The resident clay fillet has no URL but occupies the first
      // slot of the same run as the five streamed ceramic surfaces.
      const run=variant&&component(name).replace(/-(tiles|ends)$/,'-rows-'+sectors)
      const file=run&&chunk?run:chunk
      if(!groups.has(groupKey)||groups.get(groupKey).slot)
        groups.set(groupKey,{material:p.material,rows:[],chunk:file,variant:run})
      groups.get(groupKey).rows.push(row)
    }
  }
  for(const [key,groups] of batchesFor(layer.name,bucket)){
    const rot=JSON.parse(key)
    const name=layer.name+'·'+level.children.length
    // Splitting the dou bottoms from the unstreamed 'under' batch
    // must not change downstream component IDs, including interior murals.
    const batches=[...groups.values()]
    const plain=batches.findIndex(b=>!b.chunk&&g.materials[b.material].name==='under')
    const dou=batches.findIndex(b=>!b.chunk&&g.materials[b.material].name==='puzuoUnder')
    if(plain>=0&&dou>=0){
      batches[dou].underside=true
      if(plain>dou)[batches[plain],batches[dou]]=[batches[dou],batches[plain]]
    }
    const primitives=[]
    for(const batch of batches){
      if(batch.slot)sid++
      else primitives.push(merge(batch))
    }
    const node={name,mesh:out.meshes.push({name,primitives})-1}
    if(rot.length===1)node.rotation=rot[0]
    else{
      if(!rotations.has(key))rotations.set(key,accessor(Float32Array.from(rot.flat()),'VEC4',rot.length))
      node.extensions={EXT_mesh_gpu_instancing:{attributes:{ROTATION:rotations.get(key)}}}
    }
    level.children.push(out.nodes.push(node)-1)
  }
}
// A sector formerly sharing its rolls can keep one slot when split.
// Keep all other chunk URLs byte-identical by appending only new groups.
const reservedRows=[
  ['L1-porch','57 1 3 6'],['L1','0134 267 5'],['L2','4 0 56 1 2 3'],
  ['L3','0 134 27 5'],['L4','026 14 37 5'],['L5','012346 0 5 7']
].flatMap(([id,rows])=>rows.split(' ').map(key=>id+'-rows-'+key))
const groups=new Map()
for(const [run,entry] of tileVariants){
  if(!groups.has(run))groups.set(run,[])
  groups.get(run).push(entry)
}
for(const entry of [...finishes,...soffits])entry.sid=sid++
for(const run of reservedRows){
  const rows=groups.get(run)
  if(!rows)continue
  for(const entry of rows)entry.sid=sid++
  groups.delete(run)
}
for(const entry of glazedMasks)entry.sid=sid++
for(const rows of groups.values())for(const entry of rows)entry.sid=sid++
out.buffers=[{byteLength:length}]
const head=Buffer.from(JSON.stringify(out))
const padded=(head.length+3)&~3
const prefix=Buffer.alloc(20+padded+8,32)
prefix.write('glTF')
for(const [i,b] of [[4,2],[8,prefix.length+length],[12,padded],[20+padded,length]])prefix.writeUInt32LE(b,i)
prefix.write('JSON',16);head.copy(prefix,20);prefix.write('BIN\0',24+padded)
writeFileSync(output,Buffer.concat([prefix,...chunks]))
console.log(JSON.stringify({placed:Object.values(audits).reduce((s,p)=>s+p.placed,0),
  calls:out.meshes.reduce((s,m)=>s+m.primitives.length,0),bytes:length+prefix.length,audits},null,2))
