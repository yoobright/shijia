// The outer beam, the ceramic socket and its two jaws are separate
// primitives. Work in their common 22.5° frame so the tongue, crown and
// end grain follow the cheek even when overview runs span two storeys.
// Each row is the centre of the old end cut, followed by the inferred
// drop, slope, ceramic scale and exposed upper timber scale.
// The e4 face and oblique b2 / b3 views constrain the tile clearance.
// #73 shows 64–66 px below the fourth sleeve, versus 94 before taper.
const sections=[
  [19.734326, 9.666,.050,.142,.91,.79],
  [17.197198,14.189,.060,.145,.89,.77],
  [16.421123,22.944,.069,.169,.86,.79],
  [15.400427,31.564,.066,.173,.88,.82],
  [14.504206,40.021,.102,.246,.81,.685],
  [13.829876,47.784,.047,.137,.93,.76]
]
const S=Math.sin(Math.PI/8),C=Math.cos(Math.PI/8)
const ids={cedar:28,end:38,beast:48,maskSkin:49,maskCrown:50,maskMouth:51}
const fitted=new WeakSet()
export function fitSleeve(g,m){
  const id=typeof m==='number'?m:ids[m.name]
  const beam=id===28||id===38
  if((!beam&&!(id>=48&&id<=51))||fitted.has(g))return
  fitted.add(g)
  if(!g.boundingBox)g.computeBoundingBox()
  const {min,max}=g.boundingBox
  const {position:p,normal:n,tangent:t,color:paint}=g.attributes
  let moved=false
  for(const [radius,origin,drop,slope,socket,stock] of sections){
    const width=beam?stock:socket
    if(max.y<origin-.16||min.y>origin+.14||max.z<radius*C-.20||max.x<radius*S-.18)continue
    const length=.915,height=1.071
    // Map tangents with the local Jacobian, normals with its inverse
    // transpose. Keep the authored split normals and tangent handedness.
    function orient(a,i,normal,pitch,shear){
      if(!a)return
      const x=a.getX(i),y=a.getY(i),z=a.getZ(i)
      const u=S*x+C*z,v=(C*x-S*z)*(normal?1/width:width)
      const det=length*pitch+shear*slope
      const r=normal?(pitch*u+shear*y)/det:length*u+slope*y
      const h=normal?(length*y-slope*u)/det:pitch*y-shear*u
      const l=1/Math.max(.00001,Math.sqrt(r*r+h*h+v*v))
      a.setXYZ(i,(S*r+C*v)*l,h*l,(C*r-S*v)*l)
    }
    for(let i=0;i<p.count;i++){
      const y=p.getY(i)-origin
      if(y<-.16||y>(id===28?.37:.14))continue
      const x=p.getX(i),z=p.getZ(i),r=x*S+z*C-radius,v=x*C-z*S
      // The exposed timber recedes behind the ceramic. Match the
      // chamfered rings of the upper beam alone, including the two
      // behind the first bell. The lower beam and hangers stay fixed.
      if(id===28&&r<-.135&&r> -1.5){
        const w=Math.abs(v),near=r>-.39
        const ring=near?(r>-.20?.120:.124):r> -1.1?.135:.134
        if(Math.min(Math.abs(w-ring),Math.abs(w-ring+.012))>.00001)continue
        const factor=ring===.134?stock+(1-stock)*.28:stock
        const lower=near&&ring===.124?.25*drop:0
        p.setXYZ(i,x+C*v*(factor-1),origin+y-lower,z-S*v*(factor-1))
        // The sleeve transform above includes pitch. Here only the
        // transverse component changes, leaving the lower seat level.
        for(const a of [n,t]){
          if(!a)continue
          const ax=a.getX(i),ay=a.getY(i),az=a.getZ(i)
          const dv=(C*ax-S*az)*((a===n?1/factor:factor)-1)
          const scale=1/Math.hypot(ax+C*dv,ay,az-S*dv)
          a.setXYZ(i,(ax+C*dv)*scale,ay*scale,(az-S*dv)*scale)
        }
        if(near&&paint)paint.setXYZ(i,paint.getX(i)*.43,paint.getY(i)*.39,paint.getZ(i)*.38)
        moved=true
        continue
      }
      if(y>.14)continue
      if(r<-.135||r>(beam?.001:.27)||Math.abs(v)>.15)continue
      // Spread the open lips at the tip only. The tongue and the
      // separate teeth follow this same continuous shape.
      const a=Math.max(0,r-.07),b=Math.max(-.047,Math.min(.025,y))
      const jaw=1.35*a*b
      const pitch=height+(b===y?1.35*a:0),shear=slope-(a>0?1.35*b:0)
      const out=radius+length*r+slope*y-.012,h=height*y-slope*r-drop+jaw
      p.setXYZ(i,S*out+C*v*width,origin+h,C*out-S*v*width)
      orient(n,i,true,pitch,shear)
      orient(t,i,false,pitch,shear)
      // Soot-dark recess around the short teeth. Preserve the fired
      // edge highlights in the normal/roughness atlas as the light turns.
      if(paint){
        const lip=id===49&&r>.112&&y<.028&&y>-.066
        const shade=beam?.34:id===48?.40:id===50?.83:id===51?.32:lip?.30:.57
        paint.setXYZ(i,paint.getX(i)*shade,paint.getY(i)*shade,paint.getZ(i)*shade)
      }
      moved=true
    }
  }
  if(moved){
    g.computeBoundingBox()
    g.computeBoundingSphere()
  }
}
