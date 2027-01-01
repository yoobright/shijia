// Second-storey central V bay. See no2, ea2 and se2. These are the
// visible edges of local boarding, not a continuous closure. Widths,
// batter and depth are inferred. Keep the existing middle post clear.
// Each row gives octant, then left/right edges and top drift in mm.
import {BufferAttribute,BufferGeometry,Mesh} from 'three'

const bays=[
  [4,[[-1160,-1041,10],[-1021,-892,-7],[-876,-793,5],
      [-369,-268,-6],[-259,-109,4],[375,448,11]]],
  [2,[[-1164,-975,12],[-966,-831,9],[-800,-653,-12],[-641,-388,2],[-376,-137,10],
      [127,239,7],[257,428,-2],[441,617,12],[632,837,1],[853,1043,-9],[1064,1190,4]]],
  [1,[[-1268,-1177,98],[-1006,-895,7],[-886,-677,11],[-661,-472,16],
      [-455,-324,9],[-313,-121,3],[245,437,-13],[452,671,-24],[684,782,-12],
      [796,936,-17],[947,1107,-18],[1130,1221,12]]]
]
const installed=new WeakSet()
export function fitBayPacking(root){
  const floor=root.children.find(node=>node.name==='L2_二层')
  if(!floor||installed.has(floor))return
  let wood
  floor.traverse(o=>{if(o.isMesh&&o.material.name==='timber')wood=o.material})
  if(!wood)return
  const position=[],uv=[],color=[],index=[]
  // Seat on the top of 237. Slope the head with the round rafters
  // (249), leaving the underside clear in both streams.
  const foot=23.095
  for(const [side,boards] of bays){
    const c=Math.cos(side*Math.PI/4),s=Math.sin(side*Math.PI/4)
    for(const [i,[l,r,lean]] of boards.entries()){
      const front=11.951-.003*(i%4),back=front-.081
      const section=z=>{
        const h=23.566+.515*(11.951-z)
        return [[l/1000,foot,z],[r/1000,foot,z],[(r+lean)/1000,h,z],[(l+lean)/1000,h,z]]
      }
      const a=section(front),b=section(back)
      const seed=(.276*i+.164*side)%1
      function face(vertices,gain,cut=false){
        const j=position.length/3
        for(const [x,y,z] of vertices){
          position.push(c*x+s*z,y,c*z-s*x)
          const u=x-l/1000-lean*.001*(y-foot)/.51
          if(cut)uv.push(.44+(z-back)/2.26,.794+u/1.42)
          else uv.push(seed+(y-foot)/2.26,.18+seed*.28+(u+front-z)/1.13)
          const light=gain*(1-.27*(y-foot))*(.86+.13*seed)
          color.push(light*.95,light,light,1)
        }
        index.push(j,j+1,j+2,j,j+2,j+3)
      }
      face(a,.85)
      face([...b].reverse(),.44)
      for(let k=0;k<4;k++){
        const n=(k+1)%4
        face([a[k],b[k],b[n],a[n]],.54,k%2===0)
      }
    }
  }
  const g=new BufferGeometry()
  for(const [key,array,width] of [['position',position,3],['uv',uv,2],['color',color,4]])
    g.setAttribute(key,new BufferAttribute(new Float32Array(array),width))
  g.setIndex(index)
  g.computeVertexNormals()
  g.computeTangents()
  g.computeBoundingBox()
  g.computeBoundingSphere()
  g.userData={mat:26,bayPacking:true}
  const patch=new Mesh(g,wood)
  patch.name='二明 · 补间栱上竖木'
  floor.add(patch)
  patch.updateMatrixWorld(true)
  installed.add(floor)
}
