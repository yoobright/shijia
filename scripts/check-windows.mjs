import assert from 'node:assert/strict'
import {Box3,BufferAttribute,BufferGeometry,Group,InstancedMesh,Matrix4,Mesh,Quaternion,Ray,Vector3} from 'three'
import {fitGallery} from '../src/gallery.js'
import {separateScreens} from '../src/screens.js'

// Source meshes separate the two pivoting leaves. The overview batches
// them with the fixed lights on levels 4 and 5. Compare in facade space.
function instances(node,g,mat,attribute){
  const id=node.extensions?.EXT_mesh_gpu_instancing?.attributes.ROTATION
  const q=id==null?null:attribute(id)
  const mesh=q?new InstancedMesh(g,mat,q.length/4):new Mesh(g,mat)
  if(q)for(let i=0;i<mesh.count;i++){
    mesh.setMatrixAt(i,new Matrix4().makeRotationFromQuaternion(new Quaternion().fromArray(q,4*i)))
  }
  if(node.rotation)mesh.quaternion.fromArray(node.rotation)
  return mesh
}

function geometry(doc,attribute,part){
  const g=new BufferGeometry()
  const layout={position:['POSITION',3],normal:['NORMAL',3],tangent:['TANGENT',4],uv:['TEXCOORD_0',2],color:['COLOR_0',4]}
  for(const [key,[source,n]] of Object.entries(layout)){
    const id=part.attributes[source]
    const data=attribute(id).slice()
    g.setAttribute(key,new BufferAttribute(data,n,!!doc.accessors[id].normalized&&!(data instanceof Float32Array)))
  }
  const indices=attribute(part.indices)
  g.setIndex(new BufferAttribute(indices.slice(),1))
  g.userData=part.extras||{}
  return g
}

function fitted(g,m,attribute,part,removed){
  const indices=attribute(part.indices)
  fitGallery(g,m)
  // Seven separate blocks in the source become a single four-opening
  // frame. The two old beads in front of each grid are now part of it.
  if(part.material===63){
    const count=indices.length/(2*60+5*36)
    assert.equal(g.index.count,count*frameTriangles*3,'frame count')
  }else{
    if(part.material===65){
      const p=new BufferAttribute(attribute(part.attributes.POSITION),3)
      let last=false
      for(let i=0;i<indices.length;i+=36){
        const ys=Array.from(indices.subarray(i,i+36),k=>p.getY(k))
        const upright=Math.max(...ys)-Math.min(...ys)>.65
        if(upright&&!last)removed.push(i/36-2,i/36-1)
        last=upright
      }
    }
    let next=0
    for(let i=0;i<indices.length;i+=36){
      if(removed.includes(i/36))continue
      for(let j=i;j<i+36;j++)assert.equal(g.index.array[next++],indices[j],'window index order changed')
    }
    if(part.material===62){
      const x=attribute(part.attributes.POSITION).filter((_,i)=>i%3===0)
      const skew=indices.length===72&&Math.min(...x.filter(u=>u>0))>1.2
      // One strip per opening. The diagonal lights have a centre stile.
      next+=skew?72:indices.length/2
    }
    assert.equal(next,g.index.count,'window triangle count changed')
  }
  const onceIndex=g.index.array.slice()
  const once=Object.fromEntries(Object.entries(g.attributes).map(([k,a])=>[k,a.array.slice()]))
  fitGallery(g,m)
  assert.deepEqual(g.index.array,onceIndex,'repeated window fit changed indices')
  for(const [key,a] of Object.entries(g.attributes)){
    assert.equal(a.count,g.attributes.position.count,'invalid window attribute count')
    assert(a.array.every(Number.isFinite),'invalid window '+key)
    assert.deepEqual(a.array,once[key],'repeated window fit changed '+key)
  }
  return g
}

// A watertight frame with four through openings has Euler characteristic
// 2 - 2*4. Weld physical corners only for the test, preserving the separate
// grain charts where rails and stiles meet.
const frameTriangles=228
const near=(a,b)=>Math.abs(a-b)<.00002
const gridProfile=[.026,.040,.0435,.030,.039]

