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
