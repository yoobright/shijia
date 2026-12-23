import {seatHip,courseUV} from './hip-seat.js'
import {weatherField} from './weather.js'

// The export assigns a tile roughness atlas even to unpainted iron. These
// fittings have no corresponding ceramic UVs. Drop that binding before the
// stream planner collects its map requests.
export function spireFinish(m){
  if(m.userData.surface!=='alloy')return
  m.metalnessMap=m.roughnessMap=null
  m.roughness=.71
  m.metalness*=.8
  if(m.name==='black')return
  m.customProgramCacheKey=()=> 'spire-iron'
  m.onBeforeCompile=shader=>{
    weatherField(shader)
    shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
      #include <map_fragment>
      vec3 p=vTowerPoint;
      float relief=0.;
      float weathering=0.;
      // The chain anchors start at 48.60 m. Lower iron hangers are sheltered.
      if(p.y>48.){
        vec2 q=p.xz+vec2(.44,-.76)*p.y;
        float casting=mottling(q*2.3);
        float pits=stain(q*41.);
        float run=stain(p.xz*14.6+p.y*vec2(.49,-.72));
        weathering=clamp(.46+.62*casting+.26*run+.27*pits,0.,1.);
        // The five rings at 304 mm centres shelter the collars below them.
        float ring=fract((p.y-58.802)/.304);
        float shade=1.-smoothstep(.02,.47,1.-ring);
        if(p.y>58.75 && p.y<60.286)relief=shade;
        vec3 iron=diffuseColor.rgb;
        vec3 oxide=vec3(.127,.081,.056);
        float grey=dot(iron,vec3(.27,.63,.10));
        vec3 base=mix(iron,grey*vec3(1.07,1.,.98),.36);
        diffuseColor.rgb=mix(base,oxide,weathering*.48)*(1.+.25*run+.21*casting+.095*pits);
        diffuseColor.rgb*=1.-.23*relief;
      }
    `).replace('#include <roughnessmap_fragment>',`
      #include <roughnessmap_fragment>
      roughnessFactor+=.16*weathering-.05*relief;
    `).replace('#include <lights_fragment_end>',`
      #include <lights_fragment_end>
      #if NUM_HEMI_LIGHTS > 0
        if(p.y>48.){
          // Broad, view-dependent sky reflection on the worn convex castings.
          vec3 eye=normalize(vViewPosition);
          vec3 ray=reflect(-eye,normal);
          float sky=smoothstep(-.43,.76,dot(ray,hemisphereLights[0].direction));
          float grazing=pow(1.-clamp(dot(normal,eye),0.,1.),3.);
          reflectedLight.indirectSpecular+=hemisphereLights[0].skyColor*
            (.002+.013*sky+.020*grazing)*(.96-.43*weathering)*(1.-.61*relief);
        }
      #endif
    `)
  }
}

// The same eight-sided brick base survives in both GLBs. It already has a
// single through-reveal in the south-west facet, visible left of the axis
// in the south orthophoto. Resolve it in that facet's own coordinate system.
// The orthophoto places the mouth around (680,427) at 1416 x 1888.
// Width and roof bedding are estimates checked against the aerial view.
const fitted=new WeakSet()
// The stream stores the original glTF material number even when the
// viewer is temporarily showing the neutral clay material.
const tiles={34:'tile',36:'ridge',39:'cap',40:'cap2',44:'ridge_lime44',45:'course',46:'trim_lime46',47:'cap2_ceramic47'}
const roofNames=new Set(Object.values(tiles))
const baseNames=new Set(['stone_rock6','black','ridge'])

// Distance along a fifth-roof hip, exported bed height, correction to
// the raised crest (metres). The last column is a photo fit to the south
// silhouette, checked against the aerial, not a change to the purlins.
// Use only stations present in both levels of detail.
const crest=[
  [1.442,53.680,-.054],[3.814,52.018,-.041],[6.129,50.644,0],
  [8.288,49.573,.058],[9.697,48.967,.066],[10.443,48.679,.056],
  [11.198,48.457,0],[12.653,48.153,0]
]
function finishHip(p,n,t,uv,i,name,k){
  const s=.38268343,c=.92387953
  const x=p.getX(i),y=p.getY(i),z=p.getZ(i)
  const d=x*s+z*c,w=x*c-z*s
  let j=1
  while(j<crest.length-1&&d>crest[j][0])j++
  const [a,h,l]=crest[j-1],[b,H,L]=crest[j]
  const f=(d-a)/(b-a)
  const high=y>h+(H-h)*f+.23
  if(name==='course')courseUV(uv,i,d,w,y-h-(H-h)*f-.086)
  // The lime bed and the narrow coping strip share one primitive.
  // Keep the splayed foot seated. Recess both fillets against the course
  // so that the ridge reads as a single rounded roll in grazing light.
  const bed=name==='ridge_lime44'&&!high
  const width=bed ? 1 : name==='trim_lime46' ? .87 : name==='ridge_lime44' ? .86 : .92
  // Draw the free end back along the existing slope. At 12.25 m it
  // still covers the chain eye and its shoe, centred at 12.10 m.
  const tuck=!bed&&d>11.199 ? .18 : 0
  const retreat=tuck*(d-11.198)
  const run=Math.max(0,3.524-d*c)
  const lift=(high?l+(L-l)*f:0)-k*run+.205*retreat
  const dy=(high?(L-l)/(b-a):0)+(run>0?k*c:0)+.205*tuck
  p.setXYZ(i,s*(d-retreat)+c*w*width,y+lift,c*(d-retreat)-s*w*width)
  // Inverse transpose for normals, forward shear for the tangent frame.
  if(n){
    const u=n.getX(i),v=n.getY(i),w=n.getZ(i)
    const along=(u*s+w*c-v*dy)/(1-tuck),across=(u*c-w*s)/width
    const r=Math.hypot(along,v,across)||1
    n.setXYZ(i,(along*s+across*c)/r,v/r,(along*c-across*s)/r)
  }
  if(t){
    const u=t.getX(i),v=t.getY(i),w=t.getZ(i)
    const along=u*s+w*c,across=(u*c-w*s)*width
    const up=v+dy*along,forward=along*(1-tuck)
    const r=Math.hypot(forward,up,across)||1
    t.setXYZ(i,(forward*s+across*c)/r,up/r,(forward*c-across*s)/r)
  }
}

// The south elevation and SW aerial put the bowl's belly about 7% wider
// than the export. Fit an 85 mm radial offset with zero value and slope
// at both mouths. The original casting stations are common to both LODs.
const belly=[56.750,56.990,57.246,57.520,57.750,57.985,58.234,58.454].map(y=>{
  const u=(y-56.605)/2.053
  return {y,dr:.085*16*u*u*(1-u)*(1-u),slope:.085*32*u*(1-u)*(1-2*u)/2.053}
})
function fitBowl(g,rib){
  if(fitted.has(g))return
  if(!g.boundingBox)g.computeBoundingBox()
  const {min,max}=g.boundingBox
  // Exclude the chains and lotus even where they overlap the vessel.
  if(min.y<56.5||min.y>56.7||max.y<58.5)return
  fitted.add(g)
  const {position:p,normal:n}=g.attributes
  for(let i=0;i<p.count;i++){
    const y=p.getY(i)
    if(y<56.72||y>58.48)continue
    const ring=belly.find(station=>Math.abs(y-station.y)<.022)
    if(!ring)continue
    const x=p.getX(i),z=p.getZ(i),r=Math.hypot(x,z)
    // Translate each cross section together. Scaling the entire mesh
    // would thicken the sixteen rods and pull the hoop edges apart.
    const angle=rib?Math.round(Math.atan2(z,x)*8/Math.PI)*Math.PI/8:0
    const a=rib?Math.cos(angle):x/r,b=rib?Math.sin(angle):z/r
    p.setXYZ(i,x+a*ring.dr,y,z+b*ring.dr)
    if(n){
      const radial=a*n.getX(i)+b*n.getZ(i)
      const across=(a*n.getZ(i)-b*n.getX(i))*(rib?1:r/(r+ring.dr))
      const up=n.getY(i)-ring.slope*radial
      const len=Math.hypot(radial,across,up)||1
      n.setXYZ(i,(a*radial-b*across)/len,up/len,(b*radial+a*across)/len)
    }
  }
  g.computeBoundingBox()
  g.computeBoundingSphere()
}

export function seatSlope(g,m){
  if(m===52||m?.name==='iron')return fitBowl(g,false)
  if(m===54||m?.name==='bronze')return fitBowl(g,true)
  seatHip(g,m)
  const name=typeof m==='number'?tiles[m]:m?.name
  if(!roofNames.has(name)||fitted.has(g))return
  if(!g.boundingBox)g.computeBoundingBox()
  // Only the top roof. Exclude the L6 coping, which shares the ridge map.
  if(g.boundingBox.max.y<53.6||g.boundingBox.min.y>53.4)return
  fitted.add(g)
  const {position:p,normal:n,tangent:t}=g.attributes
  // Keep the sheathing at 53.291 m and the first measured slope break
  // untouched. Thin the cover bedding near the base to expose more
  // of the opening. Apply that shear on the hip's axis, not across its width.
  const slope=.193/(3.524-1.332)
  const hip=name==='ridge_lime44'||name==='course'||name==='trim_lime46'||name==='cap2_ceramic47'
  const roll=name==='cap'||name==='cap2'
  for(let i=0;i<p.count;i++){
    if(hip){
      finishHip(p,n,t,g.attributes.uv,i,name,slope)
      continue
    }
    const run=3.524-p.getZ(i)
    if(run<=0||p.getY(i)<52.01||(name==='ridge'&&p.getY(i)<53.4))continue
    // Let the first cover tiles emerge from the bedding about 1.1 m
    // out from the plinth. The pan remains on its original fitted slope.
    const k=slope+(roll ? .085/(3.524-2.45) : 0)
    p.setY(i,p.getY(i)-k*run)
    if(n){
      const x=n.getX(i),y=n.getY(i),z=n.getZ(i)-k*y,r=Math.hypot(x,y,z)||1
      n.setXYZ(i,x/r,y/r,z/r)
    }
    if(t){
      const x=t.getX(i),z=t.getZ(i),y=t.getY(i)+k*z,r=Math.hypot(x,y,z)||1
      t.setXYZ(i,x/r,y/r,z/r)
    }
  }
  g.computeBoundingBox()
  g.computeBoundingSphere()
}

function aperture(g,kind){
  const {position:p,color:c,normal:n}=g.attributes
  if(!g.boundingBox)g.computeBoundingBox()
  const {min,max}=g.boundingBox
  if(min.y<53.16||max.y>54.35||max.y<54.17||fitted.has(g))return
  fitted.add(g)
  const q=Math.SQRT1_2
  for(let i=0;i<p.count;i++){
    let u=(p.getX(i)+p.getZ(i))*q,y=p.getY(i)
    const r=(p.getZ(i)-p.getX(i))*q
    const flank=Math.abs(u)
    let light=1
    if(kind==='stone_rock6'){
      // Deepen the shadow beneath the lotus plinth. The two returns
      // catch a small amount of ground light near their leading arris.
      light=y>54.24 ? .53 : y<53.3 ? .76 : 1
      if(r>1.1&&flank<.23){
        u*=1.32
        const reveal=Math.abs(n.getX(i)+n.getZ(i))*q
        if(reveal>.80||Math.abs(n.getY(i))>.9)light=r>1.29 ? .215 : .052
      }
      if(r>1.1&&Math.abs(y-54.18)<.005)y=54.212
      if(r>1.1&&Math.abs(y-53.57)<.005)y=53.478
    }else if(kind==='ridge'){
      if(r>1.28&&flank<.35){
        // Widen both jambs with the aperture, retaining their thickness.
        u+=Math.sign(u)*.069
        y+=y<53.7 ? -.114 : y>54.25 ? 0 : .032
        light=Math.abs(n.getX(i)+n.getZ(i))*q>.90 ? .23 : .83
      }else light=.73
    }else{
      // Existing dark inner closure prevents light leakage from behind.
      u*=1.32
      y+=y<53.7 ? -.094 : .032
      light=.25
    }
    p.setXYZ(i,(u-r)*q,y,(u+r)*q)
    if(c)c.setXYZ(i,c.getX(i)*light,c.getY(i)*light*.969,c.getZ(i)*light*.917)
  }
  g.computeBoundingBox()
  g.computeBoundingSphere()
}

// The base stays in the overview. Only the adjacent roof slopes and
// ridges are replaced when a close view is streamed.
export function fitSpire(g,m){
  seatSlope(g,m)
  if(baseNames.has(m.name))aperture(g,m.name)
}
