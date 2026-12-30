// Lower gallery infill between the five brackets of an octagonal face.
// The backing is scribed to the full slope of each block, including the
// little step at the foot of the centre block. Coordinates are metres.
import {BufferAttribute,BufferGeometry,ShapeUtils,Vector2} from 'three'
import {remove,replaceStock} from './paired-seats.js'

const step=Math.SQRT2-1,cos=Math.cos(Math.PI/8)
const levels=[
  [11.249028,16.720,2.135],
  [10.762564,25.500,1.9475],
  [10.257993,34.210,1.8975],
  [9.712381,42.375,1.851]
]
const near=(a,b)=>Math.abs(a-b)<.000012

// The west and southeast photographs show different kinds of returns,
// even at the same height.
// Never replicate a single opening with the eight-fold timber batch.
export function separateGalleryLights(root){
  const add=[],frames=[]
  let timber
  root.traverse(o=>{
    if(!o.isMesh)return
    if(o.material.name==='timber')timber=o.material
    const g=o.geometry
    if(g.userData.eye||g.userData.fourth)return
    const upper=o.material.name==='cedar_wood32'
    if(!upper&&o.material.name!=='under')return
    if(!g.boundingBox)g.computeBoundingBox()
    const {min,max}=g.boundingBox
    let second
    if(upper){
      // The two upper infills are replaced at full precision in both
      // streams. Isolate only the photographs' own orientation.
      const sid=g.userData.sid
      second=sid==null?near(min.y,levels[0][1]+.212):sid===222
      if(!second&&(sid==null?!near(min.y,levels[2][1]+.212):sid!==451))return
      if(max.z<levels[second?0:2][0]+1.25)return
    }else{
      if(g.userData.chunk||max.x<4)return
      second=min.y<=levels[0][1]
      const [r,base]=levels[second?0:2],p=g.attributes.position
      if(min.y>base||max.y<base)return
      let match=false
      for(let j=0;j<p.count;j++)if(near(p.getY(j),base-.004)&&near(p.getZ(j),r-.088)){match=true;break}
      if(!match)return
    }
    const matrix=o.matrixWorld.clone(),batch=o.isInstancedMesh
    for(let i=(batch?o.count:1)-1;i>=0;i--){
      if(batch){o.getMatrixAt(i,matrix);matrix.premultiply(o.matrixWorld)}
      const {8:x,10:z}=matrix.elements
      const nw=near(x,-Math.SQRT1_2)&&near(z,-Math.SQRT1_2)
      const se=!second&&near(x,Math.SQRT1_2)&&near(z,Math.SQRT1_2)
      const north=!second&&near(z,-1)
      const eye=north?'n':upper&&!second?'':se?'se':nw&&!upper?'nw':near(x,-1)&&near(z,0)?'w':''
      if(!eye)continue
      const split=batch&&o.count>1,target=split?o.clone():o
      target.geometry=g.clone()
      target.geometry.userData={...g.userData,eye}
      if(upper)target.geometry.userData.chunk=''
      if(second){
        target.name=upper?'二平座 · 西面枋间墙':nw?'二平座 · 西北墙脚':'二平座 · 西面墙脚'
      }else{
        if(upper)target.name='四平座 · 北面枋间墙'
        else target.name=north?'四平座 · 北面墙脚':eye==='se'?'四平座 · 东南外间':eye==='nw'?'四平座 · 西北横棂':'四平座 · 西面板口'
        if(!upper)frames.push([o.parent,target,eye])
      }
      if(split){
        const data=o.instanceMatrix.array
        target.count=1
        target.instanceMatrix.array.set(data.subarray(i*16,i*16+16),0)
        data.copyWithin(i*16,(i+1)*16,o.count*16)
        o.count--
        o.instanceMatrix.needsUpdate=target.instanceMatrix.needsUpdate=true
        o.boundingBox=o.boundingSphere=target.boundingBox=target.boundingSphere=null
        add.push([o.parent,target])
      }
    }
  })
  for(const [parent,mesh] of add)parent.add(mesh)
  for(const [parent,target,eye] of frames){
    // The rail is sun-bleached timber, not the dark backing behind it.
    // Use the existing timber response, including its roughness map.
    if(!timber)continue
    target.geometry.userData.frame=true
    const frame=target.clone()
    frame.geometry=panels(2,eye,false,1)
    frame.geometry.userData={mat:26,galleryFrame:true}
    frame.material=timber
    if(eye==='nw'){
      frame.name='四平座 · 西北横棂'
      target.name='四平座 · 西北横窗'
    }else frame.name=eye==='n'?'四平座 · 北面短竖档':eye==='se'?'四平座 · 东南横竖棂':'四平座 · 槛上短件'
    frame.boundingSphere=frame.boundingBox=null
    parent.add(frame)
  }
}

