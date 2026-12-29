import {fitGalleryCaps} from './gallery-caps.js'
import {fitScreens} from './screens.js'

// Keep the original balcony post correction independent of the leaves.
const fitted=new WeakSet()
const centres=[2.135,1.9475,1.8975,1.851]
export function fitGallery(g,m,sid){
  fitGalleryCaps(g,m,sid)
  if(m!==60&&m?.name!=='postlit_red60')return fitScreens(g,m)
  if(fitted.has(g))return
  if(!g.boundingBox)g.computeBoundingBox()
  const {min,max}=g.boundingBox
  const index=[19.371,28.171,36.910,44.738].findIndex(y=>min.y<y+.1&&max.y>y-.2)
  if(index<0)return
  fitted.add(g)
  const offset=centres[index],p=g.attributes.position
  for(let i=0;i<p.count;i++){
    const x=p.getX(i),centre=Math.round(x/offset)*offset,dx=x-centre
    if(Math.abs(centre)>offset)continue
    if(Math.abs(Math.abs(dx)-.0695)<.0001)p.setX(i,centre+Math.sign(dx)*.095)
    else if(Math.abs(Math.abs(dx)-.05742)<.0001)p.setX(i,centre+Math.sign(dx)*.067)
  }
  g.computeBoundingBox()
  g.computeBoundingSphere()
}
