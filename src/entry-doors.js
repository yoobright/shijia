import {BufferAttribute} from 'three'

// Ground-floor doors only. Coordinates are in the same outward-looking
// frame on both faces, before the half-turn of the north entrance.
// South orthophoto and Patrick Wang 54197256919: fixed left, open right.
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
  const south=max.z>14,r=south?15.07:12.55
  if(Math.abs(min.y-base)>.0002||Math.abs(max.z-r-depth)>.0002)return
  fitted.add(g)
  const half=south?1.34:1.18,head=south?6.965:7.005,sill=south?3.815:3.785
  const front=r+.196,outer=south?1.62:1.46,top=south?7.345:7.306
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
      const fade=y<sill+.025&&id!==2?.73:1
      const c=value*fade
      colors.push(c,c*(id===4?.706:.993),c*(id===4?.653:.976),255)
    }
    indices.push(first,first+1,first+2,first,first+2,first+3)
  }
  function block(x,X,y,Y,z,Z,vertical,stock,value,map=identity,reverse=false){
    const a=[x,y,z],b=[X,y,z],c=[X,Y,z],d=[x,Y,z]
    const e=[x,y,Z],f=[X,y,Z],h=[X,Y,Z],k=[x,Y,Z]
    const add=(points,i,j,gain)=>face(points,i,j,stock,gain*value,map,reverse)
    add([e,f,h,k],+vertical,+!vertical,1)
    add([b,a,d,c],+vertical,+!vertical,.72)
    add([a,e,k,d],1,2,.71)
    add([f,b,c,h],1,2,.76)
    add([k,h,c,d],0,2,.94)
    add([a,b,f,e],0,2,.61)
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
  if(id===0){
    block(-outer,outer,head,top,r+.029,front,false,7,219)
    surround(half,head,front,[[0,0],[.009,.008,135],[.022,.012,207],
      [.032,.005,167],[.039,.013,218],[.051,.011,218],[.062,0,134]],12)
  }else if(id===1){
    // Two nested casings. The north set is inset behind the porch columns.
    const at=r+.237
    block(-1.91,1.91,top,south?7.557:7.327,r+.034,at,false,18,175)
    if(south)surround(outer,top,at,[[0,0],[.018,.029,112],[.039,.034,213],
      [.067,.013,145],[.078,.016,157],[.091,.039,200],[.129,.041,221],[.168,0,168]],21)
  }else if(id===5){
    block(-1.91,1.91,3.635,sill,r-.186,r+.259,false,29,151)
  }
  for(const j of [-1,1]){
    const pair=(a,b)=>j<0?[-b,-a]:[a,b]
    if(id===0)block(...pair(half,outer),sill,head,r-.104,front,true,6+j,218)
    if(id===1)block(...pair(outer,1.91),sill,top,south?r+.02:r-.12,r+.237,true,16+j,183)
    if(id===4){
      const cx=j*(south?.99:1.003)
      // Keep the neck under the board until it has passed the face of
      // the north inscription (z=12.856). Its outer cheeks cover the
      // photographed tips still visible at the foot of the original image.
      const sections=south?
        [[front,7.191,.142,.096],[r+.377,7.191,.137,.094],[r+.393,7.191,.126,.082]]:
        [[front,7.215,.073,.073],[r+.320,7.215,.073,.073],
         [r+.362,7.304,.114,.114],[r+.379,7.304,.101,.101]]
      const rings=sections.map(([z,y,w,h])=>[[-w,-h],[w,-h],[w,h],[-w,h]].map(([u,v])=>
        south?[cx+u,y+v,z]:[cx+(u-v)*Math.SQRT1_2,y+(u+v)*Math.SQRT1_2,z]))
      for(let i=1;i<rings.length;i++)for(let k=0;k<4;k++){
        const a=rings[i-1],b=rings[i],t=(k+1)%4
        face([a[k],a[t],b[t],b[k]],2,k%2,40+k+j,[110,144,202,162][k])
      }
      face(rings.at(-1),0,1,48+j,198)
    }
    if(id!==2&&id!==3)continue
    // Place the battens in leaf space so the angle and thickness cannot
    // drift independently. The centre strip is attached to the closed leaf.
    const shut=south&&j<0
    const a=shut?0:(south?86:88)*Math.PI/180,c=Math.cos(a),s=Math.sin(a)
    const pivot=shut?half-.005:half+.046,reach=half-.013
    const place=(u,h,w)=>[j*(pivot-u*c-w*s),h,r-(shut?.015:.110)-u*s+w*c]
    if(id===3){
      // Scribe the short heel against the back face of the jamb. The
      // two sides of the mortise differ slightly with the opening angle.
      const batten=(u,h,w)=>place(u>0?u:shut?-.005:(w*c-.006)/s,h,w)
      for(const [i,h] of [4.11,5.255,6.595].entries())
        block(0,reach-.055,h-.078,h+.078,-.154,-.055,false,56+5*j+i,152,batten,j>0)
      continue
    }
    // The front has slight changes of plane at plank joints. The reverse
    // remains a single face, with the three original cross battens.
    const low=sill+.012,high=head-.011
    const add=(p,axis,across,v,k=62)=>face(p,axis,across,k+j,v,place,j>0)
    const plank=(u,z)=>[[u,low,z],[u,high,z]]
    let left=plank(0,.055)
    const widths=[0,.244,.482,.743,1]
    for(let i=1;i<widths.length;i++){
      const u=widths[i]*reach,last=i===4
      const right=plank(u-(last?0:.007),.055)
      add([left[0],right[0],right[1],left[1]],1,0,[203,225,210,218][i-1],77+3*i)
      if(!last){
        const seam=plank(u,.048)
        left=plank(u+.007,.055)
        add([right[0],seam[0],seam[1],right[1]],1,0,103)
        add([seam[0],left[0],left[1],seam[1]],1,0,130)
      }
    }
    const l=plank(0,-.055),b=plank(reach,-.055),f=plank(0,.055),e=plank(reach,.055)
    add([b[0],l[0],l[1],b[1]],1,0,156)
    add([l[0],f[0],f[1],l[1]],1,2,125)
    add([e[0],b[0],b[1],e[1]],1,2,183)
    add([f[1],e[1],b[1],l[1]],0,2,165)
    add([l[0],b[0],e[0],f[0]],0,2,127)
  }
  if(south){
    if(id===3){
      block(-.118,.005,sill,head,r+.04,r+.201,true,90,199)
      block(-.118,.005,sill,7.175,r+.201,r+.323,true,90,216)
    }
    if(id===2)for(const [a,b] of [[5.153,5.207],[7.086,7.192]])
      block(-.124,.011,a,b,r+.199,r+.33,true,92,123)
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

// Install after seasonWood. Only the leaves use this wood below the first
// eave. A pale exposed foot and chipped red paint survive on the south leaf.
export function entryDoorFinish(m){
  if(m.name!=='dark'||!m.map||!m.vertexColors)return
  const prior=m.onBeforeCompile,key=m.customProgramCacheKey()
  m.customProgramCacheKey=()=>key+'-entry'
  m.onBeforeCompile=function(shader,renderer){
    prior.call(this,shader,renderer)
    shader.fragmentShader=shader.fragmentShader.replace('#include <roughnessmap_fragment>',`
      #include <roughnessmap_fragment>
      if(vLocalPoint.y<7. && vLocalPoint.z>10.5 && vLocalPoint.z<15.23){
        float doorHeight=vLocalPoint.y-3.82;
        float closed=step(14.97,vLocalPoint.z)*step(.92,vTimberNormal.z);
        vec2 boardUV=vSeason.xy;
        float scratches=stain(boardUV*vec2(12.,146.));
        float scatter=stain(boardUV*vec2(49.,62.));
        float fading=mottling(boardUV*vec2(3.,17.));
        float foot=1.-smoothstep(.93,1.78,doorHeight+.38*fading+.13*scratches);
        float abrade=smoothstep(.18,.40,fading+.24*scatter+.19*scratches+.54*foot);
        float peel=mottling(boardUV*vec2(23.,36.))+.39*scatter+.20*fading;
        float strip=smoothstep(.94,1.46,abs(doorHeight-1.52)+.34*fading);
        float remnant=smoothstep(.38,.55,peel+.18*strip);
        float contact=smoothstep(.0,.16,doorHeight)*smoothstep(.0,.18,3.15-doorHeight);
        vec3 paint=vec3(2.68,1.99,1.65);
        vec3 exposed=vec3(2.72,3.16,2.85);
        vec3 colour=mix(paint,exposed,abrade);
        colour=mix(colour,vec3(6.5,7.2,6.7),remnant*.76);
        colour*=1.+.24*scratches+.17*scatter;
        diffuseColor.rgb*=mix(vec3(1.07,.88,.79),colour,closed)*(.63+.37*contact);
        roughnessFactor=mix(.89,.99,abrade);
      }
    `)
  }
}
