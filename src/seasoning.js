import {ceilingPaint,wellFinish} from './caisson.js'
import {sectionVertex,sectionAtlas,sectionStock} from './end-section.js'
import {powderLight} from './wood-dust.js'
import {galleryRender} from './gallery-render.js'
import {turnedMember} from './wood-turns.js'
import {walkBeds} from './casing.js'
import {woodPigment} from './wood-pigments.js'
import {DataTexture,LinearFilter,LinearMipmapLinearFilter,RepeatWrapping} from 'three'
import {weatherField} from './weather.js'

// One repeating linear mask shared by the overview and all wood parts.
// R: fibres, G: patches of exposed grain, B: checks, A: cross-grain slope.
// Draw in wood space once. Taper the ends and vary the width of each split
// so a long check reads as one feature even when only its centre is open.
function drawGrain(){
  const w=1024,h=512,data=new Uint8ClampedArray(w*h*4)
  let seed=32887
  function random(){
    seed=(Math.imul(seed,1664525)+1013904223)>>>0
    return seed/4294967296
  }
  for(let i=0;i<data.length;i+=4)data[i]=data[i+1]=128
  function marks(channel,count,length,radius,amount){
    for(let k=0;k<count;k++){
      const start=random()*w|0,len=length*(.18+.82*random())|0
      const width=radius*(.25+.75*random()),drift=(random()-.5)*.037
      const ink=amount*(channel===2 ? .65+.35*random() : 2*random()-1)
      let y=random()*h,pressure=.65
      for(let j=0;j<len;j++){
        const x=(start+j)&(w-1),t=j/len
        y+=drift+.19*(random()-.5)
        pressure=.91*pressure+.09*random()
        const r=width*(.22+pressure)*4*t*(1-t)
        for(let row=Math.floor(y-r);row<=y+r+1;row++){
          const i=(((row&(h-1))*w+x)<<2)+channel
          const weight=Math.min(1,Math.max(0,r+.5-Math.abs(row-y))/(channel===1?1+r*.73:1))
          data[i]+=ink*weight*(.71+.29*random())
        }
      }
    }
  }
  marks(1,210,340,17,106)
  marks(1,1200,145,4,83)
  marks(0,3600,208,1.65,156)
  marks(0,7600,35,1.25,118)
  marks(2,26,548,3.05,255)
  marks(2,101,158,1.43,230)
  for(let i=0;i<data.length;i+=4){
    const a=(i-4*w)&(data.length-1),b=(i+4*w)&(data.length-1)
    data[i+3]=128+(data[a]-data[b])*.33+(data[b+2]-data[a+2])*.48
  }
  return {pixels:new Uint8Array(data.buffer),w,h}
}

function grainMask({pixels,w,h}){
  const map=new DataTexture(pixels,w,h)
  map.wrapS=map.wrapT=RepeatWrapping
  map.minFilter=LinearMipmapLinearFilter
  map.magFilter=LinearFilter
  map.anisotropy=4
  map.generateMipmaps=true
  map.needsUpdate=true
  return {value:map}
}

let mask
export const grainTexture=()=>mask?.value
// Generate alongside the model request. Only transfer the finished pixels,
// once, and keep a synchronous path for offline captures or blocked workers.
export async function prepareWood(){
  if(mask)return
  let worker,url
  try{
    const script=`const result=(${drawGrain})();postMessage(result,[result.pixels.buffer])`
    url=URL.createObjectURL(new Blob([script],{type:'text/javascript'}))
    worker=new Worker(url)
    const result=await new Promise((resolve,reject)=>{
      worker.onmessage=e=>resolve(e.data)
      worker.onerror=worker.onmessageerror=reject
    })
    mask??=grainMask(result)
  }catch{
    mask??=grainMask(drawGrain())
  }finally{
    worker?.terminate()
    if(url)URL.revokeObjectURL(url)
  }
}

