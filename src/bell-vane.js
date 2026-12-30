import {BufferAttribute,BufferGeometry,Float32BufferAttribute} from 'three'

// Missing on these representative castings only. Keep each addition in the
// tongue primitive so its rigid motion and material match the original wire.
// The original GLB omits whole rows of vanes. Restore the fittings before
// applying the few observed exceptions. Sector zero is the east end of
// the south eave. Sector seven is its west end. See README for photographs.
// The two ends of the second SE eave have opposite arrangements.
// Sector 0 (c2, se2 left) carries the inboard bell, sector 1 (e2,
// se2 right, ea2 left) the outboard bell. b2 shows both at sector 7.
// Bit masks follow actual corner bearings, including reordered instances.
export function missingBell(level,inside){
  return level===2?1<<inside:0
}
export function fitBellMask(g,level,mid){
  const p=g.attributes.position
  let mask=g.attributes.bellVane
  if(!mask){
    mask=new BufferAttribute(new Uint8Array(p.count),1)
    g.setAttribute('bellVane',mask)
  }
  if(level===2)for(let i=0;i<p.count;i++){
    mask.array[i]|=missingBell(level,Number(p.getZ(i)<mid))
  }
}

const bareHooks=[[0,0],[0,0],[0,0],[0,1<<7],[1,1],[0,0]]
export const bellTurns=[.13,.46,-.22,1.20,.07,-.34,.43,.38,.53,-.115,1.13,.11]
const missing=[[],[],[0],[1],[0,1],[1]]

// Contact in the local frame, before scaling. The original links are
// pentagonal, the additional links square. Keep both through the LOD swap.
// Drop of the link, extra drop of the hanging plate, then the effective
// thickness, asymmetric bevel and projected radius at the eye (mm).
export const vaneSeat=bellTurns.map((_,k)=>missing[k>>1].includes(k&1)
  ? [5.207,4.010,1.34,.298,2.18]
  : k===1?[5.30,4.319,1.398,.392,3.713]:[5.30,4.32,1.342,.304,2.826])

