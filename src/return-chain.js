import {Quaternion,Vector3} from 'three'
import route from './return-chain.json' with {type:'json'}

// Separate from the eight radial roof stays. Coordinates and lengths here
// are in millimetres. The photographed bend over the bowl constrains the
// envelope, not the number of links or the fastenings hidden behind it.
const radians=Math.PI/180
function path(){
  const {points}=route,way=[]
  for(let j=1;j<points.length;j++){
    const [start,sx,sy,sz]=points[j-1],[end,x,y,z,a]=points[j]
    way[start]=new Vector3(sx,sy,sz)
    if(end>start+1){
      // Arc length from the low point is a*sinh(u/a). Interpolate
      // lengths to retain the pitch up the steep hanging sections.
      const d=Math.hypot(x-sx,z-sz)
      const mid=d/2-a*Math.asinh((y-sy)/(2*a*Math.sinh(.5*d/a)))
      const s0=Math.sinh(-mid/a),s1=Math.sinh((d-mid)/a)
      for(let k=start+1;k<end;k++){
        const u=s0+(s1-s0)*(k-start)/(end-start)
        const w=(mid+a*Math.asinh(u))/d
        way[k]=new Vector3(sx+(x-sx)*w,sy+a*(Math.hypot(1,u)-Math.hypot(1,s0)),sz+(z-sz)*w)
      }
    }
    way[end]=new Vector3(x,y,z)
  }
  return way
}

// The collar has 10 or 20 flats. Seat each foot on its own plane.
function staple(face,angle,sides){
  const az=angle*radians
  const delta=((Math.floor(angle*sides/360)+.5)*360/sides-angle)*radians
  const foot=x=>(113*Math.cos(Math.PI/sides)-x*Math.sin(delta))/Math.cos(delta)
  const contour=[[-13,foot(-13)],[-13,138],[-9,142],[9,142],[13,138],[13,foot(13)],
    [7,foot(7)],[7,133],[4,136],[-4,136],[-7,133],[-7,foot(-7)]]
  const [lower,upper]=[62.393,62.399].map(y=>contour.map(([x,r])=>[
    .001*(r*Math.sin(az)+x*Math.cos(az)),y,.001*(r*Math.cos(az)-x*Math.sin(az))
  ]))
  clasp(face,lower,upper)
}

// Extrude two simple U profiles. The wheel and rib guides have
// square inner corners. The two longer hangers have bevels on both.
function clasp(face,a,b){
  const n=a.length
  for(let i=0;i<n;i++){
    const j=(i+1)%n
    face(a[i],a[j],b[j],b[i],.54)
  }
  const patch=(i,j,k,l)=>{
    face(b[i],b[j],b[k],l==null?null:b[l],.63)
    face(a[k],a[j],a[i],l==null?null:a[l],.41)
  }
  patch(0,1,n-2,n-1)
  patch(4,5,6,7)
  if(n===12){
    patch(1,2,9,10)
    patch(2,3,8,9)
    patch(3,4,7,8)
  }else{
    patch(1,2,8)
    patch(2,3,7,8)
    patch(3,4,7)
  }
}

// The two changes in direction on the left and the lower turn
// require lateral restraint. Place these inferred guides against
// a solid wheel rim and two ribs, never across the openwork.
function guides(face,sides){
  function fix(angle,x,y,r,slope,lift,lo,hi,h){
    const sn=Math.sin(angle),cs=Math.cos(angle),c=Math.cos(slope),s=Math.sin(slope)
    const w=3.2,d=.85*w
    const profile=[[lo-w,0],[lo-w,h+w-d],[lo-w+d,h+w],[hi+w-d,h+w],[hi+w,h+w-d],
      [hi+w,0],[hi,0],[hi,h],[lo,h],[lo,0]]
    const loop=u=>profile.map(([t,v])=>{
      const z=r+u*s+v*c
      return [((x+t)*cs+z*sn)*.001,(y+u*c-v*s)*.001,(z*cs-(x+t)*sn)*.001]
    })
    clasp(face,loop(lift-2),loop(lift+2))
  }
  const a=sides===10?-5:-7.5
  const r=1049*Math.cos((10+a)*radians)
  fix(a*radians,r*Math.tan((-9.5-a)*radians),59312,r,0,0,7.42,15,8)
  function rib(az,y0,r0,y1,r1,lift,lo,hi,h){
    fix(az*radians,0,(y0+y1)*.5,12+(r0+r1)*.5,Math.atan2(r1-r0,y1-y0),lift,lo,hi,h)
  }
  rib(-28.63,57786.87,1223.54,58021.04,1179.19,48,-9.6,-3.67,13)
  rib(-6.13,57549,1238,57786.87,1223.54,102,-4.20,3,16)
}

export function hangingChain({push,quad,face},sides){
  const p=path(),{twists,extend}=route
  // Carry the cross-section along the line by minimal rotation. The
  // two middle links turn through a much sharper bend than the sides.
  const transport=new Quaternion(),previous=new Vector3(),along=new Vector3()
  const axis=new Vector3(p[0].x,0,p[0].z),width=new Vector3(),cross=new Vector3()
  const A=new Vector3(),B=new Vector3(),M=new Vector3()
  const out=new Vector3(),normal=new Vector3(),centre=new Vector3(),v=new Vector3()
  let span=1
  for(let i=0;i+1<p.length;i++){
    along.subVectors(p[i+1],p[i]).normalize()
    if(i)axis.applyQuaternion(transport.setFromUnitVectors(previous,along)).normalize()
    else axis.projectOnPlane(along).normalize()
    previous.copy(along)
    while(i>twists[span][0])span++
    const [a,u]=twists[span-1],[b,w]=twists[span]
    const angle=(u+(w-u)*(i-a)/(b-a)+(i%2)*90)*radians
    width.copy(axis).applyAxisAngle(along,angle)
    cross.crossVectors(along,width)
    A.copy(p[i]).addScaledVector(along,10-extend[i])
    B.copy(p[i+1]).addScaledVector(along,extend[i+1]-10)
    M.lerpVectors(A,B,.5)
    let first
    for(let k=0;k<8;k++){
      const theta=k*Math.PI/4
      out.copy(along).multiplyScalar(Math.cos(theta)).addScaledVector(width,Math.sin(theta))
      centre.copy(k%4===2?M:k===7||k<2?B:A).addScaledVector(out,10)
      for(let j=0;j<3;j++){
        const t=j*2*Math.PI/3
        normal.copy(out).multiplyScalar(Math.cos(t)).addScaledVector(cross,Math.sin(t))
        v.copy(centre).addScaledVector(normal,3.2).multiplyScalar(.001)
        const id=push(v.toArray(),normal.toArray(),.46+.15*normal.y)
        if(!k&&!j)first=id
      }
    }
    for(let k=0;k<8;k++){
      const s=first+3*k,t=first+3*((k+1)%8)
      for(let j=0;j<3;j++){
        const next=(j+1)%3
        quad(s+j,t+j,t+next,s+next)
      }
    }
  }
  staple(face,-9,sides)
  staple(face,8,sides)
  guides(face,sides)
}
