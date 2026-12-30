// Send the assembled south sector to the offline sky integrator as float32
// triangles in world metres. No texture fetch, canvas or second GLB export.
import {assembleTower} from '../src/assemble.js'
import {untextured} from './untextured.mjs'

const scene=await untextured()
for(const mesh of assembleTower(scene))mesh.updateMatrix()
scene.updateMatrixWorld(true)

const faces=[]
scene.traverseVisible(m=>{
  if(!m.isMesh)return
  const g=m.geometry
  if(!g.index?.count||g.userData.windowTie)return
  // Omit movable chimes, local ties and inscriptions. The light volume is
  // shared by eight orientations. Direct shadows use the actual scene.
  if(/匾额|门框|檐铎/.test(m.name+m.parent?.name))return
  if(!g.boundingBox)g.computeBoundingBox()
  for(let i=0;i<(m.isInstancedMesh?m.count:1);i++){
    const x=m.matrixWorld.clone()
    if(m.isInstancedMesh){
      m.getMatrixAt(i,x)
      x.premultiply(m.matrixWorld)
    }
    // Four metres beyond the box of all ten levels.
    const {min,max}=g.boundingBox.clone().applyMatrix4(x)
    if(max.y<3.1||min.y>53.84||max.z<4.31||min.x>12.5||max.x<-12.5)continue
    const p=g.attributes.position.clone().applyMatrix4(x)
    const idx=g.index.array
    const a=new Float32Array(idx.length*3)
    for(let j=0;j<idx.length;j++){
      a[3*j]=p.getX(idx[j])
      a[3*j+1]=p.getY(idx[j])
      a[3*j+2]=p.getZ(idx[j])
    }
    faces.push(Buffer.from(a.buffer))
  }
})
process.stdout.write(Buffer.concat(faces))
