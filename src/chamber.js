import {MathUtils} from 'three'

export const courtExposure={value:0}
export const seatContact={value:0}

// Exterior photographs expose for the sunlit court. Light entering the
// two narrow doorways falls off towards the sculpture and central walls.
// Restore the original study exposure on approach and in all cutaways.
export function chamberLight(){
  const surfaces=new Map()
  let last=-1
  function register(m){
    if(surfaces.has(m))return
    const sculpture=/^(坐像|双耳|莲座)/.test(m.name)
    if(!sculpture&&!/^photo_(inside_|inner_|gate_)/.test(m.name))return
    const entrance=/^photo_(gate_|inside_passage|inner_return)/.test(m.name)
    surfaces.set(m,{original:m.color.clone(),gain:entrance ? .23 : sculpture ? .053 : .09})
    last=-1
  }
  function expose(camera,open,seatVisible){
    const p=camera.position
    const daylight=open?0:MathUtils.smoothstep(Math.hypot(p.x,p.z),11,22)
    seatContact.value=seatVisible ? 1 : 0
    courtExposure.value=daylight
    if(daylight===last)return
    last=daylight
    for(const [material,{original,gain}] of surfaces){
      material.color.copy(original).multiplyScalar(MathUtils.lerp(1,gain,daylight))
    }
  }
  return {register,expose}
}
