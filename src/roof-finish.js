import {weatherField} from './weather.js'

// Six local roof slopes. The values are the back and front Z limits of the
// existing pans, in model metres. No modification to the measured lift.
const slope=`
  vec2 limits=p.y<13.?vec2(11.730,18.012):p.y<19.?vec2(11.369,15.673):
      p.y<28.?vec2(10.883,14.899):p.y<37.?vec2(10.378,14.015):
      p.y<45.?vec2(9.832,13.188):vec2(1.332,12.548);
  float run=p.z-limits.x;
  float toLip=limits.y-p.z;
`

function tiles(m,roll){
  // The same set of 5 x 7 tiles is repeated along an entire slope. Retain
  // the overlaps, fine clay and normal information. Reduce only the wide
  // colour jumps within that tile sheet, then allow runs to weather together.
  m.customProgramCacheKey=()=> 'roof-tiles'
  m.onBeforeCompile=shader=>{
    // Pan and cover tiles use one program and vary only in tone.
    shader.uniforms.tileBase={value:roll?[.325,.322,.305]:[.220,.221,.214]}
    shader.uniforms.tileGain={value:roll?[1.045,.78]:[.95,1.32]}
    weatherField(shader)
    // Average the cross-section of a cylinder only as its two sides
    // cease to resolve. Preserve the slope, hip lift and the front edges.
    const axis='varying vec3 vAcross;\n'
    shader.vertexShader=axis+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      vec3 axis=vec3(1.,0.,0.);
      #ifdef USE_INSTANCING
        axis=mat3(instanceMatrix)*axis;
      #endif
      vAcross=normalize(normalMatrix*axis);
    `)
    shader.fragmentShader=axis+'uniform vec3 tileBase;\nuniform vec2 tileGain;\n'+shader.fragmentShader
    shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
      #include <map_fragment>
      vec3 p=vLocalPoint;
      ${slope}
      vec2 q=vTowerPoint.xz;
      // The centreline of a run is parallel to local Z. A radial seed
      // would bend the stains towards the hips on the long upper slope.
      vec2 bay=vec2(dot(q,p.xz),dot(q,vec2(p.z,-p.x)))/dot(p.xz,p.xz);
      float slopeSeed=dot(bay,vec2(5.8,7.1))+limits.x*6.;
      float patina=mottling(q*.70+limits.x);
      float rain=stain(vec2(p.x*2.6,run*.30+slopeSeed));
      float runoff=stain(vec2(p.x*9.15,run*.29+slopeSeed));
      float wear=.42*patina+.42*rain+.23*runoff;
      // A broad darker rain band is visible above the lip of the
      // porch roof, particularly on the west and north photographs.
      float apron=1.-smoothstep(.7,2.45,toLip+.54*rain+.44*patina);
      float damp=apron*(p.y<13. ? .24 : .093);
      float waterline=1.-smoothstep(.04,.95,toLip+.26*patina);
      float root=1.-smoothstep(.0,.84,run+.22*rain);
      // Divide out perspective before taking derivatives. This footprint
      // stays continuous from the crown to the steep sides of a roll.
      float pixel=abs(dFdx(vViewPosition.x*gl_FragCoord.w))/gl_FragCoord.w;
      vec3 eye=isOrthographic ? vec3(0.,0.,1.) : normalize(vViewPosition);
      float lateral=dot(eye,vAcross);
      float footprint=pixel*inversesqrt(max(.035,1.-lateral*lateral));
      float farView=smoothstep(.039,.115,footprint);
      float lod=log2(float(textureSize(map,0).x)/38.);
      vec3 tileTone=textureLod(map,vMapUv,max(0.,lod)).rgb;
      vec3 meanTile=tileBase;
      vec3 residual=sampledDiffuseColor.rgb-tileTone;
      vec3 clay=mix(sampledDiffuseColor.rgb,meanTile+residual,.65);
      clay=mix(clay,meanTile,.54*farView);
      clay*=vec3(1.058,1.054,1.018)+vec3(1.06,.99,.82)*wear;
      clay*=1.-.085*waterline-.09*root-damp;
      clay*=1.+.11*(1.-smoothstep(.45,1.72,run+.19*rain));
      float crest=smoothstep(.04,.58,run)*(1.-smoothstep(.02,.17,toLip));
      clay*=1.+.32*crest;
      // At less than three samples per tile the roll and valley converge
      // towards a common value rather than becoming alternating bright dots.
      clay*=mix(tileGain.x,tileGain.y,farView);
      // Storeys one to four: the lit rolls separate from the channels
      // in both the aerial and the south plate. Suppress the contrast
      // when the projected width falls below three samples per tile.
      if(p.y>13.&&p.y<45.){
        float relief=tileGain.x>1. ? .18 : -.044;
        clay*=1.+relief*(1.-farView)*smoothstep(.07,.30,toLip);
      }
      // Pale bedding laps over the first short run at the spire. Allow
      // the rows to show through further down the slope as the lime thins.
      if(p.y>51.8){
        float bedding=1.-smoothstep(.86,1.45,run+.15*rain+.17*patina);
        clay=mix(clay,vec3(.434,.427,.408)*(1.+.36*wear-.14*root)+.25*residual,bedding*.90);
      }
      diffuseColor.rgb=diffuse*max(vec3(.025),clay);
    `).replace('#include <roughnessmap_fragment>',`
      #include <roughnessmap_fragment>
      roughnessFactor=clamp(roughnessFactor+.10*patina-.074*waterline+.07*farView,.68,1.);
    `).replace('#include <normal_fragment_maps>',`
      #include <normal_fragment_maps>
      float across=dot(normal,vAcross);
      normal=normalize(normal-vAcross*(across*.80*farView));
    `)
  }
}
function lime(m){
  m.customProgramCacheKey=()=> 'roof-mortar'
  m.onBeforeCompile=shader=>{
    weatherField(shader)
    const collar='varying vec3 vApron;\n'
    shader.fragmentShader=collar+shader.fragmentShader
    shader.vertexShader=collar+shader.vertexShader.replace('#include <uv_vertex>',`
      vApron=vec3(0.);
      #include <uv_vertex>
      // Select just the octagonal flashing, excluding the diagonal bed.
      // Model ordinates in metres. Groove densities are photo estimates.
      if(abs(normal.x)<.001 && normal.y>=-.001 && normal.z>=-.001){
        float y=position.y;
        vec4 band=y<13.?vec4(11.894,12.180, 5.,.205):
                  y<19.?vec4(15.720,16.430,12.,.280):
                  y<28.?vec4(24.392,25.220,16.,.292):
                  y<37.?vec4(32.950,33.910,17.,.324):
                        vec4(41.265,42.115,10.,.370);
        vApron=vec3(band.w,(y-band.x)/(band.y-band.x),band.z);
        vec2 face=vec2(position.x/1.56,(position.z-y)/1.17);
        vMapUv=face;
        vNormalMapUv=face;
        vRoughnessMapUv=face;
        vMetalnessMapUv=face;
      }
    `).replace('#include <beginnormal_vertex>',`
      #include <beginnormal_vertex>
      if(vApron.x>0.){
        // Round the cove without tilting its horizontal top.
        if(normal.z>.5){
          float fall=.14+.42*(1.-smoothstep(0.,.84,vApron.y));
          if(position.y<13.)fall*=1.5;
          objectNormal=normalize(vec3(0.,fall,1.));
        }
        #ifdef USE_TANGENT
          objectTangent=vec3(1.,0.,0.);
        #endif
      }
    `)
    shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
      #include <map_fragment>
      vec3 p=vLocalPoint;
      ${slope}
      vec2 q=vTowerPoint.xz+p.y*vec2(.63,-.77);
      float ash=mottling(q*1.9);
      float chalk=stain(q*16.7);
      float drip=stain(vec2(p.x*11.34,p.y*1.3+dot(q,vec2(.16,.23))));
      float wash=1.-smoothstep(.0,.52,run);
      diffuseColor.rgb*=vec3(1.04,1.05,1.06)*(1.+.21*ash+.14*chalk+.20*wash*drip);
    `).replace('#include <color_fragment>',`
      #include <color_fragment>
      float h=vApron.y;
      float row=h*vApron.z+.055*ash+.035*chalk;
      float grooves=1.-smoothstep(.18,.61,fwidth(row));
      float relief=0.;
      if(vApron.x>0.){
        // The vertex occlusion has a hard step partway up each band.
        // Keep fine colour variation and recreate contact at the edges.
        float joint=abs(abs(p.x)-.41421356*p.z);
        float heel=1.-smoothstep(.06,.36,joint);
        float toe=1.-smoothstep(-.03,.16,h+.04*chalk);
        float head=smoothstep(.79,1.,h);
        float shade=(1.-.18*toe-.19*head)*(1.-.24*heel);
        float phase=fract(row+.5)-.5;
        float cut=1.-smoothstep(.015,.119,abs(phase));
        float lip=1.-smoothstep(.01,.130,abs(phase+.134));
        float line=abs(fract(p.x*.94+.008*ash+.006*drip+.5)-.5);
        float seam=1.-smoothstep(.001,.009,line);
        grooves*=smoothstep(0.,.06,h)*(1.-smoothstep(.93,1.,h));
        relief=grooves*(lip-cut)*.17;
        vec3 grain=sampledDiffuseColor.rgb-vec3(.52,.48,.41);
        vec3 base=vApron.x*vec3(1.012,1.,.958)+.32*grain;
        base*=1.+.19*ash+.12*chalk+.18*drip;
        base*=1.+grooves*(.13*lip-.23*cut-.13*seam);
        diffuseColor.rgb=shade*mix(diffuseColor.rgb,base,.92);
      }
    `).replace('#include <normal_fragment_maps>',`
      #include <normal_fragment_maps>
      normal=normalize(normal+mat3(viewMatrix)*vec3(0.,relief,0.));
    `)
  }
}
// The masonry UVs run from one exposed ledge to the next, including
// the sloping end. The caps now have physical laps and their own shadows.
function hipFinish(m){
  m.customProgramCacheKey=()=> 'hip-courses'
  m.onBeforeCompile=shader=>{
    weatherField(shader)
    shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
      #include <map_fragment>
      vec2 q=vTowerPoint.xz+vTowerPoint.y*vec2(.37,-.49);
      float worn=mottling(q*4.);
      float deposit=stain(q*37.);
      float span=vMapUv.y*6.+.035*deposit;
      float detail=1.-smoothstep(.20,.62,fwidth(span));
      float joint=fract(span+.5)-.5;
      float hollow=1.-smoothstep(.018,.155,abs(joint));
      float rim=1.-smoothstep(.015,.14,abs(joint+.165));
      diffuseColor.rgb*=vec3(1.035,1.012,.958)
        *(1.+.30*worn+.16*deposit+detail*(.11*rim-.31*hollow));
    `)
  }
}
export function roofFinish(m){
  if(!m.map||!m.normalMap)return
  const surface=m.userData.surface
  if(m.name==='course')hipFinish(m)
  if(surface==='roll'||surface==='pan')tiles(m,surface==='roll')
  if(m.name==='ridge_lime44'&&m.roughnessMap&&m.metalnessMap)lime(m)
}
