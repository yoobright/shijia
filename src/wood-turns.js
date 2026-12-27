// The bracket atlas breaks at end cuts and at the rolled underside of an arm.
// A small, local lookup describes those breaks to the material. Nothing is
// attached to the vertex buffers, and a streamed replacement gets its own map.
import {DataTexture} from 'three'

const maps=new WeakMap()
export function turnedMember(m){
  return m?.vertexColors && m.map && (m.userData.surface==='puzuo' ||
    ['timber','timber_wood55','red','post'].includes(m.name))
}

// Two RGBA8 texels per existing vertex. First: normal and contact deltas at
// shared edges. Second: isolated quad corner, mixed derivative and spans.
export function turnTable(g){
  const {position:p,normal:n,color:c}=g.attributes,idx=g.index
  const count=p.count,rows=Math.ceil(count/128)
  const data=new Uint8ClampedArray(1024*rows)
  const ids=new Uint32Array(count),uses=new Uint16Array(count),sum=new Uint32Array(count)
  const corners=new Map(),pairs=new Map()
  for(let i=0;i<count;i++){
    const o=i*8
    data[o]=data[o+1]=data[o+2]=data[o+3]=data[o+5]=128
    // 0.25 mm cells, within the tower's local bounds. Compare a complete
    // reversed edge below, never average at a single coincident point.
    const k=(Math.round(p.getX(i)*4000)*262144+Math.round(p.getY(i)*4000))*262144+Math.round(p.getZ(i)*4000)
    let id=corners.get(k)
    if(id===undefined)corners.set(k,id=i)
    ids[i]=id
  }
  const tri=idx.array
  const bit=new Uint8Array(count)
  function bring(a,b,f){
    const o=8*a
    data[o]+=127*f*(n.getX(b)-n.getX(a))
    data[o+1]+=127*f*(n.getY(b)-n.getY(a))
    data[o+2]+=127*f*(n.getZ(b)-n.getZ(a))
    data[o+3]+=255*f*(c.getY(b)-c.getY(a))
  }
  function edge(a,b,d,t){
    const x=ids[a],y=ids[b]
    if(x===y)return
    const opposite=pairs.get(y*count+x)
    if(opposite===undefined){pairs.set(x*count+y,t);return}
    pairs.delete(y*count+x)
    const j=tri[opposite],i=tri[opposite%3===2?opposite-2:opposite+1]
    if(i===a&&j===b)return
    const dot=n.getX(a)*n.getX(i)+n.getY(a)*n.getY(i)+n.getZ(a)*n.getZ(i)
    if(dot>.48){
      // Short facets of a rolled cheek, or coplanar duplicated UVs.
      // Do not weld the shoulder into its perpendicular end cut.
      const f=Math.min(.46,(dot-.48)*2.8)
      bring(a,i,f);bring(i,a,f);bring(b,j,f);bring(j,b,f)
    }else if(dot>-.23){
      const side=(p.getX(d)-p.getX(a))*n.getX(i)+(p.getY(d)-p.getY(a))*n.getY(i)+(p.getZ(d)-p.getZ(a))*n.getZ(i)
      // Only a convex return is worn. Leave inside corners of mortises sharp.
      if(side<-.001){bit[a]=1;bit[j]=1}
    }
  }
  for(let t=0;t<tri.length;t+=3){
    for(let k=0;k<3;k++){
      const a=tri[t+k]
      uses[a]++;sum[a]+=t
      edge(a,tri[t+(k+1)%3],tri[t+(k+2)%3],t+k)
    }
  }
  const span=(i,j)=>Math.hypot(p.getX(i)-p.getX(j),p.getY(i)-p.getY(j),p.getZ(i)-p.getZ(j))
  const contact=i=>c.getY(i)+(data[i*8+3]-128)/255
  for(let t=0;t<tri.length;t+=3){
    // A and C are used once, B and D form the shared diagonal. Discard
    // triangle fans, non-planar pairs and strongly tapered ends.
    const k=uses[tri[t]]===1?0:uses[tri[t+1]]===1?1:2
    const a=tri[t+k],b=tri[t+(k+1)%3],d=tri[t+(k+2)%3]
    if(uses[a]!==1||uses[b]!==2||uses[d]!==2)continue
    const q=sum[b]-t
    if(q<=t||q!==sum[d]-t)continue
    const l=tri[q]===d?0:tri[q+1]===d?1:2
    if(tri[q+l]!==d||tri[q+(l+1)%3]!==b)continue
    const h=tri[q+(l+2)%3]
    if(uses[h]!==1)continue
    const w=span(a,b),v=span(a,d)
    if(Math.min(w,v)<.005)continue
    const error=Math.hypot(p.getX(a)+p.getX(h)-p.getX(b)-p.getX(d),
      p.getY(a)+p.getY(h)-p.getY(b)-p.getY(d),p.getZ(a)+p.getZ(h)-p.getZ(b)-p.getZ(d))
    if(error>.065*Math.min(w,v))continue
    const mask=bit[d]+bit[a]*2+bit[b]*4+bit[h]*8
    const delta=128+63*(contact(a)+contact(h)-contact(b)-contact(d))
    const width=128+18*Math.log2(w),height=128+18*Math.log2(v)
    const order=[a,b,d,h]
    for(let j=0;j<4;j++){
      const off=order[j]*8
      data[off+4]=j+mask*4
      data[off+5]=delta
      data[off+6]=width;data[off+7]=height
    }
  }
  const tex=new DataTexture(new Uint8Array(data.buffer),256,rows)
  tex.needsUpdate=true
  return tex
}

