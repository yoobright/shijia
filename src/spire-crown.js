// The upper work is split across four source primitives and shares two
// material batches with the canopy in the two streamed resolutions.
import {BufferAttribute,Vector3} from 'three'
import {hangingChain} from './return-chain.js'
const tau=2*Math.PI,degree=tau/360
const origin=62.495
// Unit east and south offsets per metre of rise above the eight stays.
// Preserve the datum of each turned part. Tip height includes the bevel.
const east=.064,south=.022,inverse=1/Math.hypot(1,east,south)
const horizontal=(1-inverse)/(east*east+south*south)
function axial([x,y,z],normal=false){
  const h=normal?y:y-origin
  const offset=x*east+z*south
  const shift=(normal?h*inverse:h)-offset*horizontal
  return [x+east*shift,(normal?y*inverse:y)-offset*inverse,z+south*shift]
}
function point(a,y,r,d=0){
  const s=Math.sin(a),c=Math.cos(a)
  return [s*r+c*d,y,c*r-s*d]
}

// Keep the cap triangles and discard unused vertices. The expanded GLB
// can have interleaved attributes. Read them through the Three accessors.
function mill(g,merged){
  const P=[],N=[],U=[],C=[],I=[]
  let upper=false
  function push(p,n,light,u=0,v=0){
    const id=P.length/3,c=Math.round(255*light)
    P.push(...(upper?axial(p):p))
    N.push(...(upper?axial(n,true):n))
    U.push(u,v)
    C.push(c,c,c,255)
    return id
  }
  if(merged){
    const {position:p,normal:n,uv,color}=g.attributes,seen=new Map(),idx=g.index.array
    function copy(i){
      if(!seen.has(i)){
        const k=push([p.getX(i),p.getY(i),p.getZ(i)],[n.getX(i),n.getY(i),n.getZ(i)],
          color.getX(i),uv.getX(i),uv.getY(i))
        C[4*k+1]=Math.round(255*color.getY(i))
        C[4*k+2]=Math.round(255*color.getZ(i))
        C[4*k+3]=Math.round(255*color.getW(i))
        seen.set(i,k)
      }
      return seen.get(i)
    }
    for(let i=0;i<idx.length;i+=3){
      const a=idx[i],b=idx[i+1],c=idx[i+2]
      const high=Math.max(p.getY(a),p.getY(b),p.getY(c))
      if(high>60.694)continue
      if(high>60.51&&[a,b,c].every(k=>Math.hypot(p.getX(k),p.getZ(k))<.142))continue
      I.push(copy(a),copy(b),copy(c))
    }
  }
  function quad(a,b,c,d){I.push(a,b,c,a,c,d)}
  function face(a,b,c,d,light){
    const u=new Vector3().subVectors(new Vector3(...b),new Vector3(...a))
    const v=new Vector3().subVectors(new Vector3(...c),new Vector3(...a))
    const n=u.cross(v).normalize().toArray()
    const i=push(a,n,light)
    push(b,n,light,1,0);push(c,n,light,1,1)
    if(d)quad(i,i+1,i+2,push(d,n,light,0,1))
    else I.push(i,i+1,i+2)
  }
  function turn(path,count,light,closed=true){
    let prev
    for(let k=0;k<path.length+(closed?1:0);k++){
      const [y,r]=path[k%path.length]
      const [y0,r0]=path[(k+path.length-1)%path.length]
      const [y1,r1]=path[(k+1)%path.length]
      const dy=!closed&&k===0?y1-y:!closed&&k===path.length-1?y-y0:y1-y0
      const dr=!closed&&k===0?r1-r:!closed&&k===path.length-1?r-r0:r1-r0
      const inv=1/Math.hypot(dy,dr)
      const start=P.length/3
      for(let j=0;j<count;j++){
        const a=tau*j/count
        push(point(a,y,r),point(a,-dr*inv,dy*inv),light,j/count,k/path.length)
        if(k){
          const next=(j+1)%count
          quad(prev+j,prev+next,start+next,start+j)
        }
      }
      prev=start
    }
  }
  function finish(hub){
    if(hub){
      // The hanging ironwork is fixed below the lean of the spindle.
      // Reuse the iron draw and leave the eight instanced stays alone.
      upper=false
      g.userData.returnStart=I.length
      hangingChain({push,face,quad},hub)
    }
    for(const key of Object.keys(g.attributes))g.deleteAttribute(key)
    for(const [key,values,size] of [['position',P,3],['normal',N,3],['uv',U,2]])
      g.setAttribute(key,new BufferAttribute(new Float32Array(values),size))
    g.setAttribute('color',new BufferAttribute(new Uint8Array(C),4,true))
    g.setIndex(I)
    g.computeBoundingBox()
    g.computeBoundingSphere()
  }
  return {face,turn,finish,tilt(){upper=true}}
}

