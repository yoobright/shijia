// Rebuild the close-view pigment strip, offline. Requires ImageMagick 7.
// Yumeto, Wikimedia Commons, CC BY-SA 4.0. See THIRD_PARTY_NOTICES.txt.
// No RGB from the oblique plates survives. Keep only local contrast
// on visible lime, with the brackets, lettering, cross and cables masked.
import {execFileSync} from 'node:child_process'
import {writeFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {porchWall} from '../src/infill-geometry.js'
import assert from 'node:assert/strict'

const W=1536,H=84
const asset=s=>fileURLToPath(new URL('../assets/'+s,import.meta.url))
const read=(path,...region)=>execFileSync('magick',[path,...region,'-depth','8','rgba:-'],{maxBuffer:3<<20})
const strips=[]
// Survey stations split the image into six fields. Values are the
// station, upper seam and sill in cropped plate pixels, left to right.
// Each polygon denotes a surviving piece, not a reconstruction behind
// a sign or underneath a bracket. Do not mirror across an octant.
const bound=(porchWall.r+porchWall.front)*(Math.SQRT2-1)
const stations=[-bound,-4.216,-2.226,0,2.226,4.216,bound]
const photos=[
  ['se0',462,846,[[18,35,108],[314,35,108],[587,34,109],[910,32,108],[1231,26,101],[1511,24,97],[1794,21,94]],[
    [119,40,178,40,178,106,101,105,105,65],
    [436,36,496,35,507,65,521,84,542,86,547,105,435,107],
    [695,34,809,31,824,53,827,76,852,87,872,87,873,104,624,104,635,88,665,77],
    [1005,31,1126,30,1151,76,1180,84,1194,98,947,103,960,85,985,80,998,60],
    [1314,28,1474,24,1485,48,1484,78,1451,77,1420,90,1416,97,1265,98,1274,84,1295,75],
    [1547,25,1690,24,1713,58,1735,76,1734,91,1609,93,1596,81,1538,77,1537,44]
  ]],
  ['ne0',438,800,[[-6,24,96],[294,27,99],[571,31,104],[882,38,108],[1183,43,112],[1454,46,117],[1738,50,120]],[
    [127,28,266,27,270,45,269,79,213,79,207,95,158,95,144,80,108,65],
    [335,29,479,31,493,66,509,84,527,86,533,101,395,100,384,84,321,79,322,56],
    [666,39,789,40,802,79,814,89,840,94,842,104,611,102,617,91,646,82],
    [971,43,1090,44,1102,77,1117,90,1142,94,1147,108,916,106,924,94,946,88,957,67],
    [1276,46,1416,48,1430,74,1428,93,1384,94,1379,112,1220,110,1231,95,1251,92],
    [1491,48,1625,50,1647,85,1652,109,1663,115,1531,114,1526,101,1476,98,1479,72]
  ]],
  ['no0',619,902,[[-6,48,126],[310,42,122],[620,38,118],[965,31,113],[1310,24,109],[1624,20,103],[1934,17,100]],[
    [119,52,271,46,284,73,284,98,221,100,210,120,80,122,97,94],
    [353,45,522,41,540,84,558,90,558,114,404,116,397,101,340,99,340,69],
    [1408,29,1590,24,1598,77,1539,80,1527,102,1358,106,1360,87,1396,75],
    [1662,23,1833,22,1857,62,1911,88,1910,95,1727,99,1705,83,1653,79,1651,52]
  ]],
  ['we0',433,758,[[-10,15,79],[265,25,87],[520,31,95],[813,37,106],[1096,37,106],[1355,35,103],[1620,32,99]],[
    [116,20,233,23,246,44,246,63,195,64,190,80,62,76,88,59],
    [302,28,436,32,448,54,467,70,479,73,481,92,342,87,325,70,290,68,292,45],
    [612,36,714,39,735,72,754,81,774,82,776,102,567,94,573,82,596,75],
    [911,40,1003,39,1024,69,1044,79,1056,84,1058,101,848,102,857,85,880,72],
    [1183,39,1316,36,1330,61,1332,83,1280,84,1271,99,1141,102,1147,82,1166,76],
    [1475,39,1527,37,1549,70,1575,86,1574,96,1472,98]
  ]]
]

// Both receding returns can be read in the uncropped 3072 x 4096
// western view, 20250604_Ying_Xian_Muta_(081824).jpg. The south end
// of the SW face is obscured by the plaque. Leave it unpainted.
// Crop-relative coordinates. Pack two half-width strips into one row.
const returns=[
  ['nw',0,2976,760,295,[[52,227,279],[133,197,248],[228,163,215],[344,122,176],[474,76,133],[589,37,94],[700,0,58]],[
    [90,221,118,209,130,215,121,248,77,262,77,249],
    [159,194,184,184,195,204,207,207,201,225,149,238,147,225],
    [275,153,296,145,303,166,322,173,315,193,268,208,261,201,270,192],
    [389,115,408,107,421,120,436,125,445,143,372,176,376,149],
    [516,64,571,45,575,68,566,100,500,124,500,104,512,89],
    [614,22,627,27,635,38,677,36,675,50,645,56,635,84,604,91,600,72]
  ]],
  ['sw',2437,2980,635,325,[[32,47,111],[184,100,163],[311,142,205],[435,186,244],[538,222,279],[631,254,307],[713,282,336]],[
    [83,67,143,88,153,116,169,156,92,128,89,112,74,110,73,80],
    [251,133,266,139,279,180,269,189,221,174,226,152,245,145],
    [377,175,398,178,410,217,415,230,353,217,344,198,376,185],
    [475,229,492,221,499,227,497,254,467,248]
  ]]
]
const index=process.argv.indexOf('--west')
const checking=process.argv.includes('--check')
const west=index<0?null:process.argv[index+1]
if(!checking&&!west)throw Error('Pass --west and the original western photograph (081824)')

function margin(points,x,y){
  let inside=false,d2=1000
  for(let j=points.length-2,k=0;k<points.length;j=k,k+=2){
    const a=points[j],b=points[j+1],u=points[k]-a,v=points[k+1]-b
    if((y>b)!==(y>points[k+1])&&x<a+(y-b)*u/v)inside=!inside
    const t=Math.max(0,Math.min(1,((x-a)*u+(y-b)*v)/(u*u+v*v)))
    d2=Math.min(d2,(x-a-u*t)**2+(y-b-v*t)**2)
  }
  return inside?Math.min(1,Math.sqrt(d2)/7):0
}

const lerp=(a,b,t)=>a+(b-a)*t
function extract(path,left,top,posts,polys,width=1960,height=144,span=W){
  const pixels=read(path,'-crop',width+'x'+height+'+'+left+'+'+top,'+repage')
  assert.equal(pixels.length,4*width*height)
  // Work on log luminance. Estimate the broad exposure from neighbouring
  // plaster only, never from black lettering, timber or a cast shadow.
  const luma=new Float32Array(width*height),weights=new Float32Array(luma.length)
  for(const poly of polys){
    const xs=poly.filter((_,i)=>!(i%2))
    const end=Math.max(...xs)
    for(let x=Math.min(...xs);x<=end;x++)for(let y=0;y<height;y++){
      const s=x+width*y,a=4*s
      weights[s]=Math.max(weights[s],margin(poly,x,y))
      luma[s]=Math.log(8+.21*pixels[a]+.72*pixels[a+1]+.07*pixels[a+2])
    }
  }
  const strip=Buffer.alloc(span*H,128)
  for(let i=0;i<span;i++){
    const x=bound*(2*(i+.5)/span-1)
    let j=0
    while(x>stations[j+1])j++
    const t=(x-stations[j])/(stations[j+1]-stations[j])
    const [u,y0,y1]=posts[j].map((a,h)=>lerp(a,posts[j+1][h],t))
    if(u<1||u>=width-1)continue
    for(let r=8;r<H-8;r++){
      const v=lerp(y0,y1,(r-8+.5)/(H-16))
      if(v<1||v>=height-1)continue
      const ix=Math.floor(u),iy=Math.floor(v)
      const s=ix+width*iy
      const w=weights[s]
      if(!w)continue
      const d=r*span+i
      let light=0,count=0
      for(let b=Math.max(0,iy-14);b<=Math.min(height-1,iy+14);b+=2){
        for(let a=Math.max(0,ix-22);a<=Math.min(width-1,ix+22);a+=2){
          const m=a+width*b
          light+=luma[m]*weights[m]
          count+=weights[m]
        }
      }
      if(count<8)continue
      const a=lerp(luma[s],luma[s+1],u-ix)
      const b=lerp(luma[s+width],luma[s+width+1],u-ix)
      let ground=light/count
      if(span<W){
        // Oblique crops are narrow. Avoid a dark, foreshortened
        // outline raising the surrounding plaster. Centre on a
        // robust local midtone within each mask before unwarping.
        const values=[]
        for(let yy=Math.max(0,iy-11);yy<Math.min(height,iy+12);yy+=2){
          for(let xx=Math.max(0,ix-13);xx<Math.min(width,ix+14);xx+=2){
            const n=xx+width*yy
            if(weights[n]>.5)values.push(luma[n])
          }
        }
        if(values.length>8){
          values.sort((a,b)=>a-b)
          ground=lerp(ground,values[values.length>>1],.82)
        }
      }
      const signal=lerp(a,b,v-iy)-ground
      // Fade continuously into neutral grey at cut edges. Each row
      // encodes a logarithmic residual, not a lit colour or decal.
      strip[d]=Math.round(128+w*Math.max(-120,Math.min(120,441*signal)))
    }
  }
  return strip
}
for(const [k,...region] of photos)strips.push(extract(asset('plates/'+k+'-real.webp'),...region))
if(west){
  const back=Buffer.alloc(W*H,128)
  for(const [j,[,left,top,w,h,posts,polys]] of returns.entries()){
    const half=extract(west,left,top,posts,polys,w,h,W/2)
    for(let y=0;y<H;y++)half.copy(back,(2*y+j)*W/2,y*W/2,(y+1)*W/2)
  }
  strips.push(back)
}
const name='murals/porch-wash.webp'
const raw=Buffer.concat(strips)
if(!checking){
  const data=execFileSync('magick',['-size',W+'x'+(strips.length*H),'-depth','8','gray:-',
    '-define','webp:method=6','-quality','84','webp:-'],{input:raw})
  writeFileSync(asset(name),data)
  console.log('Six porch pigment fields,',data.length,'bytes')
}
// Allow for minor differences between versions of the WebP codec.
const decoded=read(asset(name))
assert.equal(decoded.length,4*W*H*5)
for(let j=0;j<strips.length;j++){
  let energy=0,error=0,edges=0
  for(let i=0;i<W*H;i++){
    const n=j*W*H+i,v=decoded[4*n]
    energy+=(raw[n]-128)**2
    error+=(v-raw[n])**2
    if(i<3*W||i>=W*(H-3))edges+=Math.abs(v-128)
    assert.equal(decoded[4*n+3],255)
  }
  assert(energy>W*H*8**2&&error<energy*.045&&edges<6*W*3,photos[j]?.[0]??'western returns')
}

// Also check each half when the caller has only the published WebP.
for(const side of [0,1]){
  let energy=0
  for(let y=0;y<H;y++)for(let x=0;x<W/2;x++){
    const v=decoded[4*((4*H+y)*W+side*W/2+x)]
    energy+=(v-128)**2
    if(y<3||y>=H-3||x<3||x>=W/2-3||side===1&&x>W*.39)assert(Math.abs(v-128)<=5)
  }
  assert(energy>W/2*H*8**2)
}
