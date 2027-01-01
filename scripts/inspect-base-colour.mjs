// For a separate offline capture context only. Run before compiling any
// Three.js material. Keep normal coverage, procedural pigments, alpha and
// the sRGB output transform. Do not run this in the production viewer.
export function inspectBaseColour(T){
  for(const m of new Set([T.ShaderLib.standard,T.ShaderLib.physical,T.ShaderLib.basic])){
    if(!m.fragmentShader.includes('#include <opaque_fragment>'))throw Error('Unsupported Three.js shader')
    m.fragmentShader=m.fragmentShader.replace('#include <opaque_fragment>',
      'outgoingLight=diffuseColor.rgb;\n#include <opaque_fragment>')
      .replace('#include <tonemapping_fragment>','')
      .replace('#include <fog_fragment>','')
      .replace('#include <dithering_fragment>','')
  }
}
