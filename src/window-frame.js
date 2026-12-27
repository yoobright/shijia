// Local coordinates in metres on one leaf. A rectangular offset of d on
// both axes gives the two mouldings the same section on their mitre.
// Only the exposed profile changes grain here. The stiles run full height.
const face=.039,back=-.038,arris=.005
// Each of four sides has two return pairs and one pair per station.
// Four openings, two lands (5 rails, 2 stiles), eight outside strips.
// The four re-entrant grooves have two normals at each end.
export const verticesPerFrame=4*(4*4+2*(4+4+5+4)+2)+2*44+64

export function windowFrame({width,stile,sill,top,holes,panelFront,bead,meeting=0,vertex,indices}){
  // Yingzao Fashi VII, straight square lights: subframe 1.2 vs
  // frame 3. This is a proportion check, not a measured 1930s joint.
  // Keep at least 6 mm of plain rail between opposed quarter rounds.
  const land=Math.min(...holes.slice(1).map(([lo],i)=>lo-holes[i][1]))
  const margin=Math.min(stile*.4,(land-.006)*.5)
  const quad=(a,b,c,d)=>indices.push(a,b,c,a,c,d)
  const rect=(x,y,t)=>[[x,y],[width-x,y],[width-x,t],[x,t]]
  // Roll the inside edge of the rail itself. A single quarter ellipse
  // leads from the reveal into the flat face, without a second ridge.
  // d = w(1-cos a), z = face - h(1-sin a). The normal follows dz/dd.
  const eased=lip=>{
    const h=face-lip
    return [0,Math.PI/6,Math.PI/3,Math.PI/2].map((a,k)=>{
      const sn=Math.sin(a),cs=Math.cos(a)
      return [k===3?margin:margin*(1-cs),lip+h*sn,
        k===3?0:h*cs/Math.hypot(margin*sn,h*cs)]
    })
  }
  const [head,waist,skirt]=panelFront
  const sections=[
    eased(skirt+.013),eased(waist+.007),
    // Only the lattice has a separate bead. Its foot is an inside
    // corner, and the outside cheek flattens into the rail.
    [[0,.026,.92],[.31*bead,.040,.61],[.63*bead,.0435,-.08],
      [bead,.030,-.88],[margin,face,0]],
    eased(head+.005)
  ]
  for(const [i,[lo,hi,grid]] of holes.entries()){
    const section=sections[i]
    // Unroll the section from the flat land to the reveal. Projecting
    // depth onto a fixed UV axis reverses the grain on the falling flank.
    let arc=0
    for(let i=section.length-1;i>=0;i--){
      const a=section[i],b=section[i+1]
      if(b)arc+=Math.hypot(b[0]-a[0],b[1]-a[1])
      a.push(arc)
    }
    const corners=(d)=>rect(stile-d,lo-d,hi+d)
    for(let edge=0;edge<4;edge++){
      const vertical=edge%2===1
      const row=(d,z,slope,length)=>{
        const loop=corners(d)
        const pair=k=>{
          const [x,y]=loop[k%4]
          const side=edge===1||edge===2?-1:1
          const run=grid?(d<=bead?d-bead-.012:-.012*(margin-d)/(margin-bead)):margin-d
          const wrap=side*(length-(margin-d))
          return vertex(x,y,z,vertical,run,slope==null?null:side*slope,wrap,y-lo)
        }
        return [pair(edge),pair(edge+1)]
      }
      // Walk counter-clockwise. The first strip is a hard return, so
      // it deliberately does not share its normals with the convex lip.
      const [a,b]=row(0,back,null,arc+section[0][1]-back)
      const [c,d]=row(0,section[0][1],null,arc)
      quad(a,c,d,b)
      let [u,v]=row(...section[0])
      for(let k=1;k<section.length;k++){
        const [p,q]=row(...section[k])
        quad(u,p,q,v)
        // The grid bead ends at an inside corner, not a continuous
        // convex roll. Its two cheeks face opposite sides of the groove.
        if(grid&&section[k][0]===bead){
          const [,z,,length]=section[k]
          const rise=(face-z)/Math.hypot(margin-bead,face-z)
          ;[u,v]=row(bead,z,rise,length)
        }else{u=p;v=q}
      }
    }
  }

  // Split the front and rear into five flat rail lands and two unbroken
  // stiles. Triangulate the long edge up to every moulding endpoint so
  // neither a T junction nor a hidden end cap survives at the shoulders.
  for(const front of [false,true]){
    const m=front?margin:0,outer=front?arris:0
    const inner=stile-m,low=sill+outer,high=top-outer,z=front?face:back
    const knots=[low,...holes.flatMap(([a,b])=>[a-m,b+m]),high]
    const at=(x,y,upright)=>vertex(x,y,z,upright,0)
    for(let i=0;i<knots.length;i+=2){
      const land=rect(inner,knots[i],knots[i+1]).map(([x,y])=>at(x,y,false))
      quad(...(front?land:land.reverse()))
    }
    for(const left of [true,false]){
      const x=left?outer:width-outer,inside=left?inner:width-inner
      const bottom=at(x,low,true),head=at(x,high,true)
      const strip=knots.map(y=>at(inside,y,true))
      function tri(a,b,c){if(front===left)indices.push(a,b,c);else indices.push(c,b,a)}
      const pivot=strip.length>>1
      for(let i=0;i<strip.length-1;i++)tri(i<pivot?bottom:head,strip[i],strip[i+1])
      tri(bottom,strip[pivot],head)
    }
  }

  // Two long eased edges plus three spans on both cross-grain ends.
  function outside(inset){
    const [a,b,c,d]=rect(inset,sill+inset,top-inset)
    const [e,f,g,h]=rect(stile-(inset?margin:0),sill+inset,top-inset)
    return [a,e,f,b,c,g,h,d]
  }
  const wall=outside(0),rim=outside(arris)
  for(let i=0;i<wall.length;i++){
    const j=(i+1)%wall.length
    const vertical=i===3||i===7,sign=i<3||i===7?-1:1
    // The closed pair touches at the back. Relieve only the meeting
    // edges towards the front, leaving the pin clearance of open doors.
    const shoulder=face-arris
    const side=(k,z,slope)=>{
      const [x,y]=(z===face?rim:wall)[k]
      const paired=(x===0&&meeting>0)||(x===width&&meeting<0)
      const inset=paired?.0015:0
      const dx=vertical?inset:0
      const roll=Math.hypot(arris,arris-dx)
      const wrap=z===face?0:sign*(roll+shoulder-z-arris+(z===shoulder?dx:0))
      return vertex(x+(z===shoulder?meeting*inset:0),y,z,vertical,0,
        slope==null?null:slope*sign,wrap)
    }
    quad(side(i,back),side(j,back),side(j,shoulder),side(i,shoulder))
    quad(side(i,shoulder,.92),side(j,shoulder,.92),side(j,face,.07),side(i,face,.07))
  }
}
