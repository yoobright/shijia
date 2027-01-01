// Newly cut timber: compact, indexed Float32 positions and UVs. All faces
// are present at this stage, before contacts are culled. Accumulate sums
// in the same precision and triangle order as BufferGeometry. No Vector3
// pair per vertex and no repeat of the orthogonalization at every index.
import {BufferAttribute} from 'three'

export function finishTimber(g,tangents=true){
  const p=g.attributes.position.array,uv=g.attributes.uv.array,index=g.index.array
  const n=new Float32Array(p.length)
  const t=tangents?new Float64Array(2*p.length):null
  const out=tangents?new Float32Array(g.attributes.position.count*4):null
  for(let i=0;i<index.length;i+=3){
    const a=index[i],b=index[i+1],c=index[i+2],A=a*3,B=b*3,C=c*3
    const x=p[C]-p[B],y=p[C+1]-p[B+1],z=p[C+2]-p[B+2]
    const X=p[A]-p[B],Y=p[A+1]-p[B+1],Z=p[A+2]-p[B+2]
    const nx=y*Z-z*Y,ny=z*X-x*Z,nz=x*Y-y*X
    for(let j=i;j<i+3;j++){
      const k=index[j]*3
      n[k]+=nx;n[k+1]+=ny;n[k+2]+=nz
      if(out)out[index[j]*4+3]=1
    }
    if(!t)continue
    const bu=uv[b*2]-uv[a*2],bv=uv[b*2+1]-uv[a*2+1]
    const cu=uv[c*2]-uv[a*2],cv=uv[c*2+1]-uv[a*2+1]
    const r=1/(bu*cv-cu*bv)
    if(!Number.isFinite(r))continue
    for(let d=0;d<3;d++){
      const u=p[B+d]-p[A+d],v=p[C+d]-p[A+d]
      const s=(u*cv-v*bv)*r,h=(v*bu-u*cu)*r
      t[6*a+d]+=s;t[6*b+d]+=s;t[6*c+d]+=s
      t[6*a+d+3]+=h;t[6*b+d+3]+=h;t[6*c+d+3]+=h
    }
  }
  for(let i=0,k=0;i<p.length;i+=3,k+=4){
    const s=1/(Math.sqrt(n[i]*n[i]+n[i+1]*n[i+1]+n[i+2]*n[i+2])||1)
    n[i]*=s;n[i+1]*=s;n[i+2]*=s
    if(!out||!out[k+3])continue
    const j=2*i,x=n[i],y=n[i+1],z=n[i+2],u=t[j],v=t[j+1],w=t[j+2]
    const dot=x*u+y*v+z*w
    const X=u-x*dot,Y=v-y*dot,Z=w-z*dot
    const r=1/(Math.sqrt(X*X+Y*Y+Z*Z)||1)
    out[k]=X*r;out[k+1]=Y*r;out[k+2]=Z*r
    if((y*w-z*v)*t[j+3]+(z*u-x*w)*t[j+4]+(x*v-y*u)*t[j+5]<0)out[k+3]=-1
  }
  g.setAttribute('normal',new BufferAttribute(n,3))
  if(out)g.setAttribute('tangent',new BufferAttribute(out,4))
}
