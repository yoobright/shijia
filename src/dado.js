import {weatherField} from './weather.js'

// Only the exterior face of the first-storey skirt. The inner hall shares
// the brick sheet and the coping shares its stone with several steles.
export function dadoFinish(m){
  if(!m.map||!m.normalMap||!m.vertexColors)return
  if(m.name==='stone_rock6'){
    m.customProgramCacheKey=()=> 'dado-coping'
    m.onBeforeCompile=shader=>{
      // A vertex tint on the two sides of this rim used to interpolate
      // across the full 2.7 m return. Limit it to the exposed arris.
      weatherField(shader)
      shader.fragmentShader=shader.fragmentShader.replace('#include <color_fragment>',`
        #include <color_fragment>
        float lipDepth=abs(vLocalPoint.z-12.7593);
        float bandHeight=vLocalPoint.y-4.415;
        float salt=stain(vTowerPoint.xz*22.+bandHeight*vec2(39.,-16.));
        float band=(1.-smoothstep(.04,.045,abs(bandHeight)))*
          (1.-smoothstep(.009,.086,lipDepth+.011*salt));
        float edge=band*smoothstep(.015,.04,abs(bandHeight)+.006*salt);
        diffuseColor.rgb*=mix(vec3(1.),vec3(.35,.30,.28)*(1.+.19*salt+.23*edge),band);
      `).replace('#include <roughnessmap_fragment>',`
        #include <roughnessmap_fragment>
        roughnessFactor=mix(roughnessFactor,clamp(roughnessFactor+.09*salt-.064,.56,1.),edge);
      `)
    }
    return
  }
  if(m.name!=='stone2_brick19'||!m.roughnessMap||!m.metalnessMap)return
  m.customProgramCacheKey=()=> 'brick-skirt'
  m.onBeforeCompile=shader=>{
    weatherField(shader)
    const vary='varying vec2 vSkirt;\n'
    // The source sheet has four bricks across, fourteen courses down.
    // Register the four visible courses at the north portal independently
    // of the finer neighbouring work. UVs on the reveals are retained.
    shader.vertexShader=vary+shader.vertexShader.replace('#include <project_vertex>',`
      #include <project_vertex>
      vSkirt=vec2(0.);
      if(position.z>12.73&&normal.z>.99){
        float gate=step(12.70,-vTowerPoint.z);
        vSkirt=vec2(1.,gate);
        vec2 brick=vec2(position.x/mix(1.56,2.32,gate),
          (4.375-position.y)*mix(7.,4.,gate)/(.74*14.));
        vMapUv=brick;
        vNormalMapUv=brick;
        vRoughnessMapUv=brick;
        vMetalnessMapUv=brick;
      }
    `)
    shader.fragmentShader=vary+shader.fragmentShader.replace('#include <map_fragment>',`
      #include <map_fragment>
      if(vSkirt.x>.5){
        float gate=vSkirt.y;
        float h=vLocalPoint.y-3.635;
        vec2 p=vec2(vLocalPoint.x,h);
        float flake=stain(p*26.+vTowerPoint.xz);
        float salts=mottling(p*vec2(1.32,4.3)+vTowerPoint.xz*.3);
        float dry=smoothstep(.02,.31,h+.095*salts+.047*flake);
        vec2 grid=vMapUv*vec2(4.,14.);
        vec2 fw=fwidth(grid);
        grid+=vec2(.049,.115)*flake+.045*salts;
        grid.x+=.5*mod(floor(grid.y),2.);
        vec2 seam=abs(fract(grid+.5)-.5);
        vec2 fade=1.-smoothstep(vec2(.08),vec2(.55),fw);
        vec2 joint=(1.-smoothstep(vec2(.009,.03),vec2(.054,.135),seam))*fade;
        // Exclude the stagger change at the horizontal bed. Previously
        // the vertical grout jumped by half a brick in a single fragment.
        float mortar=gate*mix(joint.x,joint.y,smoothstep(.0,.5,joint.y));
        vec3 clay=diffuseColor.rgb*vec3(2.23,1.97,1.77);
        clay*=1.+.20*gate+.40*salts+.16*flake;
        clay+=vec3(.036,.030,.025)*smoothstep(-.06,.50,salts+.35*flake)*dry;
        clay=mix(clay,vec3(.106,.058,.048)*(1.+.45*salts),mortar*(.74+.32*flake));
        // Dark recesses at the foot of the north wall, visible in both
        // north and oblique views. Fade below a couple of screen pixels.
        vec2 d=abs(vec2(abs(p.x)-3.82,h-.093))-vec2(.12,.086);
        float edge=max(d.x,d.y)+flake*.016;
        float pixel=max(fwidth(p.x),fwidth(h));
        float vent=(1.-smoothstep(-.01,.012+pixel,edge))*gate*(1.-smoothstep(.06,.16,pixel));
        diffuseColor.rgb=clay*mix(.67,1.,dry)*(1.-.92*vent);
      }
    `)
  }
}
