// Distances are in the local frame of a single balcony face. Each tier
// gives the rail crown, post offset, corner and deck height in metres.
// Sample contact only on the receiving piece. The sun keeps its own shadows.
const inputs='varying vec4 vRail;\nvarying vec2 vRailEnds;\n'
export function railFinish(material){
  if(material.userData.surface!=='balustrade'||!material.map)return
  material.customProgramCacheKey=()=> 'balustrade-joints'
  material.onBeforeCompile=shader=>{
    shader.vertexShader=inputs+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      vec4 course = position.y<23. ? vec4(19.405,2.135,5.14453,18.375)
        : position.y<32. ? vec4(28.148,1.9475,4.98506,27.128)
        : position.y<40. ? vec4(36.879,1.8975,4.76139,35.869)
        : vec4(44.690,1.851,4.51079,43.690);
      vRail=vec4(position.x,course.x-position.y,position.y-course.w,course.y);
      vRailEnds=vec2(course.z,uv.y*2304.);
    `)
    shader.fragmentShader=inputs+shader.fragmentShader.replace('#include <lights_fragment_end>',`
      #include <lights_fragment_end>
      float x=abs(vRail.x), below=vRail.y, above=vRail.z;
      float shortPost=min(x,abs(x-vRail.w));
      float corner=vRailEnds.x-x;
      float woodBand=vRailEnds.y;
      float contact=1.;
      if(woodBand<480.) {
        // Screens sit behind the uprights and between the two face rails.
        float lateral=min(shortPost-.0695,corner-.110);
        float vertical=min(below-.557,above-.105);
        contact*=mix(.51,1.,smoothstep(-.005,.048,lateral));
        contact*=mix(.62,1.,smoothstep(-.003,.033,vertical));
      } else if(woodBand<928.) {
        float rest=1.-smoothstep(.063,.126,shortPost);
        contact*=1.-.42*rest*smoothstep(.057,.116,below);
        contact*=mix(.48,1.,smoothstep(.10,.161,corner));
      } else if(woodBand<1232.) {
        float root=1.-smoothstep(.068,.132,shortPost);
        contact*=1.-.33*root*(1.-smoothstep(.0,.048,abs(below-.445)));
        contact*=mix(.55,1.,smoothstep(.10,.15,corner));
        if(below<.211)contact*=mix(.64,1.,smoothstep(.105,.17,below));
      } else if(woodBand<1584. && corner>.18) {
        float gap=below<.445?min(below-.185,.354-below):min(below-.557,above-.105);
        contact*=mix(.50,1.,smoothstep(-.003,.032,gap));
      }
      reflectedLight.indirectDiffuse*=contact;
      reflectedLight.indirectSpecular*=contact;
    `)
  }
}
