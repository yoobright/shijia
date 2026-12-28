import {courses,porchWall,pitchOf} from './infill-geometry.js'
import {weatherField} from './weather.js'
const halfWidth=(porchWall.r+porchWall.front)*(Math.SQRT2-1)
import {SRGBColorSpace,Texture} from 'three'

// A separate detail slot leaves the painted atlas and its UV swaps intact.
// An empty Three texture binds the transparent placeholder in the overview.
export const eastPaint={value:new Texture()}
eastPaint.value.flipY=false
eastPaint.value.colorSpace=SRGBColorSpace
eastPaint.value.anisotropy=4
export const eastURL='assets/murals/east-porch.webp?v=1'

// Project the distance to the timber lips before the atlas UVs change
// between the overview and the close-up. On the painted front the last
// component measures height from the plate, independent of atlas layout.
const limeFaces=courses.map(level=>{
  const {base,h,cap,reveal,n}=level
  const pitch=pitchOf(level)
  return `
    if(normal.z>.98 && position.y>${base-.005} && position.y<${base+h+.005}){
      vInfill.w=position.y-${base};
    }else if(normal.z>.98 && position.y>${base+h+.005} && position.y<${(base+cap).toFixed(5)}){
      vInfill=vec4((${base+h}-position.y)/${pitch},${reveal/pitch},${n}.,
                   dot(face.xz,vec2(.67,1.)));
    }`
}).join('')

