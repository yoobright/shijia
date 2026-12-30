// A single hip in polar section. The other seven use the existing
// instance rotations, including the projected far representation.
import {BufferAttribute} from 'three'

const a=Math.PI/8,s=Math.sin(a),c=Math.cos(a)
// Keep the staple feet in their original roof seating. The chain ends
// inside its opening, 8 mm inboard along the tangent at the last link.
const footR=11.2
const r0=.136,r1=footR-.00818,y0=62.43,y1=48.86431,k=9.81
const center=(r0+r1)/2+k*Math.asinh((y0-y1)/(2*k*Math.sinh((r1-r0)/(2*k))))
const base=y0-k*Math.cosh((r0-center)/k)
const first=Math.sinh((r0-center)/k),last=Math.sinh((r1-center)/k)
const collar=.104
export const stay={r0,r1,y0,y1,s,c,collar}
export function sag(r){
  const u=(r-center)/k
  return [base+k*Math.cosh(u),Math.sinh(u)]
}
// The centres advance in equal lengths along the chain, not in
// equal distances from the post. The far pass samples the same bends.
export const links=96
const pitch=k*(last-first)/links
export function linkAt(i){
  const slope=first+i*pitch/k
  return [center+k*Math.asinh(slope),base+k*Math.hypot(1,slope),slope]
}
const done=new WeakSet()

// Re-form the shared geometry only. The finial and the chain still
// share their original bounds for culling until both are seated.
export function fitStay(g,m){
  if(m!==52&&m?.name!=='iron')return false
  if(done.has(g))return true
  if(!g.boundingBox)g.computeBoundingBox()
  const {min,max}=g.boundingBox
  if(Math.abs(min.y-48.802)>.005||Math.abs(max.y-62.446)>.006||
     Math.abs(max.x-4.305)>.005)return false
  const lite=g.userData.chunk==='L6-chains'||g.index.count<1300
  const P=[],N=[],U=[],C=[],I=[]
  // Local coordinates are radial, vertical and transverse. One
  // axis runs through the short pin, orthogonal to the first link.
  function section(r,y,z,w,x1,y1,z1,x2,y2,z2,shade,parts=3,dist=0){
    const start=P.length/3
    for(let i=0;i<parts;i++){
      const a=2*Math.PI*i/parts,ca=Math.cos(a),sa=Math.sin(a)
      const nr=x1*ca+x2*sa,ny=y1*ca+y2*sa,nz=z1*ca+z2*sa
      const nx=s*nr-c*nz,nn=c*nr+s*nz
      P.push(s*r-c*z+w*nx,y+w*ny,c*r+s*z+w*nn)
      N.push(nx,ny,nn)
      U.push(dist/.38,i/parts)
      C.push(shade,shade,shade,255)
    }
    return start
  }
  function bridge(u,v,n){
    for(let i=0;i<n;i++){
      const j=(i+1)%n
      I.push(u+i,v+i,v+j,u+i,v+j,u+j)
    }
  }
  // A short clevis passes through the open first link. Its cheeks
  // flank both sides of the wire instead of passing through it.
  const at=Math.atan(first),dr=Math.cos(at),dy=Math.sin(at)
  const pinR=r0+.00544*dr,pinY=y0+.00544*dy
  const pin=z=>section(pinR,pinY,z,.0074,1,0,0,0,-1,0,181,6)
  const a=pin(-.022),b=pin(.022)
  bridge(a,b,6)
  for(let i=1;i<5;i++)I.push(a,a+i,a+i+1,b,b+i+1,b+i)
  for(const z of [-.016,.016]){
    const lug=r=>section(r,pinY,z,.008,0,1.6,0,0,0,-1,188,4)
    const root=lug(collar),end=lug(pinR+.002)
    bridge(root,end,4)
    I.push(end,end+2,end+1,end,end+3,end+2)
  }
  if(lite){
    // Keep a continuous narrow run for shadow and section passes
    // where the analytic, antialiased strip cannot be used.
    let prev
    for(let i=0;i<=44;i++){
      const r=r0+(r1-r0)*i/44
      const [y,slope]=sag(r),q=1/Math.hypot(1,slope)
      const p=section(r,y,0,i?.014:.00675,-slope*q,q,0,0,0,-1,209)
      if(i)bridge(prev,p,3)
      prev=p
    }
  }else{
    // The source chain has 96 interleaved links. Space the rings by
    // arc length after moving the eye, preserving wire and bend radii.
    const bend=.0185,half=.5*pitch+.005617-bend
    for(let j=0;j<links;j++){
      const [radial,height,slope]=linkAt(j+.5)
      const x=1/Math.hypot(1,slope),y=slope*x
      const start=P.length/3,odd=j%2
      for(let i=0;i<8;i++){
        const angle=i*Math.PI/4,u=Math.cos(angle),v=Math.sin(angle)
        const nx=x*u-(odd?0:y*v),ny=y*u+(odd?0:x*v),nz=odd?v:0
        const h=i===2||i===6?0:(i===7||i<2?half:-half)
        section(radial+x*h+bend*nx,height+y*h+bend*ny,bend*nz,.0064,
          nx,ny,nz,odd?y:0,odd?-x:0,odd?0:1,i%4?245:211,3,pitch*(j+i/8))
      }
      for(let i=0;i<8;i++)bridge(start+3*i,start+3*((i+1)%8),3)
    }
  }
  // Original staple in the corner ridge (scripts/ridges/chain.py).
  const foot=[[-.017,-.043],[-.017,.026],[-.007,.036],[.021,.030],[.030,.018],[.030,-.047]]
  const start=P.length/3
  for(let i=0;i<foot.length;i++){
    const a=foot[Math.max(i-1,0)],b=foot[Math.min(i+1,5)]
    const x=b[0]-a[0],y=b[1]-a[1],q=1/Math.hypot(x,y)
    const p=section(footR+foot[i][0],48.849+foot[i][1],0,.0085,-y*q,x*q,0,0,0,-1,i===0||i===5?175:226,4)
    if(i)bridge(p-4,p,4)
  }
  for(let i=1;i<=2;i++)I.push(start,start+i,start+i+1,start+20,start+21+i,start+20+i)
  for(const name of Object.keys(g.attributes))g.deleteAttribute(name)
  g.setAttribute('position',new BufferAttribute(new Float32Array(P),3))
  g.setAttribute('normal',new BufferAttribute(new Float32Array(N),3))
  g.setAttribute('uv',new BufferAttribute(new Float32Array(U),2))
  g.setAttribute('color',new BufferAttribute(new Uint8Array(C),4,true))
  g.setIndex(I)
  g.computeBoundingBox()
  g.computeBoundingSphere()
  done.add(g)
  return true
}