// A pierced sheet, bounded on both sides by a raised arris. The openings
// remain open through clay, backlight and section views, without alpha maps.
function fret(face,point,count,wide,light,slant=0){
  for(let j=0;j<count;j++){
    const place=(u,v)=>point((j+u)/count,v)
    const lean=(j&1?1:-1)*slant
    const hole=wide
      ?[[.5+lean,.11],[.82,.24],[.91,.52],[.76,.82],[.5-lean,.90],[.21,.76],[.095,.48],[.22,.21]]
      :[[.5+lean,.097],[.895,.48],[.5-lean,.903],[.105,.52]]
    const edge=wide?[[.5,0],[1,0],[1,.5],[1,1],[.5,1],[0,1],[0,.5],[0,0]]:[[.5,0],[1,.5],[.5,1],[0,.5]]
    if(!wide){
      for(let i=0;i<4;i++)face(place(...edge[i]),place(i<2?1:0,(i===1||i===2)?1:0),place(...edge[(i+1)%4]),null,light)
    }
    for(let i=0;i<hole.length;i++){
      const n=(i+1)%hole.length
      face(place(...edge[i]),place(...edge[n]),place(...hole[n]),place(...hole[i]),light)
    }
  }
}
function edging(face,span,steps,thickness,light){
  let prev
  for(let k=0;k<=steps;k++){
    const u=k/steps
    const now=[span(u,0,-thickness),span(u,1,0),span(u,0,thickness)]
    if(prev)for(let i=0;i<2;i++)face(prev[i],now[i],now[i+1],prev[i+1],light)
    prev=now
  }
}

// Fit to the projected left and right extremities, not to the major
// diameter alone. A single flat disc vanishes from the west. A second
// complete disc fills the opening visible from the south-east.
// Curls paired across the rising stem. The section of the rim and the
// curled ends show through the openwork. Use the same ring radii and
// number of stems in both streams.
function scrolls(face,local,row,lite){
  const [lo,hi,count]=row
  const stem=lite
    ?[[.065,-.047],[.31,.39],[.69,.61],[.935,1.047]]
    :[[.065,-.047],[.128,.199],[.31,.39],[.69,.61],[.872,.801],[.935,1.047]]
  const hook=lite
    ?[[.31,.39],[.063,.624],[.231,.92],[.53,.777],[.32,.672]]
    :[[.31,.39],[.127,.487],[.059,.671],[.14,.862],[.333,.919],
      [.496,.86],[.557,.704],[.453,.583],[.309,.63],[.335,.753]]
  for(let i=0;i<count;i++){
    function ribbon(path,turn){
      let last
      for(let j=0;j<path.length;j++){
        const [x,y]=path[j],next=path[Math.min(j+1,path.length-1)],prev=path[Math.max(j-1,0)]
        const dx=next[0]-prev[0],dy=next[1]-prev[1]
        const width=(path===stem?.043:j===path.length-1?.064:.037)/Math.hypot(dx,dy)
        const xy=t=>{
          const u=x+t*width*dy,v=y-t*width*dx
          return local((i+(turn?1-u:u))/count,lo+(hi-lo)*(turn?1-v:v))
        }
        const side=[xy(-1),xy(1)]
        if(j)face(last[0],last[1],side[1],side[0],.854+.05*y)
        last=side
      }
    }
    ribbon(stem,false)
    ribbon(hook,false)
    ribbon(hook,true)
  }
}

