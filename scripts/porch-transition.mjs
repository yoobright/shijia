// Appended only to the offline viewer. Render the very same wall shader under
// an isotropic sky to separate a material discontinuity from a cast shadow.
// The real streamed overview and the shadowed scene are a second, visual gate.
import {porchShifts} from '../scripts/porch-shifts.mjs'
import {porchWall} from './infill-geometry.js'

window.checkPorchTransition=()=>{
  root.traverse(o=>{
    if(o.isMesh&&o.material.userData.surface!=='mural')o.visible=false
  })
  world.background=new T.Color(0xffffff)
  renderer.shadowMap.enabled=false
  renderer.setPixelRatio(1)
  sky.color.set(0xffffff)
  sky.groundColor.copy(sky.color)
  sky.intensity=2.4
  sun.intensity=fill.intensity=0
  const loaded=[eastPaint.value,porchWash.value],blank=[new T.Texture(),new T.Texture()]
  const cam=new T.OrthographicCamera(-7,7,.6,-.6,.1,100)
  const ctx=document.createElement('canvas').getContext('2d',{willReadFrequently:true})
  const r=porchWall.r+porchWall.front,mid=porchWall.base+.20
  const az=Math.PI/4
  const median=a=>a.sort((x,y)=>x-y)[a.length>>1]
  const at=(a,u)=>r*Math.sin(a)+u*Math.cos(a)
  const samples=[]
  function read(data,i,u,ppm){
    const a=i*az
    const pos=new T.Vector3(at(a,u),mid,at(a+Math.PI/2,u)).project(cam)
    const x=Math.round((1+pos.x)*data.width/2)
    const y=Math.round((1-pos.y)*data.height/2)
    const dy=Math.floor(.10*ppm),dx=Math.floor(.38*Math.cos(az/2)*ppm)
    const luma=[],warmth=[]
    for(let row=y-dy;row<=y+dy;row++){
      for(let col=x-dx;col<=x+dx;col++){
        const j=(row*data.width+col)*4
        const R=data.data[j],G=data.data[j+1],B=data.data[j+2]
        luma.push(.2126*R+.7152*G+.0722*B)
        warmth.push(R-B)
      }
    }
    const Y=median(luma),rb=median(warmth)
    if(!(Y>32&&Y<242))throw Error('Invalid plaster sample '+[i,u,Y])
    return {Y,rb,spread:luma[Math.floor(luma.length*.9)]-luma[Math.floor(luma.length*.1)]}
  }
  for(let k=0;k<8;k++){
    const b=(k+.5)*az
    cam.position.set(42*Math.sin(b),mid,42*Math.cos(b))
    cam.lookAt(0,mid,0)
    const states={}
    for(const [name,ppm,ready] of [
      ['overview',25,false],['close',124,false],['detailed',124,true],
      ['return',25,true],['repeat',25,false]
    ]){
      const pair=ready?loaded:blank
      eastPaint.value=pair[0]
      porchWash.value=pair[1]
      const w=14*ppm,h=Math.round(1.2*ppm)
      renderer.setSize(w,h,false)
      renderer.render(world,cam)
      ctx.canvas.width=w
      ctx.canvas.height=h
      ctx.drawImage(ui.canvas,0,0)
      const data=ctx.getImageData(0,0,w,h)
      const panels=[]
      for(const u of [1.03,3.10,5.17,-5.17,-3.10,-1.03])
        panels.push(read(data,u>0?k:(k+1)%8,u,ppm))
      states[name]=panels
    }
    samples.push(states)
  }
  eastPaint.value=loaded[0]
  porchWash.value=loaded[1]
  return {...porchShifts(samples),samples}
}
