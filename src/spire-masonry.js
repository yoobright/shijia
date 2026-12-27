import {weatherField} from './weather.js'

// The southwest opening has a recessed timber closure, visible in the
// two 2013 photographs. Work in the facet's own horizontal direction.
const closure=`
  vec3 p=vLocalPoint;
  float u=dot(p.xz,vec2(.70710678));
  float h=p.y-53.48;
  float rail=1.-smoothstep(.027,.034,abs(h-.365));
  float head=smoothstep(.47,.49,h);
  vec2 cut=vec2(u,h);
  float plank=(max(head,rail)>.5?h:u)/.119;
  float pixel=length(fwidth(cut));
  float gap=1.-smoothstep(.002,.006+pixel,.119*abs(fract(plank+.5)-.5));
  float grain=mix(stain(cut*vec2(166.,6.)),stain(cut*vec2(7.,92.)),max(rail,head));
  float crack=1.-smoothstep(.002,.014+pixel,abs(h-.331));
  float timber=(1.+.48*grain+.37*stain(15.*cut)+.23*rail)*(1.-.72*gap)*(1.-.72*crack);
  timber*=1.-.82*smoothstep(.41,.58,h);
  diffuseColor.rgb=vec3(.32,.245,.177)*timber;
`

// An angular chart wraps all eight facets and follows the offset upper
// ring. Each sector ends on an arris. Only the small caps project beyond
// the corbels. Brick counts estimate the visible joints, not a survey.
const brick=`
  vec3 p=vLocalPoint;
  float scale=length(fwidth(p));
  float detail=1.-smoothstep(.008,.073,scale);
  float upper=step(55.55,p.y);
  float drum=1.-step(54.3399,p.y);
  float bearing=atan(p.x,p.z)*1.27323954-.5*upper;
  float side=floor(bearing+.5);
  float along=tan((bearing-side)*.785398163)*1.20710678;
  float u=along+side;
  float z=p.y-54.34;
  vec2 uv=vec2(u,z);
  vec2 pores=p.xz+z*vec2(.63,-.83);
  float speck=stain(pores*117.);
  float chip=stain(pores*47.);
  float patina=mottling(pores*3.7);
  float stainLine=stain(p.xz*15.4+vec2(.87,-.75)*z);
  float course=mix(mix(z*(11./1.16),(z-1.21)*(6./.66),upper),z*(18./1.17),drum);
  // Vary the bedding at a much lower frequency than the broken edges.
  course+=.055*chip+.037*speck+.068*patina+.16*upper*stainLine;
  float row=floor(course);
  float unit=mix(3.,4.,drum);
  float bay=u*unit+.50*mod(row,2.)+.16+.065*chip+.03*speck+.14*sin(7.385*row);
  vec2 offset=fract(vec2(bay,course)+.5)-.5;
  float breadth=mix(.34,.28,drum);
  float stepY=mix(mix(1.16/11.,.11,upper),.065,drum);
  vec2 edges=abs(offset)*vec2(breadth,stepY);
  float w=min(edges.x,edges.y);
  float decay=smoothstep(.09,.47,.66*chip+.52*speck+.53*patina);
  float bevel=1.-smoothstep(.003,.014+.009*decay,w);
  float joint=(1.-smoothstep(.001,.006+.007*decay,w))*detail;
  float block=stain(vec2(mod(floor(bay),unit*8.),row)+35.);
  float soot=smoothstep(.22,.86,z+.17*patina)+.55*upper;
  vec3 fired=mix(vec3(.287,.253,.211),vec3(.55,.391,.235),drum);
  vec3 mineral=mix(vec3(.211,.195,.164),vec3(.645,.552,.421),drum);
  vec3 mortar=mix(vec3(.064,.055,.047),vec3(.76,.71,.59),drum);
  vec3 clay=mix(fired,mineral,clamp(.41+.84*block-.54*patina-.27*stainLine,0.,1.));
  clay*=1.+mix(.75,.37,drum)*block+.32*patina-.19*soot+.15*bevel*detail;
  float salts=smoothstep(.26,.62,.74*speck+.45*patina+.53*chip+.25*bevel);
  clay=mix(clay,mortar*(1.+.25*chip+.44*patina),joint*.84);
  clay+=vec3(.173,.166,.149)*salts*detail;
  float worn=smoothstep(-.29,.23,stainLine+.54*chip+.28*block);
  clay+=vec3(.066,.060,.049)*worn*(1.-drum)*bevel;
  clay*=1.+.20*stainLine+.21*speck+.163*chip;
  // Keep the sheltered brick immediately beneath each lip darker.
  float lip=1.-smoothstep(.003,.036,min(abs(z-1.16),abs(z-1.87)));
  clay*=1.-.26*lip;
  stoneHeight=detail*(.00072*speck+.0011*chip-.0026*bevel-.0013*joint);
  stoneRough=.865+.085*decay+.038*chip-.039*stainLine;
  diffuseColor.rgb=clay;
`

// Small, metric relief. Derive it on the real sloped faces rather than
// using the tangents of the former metal surface or the ridge atlas.
const relief=`
  vec3 dx=-dFdx(vViewPosition),dy=-dFdy(vViewPosition);
  vec3 tx=cross(dy,normal),ty=cross(normal,dx);
  float det=dot(dx,tx);
  vec3 grad=sign(det)*(dFdx(stoneHeight)*tx+dFdy(stoneHeight)*ty)/max(1e-12,abs(det));
  normal=normalize(normal-grad*min(1.,.43/max(1e-7,length(grad))));
`

export function masonryFinish(m){
  const closurePanel=m.userData.seat==='closure'
  m.map=m.normalMap=m.metalnessMap=m.roughnessMap=null
  m.metalness=0
  m.roughness=.9
  m.customProgramCacheKey=()=> 'spire-seat'
  m.onBeforeCompile=shader=>{
    weatherField(shader)
    // Only the corbel reaches the iron cup at 56.25 m. Drum and corbel
    // share the same masonry chart, while the shutter skips its samples.
    shader.uniforms.closurePanel={value:closurePanel}
    shader.fragmentShader='uniform bool closurePanel;\n'+shader.fragmentShader
      .replace('#include <map_fragment>',`
        float stoneHeight=0.,stoneRough=roughness,cup=0.;
        if(closurePanel){
          ${closure}
        }else{
          ${brick}
          cup=step(56.2501,p.y);
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.067,.045,.031)*(1.+.49*patina+.16*speck),cup);
          stoneHeight*=1.-cup;
        }
      `).replace('#include <roughnessmap_fragment>',`
        float roughnessFactor=mix(stoneRough,.69,cup);
      `).replace('#include <metalnessmap_fragment>',`
        float metalnessFactor=.56*cup;
      `).replace('#include <normal_fragment_maps>',`
        if(!closurePanel){
          ${relief}
        }
      `)
  }
}
