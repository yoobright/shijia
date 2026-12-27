import {InstancedMesh} from 'three'

// The GLB contains both individual members and eight-sided runs of the
// same finish. Three otherwise compiles the entire finish twice (including
// all the fragment work) just to add the optional vertex transform. Use
// one identity instance even for singletons with a different name: the
// limestone and bronze finishes as well as the depth passes cross names.
// Keep each original geometry, material, local matrix and group placement.
export function shareVertexLayout(root){
  const single=[]
  root.traverse(mesh=>{
    if(!mesh.parent||!mesh.isMesh||mesh.isSkinnedMesh||mesh.children.length||mesh.morphTargetInfluences)return
    const m=mesh.material
    if(!m.isMeshStandardMaterial||!m.name||m.transparent)return
    if(!mesh.isInstancedMesh)single.push(mesh)
  })
  for(const mesh of single){
    const batch=new InstancedMesh(mesh.geometry,mesh.material,1)
    batch.visible=mesh.visible
    batch.layers.mask=mesh.layers.mask
    batch.renderOrder=mesh.renderOrder
    batch.frustumCulled=mesh.frustumCulled
    batch.name=mesh.name
    batch.userData=mesh.userData
    batch.position.copy(mesh.position)
    batch.quaternion.copy(mesh.quaternion)
    batch.scale.copy(mesh.scale)
    batch.matrix.copy(mesh.matrix)
    batch.matrixAutoUpdate=mesh.matrixAutoUpdate
    const parent=mesh.parent
    const index=parent.children.indexOf(mesh)
    parent.remove(mesh)
    parent.add(batch)
    // Preserve GLB row order (including coincident joins and cut faces).
    parent.children.splice(index,0,parent.children.pop())
  }
}
