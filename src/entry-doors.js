import {turnedMember} from './wood-turns.js'
import {BufferAttribute} from 'three'

// Ground-floor doors only. Coordinates are in the same outward-looking
// frame on both faces, before the half-turn of the north entrance.
// The south photographs show one leaf shut. Keep its board pattern but
// display both gates fully open, without a meeting strip in the passage.
// North: Yumeto 081622 and J.L. Cogburn 54183559675 show the diamond pins.
const names=['red','postlit','dark','timber','edge','cedar']
const original=[
  [72,3.635,.190],[48,3.635,.2275],[48,3.669,.032147],
  [144,4.010,-.0208],[48,6.980,.380],[24,3.635,.259]
]
const fitted=new WeakSet()
export function fitEntryDoors(g,m){
  const id=typeof m==='number'?m-23:names.indexOf(m?.name)
  if(!original[id]||fitted.has(g))return
  const [count,base,depth]=original[id]
  if(g.attributes.position.count!==count)return
  if(!g.boundingBox)g.computeBoundingBox()
  const {min,max}=g.boundingBox
  const south=max.z>14,stock=south?15.07:12.55
  if(Math.abs(min.y-base)>.0002||Math.abs(max.z-stock-depth)>.0002)return
  fitted.add(g)
  const r=south?15.07:11.835
  const half=south?1.34:1.243,head=south?6.965:7.17,sill=south?3.815:3.798
  const front=south?r+.196:r+.018,outer=south?1.62:1.621,top=south?7.345:7.434
  const vertices=[],colors=[],uv=[],indices=[]
  const repeat=id<2?2.58:2.26
  const identity=(x,y,z)=>[x,y,z]
  // Each member has its own plank origin. Keep the fibre tangent to
  // the moulding, even on the mitres and on the back of the opened leaves.
  function face(points,axis,across,stock,value,map=identity,reverse=false){
    const first=vertices.length/3
    if(reverse)points.reverse()
    for(const p of points){
      const [x,y,z]=map(...p)
      vertices.push(x,y,z)
      uv.push(stock*.359+p[axis]/repeat,stock*.187+p[across]*2/repeat)
      // Projected under the broad porch. Use the same depth response
      // on coincident points on the two sides of a mitre. In particular,
      // avoid a step in the vertical casings beneath the header.
      const exposed=south||id===5?1:id===4?.59:
        Math.max(.366,.380+.180*Math.min(1,(7.60-y)/3.8))
      const tone=value*exposed
      colors.push(tone,tone*(id===4?.706:.993),tone*(id===4?.653:.976),255)
    }
    indices.push(first,first+1,first+2)
    if(points.length===4)indices.push(first,first+2,first+3)
  }
  // Mirror the diagonal at the two non-planar post returns. A common
  // winding on both four-sided facets put one corner through the post.
  const returnToPost=(x,y,z)=>{
    const f=(y-7.675)/4.326
    const stop=(1-f)*(1.859+.533*(z-11.58))+f*(1.836+.261*(z-11.58))
    return [Math.sign(x)*stop,y,z]
  }
  function block(x,X,y,Y,z,Z,vertical,stock,value,map=identity,reverse=false,seated=''){
    const a=[x,y,z],b=[X,y,z],c=[X,Y,z],d=[x,Y,z]
    const e=[x,y,Z],f=[X,y,Z],h=[X,Y,Z],k=[x,Y,Z]
    const add=(points,i,j,gain)=>{
      if(map===returnToPost&&points[0][0]>0&&points.every(p=>p[0]===points[0][0]))
        points.push(points.shift())
      face(points,i,j,stock,gain*value,map,reverse)
    }
    add([e,f,h,k],+vertical,+!vertical,1)
    add([b,a,d,c],+vertical,+!vertical,.72)
    if(!seated.includes('L'))add([a,e,k,d],1,2,.71)
    if(!seated.includes('R'))add([f,b,c,h],1,2,.76)
    if(!seated){
      add([k,h,c,d],0,2,.94)
      add([a,b,f,e],0,2,.61)
    }
  }
  // Extrude one continuous stepped rebate around the top and sides.
  // A single strip changes direction at each mitre without coplanar caps.
  function surround(x,y,z,profile,seed){
    const rings=profile.map(([w,d])=>[[-x-w,sill,z+d],[-x-w,y+w,z+d],[x+w,y+w,z+d],[x+w,sill,z+d]])
    for(let n=1;n<rings.length;n++){
      const a=rings[n-1],b=rings[n]
      for(let j=0;j<3;j++){
        const axis=j===1?0:1
        const across=profile[n][0]===profile[n-1][0]?2:1-axis
        face([a[j],a[j+1],b[j+1],b[j]],axis,across,seed+j,profile[n][2])
      }
    }
  }
  if(!south&&id===0){
    // The open leaf and the dark edge of its seat lie inside the first
    // visible moulding. The upper pivots must still touch the lintel.
    block(-1.417,1.417,head,top,r-.186,front,false,7,183)
    for(const j of [-1,1]){
      // Suppress only caps buried in the lintel and sill and the
      // straight edges entirely seated against the wider adjacent jamb.
      const layer=(x,X,z,Z,v,stop)=>block(...(j===1?[x,X]:[-X,-x]),sill,
        X<1.42?head:top,z,Z,true,9+j,v,identity,false,stop)
      layer(1.357,1.417,r-.104,front,151,'ends')
      layer(1.417,1.580,r-.084,front-.020,175,'LR')
      layer(1.580,1.621,r-.096,front-.012,138,j>0?'R':'L')
    }
    surround(1.357,head,front,[[0,0],[.014,.011,173],[.042,.013,164],[.060,0,116]],12)
  }else if(!south&&id===1){
    // The rear arrises follow the post shoulders and leave the full
    // width on the outside. A 68 mm plank screen closes the opening
    // under the tie. The pin tips and the inscription have their own seats.
    const splay=(x,y,z)=>[x*Math.min(1,(1.846+Math.max(0,z-11.530)*.437)/1.91),y,z]
    block(-1.91,1.91,top,7.675,11.518,11.865,false,18,143,splay)
    for(const j of [-1,1]){
      const pair=(a,b)=>j<0?[-b,-a]:[a,b]
      block(...pair(1.621,1.743),sill,top,r-.104,front,true,14+j,156,identity,false,j>0?'R':'L')
      block(...pair(1.743,1.91),sill,top,11.680,11.904,true,16+j,141,identity,false,j>0?'R':'L')
    }
    block(-1.88,1.88,7.675,12.001,11.58,11.648,true,22,113,returnToPost)
  }else if(id===0){
    block(-outer,outer,head,top,r-.186,front,false,7,219)
    surround(half,head,front,[[0,0],[.006,.006,163],[.017,.011,209],
      [.027,.010,202],[.033,.007,168],[.039,.012,192],[.051,.013,214],[.062,0,164]],12)
  }else if(id===1){
    const at=r+.237
    block(-1.91,1.91,top,7.557,r+.034,at,false,18,175)
    surround(outer,top,at,[[0,0],[.018,.029,112],[.039,.034,213],
      [.067,.013,145],[.078,.016,157],[.091,.039,200],[.129,.041,221],[.168,0,168]],21)
  }else if(id===5){
    // A worn crown, with a shallow dip across the path. Preserve the
    // full sill height at both pivots. U runs across all four spans.
    const nose=south?r+.259:11.942
    const section=(x,d)=>[[x,3.635,nose],[x,sill-d-.018,nose],
      [x,sill-d-.005,nose-.006],[x,sill-d,nose-.020],[x,sill-d,r-.173],
      [x,sill-d-.012,r-.186],[x,3.635,r-.186]]
    let a=section(-1.91,0)
    for(const [x,d] of [[-1.14,0],[.12,.008],[1.13,0],[1.91,0]]){
      const b=section(x,d)
      for(let k=0;k<6;k++)face([a[k],b[k],b[k+1],a[k+1]],0,
        k===0||k===5?1:2,29,[149,177,193,173,158,120][k])
      a=b
    }
    for(const x of [-1.91,1.91]){
      const end=section(x,0)
      for(let k=0;k<5;k++)face([end[6],end[k],end[k+1]],2,1,31,128,identity,x>0)
    }
  }
  for(const j of [-1,1]){
    const pair=(a,b)=>j<0?[-b,-a]:[a,b]
    if(south&&id===0){
      block(...pair(half,outer),sill,head,r-.104,front,true,6+j,203)
      // Jamb return between the carved frame and the masonry cheek.
      // Both ends and both sides are seated.
      block(...pair(outer,1.745),sill,top,r-.186,r+.02,true,8+j,163,identity,false,'LR')
    }
    if(south&&id===1)block(...pair(outer,1.91),sill,top,r+.02,r+.237,true,16+j,183)
    if(id===4){
      const cx=j*(south?.99:1.003)
      const sections=south?
        [[front,7.191,.142,.096],[r+.377,7.191,.137,.094],[r+.393,7.191,.126,.082]]:
        [[front,7.330,.066,.066],[12.216,7.330,.066,.066],
         [12.259,7.417,.115,.115],[12.278,7.417,.101,.101]]
      const rings=sections.map(([z,y,w,h])=>[[-w,-h],[w,-h],[w,h],[-w,h]].map(([u,v])=>
        south?[cx+u,y+v,z]:[cx+(u-v)*Math.SQRT1_2,y+(u+v)*Math.SQRT1_2,z]))
      for(let i=1;i<rings.length;i++)for(let k=0;k<4;k++){
        const a=rings[i-1],b=rings[i],t=(k+1)%4
        face([a[k],a[t],b[t],b[k]],2,k%2,40+k+j,[137,159,186,159][k])
      }
      face(rings.at(-1),0,1,48+j,198)
    }
    if(id!==2&&id!==3)continue
    // u runs along the open leaf from the pivot into the hall, w is
    // positive towards the passage. The two leaves are 110 mm thick.
    const pivot=half+.046,reach=half-.013,low=sill+.012,high=head-.011
    const place=(u,h,w)=>[j*(pivot-w),h,r-.110-u]
    const add=(p,axis,across,v,k,reverse=false)=>face(p,axis,across,k+2*j,v,place,reverse!==(j>0))
    if(id===3){
      // Heel bears against the jamb. Slope the two exposed arrises of
      // each rail. Omit the concealed faces against the jamb and boards.
      for(const [i,h] of [4.11,5.255,6.595].entries()){
        const rail=u=>[[-.078,-.055],[-.078,-.146],[-.069,-.154],
          [.069,-.154],[.078,-.146],[.078,-.055]].map(([v,w])=>[u,h+v,w])
        const a=rail(-.006),b=rail(reach-.055)
        for(let n=0;n<5;n++)
          add([a[n],a[n+1],b[n+1],b[n]],0,n===2?1:2,[114,141,170,186,172][n],56+i)
        add([b[0],b[1],b[4],b[5]],1,2,134,56+i)
        add([b[1],b[2],b[3],b[4]],1,2,134,56+i)
      }
      // The two short tenons bridge the board clearance to the ground
      // sill and lintel, entirely inside the leaf footprint.
      for(const [y,Y] of [[sill,low],[high,head]]){
        const circle=Array.from({length:8},(_,i)=>{
          const a=i*Math.PI/4,u=.039+.028*Math.cos(a),w=.028*Math.sin(a)
          return [[u,y,w],[u,Y,w]]
        })
        for(let n=0;n<8;n++){
          const a=circle[n],b=circle[(n+1)%8]
          add([a[0],a[1],b[1],b[0]],1,0,94,51)
        }
      }
      continue
    }
    // Use the same board joints on both faces. Narrow, unequal eased
    // shoulders share UVs with their own board, down into the rebate.
    const joints=south?(j<0?[.244,.482,.743]:[.255,.507,.746]):
      (j<0?[.237,.501,.761]:[.259,.496,.734])
    const plank=(u,w,t=0)=>[[u,low,w],[u+t,high,w]]
    const join=(a,b,k,v,back=false,edge=false)=>
      add([a[0],b[0],b[1],a[1]],1,edge?2:0,v,k,back)
    for(const side of [1,-1]){
      const back=side<0,z=side*.055
      let left=plank(.004,z)
      for(let n=0;n<4;n++){
        const k=73+5*n+(south?0:12),value=[209,219,212,203][n]
        if(n===3){join(left,plank(reach-.006,z),k,value,back);break}
        const u=joints[n]*reach,gap=[.0026,.0032,.0021][n]
        const slope=j*[.0013,-.0011,.0006][n]
        const right=plank(u-gap,z,slope),seat=plank(u,z-side*gap*.94,slope*.74)
        join(left,right,k,value,back)
        left=plank(u+gap*.87,z,slope*.53)
        join(right,seat,k,153,back)
        join(seat,left,k+5,164,back)
      }
      join(plank(0,side*.051),plank(.004,z),73,167,back)
      join(plank(reach-.006,z),plank(reach,side*.049),88,213,back)
    }
    join(plank(0,-.051),plank(0,.051),65,137,false,true)
    join(plank(reach,.049),plank(reach,-.049),91,185,false,true)
    // The octagonal end section includes the easing at both ends.
    for(const h of [low,high]){
      const p=(u,w)=>[u,h,w]
      const end=(a,b,c,d)=>add([a,b,c,d],0,2,134,67,h===low)
      end(p(0,.051),p(.004,.055),p(.004,-.055),p(0,-.051))
      end(p(.004,.055),p(reach-.006,.055),p(reach-.006,-.055),p(.004,-.055))
      end(p(reach-.006,.055),p(reach,.049),p(reach,-.049),p(reach-.006,-.055))
    }
  }
  g.setAttribute('position',new BufferAttribute(new Float32Array(vertices),3))
  g.setAttribute('uv',new BufferAttribute(new Float32Array(uv),2))
  g.setAttribute('color',new BufferAttribute(new Uint8Array(colors),4,true))
  g.setAttribute('normal',new BufferAttribute(new Float32Array(vertices.length),3))
  g.deleteAttribute('tangent')
  g.setIndex(indices)
  g.computeVertexNormals()
  g.computeTangents()
  g.computeBoundingBox()
  g.computeBoundingSphere()
}

