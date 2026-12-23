// Local coordinates are in metres. Both LODs share the same springing
// heights and instance transforms, but do not share vertex/index order.
const done=new WeakSet()
const names={26:'timber',31:'timber_wood31',32:'cedar_wood32',133:'puzuoUnder'}
const materials=new Set(Object.values(names))
const c=Math.cos(Math.PI/8),s=Math.sin(Math.PI/8),cx=6.205955,cz=14.9825
const near=(a,b)=>Math.abs(a-b)<.001

// Only the two small corner primitives are split into members. Link UV
// seams for identification without welding normals, UVs or end-grain caps.
function members(g){
  const p=g.attributes.position,idx=g.index.array
  const parent=new Uint32Array(p.count),points=new Map(),groups=new Map()
  function find(i){
    while(i!==parent[i])i=parent[i]=parent[parent[i]]
    return i
  }
  for(let i=0;i<p.count;i++){
    const key=Math.round(p.getX(i)*1e4)+131072*(Math.round(p.getY(i)*1e4)+131072*Math.round(p.getZ(i)*1e4))
    parent[i]=points.get(key)??i
    points.set(key,i)
  }
  for(let i=0;i<idx.length;i+=3){
    const a=find(idx[i])
    parent[find(idx[i+1])]=a
    parent[find(idx[i+2])]=a
  }
  for(let i=0;i<p.count;i++){
    const key=find(i)
    if(!groups.has(key))groups.set(key,{ids:[],lo:Infinity,hi:-Infinity,u:0})
    const item=groups.get(key)
    item.ids.push(i)
    item.lo=Math.min(item.lo,p.getY(i))
    item.hi=Math.max(item.hi,p.getY(i))
    item.u+=c*(p.getX(i)-cx)-s*(p.getZ(i)-cz)
  }
  return groups.values()
}

// Map a pair of arms from their old axes to their seats. Keep the full
// cross section perpendicular to the grain, including the turned-up ends.
function arm(root,reach,rise,newRoot,newReach,newRise){
  const len=Math.hypot(reach,rise),ratio=Math.hypot(newReach,newRise)/len
  const a=reach/len,b=rise/len,h=newReach/len,k=newRise/len
  const A=h*a+k*b/ratio,B=h*b-k*a/ratio,C=k*a-h*b/ratio,D=k*b+h*a/ratio
  return [A,B,C,D,-B*root,newRoot-D*root]
}
const lower=arm(.583,.695,-.345,.193,.96,.082)
const rear=arm(1.031,1.158,-.575,-.121,1.16,.121)
const upper=arm(1.031,1.518,-.721,.083,1.47,.170)
const oblique=[1,0,-.377,1,0,0]
const headBlock=[1,0,0,1,0,-.38]
const endBlock=[1,0,0,1,0,-.097]
const beak=[1,0,-.104,1,0,-.058]
const cross=[1,0,-.192,1,0,0]
// Turn the broad faces of the side blocks towards the outer cheek.
// Map the underside and the four ears about the same centre as the body.
const bearing=[2.08,.98,-.32,.68,.704-2.08*.6025-.98*.284,.139+.32*.6025-.68*.284,.72]

function fitMember({position:p,normal:n,tangent:t},i,side,[A,B,C,D,x,z,H=1]){
  const u=side*(c*(p.getX(i)-cx)-s*(p.getZ(i)-cz))
  const v=s*(p.getX(i)-cx)+c*(p.getZ(i)-cz)
  const a=side*(A*u+B*v+x),b=C*u+D*v+z
  p.setXYZ(i,cx+c*a+s*b,8.493+(p.getY(i)-8.493)*H,cz-s*a+c*b)
  // Direction and inverse transpose in the local corner frame.
  function direction(attr,X,Y,Z,W,K){
    const u=side*(c*attr.getX(i)-s*attr.getZ(i)),v=s*attr.getX(i)+c*attr.getZ(i)
    const a=side*(X*u+Y*v),b=Z*u+W*v,y=K*attr.getY(i)
    const len=Math.hypot(a,y,b)||1
    attr.setXYZ(i,(c*a+s*b)/len,y/len,(c*b-s*a)/len)
  }
  if(n)direction(n,D,-C,-B,A,(A*D-B*C)/H)
  if(t)direction(t,A,B,C,D,H)
}

function corner(g,cedar){
  for(const {ids,lo,hi,u} of members(g)){
    // Distinguish the transverse wings from the axial bracket and the
    // diagonal behind it. Only the lateral blocks follow the lower pair.
    let map
    if(cedar){
      if(near(lo,8.235)&&near(hi,8.495)&&Math.abs(u/ids.length)>.2)map=cross
      if(near(lo,8.714)&&near(hi,8.961))map=upper
      if(near(lo,8.798)&&near(hi,9.058))map=oblique
      if(near(lo,9.057)&&near(hi,9.386))map=beak
    }else{
      if(near(lo,8.239)&&near(hi,8.494))map=lower
      if(near(lo,8.708)&&near(hi,8.963))map=rear
      if(near(lo,8.493)||near(lo,8.794))map=bearing
      if(near(lo,9.056)||near(lo,9.357))map=headBlock
      if((near(lo,8.959)||near(lo,9.066))&&Math.abs(u/ids.length)>1.2)map=endBlock
    }
    if(map)for(const i of ids)fitMember(g.attributes,i,Math.sign(u),map)
  }
}

export function fitPorch(g,m){
  const name=typeof m==='number'?names[m]:m?.name
  if(!materials.has(name)||done.has(g))return
  done.add(g)
  if(!g.boundingBox)g.computeBoundingBox()
  const {min,max}=g.boundingBox,p=g.attributes.position
  if(max.z<14.7||min.y>8.43||min.y<8)return
  if(name==='timber'){
    if(!near(min.y,8.426))return
    // The lowest board covered the painted infill. Retain a narrow rebate.
    for(let i=0;i<p.count;i++){
      if(near(p.getY(i),8.426)&&p.getZ(i)>14.87&&p.getZ(i)<15.065)p.setY(i,8.536)
    }
  }else if(name==='puzuoUnder'){
    // The six block undersides use a separate material in the GLB.
    for(let i=0;i<p.count;i++){
      const u=c*(p.getX(i)-cx)-s*(p.getZ(i)-cz),a=Math.abs(u),y=p.getY(i)
      const map=near(y,8.493)&&a>.46&&a<.74 ? bearing :
        near(y,8.959)&&a>1.28&&a<1.57 ? endBlock :
        near(y,9.056)&&a>.93&&a<1.20 ? headBlock : null
      if(map)fitMember(g.attributes,i,Math.sign(u),map)
    }
  }else if(min.x>4&&min.z>14.1&&max.y<9.7){
    corner(g,name==='cedar_wood32')
  }else if(name==='timber_wood31'&&near(min.y,8.012)&&min.z>14.7){
    // Leave the bearing line and the 850 mm central projection unchanged.
    for(let i=0;i<p.count;i++){
      if(Math.abs(p.getZ(i)-15.068)<.0002&&p.getY(i)<8.84)p.setZ(i,15.095)
    }
  }else return
  g.computeBoundingBox()
  g.computeBoundingSphere()
}