export function addVanes(g,level,pins,scales){
  if(g.attributes.bellVane)return
  const first=g.attributes.position.count
  const xyz=[],uv=[],rgb=[],faces=[],wire=[],masks=[]
  const offset=(level*3%8)/8
  for(const j of missing[level]){
    const [x,y,z,axis]=pins[j],i=2*level+j
    const angle=axis-Math.PI/4-bellTurns[i]
    const scale=scales[i],c=Math.cos(angle),s=Math.sin(angle)
    const extra=level===4?.074:0
    const [wireDrop,plateDrop]=vaneSeat[i]
    function vertex([a,h,b],u,v,color){
      const index=xyz.length/3
      masks.push(bareHooks[level][j])
      const fall=(wireDrop+(u>.62?plateDrop:0))*.001
      xyz.push(x+scale*(a*c+b*s),y-scale*(h+extra-.096+fall),z+scale*(b*c-a*s))
      uv.push(u+offset,v)
      rgb.push(...color)
      return index
    }
    function quad(a,b,d,e){
      faces.push(a,b,d,a,d,e)
    }

    // Vertical loop in the plane perpendicular to the vane. Its upper
    // arc passes inside the hook, the lower arc through the pierced neck.
    const n=8,m=4
    // Center a segment in each opening to clear both ends of the swing.
    const width=.016,length=.022/Math.cos(Math.PI/n),radius=.0024
    for(let a=0;a<=n;a++){
      const t=2*Math.PI*(a%n+.5)/n,ct=Math.cos(t),st=Math.sin(t)
      const k=1/Math.hypot(width*ct,length*st)
      for(let b=0;b<=m;b++){
        const w=2*Math.PI*(b%m)/m,d=k*Math.cos(w)
        const point=[radius*Math.sin(w),.367-(length+radius*width*d)*ct,(width+radius*length*d)*st]
        const q=vertex(point,.24+.16*a/n,.24+.06*b/m,[.350,.319,.300])
        const r=Math.sin(w),f=length*d*st
        wire.push(q,r*c+f*s,width*d*ct,f*c-r*s)
        if(a&&b)quad(q-m-2,q-1,q,q-m-1)
      }
    }

    const skew=[0,0,.003,-.009,0,-.012][level]
    const outline=[[-.008,.376],[.008,.376],[.028,.400],[.041,.516+skew],
                   [-.043,.516-skew],[-.027,.400]]
    const hole=Array.from({length:6},(_,k)=>{
      const a=(60*k-120)*Math.PI/180
      return [.007*Math.cos(a),.389+.007*Math.sin(a)]
    })
    const neck=[0,1,2,3,4,5]
    function sheet([a,h],sign){
      const t=(h-.376)/.14
      return [a+.002*t*t,h,sign*.00135+1.32*a*a+t*a*.072-.002*Math.sin(t*Math.PI)]
    }
    function plate(point,sign){
      const [a,h]=point
      const shade=.96*(.48+.62*Math.min(1,(h-.374)/.063))*(Math.abs(a)>.031?1.38:1)
      const color=level===3?[.45,.362,.34]:[.43,.29,.25]
      return vertex(sheet(point,sign),.703+a/.71,.147+(h-.376)/.34,color.map(v=>v*shade))
    }
    for(const sign of [1,-1]){
      const outer=outline.map(v=>plate(v,sign)),inner=hole.map(v=>plate(v,sign))
      for(let k=0;k<outer.length;k++){
        const next=(k+1)%outer.length
        const a=outer[k],b=outer[next],d=inner[neck[k]],e=inner[neck[next]]
        if(sign>0){
          faces.push(a,d,b)
          if(d!==e)faces.push(b,d,e)
        }else{
          faces.push(a,b,d)
          if(d!==e)faces.push(b,e,d)
        }
      }
    }
    // Separate rim vertices preserve a hard edge at both sheet faces.
    for(const rim of [outline,hole]){
      const color=(rim===outline?[.82,.68,.53]:[.18,.14,.11]).map(v=>v*.96)
      for(let k=0;k<rim.length;k++){
        const a=rim[k],b=rim[(k+1)%rim.length]
        const p=vertex(sheet(a,1),.65,.17,color)
        vertex(sheet(b,1),.70,.17,color)
        vertex(sheet(b,-1),.70,.18,color)
        vertex(sheet(a,-1),.65,.18,color)
        if(rim===outline)quad(p,p+1,p+2,p+3)
        else quad(p,p+3,p+2,p+1)
      }
    }
  }

  const added=xyz.length/3
  const mask=new Uint8Array(first+added)
  mask.set(masks,first)
  g.setAttribute('bellVane',new BufferAttribute(mask,1))
  if(!added)return
  const part=new BufferGeometry()
  part.setAttribute('position',new Float32BufferAttribute(xyz,3))
  part.setAttribute('uv',new Float32BufferAttribute(uv,2))
  part.setIndex(faces)
  part.computeVertexNormals()
  // Smooth both sides of the wire's UV seam, even on the three-sided LOD.
  for(let k=0;k<wire.length;k+=4){
    part.attributes.normal.setXYZ(wire[k],wire[k+1],wire[k+2],wire[k+3])
  }
  if(g.attributes.tangent)part.computeTangents()

  // Extend the existing attribute formats, including normalised RGBA8.
  // Do not recalculate any of the fitted striker's normals or tangents.
  for(const [name,attr] of Object.entries(g.attributes)){
    if(name==='bellVane')continue
    const {array,itemSize}=attr
    const data=new array.constructor(array.length+added*itemSize)
    data.set(array)
    const extended=new BufferAttribute(data,itemSize,attr.normalized)
    if(name==='color'){
      for(let k=0;k<added;k++){
        extended.setXYZ(first+k,rgb[3*k],rgb[3*k+1],rgb[3*k+2])
        if(itemSize===4)extended.setW(first+k,1)
      }
    }else if(part.attributes[name]){
      const source=part.attributes[name]
      if(attr.normalized){
        // The overview stores signed 16-bit tangents.
        for(let k=0;k<added;k++)for(let q=0;q<itemSize;q++){
          extended.setComponent(first+k,q,source.getComponent(k,q))
        }
      }else data.set(source.array,array.length)
    }
    g.setAttribute(name,extended)
  }
  const old=g.index.array
  const index=new old.constructor(old.length+faces.length)
  index.set(old)
  for(let i=0;i<faces.length;i++)index[old.length+i]=first+faces[i]
  g.setIndex(new BufferAttribute(index,1))
}