const varying='varying vec4 vSeason;\nvarying float vDustUp;\n'
function woodVertex(surface,name){
  const leaf=/^(cedar_wood63|timber_wood64|edge_wood65)$/.test(name)
  const screen=leaf||/^(post_red61|red_red62|postlit_red66)$/.test(name)
  const band=surface==='turned'?'bracketWood?1.-step(.75,uv.y):1.':
    surface==='balustrade'?'1.-step(1940.,2304.*uv.y)':'1.'
  // The porch atlas registers the base and capital along U. Bracket and
  // railing atlases have separate strips along V, including end grain.
  // V stays fixed on the cut. Translate along its own strip as well:
  // one pith crack must not recur at the same point on all eight hips.
  const offset=surface==='turned'?'bracketWood?vec2(shift.x,0.):shift':
    surface==='porch'?'vec2(0.,shift.y)':
    surface==='balustrade'?'vec2(shift.x,0.)':'shift'
  return `
    #include <uv_vertex>
    vec2 axis=vec2(0.,1.);
    #ifdef USE_INSTANCING
      axis=instanceMatrix[2].xz;
    #endif
    ${screen||surface==='turned'||surface==='balustrade'?"axis=(mat3(modelMatrix)*vec3(axis.x,0.,axis.y)).xz;":""}
    vec2 shift=fract(mat2(4.37,1.84,-.33,2.71)*(axis-vec2(0.,1.)));
    float sideGrain=${band};
    vec2 offsetWood=${offset};
    ${surface==='balustrade'?`
    // The bottom row has two different cut faces. Bare beams run to
    // U=.687, then red rail caps to U=.982. A full-width translation
    // would give some fascia a lacquered stripe (or the reverse).
    if(sideGrain<.5){
      vec2 interval=uv.x<.687?vec2(.024,.655):vec2(.702,.968);
      vec2 center=vec2(mix(interval.x,interval.y,shift.x),.864+.115*shift.y);
      offsetWood=.18*(center-uv);
    }`:''}
    ${surface==='turned'?`
    ${sectionVertex}
    if(bracketWood){
      ${sectionAtlas}
      // Translate entire 400 mm end-grain cells. The shoulder and ear
      // are one cut even though the surface normal tips on the flare.
      offsetWood.x=mix(floor(shift.x*6.)/6.+(endOrigin-uv.x),shift.x,sideGrain);
    }`:''}
    vMapUv+=offsetWood;
    #ifdef USE_NORMALMAP
      vNormalMapUv+=offsetWood;
    #endif
    #ifdef USE_ROUGHNESSMAP
      vRoughnessMapUv+=offsetWood;
    #endif
    #ifdef USE_METALNESSMAP
      vMetalnessMapUv+=offsetWood;
    #endif
    // U runs along each member. Subtract distance along the tangent
    // to recover the member's UV origin, independent of vertex order.
    vec2 metres=uv*repeatMetres;
    ${leaf?`
    // Keep one finish per piece through the roll, including hinged
    // leaves. The local tangent changes at each station of a moulding.
    bool upWood=member.x<1.5||member.x==4.||member.x==6.;
    float origin=uv.x*2.26-(upWood?joinery.z:joinery.x);
    if(member.x>2.5)origin-=.29*member.w;
    `:`
    float origin=metres.x;
    #ifdef USE_TANGENT
      // The tangent turns rapidly on a shouldered shaft. Projecting
      // the tower position onto it gave a different paint coat at every
      // change of taper. Use the axis of the stock through the return.
      ${surface==='turned'||surface==='porch'?`
      vec3 grainAxis=tangent.xyz;
      if(${surface==='turned'?'!bracketWood && ':''}abs(grainAxis.y)>.18)grainAxis=vec3(0.,sign(grainAxis.y),0.);
      origin-=dot(position,grainAxis);`:'origin-=dot(position,tangent.xyz);'}
    #endif
    `}
    float stock=sin(4.81*origin+dot(axis,vec2(13.23,5.17)));
    vDustUp=normal.y;
    vSeason=vec4(metres+shift*3.71,stock,sideGrain);
    ${surface==='turned'?sectionStock:''}
  `
}

const bareWood=`
  silver=smoothstep(.08,.51,loss);
  vec3 patina=mix(vec3(1.07,.987,.91),vec3(.91,1.05,1.13),silver);
  diffuseColor.rgb*=mix(patina,vec3(.86,.84,.82),1.-vSeason.w);
  // Dust in the grain breaks up the long bright stripes on the cheeks.
  float dust=smoothstep(.14,.64,loss+.12*pit);
  diffuseColor.rgb*=1.+.32*dust+.18*pit+.11*scuff;
`
const paint=`
  silver=smoothstep(.22,.55,loss+.16*pit);
  float lightnessWood=dot(diffuseColor.rgb,vec3(.30,.55,.15));
  vec3 undercoat=lightnessWood*vec3(1.56,1.35,1.14);
  diffuseColor.rgb=mix(diffuseColor.rgb*vec3(1.015,.951,.96),undercoat,.68*silver);
  diffuseColor.rgb*=1.+.17*pit+.22*smoothstep(.51,.84,loss+.42*pit);
`
const porch=`
  silver=smoothstep(-.16,.49,loss+.32*(bare-.5));
  // Less rain reaches the upper shaft. Alter the coating gradually
  // along the grain. The hard edge of the eave shadow belongs to light.
  float neck=smoothstep(3.03,4.31,h-.24*loss-.18*flakes-.10*vSeason.z);
  float exposedLight=dot(diffuseColor.rgb,vec3(.26,.59,.15));
  diffuseColor.rgb=mix(diffuseColor.rgb,exposedLight*vec3(1.30,1.22,1.15),
    silver*(1.-.35*neck)*(.48-.24*base));
`
const rails=`
  float crown=1.-smoothstep(.006,.055,abs(vRail.y));
  float lipWear=1.-smoothstep(.002,.021,abs(vRail.y-.44));
  loss+=.46*max(crown,lipWear)*vSeason.w;
  // The atlas already carries real losses. Preserve the pigment on
  // the sheltered boards instead of washing out the whole lower strip.
  silver=smoothstep(.22,.55,loss+.16*pit);
  diffuseColor.rgb*=1.+.08*pit+.07*silver;
`