// Use directions in the actual hinged leaf, including the short vertical
// runs. Opposed lights must pick out opposite flanks at the same mitre.
function checkPanelRoll(arc,corner,right,up){
  const rise=.039-arc[0].z,run=arc.at(-1).u
  for(const [j,s] of arc.entries()){
    const a=j*Math.PI/6
    const dx=run*Math.sin(a),dz=rise*Math.cos(a)
    assert(near(s.u,run*(1-Math.cos(a)))&&near(s.z,arc[0].z+rise*Math.sin(a)),
      'panel reveal is not a single quarter ellipse')
    // Check the slope independently on both sides of the mitre. Allow
    // for the slight tilt of each storey's wall relative to vertical.
    for(const tag of [1,2]){
      const n=s.tags.get(tag).n,sign=(corner&tag)?-1:1
      const response=sign*n.dot(tag===1?right:up)
      assert(Math.abs(n.dot(tag===1?up:right))<.09,'rail and stile normals blended at mitre')
      assert(Math.abs(response-dz/Math.hypot(dx,dz))<.08,'panel return lighting')
    }
  }
}

function checkFrame(cut,ids,points,{joinery,member,normal,color,uv}){
  const coords=new Map(),vertices=[],cache=new Map()
  const at=k=>{
    if(cache.has(k))return cache.get(k)
    const p=points[k],key=p.toArray().join(',')
    if(!coords.has(key)){
      coords.set(key,vertices.length)
      vertices.push(new Set())
    }
    const id=coords.get(key)
    cache.set(k,id)
    return id
  }
  for(let i=0;i<ids.length;i+=3){
    for(let j=0;j<3;j++){
      const a=at(ids[i+j]),b=at(ids[i+(j+1)%3])
      assert(a!==b&&!vertices[a].has(b),'collapsed or doubled frame edge')
      vertices[a].add(b)
    }
  }
  for(const [a,next] of vertices.entries())for(const b of next)assert(vertices[b].has(a),'open frame edge')
  const seen=new Set([0])
  for(const a of seen)for(const b of vertices[a])seen.add(b)
  assert.equal(seen.size,vertices.length,'disconnected frame')
  assert.equal(vertices.length-ids.length/2+cut.triangles.length,-6,'frame topology')

  const rear=ids.filter(k=>member.getW(k)<0)
  const left=points[rear.find(k=>joinery.getX(k)<.0001&&joinery.getZ(k)<.0001)]
  const right=points[rear.find(k=>joinery.getY(k)<.0001&&joinery.getZ(k)<.0001)]
  const axis=right.clone().sub(left).normalize(),up=new Vector3(0,1,0)
  const forward=axis.clone().cross(up)
  const head=points[rear.find(k=>joinery.getX(k)<.0001&&joinery.getW(k)<.0001)]
  const plane=axis.clone().cross(head.clone().sub(left)).normalize()
  cut.angle=Math.atan2(axis.z,axis.x)*180/Math.PI

  // Read the four reveals from bottom to top. Every rounded profile
  // expands in both directions, meeting the adjacent grain at 45°.
  cut.openings=[]
  let offset=0
  for(let i=0;i<4;i++){
    const count=i===2?5:4
    const run=4*count*6
    const rim=ids.subarray(offset,offset+run)
    offset+=run
    const rear=rim.filter(k=>member.getW(k)<0)
    const xs=Array.from(rear,k=>joinery.getX(k)),ys=Array.from(rear,k=>joinery.getZ(k))
    const l=Math.min(...xs),r=Math.max(...xs),b=Math.min(...ys),t=Math.max(...ys)
    assert(l>0&&l<r&&r<cut.width&&b>0&&b<t&&t<cut.height,'invalid frame opening')
    // A back-face occlusion sample once made both stiles much darker
    // than the mitred rail, obscuring an otherwise continuous profile.
    const exposed=rim.filter(k=>member.getW(k)>.038)
    const tone=Array.from(exposed,k=>color.getX(k))
    assert(Math.min(...tone)>.65*Math.max(...tone),'back stain on exposed frame')
    const corners=[new Map(),new Map(),new Map(),new Map()]
    for(let j=0;j<rim.length;j++){
      const k=rim[j]
      assert(near(member.getZ(k),joinery.getZ(k)-b),'drifting dust on frame return')
      // Exclude the hard return, which has its own end-grain UV chart.
      const start=j-j%3
      if(member.getW(rim[start])<0||member.getW(rim[start+1])<0||member.getW(rim[start+2])<0)continue
      const x=joinery.getX(k),y=joinery.getZ(k),z=member.getW(k),tag=member.getX(k)
      const u=Math.max(l-x,x-r),v=Math.max(b-y,y-t)
      assert(Math.abs(u-v)<.00001&&u>=-.00001,'unequal mitre runs')
      const stations=corners[Number(x>(l+r)/2)+2*Number(y>(b+t)/2)]
      const id=at(k)
      if(!stations.has(id))stations.set(id,{u,z,p:points[k],tags:new Map()})
      const n=new Vector3().fromBufferAttribute(normal,k)
      const {tags}=stations.get(id)
      const groove=i===2&&near(z,gridProfile[3])
      if(tags.has(tag)){
        const alignment=n.dot(tags.get(tag).n)
        if(groove&&alignment<.999){
          assert(alignment<.3,'smoothed inner corner at lattice')
          stations.get(id).split??=new Set()
          stations.get(id).split.add(tag)
        }else assert(alignment>.999,'split roll normals')
      }
      if(!tags.has(tag))tags.set(tag,{n,v:uv.getY(k)*1.13})
    }
    let lip,margin
    for(const [corner,stations] of corners.entries()){
      const arc=[...stations.values()].filter(s=>s.z>0).sort((a,b)=>a.u-b.u)
      assert.equal(arc.length,count,'missing curved frame band')
      assert(arc.every((s,j)=>!j||s.u>arc[j-1].u),'folded frame section')
      lip??=arc[0].z
      margin??=arc.at(-1).u
      assert(near(arc[0].z,lip)&&near(arc.at(-1).u,margin),'uneven mitre')
      assert(margin<=.4*l+.00001,'bead exceeds subframe allowance')
      if(i){
        const last=cut.openings.at(-1)
        const land=b+cut.box.min.y-last.high-last.margin-margin
        assert(land>.00599,'adjacent rolls have consumed the rail')
      }
      for(const s of arc){
        assert(s.tags.has(1)&&s.tags.has(2),'unpaired mitre')
        const depth=s.p.clone().sub(arc[0].p).dot(plane)/plane.dot(forward)
        assert(Math.abs(depth-(s.z-lip))<.0007,'profile differs from physical joinery')
      }
      if(i===2){
        assert(arc.every((s,j)=>near(s.z,gridProfile[j])),'lattice bead section')
        assert.equal(arc[3].split?.size,2,'missing inner corner on rail or stile')
      }else checkPanelRoll(arc,corner,axis,up)
      for(const tag of [1,2]){
        assert(arc.at(-1).tags.get(tag).n.dot(plane)>.999,'shoulder not tangent to frame')
        if(i===2){
          assert(arc[1].tags.get(tag).n.dot(arc[3].tags.get(tag).n)<.97,'flat moulding normal')
          assert(arc[2].p.clone().sub(arc[4].p).dot(arc[2].tags.get(tag).n)>.001,'flattened bead geometry')
        }
        // V follows the actual length of each band, increasing toward
        // the right or the top. A fixed projected V once reversed here.
        const sign=(corner&tag)?1:-1
        for(let j=1;j<arc.length;j++){
          const a=arc[j-1],b=arc[j]
          const length=Math.hypot(b.u-a.u,b.z-a.z)
          assert(near(sign*(b.tags.get(tag).v-a.tags.get(tag).v),length),'folded or stretched moulding UV')
        }
      }
    }
    cut.openings.push({width:r-l,low:b+cut.box.min.y,high:t+cut.box.min.y,lip,margin})
  }
  const edge=top=>new Box3().setFromPoints(Array.from(rear.filter(k=>
    Math.abs(joinery.getZ(k)-(top?cut.height:0))<.0001),k=>points[k]))
  const lo=edge(false),hi=edge(true)
  cut.bottom=lo.getCenter(new Vector3())
  cut.top=hi.getCenter(new Vector3())
  // Locate both ends of each meeting stile by its section. No vertex
  // identifiers are shared across the end cuts or between adjacent leaves.
  cut.edges=[0,1].map(side=>{
    const edgeAt=z=>{
      const corners=ids.filter(k=>near(member.getW(k),z)&&joinery.getComponent(k,side)<.01)
      assert(corners.length,'missing frame side')
      const box=new Box3().setFromPoints(Array.from(corners,k=>points[k]))
      assert(near(box.max.y-box.min.y,cut.height-(z===.039?.010:0)),'short frame side')
      return box.getCenter(new Vector3())
    }
    return {back:edgeAt(-.038),shoulder:edgeAt(.034),front:edgeAt(.039)}
  })
}

