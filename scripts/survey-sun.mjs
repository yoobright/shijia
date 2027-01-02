// Only used by capture-base-colour.py. A long lens looking up can see
// the underside of the next roof in a corner of a crop. A fixed shadow
// box centred on this storey leaves those timbers in full sunlight.
// Project visible receivers into light space before fitting the one map.
import {DoubleSide,MeshBasicMaterial,Matrix4,WebGLRenderTarget} from 'three'

export function surveySun(renderer,world,camera,sun,width,height){
  const shadow=sun.shadow,lens=shadow.camera
  sun.updateMatrixWorld()
  sun.target.updateMatrixWorld()
  shadow.updateMatrices(sun)
  const toLight=new Matrix4().multiplyMatrices(lens.matrixWorldInverse,camera.matrixWorld)
  const probe=new MeshBasicMaterial({side:DoubleSide,fog:false,toneMapped:false})
  // Two unsigned shorts, centred at zero in a 128 metre interval.
  probe.onBeforeCompile=s=>{
    s.uniforms.toLight={value:toLight}
    s.vertexShader='uniform mat4 toLight; varying vec2 sampleXY;\n'+s.vertexShader.replace(
      '#include <project_vertex>', '#include <project_vertex>\nsampleXY=(toLight*mvPosition).xy;')
    s.fragmentShader='varying vec2 sampleXY;\n'+s.fragmentShader.replace(
      '#include <dithering_fragment>', `
      vec2 uv=floor(clamp((sampleXY+vec2(64.))*512.,1.,65535.)+.5);
      gl_FragColor=vec4(floor(uv/256.),mod(uv,256.))/255.;`)
  }
  const w=width,h=height
  const frame=new WebGLRenderTarget(w,h)
  const data=new Uint8Array(4*w*h)
  const prev=renderer.getRenderTarget(),shadows=renderer.shadowMap.enabled
  const material=world.overrideMaterial,back=world.background
  try{
    world.background=null
    world.overrideMaterial=probe
    renderer.setRenderTarget(frame)
    renderer.shadowMap.enabled=false
    renderer.render(world,camera)
    renderer.readRenderTargetPixels(frame,0,0,w,h,data)
  }finally{
    renderer.shadowMap.enabled=shadows
    renderer.setRenderTarget(prev)
    world.overrideMaterial=material
    world.background=back
    frame.dispose()
    probe.dispose()
  }
  let x0=64,x1=-64,y0=64,y1=-64
  for(let i=0;i<data.length;i+=4){
    if(!data[i]||!data[i+1])continue
    const x=(256*data[i]+data[i+2])/512-64,y=(256*data[i+1]+data[i+3])/512-64
    x0=Math.min(x0,x);x1=Math.max(x1,x)
    y0=Math.min(y0,y);y1=Math.max(y1,y)
  }
  if(!(x0<x1&&y0<y1))throw Error('No receivers in photograph')
  // Guard against a farther surface through a subpixel gap at an arris.
  // The north-east set exposes another 1.23 m one pixel off the grid.
  // The full-tower views still use the original full-map sampling.
  const rx=Math.max(9.5,(x1-x0)*.5+1.75),ry=Math.max(9.5,(y1-y0)*.5+1.75)
  const step=(v,half,n)=>Math.round(v*n/(2*half))*(2*half/n)
  const x=step((x0+x1)/2,rx,shadow.mapSize.x),y=step((y0+y1)/2,ry,shadow.mapSize.y)
  const radius=Math.max(rx,ry)
  Object.assign(lens,{left:x-rx,right:x+rx,bottom:y-ry,top:y+ry})
  shadow.normalBias=.005*radius/9.5
  shadow.bias=-.000015*radius/9.5
  lens.updateProjectionMatrix()
  renderer.shadowMap.needsUpdate=true
  return [x-rx,x+rx,y-ry,y+ry]
}