// Exposed posts show deeper furrows. Where paint survives, uncover the
// fibres progressively. On the rails the base atlas already shows abrasion.
const mixedStock=[`
  if(paintedWood){${paint}}else{${bareWood}}
`, '(paintedWood?.29+.25*silver:.25)']
const profiles=new Map([
  ['turned',[`
    // Nominal aperture, its weight, and court transfer below the overhang.
    vec3 skyWood=vec3(0.,0.,1.);
    bool sharedReturn=false;
    float timberFilm=0.;
    if(bracketWood){
      silver=smoothstep(.04,.54,loss);
    }else{${mixedStock[0]}}
  `,mixedStock[1]]],['plain',mixedStock],
  ['wood', [bareWood,'.25']],
  ['puzuo', [bareWood,'.25']],
  ['balustrade', [rails,'.25']],
  ['red', [paint,'(.29+.25*silver)']],
  ['porch', [porch,'.56']]
])
function finish(surface,pigment,turns){
  const [tint,fibre]=profiles.get(surface)
  return `
    #include <color_fragment>
    vec2 board=vSeason.xy;
    float stock=vSeason.z${turns?'-(vSeason.z>2.?4.:0.)':''};
    // The base atlas and wear mask have different periods. Broad
    // exposure crosses adjacent boards, while splits follow the local U.
    vec2 site=vec2(vTowerPoint.x+.74*vTowerPoint.z,vLocalPoint.y);
    float bloom,flank,scuff,pit,agePatch;
    stains(site*vec2(1.31,1.77),board*vec2(1.52,12.5),board*vec2(27.,74.),board*vec2(114.,182.)+site,board*vec2(5.4,10.8)+site,bloom,flank,scuff,pit,agePatch);
    vec4 grainAge=texture2D(seasoning,board/vec2(1.87,.739));
    float threads=grainAge.r-.502;
    float loss=.86*(grainAge.g-.502)+.42*flank+.58*bloom+.29*scuff+.16*stock+.18*threads+.64*agePatch;
    ${turns?`
      // At a rolled joint a new face may start on a different atlas strip.
      // Cross-fade the *wear*, not the contact colour or the knot detail.
      // Align new wear on the same piece in tower space. Avoid drawing
      // a deep UV-aligned check right up to a cut or across a return.
      float wrap=paintedWood?0.:smoothstep(.08,.98,vRollWear);
      vec2 returnUV=vec2(vTowerPoint.x+.57*vTowerPoint.z,vLocalPoint.y-.055*vTowerPoint.z);
      float wrapFibre=stain(returnUV*vec2(4.8,83.));
      stock=mix(stock,.72*bloom,.87*wrap);
      flank=mix(flank,wrapFibre,.80*wrap);
      agePatch=mix(agePatch,knot,.75*wrap);
      pit=mix(pit,fork,.81*wrap);
      scuff=mix(scuff,.51*wrapFibre+.49*fork,.74*wrap);
      threads=mix(threads,wrapFibre,.66*wrap);
      loss=mix(loss,.78*bloom+.49*pit+.28*scuff,.80*wrap);
      grainAge.b*=1.-.89*max(wrap,edgeFibres);
      grainAge.a=mix(grainAge.a,.502,.63*max(wrap,edgeFibres));
    `:''}
    float silver;
    ${tint}
    float grainRough=0.;
    ${pigment.film?'float filmCoverage=0.;':''}
    ${pigment.dust?'float dustHeight=0.,dustCover=0.,dustCavity=0.,dustRound=0.,dustRise=0.; vec3 dustTone=vec3(0.);':''}
    ${pigment.code}
    float checkWood=min(1.,grainAge.b*(.94+.70*pit+.48*scuff))*vSeason.w;
    float threadWood=(threads*${fibre}+.15*scuff)*vSeason.w;
    float variation=.15*stock+.29*bloom+.14*flank+.21*agePatch+threadWood;
    ${turns?'if(bracketWood)variation=vSeason.z>2.?.18*variation:.52*variation+.18*agePatch+.18*bloom;':''}
    ${pigment.film?'variation*=1.-.39*filmCoverage;':''}
    ${surface==='balustrade'?'if(woodBand>=1584.)variation*=.68-.23*(1.-vSeason.w);':''}
    diffuseColor.rgb*=max(.33,1.+variation);
    ${pigment.dust?'diffuseColor.rgb=mix(diffuseColor.rgb,dustTone,dustCover);':''}
    diffuseColor.rgb*=1.-.79*checkWood;
    ${pigment.id==='stock'?wellFinish:''}
  `
}