function members(g,mat){
  const {position:p,normal,uv,tangent,member,joinery}=g.attributes
  const points=Array.from({length:p.count},(_,i)=>new Vector3().fromBufferAttribute(p,i))
  const idx=g.index.array,out=[]
  for(let i=0;i<idx.length;){
    const piece=out.length
    const count=mat===63?frameTriangles:12
    const box=new Box3(),triangles=[]
    let largest=0,grain
    for(let n=0;n<count;n++,i+=3){
      const a=idx[i],b=idx[i+1],c=idx[i+2]
      const x=points[a],y=points[b],z=points[c]
      box.expandByPoint(x).expandByPoint(y).expandByPoint(z)
      triangles.push([x,y,z])
      const u=y.clone().sub(x),v=z.clone().sub(x)
      const face=new Vector3().crossVectors(u,v)
      for(const k of [a,b,c])assert(face.dot(new Vector3().fromBufferAttribute(normal,k))>1e-10,'folded window face')
      const land=mat===63&&member.getW(a)===member.getW(b)&&member.getW(a)===member.getW(c)
      if(!land&&face.lengthSq()<=largest)continue
      largest=Math.max(largest,face.lengthSq())
      grain=u.multiplyScalar(uv.getY(c)-uv.getY(a)).addScaledVector(v,uv.getY(a)-uv.getY(b)).normalize()
      assert(Math.abs(grain.dot(new Vector3().fromBufferAttribute(tangent,a)))>.95,'invalid window tangent')
      if(land)assert(member.getX(a)===1?Math.abs(grain.y)>.95:Math.abs(grain.y)<.15,'frame grain direction')
    }
    const height=box.max.y-box.min.y
    if(mat===64||mat===65){
      const upright=mat===64?piece%3===2:height>.65
      assert(upright?Math.abs(grain.y)>.95:Math.abs(grain.y)<.15,'cross-grain window '+mat+' part '+piece)
    }
    const cut={box,triangles,height,center:box.getCenter(new Vector3())}
    if(member){
      const ids=idx.subarray(i-3*count,i)
      const depths=Array.from(ids,k=>member.getW(k))
      cut.front=Math.max(...depths)
      cut.back=Math.min(...depths)
      cut.width=joinery.getX(ids[0])+joinery.getY(ids[0])
      if(mat===63)checkFrame(cut,ids,points,g.attributes)
      if(mat===65){
        cut.lap=member.getZ(ids[0])
        assert(ids.every(k=>near(member.getZ(k),cut.lap)),'variable lattice shoulder')
      }
    }
    out.push(cut)
  }
  return out
}

