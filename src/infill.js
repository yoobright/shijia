import {courses,porchWall,pitchOf} from './infill-geometry.js'
import {weatherField} from './weather.js'
const halfWidth=(porchWall.r+porchWall.front)*(Math.SQRT2-1)
import {DataTexture,LinearFilter,LinearMipmapLinearFilter,RGFormat,SRGBColorSpace,Texture} from 'three'
import {eastPigment} from './east-pigment.js'
import {porchPigment} from './porch-pigment.js'

// R holds the original 64 x 40 ochre mask centred in 128 x 80.
// G carries a 128 x 6 reduction of each porch survey with gutters.
// Both sample at the original physical scale on the same texture unit.
function pigmentMap(){
  const samples=new Uint8Array(128*80*2)
  const unpack=s=>{
    const bytes=atob(s)
    return i=>(bytes.charCodeAt(i>>1)>>(i%2?0:4))&15
  }
  const ochre=unpack(eastPigment),porch=unpack(porchPigment)
  for(let y=0;y<80;y++)for(let x=0;x<128;x++){
    const i=(128*y+x)*2
    if(y>=20&&y<60&&x>=32&&x<96)samples[i]=ochre(64*(y-20)+x-32)*17
    const row=Math.floor((y-5)/10),v=y-5-row*10-2
    samples[i+1]=row>=0&&row<7&&v>=0&&v<6?porch((row*6+v)*128+x)*16:128
  }
  const map=new DataTexture(samples,128,80,RGFormat)
  map.minFilter=LinearMipmapLinearFilter
  map.magFilter=LinearFilter
  map.generateMipmaps=true
  map.needsUpdate=true
  return {value:map}
}
const ochreMap=pigmentMap()

// A separate detail slot leaves the painted atlas and its UV swaps intact.
// The transparent placeholder leaves the overview fields visible until upload.
export const eastPaint={value:new Texture()}
eastPaint.value.flipY=false
eastPaint.value.colorSpace=SRGBColorSpace
eastPaint.value.anisotropy=4
export const eastURL='assets/murals/east-porch.webp?v=1'

// SE, NE, N, W, then NW and SW at half width. Neutral is 128. Only relative pigment on the visible
// lime is registered. Keep RGB, relief and illumination on the model.
export const porchWash={value:new Texture()}
porchWash.value.flipY=false
porchWash.value.anisotropy=4
export const washURL='assets/murals/porch-wash.webp?v=2'

