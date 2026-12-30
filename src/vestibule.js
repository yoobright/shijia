import {BufferAttribute,ShapeUtils,Vector2} from 'three'

// South porch, local metres. Liang Sicheng, 装修: the little vestibule
// has masonry cheeks; the timber jamb abuts the inside of each cheek.
// The survey model separates the lintel from the head of the door.
// Use the actual bearing planes of this model. The hidden rebate is
// inferred, including the 95 mm of bearing on each wall.
const rear=h=>12.696295-(h-4.455)*.828795/7.625
const fitted=new WeakSet()
const timber=22,wall=20,skirt=6
const types={stone_rock6:skirt,wall,post:timber,mud:21,photo_inside_passage_w:117,photo_inside_passage_e:118}
const near=(a,b)=>Math.abs(a-b)<.0002

// A horizontal course returns around the embedded post. The shaft
// inclines inward and tapers. Circumscribe it between the two rings,
// not with a vertical bore taken from the smaller top section.
function ring(y,front){
  const f=(y-3.635)/3.847
  const x=2.241-.0137*f,z=15.0671-.07735*f
  const r=.267-.01125*f+.0062
  const a=Math.asin((front-z)/r)
  const q=[]
  for(let j=0;j<=16;j++){
    const t=Math.PI-a+j*(Math.PI+2*a)/16
    q.push([x+r*Math.cos(t),z+r*Math.sin(t)])
  }
  return q.reverse()
}

function cheeks(g,stone){
  const a=[],uv=[],colors=[],ix=[]
  const front=stone?15.154:15.09,outer=stone?2.598:2.575
  const low=stone?3.635:4.215,high=stone?4.215:7.492
  const {position:p,normal:n,uv:chart,color:c}=g.attributes
  for(const dir of [-1,1]){
    // Retain the diffuse colours and the UV scale of the original
    // inside and outside surfaces, including the two different charts.
    const source=[]
    if(!stone)for(let i=0;i<p.count;i++){
      if(p.getX(i)*dir>0&&Math.abs(n.getX(i))>.9)source.push(i)
    }
    function face(points,axis,sign,value=165){
      const offset=a.length/3
      const loop=[]
      for(const [x,y,z] of points){
        a.push(dir*x,y,z)
        const u=axis===0?z:x,v=axis===1?z:y
        loop.push(new Vector2(u,v))
        if(source.length&&axis===0&&(x===outer||x===1.745)){
          let s=0,t=0,r=0,b=0,l=0
          for(const i of source){
            if(!near(p.getX(i),dir*x))continue
            const w=(1-Math.abs(p.getY(i)-y)/4.135)*(1-Math.abs(p.getZ(i)-z)/2.93)
            s+=w*chart.getX(i);t+=w*chart.getY(i)
            r+=w*c.getX(i);l+=w*c.getY(i);b+=w*c.getZ(i)
          }
          uv.push(s,t)
          colors.push(Math.round(255*r),Math.round(255*l),Math.round(255*b),255)
        }else{
          uv.push(u/1.65+.18,v/1.65+.57)
          colors.push(value,value,value,255)
        }
      }
      const flip=dir*sign!==(axis===2?1:-1)
      for(const [i,j,k] of ShapeUtils.triangulateShape(loop,[])){
        ix.push(offset+i,offset+(flip?k:j),offset+(flip?j:k))
      }
    }
    const b=ring(low,front).map(([x,z])=>[x,low,z])
    const t=ring(high,front).map(([x,z])=>[x,high,z])
    for(let i=1;i<b.length;i++){
      // The bore faces towards the axis of the post.
      const dx=b[i][0]-b[i-1][0],dz=b[i][2]-b[i-1][2]
      const lateral=Math.abs(dz)>Math.abs(dx)
      face([b[i-1],t[i-1],t[i],b[i]],lateral?0:2,Math.sign(lateral?dz:-dx),97)
    }
    face([[outer,low,front],b[0],t[0],[outer,high,front]],2,1)
    const x=stone?1.722:1.745,r=1.91,z=12.16,m=12.741295
    const plan=(h,q)=>[[x,h,z],[r,h,z],[r,h,m],[outer,h,m],[outer,h,front],...q]
    if(stone){
      for(const [h,q] of [[low,b],[high,t]]){
        face([...plan(h,q),[r,h,front],[r,h,14.884],[x,h,14.884]],1,h===low?-1:1)
      }
      const line=(u,v,w,d,axis,sign)=>face([[u,low,v],[w,low,d],[w,high,d],[u,high,v]],axis,sign)
      line(x,z,r,z,2,-1)
      line(r,z,r,m,0,1)
      line(r,m,outer,m,2,-1)
      line(outer,m,outer,front,0,1)
      face([b.at(-1),[r,low,front],[r,high,front],t.at(-1)],2,1)
      line(r,front,r,14.884,0,-1)
      line(r,14.884,x,14.884,2,1)
      line(x,14.884,x,z,0,-1)
      continue
    }
    // One closed wall solid. The stepped back follows the stone plinth,
    // projecting course and sloping render. Its top carries the ceiling.
    const u=1.84,seat=7.345,head=7.22
    const back=[[low,m],[4.375,m],[4.375,12.759295],[4.455,12.759295],[4.455,rear(4.455)]]
    const path=i=>back.map(([y,d])=>[i,y,d])
    const corner=(i,h)=>[i,h,rear(h)]
    face([...plan(low,b),[x,low,front]],1,-1)
    face([corner(u,high),corner(outer,high),[outer,high,front],...t,[u,high,front]],1,1)
    face([[x,low,z],[r,low,z],[r,head,z],[x,head,z]],2,-1)
    face([[r,low,z],...path(r),corner(r,head),[r,head,z]],0,1)
    face([[outer,low,front],...path(outer),corner(outer,high),[outer,high,front]],0,1)
    const trim=path(r),edge=path(outer)
    for(let j=1;j<back.length;j++){
      const flat=back[j][0]===back[j-1][0]
      face([trim[j-1],edge[j-1],edge[j],trim[j]],flat?1:2,flat&&j===2?1:-1)
    }
    face([corner(r,4.455),corner(outer,4.455),corner(outer,high),corner(u,high),
      corner(u,seat),corner(x,seat),corner(x,head),corner(r,head)],2,-1)
    face([[x,head,z],[r,head,z],corner(r,head),corner(x,head)],1,1)
    face([[x,low,z],[x,head,z],corner(x,head),corner(x,seat),[x,seat,front],[x,low,front]],0,-1)
    face([[x,seat,front],corner(x,seat),corner(u,seat),[u,seat,front]],1,1)
    face([[u,seat,front],corner(u,seat),corner(u,high),[u,high,front]],0,-1)
    face([[x,low,front],b.at(-1),t.at(-1),[u,high,front],[u,seat,front],[x,seat,front]],2,1)
  }
  g.setAttribute('position',new BufferAttribute(new Float32Array(a),3))
  g.setAttribute('uv',new BufferAttribute(new Float32Array(uv),2))
  g.setAttribute('color',new BufferAttribute(new Uint8Array(colors),4,true))
  g.deleteAttribute('normal')
  g.deleteAttribute('tangent')
  g.setIndex(ix)
  g.computeVertexNormals()
  g.computeTangents()
}

