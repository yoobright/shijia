// Offline pigment plate for the fifth-storey caisson. No light or timber
// colour is baked into the residual-paint mask. See docs/roof-frame.md.
// Usage: node scripts/paint-well.mjs (requires ffmpeg with libwebp).
import {execFileSync} from 'node:child_process'
import {readFileSync,writeFileSync,renameSync} from 'node:fs'
import assert from 'node:assert/strict'

const side=1024,scale=2,N=side*scale
const pixels=Buffer.alloc(N*N*4)
const clamp=x=>Math.max(0,Math.min(1,x))
const hermite=x=>x*x*(3-2*x)
function value(x,y){
  let v=Math.imul(x,1442695041)^Math.imul(y,747796405)
  v=Math.imul(v^v>>>16,2246822507)
  return ((v^v>>>13)>>>0)/4294967296
}
function noise(x,y){
  const i=Math.floor(x),j=Math.floor(y),p=hermite(x-i),q=hermite(y-j)
  const a=value(i,j)*(1-p)+value(i+1,j)*p
  const b=value(i,j+1)*(1-p)+value(i+1,j+1)*p
  return a*(1-q)+b*q-.5
}
const mud=[127,71,51],ground=[190,145,100],chalk=[207,187,140],gold=[202,164,78]
const ink=[56,45,39],blue=[40,71,115],azurite=[51,89,148],leaf=[75,100,78],umber=[96,64,37]
const side45=Math.SQRT1_2,w=Math.SQRT2-1
const oct=(x,y)=>Math.max(Math.abs(x),Math.abs(y),(Math.abs(x)+Math.abs(y))*side45)
// An abbreviated, angular roundel. Lettering within the small medallions
// cannot be read consistently, so retain only the radial and hooked forms.
function brocade(x,y){
  const v=(y-846)/146,u=x/214+.5*(Math.round(v)%2)
  const a=Math.abs(u-Math.round(u)),b=Math.abs(v-Math.round(v))
  const radius=oct(a,b*.87)
  if(radius>.423){
    const i=(.5-a)*4.6,j=(.5-b)*4.6
    const petal=Math.min(Math.hypot(i-.36,j*1.34),Math.hypot(j-.36,i*1.34))
    if(petal<.24)return mud
    if(petal<.34)return chalk
    if(petal<.43)return umber
    if(i+j<1.39)return ground
    return chalk
  }
  if(radius>.407)return umber
  if(radius>.389)return gold
  if(radius>.347)return blue
  if(radius>.314)return azurite
  if(radius>.287)return blue
  if(radius>.252)return chalk
  if(radius>.231)return gold
  if(radius>.202)return blue
  const h=u-Math.round(u),j=(v-Math.round(v))*.87
  // A small, worn seal in the centre of the painted octagon.
  if(Math.abs(h)<.016&&j<.043&&j>-.164)return gold
  if(a<.117&&Math.abs(j+.093)<.014)return gold
  if(a<.141&&Math.abs(j+.026)<.014)return gold
  if(a<.121&&Math.abs(j-.04)<.013)return gold
  if(h>0&&h<.078&&Math.abs(j-.089)<.015)return gold
  if(Math.abs(h-.056)<.014&&j>.051&&j<.161)return gold
  if(Math.abs(Math.max(Math.abs(h+.069),Math.abs(j-.105))-.042)<.015)return gold
  return radius>.131?blue:leaf
}
function paint(u,r,k){
  const edge=Math.min(r*w-Math.abs(u)-36,1495-r)
  if(edge<8)return ink
  if(edge<20)return mud
  if(edge<25)return gold
  if(edge<35)return umber
  if(r<613){
    // Three broken or unbroken painted lines, schematic ordering.
    const bar=(r-437)/52
    const j=Math.round(bar)
    if(Math.abs(j)<2&&Math.abs(bar-j)<.335&&Math.abs(u)<97){
      if(!(k&(1<<(j+1)))||Math.abs(u)>15)return Math.abs(bar-j)>.255?umber:gold
    }
    return r<350?mud:r<363||r>596?gold:blue
  }
  if(r<834){
    const dx=Math.abs(u)/1.06,dy=Math.abs(r-719)
    const rim=Math.hypot(dx,dy+dx*.2)
    if(rim<38)return Math.max(dx,dy)<21?chalk:ink
    if(rim<46)return gold
    if(Math.abs(rim-61-11*Math.cos(8*Math.atan2(dx,dy)))<7)return gold
    if(rim<78)return leaf
    if(rim<89)return ink
    if(rim<102)return chalk
  }
  return brocade(u,r)
}
const angles=Array.from({length:8},(_,i)=>[Math.sin(Math.PI*i/4),Math.cos(Math.PI*i/4)])
for(let j=0;j<N;j++)for(let i=0;i<N;i++){
  const x=3200*((i+.5)/N-.5),y=3200*(.5-(j+.5)/N)
  const k=(Math.round(Math.atan2(x,y)*4/Math.PI)+8)%8
  const [s,c]=angles[k]
  const a=x*c-y*s,b=x*s+y*c
  if(b>1541||b<118)continue
  const d=noise(x/58,y/60),grain=noise(a/55,b/4),spark=value(i,j)-.5
  const u=a+6*d+2*grain+spark*1.8,r=b+5*noise(x/31,y/40)+grain+spark
  const coarse=noise(a/274+34*k,b/171)
  const middle=noise(x/90,y/70+13)
  const fine=noise(a/17,b/13)+.45*noise(a/8,b/5)
  const board=(b-1515)/155,idx=Math.floor(board)
  const joint=board-idx
  const crack=joint<.016||joint>.988
  // Most loss occurs on a few exposed planks. Keep intact regions
  // coherent at distance. Neither face alignment nor lacunae are surveys.
  let survival=[-.04,.07,.31,.21,-.06,.31,.33,.26][k]
  if((k===0||k===4)&&b<1210&&b>270)survival-=.25
  if(k===4&&a<-20)survival+=.31
  if(k===1&&b>1180)survival-=.34
  if(k===7&&Math.abs(a)<182)survival-=.19
  if(b<335)survival-=.35
  if(b>1145&&k===0)survival-=.18
  const site=survival+.72*coarse+.39*middle+.46*(value(idx,k)-.5)
  const film=hermite(clamp(.6+4*(site+.34*fine+.143*grain+.12*spark)))
  const albedo=paint(u,r,k)
  const tone=(crack?.47:1)*(1+.09*coarse+.08*fine+.083*grain+.09*spark)
  const p=(j*N+i)*4
  for(let q=0;q<3;q++)pixels[p+q]=Math.round(albedo[q]*tone)
  pixels[p+3]=Math.round(232*film)
}
const encoded=execFileSync('ffmpeg',['-v','error','-f','rawvideo','-pix_fmt','rgba','-video_size',N+'x'+N,
  '-i','pipe:0','-vf','scale='+side+':'+side+':flags=lanczos,lut=a=round(val/32)*32','-pix_fmt','yuva420p','-c:v','libwebp',
  '-compression_level','6','-q:v','76','-frames:v','1','-f','webp','pipe:1'],{input:pixels})
const dest='assets/details/fifth-well.webp'
if(process.argv.includes('--check'))assert.deepEqual(readFileSync(dest),encoded)
else{
  writeFileSync(dest+'.tmp',encoded)
  renameSync(dest+'.tmp',dest)
}
console.log('Eight coffer panels',side,encoded.length)
