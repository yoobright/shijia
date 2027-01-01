import {fitStay} from './stays.js'
import {fitIronwork} from './ironwork.js'
import {ironFinish} from './piercing.js'
import {fitLotus,mastSocket} from './lotus-geometry.js'
import {strapJoints} from './window-tie.js'
import {weatherField} from './weather.js'

// The export assigns a tile roughness atlas even to unpainted iron. These
// fittings have no corresponding ceramic UVs. Drop that binding before the
// stream planner collects its map requests.
export function spireFinish(m){
  if(m.userData.surface!=='alloy')return
  m.metalnessMap=m.roughnessMap=null
  m.roughness=m.userData.windowTie?.58:.71
  m.metalness*=.8
  const crown=m.userData.ironwork
  if(crown)ironFinish(m)
  else if(m.name==='black')return
  const cover=m.userData.seat==='cover'
  if(cover){
    m.color.setRGB(.131,.126,.119)
    m.metalness=.38
    m.roughness=.816
  }
  m.customProgramCacheKey=()=>crown?'spire-cutwork':'spire-iron'
  m.onBeforeCompile=shader=>{
    weatherField(shader)
    shader.uniforms.strapAge={value:!!m.userData.windowTie}
    shader.uniforms.oxide={value:cover?[.20,.184,.158]:[.127,.081,.056]}
    shader.fragmentShader='uniform bool strapAge;\nuniform vec3 oxide;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
      #include <map_fragment>
      vec3 p=vTowerPoint;
      bool sideStay=p.y>29.58 && p.y<30.80 && p.z>10.79 && abs(p.x)<1.86;
      float relief=0.;
      float weathering=0.;
      // The chain anchors start at 48.60 m. Lower iron hangers are sheltered.
      if(p.y>48.){
        vec2 q=p.xz+vec2(.44,-.76)*p.y;
        float casting=mottling(q*2.3);
        float pits,run;
        stains(q*41.,p.xz*14.6+p.y*vec2(.49,-.72),pits,run);
        weathering=clamp(.46+.62*casting+.26*run+.27*pits,0.,1.);
        ${crown?`
        // Cast iron exposed at the shoulder and upper edges catches more
        // sky. Preserve darker, rougher oxidation in the return faces.
        float flecks,scale;
        stains(q*191.,q*9.,flecks,scale);
        // The same drum reads warm on the sunny face and almost grey
        // against sky. Keep oxide in islands within a grey iron ground.
        float rust=smoothstep(.028,.43,.72*casting+.52*scale+.32*run+.44*pits);
        float lip=fract((p.y-58.802)/.304);
        float height=p.y>58.77?lip:fract((p.y-57.549)/.204);
        relief=smoothstep(.44,.73,height)*.33;
        vec3 iron=mix(vec3(.177,.158,.143),vec3(.227,.122,.064),rust);
        float rub=smoothstep(.09,.48,scale+.58*pits+.36*flecks);
        iron=mix(iron,vec3(.376,.32,.231),rub*.63);
        diffuseColor.rgb=iron*(1.+.34*scale+.23*run+.58*flecks+.20*pits);
        diffuseColor.rgb*=gl_FrontFacing?1.:.22;
        weathering=rust*(1.-.58*rub)-.58*rub;
        `:`
        vec3 iron=diffuseColor.rgb;
        float grey=dot(iron,vec3(.27,.63,.10));
        vec3 base=mix(iron,grey*vec3(1.07,1.,.98),.36);
        diffuseColor.rgb=mix(base,oxide,weathering*.48)*(1.+.25*run+.21*casting+.095*pits);
        `}
      }else if(sideStay){
        // Only the short side stays on the third southern plaque.
        // The top rods show a lighter, worn surface. The lower pair
        // is brown against the architrave, even in the reverse view.
        float upper=step(30.42,p.y);
        float rub=.33*stain(p.xy*33.+p.z*14.);
        vec3 metal=mix(vec3(.183,.121,.096),vec3(.181,.158,.133),upper);
        diffuseColor.rgb=mix(diffuseColor.rgb,metal*(1.+rub),.82);
        weathering=.79-.63*upper;
      }else if(strapAge){
        // Sheltered iron on the SE posts. Wear follows the lower rolled
        // edge. The narrow tension line has much less oxide-coloured paint.
        vec2 q=vec2(.70710678*(p.x-p.z)+.23*(p.x+p.z),p.y);
        float bloom,pits,scale;
        stains(q*vec2(11.,16.),q*91.,q*318.,bloom,pits,scale);
        float rise=p.y-(p.y>19.5?${strapJoints[1][0]}:${strapJoints[0][0]});
        float edge=smoothstep(.046,.072,abs(rise)+.011*bloom+.003*pits);
        float wear=smoothstep(.16,.68,.65*pits+.56*bloom+.31*scale+.32*edge);
        float line=step(.958,vColor.r);
        weathering=(1.-wear)*(.86-.46*line);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.332,.303,.292),.50*wear+.76*line*(1.-wear));
        diffuseColor.rgb*=(1.+.23*bloom+.17*scale+.16*pits)*(1.-.25*edge*(1.-line));
      }
    `).replace('#include <roughnessmap_fragment>',`
      #include <roughnessmap_fragment>
      roughnessFactor+=.16*weathering-.05*relief;
    `).replace('#include <metalnessmap_fragment>',`
      #include <metalnessmap_fragment>
      ${crown?'metalnessFactor-=.31*weathering;':''}
      // The oxide wash is a dielectric. Only the exposed iron retains
      // the stronger directional response, including the wire.
      if(strapAge)metalnessFactor*=1.-.90*weathering;
    `).replace('#include <lights_fragment_end>',`
      #include <lights_fragment_end>
      #if NUM_HEMI_LIGHTS > 0
        if(strapAge){
          vec3 view=normalize(vViewPosition);
          float rim=pow(1.-clamp(dot(view,normal),0.,1.),3.);
          float sky=smoothstep(-.21,.81,dot(reflect(-view,normal),hemisphereLights[0].direction));
          float mouth=smoothstep(.025,.67,vColor.r);
          reflectedLight.indirectSpecular+=hemisphereLights[0].skyColor*
            (.005+.018*sky+.037*rim)*(1.-.79*weathering);
          reflectedLight.indirectSpecular*=.11+.89*mouth;
        }else if(sideStay){
          vec3 ray=reflect(-normalize(vViewPosition),normal);
          float upper=smoothstep(-.38,.72,dot(ray,hemisphereLights[0].direction));
          reflectedLight.indirectSpecular+=hemisphereLights[0].skyColor*mix(.021,.006+.022*upper,step(30.42,p.y));
        }else if(p.y>48.){
          // Broad, view-dependent sky reflection on the worn convex castings.
          vec3 eye=normalize(vViewPosition);
          vec3 ray=reflect(-eye,normal);
          float sky=smoothstep(-.43,.76,dot(ray,hemisphereLights[0].direction));
          float grazing=pow(1.-clamp(dot(normal,eye),0.,1.),3.);
          reflectedLight.indirectSpecular+=hemisphereLights[0].skyColor*
            ${crown?'(gl_FrontFacing?.003+.055*sky+.033*grazing:.001)':'(.002+.013*sky+.020*grazing)'}*(.96-.43*weathering)*(1.-.61*relief);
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

export function seatSlope(g,m){
  if(fitStay(g,m))return
  if(fitLotus(g,m))return true
  if(fitIronwork(g,m))return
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
  const role=fitIronwork(g,m)
  if(role){
    const copy=m.clone()
    copy.userData.ironwork=role
    return copy
  }
  const drum=baseNames.has(m.name)&&aperture(g,m.name)
  if(drum&&m.name==='ridge')mastSocket(g)
  if(!drum&&!lotus)return m
  // Primitive-local materials keep the chains, door hardware, roof ridges
  // and the ground floor independent of the drum and the brick corbels.
  const copy=m.clone()
  if(drum)copy.userData.seat=m.name==='black'?'closure':'drum'
  else if(m.name==='iron')copy.userData.seat='corbel'
  else copy.userData.seat='cover'
  return copy
}
