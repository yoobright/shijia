import rows from './eave-rows.json' with {type:'json'}

// Local y bands separate the six eaves in both GLBs, before floor explosion.
// Pitch, radius (metres) and the centre pan's lip V are from the meshes.
// Lift is the swept corner run-in, wing is its additional plan reach.
// Lap scales are photo estimates against the 5 × 7 clay atlas. The shorter
// pans below the spire show about 13 / 12 / 11 / 10 courses clear of mortar.
// The north and west porch both show runs of collars at about 1.05–1.22
// local pitches. A 357 mm exposed length is a photo fit, not the
// manufactured tile length. Keep the other exposures independent.
export const porchCap=.608
export const eaves=[
  {below:13, lipV: 8.95215, lift:4.70, wing:0.227, depth:6.055, pan:.720, cap:.470, ochre:.12},
  {below:19, lipV: 5.89258, lift:3.44, wing:0.198, depth:4.106, pan:.720, cap:.470, ochre:.28},
  {below:28, lipV: 2.76465, lift:3.21, wing:0.309, depth:3.707, pan:.720, cap:.470, ochre:.45},
  {below:37, lipV:  .22974, lift:2.95, wing:0.240, depth:3.397, pan:.720, cap:.470, ochre:.57},
  {below:45, lipV:-3.02490, lift:3.02, wing:0.193, depth:3.163, pan:.720, cap:.470, ochre:.66},
  {below:60, lipV:-6.85254, lift:3.31, wing:0.208, depth:11.008, pan:.625, cap:.468, ochre:1}
].map((fit,i)=>{
  const front=rows.eaveRadiusMm[i]/1000
  const pitch=2*Math.tan(Math.PI/8)*front/(rows.ordinaryPerFace[i]+1)
  return {...fit,front,pitch,radius:rows.diameterMm[i]/2000}
})

// Keep mortar and ceramic shading on the same six local slopes.
export const slope=`
  vec2 limits=${eaves.map(({front,wing,depth,below},i)=>
    (i===eaves.length-1?'':`p.y<${below}.?`)+
    `vec2(${(front-depth).toFixed(3)},${(front+wing).toFixed(3)})`).join(':')};
  float run=p.z-limits.x;
  float toLip=limits.y-p.z;
`

// One program for all levels. Interpolate only the pitch and clay tint
// needed by the fragment shader, alongside the roll axis and angle.
export const tileRegistration=eaves.map(({below,pitch,radius,lipV,lift,wing,front,depth,pan,cap,ochre},i)=>{
  const branch=i===eaves.length-1?'':`if(position.y<${below}.)`
  return `${i?'else ':''}${branch}{
    tileSize=vec4(${pitch.toFixed(7)},${radius},${lipV},${front});
    level=${i};
    hip=vec2(${lift},${wing});
    exposure=vec4(${cap},${pan},${depth},${ochre.toFixed(2)});
  }`
}).join('\n')

// Frame the joint obliquely. Match the north porch and the five south
// photographs. The right-hand detail in each plate returns to this view.
export const hipStudies=Object.fromEntries(
  ['no0','so1','so2','so3','so4','roofseat'].map((photo,i)=>{
    const name=['副阶','一层','二层','三层','四层','五层'][i]
    const y=[10.013,14.779,23.539,32.271,40.596,48.186][i]
    const z=(eaves[i].front-1.08)*(i===0?-1:1)
    return [photo,{
      key:'shoulder'+i,
      labels:[name+'翼角',name+' · '+(i===0?'西北':'东南')+'翼角与脊脚'],
      camera:[.397*z,y,z,i===0?167:-13,24,1.76,2.48,32,i||1]
    }]
  })
)
