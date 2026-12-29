// On the small dou the flared face can be steeper than the end-grain
// classifier used at export. Unfold the whole cut from the straight part
// above it. Keep the top endpoints, height scale and UV orientation from
// the same block, including rotated and mirrored atlas islands.
export function continueDouCut(g,m){
  if(m!==31&&m?.name!=='timber_wood31')return
  const {position:p,normal:n,uv,tangent:t}=g.attributes
  if(!t||!uv)return
  const a=g.index.array
  function matches(i,j){
    return p.getX(i)===p.getX(j)&&p.getY(i)===p.getY(j)&&p.getZ(i)===p.getZ(j)
  }
  for(let k=0;k+26<a.length;k+=3){
    const i=a[k],ny=n.getY(i)
    if(ny>-.55||ny<-.80||Math.abs(t.getY(i))<.6||uv.getY(i)>.75)continue
    // Two rings of four consecutive quads in the reference and streamed
    // meshes. Require both shared corners and the two complete triangles.
    // Reduced profiles without this edge or with a pre-cut UV stay intact.
    const j=a[k+1],l=a[k+24],r=a[k+25],u=a[k+26]
    if(p.getY(i)!==p.getY(j)||!matches(i,a[k+3])||!matches(a[k+2],a[k+4])||
       !matches(a[k+2],r)||!matches(a[k+5],l)||uv.getY(l)<.75||uv.getY(r)<.75||
       p.getY(l)!==p.getY(r)||p.getX(r)!==p.getX(u)||p.getZ(r)!==p.getZ(u))continue
    const dx=p.getX(r)-p.getX(l),dz=p.getZ(r)-p.getZ(l),w2=dx*dx+dz*dz
    const h=p.getY(r)-p.getY(i),neck=p.getY(u)-p.getY(r)
    if(w2<.25**2||w2>.31**2||h<.037||h>.062||neck<.014||neck>.032)continue
    const U=uv.getX(l),V=uv.getY(l),du=uv.getX(r)-U,dv=uv.getY(r)-V
    const ru=(uv.getX(u)-uv.getX(r))/neck,rv=(uv.getY(u)-uv.getY(r))/neck
    // A fibre end projected onto the bevel keeps its horizontal direction.
    // Tilt a vertical U axis into that plane before applying its normal map.
    const nx=n.getX(i),nz=n.getZ(i),ty=t.getY(r),f=Math.hypot(nx,nz)
    const tx=t.getX(r)-ty*nx*ny/f,tz=t.getZ(r)-ty*nz*ny/f
    for(let b=k;b<k+6;b++){
      const v=a[b],s=((p.getX(v)-p.getX(l))*dx+(p.getZ(v)-p.getZ(l))*dz)/w2
      const y=p.getY(v)-p.getY(l)
      uv.setXY(v,U+s*du+y*ru,V+s*dv+y*rv)
      t.setXYZW(v,tx,ty*f,tz,t.getW(r))
    }
    k+=3
  }
}
