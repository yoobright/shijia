// The L5 post arm stands 49 mm proud of the long board. Its rear
// portion and the projecting beam end have actual housings. Retain
// the original paint atlas on the exposed planes of every board.
import {BufferAttribute,BufferGeometry} from 'three'
import {remove,replaceStock} from './paired-seats.js'

export function housePostArms(g,level,liner){
  const {r,y}=level,{position:p,normal:n,uv,color}=g.attributes
  const plates=liner?level.boards.slice(4):level.boards.slice(0,4)
  const stock=[]
  for(const [front,back,h,H,parts] of plates){
    const gap=front===-11
    const lo=liner?h-1:gap?h-3:h,hi=liner?1116.7:gap?H-6:H
    const z=liner?90:front
    const test=(x,a,b)=>Math.abs(x)>3.8&&
      (Math.abs(a*1000-y-lo)<.02||Math.abs(a*1000-y-hi)<.02)&&
      (Math.abs(r-b*1000-z)<.02||Math.abs(r-b*1000-back)<.02)
    // Each surface in the source has its own four corners. Read
    // them before removing any vertices. Never patch half a batch.
    const faces=[[],[],[],[]]
    let count=0
    for(let i=0;i<p.count;i++){
      if(!test(p.getX(i),p.getY(i),p.getZ(i)))continue
      count++
      const j=n.getZ(i)>.99?0:n.getZ(i)<-.99?1:n.getY(i)<-.99?2:n.getY(i)>.99?3:-1
      if(j>=0)faces[j].push(i)
    }
    if(count!==24||faces.some(f=>f.length!==4))return
    for(const [j,f] of faces.entries()){
      const band=i=>j<2?Math.round(p.getY(i)*1000):Math.round(-p.getZ(i)*1000)
      f.sort((a,b)=>band(a)-band(b)||p.getX(a)-p.getX(b))
    }
    stock.push({front,back,h,H,parts,faces,test})
  }
  if(!remove(g,(x,a,b)=>stock.some(piece=>piece.test(x,a,b))))return
  const pos=[],tex=[],light=[]
  const mix=(a,b,t)=>a+(b-a)*t
  for(const {front,back,h,H,parts,faces} of stock){
    for(const [v,indices] of parts){
      for(let t=0;t<indices.length;t+=3){
        const [a,b,c]=[3*indices[t],3*indices[t+1],3*indices[t+2]]
        const at=(k,w)=>v[a+k]===v[b+k]&&v[b+k]===v[c+k]&&v[a+k]===Math.round(w*100)
        const j=at(1,front)?0:at(1,back)?1:at(2,h)?2:at(2,H)?3:-1
        for(const off of [a,b,c]){
          const u=v[off]/100,d=v[off+1]/100,l=v[off+2]/100
          pos.push(u/1000,(y+l)/1000,(r-d)/1000)
          if(j<0){
            // Short, mostly concealed cuts in the recesses. Project
            // end grain across the depth rather than along the rail.
            tex.push(.417+d/2900,.875+(l-h)/2100)
            light.push(21,21,22,255)
            continue
          }
          const [a0,a1,b0,b1]=faces[j]
          const q=j<2?(l-h)/(H-h):(d-front)/(back-front)
          const x=.5+u/(2000*mix(p.getX(a1),p.getX(b1),q))
          function get(attr,k){
            const sample=i=>attr.getComponent(i,k)
            return mix(mix(sample(a0),sample(a1),x),mix(sample(b0),sample(b1),x),q)
          }
          tex.push(get(uv,0),get(uv,1))
          for(let k=0;k<4;k++)light.push(Math.round(get(color,k)*255))
        }
      }
    }
  }
  const patch=new BufferGeometry()
  patch.setAttribute('position',new BufferAttribute(new Float32Array(pos),3))
  patch.setAttribute('uv',new BufferAttribute(new Float32Array(tex),2))
  patch.setAttribute('color',new BufferAttribute(new Uint8Array(light),4,true))
  patch.setIndex(Array.from({length:pos.length/3},(_,i)=>i))
  patch.computeVertexNormals()
  patch.computeTangents()
  return replaceStock(g,patch)
}