const templates=new Map()
function panels(i,eye,recessed,mode=0){
  const [r,y,pitch]=levels[i],X=r*step
  const lip=recessed?-.088:.043,back=recessed?-.20:lip-.140
  const pos=[],tex=[],color=[],index=[]
  // [x, height, optional mitre slope]. The rear edge of an angled cut
  // runs inboard along the same plane as the front, also at the hip.
  function extrude(loop,sign,front=lip,rear=back,stock=0){
    if(mode&&!!stock!==(mode===1))return
    const outline=loop.map(([x,h,m=0])=>[sign*x,h,sign*m])
    if(sign<0)outline.reverse()
    const face=outline.map(([x,h,m])=>new Vector2(x+front*m,h))
    const triangles=ShapeUtils.triangulateShape(face,[])
    function point(j,z){
      const [x,h,m]=outline[j]
      return [x+z*m,h,z]
    }
    function put([x,h,z],side=false,cap=false){
      pos.push(x,y+h,r+z)
      if(stock===1)tex.push(.17+(cap?z:h)/2.36,.72+(side&&!cap?z:x)/1.26)
      else if(stock)tex.push(.19+(side&&!cap?z:x)/2.36,.43-(cap?z:h)/1.26)
      else tex.push(.111+((r+lip)*step+(side&&!cap?z:x))/2.29,.227-((cap?z:h)+.004)/1.13)
      const light=(front===slotBack?.518:1)*(stock===1?162:stock===2?209:stock===3?229:117-26*h)*
        (side?.73:1)*(z===front?1:stock?.66:.41)
      if(stock)color.push(Math.round(light*(stock===1?.90:.716)),Math.round(light*.985),Math.round(light*1.11),255)
      // Match the inter-beam infill. Neither the sunken fifth-storey
      // opening nor the returns of the two west lights are opaque plaster.
      else color.push(Math.round(light),Math.round(light*1.043),Math.round(light*1.117),
        recessed?255:Math.round(250*h/H))
    }
    for(const z of [front,rear]){
      const start=pos.length/3
      for(let j=0;j<outline.length;j++)put(point(j,z))
      for(const [a,b,c] of triangles)index.push(start+a,start+(z===front?b:c),start+(z===front?c:b))
    }
    for(let j=0;j<outline.length;j++){
      const k=(j+1)%outline.length,start=pos.length/3
      for(const v of [point(j,front),point(j,rear),point(k,rear),point(k,front)])put(v,true,outline[j][1]===outline[k][1])
      index.push(start,start+1,start+2,start,start+2,start+3)
    }
  }
  // Twenty microns of side clearance survive both float32 packings of
  // the sloping cheeks. Keep the horizontal sills and ledges in contact.
  const H=.195,gap=.00002,slotBack=-.063
  const centre=[[.21+gap,H],[.21+gap,.142],[.145+gap,.032],[.300+gap,.032]]
  const post=[[pitch-.185-gap,0],[pitch-.260-gap,.14625],[pitch-.260-gap,H]]
  for(const s of [-1,1]){
    const outer=[[pitch+.185+gap,0],[X-(.1398+gap)/cos,0,step],[X-(.25345+gap)/cos,.1,step],
      [X-(.25345+gap)/cos,H,step],[pitch+.260+gap,H],[pitch+.260+gap,.14625]]
    // 2008 #440/441 and 2013 13:04:13, 13:07:43, 13:08:52. Both
    // sides of the W/NW corner retain a sill under the short recess.
    // The photographs cannot establish its depth. Close the back.
    if(i===0&&eye===(s<0?'w':'nw')){
      const [a,b,h]=s<0?[2.535,3.68,.108]:[2.54,3.73,.112]
      outer.splice(4,0,[b,H],[b,h],[a,h],[a,H])
      extrude([[a,h],[b,h],[b,H],[a,H]],s,slotBack)
    }
    if(i===2&&eye==='se'&&s>0){
      // Zhangzhugang 12:54:38 and 12:54:46 under 天子萬歲. Uneven
      // groups of 3, 3, 1 and 1 behind one continuous front bar.
      // Infer depth from the NW rail; keep the two bearing planes flush.
      const a=2.30,b=3.65,w=.058,left=a+w,right=b-w
      extrude([outer[0],[a,0],[a,H],...outer.slice(4)],s)
      extrude([[b,0],...outer.slice(1,4),[b,H]],s)
      for(const x of [a,right])extrude([[x,0],[x+w,0],[x+w,H],[x,H]],s,.038,-.078,1)
      extrude([[left,.080],[right,.080],[right,.116],[left,.116]],s,.036,-.009,2)
      for(const f of [.14,.21,.27,.39,.45,.51,.69,.82]){
        const x=left+(right-left)*f,d=.021
        extrude([[x-d,0],[x+d,0],[x+d,H],[x-d,H]],s,-.009,-.054,1)
      }
    }else extrude(outer,s)
    if(i===2&&eye==='n'){
      // 2008 views 555, 556. Two narrow lights above a continuous
      // sill, with a pair of short jambs on either side of the centre.
      // The roof masks the sill in the 2025 frontal photograph. Close
      // the back and bound each jamb by the clearance of its own dou.
      const a=.309,b=1.629,h=.081,w=.064
      extrude([[.300+gap,0],...post,[b,H],[b,h],[a,h],[a,H],...centre],s)
      extrude([[a,h],[b,h],[b,H],[a,H]],s,slotBack)
      for(const x of [a,s<0?1.405:1.487])
        extrude([[x,h],[x+w,h],[x+w,H],[x,H]],s,.038,slotBack,1)
    }else if(i===2&&s===-1&&eye==='nw'){
      // A short horizontal rail meets the two uprights. Retain the
      // two lights above and below. Neither upright rests on a void.
      const a=.312,b=1.576,w=.116
      extrude([[.300+gap,0],[a,0],[a,H],...centre],s)
      extrude([[b,0],...post,[b,H]],s)
      for(const x of [a,b-w])extrude([[x,0],[x+w,0],[x+w,H],[x,H]],s,.038,-.078,1)
      extrude([[a+w,.080],[b-w,.080],[b-w,.116],[a+w,.116]],s,.036,-.009,2)
    }else if(i===2&&s===1&&eye==='w'){
      // Short, pale pieces sit on the sill toward the southern end.
      // The photo does not establish their material or a later repair.
      for(let k=0;k<4;k++){
        const x=1.021+k*.145,t=[.039,.048,.045,.042][k]
        extrude([[x,0],[x+.139,0],[x+.139,t],[x,t]],s,.061-.004*k,-.086,3)
      }
    }else extrude([[.300+gap,0],...post,...centre],s)
  }
  const g=new BufferGeometry()
  g.setAttribute('position',new BufferAttribute(new Float32Array(pos),3))
  g.setAttribute('uv',new BufferAttribute(new Float32Array(tex),2))
  g.setAttribute('color',new BufferAttribute(new Uint8Array(color),4,true))
  g.setIndex(index)
  g.computeVertexNormals()
  g.computeTangents()
  return g
}

export function fitGalleryPanels(g,i){
  const [r,h]=levels[i],recessed=!!g.userData.southRebate
  const front=r+(recessed?-.088:.043)
  if(!remove(g,(x,y,z)=>(near(y,h-.004)||near(y,h+.300))&&
    (near(z,front)||near(z,r-.200))&&near(Math.abs(x),z*step)))return
  const eye=g.userData.eye||'',frame=!!g.userData.frame,key=i+eye+(recessed?'s':frame?'f':'')
  if(!templates.has(key))templates.set(key,panels(i,eye,recessed,frame?2:0))
  replaceStock(g,templates.get(key))
}