// The underside and the exposed walk use different materials.
// On an upward patch the occluded fraction of a cosine-weighted
// hemisphere at a tall shaft is asin(radius / distance) / pi.
// Taper at the next opening. Keep the sun's own cast shadow separate.
const floorContact=`
  if(walkSurface && vLocalPoint.y>18.){
    vec3 lap=vLocalPoint;
    vec4 bed=${walkBeds.map((row,i)=>
      (i<3?'lap.y<'+[24,32,41][i]+'.?':'')+'vec4('+row.map(x=>x.toFixed(5)).join(',')+')').join(':')};
    if(abs(lap.y-bed.x)<.0005){
      float dx=min(abs(abs(lap.x)-bed.y),abs(abs(lap.x)-.41421356*bed.z));
      float dz=lap.z-bed.z;
      float dist=length(vec2(dx,dz));
      float q=min(1.,bed.w/max(.01,dist));
      float covered=.5-sqrt(max(0.,1.-q))*(.5-.069*q+.019*q*q);
      float spread=1.-smoothstep(.053,.53,dist-bed.w);
      float sill=1.-smoothstep(.112,.264,dz);
      float seam=1.-smoothstep(.0,.046,dist-bed.w);
      float shade=(1.-spread*covered)*(1.-.21*seam)*(1.-.21*sill);
      reflectedLight.indirectDiffuse*=shade;
      reflectedLight.indirectSpecular*=shade;
    }
  }
`

