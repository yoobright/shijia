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
    shader.fragmentShader='uniform vec3 tileBase;\nuniform vec2 tileGain;\n'+shader.fragmentShader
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
      float footprint=length(vec2(dFdx(p.x),dFdy(p.x)));
      float farView=smoothstep(.064,.154,footprint);
      float lod=log2(float(textureSize(map,0).x)/38.);
      vec3 tileTone=textureLod(map,vMapUv,max(0.,lod)).rgb;
      vec3 meanTile=tileBase;
      vec3 residual=sampledDiffuseColor.rgb-tileTone;
      vec3 clay=mix(sampledDiffuseColor.rgb,meanTile+residual,.65);
      clay=mix(clay,meanTile,.54*farView);
      clay*=vec3(1.058,1.054,1.018)+vec3(1.06,.99,.82)*wear;
      clay*=1.-.085*waterline-.16*root-damp;
      float crest=smoothstep(.04,.58,run)*(1.-smoothstep(.02,.17,toLip));
      clay*=1.+.32*crest;
      // At less than three samples per tile the roll and valley converge
      // towards a common value rather than becoming alternating bright dots.
      clay*=mix(tileGain.x,tileGain.y,farView);
      // Pale bedding laps over the first short run at the spire. Allow
      // the rows to show through further down the slope as the lime thins.
      if(p.y>51.8){
        float bedding=1.-smoothstep(.52,1.56,run+.15*rain+.17*patina);
        clay=mix(clay,vec3(.585,.571,.539)*(1.+.29*wear)+.25*residual,bedding*.90);
      }
      diffuseColor.rgb=diffuse*max(vec3(.025),clay);
    `).replace('#include <roughnessmap_fragment>',`
      #include <roughnessmap_fragment>
      roughnessFactor=clamp(roughnessFactor+.10*patina-.074*waterline,.68,1.);
    `)
  }
}
function lime(m){
  m.customProgramCacheKey=()=> 'roof-mortar'
  m.onBeforeCompile=shader=>{
    weatherField(shader)
    const collar='varying float vApron;\n'
    shader.fragmentShader=collar+shader.fragmentShader
    shader.vertexShader=collar+shader.vertexShader.replace('#include <uv_vertex>',`
      vApron=0.;
      #include <uv_vertex>
      // Horizontal collar of the five lower roofs. Top and front share
      // the same developed ordinate along their meeting edge.
      if(abs(normal.x)<.001 && normal.z>=0.){
        if(position.y>41.10&&position.y<42.12&&position.z<10.29)vApron=1.;
        vec2 face=vec2(position.x/1.56,(position.z-position.y)/1.17);
        vMapUv=face;
        vNormalMapUv=face;
        vRoughnessMapUv=face;
        vMetalnessMapUv=face;
      }
    `)
    shader.vertexShader=shader.vertexShader.replace('#include <beginnormal_vertex>',`
      #include <beginnormal_vertex>
      // Blend the trowelled cove over the existing profile, including
      // the reduced profile of the overview. Leave the coping flat.
      if(vApron>.5&&normal.z>.5){
        float fall=.21+.28*(1.-smoothstep(41.26,41.76,position.y));
        objectNormal=normalize(vec3(0.,fall,1.));
      }
      #ifdef USE_TANGENT
        if(abs(normal.x)<.001 && normal.z>=0.)objectTangent=vec3(1.,0.,0.);
      #endif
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
      diffuseColor.rgb*=vec3(1.14,1.13,1.10)*(1.+.27*ash+.17*chalk+.25*wash*drip);
    `).replace('#include <color_fragment>',`
      #include <color_fragment>
      if(vApron>.5){
        // The baked vertex occlusion jumps along a mid-height ring.
        // Keep the grain and local occlusion, let the sky light the lime.
        float height=p.y-41.265;
        float joint=abs(abs(p.x)-.41421356*p.z);
        float heel=1.-smoothstep(.09,.27,joint);
        float toe=1.-smoothstep(-.06,.15,height+.03*chalk);
        float head=smoothstep(.69,.865,height);
        float shade=1.-.23*toe-.15*head-.10*heel;
        vec3 grain=sampledDiffuseColor.rgb-vec3(.51,.47,.40);
        vec3 powder=vec3(.636,.641,.639)+.35*grain;
        powder*=shade*(1.+.10*ash+.08*chalk+.12*drip);
        diffuseColor.rgb=mix(diffuseColor.rgb,powder,.86);
      }
    `)
  }
}
export function roofFinish(m){
  if(!m.map||!m.normalMap)return
  const surface=m.userData.surface
  if(surface==='roll'||surface==='pan')tiles(m,surface==='roll')
  if(m.name==='ridge_lime44'&&m.roughnessMap&&m.metalnessMap)lime(m)
}

// The south plate and the oblique aerial both show a swept hip return
// almost up to the underside of the balcony. Fit the last two stations
// of the fourth hip. Its rise is a photographic estimate, not a survey datum.
const seated=new WeakSet()
const hipMaterials={44:'ridge_lime44',45:'course',47:'cap2_ceramic47'}
export function seatHip(g,m){
  const name=typeof m==='number'?hipMaterials[m]:m?.name
  if(!name||!(name==='ridge_lime44'||name==='course'||name==='cap2_ceramic47')||seated.has(g))return
  if(!g.boundingBox)g.computeBoundingBox()
  if(g.boundingBox.max.y<41.7||g.boundingBox.min.y>41.85)return
  seated.add(g)
  const {position:p,normal:n,tangent:t}=g.attributes
  const s=.38268343,c=.92387953
  for(let i=0;i<p.count;i++){
    const y=p.getY(i),x=p.getX(i),z=p.getZ(i)
    const run=x*s+z*c-10.642
    // Blend across the penultimate station too. In the overview a single
    // coarse triangle spans both intervals of the last cover tile.
    const lift=Math.abs(run)<.013&&y>41.73&&y<41.87 ? .39 :
      Math.abs(run-.528)<.013&&y>41.47&&y<41.61 ? .165 : 0
    if(!lift||Math.abs(x*c-z*s)>.16)continue
    // Keep the lime bed and the bottom of the upright at their old level.
    p.setY(i,y+lift)
    if(n){
      const a=n.getX(i)+.426*s*n.getY(i),b=n.getY(i),d=n.getZ(i)+.426*c*b
      const len=Math.hypot(a,b,d)||1
      n.setXYZ(i,a/len,b/len,d/len)
    }
    if(t){
      const a=t.getX(i),d=t.getZ(i),b=t.getY(i)-.426*(s*a+c*d)
      const len=Math.hypot(a,b,d)||1
      t.setXYZ(i,a/len,b/len,d/len)
    }
  }
  g.computeBoundingBox()
  g.computeBoundingSphere()
}
