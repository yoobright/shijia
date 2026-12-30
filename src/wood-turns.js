// The bracket atlas breaks at end cuts and at the rolled underside of an arm.
// Pass the exact eight correction bytes in one interleaved vertex stream.
// This follows geometry swaps and disposal without a unique texture,
// material clone and per-draw sampler update for each piece of timber.
import {galleryRender} from './gallery-render.js'
import {InterleavedBuffer,InterleavedBufferAttribute} from 'three'

export function turnedMember(m){
  return m?.vertexColors && m.map && (m.userData.surface==='puzuo' ||
    ['timber','timber_wood55','red','post'].includes(m.name))
}

// Two four-byte attributes per existing vertex. First: normal and contact deltas at
// shared edges. Second: isolated quad corner, mixed derivative and spans.
export function woodLookup(g){
  if(g.attributes.woodBend)return g.attributes.woodBend.data
  const {position:p,normal:n,color:c}=g.attributes,idx=g.index
  const count=p.count
  const data=new Uint8ClampedArray(8*count)
  const ids=new Uint32Array(count),uses=new Uint16Array(count),sum=new Uint32Array(count)
  const corners=new Map()
  // Reversed edges are always in a short list starting at the same point.
  // Indices in head/next are one-based so zero-filled arrays need no reset.
  const head=new Uint32Array(count),next=new Uint32Array(idx.count)
  const weight=new Float32Array(count),nx=new Float32Array(3*count),tone=new Float32Array(count)
  const pos=p.isInterleavedBufferAttribute||p.normalized?
    Float32Array.from({length:3*count},(_,k)=>p.getComponent(Math.floor(k/3),k%3)):p.array
  const uv=g.attributes.uv,seam=new Uint8Array(count)
  function split(i,j){
    if(!uv||i===j)return
    const u=uv.getX(i)-uv.getX(j),v=uv.getY(i)-uv.getY(j)
    if(Math.abs(u-Math.round(u))>.045||Math.abs(v-Math.round(v))>.045)seam[i]=seam[j]=1
  }
  for(let i=0;i<count;i++){
    nx[3*i]=n.getX(i);nx[3*i+1]=n.getY(i);nx[3*i+2]=n.getZ(i)
    tone[i]=c.getY(i)
    const o=i*8
    data[o]=data[o+1]=data[o+2]=data[o+3]=data[o+5]=128
    // 0.25 mm cells, within the tower's local bounds. Compare a complete
    // reversed edge below, never average at a single coincident point.
    const k=(Math.round(pos[3*i+0]*4000)*262144+Math.round(pos[3*i+1]*4000))*262144+Math.round(pos[3*i+2]*4000)
    let id=corners.get(k)
    if(id===undefined)corners.set(k,id=i)
    ids[i]=id
  }
  const tri=idx.array
  const bit=new Uint8Array(count)
  function bring(a,b,f){
    // At a three-way junction an extra neighbour must not double the
    // correction. The first pair receives the same weight on both sides.
    const o=8*a,x=3*a,y=3*b
    const prev=weight[a]
    weight[a]+=f
    const scale=1/(1+weight[a])
    data[o]=128+((data[o]-128)*(1+prev)+127*f*(nx[y]-nx[x]))*scale
    data[o+1]=128+((data[o+1]-128)*(1+prev)+127*f*(nx[y+1]-nx[x+1]))*scale
    data[o+2]=128+((data[o+2]-128)*(1+prev)+127*f*(nx[y+2]-nx[x+2]))*scale
    data[o+3]=128+((data[o+3]-128)*(1+prev)+255*f*(tone[b]-tone[a]))*scale
  }
  const dot=(a,b)=>nx[3*a]*nx[3*b]+nx[3*a+1]*nx[3*b+1]+nx[3*a+2]*nx[3*b+2]
  function edge(a,b,d,t){
    const x=ids[a],y=ids[b]
    if(x===y)return
    let prior=0,link=head[y]
    while(link){
      const k=link-1,i=tri[k%3===2?k-2:k+1]
      if(ids[i]===x)break
      prior=link;link=next[k]
    }
    if(!link){next[t]=head[x];head[x]=t+1;return}
    const k=link-1
    if(prior)next[prior-1]=next[k]
    else head[y]=next[k]
    const j=tri[k],i=tri[k%3===2?k-2:k+1]
    if(i===a&&j===b)return
    // Check both ends. One smooth endpoint does not make a square stop
    // into part of a rolled cheek. Preserve the hinge at a stopped roll.
    const da=dot(a,i),db=dot(b,j)
    if(!g.userData.lapPlate&&Math.min(da,db)>.48){
      split(a,i);split(b,j)
      const fa=Math.min(1,(da-.48)*5),fb=Math.min(1,(db-.48)*5)
      if(i!==a){bring(a,i,fa);bring(i,a,fa)}
      if(j!==b){bring(b,j,fb);bring(j,b,fb)}
    }else if(Math.max(da,db)<.55&&Math.min(da,db)>-.23){
      const side=(pos[3*d]-pos[3*a])*nx[3*i]+(pos[3*d+1]-pos[3*a+1])*nx[3*i+1]+(pos[3*d+2]-pos[3*a+2])*nx[3*i+2]
      if(side<-.001){bit[a]=1;bit[j]=1}
    }
  }
  for(let t=0;t<tri.length;t+=3){
    // Infill uses the fourth byte for its height. The bake already
    // joins its coplanar colours across bays. Smoothing over a timber
    // cheek at a diagonal housing would pull the wood shadow onto it.
    if(c.itemSize===4&&c.getW(tri[t])<.99)continue
    for(let k=0;k<3;k++){
      const a=tri[t+k]
      uses[a]++;sum[a]+=t
      edge(a,tri[t+(k+1)%3],tri[t+(k+2)%3],t+k)
    }
  }
  const contact=i=>tone[i]+(data[i*8+3]-128)/255
  // Six bits each for two physical spans. Use the three spare pairs of
  // bits for the signed projective correction, keeping eight bytes/vertex.
  const extent=x=>Math.max(1,Math.min(63,Math.round(33+4*Math.log2(x))))
  function corner(i,j,mask,delta,w,h,bias){
    const off=8*i
    data[off+4]=j|(mask<<2)|((bias&3)<<6)
    data[off+5]=delta
    data[off+6]=w|((bias&12)<<4)
    data[off+7]=h|((bias&48)<<2)
  }
  for(let t=0;t<tri.length;t+=3){
    // A and C are used once, B and D form the shared diagonal. Discard
    // triangle fans, folded faces and ill-conditioned intersections.
    const k=uses[tri[t]]===1?0:uses[tri[t+1]]===1?1:2
    const a=tri[t+k],b=tri[t+(k+1)%3],d=tri[t+(k+2)%3]
    if(uses[a]!==1||uses[b]!==2||uses[d]!==2)continue
    const q=sum[b]-t
    if(q<=t||q!==sum[d]-t)continue
    const l=tri[q]===d?0:tri[q+1]===d?1:2
    if(tri[q+l]!==d||tri[q+(l+1)%3]!==b)continue
    const h=tri[q+(l+2)%3]
    if(uses[h]!==1)continue
    const A=3*a,B=3*b,C=3*h,D=3*d
    const x=pos[B]-pos[A],y=pos[B+1]-pos[A+1],z=pos[B+2]-pos[A+2]
    const u=pos[D]-pos[A],v=pos[D+1]-pos[A+1],w=pos[D+2]-pos[A+2]
    const len=Math.sqrt(x*x+y*y+z*z),dep=Math.sqrt(u*u+v*v+w*w)
    if(Math.min(len,dep)<.005)continue
    const dx=pos[C]-pos[A]-x-u,dy=pos[C+1]-pos[A+1]-y-v,dz=pos[C+2]-pos[A+2]-z-w
    const mask=bit[d]+bit[a]*2+bit[b]*4+bit[h]*8
    const delta=128+63*(contact(a)+contact(h)-contact(b)-contact(d))
    if(dx*dx+dy*dy+dz*dz<1e-9){
      const width=extent(len),height=extent(dep)
      corner(a,0,mask,delta,width,height,0)
      corner(b,1,mask,delta,width,height,0)
      corner(d,2,mask,delta,width,height,0)
      corner(h,3,mask,delta,width,height,0)
      continue
    }
    // Express C as (r,s) in the AB, AD basis. The common intersection
    // is at 1/(r+s) on AC and s/(r+s) on BD. Reciprocal weights let
    // both triangles reconstruct the same unit square in the shader.
    const X=y*w-z*v,Y=z*u-x*w,Z=x*v-y*u
    const area2=X*X+Y*Y+Z*Z,offset=X*dx+Y*dy+Z*dz
    if(area2<.01*len*len*dep*dep||offset*offset>2.5e-7*area2)continue
    const r=1+((dy*w-dz*v)*X+(dz*u-dx*w)*Y+(dx*v-dy*u)*Z)/area2
    const s=1+((y*dz-z*dy)*X+(z*dx-x*dz)*Y+(x*dy-y*dx)*Z)/area2
    const cross=r+s-1
    if(Math.min(r,s,cross)<.24)continue
    const ac=Math.round(56*(1-2/(r+s))),bd=Math.round(56*(1-2*s/(r+s)))
    if(Math.max(Math.abs(ac),Math.abs(bd))>31)continue
    // The arris mask is not projective. Store perpendicular distances
    // to the actual four edge lines, even for splayed beam ends.
    const area=Math.sqrt(area2)
    const ab=area/len,ad=area/dep
    const bc=area/Math.sqrt((u+dx)**2+(v+dy)**2+(w+dz)**2)
    const dc=area/Math.sqrt((x+dx)**2+(y+dy)**2+(z+dz)**2)
    corner(a,0,mask,delta,extent(s*bc),extent(r*dc), ac)
    corner(b,1,mask,delta,extent(ad),extent(cross*dc), bd)
    corner(d,2,mask,delta,extent(cross*bc),extent(ab),-bd)
    corner(h,3,mask,delta,extent(r*ad),extent(s*ab),-ac)
  }
  // The low bit of the lateral normal delta flags a periodic UV break.
  // This leaves contact values intact, even for a very dark mortise.
  for(let i=0;i<count;i++){
    const o=i*8
    data[o]=Math.min(254,((data[o]+(data[o]>=128?1:0))&254))|seam[i]
  }
  const buffer=new InterleavedBuffer(new Uint8Array(data.buffer),8)
  g.setAttribute('woodBend',new InterleavedBufferAttribute(buffer,4,0))
  g.setAttribute('woodChart',new InterleavedBufferAttribute(buffer,4,4))
  return buffer
}