export function fitVestibule(g,m){
  const id=typeof m==='number'?m:types[m?.name]
  if(!id||fitted.has(g))return
  const {position:p}=g.attributes
  const lining=id===21||id===117||id===118
  if(lining?p.count>24:(p.count!==24&&p.count!==48&&p.count!==120))return
  if(!g.boundingBox)g.computeBoundingBox()
  const {min,max}=g.boundingBox
  if(lining){
    // Both mural faces and their narrow mud returns meet the door
    // passage at 12.160. Remove the 4 mm overlap at the turn.
    if(!near(max.z,12.164)||!near(max.y,7.22)||!near(min.y,4.455))return
    for(let j=0;j<p.count;j++)if(near(p.getZ(j),12.164))p.setZ(j,12.16)
    p.needsUpdate=true
  }else if(id===timber){
    // The overview also batches the plaque supports and the north
    // frames. Move only the original 24 vertices of the ceiling.
    if(!near(min.y,7.16)||!near(max.x,1.84))return
    for(let j=0;j<p.count;j++){
      if(!near(Math.abs(p.getX(j)),1.84))continue
      const y=near(p.getY(j),7.16)?7.345:7.492
      p.setXYZ(j,p.getX(j),y,p.getZ(j)<13?rear(y):15.09)
    }
    p.needsUpdate=true
  }else{
    const stone=id===skirt
    if(p.count!==48||!near(min.y,3.635)||!near(max.x,stone?2.598:2.575)||
        !near(max.z,stone?15.154:15.09))return
    cheeks(g,stone)
  }
  fitted.add(g)
  g.computeBoundingBox()
  g.computeBoundingSphere()
}