// Project the distance to the timber lips before the atlas UVs change
// between the overview and the close-up. On the painted front the last
// component measures fractional height above the plate, independent of
// atlas layout. In particular the top storey's painted band is taller.
const limeFaces=courses.map(level=>{
  const {base,h,cap,reveal,n}=level
  const pitch=pitchOf(level)
  return `
    if(normal.z>.98 && position.y>${base-.005} && position.y<${base+h+.005}){
      vInfill.w=(position.y-${base})/${h};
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
    shader.uniforms.ochreMap=ochreMap
    shader.uniforms.porchWash=porchWash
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
      float strip=0.;
      if(normal.z>.98&&position.z>14.89&&position.y<8.7&&!east){
        if(face.x>.70)strip=face.z>0.?-1.:-2.;
        else if(face.z<-.98)strip=-3.;
        else if(face.x<-.98)strip=-4.;
        else if(face.x<-.70)strip=face.z<0.?-5.:-6.;
      }
      bool beam=position.y>46. && face.x>.98;
      vInfill=vec4((.5+position.x/${2*halfWidth}),
                   .263+.63*(${porchWall.base+porchWall.h}-position.y)/${porchWall.h},east?1.:beam?.25:strip,-1.);
      ${limeFaces}
    `)
    shader.fragmentShader=vary+'uniform sampler2D eastPaint,ochreMap,porchWash;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
      #include <map_fragment>
      vec3 paintRatio=vec3(1.);
      float imprintLow=0.;
      if(vInfill.w>=0. && vLocalPoint.y<10. && abs(vInfill.z)>.5 && vInfill.z<1.5){
        float sheet=vInfill.z>.5?6.:-1.-vInfill.z;
        vec2 mini=vec2(vInfill.x,(7.+10.*sheet+6.*(1.-vInfill.w))/80.);
        imprintLow=1.10*(texture2D(ochreMap,mini).g-128./255.);
      }
      float infillRough=0.;
      vec2 infillSlope=vec2(0.);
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
        // The lower lip hides a very thin dark line below the friable
        // shoulder. Let the chalk break up before it reaches this line.
        float dust=smoothstep(.52,.86,edge)*(1.-smoothstep(.92,1.05,edge))
                  *smoothstep(-.23,.38,plasterWear+.6*grit)*fineEdge;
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
        // B2 and C3 retain short stretches of vermilion in the upper
        // gap, with earth exposed one lift down. E1 retains a second
        // red trace. Break the wash at the timber's undercut and where
        // lime shows through, keeping the scale independent of pitch.
        float second=step(16.,vLocalPoint.y)*(1.-step(34.,vLocalPoint.y));
        float shelteredRed=1.-(.37+.39*second)*(1.-sheltered);
        // C3: the first gap between the corner and column blocks retains
        // a broken red wash. Keep it off the timber and the other bays.
        float bay=1.-smoothstep(.26,.48,abs(vLocalPoint.x+3.15));
        float lift=1.-smoothstep(.057,.085,abs(vLocalPoint.y-30.796));
        shelteredRed=mix(shelteredRed,1.,south*bay*lift);
        float fleckMask=smoothstep(-.21,.15,bloom+.36*plasterWear+.14*grit);
        float broken=mix(.31,1.,fleckMask);
        float red=pigment*shelteredRed*mix(.64,broken,fineEdge)*(.14+.86*trace);
        red*=1.-.67*dust-.29*(1.-smoothstep(0.,.3,edge))*fineEdge;
        float upper=step(29.,vLocalPoint.y);
        vec3 ground=lime*mix(vec3(.82),vec3(.65,.53,.44),upper);
        vec3 redEarth=lime*vec3(1.22,.32,.33)+vec3(.092,.006,.003);
        // Porch: cool, muted red in the narrow reveals of the east bay.
        if(vLocalPoint.y<11.)redEarth*=vec3(.74,1.02,1.89);
        vec3 worn=mix(ground,redEarth,red);
        float line=smoothstep(.87,1.,edge)*fineEdge;
        diffuseColor.rgb=contact*((1.-.28*line)*worn+dust*vec3(.093,.082,.067));
        // A thin surviving wash reflects more tightly than friable lime.
        // The same noise drives the chalk and broken, matte dust rim.
        infillRough=.035+.051*grit+.12*dust-.146*red*(1.-dust);
        infillSlope=vec2(grit-fines,plasterWear+fines)*(.039+.074*dust)*(1.-.73*red);
      }else if(vInfill.z>.5){
        vec4 motif=texture2D(eastPaint,vInfill.xy);
        // The registered strip contains pigment on a light ground.
        // Its opacity says where that pattern survives. Keep the
        // ground of the underlying wall when the strip is absent or
        // its marks are smaller than the footprint of a pixel.
        float span=abs(dFdx(vLocalPoint.x))+abs(dFdy(vLocalPoint.x));
        float detail=1.-smoothstep(0.010,0.018,span);
        vec3 traces=motif.rgb-vec3(0.339,0.294,0.242);
        vec3 pigment=mix(traces,vec3(traces.g),0.52);
        vec3 colour=clamp(3.685*pigment,vec3(-.68),vec3(.74));
        paintRatio=1.+mix(imprintLow*vec3(.74,1.,1.26),colour,detail*motif.a);
      }else if(abs(vInfill.z+1.)<.1 && vInfill.x<.16){
        // The return has a faint ochre curl. Bring up the surviving
        // pigment from this bay without reflecting the south motif.
        float faded=0.145*(1.-smoothstep(.09,.16,vInfill.x));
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
        float sill=(1.-smoothstep(.012,.103,rise+.032*grain))*chalk;
        float faded=vLocalPoint.y<10.?.59:vInfill.z>.12?.86:.12;
        float intact=step(11.,vLocalPoint.y)*(1.-step(25.,vLocalPoint.y));
        vec3 base=diffuseColor.rgb;
        vec3 powder=vec3(.24,.222,.194)*(.4+.6*chalk);
        // Follow the actual upper timber joint. The worn lower edge is
        // visible on the east porch and beam close-ups; across wing4 the
        // charcoal lines of the painted field survive the dusty deposit.
        float topLip=smoothstep(.854,.992,rise+.034*grain);
        float exposed=smoothstep(.018,.134,base.g);
        float ochre=max(0.,base.r-base.g);
        float lower=1.-smoothstep(.07,.52,rise+.13*grain);
        float ash=faded*(.23+.51*lower)+sill*.28;
        // E1 and B2: bright restored-looking oranges previously merged
        // with the timber. Keep the pale outline against the grey ground.
        base.r-=.32*intact*ochre;
        base.b+=.14*intact*ochre;
        if(intact>.5){
          // The two returns in corner show different amounts of ochre,
          // dark ground and exposed lime. Keep the registered scrolls,
          // but break the copied edges locally instead of mirroring wear.
          vec2 facePoint=vec2(vLocalPoint.x+.67*vTowerPoint.x+.44*vTowerPoint.z,
                              vLocalPoint.y);
          float loss,edge;
          stains(facePoint*vec2(4.8,7.3),facePoint*81.,loss,edge);
          float wear=smoothstep(-.10,.36,loss+.68*grain+.38*edge-.084*rise);
          float chalked=smoothstep(.14,.34,base.g+.064*grain+.04*edge);
          float earth=smoothstep(-.30,.23,loss+.31*grain+.17*vLocalPoint.x);
          vec3 ink=vec3(.054,.053,.046)*(.94+.45*grain+.25*edge);
          vec3 yellow=mix(vec3(.431,.316,.18),vec3(.461,.397,.292),earth);
          vec3 scroll=mix(ink,yellow,clamp(chalked+.26*edge+.38*grain,.0,1.));
          float turn=smoothstep(1.90,3.1,abs(vLocalPoint.x))*step(17.,vLocalPoint.y);
          base=mix(base,scroll,.26+.35*turn);
          base=mix(base,vec3(.285,.248,.188)*(1.+.54*grain+.31*edge),wear*(.24+.45*turn));
        }
        if(vLocalPoint.y<10.){
          // One sheltered lime ground on the whole octagon.
          // Ageing and the surviving designs vary above that layer.
          base*=vec3(1.49,1.65,1.88)*(1.+0.087*grain);
          // Dust softens the dense parts of the old dark ground.
          float veil=1.-smoothstep(0.480,0.660,base.g);
          base+=0.921*veil*powder*exposed;
          // Powdered patches follow the actual face of each bay.
          vec2 patchPoint=vec2(vLocalPoint.x+.68*vTowerPoint.x+.36*vTowerPoint.z,vLocalPoint.y);
          float chalkPatch=stain(patchPoint*vec2(7.6,13.));
          base*=1.+0.130*chalkPatch;
          base*=paintRatio;
          if(vInfill.z<-.5){
            // The two returns preserve mostly pale scrolls. Reduce the
            // dark stock motif under them before restoring the fragments.
            float row=-1.-vInfill.z;
            float fadedGround=row>4.5?.39:row>3.5?.78:0.;
            vec3 lime=vec3(0.762,0.680,0.598)*(1.+0.130*grain);
            base=mix(base,lime,fadedGround*exposed);
            // The west-facing central pair retains a muted grey-green
            // left scroll and a brighter ochre one to its right. This
            // ordering persists in the 2011, 2024 and 2025 photographs.
            if(abs(row-3.)<.25){
              float x=vLocalPoint.x;
              float mid=1.-smoothstep(1.82,2.18,abs(x));
              float ochre=mid*smoothstep(-.18,.18,x);
              float patina=mid-ochre;
              float end=1.-smoothstep(-4.44,-4.11,x);
              float grey=dot(base,vec3(.21,.72,.07));
              vec3 trace=mix(base,vec3(1.07,1.,.92)*grey,0.530*(end+patina));
              float chalked=0.640*end+0.400*patina+0.244*ochre;
              vec3 slip=vec3(.64,.58,.50)*(1.+.28*chalkPatch+.14*grain);
              base=mix(trace,slip,chalked*exposed);
              base*=1.+(vec3(.196,.181,.17)*ochre-vec3(.137,.113,.089)*patina);
            }
            // The foreshortened returns share the last row. Never stretch
            // a surviving piece of scroll into the next opening.
            float u=row>3.5?.5*(vInfill.x+row-4.):vInfill.x;
            vec2 st=vec2(u,(min(row,4.)+(8.+68.*(1.-rise))/84.)*.20);
            // Eight blank texels on each side separate the fields. Resolve the curls
            // only above the wall-detail threshold, including on zoom out.
            float detail=1.-smoothstep(.010,.022,abs(dFdx(vLocalPoint.x))+abs(dFdy(vLocalPoint.x)));
            vec4 imprint=texture2D(porchWash,st);
            vec3 pigment=vec3(1.35,1.44,1.51)*(imprint.r-128./255.);
            base*=1.+mix(imprintLow*vec3(.74,1.,1.26),pigment,detail*imprint.a);
          }
        }else if(vLocalPoint.y>45. && vInfill.z>.12){
          // The fifth east panel has warm remnants near its head, but
          // the lower ground has almost entirely faded to pale lime.
          base*=mix(vec3(1.05,.969,.929),vec3(.94,.96,1.06),lower);
          base=mix(base,vec3(.424,.399,.361),.42*lower*exposed);
          // Project the curl by the two shoulders of this one opening.
          // Zero border and a feather keep it off adjacent panels even
          // at the last mip. The mask carries neither light nor relief.
          vec2 panel=vec2((vLocalPoint.x+3.364)/.958,(47.2181-vLocalPoint.y)/.674);
          float veil=texture2D(ochreMap,.25+.5*panel).r;
          float margin=max(abs(panel.x-.5),abs(panel.y-.5));
          float pigment=veil*(1.-smoothstep(.44,.51,margin))*(.94+.25*grain);
          base*=mix(vec3(1.),vec3(1.145,.719,.581),pigment);
        }else if(vLocalPoint.y>37.){
          base*=.88;
        }
        diffuseColor.rgb=(base*(1.-.12*intact)+powder*ash*exposed)*(1.-.39*topLip);
        infillRough=.115*ash+.085*sill+.064*topLip-.025*intact;
        infillSlope=vec2(grain,grain*.53)*(.034+.099*ash);
      }
    `).replace('#include <roughnessmap_fragment>',`
      #include <roughnessmap_fragment>
      roughnessFactor=clamp(roughnessFactor+infillRough,.36,1.);
    `).replace('#include <normal_fragment_maps>',`
      #include <normal_fragment_maps>
      // Only the crumbly lime disturbs the scanned normal. Up stays
      // vertical when the viewer orbits or the light rotates.
      vec3 limeUp=viewMatrix[1].xyz;
      normal=normalize(normal+infillSlope.x*cross(limeUp,nonPerturbedNormal)+infillSlope.y*limeUp);
    `).replace('#include <lights_fragment_end>',`
      #include <lights_fragment_end>
      // The paint sits behind the bracket arms, below the eave. The
      // plaster turns back farther than the face of the painted board.
      // Attenuate the diffuse sky, leaving pigments and sunlight alone.
      if(vInfill.z>1.5 || vInfill.w>=0.){
        float court=vInfill.z>1.5?.58:mix(.74,.51,smoothstep(.0,1.,vInfill.w));
        reflectedLight.indirectDiffuse*=court;
        reflectedLight.indirectSpecular*=court;
      }
    `)
  }
}