// Install last to keep the existing shadows, paint, rebate and end treatments.
export function seasonWood(m){
  const {surface,nominalRepeatMetres}=m.userData
  if(!m.map||(surface!=='end'&&!profiles.has(surface)))return
  // The arms and rails already have deep normal maps. Keep their
  // growth lines quieter than the cuts and the newly exposed grain.
  if(surface==='puzuo')m.normalScale.multiplyScalar(.28)
  if(surface==='balustrade')m.normalScale.multiplyScalar(.80)
  const prior=m.onBeforeCompile,key=m.customProgramCacheKey()
  const turned=turnedMember(m)
  const pigment=woodPigment(m)
  const simple=(surface==='wood'||surface==='red')&&pigment.id===-1
  const profile=turned?'turned':simple?'plain':surface
  m.customProgramCacheKey=()=>key+'-season-'+profile+pigment.id
  m.onBeforeCompile=function(shader,renderer){
    prior.call(this,shader,renderer)
    if(!shader.uniforms.firingField)weatherField(shader)
    if(surface==='end'){
      shader.fragmentShader=shader.fragmentShader.replace('#include <color_fragment>',`
        #include <color_fragment>
        diffuseColor.rgb*=1.+.48*stain(3.9*vTowerPoint.xz+vLocalPoint.y);
      `)
      return
    }
    if(turned||simple){
      shader.uniforms.paintedWood={value:surface==='red'}
      shader.fragmentShader='uniform bool paintedWood;\n'+shader.fragmentShader
    }
    shader.uniforms.repeatMetres={value:nominalRepeatMetres}
    if(pigment.id==='stock'){
      shader.uniforms.ceilingPaint=ceilingPaint
      shader.uniforms.doorLeaf={value:m.name==='dark'}
      shader.uniforms.doorSill={value:m.name==='cedar'}
      shader.fragmentShader='uniform sampler2D ceilingPaint; uniform bool doorLeaf,doorSill;\n'+shader.fragmentShader
    }
    if(simple){
      shader.uniforms.walkSurface={value:m.name==='cedar_red57'}
      shader.fragmentShader='uniform bool walkSurface;\n'+shader.fragmentShader
        .replace('#include <lights_fragment_end>','#include <lights_fragment_end>\n'+floorContact)
    }
    if(pigment.seated!==undefined){
      shader.uniforms.seatedWood={value:pigment.seated}
      shader.fragmentShader='uniform bool seatedWood;\n'+shader.fragmentShader
    }
    if(pigment.plate!==undefined){
      shader.uniforms.capPlateWood={value:pigment.plate}
      shader.fragmentShader='uniform bool capPlateWood;\n'+shader.fragmentShader
    }
    if(!m.userData.prelink)mask??=grainMask(drawGrain())
    shader.uniforms.seasoning=mask??{value:null}
    shader.vertexShader='uniform vec2 repeatMetres;\n'+varying+shader.vertexShader
      .replace('#include <uv_vertex>',woodVertex(profile,m.name))
    // The scanned cut strip has through-cracks repeated on every block.
    // Keep its pores, compress the dark fissures, and use a quiet, off-axis
    // section of growth rings. Filter in screen space before minification.
    if(turned)shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
      #include <map_fragment>
      if(bracketWood){
        if(vSeason.w>.5){
          float film=.31+.39*smoothstep(.003,.064,sampledDiffuseColor.g);
          diffuseColor.rgb=diffuse*mix(sampledDiffuseColor.rgb,vec3(.360,.263,.177),film);
        }else if(vSeason.z>2.){
          // Inclined cuts have a single stock field on the transverse
          // plane below. Do not superimpose the vertical atlas heart.
          vec3 pores=clamp(sampledDiffuseColor.rgb,vec3(.206,.142,.097),vec3(.68,.48,.36));
          diffuseColor.rgb=diffuse*mix(vec3(.339,.245,.174),pores,.12);
        }else{
          vec3 pores=clamp(sampledDiffuseColor.rgb,vec3(.206,.142,.097),vec3(.68,.48,.36));
          vec2 cut=vec2(fract(vMapUv.x*6.)-.5,(vMapUv.y-.875)*4.);
          float slice=floor(fract(vMapUv.x)*6.);
          vec2 heart=fract(vec2(.368,.713)*slice+vec2(.26,.805))-.5;
          vec2 ray=(cut+heart*1.68)*vec2(1.,1.046);
          float years=length(ray)*82.+ray.x*ray.y*3.6;
          float resolved=1.-smoothstep(.20,.65,fwidth(years));
          float ring=sin(6.283185*(years+.21*sin(1.29*years)+.11*pores.g));
          vec3 endWood=mix(vec3(.339,.245,.174),pores,.27);
          diffuseColor.rgb=diffuse*endWood*(1.+resolved*(.052*ring-.039*ring*ring+.019));
        }
      }
    `)
    shader.fragmentShader='uniform sampler2D seasoning;\n'+varying+shader.fragmentShader
      .replace('#include <color_fragment>',finish(profile,pigment,turned))
      .replace('#include <roughnessmap_fragment>',`
        #include <roughnessmap_fragment>
        roughnessFactor=clamp(roughnessFactor+grainRough+.09*silver+.17*checkWood-.035*stock,.46,1.);
      `).replace('#include <normal_fragment_maps>',`
        #include <normal_fragment_maps>
        #ifdef USE_NORMALMAP_TANGENTSPACE
          normal=normalize(normal+tbn[1]*((grainAge.a-.502)*${turned?'(bracketWood?.18:.44)':'.44'}*vSeason.w));
        #endif
      `)
    if(pigment.dust)shader.fragmentShader=shader.fragmentShader
      .replace('#include <lights_physical_fragment>',powderLight)
      .replace('#include <lights_fragment_end>',`
        #include <lights_fragment_end>
        reflectedLight.indirectDiffuse*=1.-dustCavity;
      `)
    if(pigment.id==='stock')shader.fragmentShader=shader.fragmentShader
      .replace('#include <lights_physical_fragment>',galleryRender(false)+'\n#include <lights_physical_fragment>')
    if(pigment.film)shader.fragmentShader=shader.fragmentShader
      .replace('#include <lights_physical_fragment>',`
        // The surviving binder fills fine grooves. Its lobe follows
        // the view and light, while the pigment stays on the timber.
        float film=filmCoverage*(1.-checkWood)${pigment.dust?'*(1.-dustCover)':''};
        normal=normalize(mix(normal,nonPerturbedNormal,.38*film));
        roughnessFactor=mix(roughnessFactor,.54+.09*silver,film);
        #include <lights_physical_fragment>
        material.specularColor*=mix(.52,1.,film);
      `)
  }
}
