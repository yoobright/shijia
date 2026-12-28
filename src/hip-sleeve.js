// The outer beam, the ceramic socket and its two jaws are separate
// primitives. Work in their common 22.5° frame so the tongue, crown and
// end grain follow the cheek even when overview runs span two storeys.
// Each row is the centre of the old end cut, followed by the inferred
// drop, slope and width factor. The e4 face and the oblique b2 / b3
// views constrain the clearance below the terminal round tile.
const sections=[
  [19.734326, 9.666,.050,.142,.91],
  [17.197198,14.189,.060,.145,.89],
  [16.421123,22.944,.069,.169,.86],
  [15.400427,31.564,.066,.173,.88],
  [14.504206,40.021,.102,.246,.81],
  [13.829876,47.784,.047,.137,.93]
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
  for(const [radius,origin,drop,slope,width] of sections){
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
      if(y<-.16||y>.14)continue
      const x=p.getX(i),z=p.getZ(i),r=x*S+z*C-radius,v=x*C-z*S
      // Leave the spliced shaft, the two suspension eyes, and all
      // neighbouring rafters where they are. Only the tenon enters here.
      // Gradually cool the narrow soffit immediately below the collar.
      // Grade the last structural ring into the lowered tenon. The roof
      // sheathing and slats at the same radius have no such paired bevel.
      if(beam&&r<-.135&&r>-.39&&Math.abs(v)<.126){
        if(Math.abs(v)>.106&&Math.abs(Math.abs(v)-.118)<.0065&&
           [ .067,-.138,-.126 ].some(h=>Math.abs(h-y)<.0001))
          p.setY(i,origin+y-.25*drop)
        if(paint)paint.setXYZ(i,paint.getX(i)*.43,paint.getY(i)*.39,paint.getZ(i)*.38)
        moved=true
        continue
      }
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
