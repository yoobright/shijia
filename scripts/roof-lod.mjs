// Subpixel detail for circular parts in the full-tower view. Retain the
// measured axes and every profile station. Only the angular step changes.
// The high and low variants share all attributes including UVs, AO and
// tangents. This never rewrites GLB indices or duplicates vertex buffers.
import {BufferGeometry,BufferAttribute} from 'three'

// Topology follows Drawing.cap / Drawing.link, hip_tiles.field and roof.build.
// Fall back to the original mesh if a future export has a different layout.
// Closed round rafters share their front faces with the end-grain material.
// Choose one resolution per complete rafter, including both of its caps.
export function farIndices(part,props){
  const result={}
  if(part==='筒瓦'){
    for(const key of ['cap','cap2']){
      const obj=props[key]
      if(!obj||obj.t.length%36)continue
      const out=[]
      for(let i=0;i<obj.t.length;i+=12)if(!pair(obj,i,out))return {}
      result[key]=new obj.t.constructor(out)
    }
  }else if(part==='椽列与飞子'){
    const {timber:shaft,end:face}=props
    if(!shaft||!face)return {}
    const sides=[],heads=[]
    let a=0,b=0
    while(a<shaft.t.length){
      const start=a,old=sides.length
      let usable=true
      // A closing triangle fan is the only place where three consecutive
      // triangles have the same first corner. Length varies by purlin.
      do{
        if(a+102>shaft.t.length)return {}
        for(let i=0;i<6;i++,a+=12)if(!pair(shaft,a,sides))usable=false
      }while(!same(shaft,a,a+6))
      if(b+36>face.t.length)return {}
      if(usable){
        heads.push(...face.t.subarray(b,b+6)) // Square flying-rafter end.
        cap(face.t,b+6,0,heads)
        cap(shaft.t,a,1,sides)
      }else{
        sides.length=old
        sides.push(...shaft.t.subarray(start,a+30))
        heads.push(...face.t.subarray(b,b+36))
      }
      a+=30
      b+=36
    }
    if(b===face.t.length && sides.length<shaft.t.length){
      result.timber=new shaft.t.constructor(sides)
      result.end=new face.t.constructor(heads)
    }
  }
  return result
}

function same({t,pos},i,j){
  const a=3*t[i],b=3*t[j]
  return a===b||(pos[a]===pos[b]&&pos[a+1]===pos[b+1]&&pos[a+2]===pos[b+2])
}
function pair(obj,k,out){
  const {t,uv}=obj
  // Avoid crossing UV cuts at bends. The tighter the bend, the more
  // the strips diverge. Keep the full profile in that case.
  if(!same(obj,k+1,k+6)||!same(obj,k+2,k+11))return false
  const area=(a,b,c)=>{
    const i=2*t[k+a],j=2*t[k+b],l=2*t[k+c]
    return (uv[j]-uv[i])*(uv[l+1]-uv[i+1])-(uv[j+1]-uv[i+1])*(uv[l]-uv[i])
  }
  // Discard the reduction when one face would reverse or the area
  // density of the combined strip would change by more than 40%.
  const a=area(0,7,8)/(area(0,1,2)+area(6,7,8))
  const b=area(0,8,5)/(area(3,4,5)+area(9,10,11))
  if(!(a>.6&&a<1.4&&b>.6&&b<1.4))return false
  out.push(t[k],t[k+7],t[k+8],t[k],t[k+8],t[k+5])
  return true
}
function cap(t,k,offset,out){
  const rim=i=>t[k+(i<2?i:3*i-4)]
  for(let i=2;i<10;i+=2)out.push(rim(offset),rim(i+offset),rim(i+2+offset))
}

export function roofDetail(root){
  const variants=new Map(),parts=[]
  root.traverse(group=>{
    const part=group.name.match(/·(椽列与飞子|筒瓦)/)?.[1]
    if(!part||!group.children.length)return
    const rows=group.children.filter(m=>m.isMesh&&m.geometry.index)
    if(!rows.length)return
    if(!variants.has(rows[0].geometry)){
      const props={}
      for(const {geometry:g,material:m} of rows){
        props[m.userData.geometryMaterial]={t:g.index.array,pos:g.attributes.position.array,uv:g.attributes.uv.array}
      }
      const indices=farIndices(part,props)
      for(const {geometry:full,material:m} of rows){
        const idx=indices[m.userData.geometryMaterial]
        let far=null
        if(idx){
          far=new BufferGeometry()
          for(const [key,a] of Object.entries(full.attributes))far.setAttribute(key,a)
          far.setIndex(new BufferAttribute(idx,1))
          far.boundingBox=full.boundingBox
          far.boundingSphere=full.boundingSphere
        }
        variants.set(full,far)
      }
    }
    for(const mesh of rows){
      const full=mesh.geometry,far=variants.get(full)
      if(far)parts.push({mesh,full,far})
    }
  })
  let reduced=false
  return (camera,pixels,nearest)=>{
    const scale=pixels*camera.projectionMatrix.elements[5]*.5/Math.max(.001,nearest)
    // Largest chord deviation is 12 mm. Hysteresis prevents a flicker
    // around the transition. Use the actual framebuffer density on HiDPI.
    const next=scale<(reduced?36:31)
    if(next===reduced)return
    reduced=next
    for(const {mesh,full,far} of parts)mesh.geometry=next?far:full
  }
}
