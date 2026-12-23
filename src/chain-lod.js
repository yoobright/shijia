import {BufferGeometry,DoubleSide,Float32BufferAttribute,Matrix4,MeshBasicMaterial} from 'three'

// At whole-tower scale even a pair of 12.8 mm wires can cover less than
// a quarter pixel. Independent collapses in the overview leave gaps between
// links. Use their catenary with analytic coverage until individual links resolve.
function silhouette(){
  const pos=[],sides=[],tangents=[],index=[]
  // Same eyes and sag as scripts/ridges/chain.py. One curve for eight hips.
  const r0=.49,r1=11.2,y0=62.415,y1=48.861,k=8.5
  const center=(r0+r1)/2+k*Math.asinh((y0-y1)/(2*k*Math.sinh((r1-r0)/(2*k))))
  const base=y0-k*Math.cosh((r0-center)/k)
  const sx=Math.sin(Math.PI/8),sz=Math.cos(Math.PI/8)
  for(let i=0;i<=40;i++){
    const r=r0+(r1-r0)*i/40,u=(r-center)/k
    for(const side of [-1,1]){
      pos.push(sx*r,base+k*Math.cosh(u),sz*r)
      tangents.push(sx,Math.sinh(u),sz)
      sides.push(side)
    }
    const j=2*i
    if(i)index.push(j-2,j-1,j,j-1,j+1,j)
  }
  const g=new BufferGeometry()
  g.setAttribute('position',new Float32BufferAttribute(pos,3))
  g.setAttribute('slope',new Float32BufferAttribute(tangents,3))
  g.setAttribute('edge',new Float32BufferAttribute(sides,1))
  g.setIndex(index)
  return g
}

export function distantChains(root){
  let mesh
  root.traverse(node=>{if(node.geometry?.userData.chunk==='L6-chains')mesh=node})
  if(!mesh)return ()=>{}
  const base=mesh.geometry,strip=silhouette(),height={value:1}
  const ink=new MeshBasicMaterial({color:0x423633,transparent:true,depthWrite:false,side:DoubleSide})
  ink.forceSinglePass=true
  ink.onBeforeCompile=shader=>{
    shader.uniforms.pixelHeight=height
    const varying='varying vec2 vWire;\n'
    shader.vertexShader=varying+'attribute vec3 slope; attribute float edge; uniform float pixelHeight;\n'+
      shader.vertexShader.replace('#include <project_vertex>',`
        #include <project_vertex>
        vec3 tangent3=slope;
        #ifdef USE_INSTANCING
          tangent3=mat3(instanceMatrix)*tangent3;
        #endif
        tangent3=mat3(modelViewMatrix)*tangent3;
        vec2 projected=tangent3.xy;
        float w=max(.001,gl_Position.w);
        if(isPerspectiveMatrix(projectionMatrix))projected+=mvPosition.xy*(tangent3.z/w);
        vec2 across=vec2(-projected.y,projected.x)/max(length(projected),.00001);
        float coverage=.026*.5*pixelHeight*projectionMatrix[1][1]/w;
        float radius=1.+.5*min(coverage,2.);
        vec2 ratio=vec2(projectionMatrix[0][0]/projectionMatrix[1][1],1.);
        gl_Position.xy+=across*ratio*(edge*2.*radius*w/pixelHeight);
        vWire=vec2(edge*radius,coverage);
      `)
    shader.fragmentShader=varying+shader.fragmentShader.replace('#include <color_fragment>',`
      float band=min(vWire.y,2.);
      float a=max(0.,.5*band-.26);
      diffuseColor.a*=clamp(vWire.y,.125,.83)*(1.-smoothstep(a,1.+a,abs(vWire.x)));
    `)
  }
  // Keep the original geometry for visibility queries, cuts and the streamed
  // link mesh. The substitute uses the existing instance list and draw call.
  const view=new Matrix4()
  let original,geometry,shadows,far=true
  function restore(){
    mesh.material=original
    mesh.geometry=geometry
    mesh.castShadow=shadows
  }
  return (camera,pixels,study)=>{
    if(study||!mesh.visible||!mesh.count)return
    if(mesh.geometry!==base){
      // The roof preset can stream full geometry while the iron is still
      // narrower than one pixel. Test the nearest point of both end rings
      // in view space, including the lift when separating the storeys.
      const m=view.multiplyMatrices(camera.matrixWorldInverse,mesh.matrixWorld).elements
      const lateral=Math.hypot(m[2],m[10])
      const depth=camera.isPerspectiveCamera?Math.max(.01,-m[14]-Math.max(
        62.415*m[6]+.49*lateral,48.861*m[6]+11.2*lateral)):1
      const width=.026*.5*pixels*camera.projectionMatrix.elements[5]/depth
      far=width<(far?1.05:.86)
      if(!far)return
    }else far=true
    height.value=pixels
    original=mesh.material
    geometry=mesh.geometry
    shadows=mesh.castShadow
    mesh.geometry=strip
    mesh.material=ink
    mesh.castShadow=false
    return restore
  }
}