function halo({face,turn},iron,lite){
  if(iron)turn([[60.53,.098],[60.715,.098],[60.759,.072],[62.20,.072],[62.249,.094],[62.46,.094],[origin,.092]],lite?10:16,.65,false)
  else for(const y of [60.715,62.254]){
    const r=y>61?.131:.139
    turn([[y-.035,.098],[y-.029,r],[y+.029,r],[y+.035,.098]],lite?12:16,.76)
  }
  for(let k=0;k<3;k++){
    const a=(51+90*k)*degree
    function local(u,r,d=0){
      const t=Math.asin(.07/r),f=t+(Math.PI-2*t)*u
      const arm=r*Math.sin(f)
      // Seat the ends *inside* both collars. Ease back to the full
      // radius once clear of the annular ends of the sleeve.
      const v=Math.max(0,Math.min(1,(arm-.134)/.25))
      const flatten=.957+.037*v*v*(3-2*v)
      return point(a,61.487-r*flatten*Math.cos(f),arm,d)
    }
    if(iron){
      for(const d of [-.018,.018]){
        const edge=(y,r,z)=>point(a,y,r,z)
        face(edge(60.75,.087,0),edge(60.75,.068,d),edge(62.222,.068,d),edge(62.222,.087,0),.66)
      }
      for(const row of [[.119,.339,3],[.339,.57,5],[.57,.8,8]]){
        const [lo,,n]=row
        scrolls(face,local,row,lite)
        const roll=(u,v,d)=>local(u,lo+d,.009*v)
        if(lite){
          for(let j=0;j<2*n;j++){
            const a=j/(2*n),b=(j+1)/(2*n)
            face(local(a,lo-.011),local(b,lo-.011),local(b,lo+.011),local(a,lo+.011),.9)
          }
        }else edging(face,roll,n*3,.011,.9)
      }
    }else{
      const rim=(u,v,d)=>local(u,.8+d,.015*v)
      edging(face,rim,lite?24:32,.013,.93)
      for(let i=0;i<24;i++){
        const mid=(i+.5)/24,u=.015
        const tip=local(mid,.835+.008*Math.cos(16*Math.PI*mid))
        const m=local(mid,.806,.011)
        face(local(mid-u,.799),m,tip,null,.83)
        face(m,local(mid+u,.799),tip,null,.92)
      }
    }
  }
}

// The openwork parasol is horizontal. Seen obliquely it is a narrow
// ellipse with an uninterrupted outer rim, not a solid conical cover.
function parasol({face,turn},lite){
  const y=63.907,step=tau/6,first=12*degree
  const level=r=>y-.055*(r-.073)
  function plane(a,r,w=0,h=0){return point(a,level(r)+h,r,w)}
  for(const r of [.193,.286]){
    const rim=(u,v,d)=>plane(first+u*tau,r+d,0,v*.012)
    edging(face,rim,lite?24:36,.009,.86)
  }
  for(let j=0;j<6;j++){
    const a=first+j*step
    const spoke=(t,d)=>plane(a,t,d,.004)
    face(spoke(.069,-.013),spoke(.069,.013),spoke(.29,.009),spoke(.29,-.009),.83)
    // Six stays. Each open bay has two short inward-facing lobes.
    for(const s of [-1,1]){
      const b=a+s*.222
      const curl=(r,d)=>plane(b,r,d*s,.003)
      face(curl(.191,-.008),curl(.191,.009),curl(.226,.028),curl(.244,-.014),.93)
      face(curl(.226,.028),curl(.243,.021),curl(.258,.001),curl(.244,-.014),.88)
      face(curl(.244,-.014),curl(.258,.001),curl(.246,-.047),curl(.235,-.047),.89)
    }
    if(j%2===0){
      face(spoke(.281,-.020),spoke(.31,0),spoke(.281,.020),point(a,y-.043,.295),.79)
    }
  }
  turn([[y-.043,.043],[y-.025,.083],[y+.018,.083],[y+.033,.043]],lite?10:20,.8)
}

