import {BufferAttribute} from 'three'

// One detail lip has three separate strips (pan, face and folded return).
// Spend the original 48 triangles on the visible contour. Keep the seats at
// each end, including the two flared junctions at the hips. Fractions are
// across the half-width, depths relative to the original arc in millimetres.
const rim=[.067,.176,.265,.342,.437,.52,.636,1]
const drop=[11.6,2,7.5,8.1,5.6,-1.4,3.7,0]
const lobes=[...rim.map(x=>-x).reverse(),...rim]
const rows=[[-1,-.5,0,.5,1],[-1,-.75,-.5,0,.5,.75,1],lobes,[-1,0,1]]
// Join polylines by nearest interval midpoint. Splitting the strips keeps
// the sharp folds and their different tangent frames and colour islands.
const strip=[]
let start=0
for(let k=0;k<3;k++){
  const a=rows[k],b=rows[k+1],next=start+a.length
  let i=0,j=0
  while(i+1<a.length||j+1<b.length){
    const advance=j+1===b.length||a[i]+a[i+1]<b[j]+b[j+1]
    strip.push(start+i,next+j,advance?start+(++i):next+(++j))
  }
  start=next+b.length
}

function scallop(g,base,offset,depth,stamp,strength){
  const {position,normal,tangent,uv,color}=g.attributes
  const attrs=[position,normal,tangent,uv,color]
  for(const a of attrs){
    if(!a)continue
    const w=a.itemSize,src=a.array.slice(base*w,(base+54)*w)
    let out=base
    for(let k=0;k<6;k++){
      const low=k===3||k===4
      const row=rows[[0,1,1,2,2,3][k]]
      for(const [j,x] of row.entries()){
        const u=(x+1)*4,i=Math.min(7,Math.floor(u)),t=u-i
        for(let c=0;c<w;c++){
          const p=(9*k+i)*w+c
          a.array[out*w+c]=src[p]+t*(src[p+w]-src[p])
        }
        if(a===position){
          if(low){
            const d=drop[j<8?7-j:j-8]*depth*.001
            a.setY(out,a.getY(out)-d)
            a.setZ(out,a.getZ(out)+d*.26)
          }
          if(k===2||k===3)stamp.setXYZ(out,(x+1)/2,k-2,strength)
        }
        out++
      }
    }
  }
  const index=g.index.array
  for(let j=0;j<strip.length;j++)index[offset+j]=base+strip[j]
}

// Only the circular sleeves and the drips use this particular row layout.
// Secondary ridge sleeves share the same material but have no drip apron.
export function fitDrips(g,m){
  if(!(m===42||m?.name==='cap2_ceramic42')||g.hasAttribute('dripFace'))return
  const p=g.attributes.position
  const stamp=new BufferAttribute(new Uint8Array(p.count*3),3,true)
  g.setAttribute('dripFace',stamp)
  const far=g.userData.sid!=null
  // The far mesh retains five stations on each exposed edge. Its index
  // order comes from disks() in scripts/build-overview.mjs (22 triangles).
  const sleeve=far?16:32,apron=far?22:48,width=far?28:54
  const n=(g.index.count/3-apron)/(sleeve+apron)
  if(!Number.isInteger(n)||n<30||p.count!==n*(far?18:34)+(n+1)*width)return
  const first=p.count-(n+1)*width
  const offset=Math.round(p.getX(first)*100)
  // 2020, photo (6). From the SE hip, the third complete SE trough
  // and the fifth on the east have distinct flowers. Elsewhere mix
  // softened round impressions and deeper cuts, fixed per original row.
  // The first shoulder x identifies the two asymmetric rows in both LODs.
  const observed=n===40 ? (
    Math.abs(p.getX(first)+5.81529)<.0001 ? 37 :
    Math.abs(p.getX(first)+5.88140)<.0001 ? 5 : null) : null
  for(let j=0;j<=n;j++){
    const i=first+j*width
    const slot=j<n-1?j+1:j===n?n:0
    const clear=slot===observed
    const faint=observed && Math.abs(slot-observed)===1
    const wear=.5+.5*Math.sin(1.71*slot+offset*7.37+n*.17)
    const deep=clear||(!faint&&wear>.69)
    const strength=clear ? 1 : faint ? .46 : deep ? .81+.18*wear : .33+.61*wear
    const depth=clear?1:.75+.24*wear
    if(far){
      // Packed order: five pairs on the face, five on the return.
      for(let k=0;k<5;k++){
        const top=i+[10,13,15,17,19][k],bottom=i+[11,12,14,16,18][k]
        stamp.setXYZ(top,k*.25,0,strength)
        stamp.setXYZ(bottom,k*.25,1,strength)
        const d=deep?[0,.001,.0116,.001,0][k]*depth:0
        if(d)for(const id of [bottom,i+[20,22,24,25,27][k]]){
          p.setY(id,p.getY(id)-d)
          p.setZ(id,p.getZ(id)+d*.26)
        }
      }
    }else if(deep){
      scallop(g,i,3*(sleeve*n+apron*j),depth,stamp,strength)
    }else{
      for(let k=0;k<18;k++)stamp.setXYZ(i+18+k,(k%9)/8,Number(k>=9),strength)
    }
  }
}