function leaves(bars){
  const out=[]
  for(let i=0;i<bars.length;){
    const vertical=[],across=[]
    while(bars[i]?.height>.65)vertical.push(bars[i++])
    while(i<bars.length&&bars[i].height<=.65)across.push(bars[i++])
    assert(vertical.length>=2&&across.length>=6,'incomplete lattice')
    const a=vertical[0].center,b=vertical.at(-1).center
    const angle=Math.atan2(b.z-a.z,b.x-a.x)*180/Math.PI
    out.push({x:(a.x+b.x)/2,vertical,across,angle})
  }
  return out
}

// Compare the actual positions of all three panels to the pivoting frame.
// Interpolating the back of the frame at each height removes column batter.
function checkJoinery(frame,panels,{angle,vertical,across},floor,type,west,label){
  assert(Math.abs(frame.angle-angle)<.25,label+' frame hinge angle')
  const upper=frame.openings[3],waist=frame.openings[1],i=floor-2
  const topPanel=floor===5&&type===1?88:floor===3&&type===2?84:[80,81,78,79][i]
  assert(near(frame.box.max.y-upper.high,[53,52,52,55][i]/1000),label+' upper rail')
  assert(near(upper.high-upper.low,topPanel/1000),label+' upper panel opening')
  assert(near(waist.high-waist.low,[88,94,91,86][i]/1000),label+' waist panel opening')
  const fronts=[[21,22,19,23][i],[17,18,17,19][i],9]
  const normal=new Vector3(-Math.sin(angle*Math.PI/180),0,Math.cos(angle*Math.PI/180))
  for(const [i,panel] of panels.entries()){
    const opening=frame.openings[[3,1,0][i]]
    const t=(panel.center.y-frame.box.min.y)/frame.height
    const shift=panel.center.clone().sub(frame.bottom.clone().lerp(frame.top,t))
    const depth=(panel.front+panel.back)/2-frame.back
    assert(shift.distanceTo(normal.clone().multiplyScalar(depth))<.001,label+' panel off axis')
    assert(Math.abs(panel.width-opening.width-.002)<.0001,label+' panel shoulder')
    assert(Math.abs(panel.box.max.y-opening.high-.002)<.0001&&
      Math.abs(opening.low-panel.box.min.y-.002)<.0001,label+' panel not seated')
    assert(panel.back>frame.back&&panel.front<frame.front,label+' panel outside frame')
    assert(near(panel.front,fronts[i]/1000)&&near(panel.front-panel.back,.033),label+' panel depth')
    assert(near(opening.lip-panel.front,[.005,.007,.013][i]),label+' panel rebate')
  }
  const opening=frame.openings[2]
  const upright=vertical[0]
  const barWidth=Math.min(.022,opening.width/(vertical.length+1)*(west?.18:.19))
  const barHeight=Math.min(.021,(opening.high-opening.low)/(across.length+1)*.185)
  assert(vertical.every(v=>near(v.lap*2,across[0].height))&&
    across.every(a=>near(a.lap*2,upright.width)),label+' dust and half-lap registration')
  assert(vertical.every(v=>Math.abs(v.box.max.y-opening.high-.002)<.0001&&
    Math.abs(opening.low-v.box.min.y-.002)<.0001&&near(v.width,barWidth)&&
    Math.abs(v.front-upright.front)+Math.abs(v.back-upright.back)<.0001),label+' vertical shoulder')
  assert(across.every(a=>near(a.height,barHeight)&&Math.abs(a.width-opening.width-.004)<.0001&&
    Math.abs(upright.front-a.front-.001)<.0001&&Math.abs(a.back-upright.back-.001)<.0001),label+' transverse shoulder')
}

