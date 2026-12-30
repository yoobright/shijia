import {MathUtils,BackSide,BufferGeometry,Float32BufferAttribute,Mesh,MeshBasicMaterial} from 'three'

export const courtExposure={value:0}
export const seatContact={value:0}

// Only the far side of each upper gallery attenuates the exterior
// background. The nearer lattice, open leaves, interior posts and beams
// still occlude it normally. One draw, no textures, no shadow casters.
// These are light bounds, excluded from the model, sections and cutaways.
function galleryShade(scene){
  const pos=[],idx=[]
  for(const [lo,hi,r] of [[18.36,20.77,10.72],[27.12,29.55,10.34],
                          [35.86,38.26,9.90],[43.68,46.01,9.28]]){
    const start=pos.length/3
    for(let i=0;i<8;i++){
      const a=(i-.5)*Math.PI/4
      const x=r*Math.sin(a)/Math.cos(Math.PI/8),z=r*Math.cos(a)/Math.cos(Math.PI/8)
      pos.push(x,lo,z,x,hi,z)
      const j=start+2*i,k=start+2*((i+1)%8)
      idx.push(j,k,k+1,j,k+1,j+1)
    }
  }
  const g=new BufferGeometry()
  g.setAttribute('position',new Float32BufferAttribute(pos,3))
  g.setIndex(idx)
  const shade=new Mesh(g,new MeshBasicMaterial({
    color:0x1b1411,side:BackSide,transparent:true,depthWrite:false
  }))
  shade.visible=false
  scene.add(shade)
  return shade
}

// Exterior photographs expose for the sunlit court. Light entering the
// two narrow doorways falls off towards the sculpture and central walls.
// Restore the original study exposure on approach and in all cutaways.
export function chamberLight(scene){
  const shade=scene&&galleryShade(scene)
  const surfaces=new Map()
  let last=-1
  function register(m){
    if(surfaces.has(m))return
    const sculpture=/^(坐像|双耳|莲座)/.test(m.name)
    const northBoard=m.name==='photo_ni'
    if(!northBoard&&!sculpture&&!/^photo_(inside_|inner_|gate_)/.test(m.name))return
    const entrance=/^photo_(gate_|inside_passage|inner_return)/.test(m.name)
    // The painted returns near the south doorway see the open court.
    // The linings farther in belong to the second ring, behind the wall.
    const deep=m.name==='photo_gate_timber'||m.name==='photo_gate_sill'
    const base=m.name==='photo_inner_dado'
    const gain=northBoard ? .37 : deep ? .022 : base ? .074 : entrance ? .23 : sculpture ? .018 : .026
    surfaces.set(m,{original:m.color.clone(),gain})
    last=-1
  }
  function expose(camera,open,seatVisible,partial=false){
    const p=camera.position
    const radius=Math.hypot(p.x,p.z)
    const daylight=open?0:MathUtils.smoothstep(radius,11,22)
    if(shade){
      shade.visible=!open&&!partial&&radius>10
      shade.material.opacity=.935*MathUtils.smoothstep(radius,10,13)
    }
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
