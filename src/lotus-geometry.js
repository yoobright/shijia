import {BufferAttribute,Vector3} from 'three'

// The brick corbels and scalloped covers replace two separate primitives in
// L6-foot. Keep the same silhouette when exchanging the two resolutions.
const eighth=Math.PI/4, slope=Math.tan(eighth/2)
const fitted=new WeakSet()
const side=(a,r,t,y)=>[r*Math.sin(a)+t*Math.cos(a),y,r*Math.cos(a)-t*Math.sin(a)]
const corner=(a,r,y)=>side(a,r,-r*slope,y)

export function fitLotus(g,m){
  const id=typeof m==='number'?m:m?.name
  const covers=id===54||id==='bronze'
  if(!covers&&id!==52&&id!=='iron')return false
  if(fitted.has(g))return true
  if(!g.boundingBox)g.computeBoundingBox()
  const {min,max}=g.boundingBox
  // The vessel and chain share the same alloys and overlap in height.
  if(Math.abs(min.y-(covers?55.465:54.34))>.01||Math.abs(max.y-56.711)>.01)return false
  fitted.add(g)

  const pos=[],norm=[],uv=[],colour=[],indices=[]
  const a=new Vector3(),b=new Vector3(),c=new Vector3()
  // A single diagonal-independent normal keeps the broad, nearly planar
  // plates free of triangular highlights. Hard edges remain at each bed.
  function face(points,light){
    const first=pos.length/3
    a.fromArray(points[2]).sub(b.fromArray(points[0]))
    b.fromArray(points.at(-1)).sub(c.fromArray(points[1]))
    a.cross(b).normalize()
    for(const [x,y,z] of points){
      pos.push(x,y,z)
      norm.push(a.x,a.y,a.z)
      if(Math.abs(a.y)>.7)uv.push(x,z)
      else uv.push(x*a.z-z*a.x,y-54.34)
      colour.push(light,light,light,1)
    }
    indices.push(first,first+1,first+2)
    if(points.length===4)indices.push(first,first+2,first+3)
  }
  function surround(lo,hi,light){
    for(let i=0;i<lo.length;i++){
      const j=(i+1)%lo.length
      face([lo[i],lo[j],hi[j],hi[i]],light)
    }
  }
  const octagon=(phase,r,y)=>Array.from({length:8},(_,i)=>corner(phase+i*eighth,r,y))

  // Profile inferred from the masonry visible in photographs 91 and 47.
  // Radii are apothems. Do not subdivide individual bricks along a bed.
  function corbel(phase,low,high,radii){
    // A bed is shared at all eight corners. Small local differences in
    // mortar thickness must not split the silhouette at the mitres.
    const bed=(i,r,y)=>octagon(phase,r,y).map(([x,h,z],k)=>{
      const wave=.007*Math.sin(k*3.4+2.18*i)+.004*Math.cos(k*2.7-1.64*i)
      return [x,h+(phase?1.57:1)*wave,z]
    })
    let row=octagon(phase,radii[0],low)
    for(let i=0;i<radii.length;i++){
      const last=i===radii.length-1
      const y=low+(high-low)*(i+1)/radii.length
      const top=last?octagon(phase,radii[i],y):bed(i,radii[i],y-.005)
      const light=last ? .49 : i===0 ? .59 : .83+.065*Math.sin(i*5.07)
      surround(row,top,light)
      if(!last){
        // The recessed soffit of each projecting course is in shade.
        row=bed(i,radii[i+1],y+.005)
        surround(top,row,.55)
      }
    }
  }

  // Two unequal tiles to a side. Their free edges form shallow arcs, not
  // upright cast leaves. Vary the notch position but keep the inner bed
  // seated on the same arris as the final brick course.
  function cap(phase,r,y,thickness,reach){
    for(let i=0;i<8;i++){
      const angle=phase+i*eighth
      const split=.24*Math.cos(3*i)+.045
      const point=(x,h,d=0)=>side(angle,r+d,r*slope*x,h)
      const top=y+thickness
      face([point(-1,top),point(1,top),[0,top,0]],.74)
      for(let leaf=0;leaf<2;leaf++){
        const left=leaf?split:-1,right=leaf?1:split
        const width=right-left,n=width>1?6:4
        const pitch=.027+.014*Math.sin(7*i+3*leaf+phase)
        const depth=reach*(.51+.45*width)
        let previous
        for(let k=0;k<=n;k++){
          const u=k/n,x=left+u*width
          const bow=4*u*(1-u),d=.016+depth*bow
          // Taper towards the outside, keeping each underside planar.
          const lip=point(x,top-pitch*d,d),under=point(x,y+.031*d,d)
          const next=[point(x,y),under,lip,point(x,top)]
          if(previous){
            for(let edge=0;edge<3;edge++){
              face([previous[edge],next[edge],next[edge+1],previous[edge+1]],[.34,.88,.94][edge])
            }
          }else face(next,.48)
          previous=next
        }
        face(previous.reverse(),.48)
      }
    }
  }

  // The small metal collar is above the brickwork. The old tips shared
  // the bronze primitive, so close its sixteen flutes in the iron mesh.
  function collar(){
    let row
    for(const [y,r,flute,light] of [
      [56.25,1.23,0,.52],[56.286,1.045,0,.72],[56.336,.966,.012,.49],
      [56.535,1.03,.034,.81],[56.635,1.094,.037,.88],
      [56.711,1.094,.026,.92],[56.711,.97,0,.57]
    ]){
      const ring=Array.from({length:64},(_,i)=>{
        const angle=i*eighth/8
        return side(angle,r+flute*(1+Math.cos(angle*16))*.5,0,y)
      })
      if(row)surround(row,ring,light)
      row=ring
    }
  }
  if(covers){
    cap(0,1.618,55.50,.05,.213)
    cap(eighth/2,1.436,56.21,.04,.165)
  }else{
    corbel(0,54.34,55.50,[1.345,1.363,1.382,1.401,1.421,1.441,1.464,1.49,1.523,1.566,1.618])
    corbel(eighth/2,55.55,56.21,[1.23,1.251,1.278,1.318,1.37,1.436])
    collar()
  }

  // Normals arrive as normalized, interleaved shorts in the overview
  // but float32 in the stream. Write through the actual attribute codec.
  for(const [name,values] of Object.entries({position:pos,normal:norm,uv,color:colour})){
    const old=g.getAttribute(name)
    if(!old)continue
    const attr=new BufferAttribute(new old.array.constructor(values.length),old.itemSize,old.normalized)
    if(old.normalized){
      for(let j=0;j<values.length;j++)attr.setComponent(Math.floor(j/old.itemSize),j%old.itemSize,values[j])
    }else attr.array.set(values)
    g.setAttribute(name,attr)
  }
  g.setIndex(indices)
  g.computeBoundingBox()
  g.computeBoundingSphere()
  return true
}
