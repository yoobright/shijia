import {MathUtils} from 'three'
import {lunarSurface,samples} from './lunar-surface.js'

const {smoothstep,lerp}=MathUtils
export const radius=69,size=2*radius+24

// Orthographic LROC albedo and LOLA elevations. Take central differences
// once, with slight relief exaggeration for a disc only a few dozen pixels wide.
const field=()=>new Float32Array(samples*samples)
const albedo=field(),slopeX=field(),slopeY=field()
const data=atob(lunarSurface)
const elevation=i=>(data.charCodeAt(i)&15)*.5
const spacing=2*1737.4/samples // projected kilometres per sample
const slopeScale=2.4/(2*spacing)
for(let i=0;i<data.length;i++){
  albedo[i]=12-(data.charCodeAt(i)>>4)
  if(i<samples||i>=data.length-samples||i%samples===0||i%samples===samples-1)continue
  slopeX[i]=(elevation(i+1)-elevation(i-1))*slopeScale
  slopeY[i]=(elevation(i+samples)-elevation(i-samples))*slopeScale
}
function sample(field,x,y){
  if(x<0||y<0||x>=samples-1||y>=samples-1)return 0
  const i=Math.floor(x),j=Math.floor(y),p=j*samples+i
  return lerp(lerp(field[p],field[p+1],x-i),lerp(field[p+samples],field[p+samples+1],x-i),y-j)
}
// Project each chord onto the direction of the Sun. Its lit interval
// runs from (1 - 2k) * halfChord to halfChord. Soften both ends equally
// to keep the illuminated area, even for a very narrow crescent.
function chordLight(x,y,q,edge){
  const half=Math.sqrt(Math.max(0,1-y*y))
  return smoothstep(x-q*half,-edge,edge)-smoothstep(x-half,-edge,edge)
}
export function moonFace(pixels,moon,sky=false,cloud=0){
  const {observedIllumination:k,tilt,apparentAltitude:h,semidiameter:r}=moon
  const angle=tilt*Math.PI/180,dx=Math.sin(angle),dy=-Math.cos(angle)
  const warm=sky?1-smoothstep(h,0,24):0
  const edge=(sky?1.45+1.5*warm+6*cloud:1)/radius
  const step=edge*.45,q=1-2*k
  const pole=moon.pole*Math.PI/180,c=Math.cos(pole),s=Math.sin(pole)
  const lateral=2*Math.sqrt(k*(1-k))
  const sunX=lateral*(c*dx+s*dy),sunY=lateral*(c*dy-s*dx)
  for(let y=0,i=0;y<size;y++)for(let x=0;x<size;x++,i++){
    const u=(x+.5-size/2)/radius,v=(y+.5-size/2)/radius
    const along=u*dx+v*dy,across=v*dx-u*dy
    let light=chordLight(along,across,q,edge)
    // Match the penumbra across the chords, including the two tips.
    if(sky)light=(6*light
      +4*(chordLight(along,across-step,q,edge)+chordLight(along,across+step,q,edge))
      +chordLight(along,across-2*step,q,edge)+chordLight(along,across+2*step,q,edge))/16
    if(!light){pixels[i*4+3]=0;continue}
    const horizon=sky?smoothstep(h/r-v,0,.09):1
    const a=c*u+s*v,b=c*v-s*u
    const tx=(1+a)*samples/2-.5,ty=(1+b)*samples/2-.5
    const shade=sample(albedo,tx,ty)*5.3*(1-.65*cloud)
    const haze=warm*(.8+.2*v)
    let brightness=1
    if(sky){
      // Project the measured slopes onto the sphere's tangent plane.
      // The Sun's component towards the viewer is 2k-1, i.e. -q.
      const z=Math.sqrt(Math.max(.008,1-u*u-v*v))
      const incidence=lateral*along-q*z
      const gx=sample(slopeX,tx,ty),gy=sample(slopeY,tx,ty)
      const mu=Math.max(0,incidence-gx*(sunX-a*incidence)-gy*(sunY-b*incidence))
      // Lunar-Lambert reflection mixes Lommel-Seeliger backscatter and
      // diffuse light. Let the night sky show through at grazing incidence.
      const reflected=.64*2*mu/(mu+z)+.36*mu
      brightness=(.06+.94*Math.min(1,reflected)**.68)*(1-.13*(1-z)**2)
    }
    pixels[i*4]=253-shade+8*haze
    pixels[i*4+1]=251-.98*shade-26*haze
    pixels[i*4+2]=239-.78*shade-60*haze
    pixels[i*4+3]=255*light*horizon*brightness*(sky ? .96-.17*haze : 1)
  }
  return {dx,dy,warm}
}