// Four tapered, upturned leaves. Use separate inner and outer profiles
// so that the thickness diminishes all the way to the pointed tips.
function leaves({face},lite){
  for(let i=0;i<4;i++){
    const a=(90*i-12)*degree,count=lite?4:8
    const reach=[.475,.505,.502,.459][i],rise=[.26,.26,.239,.309][i]
    function band(u,v,d=0){
      const t=1-u
      const cubic=(p,q,r,s)=>t*t*t*p+3*t*u*(t*q+u*r)+u*u*u*s
      const y=62.50+cubic(.005+.046*v,.005+.046*v,.037+.058*v,rise+.012+.002*v)
      const r=cubic(.084+.024*v,.338-.125*v,reach-.098*v,reach-.006*v)
      return point(a,y,r,d)
    }
    fret(face,band,count,!lite,.93,.083)
    for(let j=0;j<2;j++){
      const rim=(u,v,d)=>band(u,j+d,v*.011*(1-.75*u))
      edging(face,rim,2*count,.072,.95)
    }
  }
}
function ornaments(m,iron,lite){
  const {turn}=m,n=lite?10:20
  // The hub spans the anchor rods of all eight chains. Its top
  // and the bottom of the inclined spindle share a horizontal seat.
  if(iron)turn([[62.348,.092],[62.348,.105],[62.38,.113],[62.464,.113],
    [origin,.107],[origin,.092]],n,.72)
  m.tilt()
  if(iron){
    turn([[62.487,.092],[62.506,.092],[62.516,.043],[64.213,.043],
      [64.225,.029],[65.385,.029]],n,.74,false)
    leaves(m,lite)
    // The perforated beads share the spindle, including the narrower
    // bore above the second largest bead. Retain the raised waist.
    for(const [y,r,hole] of [[62.772,.220,.043],[63.435,.184,.043],[64.40,.154,.029]]){
      const path=[]
      const a0=Math.asin(hole/r)
      const steps=lite?8:12
      for(let i=0;i<=steps;i++){
        if(i*2===steps&&!lite)path.push([y-.006,r],[y-.003,r+.003],[y+.004,r+.003],[y+.007,r])
        else{
          const a=a0+(Math.PI-2*a0)*i/steps
          path.push([y-r*Math.cos(a),r*Math.sin(a)])
        }
      }
      turn(path,n,.91)
    }
    parasol(m,lite)
    turn([[64.922,.029],[64.937,.077],[64.952,.093],[64.978,.057],[64.996,.029]],n,.86)
    turn([[65.363,.029],[65.368,.057],[65.411,.066],[65.42,.094],[65.49,.116],
      [65.55,.11],[65.602,.091],[65.626,.057],[65.685,.038],[65.695,.01],
      [65.7695,.001]],n,.92,false)
  }else{
    for(const [y,r,h,d] of [[62.536,.112,.02,.043],[63.148,.079,.025,.043],[63.205,.092,.025,.043],
      [64.195,.059,.016,.043],[64.592,.073,.025,.029]]){
      turn([[y-h,d],[y-h*.65,r],[y+h*.55,r],[y+h,d]],n,.81)
    }
  }
}

export function fitCrown(g,id,merged){
  if(id!==52&&id!==54)return false
  const {min,max}=g.boundingBox
  const wheel=merged||min.y>60.52&&min.y<60.69&&max.y>62.28
  const upper=merged||min.y>62.30&&min.y<62.50&&max.y>65.10
  if(!wheel&&!upper)return false
  const lite=g.userData.chunk==='L6-spire',iron=id===52
  const stock=mill(g,merged)
  if(wheel)halo(stock,iron,lite)
  if(upper)ornaments(stock,iron,lite)
  stock.finish(upper&&iron?(lite?10:20):0)
  return true
}