function checkPair(left,right,label){
  const a=left.edges[1],b=right.edges[0]
  assert(a.back.distanceTo(b.back)<.00001,label+' open rear joint')
  // Check the actual geometry at mid-height. The small allowance covers
  // taper and both meshes' independent position quantisation.
  for(const [edge,sign] of [[a,-1],[b,1]]){
    assert(near(sign*(edge.shoulder.x-edge.back.x),.0015),label+' meeting stile clearance')
    assert(near(sign*(edge.front.x-edge.back.x),.005),label+' meeting stile arris')
  }
}

// Probe the centre of each cell through a 20 cm slab around its leaf.
// The finite depth excludes the opposite door. Interpolate the column
// batter along the uprights, including on the partially opened leaves.
function sightlines({vertical,across},all,width,height,label){
  function at(bar,y){
    const low=new Box3(),high=new Box3()
    for(const tri of bar.triangles)for(const point of tri)(point.y<bar.center.y?low:high).expandByPoint(point)
    return low.getCenter(new Vector3()).lerp(high.getCenter(new Vector3()),(y-bar.box.min.y)/bar.height)
  }
  const ys=across.map(bar=>bar.center.y)
  const pitch=(ys.at(-1)-ys[0])/(ys.length-1)
  assert(Math.abs((ys.length+1)*pitch-height)<.001,label+' lattice height')
  // Allow for the small taper on either side of the mid-height plane.
  assert(Math.abs(vertical[0].height-height-.004)<.001,label+' vertical shoulders')
  const middle=(ys[0]+ys.at(-1))*.5
  const span=at(vertical.at(-1),middle).distanceTo(at(vertical[0],middle))
  assert(Math.abs(span*(vertical.length+1)/(vertical.length-1)-width)<.013,label+' clear width')
  assert(pitch>.06&&pitch<.19)
  assert(ys.every((y,i)=>Math.abs(ys[0]+pitch*i-y)<.004),'uneven row spacing')
  for(let j=0;j<=ys.length;j++){
    const y=ys[0]+(j-.5)*pitch
    const a=at(vertical[0],y),b=at(vertical.at(-1),y)
    const step=b.sub(a).divideScalar(vertical.length-1)
    assert(step.length()>.055&&step.length()<.20)
    assert(vertical.every((bar,i)=>at(bar,y).distanceTo(a.clone().addScaledVector(step,i))<.004),'uneven column spacing')
    const perpendicular=new Vector3(-step.z,0,step.x).normalize()
    const possible=all.filter(({box})=>box.min.y<=y&&y<=box.max.y)
    const hit=new Vector3()
    for(let k=0;k<=vertical.length;k++){
      const through=new Ray(a.clone().addScaledVector(step,k-.5).addScaledVector(perpendicular,-.1),perpendicular)
      for(const {box,triangles} of possible){
        if(!through.intersectsBox(box))continue
        for(const tri of triangles){
          if(through.intersectTriangle(...tri,false,hit))assert(hit.distanceTo(through.origin)>.20,'obstructed lattice cell')
        }
      }
    }
  }
}

