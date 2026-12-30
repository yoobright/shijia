import {verticesPerFrame,windowFrame} from './window-frame.js'
import {BufferAttribute} from 'three'

// Dimensions in metres. Work in the plane halfway up the tapered column
// grid, and apply the batter again after moving each leaf around its pin.
// b, h, bottom/top radius & half-bay, sill, underside of the head,
// paired width (ordinary / oblique), full doorway, clear heights (3 types),
// head clearance, upper rail assembly, stile including its inner fillet.
const levels=[
  [18.195,21.102,11.2188504,11.037,2.116,2.081,18.422,20.700,
    1.450,1.634,2.315,1.015,1.026,.989,.043,.227,.079],
  [26.973,29.864,10.7601498,10.6585,1.9275,1.899,27.175,29.482,
    1.454,1.318,1.965,.967,.944,.970,.037,.228,.077],
  [35.699,38.575,10.2712716,10.2255,1.8905,1.8625,35.916,38.198,
    1.325,1.280,1.917,.938,.932,.960,.046,.222,.073],
  [43.550,46.313,9.7425588,9.638,1.8485,1.8245,43.737,45.941,
    1.146,1.164,1.790,.846,.850,.932,.053,.234,.069]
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
  let {position:p,uv}=g.attributes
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
  // Each entry is a model fit, not a survey dimension. Keep the masonry
  // opening and pivots fixed. Use adjacent lattice pitches as the scale:
  // window, b3, window-west4, window-side, window-top, window-sw.
  const doorway=!outer&&!skew
  const stile=doorway?Math.min(.083,width*.168):west?.068:skew?[.079,.077,.074,.071][floor]:jamb
  const clear=width-2*stile
  const bead=cap*[.100,.096,.102,.094][floor]
  const headBottom=top-[.053,.052,.052,.055][floor]
  const upper=doorway&&floor===1?.084:skew&&floor===3?.088:[.080,.081,.078,.079][floor]
  const waistTop=base-[.078,.075,.073,.071][floor]
  const waistBottom=waistTop-[.088,.094,.091,.086][floor]
  const holes=[
    [sill+[.090,.088,.087,.085][floor],waistBottom-[.070,.069,.067,.066][floor]],
    [waistBottom,waistTop],[base,crown,true],[headBottom-upper,headBottom]
  ]
  // Top panel, waist and skirt. Overlap each opening by 2 mm at both ends.
  const panels=[holes[3],holes[1],holes[0]].map(([lo,hi])=>[lo-.002,hi+.002])
  const panelFront=[[.021,.022,.019,.023][floor],[.017,.018,.017,.019][floor],.009]
  const latticeWidth=pitch=>Math.min(.022,pitch*(west?.18:.19))
  const latticeHeight=pitch=>Math.min(.021,pitch*.185)
  function place(dst,i,x,y,z){
    const t=(y-b)/(h-b),R=mix(r0,r1,t),M=mix(m0,m1,t),u=Math.abs(x)
    dst.setXYZ(i,Math.sign(x)*(u<=m?u*M/m:M+(u-m)*(R*K-M)/(r*K-m)),y,R+z)
  }
  // A recessed back to the dark joint above each pair of leaves. Copy
  // the box topology only, keeping the two visible cheeks of the reveal.
  const curved=[]
  if(id===62){
    const opening=skew?pair+rib:door*.5
    for(let k=0;k<cursor;k++){
      const i=verts[k],x=flatX[i],y=p.getY(i),z=flatZ[i]
      let w=Math.abs(x)
      if(outer&&Math.abs(w-centre)<.88)w=centre+Math.sign(w-centre)*span/2
      else if(!outer&&w<m-.34)w=opening
      place(p,i,Math.sign(x)*w,y,z)
    }
    // On a diagonal face the central mullion reaches the head. Stop
    // either backing strip against it. Cardinal doorways remain clear.
    const half=outer?span/2:skew?(pair-.000012)/2:opening
    const edge=rib+half+.000012
    const headers=outer?[-centre,centre]:skew?[-edge,edge]:[0]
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
        const row=p.count+j*n+k,X=mix(-1,1,(x-x0)/(x1-x0))*half
        const Y=mix(top,head,(y-y0)/(y1-y0))
        if(key==='position'){place(attr,row,cx+X,Y,z>0?-.014:-.056);continue}
        const data=
          key==='color'?[75,70,67,255]:key==='uv'?[(X+(skew?cx:0)+.28*z)/2.58,(Y+z*.44)/1.29]:
          a.array.subarray(i*size,(i+1)*size)
        all.set(data,row*size)
      }
      g.setAttribute(key,attr)
    }
    for(let j=0;j<headers.length;j++)for(let k=0;k<36;k++)indices.push(p.count+j*n+map.get(ix[k]))
    g.setIndex(indices)
  }else{
    // The two short beads in the source lattice are replaced by the
    // continuous inner moulding on material 63. Keep the draw batches.
    const stock=g.attributes.color
    let next=0
    if(id===63){
      const count=pieces.length/7*verticesPerFrame
      for(const [key,a] of Object.entries(g.attributes)){
        const data=new a.array.constructor(count*a.itemSize)
        g.setAttribute(key,new BufferAttribute(data,a.itemSize,a.normalized))
      }
      ;({position:p,uv}=g.attributes)
    }
    const attrs=new BufferAttribute(new Float32Array(p.count*4),4)
    const fields=new BufferAttribute(new Float32Array(p.count*4),4)
    const keep=[]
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
      const point=(i,U,Y,Z)=>{
        const dx=U-width*.5-pin
        place(p,i,seat+dx*ca+(Z+.041)*sa,Y,-.041-dx*sa+(Z+.041)*ca)
      }
      if(id===63){
        // The first source vertex can belong to a dark back return.
        // Carry the mean of the exposed faces through both sides of a
        // mitre instead. Use the leaf plane, including on hinged leaves.
        const tones=[]
        if(stock){
          for(let j=0;j<7;j++){
            const {first,last}=pieces[start+j]
            let front=-Infinity,n=0
            const rgb=[0,0,0]
            for(let q=first;q<last;q++){
              const k=verts[q],depth=sa*flatX[k]+ca*flatZ[k]
              if(depth>front+.001){rgb.fill(0);n=0}
              front=Math.max(front,depth)
              if(depth<front-.001)continue
              rgb[0]+=stock.getX(k);rgb[1]+=stock.getY(k);rgb[2]+=stock.getZ(k);n++
            }
            tones.push(rgb.map(c=>c/n))
          }
          for(let k=0;k<3;k++){
            const average=tones.reduce((sum,rgb)=>sum+rgb[k],0)/tones.length
            for(const rgb of tones)rgb[k]=mix(average,rgb[k],.32)
          }
        }
        const vertex=(U,Y,Z,up,run,slope,wrap=0,above=1)=>{
          const i=next++,j=up?Number(U>width*.5):2+holes.filter(([,hi])=>Y<hi).length
          const seed=(j+1)*.381+floor*.247+id*.109+Math.abs(mid)*1.31+seat*.85+pin*.77
          point(i,U,Y,Z)
          if(stock){
            g.attributes.color.setXYZ(i,...tones[j])
            if(stock.itemSize===4)g.attributes.color.setW(i,stock.getW(ix[pieces[start+j].offset]))
          }
          attrs.setXYZW(i,U,width-U,Y-sill,top-Y)
          fields.setXYZW(i,up?1:2,run,above,Z)
          const along=up?Y-sill:U,cross=up?U:Y-sill
          uv.setXY(i,seed%1+along/2.26,(seed*5.3)%1+(cross+wrap)/1.13)
          if(slope!=null)curved.push([i,sa,ca,slope,up])
          return i
        }
        const meeting=doorway?0:Math.sign(x-mid)
        windowFrame({width,stile,sill,top,holes,panelFront,bead,meeting,vertex,indices:keep})
        start=end
        continue
      }
      for(let k=start;k<end;k++){
        const piece=pieces[k],j=k-start
        let X=0,W=clear+.002,lo=sill,hi=top,up=false,tag=0,pitch=0
        if(id===64){
          ;[lo,hi]=panels[j]
          up=j===2
          tag=up?4:3
        }else if(j<2){
          continue
        }else if(j<=cols){
          X=clear*((j-1)/cols-.5);W=latticeWidth(clear/cols)
          lo=base-.002;hi=crown+.002;up=true;tag=6;pitch=height/rows
        }else{
          const row=j-cols
          if(row>=rows)continue
          W=clear+.004
          const thickness=latticeHeight(height/rows)
          lo=base+height*row/rows-thickness*.5;hi=lo+thickness;tag=7;pitch=clear/cols
        }
        for(let q=piece.offset;q<piece.offset+piece.size;q++)keep.push(ix[q])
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
        const depth=tag===6?.029:tag===7?.027:d-c
        // Half-width of the crossing member, also used for the dust fan.
        const shoulder=tag===6?latticeHeight(pitch)/2:latticeWidth(pitch)/2
        const face=tag===6?.015:tag===7?.014:panelFront[j]
        const seed=(j+1)*.381+floor*.247+id*.109+Math.abs(mid)*1.31+seat*.85+pin*.77
        for(let q=piece.first;q<piece.last;q++){
          const i=verts[q]
          const U=W*(flatX[i]-a)/(b-a),Z=face-depth+depth*(flatZ[i]-c)/(d-c)
          const Y=(hi-lo)*(p.getY(i)-piece.y0)/(piece.y1-piece.y0)
          point(i,U+X+(width-W)/2,lo+Y,Z)
          attrs.setXYZW(i,U,W-U,Y,hi-lo-Y)
          fields.setXYZW(i,tag,pitch,shoulder,Z)
          const along=up?Y:U,cross=up?U:Y
          uv.setXY(i,seed%1+(along+.29*Z)/2.26,(seed*5.3)%1+(cross+.71*Z)/1.13)
        }
      }
      start=end
    }
    if(id!==64)g.setIndex(keep)
    g.setAttribute('joinery',attrs)
    g.setAttribute('member',fields)
  }
  g.computeVertexNormals()
  // Smooth only across each convex section. Account for the tilt of the
  // wall and the hinge rotation before re-orthogonalising the grain.
  const n=g.attributes.normal
  for(const [i,sin,cos,slope,vertical] of curved){
    const forward=Math.sqrt(1-slope*slope)
    const x=sin*forward+(vertical?cos*slope:0)
    const z=cos*forward-(vertical?sin*slope:0)
    const y=(vertical?0:slope)+z*(r0-r1)/(h-b)
    const k=1/Math.hypot(x,y,z)
    n.setXYZ(i,k*x,k*y,k*z)
  }
  g.computeTangents()
  g.computeBoundingBox()
  g.computeBoundingSphere()
}
