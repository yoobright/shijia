import assert from 'node:assert/strict'
import {Ray,Vector3} from 'three'

// Fixed Y-up cameras. Coordinates and crop origins are documented in
// README. Use the visible part of each cheek, not a hidden vertex or the
// centre of the dou. No re-registration between mesh revisions.
const cameras=[
  {id:'wing4',shift:[0,0],limit:.75,area:950,width:[38,49],
    eye:[36.675502,1.360388,86.565975],principal:[-974,1149],f:30658.55167,
    right:[.89740703,.01791564,-.44083971],up:[.16295378,.91506934,.36890942],
    targets:[[566,658],[1004,653]]},
  {id:'wing4b',shift:[0,6],limit:3.5,area:750,width:[31,46],
    eye:[30.794112,1.968659,105.300123],principal:[316,1639],f:31256.99296,
    right:[.96109851,-.00419648,-.27617393],up:[.09074502,.94917803,.30137419],
    targets:[[310,291],[682,307]]},
  {id:'wing4s',shift:[16,11],limit:3.75,area:220,width:[14,25],
    eye:[0.9931766915984283,2.294611643771189,188.2564851588645],principal:[-384,-126],f:30713.491012506227,
    right:[0.9997990851369493,0.019610253069031868,-0.004150582355250348],up:[-0.01824792407202137,0.9761395702124117,0.21637595229736115],
    targets:[[358,271],[553,294]]},
  {id:'wing4f',shift:[6,-11],limit:3,area:625,width:[30,45],
    eye:[48.11369951176357,1.748,105.27400002513309],principal:[1506,-366],f:30420.255,
    right:[0.9241168988424928,0.00566976330969812,-0.3820678095021169],up:[0.1321212886834765,0.9334756144157434,0.33341751958733007],
    targets:[[234,239],[582,242]]}
]

function faces(g,count=g.index.count){
  const p=g.attributes.position,ix=g.index.array
  const v=Array.from({length:p.count},(_,i)=>new Vector3().fromBufferAttribute(p,i))
  const triangles=[]
  for(let i=0;i<count;i+=3)triangles.push([v[ix[i]],v[ix[i+1]],v[ix[i+2]]])
  return triangles
}

function projectCheeks(blocks,arms,camera,seated=false){
  const eye=new Vector3(...camera.eye),r=new Vector3(...camera.right),u=new Vector3(...camera.up)
  const forward=u.clone().cross(r)
  const triangles=blocks.concat(arms).map((tri,i)=>{
    const cheek=seated?i<blocks.length:Math.abs(Math.max(...tri.map(v=>v.y))-39.3925)<.00001
    const xy=tri.map(v=>{
      const d=v.clone().sub(eye),k=camera.f/d.dot(forward)
      return [camera.principal[0]+k*d.dot(r),camera.principal[1]-k*d.dot(u)]
    })
    return {tri,cheek,xy}
  })
  const hit=new Vector3(),ray=new Ray(eye)
  return camera.targets.map(([x,y])=>{
    const local=triangles.filter(({xy})=>![1,-1].some(sign=>
      xy.every(([a])=>sign*(a-x)>57)||xy.every(([,b])=>sign*(b-y)>42)))
    let n=0,sx=0,sy=0
    const widths=new Map()
    for(let i=x-57;i<=x+57;i++)for(let j=y-42;j<=y+42;j++){
      ray.direction.copy(forward).multiplyScalar(camera.f)
        .addScaledVector(r,i-camera.principal[0]).addScaledVector(u,camera.principal[1]-j).normalize()
      let nearest=Infinity,visible=false
      for(const {tri,cheek} of local){
        if(!ray.intersectTriangle(...tri,seated,hit))continue
        const d=hit.distanceToSquared(eye)
        if(d<nearest){
          nearest=d
          // Several cut triangles continue down the collar. Include
          // only the part projecting above the seated cross arm.
          visible=cheek&&(!seated||hit.y>39.32001&&hit.y<=39.39251)
        }
      }
      if(visible){
        n++;sx+=i;sy+=j
        if(seated)widths.set(j,(widths.get(j)||0)+1)
      }
    }
    assert(n>camera.area, camera.id+' missing or occluded lateral cheek')
    const dx=sx/n-x,dy=sy/n-y
    // Fixed translations from adjacent timber controls only. Report the
    // unadjusted residuals as well, especially the oblique camera.
    const xerr=dx+camera.shift[0],yerr=dy+camera.shift[1]
    assert(Math.abs(xerr)<8 && Math.abs(yerr)<camera.limit,
      `${camera.id} cheek at ${x},${y} offset ${xerr},${yerr}`)
    if(seated){
      const w=[...widths.values()].sort((a,b)=>a-b)
      const extent=w[Math.floor(w.length*.5)]
      // Count visible pixels per row, without the gaps between
      // separate patches. The three clear views have photographic
      // widths 34/45, 16/23 and 33/43 px. Exclude a thin sliver
      // with a centred outline or a widened, obstructing cheek.
      const [low,high]=camera.width
      assert(extent>=low&&extent<=high, camera.id+' exposed cheek width '+extent)
      return [n,extent,...[dx,dy,xerr,yerr].map(v=>Number(v.toFixed(1)))]
    }
    return [dx,dy,xerr,yerr].map(v=>Number(v.toFixed(1)))
  })
}

export function checkInstalledEars(blocks,arms,high){
  assert(blocks?.length&&arms?.length)
  for(const view of cameras){
    const result=projectCheeks(blocks,arms,view,true)
    console.log(high?'detail':'overview',view.id,'assembled ear [area, width, raw x,y, registered x,y]',result)
  }
}

export {faces as installedFaces}

export function checkWingSlots(four,five,overview){
  const hit=new Vector3(),ray=new Ray()
  // Contact requires two oppositely facing indexed triangles. Reject
  // a sloping tip penetrating the neck even if a cross arm hides it.
  for(const parts of [four,five]){
    const fourth=parts===four,r=fourth?10.2255:9.638,x=r*(Math.SQRT2-1)
    const blocks=faces(parts[31]),arms=faces(parts[32])
    if(fourth)for(const camera of cameras){
      const errors=projectCheeks(blocks,arms,camera)
      console.log(overview?'overview':'detail',camera.id,'ear offsets [raw x,y, registered x,y] px',errors)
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
      for(const [d,sole,bed] of fourth?[[.45,39.210,39.320],[.815,39.575,39.685]]:[[.671,47.097,47.2118]]){
        const offset=fourth?(d>.5?0:.06):0
        // Each fourth-floor oblique has 255 mm of timber under the
        // 110 mm spacer. Check its actual underside as well as the seat.
        if(fourth)probe(d-.22+(d>.5?offset:0),d-.22,sole-.255,arms,-1)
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
