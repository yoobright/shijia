import {stay,linkAt,links} from './stays.js'
import {BufferGeometry,Color,DoubleSide,Float32BufferAttribute,Matrix4,MeshBasicMaterial} from 'three'

// At whole-tower scale even a pair of 12.8 mm wires can cover less than
// a quarter pixel. Independent collapses in the overview leave gaps between
// links. Use their catenary with analytic coverage until individual links resolve.
function silhouette(){
  const pos=[],sides=[],tangents=[],index=[]
  const {y0,s,c,collar}=stay
  for(let i=-1;i<=links;i++){
    const [r,y,t]=i<0?[collar,y0,0]:linkAt(i)
    for(const side of [-1,1]){
      pos.push(s*r,y,c*r)
      tangents.push(s,t,c)
      sides.push(side)
    }
    const j=2*(i+1)
    if(j)index.push(j-2,j-1,j,j-1,j+1,j)
  }
  const g=new BufferGeometry()
  g.setAttribute('position',new Float32BufferAttribute(pos,3))
  g.setAttribute('slope',new Float32BufferAttribute(tangents,3))
  g.setAttribute('edge',new Float32BufferAttribute(sides,1))
  g.setIndex(index)
  return g
}

export function distantChains(root,sky,sun,fill){
  let mesh
  root.traverse(node=>{if(node.geometry?.userData.chunk==='L6-chains')mesh=node})
  if(!mesh)return ()=>{}
  const base=mesh.geometry,strip=silhouette(),height={value:1}
  const ink=new MeshBasicMaterial({transparent:true,depthWrite:false,side:DoubleSide})
  const iron=new Color(.026,.0235,.021),beam=new Color()
  ink.forceSinglePass=true
  ink.onBeforeCompile=shader=>{
    shader.uniforms.pixelHeight=height
    const varying='varying vec2 vWire; varying vec3 vLink;\n'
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
        // A fast zoom can arrive before the link mesh. Size the fallback
        // for that view too, limiting only projections at the camera plane.
        float coverage=min(pixelHeight,.026*.5*pixelHeight*projectionMatrix[1][1]/w);
        // Alternate the major planes of the links. Project the two
        // in-plane axes onto the width of this ribbon in the image.
        vec3 side=normalize(vec3(-slope.z,0.,slope.x));
        vec3 arm=normalize(cross(slope,side));
        #ifdef USE_INSTANCING
          side=mat3(instanceMatrix)*side;
          arm=mat3(instanceMatrix)*arm;
        #endif
        vec3 axis=vec3(across,0.);
        if(isPerspectiveMatrix(projectionMatrix))axis.z=dot(across,mvPosition.xy)/w;
        axis=axis*mat3(modelViewMatrix);
        vLink=vec3(.5*float(gl_VertexID & ~1)-1.,dot(axis,arm),dot(axis,side));
        float radius=1.+coverage;
        vec2 ratio=vec2(projectionMatrix[0][0]/projectionMatrix[1][1],1.);
        gl_Position.xy+=across*ratio*(edge*2.*radius*w/pixelHeight);
        vWire=vec2(edge*radius,coverage);
      `)
    shader.fragmentShader=varying+shader.fragmentShader.replace('#include <color_fragment>',`
      // Blend from the mean area of a pair of wires to their
      // separate projections. The small triangular wire subtends
      // about 10.5 mm. A pair seen edge-on covers only one wire.
      float band=vWire.y;
      float pair=clamp(band*.82,.125,.80)*(1.-smoothstep(.0,1.05,abs(vWire.x)));
      float odd=step(1.,mod(vLink.x,2.));
      float span=abs(mix(vLink.y,vLink.z,odd));
      float phase=abs(fract(vLink.x)-.5);
      float bend=1.-smoothstep(.418,.52,phase);
      // Gap from the centre to the wire = 18.5 / 26 mm.
      // Mean projected wire width = 10.55 / 26 mm.
      float gap=.7115*band*span*bend;
      float wire=.406*band;
      vec2 d=abs(vWire.x+vec2(-gap,gap));
      vec2 a=clamp(.5+.5*wire-d,0.,min(1.,wire));
      float lobes=max(a.x,a.y)+min(a.x,a.y)*smoothstep(0.,wire,2.*gap);
      float blend=smoothstep(.21,1.29,band)*(1.-smoothstep(.2,.5,fwidth(vLink.x)));
      diffuseColor.a*=mix(pair,min(1.,lobes),blend);
    `)
  }
  // Keep the original geometry for visibility queries, cuts and the streamed
  // link mesh. The substitute uses the existing instance list and draw call.
  const view=new Matrix4(),sector=new Matrix4(),clip=new Matrix4()
  // Bound only the sectors crossing the viewport. The nearest anchor can
  // be well below the bottom edge when looking up at the top of the spire.
  const bounds=strip.attributes.position
  function resolved(camera,pixels){
    // Pixel width of the 26 mm reference at unit camera depth.
    // Switch on the same projected size on approach and retreat.
    const focal=.013*pixels*camera.projectionMatrix.elements[5]
    if(camera.isOrthographicCamera)return focal>1.85
    view.multiplyMatrices(camera.matrixWorldInverse,mesh.matrixWorld)
    for(let i=0;i<mesh.count;i++){
      mesh.getMatrixAt(i,sector)
      sector.premultiply(view)
      const q=clip.multiplyMatrices(camera.projectionMatrix,sector).elements
      let mask=63,last=Infinity
      for(let j=2;j<bounds.count;j+=12){
        const x=bounds.getX(j),y=bounds.getY(j),z=bounds.getZ(j)
        const w=q[3]*x+q[7]*y+q[11]*z+q[15]
        const u=q[0]*x+q[4]*y+q[8]*z+q[12],v=q[1]*x+q[5]*y+q[9]*z+q[13]
        const pad=1.015*w
        const next=(u>pad)|((u<-pad)<<1)|((v>pad)<<2)|((v<-pad)<<3)|((w<camera.near)<<4)|((w>camera.far)<<5)
        // Each chord is six links. Reject it only when both ends
        // miss the same side of the frustum.
        if(!(mask&next)&&focal>1.85*Math.min(last,w))return true
        last=w
        mask=next
      }
    }
    return false
  }
  let original,geometry,shadows
  function restore(){
    mesh.material=original
    mesh.geometry=geometry
    mesh.castShadow=shadows
  }
  return (camera,pixels,study)=>{
    if(study||!mesh.visible||!mesh.count)return
    if(mesh.geometry!==base&&resolved(camera,pixels))return
    // The wire is subpixel here. Average the response of the alternating
    // link planes in linear light, using the same sky, moon/sun and court
    // return as the ironwork. Coverage remains a separate geometric term.
    ink.color.copy(sky.color).lerp(sky.groundColor,.35).multiplyScalar(sky.intensity)
      .add(beam.copy(sun.color).multiplyScalar(.20*sun.intensity))
      .add(beam.copy(fill.color).multiplyScalar(.36*fill.intensity))
      .multiply(iron)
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
