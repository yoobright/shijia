import {fitLotus} from './lotus-geometry.js'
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
  const cover=m.userData.seat==='cover'
  if(cover){
    m.color.setRGB(.131,.126,.119)
    m.metalness=.38
    m.roughness=.816
  }
  m.customProgramCacheKey=()=> 'spire-iron'
  m.onBeforeCompile=shader=>{
    weatherField(shader)
    shader.uniforms.oxide={value:cover?[.20,.184,.158]:[.127,.081,.056]}
    shader.fragmentShader='uniform vec3 oxide;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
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
const tiles={34:'tile',36:'ridge',39:'cap',40:'cap2'}
const roofNames=new Set(Object.values(tiles))
const baseNames=new Set(['stone_rock6','black','ridge'])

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
  if(fitLotus(g,m))return true
  if(m===52||m?.name==='iron')return fitBowl(g,false)
  if(m===54||m?.name==='bronze')return fitBowl(g,true)
  const name=typeof m==='number'?tiles[m]:m?.name
  if(!roofNames.has(name)||fitted.has(g))return
  if(!g.boundingBox)g.computeBoundingBox()
  // Only the top roof. Exclude the L6 coping, which shares the ridge map.
  if(g.boundingBox.max.y<53.6||g.boundingBox.min.y>53.4)return
  fitted.add(g)
  const {position:p,normal:n,tangent:t}=g.attributes
  // Keep the sheathing at 53.291 m and the first measured slope break
  // untouched. The six hip profiles are already fitted in both GLBs.
  const slope=.193/(3.524-1.332)
  const roll=name==='cap'||name==='cap2'
  for(let i=0;i<p.count;i++){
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
    let r=(p.getZ(i)-p.getX(i))*q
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
        // The visible jambs are brick returns nearly flush with the drum.
        // Seat the projecting strips back into the brick face.
        const bed=1.40-.037*(y-53.17)
        r=bed+.009+(r-(y<54.19?1.419:1.4315))*.56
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
  return true
}

// The base stays in the overview. Only the adjacent roof slopes and
// ridges are replaced when a close view is streamed.
export function fitSpire(g,m){
  const lotus=seatSlope(g,m)
  const drum=baseNames.has(m.name)&&aperture(g,m.name)
  if(!drum&&!lotus)return m
  // Primitive-local materials keep the chains, door hardware, roof ridges
  // and the ground floor independent of the drum and the brick corbels.
  const copy=m.clone()
  if(drum)copy.userData.seat=m.name==='black'?'closure':'drum'
  else if(m.name==='iron')copy.userData.seat='corbel'
  else copy.userData.seat='cover'
  return copy
}
