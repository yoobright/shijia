import {MathUtils,Vector3} from 'three'

// Half-width of the inspected area, minimum shadow radius and the biases
// that keep thin woodwork, iron and stone in contact at that resolution.
const frames={
  timber:{span:5.2,radius:9.5,normal:.005,bias:-.000015},
  stone:{span:4.2,radius:6.65,normal:.0026,bias:-.000009},
  bell:{span:1.72,radius:3.85,normal:.0026,bias:-.000009},
  statue:{span:2.45,radius:5.3,normal:.0032,bias:-.000009},
  facade:{span:8.5,radius:14,normal:.009,bias:-.000024}
}
const {lerp,smoothstep}=MathUtils
const full={radius:40,height:50.5,y:2.5,normal:.042,bias:-.000094}

// The fingertip shadows must resolve at hand scale. Ease back out to the
// whole tower when a free pan leaves the first-storey sculpture. The
// projected half-span controls resolution for either camera projection.
export function statueShadowSpan(half,{x,y,z}){
  const t=Math.max(smoothstep(x*x+z*z,3.4**2,5**2),
    1-smoothstep(y,2.5,3.8),smoothstep(y,14,15.5))
  return Math.max(half,frames.statue.span*(1+t))
}

// Use one depth map throughout a zoom. Keep the sampling grid anchored in
// light space when panning. A shift by whole texels preserves the samples
// on stationary surfaces shared by both crops.
function snap(position,step){
  return Math.round(position/step)*step
}
export function sunFrame(light,shadowMap){
  const {shadow}=light,lens=shadow.camera
  const axis=new Vector3(),right=new Vector3(),up=new Vector3(),delta=new Vector3()
  const center=new Vector3()
  let previous,weight=1
  function fit(frame=full,t=1,target){
    const w=lerp(frame.radius,full.radius,t),h=lerp(frame.radius,full.height,t)
    let x=0,y=full.y
    if(t<1){
      center.copy(target)
      axis.subVectors(light.position,light.target.position).normalize()
      right.crossVectors(lens.up,axis).normalize()
      up.crossVectors(axis,right)
      delta.subVectors(center,light.position)
      x=snap((1-t)*delta.dot(right),2*w/shadow.mapSize.x)
      y+=snap((1-t)*(delta.dot(up)-full.y),2*h/shadow.mapSize.y)
    }
    Object.assign(lens,{left:x-w,right:x+w,bottom:y-h,top:y+h})
    shadow.normalBias=lerp(frame.normal,full.normal,t)
    shadow.bias=lerp(frame.bias,full.bias,t)
    lens.updateProjectionMatrix()
    shadowMap.needsUpdate=true
  }
  fit()
  return (kind,span,target)=>{
    const frame=frames[kind]
    // Change the footprint over one octave of zoom. Ease both ends and
    // interpolate the sampling biases with the actual size of a texel.
    const t=frame?smoothstep(Math.log2(span/frame.span),0,1):1
    if(t===1&&weight===1)return false
    if(t<1&&weight<1&&previous===frame&&Math.abs(t-weight)<1e-7&&!shadowMap.needsUpdate&&
        center.distanceToSquared(target)<.16)return true
    fit(frame,t,target)
    previous=frame
    weight=t
    return t<1
  }
}