export function infillFinish(m){
  if(m.userData.surface!=='mural'||!m.map)return
  m.customProgramCacheKey=()=> 'infill-paint'
  m.onBeforeCompile=shader=>{
    weatherField(shader)
    shader.uniforms.eastPaint=eastPaint
    const vary='varying vec4 vInfill;\n'
    shader.vertexShader=vary+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      vec3 face=normal;
      #ifdef USE_INSTANCING
        face=mat3(instanceMatrix)*face;
      #endif
      face=mat3(modelMatrix)*face;
      // Six openings registered in the east photograph only. Use the
      // actual outward normal so instance compaction cannot move them.
      bool east=normal.z>.98 && face.x>.98 &&
                position.z>14.89 && position.y<8.7;
      // The east detail has transparent margins outside the visible
      // paint (rows 24–86 of 95). Fit the motif inside the exposed field.
      bool turn=normal.z>.98 && face.x>.70 &&
                face.z>.70 && position.z>14.89 && position.y<8.7;
      bool beam=position.y>46. && face.x>.98;
      vInfill=vec4((.5+position.x/${2*halfWidth}),
                   .263+.63*(${porchWall.base+porchWall.h}-position.y)/${porchWall.h},east?1.:turn?-1.:beam?.25:0.,-1.);
      ${limeFaces}
    `)
    shader.fragmentShader=vary+'uniform sampler2D eastPaint;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
      #include <map_fragment>
      float infillRough=0.;
      if(vInfill.z>1.5){
        // Sheltered plaster darkens under the beam. Powder collects
        // along the lower arris. Neither follows the camera or the sun.
        // The octant changes the phase, never the grain scale. Projecting
        // every run along the same diagonal stretched the SE and NW marks.
        vec2 p=vec2(vLocalPoint.x+9.3*vInfill.w,vLocalPoint.y);
        float plasterWear,grit,fines;
        stains(p*vec2(6.,12.),p*59.,p*219.,plasterWear,grit,fines);
        float d=fract(vInfill.x)/vInfill.y;
        float fineEdge=1.-smoothstep(.22,.74,fwidth(vInfill.x)/vInfill.y);
        float edge=d+.11*plasterWear+.09*grit+.065*fines;
        float contact=.39+.61*smoothstep(.0,.58,edge);
        contact*=1.-.36*smoothstep(.79,1.,edge);
        contact=mix(.75,contact,fineEdge);
        float dust=smoothstep(.60,.93,edge)*smoothstep(-.23,.38,plasterWear+.6*grit)*fineEdge;
        vec3 lime=diffuseColor.rgb*vec3(.97,1.,1.08);
        lime*=.84+.44*plasterWear+.33*grit+.49*fines;
        // Ochre shows through the patchy red wash. The sheltered top
        // opening retains more than the chalky base. Keep the field
        // in building space even while the visible instances change.
        float sheltered=1.-step(1.,vInfill.x+vInfill.z);
        float bloom=stain(p*vec2(1.82,4.7));
        float survival=bloom+.51*plasterWear+.39*grit+.24*fines;
        float trace=smoothstep(-.37,.25,survival+.13*sheltered);
        // B3/C3: red between the blocks on the south return. At E3,
        // facing southwest, much less survives. Wing4 is subdued umber.
        // Beam/E5: pale earth behind the top course of bearing blocks.
        float south=smoothstep(.24,.98,vInfill.w);
        float pigment=vLocalPoint.y<11.?.43+.41*sheltered:
                      vLocalPoint.y<16.?.40+.35*sheltered:
                      vLocalPoint.y<25.?.81+.11*sheltered:
                      vLocalPoint.y<34.?.38+.48*south:
                      vLocalPoint.y<42.?.22+.16*sheltered:.13;
        float red=pigment*(.16+.84*trace);
        float upper=step(29.,vLocalPoint.y);
        vec3 ground=lime*mix(vec3(.82),vec3(.65,.53,.44),upper);
        vec3 redEarth=lime*vec3(1.22,.32,.33)+vec3(.092,.006,.003);
        vec3 worn=mix(ground,redEarth,red);
        diffuseColor.rgb=contact*(worn+dust*vec3(.069,.063,.055));
        // A thin surviving wash reflects more tightly than friable lime.
        // The same noise drives the chalk and broken, matte dust rim.
        infillRough=.035+.051*grit+.12*dust-.146*red*(1.-dust);
      }else if(vInfill.z>.5){
        vec4 motif=texture2D(eastPaint,vInfill.xy);
        vec3 paint=max(vec3(.06),1.24*motif.rgb-.066);
        diffuseColor.rgb=mix(diffuseColor.rgb,diffuse*paint,.98*motif.a);
      }else if(vInfill.z<-.5 && vInfill.x<.16){
        // The return has a faint ochre curl. Bring up the surviving
        // pigment from this bay without reflecting the south motif.
        float faded=1.-smoothstep(.09,.16,vInfill.x);
        vec3 ink=diffuse*max(vec3(.065),2.16*sampledDiffuseColor.rgb-.41);
        diffuseColor.rgb=mix(diffuseColor.rgb,ink,faded);
      }
      // Weather the original paint in place. The worn pale base at beam
      // (east, fifth storey) and porch contrasts with the darker ground
      // visible on e1/b2. Keep the dark contours of the motifs intact.
      if(vInfill.z<1.5 && vInfill.w>-.01){
        float rise=vInfill.w;
        float grain=stain(vec2(vLocalPoint.x+.17*vTowerPoint.z,vLocalPoint.y)*vec2(29.,71.));
        float chalk=smoothstep(-.27,.33,grain+.12*sampledDiffuseColor.g);
        float sill=(1.-smoothstep(.005,.049,rise+.018*grain))*chalk;
        float faded=vLocalPoint.y<10.?.59:vInfill.z>.12?.86:.12;
        float intact=step(11.,vLocalPoint.y)*(1.-step(25.,vLocalPoint.y));
        vec3 base=diffuseColor.rgb;
        vec3 powder=vec3(.24,.222,.194)*(.4+.6*chalk);
        diffuseColor.rgb=base*(1.-.12*intact)+
          powder*(.22*faded+.18*sill)*smoothstep(.014,.12,base.g);
        infillRough=.085*faded*chalk+.105*sill-.025*intact;
      }
    `).replace('#include <roughnessmap_fragment>',`
      #include <roughnessmap_fragment>
      roughnessFactor+=infillRough;
    `)
  }
}
