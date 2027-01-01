// Retain old and edge only for identifying the input batches. Locate
// the sill over the actual two faces of each gallery's outer binder.
// Dimensions in metres. See docs/gallery-caps.md for evidence limits.
export const railCourses=[
  [18.375,12.420,12.872,2.135,12.371328,12.497528,.565,.160,.368],
  [27.128,12.035,12.502,1.9475,11.849264,11.975464,.630,.151,.427],
  [35.869,11.495,11.922,1.8975,11.326293,11.452493,.545,.138,.402],
  [43.690,10.890,11.312,1.851,10.896181,11.017881,.560,.143,.431]
].map(([deck,old,edge,bay,rear,front,extension,head,reach],i)=>({
  deck,old,edge,bay,rear,front,extension,head,projection:reach-(front-rear)/2,
  r:(front+rear)/2,returns:i!==3
}))
const materials={edge_red58:58,end_red59:59}
const fitted=new WeakSet()
const near=(a,b)=>Math.abs(a-b)<.0001

export function fitRailBearings(g,m){
  const mat=typeof m==='number'?m:materials[m?.name]
  if((mat!==58&&mat!==59)||fitted.has(g)||!g.index)return
  if(!g.boundingBox)g.computeBoundingBox()
  const {min}=g.boundingBox
  const course=railCourses.find(({deck})=>near(min.y,deck-(mat===58?.380:.361)))
  if(!course)return
  const {deck}=course
  const p=g.attributes.position
  const joist=[],strip=[],heads=[]
  for(let i=0;i<p.count;i++){
    const x=Math.abs(p.getX(i)),y=p.getY(i)-deck
    if(mat===58&&near(x,.0955)&&y<-.1)joist.push(i)
    if(mat===58&&near(y,-.057))strip.push(i)
    if(x<2.3&&near(y,mat===59?-.137:-.120))heads.push(i)
  }
  if(heads.length!==36||mat===58&&(joist.length!==24||strip.length!==12))return
  fitted.add(g)
  // Keep the lower bed fixed. The new sill and the fascia
  // meet on the same plane at the top of the oblique supports.
  for(const i of strip)p.setY(i,deck-.120)
  for(const i of heads)p.setY(i,p.getY(i)+.033)
  // The diagonal tie and both lap ends are installed by gallery-caps.
  p.needsUpdate=true
  g.computeBoundingBox()
  g.computeBoundingSphere()
}