// Facade sequence starts at south. The leftmost light is 0, the four
// central leaves are 2–5, and the two right lights are 6 and 7.
function expected(floor,face,j){
  const outer=j<2||j>=6
  if(outer){
    if(face===6&&floor>=4)return [4,7]
    if(floor===5)return [4,face===7||(face===5&&j===6)?7:8]
    return [5,9]
  }
  if(face%2===0){
    if(floor===5&&((face===6&&j===5)||(face===2&&j===2)))return [3,8]
    return [floor===2?4:3,9]
  }
  if(face===7&&floor===3)return [j<4?5:4,9]
  if(face===7&&floor===4)return [j<4?4:5,j===3?8:9]
  if(floor===5)return [4,face===7&&j===2?7:8]
  return [floor===3?4:5,9]
}

// Clear dimensions of single lights, after deducting both stiles.
// Columns are side bay, diagonal centre bay and hinged doorway.
const apertures=[
  [[567,1015],[659,1026],[413,989]],
  [[573,967],[505,944],[326,970]],
  [[516.5,938],[492,932],[318,960]],
  [[435,846],[440,850],[297,932]]
]

export function checkWindows(doc,attribute,name){
  const faces=Array.from({length:32},()=>({lights:[],frames:[],panels:[],all:[]}))
  const root=new Group(),records=new Map()
  // Exercise both ordinary nodes and GPU batches through the same split
  // as the viewer. Never infer which elevations changed from the mask itself.
  for(const node of doc.nodes){
    if(node.mesh==null)continue
    const mesh=doc.meshes[node.mesh]
    for(const part of mesh.primitives){
      if(part.material<61||part.material>66)continue
      if(!records.has(part))records.set(part,geometry(doc,attribute,part))
      const obj=instances(node,records.get(part),doc.materials[part.material],attribute)
      obj.name=mesh.name
      obj.userData.source=part.indices
      root.add(obj)
    }
  }
  const sources=new Map([...records.keys()].map(p=>[p.indices,p]))
  separateScreens(root)
  const matrix=new Matrix4(),seen=new Set()
  let delta=0
  root.updateMatrixWorld(true)
  for(const obj of root.children){
    const part=sources.get(obj.userData.source)
    const floor=Number(obj.name[1])
    const sides=[]
    for(let k=0;k<(obj.isInstancedMesh?obj.count:1);k++){
      if(obj.isInstancedMesh){
        obj.getMatrixAt(k,matrix)
        matrix.premultiply(obj.matrixWorld)
      }else matrix.copy(obj.matrixWorld)
      sides.push((8+Math.round(Math.atan2(matrix.elements[8],matrix.elements[10])*4/Math.PI))%8)
    }
    const g=obj.geometry
    const sid=g.userData.sid
    if(sid!=null){
      assert(sid<65535&&!seen.has(sid),'duplicate window visibility ID')
      seen.add(sid)
    }
    const removed=[]
    if(part.material===65&&floor>=4){
      const initial=attribute(part.attributes.POSITION)
      const lateral=Math.max(...initial.filter((_,i)=>i%3===0))
      const outer=lateral>2
      const slant=!outer&&lateral>1.1
      const first=sides[0]
      if(outer&&(first===6||(floor===5&&first===7)))removed.push(11,23,35,47)
      if(outer&&floor===5&&first===5)removed.push(35)
      if(slant&&floor===5&&first===7)removed.push(11)
      if(slant&&floor===4&&first===7)removed.push(25)
      // On the east and west, only one fixed door light loses a bar.
      // The merged geometry puts both fixed leaves before the open pair.
      if(lateral>.65&&lateral<1.1&&floor===5){
        if(first===2)removed.push(11)
        if(first===6)removed.push(23)
      }
    }
    const pieces=members(fitted(g,obj.material,attribute,part,removed),part.material)
    delta+=sides.length*(g.index.count-attribute(part.indices).length)/3
    const grids=part.material===65?leaves(pieces):[]
    for(const side of sides){
      const f=faces[8*(floor-2)+side]
      f.all.push(...pieces)
      f.lights.push(...grids)
      if(part.material===63)f.frames.push(...pieces)
      if(part.material===64)for(let i=0;i<pieces.length;i+=3)f.panels.push(pieces.slice(i,i+3))
    }
  }
  let cells=0,pairs=0
  for(const [i,{lights,frames,panels,all}] of faces.entries()){
    const floor=2+Math.floor(i/8),face=i%8
    assert.equal(lights.length,8,'leaves per face')
    lights.sort((a,b)=>a.x-b.x)
    assert.equal(frames.length,8)
    assert.equal(panels.length,8)
    frames.sort((a,b)=>a.center.x-b.center.x)
    panels.sort((a,b)=>a[0].center.x-b[0].center.x)
    for(const [j,light] of lights.entries()){
      const [cols,rows]=expected(floor,face,j)
      const opening=floor<=3&&face===4?23:87
      const angle=face%2===0&&(j===3||j===4)?(j===3?-opening:opening):0
      const label=name+' L'+floor+' face '+face+' leaf '+j
      assert(Math.abs(light.angle-angle)<.25,label+' hinge orientation')
      assert.deepEqual([light.vertical.length+1,light.across.length+1],[cols,rows],label+' lattice')
      const type=j<2||j>=6?0:face%2?1:2
      const west=floor===4&&face===6&&type===0
      const [w,h]=west?[501.5,902]:apertures[floor-2][type]
      const grid=frames[j].openings[2]
      assert(Math.abs(grid.width-w/1000)<.00051&&near(grid.high-grid.low,h/1000),label+' clear opening')
      checkJoinery(frames[j],panels[j],light,floor,type,west,label)
      if(type!==2&&j%2===0){
        checkPair(frames[j],frames[j+1],label)
        pairs++
      }
      sightlines(light,all,w/1000,h/1000,label)
      cells+=cols*rows
    }
  }
  assert.equal(cells,9626)
  assert.equal(pairs,96)
  assert.equal(delta,12*(96+16-17)+256*(frameTriangles-100-24),'window triangle budget')
  console.log(name,'verified 256 leaves across 32 faces,',cells,'clear lattice cells, net triangles',delta)
}