// The ambient timber atlas starts above the entrances. Attenuate only
// bounced daylight with depth here, so low direct sun can still enter.
export function entryDoorFinish(m){
  const leaf=m.name==='dark',sill=m.name==='cedar',frame=turnedMember(m)
  if(!(leaf||sill||frame||m.name==='edge'||m.name==='under')||!m.map||!m.vertexColors)return
  const prior=m.onBeforeCompile,key=m.customProgramCacheKey()
  m.customProgramCacheKey=()=>key+'-entrance-'+(frame?'frame':'boards')
  m.onBeforeCompile=function(shader,renderer){
    prior.call(this,shader,renderer)
    // The post shares the painted-frame program but never the jamb wear.
    if(frame){
      shader.uniforms.gateFrame={value:m.name==='red'}
      shader.fragmentShader='uniform bool gateFrame;\n'+shader.fragmentShader
    }
    const leafWear=`
      // Joint faces and returns share the same exposure as the boards.
      float into=clamp((depth-.11)/(halfWidth-.013),0.,1.);
      float faceSide=(halfWidth+.046-ax)/.055;
      float frontWear=smoothstep(-1.,.8,faceSide);
      float shelter=smoothstep(.0,.145,h)*smoothstep(.0,.125,height-h);
      vec2 cut=vec2(h,depth+1.6*vLocalPoint.x);
      float scuffs=stain(cut*vec2(8.,94.));
      float field=mottling(cut*vec2(2.8,5.9));
      float erosion=field+.23*scuffs+.17*pit;
      float base=1.-smoothstep(.21,1.36,h+.38*erosion);
      float silvering=smoothstep(.13,.73,.43*erosion+.66*base+.15*scuffs);
      // Broad flakes survive chiefly on the upper south exterior.
      float crown=smoothstep(1.96,2.85,h+.27*field);
      float chip=smoothstep(.39,.63,.51*erosion+.34*agePatch+.15*scuff+.18*crown);
      float flakesLeft=chip*frontWear*(south?.86:.29);
      float handling=smoothstep(.87,1.,into)*(1.-smoothstep(.16,.59,abs(h-1.37)+.19*field));
      vec3 pigment=mix(vec3(1.34,1.21,1.08),vec3(2.42,1.79,1.51),frontWear);
      pigment=mix(pigment,vec3(2.29,2.47,2.44),silvering*.87);
      pigment=mix(pigment,vec3(3.12,3.09,2.81),flakesLeft);
      diffuseColor.rgb*=pigment*(.61+.39*shelter)*(1.+.16*scuffs+.11*handling);
      roughnessFactor=clamp(.84+.085*silvering+.08*flakesLeft-.14*handling+.046*scuffs,.64,.99);
      gateLight=(.53+.47*smoothstep(.0,.095,into))*(1.-.48*into)*mix(.76,1.,frontWear);
    `
    const sillWear=`
      float tread=smoothstep(.15,.98,vTimberNormal.y);
      float path=1.-smoothstep(.37,1.28,ax+.16*agePatch);
      diffuseColor.rgb*=mix(vec3(.91,.85,.8),vec3(1.07,1.13,1.14),tread*path);
      roughnessFactor=clamp(roughnessFactor-.23*path*tread,.56,.98);
      float nest=smoothstep(halfWidth-.10,halfWidth,ax)*smoothstep(-.258,-.194,depth);
      gateLight=(.69+.31*smoothstep(.0,.18,h+.18))*(1.-.41*nest*tread);
    `
    const jambWear=`
      float jamb=1.-smoothstep(.03,.28,ax-halfWidth);
      float foot=1.-smoothstep(.01,.56,h+.11*agePatch);
      float rub=jamb*(1.-smoothstep(.13,.71,abs(h-1.32)+.22*agePatch));
      diffuseColor.rgb*=mix(vec3(1.,.968,.95),vec3(.84,.95,1.04),foot);
      roughnessFactor=clamp(roughnessFactor+.05*foot-.12*rub,.56,.99);
      gateLight=(1.-.29*smoothstep(-.12,.104,depth))*(.68+.32*smoothstep(.0,.075,h));
      gateLight*=.76+.24*smoothstep(.0,.067,abs(h-height)+abs(ax-halfWidth));
    `
    shader.fragmentShader=shader.fragmentShader.replace('#include <roughnessmap_fragment>',`
      #include <roughnessmap_fragment>
      float gateLight=1.;
      if(${frame?'gateFrame && ':''}vLocalPoint.y<7.44 && vLocalPoint.z>10.45 && abs(vLocalPoint.x)<1.92){
        bool south=vLocalPoint.z>13.;
        float ax=abs(vLocalPoint.x),halfWidth=south?1.34:1.243;
        float height=south?3.15:3.372;
        float h=vLocalPoint.y-(south?3.815:3.798);
        float depth=(south?15.07:11.835)-vLocalPoint.z;
        ${frame?`
        if(h>=-.001 && depth>=-.21 && depth<=.187 && ax<halfWidth+.281){${jambWear}}
        `:`
        if(doorLeaf && abs(ax-halfWidth-.046)<.056 && depth>=.109 && depth<halfWidth+.1 && h>0. && h<height){${leafWear}}
        if(doorSill && h<=.001 && h>=-.181 && depth>=-.26 && depth<=.187){${sillWear}}
        `}
      }
    `).replace('#include <lights_fragment_end>',`
      #include <lights_fragment_end>
      reflectedLight.indirectDiffuse*=gateLight;
    `)
  }
}
