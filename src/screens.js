import {BufferAttribute} from 'three'

// Dimensions in metres. Work in the plane halfway up the tapered column
// grid, and apply the batter again after moving each leaf around its pin.
// b, h, bottom/top radius & half-bay, sill, underside of the head,
// paired width (ordinary / oblique), full doorway, clear heights (3 types),
// head clearance, upper rail assembly, stile including its inner fillet.
const levels=[
  [18.195,21.102,11.2188504,11.037,2.116,2.081,18.422,20.700,
    1.450,1.634,2.315,1.015,1.026,.989,.043,.227,.078],
  [26.973,29.864,10.7601498,10.6585,1.9275,1.899,27.175,29.482,
    1.454,1.318,1.965,.967,.944,.970,.049,.216,.080],
  [35.699,38.575,10.2712716,10.2255,1.8905,1.8625,35.916,38.198,
    1.325,1.280,1.917,.938,.932,.960,.046,.222,.079],
  [43.550,46.313,9.7425588,9.638,1.8485,1.8245,43.737,45.941,
    1.146,1.164,1.790,.846,.850,.932,.053,.234,.080]
]
const K=Math.SQRT2-1
const names=['post_red61','red_red62','cedar_wood63','timber_wood64','edge_wood65','postlit_red66']
const fitted=new WeakSet()
const mix=(a,b,t)=>a+(b-a)*t

// On five, a single batch normally supplies the side lights on all eight
// elevations. Only split the lattice, not the panels, paint or frame.
function shortRows(side,outer,door){
  // The fixed leaves precede the two open leaves in the packed geometry.
  if(door)return side===2?1:side===6?2:0
  if(outer&&side===5)return 4
  if(outer&&(side===6||side===7))return 15
  return !outer&&side===7?1:0
}

export function separateScreens(root){
  const extra=[]
  root.updateMatrixWorld(true)
  root.traverse(mesh=>{
    if(!mesh.isMesh||mesh.material.name!==names[4])return
    const g=mesh.geometry
    if(g.userData.shortRows||fitted.has(g))return
    if(!g.boundingBox)g.computeBoundingBox()
    const {min,max}=g.boundingBox
    if(min.y<44||max.x<.65)return
    const outer=max.x>2
    const rows=new Map(),batch=mesh.isInstancedMesh
    const M=mesh.matrixWorld.clone()
    for(let k=0;k<(batch?mesh.count:1);k++){
      if(batch){mesh.getMatrixAt(k,M);M.premultiply(mesh.matrixWorld)}
      const side=(8+Math.round(Math.atan2(M.elements[8],M.elements[10])*4/Math.PI))%8
      const mask=shortRows(side,outer,max.x<1.18)
      if(!rows.has(mask))rows.set(mask,[])
      rows.get(mask).push(k)
    }
    if(rows.size===1&&rows.has(0))return
    const src=batch&&mesh.instanceMatrix.array.slice()
    for(const [mask,slots] of rows){
      const separate=mask&&rows.size>1
      const obj=separate?mesh.clone():mesh
      if(mask){
        obj.geometry=g.clone()
        obj.geometry.userData={...g.userData,shortRows:mask}
        if(g.userData.sid!=null)obj.geometry.userData.sid+=10000+mask
      }
      if(batch){
        obj.count=slots.length
        slots.forEach((k,i)=>obj.instanceMatrix.array.set(src.subarray(k*16,k*16+16),i*16))
        obj.instanceMatrix.needsUpdate=true
        obj.boundingSphere=obj.boundingBox=null
      }
      if(separate)extra.push([mesh.parent,obj])
    }
  })
  for(const [parent,node] of extra)parent.add(node)
}

