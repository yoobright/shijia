import {BufferGeometry,Float32BufferAttribute,Mesh,MeshStandardMaterial} from 'three'

// The two gates are axially aligned. Before the detailed sculpture loads,
// the doorway still frames its lotus, knees and torso. Use horizontal
// sections of assets/buddha.glb (height above the dais, half width,
// back and front depth). No opaque polygon in the plane of either gate.
const seat=[
  [0,2.92],[.18,2.92],[.32,2.6],[.74,2.57],[1,2.89],
  [1.3,3.21],[1.51,3.14],[1.74,3.47],[1.842,3.39]
]
const figure=[
  [1.842,2.4,-2.13,2.21],[2.2,2.74,-2.33,2.42],
  [2.55,2.72,-2.30,2.24],[2.8,2.56,-2.27,1.21],
  [3.1,1.86,-2.28,1.09],[3.8,2.07,-2.16,1.18],
  [4.2,2.22,-2.09,1.91],[4.65,2.23,-2.06,1.47],
  [5.2,2.15,-2.04,1.35],[6.2,1.91,-1.98,1.6],
  [6.7,1.77,-1.87,.06],[7.25,1.4,-1.58,-.30],[7.9,.54,-1.16,.36],
  [8.6,.85,-1.36,.57],[9.5,.87,-1.29,.28],[10.28,.21,-.56,-.24]
]

export function seatOutline(){
  const position=[],index=[]
  function stack(rows,sides){
    const start=position.length/3
    for(const [y,r,back=-r,front=r] of rows){
      const base=position.length/3
      for(let j=0;j<sides;j++){
        const a=j*2*Math.PI/sides
        position.push(r*Math.sin(a),y,(front+back+(front-back)*Math.cos(a))/2)
        const i=base+j,k=base+(j+1)%sides
        if(base!==start)index.push(i-sides,k-sides,k,k,i,i-sides)
      }
    }
    const end=position.length/3-sides
    for(let j=1;j<sides-1;j++)index.push(start,start+j+1,start+j,end,end+j,end+j+1)
  }
  stack(seat,16)
  stack(figure,12)
  const g=new BufferGeometry()
  g.setAttribute('position',new Float32BufferAttribute(position,3))
  g.setIndex(index)
  g.computeVertexNormals()
  const m=new MeshStandardMaterial({name:'莲座 · 远景',color:0x805430,roughness:1})
  const object=new Mesh(g,m)
  object.position.y=3.635
  object.visible=false
  return object
}
