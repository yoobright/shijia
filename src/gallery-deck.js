import {finishTimber} from './timber-frame.js'
import {railCourses} from './rail-bearings.js'
// Keep the board and three through posts separate in a cut. The two
// halves of each hip hole belong to adjacent octants. The deck occlusion
// shortcut is valid only with BOTH the board and its matching plugs.
import {BufferAttribute,BufferGeometry} from 'three'
import {replaceStock} from './paired-seats.js'
import {registerContacts} from './return-seats.js'

const faceOrder=[0,1,4,0,4,3,1,2,5,1,5,4,2,0,3,2,3,5,0,2,1,4,5,3]
export function closedWedge(g,height,r){
  const {index,attributes:{position}}=g
  if(!index||index.count<24)return false
  // First eight triangles close the fan on all sides. If a new model
  // introduces a stair opening or a missing wedge, disable the shortcut.
  const s=r*(Math.SQRT2-1)
  for(let j=0;j<faceOrder.length;j++){
    const corner=faceOrder[j],i=index.getX(j),k=corner%3
    if(!Number.isFinite(position.getX(i)+position.getY(i)+position.getZ(i))||
      Math.abs(position.getX(i)-(k===0?0:k===1?-s:s))>.00001||
      Math.abs(position.getY(i)-height-(corner<3?-.067:.067))>.00001||
      Math.abs(position.getZ(i)-(k===0?0:r))>.00001)return false
  }
  return true
}

const fitted=new WeakMap()
export const deckPart=g=>fitted.get(g)

export function bore(g,layer,base,parts,posts=false){
  const {i,r,y,pitch,X}=layer,{rear:edge,front}=railCourses[i]
  const {position:p,normal,uv,color}=g.attributes,ix=g.index.array
  const pos=[],tex=[],rgb=[],hidden=[]
  // The top and bottom charts are affine across each original triangle.
  // Transfer them with barycentric weights, including the baked colour.
  function chart(a,b,c,u,v){
    const w=1-u-v
    tex.push(w*uv.getX(a)+u*uv.getX(b)+v*uv.getX(c),
      w*uv.getY(a)+u*uv.getY(b)+v*uv.getY(c))
    for(let k=0;k<3;k++)rgb.push(Math.round(255*(w*color.getComponent(a,k)+
      u*color.getComponent(b,k)+v*color.getComponent(c,k))))
    rgb.push(255)
  }
  const slab=(x,h,z,side)=>{
    if(!side){
      const j=h>y+.23?21:18,q=z/edge,s=x/(edge*(Math.SQRT2-1))
      const left=(q-s)/2,right=(q+s)/2
      if(j===21)chart(ix[j+2],ix[j],ix[j+1],left,right)
      else chart(ix[j],ix[j+2],ix[j+1],left,right)
    }else{
      const along=.5+.5*x/(edge*(Math.SQRT2-1)),rise=(h-y-.164)/.134
      if(z>edge-.001)chart(ix[6],ix[7],ix[8],along-rise,rise)
      else{
        tex.push(x*.39+z*.387,rise*.104+.483)
        rgb.push(72,69,65,255)
      }
    }
  }
  function round(x,h,z,side){
    // In the overview the original post has fewer than 20 sides. Reuse
    // the nearest colour sample but retain the same outline as the hole.
    let best=Infinity,at=0
    for(let k=0;k<p.count;k++){
      const d=(p.getX(k)-x)**2+(p.getZ(k)-z)**2+(p.getY(k)-h)**2
      if(d>=best||(Math.abs(normal.getY(k))<.5)!==side)continue
      best=d;at=k
    }
    chart(at,at,at,0,0)
    if(!side){
      tex[tex.length-2]+=(x-p.getX(at))*.3876
      tex[tex.length-1]+=(z-p.getZ(at))*(h>y+.23?.7752:-.7752)
    }else{
      // On a cut the fibres follow the axis through the slab.
      tex[tex.length-2]=.35+h*.385
      tex[tex.length-1]=.22+(x+z)*.24
    }
  }
  function piece([points,faces],offset,mirror=false){
    for(let j=0;j<faces.length;j+=3){
      const a=faces[j]*3,b=faces[j+1]*3,c=faces[j+2]*3
      const side=points[a+2]!==points[b+2]||points[a+2]!==points[c+2]
      const order=mirror?[a,b,c]:[a,c,b]
      const vertices=order.map(k=>[offset+(mirror?-1:1)*points[k]*1e-6,base+points[k+2]*1e-6,r+points[k+1]*1e-6])
      // Coordinate zero for these templates is the foot of the lou dou.
      for(let t=0;t<3;t++){
        const v=vertices[t]
        // End the slab at the inner face of the new perimeter plank.
        // Preserve the bore and the mitre between adjacent octants.
        if(!posts&&Math.abs(v[2]-front)<.000005){
          const slope=Math.SQRT2-1
          if(Math.abs(Math.abs(v[0])-front*slope)<.000005)v[0]=Math.sign(v[0])*edge*slope
          v[2]=edge
        }
        pos.push(...v)
        if(uv)(posts?round:slab)(...v,side)
      }
      // Leave all octant seams and the outer edge. Hide only vertical
      // skins of the matching bores when the model is not sectioned.
      const wall=posts||vertices.every(v=>v[2]<edge-.001)&&
        vertices.some(v=>Math.abs(Math.abs(v[0])-v[2]*(Math.SQRT2-1))>.00002)
      hidden.push(side&&wall)
    }
  }
  if(posts){
    piece(parts[2],X)
    piece(parts[1],pitch)
    piece(parts[1],-pitch,true)
  }else piece(parts[0],0)
  const patch=new BufferGeometry()
  patch.setAttribute('position',new BufferAttribute(new Float32Array(pos),3))
  patch.setIndex(new BufferAttribute(Uint16Array.from({length:pos.length/3},(_,j)=>j),1))
  if(uv){
    patch.setAttribute('uv',new BufferAttribute(new Float32Array(tex),2))
    patch.setAttribute('color',new BufferAttribute(new Uint8Array(rgb),4,true))
    finishTimber(patch)
  }
  if(posts)g.setIndex([])
  else g.setIndex(new BufferAttribute(ix.slice(24),1))
  replaceStock(g,patch)
  const bits=new Uint8Array(Math.ceil(hidden.length/8))
  for(let k=0;k<hidden.length;k++)if(hidden[k])bits[k>>3]|=1<<(k&7)
  registerContacts(g,[{faces:hidden.length,mask:String.fromCharCode(...bits)}])
  fitted.set(g,{index:i,r:edge,posts,position:g.attributes.position,indices:g.index})
}
