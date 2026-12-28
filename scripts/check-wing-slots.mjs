import assert from 'node:assert/strict'
import {Ray,Vector3} from 'three'

// Fixed Y-up cameras. Coordinates and crop origins are documented in
// README. Use the visible part of each cheek, not a hidden vertex or the
// centre of the dou. No re-registration between mesh revisions.
const cameras=[
  {eye:[36.675502,1.360388,86.565975],principal:[-974,1149],f:30658.55167,
    right:[.89740703,.01791564,-.44083971],up:[.16295378,.91506934,.36890942],
    targets:[[566,658],[1004,653]]},
  {eye:[30.794112,1.968659,105.300123],principal:[2736,1824],f:31256.99296,
    right:[.96109851,-.00419648,-.27617393],up:[.09074502,.94917803,.30137419],
    targets:[[2730,476],[3102,492]]}
]

function faces(g){
  const p=g.attributes.position,ix=g.index.array
  const v=Array.from({length:p.count},(_,i)=>new Vector3().fromBufferAttribute(p,i))
  const triangles=[]
  for(let i=0;i<ix.length;i+=3)triangles.push([v[ix[i]],v[ix[i+1]],v[ix[i+2]]])
  return triangles
}

function projectCheeks(blocks,arms,camera){
  const eye=new Vector3(...camera.eye),r=new Vector3(...camera.right),u=new Vector3(...camera.up)
  const forward=u.clone().cross(r)
  const triangles=blocks.concat(arms).map(tri=>{
    const cheek=Math.abs(Math.max(...tri.map(v=>v.y))-39.3773)<.00001
    const xy=tri.map(v=>{
      const d=v.clone().sub(eye),k=camera.f/d.dot(forward)
      return [camera.principal[0]+k*d.dot(r),camera.principal[1]-k*d.dot(u)]
    })
    return {tri,cheek,xy}
  })
  const hit=new Vector3(),ray=new Ray(eye)
  return camera.targets.map(([x,y])=>{
    const local=triangles.filter(({xy})=>![1,-1].some(sign=>
      xy.every(([a])=>sign*(a-x)>45)||xy.every(([,b])=>sign*(b-y)>32)))
    let n=0,sx=0,sy=0
    for(let i=x-45;i<=x+45;i++)for(let j=y-32;j<=y+32;j++){
      ray.direction.copy(forward).multiplyScalar(camera.f)
        .addScaledVector(r,i-camera.principal[0]).addScaledVector(u,camera.principal[1]-j).normalize()
      let nearest=Infinity,visible=false
      for(const {tri,cheek} of local){
        if(!ray.intersectTriangle(...tri,false,hit))continue
        const d=hit.distanceToSquared(eye)
        if(d<nearest){nearest=d;visible=cheek}
      }
      if(visible){n++;sx+=i;sy+=j}
    }
    assert(n>750,'missing or occluded lateral cheek')
    const dx=sx/n-x,dy=sy/n-y
    assert(Math.abs(dx)<7&&Math.abs(dy)<6,`ear offset ${dx},${dy}`)
    return [dx,dy].map(v=>Number(v.toFixed(1)))
  })
}

export function checkWingSlots(four,five,overview){
  const hit=new Vector3(),ray=new Ray()
  // Contact requires two oppositely facing indexed triangles. Reject
  // a sloping tip penetrating the neck even if a cross arm hides it.
  for(const parts of [four,five]){
    const fourth=parts===four,r=fourth?10.2255:9.638,x=r*(Math.SQRT2-1)
    const blocks=faces(parts[31]),arms=faces(parts[32])
    if(fourth)for(const camera of cameras){
      const errors=projectCheeks(blocks,arms,camera)
      console.log(overview?'overview':'detail','visible ear offsets (x,y) px',errors)
    }
    for(const sign of [-1,1]){
      function probe(t,d,y,faces,up){
        const X=sign<0?x-t:x+(t+d)*Math.SQRT1_2,Z=sign<0?r+d:r+(d-t)*Math.SQRT1_2
        ray.origin.set(X,y+up*.05,Z)
        ray.direction.set(0,-up,0)
        const touching=faces.some(tri=>tri.every(v=>Math.abs(v.y-y)<.00001)&&
          ray.intersectTriangle(...tri,true,hit))
        assert(touching,`missing ${up>0?'upper':'lower'} face at ${X},${y},${Z}`)
      }
      const offset=fourth?.086:0
      for(const [d,sole,bed] of fourth?[[.45,39.2,39.31],[.815,39.5765,39.698]]:[[.671,47.097,47.2118]]){
        probe(d+offset,d,sole,arms,1)
        probe(d+offset,d,sole,blocks,-1)
        // Either side of the cross member, under the diagonal alone.
        for(const shift of [-.10,.10]){
          probe(d+offset+shift,d+shift,bed,blocks,1)
          probe(d+offset+shift,d+shift,bed,arms,-1)
        }
      }
    }
  }
}