const varying='varying float vChartWeight;\nvarying float vRollWear;\nvarying vec4 vTurns;\nvarying vec4 vBoardEdge;\n'
export function finishTurns(m){
  if(!turnedMember(m))return
  const prior=m.onBeforeCompile,key=m.customProgramCacheKey()
  m.customProgramCacheKey=()=>key+'-turns'
  m.onBeforeCompile=function(s,r){
    prior.call(this,s,r)
    s.vertexShader=varying+'attribute vec4 woodBend,woodChart;\n'+s.vertexShader
      .replace('#include <beginnormal_vertex>',`
        #include <beginnormal_vertex>
        vec4 bend=woodBend-128.;
        float uvBreak=mod(bend.r,2.);
        bend.r-=uvBreak;
        vec4 panel=woodChart;
        vRollWear=max(uvBreak,smoothstep(2.,19.,length(bend.rgb)));
        objectNormal=normalize(objectNormal+bend.rgb/127.);
        #ifdef USE_TANGENT
          objectTangent-=objectNormal*dot(objectNormal,objectTangent);
        #endif
        vColor.rgb=max(vec3(.009),vColor.rgb+bend.a/255.);
        int tag=int(panel.x);
        vec2 corner=vec2(ivec2(tag,tag>>1)&ivec2(1));
        int code=(tag>>6)|((int(panel.z)>>6)<<2)|((int(panel.w)>>6)<<4);
        vChartWeight=56./(56.+float(code>=32?code-64:code));
        vColor.rgb*=vChartWeight;
        vTurns=vec4(vec3(corner,corner.x*corner.y)*vChartWeight,(panel.y-128.)/63.);
        vec2 span=exp2((mod(panel.zw,64.)-33.)*.25);
        vec4 dist=vec4(corner,1.-corner)*span.xyxy;
        bvec4 ridge=notEqual(ivec4(tag>>2)&ivec4(1,2,4,8),ivec4(0));
        vBoardEdge=mix(vec4(1.),dist,ridge);
      `).replace('vTimberNormal=normal;', 'vTimberNormal=objectNormal;')
    s.fragmentShader=varying+s.fragmentShader
      .replace('normalize(vTimberNormal),vColor.g','normalize(vTimberNormal),cornerColour.g')
      .replace('#include <color_fragment>',`
        // Undo the piecewise linear term and substitute the bilinear term.
        // The four corner values and all true edge values are preserved.
        vec3 chart=vTurns.xyz/vChartWeight;
        float residual=(chart.x*chart.y-chart.z)*vTurns.w;
        vec3 cornerColour=max(vec3(.009),vColor.rgb/vChartWeight+residual);
        #ifdef USE_COLOR_ALPHA
          diffuseColor.a*=vColor.a;
        #endif
        vec2 opposing=min(vBoardEdge.xy,vBoardEdge.zw);
        float distanceWood=min(opposing.x,opposing.y);
        // Continuous rubbed fibres bridge the side / end-grain charts.
        // Grain is retained in the middle, with a weathered return of
        // 6–14 mm at the arris. Do this before applying contact colour.
        vec2 offcut=vTowerPoint.xz+vLocalPoint.y*vec2(.52,-.69);
        float fork,knot;
        stains(offcut*vec2(58.,91.),offcut*10.3,fork,knot);
        float breadth=.010+.006*knot+.003*fork;
        vec4 returns=1.-smoothstep(vec4(.0005),vec4(breadth),vBoardEdge);
        float wornEdge=max(max(returns.x,returns.z),max(returns.y,returns.w));
        float edgeFibres=1.-smoothstep(.002,.022+.014*knot+.006*fork,distanceWood);
        float scuffed=clamp(.64*edgeFibres+.53*vRollWear,0.,1.);
        vec3 crossGrain=vec3(.393,.288,.199)*(1.+.31*knot+.235*fork);
        if(bracketWood){
          // A rubbed edge changes colour gradually, without a bright trim.
          diffuseColor.rgb=mix(diffuseColor.rgb,crossGrain*diffuse,.16*scuffed);
          // Keep dark contact values intact. High vertex values on
          // exposed tips already include part of the old sky response.
          diffuseColor.rgb*=min(cornerColour,.42+.39*cornerColour);
        }else{
          diffuseColor.rgb=mix(diffuseColor.rgb,crossGrain*diffuse,.55*scuffed);
          diffuseColor.rgb*=cornerColour*(1.+.15*wornEdge+.093*scuffed*fork);
        }
      `)
      .replace('#include <lights_physical_fragment>',`
        // Vary the rounding in physical millimetres. Derive a surface
        // gradient from position, so the return works for oblique arms too.
        vec3 dx=-dFdx(vViewPosition),dy=-dFdy(vViewPosition);
        vec3 ex=cross(dy,nonPerturbedNormal),ey=cross(nonPerturbedNormal,dx);
        float det=dot(dx,ex);
        // Blend the gradients of each active shoulder, rather than
        // differentiating min(distance) across a triangle's bisector.
        vec2 slope=vec2(dot(dFdx(vBoardEdge),returns),dot(dFdy(vBoardEdge),returns));
        vec3 slopeWood=slope.x*ex+slope.y*ey;
        float focusWood=1.-smoothstep(.003,.013,max(length(dx),length(dy)));
        float lipWood=focusWood*wornEdge;
        vec3 gradWood=slopeWood*sign(det)/max(abs(det),1e-12);
        normal=mix(normal,nonPerturbedNormal,bracketWood?
          mix(.79,.29*scuffed,vSeason.w):.29*scuffed);
        normal=normalize(normal-gradWood*((bracketWood?.19:.59)*focusWood/max(1.,length(gradWood))));
        // A rounded return on weathered timber is still porous. Keep
        // the dust roughness and attenuate the grazing lobe as well.
        // A broken dielectric coating fills the grain, but not open
        // checks. Subpixel patches blend into the rough wood response.
        float binder=clamp(timberFilm*(1.-dustCover)*(1.-checkWood),0.,1.);
        if(bracketWood)roughnessFactor=max(roughnessFactor,.88);
        else roughnessFactor=mix(roughnessFactor,.78,.38*lipWood);
        roughnessFactor=mix(roughnessFactor,.51+.12*silver,binder);
        normal=normalize(mix(normal,nonPerturbedNormal,.39*binder));
        ${galleryRender(true)}
        #include <lights_physical_fragment>
        if(bracketWood){
          material.specularColor*=mix(.22,.94,binder);
          material.specularF90*=mix(.16,.90,binder)*(1.-.54*dustCover);
        }
      `)
  }
}
