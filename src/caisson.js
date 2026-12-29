import {TextureLoader,SRGBColorSpace} from 'three'

// Share the existing wood program. This map is not sent with the exterior
// view, and a failed request leaves the actual boards fully visible.
export const ceilingPaint={value:null}
let task,after=0
export function loadCeilingPaint(redraw){
  if(task||Date.now()<after)return task
  task=new TextureLoader().loadAsync('assets/details/fifth-well.webp').then(tex=>{
    tex.colorSpace=SRGBColorSpace
    tex.flipY=false
    tex.anisotropy=4
    ceilingPaint.value=tex
    redraw?.()
  },()=>{
    after=Date.now()+12000
    task=null
  })
  return task
}

// The eight planes have a common origin 264 mm north of the tower axis.
// Keep grain, joint shadows, losses, and the lighting of the room separate.
export const wellFinish=`
  if(doorSill&&vMapUv.x>24.&&vLocalPoint.y>47.){
    if(vMapUv.x>56.){
      diffuseColor.rgb*=vec3(1.09,.66,.47);
    }else if(vMapUv.x>40.){
      vec2 panel=vec2(.5)+vec2(vLocalPoint.x,-vLocalPoint.z-.264)/3.2;
      vec4 coat=texture2D(ceilingPaint,panel);
      vec3 dye=coat.rgb*(1.15+.61*variation-.56*checkWood);
      #ifdef USE_COLOR_ALPHA
        dye*=vColor.rgb;
      #endif
      diffuseColor.rgb=mix(diffuseColor.rgb*vec3(1.20,.85,.58),dye,coat.a);
    }else{
      diffuseColor.rgb*=vec3(.77,.26,.17);
    }
  }
`