const varying='varying float vRollWear;\nvarying vec4 vTurns;\nvarying vec4 vBoardEdge;\n'
// The renderer may compile a program before the first draw. Keep the
// uniform stable across level switches, replacing only its texture.
export function woodLookup(g){
  let texture=maps.get(g)
  if(!texture){
    texture=turnTable(g)
    maps.set(g,texture)
    g.addEventListener('dispose',()=>{texture.dispose();maps.delete(g)})
  }
  return texture
}
export function finishTurns(m){
  if(!turnedMember(m))return
  const prior=m.onBeforeCompile,key=m.customProgramCacheKey(),table={value:null}
  m.customProgramCacheKey=()=>key+'-turns'
  m.onBeforeRender=(_r,_s,_c,g)=>{
    table.value=woodLookup(g)
  }
  m.onBeforeCompile=function(s,r){
    prior.call(this,s,r)
    s.uniforms.turns=table
    s.vertexShader=varying+'uniform highp sampler2D turns;\n'+s.vertexShader
      .replace('#include <beginnormal_vertex>',`
        #include <beginnormal_vertex>
        ivec2 slot=ivec2((gl_VertexID%128)*2,gl_VertexID/128);
        vec4 bend=texelFetch(turns,slot,0)*255.-128.;
        vec4 panel=round(texelFetch(turns,slot+ivec2(1,0),0)*255.);
        vRollWear=smoothstep(2.,19.,length(bend.rgb));
        objectNormal=normalize(objectNormal+bend.rgb/127.);
        #ifdef USE_TANGENT
          objectTangent-=objectNormal*dot(objectNormal,objectTangent);
        #endif
        vColor.rgb=max(vec3(.009),vColor.rgb+bend.a/255.);
        int tag=int(panel.x);
        vec2 corner=vec2(ivec2(tag,tag>>1)&ivec2(1));
        vTurns=vec4(corner,corner.x*corner.y,(panel.y-128.)/63.);
        vec2 span=exp2((panel.zw-128.)/18.);
        vec4 dist=vec4(corner,1.-corner)*span.xyxy;
        bvec4 ridge=notEqual(ivec4(tag>>2)&ivec4(1,2,4,8),ivec4(0));
        vBoardEdge=mix(vec4(1.),dist,ridge);
      `).replace('vTimberNormal=normal;', 'vTimberNormal=objectNormal;')
    s.fragmentShader=varying+s.fragmentShader
      .replace('#include <color_fragment>',`
        // Undo the piecewise linear term and substitute the bilinear term.
        // The four corner values and all true edge values are preserved.
        float residual=(vTurns.x*vTurns.y-vTurns.z)*vTurns.w;
        vec3 cornerColour=max(vec3(.009),vColor.rgb+residual);
        #ifdef USE_COLOR_ALPHA
          diffuseColor.a*=vColor.a;
        #endif
        vec2 opposing=min(vBoardEdge.xy,vBoardEdge.zw);
        float distanceWood=min(opposing.x,opposing.y);
        // Continuous rubbed fibres bridge the side / end-grain charts.
        // Grain is retained in the middle, with a weathered return of
        // 6–14 mm at the arris. Do this before applying contact colour.
        vec2 offcut=vTowerPoint.xz+vLocalPoint.y*vec2(.52,-.69);
        float fork=stain(offcut*vec2(58.,91.));
        float knot=stain(offcut*10.3);
        float wornEdge=1.-smoothstep(.0005,.010+.006*knot+.003*fork,distanceWood);
        float edgeFibres=1.-smoothstep(.002,.022+.014*knot+.006*fork,distanceWood);
        float scuffed=clamp(.64*edgeFibres+.53*vRollWear,0.,1.);
        vec3 crossGrain=vec3(.393,.288,.199)*(1.+.31*knot+.235*fork);
        diffuseColor.rgb=mix(diffuseColor.rgb,crossGrain*diffuse,.55*scuffed);
        diffuseColor.rgb*=cornerColour*(1.+.15*wornEdge+.093*scuffed*fork);
      `)
      .replace('#include <lights_physical_fragment>',`
        // Vary the rounding in physical millimetres. Derive a surface
        // gradient from position, so the return works for oblique arms too.
        vec3 dx=-dFdx(vViewPosition),dy=-dFdy(vViewPosition);
        vec3 ex=cross(dy,nonPerturbedNormal),ey=cross(nonPerturbedNormal,dx);
        float det=dot(dx,ex);
        vec3 slopeWood=dFdx(distanceWood)*ex+dFdy(distanceWood)*ey;
        float focusWood=1.-smoothstep(.003,.013,max(length(dx),length(dy)));
        float lipWood=focusWood*wornEdge;
        vec3 gradWood=slopeWood*sign(det)/max(abs(det),1e-12);
        normal=mix(normal,nonPerturbedNormal,.29*scuffed);
        normal=normalize(normal-gradWood*(.61*lipWood/max(1.,length(gradWood))));
        roughnessFactor=mix(roughnessFactor,.78,.38*lipWood);
        #include <lights_physical_fragment>
      `)
  }
}
