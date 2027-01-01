import {DataTexture,LinearFilter,LinearMipmapLinearFilter} from 'three'

// One tile die, unrolled between the two curved arrises. Reconstruct the
// visible flower, paired leaves and rim of the 2020 SE second-floor detail.
// Only height and slopes are stored. Incident light comes from the scene.
let die
function earthenware(){
  if(die)return die
  const w=384,h=96,c=document.createElement('canvas')
  c.width=w;c.height=h
  const ctx=c.getContext('2d',{willReadFrequently:true})
  ctx.translate(w/2,0)
  ctx.lineCap='round'
  function draw(path,gray,width){
    const curve=new Path2D(path)
    ctx.fillStyle=ctx.strokeStyle='rgb('+gray+','+gray+','+gray+')'
    if(width){ctx.lineWidth=width;ctx.stroke(curve)}
    else ctx.fill(curve)
  }
  draw('M-192 10H192 M-192 88H192',225,12)
  draw('M-192 2H192 M-192 94H192',135,5)
  draw('M-181 20Q0 16 181 20',126,3)
  for(let i=0;i<2;i++){
    ctx.save()
    if(i){ctx.scale(-1,1);ctx.translate(0,-1)}
    // Branch with an upturned terminal leaf, a second shoot on the
    // underside, and incised ribs in the broader leaves.
    draw('M10 56C42 47 59 60 82 50S120 38 134 47',184,5)
    draw('M31 53Q28 36 17 27Q39 25 43 49Q41 53 31 53 M46 50Q42 38 46 26Q59 43 73 49Q55 55 46 50',215)
    draw('M60 25Q86 22 95 38Q93 47 76 44Q64 42 60 25 M96 36Q102 21 124 24Q116 38 96 36',203)
    draw('M23 66Q39 48 62 58Q56 77 29 77Q34 72 23 66 M66 62C84 48 94 58 108 56Q91 80 65 72Z',216)
    draw('M101 48Q131 34 144 59Q124 69 101 48',181)
    draw('M34 71L49 61 M73 67L93 60 M68 29L86 40 M28 32L37 47 M112 48L125 52',80,2.9)
    ctx.restore()
  }
  for(let i=0;i<7;i++){
    ctx.save()
    ctx.translate(0,52)
    ctx.rotate(2*Math.PI*i/7+.09)
    draw('M-3 -4Q-15 -20 0 -28Q14 -21 4 -4Z',230)
    draw('M0 -9L1 -19',145,2.5)
    ctx.restore()
  }
  draw('M-7 52A7 7 0 1 0 7 52A7 7 0 1 0 -7 52',255)
  // Round the shoulders of the stamped clay. Two short separable passes
  // avoid a platform-dependent canvas blur and keep the die mip-safe.
  const texels=ctx.getImageData(0,0,w,h).data
  let data=new Float32Array(w*h),tmp=new Float32Array(w*h)
  for(let i=0;i<data.length;i++)data[i]=texels[4*i]*texels[4*i+3]/65025
  for(const step of [1,w,1,w]){
    for(let i=2*step;i<data.length-2*step;i++){
      tmp[i]=(data[i-step*2]+data[i+step*2]+3*(data[i-step]+data[i+step])+4*data[i])/12
    }
    ;[data,tmp]=[tmp,data]
  }
  for(let i=0;i<data.length;i++){
    texels[i*4]=128+254*((data[i-1]||0)-(data[i+1]||0))
    texels[i*4+1]=128+254*((data[i-w]||0)-(data[i+w]||0))
    texels[i*4+2]=255*data[i]
    texels[i*4+3]=255
  }
  die=new DataTexture(new Uint8Array(texels.buffer),w,h)
  die.magFilter=LinearFilter
  die.minFilter=LinearMipmapLinearFilter
  die.generateMipmaps=true
  die.anisotropy=4
  die.needsUpdate=true
  return die
}
export function flowerFinish(shader){
  // Source-only checks and prelink need the declaration, not a rasterised die.
  shader.uniforms.earthenDie={get value(){return earthenware()}}
  const varying='varying vec3 vDrip;\n'
  shader.vertexShader='attribute vec3 dripFace;\n'+varying+shader.vertexShader.replace(
    '#include <begin_vertex>','#include <begin_vertex>\nvDrip=lipPart==1?dripFace:vec3(0.);')
  shader.fragmentShader='uniform sampler2D earthenDie;\n'+varying+shader.fragmentShader.replace(
    '#include <normal_fragment_maps>',`
      #include <normal_fragment_maps>
      // The two flower rims and centre share a mip footprint, even on
      // a shallow view of the yawed last two drips beside the hip.
      vec2 dieDx=dFdx(vDrip.xy),dieDy=dFdy(vDrip.xy);
      if(vDrip.z>.01){
        // The separated side of a tile is always a full UV chart.
        vec2 field=vLocalPoint.xy*vec2(69.,98.)+turn;
        float scuff=stain(field)+.65*stain(field*2.41);
        vec2 coords=vDrip.xy+vec2(.004*scuff,.019*fleck);
        float side=1.-smoothstep(.337,.49,abs(coords.x-.5));
        float rim=smoothstep(.27,.42,abs(coords.y-.5));
        float strength=mix(vDrip.z,.60+.40*vDrip.z,rim);
        // Measure minification before displacing the stamp. The tiny random
        // jitter must not make the relief pop along triangle diagonals.
        float relief=side*strength*(1.-smoothstep(.065,.28,
          max(fwidth(vDrip.y),4.*fwidth(vDrip.x))));
        float topRoll=1.-smoothstep(.0,.123,vDrip.y);
        float bottomRoll=smoothstep(.881,1.,vDrip.y);
        float bevel=max(topRoll,bottomRoll);
        relief*=1.-bevel;
        relief*=clamp(.97+.44*scuff+.16*wash,.28,1.);
        vec3 stamp=textureGrad(earthenDie,coords,dieDx,dieDy).rgb;
        // The die fades into untooled clay where the side enters a
        // collar. Let its fine recesses survive where the flowers resolve.
        // A narrow rolled fillet above the petal, with wear that
        // continues from the turned-under face. Keep the two strongest
        // photo impressions distinguishable even on heavily worn rims.
        float line=vDrip.y-.165+.022*scuff;
        float roll=side*stampFocus*(1.-smoothstep(.01,.102,abs(line)))*(1.-.74*loss);
        float depth=relief*stampFocus*(1.18-.52*loss);
        roughnessFactor=clamp(roughnessFactor+depth*(.052-.113*stamp.b),.70,.985);
        vec2 slopes=(stamp.rg-vec2(128./255.))*1.92;
        #if defined(USE_NORMALMAP_TANGENTSPACE)
          // The stamped strip has an uneven number of vertices along the
          // two edges. Re-orthogonalise each tangent frame at the sample.
          vec3 alongDie=normalize(tbn[0]-normal*dot(normal,tbn[0]));
          vec3 downDie=cross(normal,alongDie);
          downDie*=sign(dot(tbn[1],downDie));
          normal=normalize(normal+depth*(slopes.x*alongDie+slopes.y*downDie)
            +downDie*(.31*bottomRoll-.39*topRoll+6.4*line*roll));
        #endif
        // Lime caught on the high spots, darker shallow recesses.
        diffuseColor.rgb*=1.+(1.-bevel)*(.17*side+.12*scuff)+depth*(.85*stamp.b-.32)+roll*(.24-5.1*max(line,0.));
      }
    `)
}
