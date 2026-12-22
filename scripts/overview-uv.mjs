// Recover surface charts at hard seams after a geometric edge collapse.
// On wood, in particular, vertices coincident in space may lie on unrelated
// cuts of a plank. Do not interpolate from one UV island into another.
import {Vector3} from 'three'

const point=(array,i)=>new Vector3().fromArray(array,i*3)
function triangle(pos,ix,i){
  const o=point(pos,ix[i]),a=point(pos,ix[i+1]).sub(o),b=point(pos,ix[i+2]).sub(o)
  const cross=new Vector3().crossVectors(a,b)
  const area=cross.length(),n=cross.normalize()
  return {o,a,b,area,n}
}

// The top three quarters repeat along the timber. The bottom quarter
// contains six separate 40 cm end cuts. A collapse near an arris must
// never leave a triangle interpolating between these different woods.
const cutAt=(uv,j)=>uv[j+1]<.75?-1:Math.floor(uv[j]*6)
function keepOnWood(uv,start,cut){
  // Move only the repaired chart. Preserve its orientation and scale
  // unless a collapsed corner spans more than the width of the island.
  for(let axis=0;axis<2;axis++){
    if(axis===0&&cut<0)continue
    const j=start*2+axis
    const low=Math.min(uv[j],uv[j+2],uv[j+4])
    const high=Math.max(uv[j],uv[j+2],uv[j+4])
    const left=axis===0?cut/6:cut<0?0:.75
    const right=axis===0?(cut+1)/6:cut<0?.75:1
    const pad=axis===0?.008:.012
    const scale=Math.min(1,(right-left-2*pad)/(high-low))
    const origin=Math.max(left+pad,Math.min(low,right-pad-(high-low)*scale))
    for(let i=j;i<j+6;i+=2)uv[i]=origin+(uv[i]-low)*scale
  }
}

export function restoreCharts(at,idx,raw,period,bracket=false){
  const {POSITION:p,TEXCOORD_0:uv,NORMAL:n,TANGENT:t}=at
  if(!period)return 0
  const [w,h]=period
  const patches=[]
  for(let i=0;i<idx.length;i+=3){
    const a=idx[i]*2,b=idx[i+1]*2,c=idx[i+2]*2
    const det=(uv[b]-uv[a])*(uv[c+1]-uv[a+1])-(uv[b+1]-uv[a+1])*(uv[c]-uv[a])
    const face=triangle(p,idx,i)
    const scale=-det*w*h/face.area
    const split=bracket&&(cutAt(uv,a)!==cutAt(uv,b)||cutAt(uv,a)!==cutAt(uv,c))
    if(split||!(scale>.33&&scale<3)||[0,1,2].some(k=>point(n,idx[i+k]).dot(face.n)<.03))patches.push(i)
  }
  if(!patches.length)return 0

  // Recover the source face that best matches the new surface at a
  // surviving corner. Transport its grain along the new tangent plane.
  const adjacency=new Map()
  const key=i=>p[i*3]+','+p[i*3+1]+','+p[i*3+2]
  for(let j=0;j<raw.length;j++){
    const k=key(raw[j])
    if(!adjacency.has(k))adjacency.set(k,[])
    adjacency.get(k).push(j)
  }
  const old=Object.fromEntries(Object.entries(at))
  for(const [name,v] of Object.entries(old)){
    const a=new v.constructor(v.length+patches.length*3*(v.length/(p.length/3)))
    a.set(v)
    at[name]=a
  }
  let next=p.length/3
  for(const i of patches){
    const face=triangle(p,idx,i)
    let match=-2,ref
    for(let k=0;k<3;k++)for(const j of adjacency.get(key(idx[i+k]))){
      const base=j-j%3
      const src=triangle(p,raw,base)
      const score=face.n.dot(src.n)
      if(score>match){
        const b=raw[base],c=raw[base+1],d=raw[base+2]
        const du=uv[2*c]-uv[2*b],dv=uv[2*c+1]-uv[2*b+1]
        const ds=uv[2*d]-uv[2*b],dt=uv[2*d+1]-uv[2*b+1]
        const U=src.a.clone().multiplyScalar(-dt).addScaledVector(src.b,dv)
        const V=src.b.clone().multiplyScalar(-du).addScaledVector(src.a,ds)
        const wu=U.length()/(dv*ds-du*dt),hv=V.length()/(dv*ds-du*dt)
        ref={id:raw[j],U,wu,hv}
        match=score
      }
    }
    const {id,U,wu,hv}=ref
    U.projectOnPlane(face.n)
    if(U.lengthSq()<1e-24)U.copy(face.a)
    U.normalize()
    const V=U.clone().cross(face.n).normalize()
    const anchor=point(p,id)
    for(let k=0;k<3;k++){
      const j=idx[i+k],d=point(p,j).sub(anchor)
      at.POSITION.set(p.subarray(3*j,3*j+3),next*3)
      at.COLOR_0.set(old.COLOR_0.subarray(4*j,4*j+4),next*4)
      at.TEXCOORD_0[next*2]=uv[id*2]+d.dot(U)/Math.max(w/2,Math.min(2*w,wu))
      at.TEXCOORD_0[next*2+1]=uv[id*2+1]+d.dot(V)/Math.max(h/2,Math.min(2*h,hv))
      const normal=point(n,j)
      if(normal.dot(face.n)<.6)normal.copy(face.n)
      normal.normalize().toArray(at.NORMAL,3*next)
      if(t){
        U.clone().projectOnPlane(normal).normalize().toArray(at.TANGENT,4*next)
        at.TANGENT[4*next+3]=-1
      }
      idx[i+k]=next++
    }
    if(bracket)keepOnWood(at.TEXCOORD_0,next-3,cutAt(uv,id*2))
  }
  return patches.length
}
