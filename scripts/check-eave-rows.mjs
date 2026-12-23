// Verify the drawn vertices, not just the number of named nodes. A stamp
// has one fan, with a split centre and a separate sleeve around the rim.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

const {counts,diameterMm,northwestMm,cornerDiameterMm}=JSON.parse(readFileSync(new URL('../src/eave-rows.json',import.meta.url)))
const bearings=['S','SE','E','NE','N','NW','W','SW']

export function checkEaveRows(doc,attribute,name){
  const seen=new Set(),hips=new Set()
  const centreAt=(uv,i)=>Math.abs(uv[2*i]%.5-.25)+Math.abs(uv[2*i+1]%.5-.25)<.001
  const levelAt=y=>[12,18,28,37,44,60].findIndex(h=>y<h)
  // Terminal faces are instanced around the tower. The first two levels
  // share one primitive in the overview but retain separate centres.
  const terminals=new Map()
  for(const mesh of doc.meshes)for(const p of mesh.primitives){
    if(doc.materials[p.material].name!=='trim')continue
    const uv=attribute(p.attributes.TEXCOORD_0),points=attribute(p.attributes.POSITION)
    for(let i=0;i<uv.length/2;i++){
      if(!centreAt(uv,i)||uv[2*i]>.5||uv[2*i+1]<.5)continue
      const c=points.subarray(3*i,3*i+3)
      terminals.set(levelAt(c[1]),c)
    }
  }
  assert.equal(terminals.size,6)
  const far=name==='overview.glb'
  const sides=far?8:16
  let total=0
  for(const node of doc.nodes){
    if(node.mesh===undefined)continue
    const mesh=doc.meshes[node.mesh]
    const faces=mesh.primitives.filter(p=>doc.materials[p.material].name==='trim'&&
      (far||/·(瓦当与滴水|脊头筒瓦)$/.test(mesh.name)))
    for(const face of faces){
      const id=node.extensions?.EXT_mesh_gpu_instancing?.attributes.ROTATION
      const rotations=id===undefined?node.rotation:attribute(id)
      const points=attribute(face.attributes.POSITION),index=attribute(face.indices)
      const uv=attribute(face.attributes.TEXCOORD_0)
      const centres=new Map()
      const hip=far?!face.extras.chunk.includes('-rows-'):mesh.name.endsWith('·脊头筒瓦')
      for(let j=0;j<index.length;j+=3){
        const tri=[index[j],index[j+1],index[j+2]]
        const c=tri.find(i=>centreAt(uv,i))
        assert(c!==undefined,'Incorrect UV at tile centre')
        const x=points[3*c],y=points[3*c+1]
        const level=levelAt(y)
        assert.equal(uv[2*c]<.5&&uv[2*c+1]>.5,hip,'Wrong stamp cell')
        const z=points[3*c+2]
        const count=centres.get(x)??{level,n:0}
        assert.equal(count.level,level)
        count.n++
        centres.set(x,count)
        for(const k of tri)if(k!==c){
          assert.equal(Math.floor(uv[2*k]*2),Math.floor(uv[2*c]*2))
          assert.equal(Math.floor(uv[2*k+1]*2),Math.floor(uv[2*c+1]*2))
          // The stamp is dished. Measure across its own plane, excluding depth.
          const dx=points[3*k]-x,dz=points[3*k+2]-z
          const span=hip?dx*Math.cos(Math.PI/8)-dz*Math.sin(Math.PI/8):dx
          const mm=2000*Math.hypot(span,points[3*k+1]-y)
          count.mm??=mm
          assert(Math.abs(mm-count.mm)<.05,'Uneven rim')
        }
      }
      if(hip){
        for(const {level,n,mm} of centres.values()){
          assert.equal(n,16)
          assert(Math.abs(mm-cornerDiameterMm[level])<.05,'Unexpected corner size')
          for(let j=0;j<rotations.length;j+=4){
            const angle=Math.round(Math.atan2(rotations[j+1],rotations[j+3])*8/Math.PI)
            hips.add(level+'-'+angle)
          }
        }
        continue
      }
      const xs=[...centres.keys()].sort((a,b)=>a-b)
      const {level}=centres.get(xs[0])
      for(const [i,x] of xs.entries()){
        assert.equal(centres.get(x).n,sides)
        assert(Math.abs(x+xs.at(-1-i))<.0001,'Asymmetric row')
        if(i)assert(x-xs[i-1]>diameterMm[level]/1000,'Overlapping tile faces')
      }
      // At full detail the valley lip has 48 triangles, each rim has 32.
      // The two end valleys meet the separate (shared) corner pieces.
      if(!far){
        const rim=mesh.primitives.find(p=>doc.materials[p.material].extras.geometryMaterial==='cap2')
        assert.equal(attribute(rim.indices).length/3,xs.length*32+(xs.length+1)*48)
        // Both splayed drip edges must tuck under the rear ring of the
        // same hip. Test in the unrotated slope frame, mirrored about X.
        const lip=attribute(rim.attributes.POSITION),tri=attribute(rim.indices)
        const [x,y,z]=terminals.get(level),a=Math.PI/8
        for(const side of [-1,1]){
          const off=3*(xs.length*32+(xs.length-1+(side+1)/2)*48)
          const seated=tri.subarray(off,off+144).some(k=>{
            const u=side*lip[k*3]-x,v=lip[k*3+1]-y,w=lip[k*3+2]-z
            const depth=u*Math.sin(a)+w*Math.cos(a)
            const across=u*Math.cos(a)-w*Math.sin(a)
            return Math.abs(depth+.05)<.001 && v<0 && across<0 &&
              Math.hypot(across,v)<.93*cornerDiameterMm[level]/2000
          })
          assert(seated,'Open corner at '+node.name+' side '+side)
        }
        const roll=doc.nodes.find(n=>n.name===node.name.replace('瓦当与滴水','筒瓦'))
        const closing=doc.meshes[roll.mesh].primitives.find(p=>doc.materials[p.material].extras.geometryMaterial==='eave')
        const xy=attribute(closing.attributes.POSITION),ix=attribute(closing.indices)
        assert.equal(ix.length,xs.length*6)
        for(let j=0;j<xs.length;j++){
          const edges=Array.from(ix.subarray(j*6,j*6+6),k=>xy[k*3])
          assert(Math.abs((Math.min(...edges)+Math.max(...edges))/2-xs[j])<.0001,'Detached roll')
        }
      }else{
        const group=mesh.primitives.filter(p=>p.extras.chunk===face.extras.chunk)
        assert.equal(group.length,5,'Missing roll, stamp, backing or lip')
      }
      for(let j=0;j<rotations.length;j+=4){
        const sector=Math.round(Math.atan2(rotations[j+1],rotations[j+3])*8/Math.PI)
        const key=bearings[sector]
        assert.equal(xs.length,counts[key][level],key+' eave '+level)
        const size=key==='NW'&&level<northwestMm.length?northwestMm[level]:diameterMm[level]
        for(const c of centres.values())assert(Math.abs(c.mm-size)<.05,key+' diameter at '+level)
        const tag=key+'-'+level
        assert(!seen.has(tag),'Duplicate slope '+tag)
        seen.add(tag)
        total+=xs.length
      }
    }
  }
  assert.equal(seen.size,48)
  assert.equal(hips.size,48)
  console.log(name,hips.size,'hip terminals,',seen.size,'slopes and',total,'ordinary tile ends')
}