export function fitScreens(g,material){
  const id=typeof material==='number'?material:61+names.indexOf(material?.name)
  if(id<62||id>65||fitted.has(g))return
  if(!g.boundingBox)g.computeBoundingBox()
  const {min,max}=g.boundingBox
  const floor=levels.findIndex(row=>min.y>=row[0]-.01&&max.y<row[1])
  if(floor<0)return
  fitted.add(g)
  const [b,h,r0,r1,m0,m1,sill,head,side,pair,door,hs,ha,hd,gap,cap,jamb]=levels[floor]
  const r=(r0+r1)*.5,m=(m0+m1)*.5,centre=(r*K+m)*.5
  const outer=max.x>2.3,top=head-gap
  const ix=g.index.array
  const {position:p,uv}=g.attributes
  // Within a member, UV seams can add vertices. The ordered face groups
  // survive both GLB packing and merging the fixed and hinged doors.
  // Keep one scratch buffer per mesh. The same vertex can occur in
  // several triangles, but is only flattened and mapped once per member.
  const pieces=[],visited=new Uint32Array(p.count),verts=new Uint32Array(ix.length)
  const flatX=new Float64Array(p.count),flatZ=new Float64Array(p.count)
  let cursor=0
  for(let offset=0;offset<ix.length;){
    const size=id===63&&pieces.length%7<2?60:36
    const first=cursor
    let x0=Infinity,x1=-Infinity,y0=Infinity,y1=-Infinity
    for(let q=offset;q<offset+size;q++){
      const i=ix[q]
      if(visited[i]===offset+1)continue
      visited[i]=offset+1
      verts[cursor++]=i
      const y=p.getY(i),t=(y-b)/(h-b),R=mix(r0,r1,t),M=mix(m0,m1,t)
      const x=p.getX(i),u=Math.abs(x)
      const flat=Math.sign(x)*(u<M?u*m/M:m+(u-M)*(r*K-m)/(R*K-M))
      flatX[i]=flat
      flatZ[i]=p.getZ(i)-R
      x0=Math.min(x0,flat);x1=Math.max(x1,flat)
      y0=Math.min(y0,y);y1=Math.max(y1,y)
    }
    pieces.push({first,last:cursor,offset,size,x0,x1,y0,y1})
    offset+=size
  }
  // Floor indices start at storey two. The west bay on storey four is
  // already narrower in both source meshes, with different trim offsets.
  const west=outer&&floor===2&&(
    id===62?pieces[0].x1>-3.70:max.x<(id===63?3.73:id===64?3.66:3.652))
  const span=west?1.275:side
  const skew=!outer&&(id===62?pieces[1].x0>1.2:max.x>1.18)
  const width=outer?span/2:skew?pair/2:door/4
  const rib=skew?(floor===3?.095:.105):0
  const height=west?.902:outer?hs:skew?ha:hd
  const crown=top-cap,base=crown-height
  const stile=!outer&&!skew?Math.min(.083,width*.168):jamb
  const clear=width-2*stile
  function place(dst,i,x,y,z){
    const t=(y-b)/(h-b),R=mix(r0,r1,t),M=mix(m0,m1,t),u=Math.abs(x)
    dst.setXYZ(i,Math.sign(x)*(u<=m?u*M/m:M+(u-m)*(R*K-M)/(r*K-m)),y,R+z)
  }
  // A recessed back to the dark joint above each pair of leaves. Copy
  // the box topology only, keeping the two visible cheeks of the reveal.
  if(id===62){
    const opening=skew?pair+rib:door*.5
    for(let k=0;k<cursor;k++){
      const i=verts[k],x=flatX[i],y=p.getY(i),z=flatZ[i]
      let w=Math.abs(x)
      if(outer&&Math.abs(w-centre)<.88)w=centre+Math.sign(w-centre)*span/2
      else if(!outer&&w<m-.34)w=opening
      place(p,i,Math.sign(x)*w,y,z)
    }
    const headers=outer?[-centre,centre]:[0]
    const {x0,x1,y0,y1,last:n}=pieces[0]
    const map=new Map()
    for(let i=0;i<n;i++)map.set(verts[i],i)
    const indices=Array.from(ix)
    for(const [key,a] of Object.entries(g.attributes)){
      const size=a.itemSize,all=new a.array.constructor(a.array.length+headers.length*n*size)
      all.set(a.array)
      const attr=new BufferAttribute(all,size,a.normalized)
      for(const [j,cx] of headers.entries())for(let k=0;k<n;k++){
        const i=verts[k],x=flatX[i],y=p.getY(i),z=flatZ[i]
        const row=p.count+j*n+k,X=mix(-1,1,(x-x0)/(x1-x0))*(outer?span/2:opening)
        const Y=mix(top,head,(y-y0)/(y1-y0))
        if(key==='position'){place(attr,row,cx+X,Y,z>0?-.014:-.056);continue}
        const data=
          key==='color'?[75,70,67,255]:key==='uv'?[(X+.28*z)/2.58,(Y+z*.44)/1.29]:
          a.array.subarray(i*size,(i+1)*size)
        all.set(data,row*size)
      }
      g.setAttribute(key,attr)
    }
    for(let j=0;j<headers.length;j++)for(let k=0;k<36;k++)indices.push(p.count+j*n+map.get(ix[k]))
    g.setIndex(indices)
  }else{
    const attrs=new BufferAttribute(new Float32Array(p.count*4),4)
    const fields=new BufferAttribute(new Float32Array(p.count*4),4)
    let keep=null
    for(let start=0,leaf=0;start<pieces.length;leaf++){
      let end=start+(id===63?7:id===64?3:2),cols=1,rows=1
      if(id===65){
        while(end<pieces.length&&pieces[end].y1-pieces[end].y0>.67){end++;cols++}
        while(end<pieces.length&&pieces[end].y0>pieces[start].y1){end++;rows++}
        const short=west?15:floor===2&&skew&&pieces.length===54?2:g.userData.shortRows
        if(short&(1<<leaf))rows--
      }
      const seed=pieces[start],other=pieces[start+(id===63?1:0)]
      const x=(seed.x0+seed.x1+other.x0+other.x1)*.25
      const sign=Math.sign(x)
      const pivot=!outer&&!skew&&Math.abs(x)<width+.005
      const degrees=pivot?(min.z<r-.39?87:23):0
      const angle=-sign*degrees*Math.PI/180,ca=Math.cos(angle),sa=Math.sin(angle)
      const mid=outer?sign*centre:sign*(rib+width)
      const offset=mid+Math.sign(x-mid)*width*.5
      const pin=pivot?sign*width*.5:0
      const seat=pivot?sign*width:offset
      // Recut the mortised rails and recessed panels to the actual opening.
      const rails=[[top-.053,top],[crown,crown+.067],[base-.067,base],
        [base-.246,base-.177],[sill,sill+.090]]
      const fieldsY=[[crown+.065,top-.051],[base-.179,base-.065],[sill+.088,base-.244]]
      for(let k=start;k<end;k++){
        const piece=pieces[k],j=k-start
        let X=0,W=clear+.002,lo=sill,hi=top,up=false,tag=0,pitch=0
        if(id===63){
          if(j<2){X=(j-.5)*(width-stile);W=stile;up=true;tag=1}
          else{[lo,hi]=rails[j-2];tag=2}
        }else if(id===64){
          ;[lo,hi]=fieldsY[j]
          up=j===2
          tag=up?4:3
        }else if(j<2){
          lo=j?crown+.001:base-.019;hi=lo+.018;tag=5
        }else if(j<=cols){
          X=clear*((j-1)/cols-.5);W=Math.min(.0254,clear/cols*.215)
          lo=base-.002;hi=crown+.002;up=true;tag=6;pitch=height/rows
        }else{
          const row=j-cols
          if(row>=rows){
            if(!keep)keep=Array.from(ix.subarray(0,piece.offset))
            continue
          }
          W=clear+.004
          const thickness=Math.min(.023,height/rows*.20)
          lo=base+height*row/rows-thickness*.5;hi=lo+thickness;tag=7;pitch=clear/cols
        }
        if(keep)for(let q=piece.offset;q<piece.offset+piece.size;q++)keep.push(ix[q])
        let a=Infinity,b=-Infinity,c=Infinity,d=-Infinity
        for(let q=piece.first;q<piece.last;q++){
          const i=verts[q],x=flatX[i],z=flatZ[i]
          const U=ca*x-sa*z,Z=sa*x+ca*z
          flatX[i]=U;flatZ[i]=Z
          a=Math.min(a,U);b=Math.max(b,U)
          c=Math.min(c,Z);d=Math.max(d,Z)
        }
        // Match the vertical and horizontal lattice shoulders. Keep the
        // transverse members one millimetre back from the long muntins.
        const depth=tag===6?.041:tag===7?.039:d-c
        const face=tag===6?.021:tag===7?.020:tag===5?.047:tag===1?.039:tag===2?.040:.009
        const seed=(j+1)*.381+floor*.247+id*.109+Math.abs(mid)*1.31+seat*.85+pin*.77
        for(let q=piece.first;q<piece.last;q++){
          const i=verts[q],u=flatX[i],v=p.getY(i),z=flatZ[i]
          const U=W*(u-a)/(b-a),Y=(hi-lo)*(v-piece.y0)/(piece.y1-piece.y0)
          const Z=face-depth+depth*(z-c)/(d-c),dx=U+X-W/2-pin
          const x=seat+dx*ca+(Z+.041)*sa
          const depthAt=-.041-dx*sa+(Z+.041)*ca
          place(p,i,x,lo+Y,depthAt)
          // The local cutting coordinates are stable across opening angles.
          attrs.setXYZW(i,U,W-U,Y,hi-lo-Y)
          fields.setXYZW(i,tag,pitch,head-lo-Y,depthAt)
          const along=up?Y:U,cross=up?U:Y
          uv.setXY(i,seed%1+(along+.29*Z)/2.26,(seed*5.3)%1+(cross+.71*Z)/1.13)
        }
      }
      start=end
    }
    if(keep)g.setIndex(keep)
    g.setAttribute('joinery',attrs)
    g.setAttribute('member',fields)
  }
  g.computeVertexNormals()
  g.computeTangents()
  g.computeBoundingBox()
  g.computeBoundingSphere()
}
