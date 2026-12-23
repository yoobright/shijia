import {BufferAttribute} from 'three'

// The octagonal faces share their geometry. Only the four-leaf diagonal
// screens have these widths. Main doors, open leaves and paired side lights
// are separate primitives. Metres in the original GLB's local frame.
// [grid foot, head, estimated lift, post centre, radial and lateral batter]
// The SW close-ups constrain levels 3 and 4. Use smaller changes on 2 and 5
// where the rail obscures the bottom of the grid.
const profiles=[
  [19.371,20.493,.150,2.135, .062556,.005737],
  [28.171,29.275,.190,1.9475,.035161,.005153],
  [36.910,37.991,.150,1.8975,.015915,.005188],
  [44.738,45.746,.100,1.851, .037843,.004730]
]
const parts={60:'postlit_red60',63:'cedar_wood63',64:'timber_wood64',65:'edge_wood65'}
const members=new Set(Object.values(parts))
const fitted=new WeakSet()

export function fitGallery(g,m){
  const name=typeof m==='number'?parts[m]:m?.name
  if(!members.has(name)||fitted.has(g))return
  const post=name===parts[60]
  if(!g.boundingBox)g.computeBoundingBox()
  const {min,max}=g.boundingBox
  if(!post&&(max.x<1.18||max.x>1.80||Math.abs(min.x+max.x)>.001)){
    if(name===parts[64])markReveals(g)
    return
  }
  const course=profiles.find(([foot])=>min.y<foot+.1&&max.y>foot-.2)
  if(!course)return
  fitted.add(g)
  const [foot,head,lift,offset,run,batter]=course
  const rows=head>40?8:9
  const p=g.attributes.position
  for(let i=0;i<p.count;i++){
    const x=p.getX(i),y=p.getY(i)
    if(post){
      // The broad lower post and the neck under the handrail have
      // different shoulders. Retain both bearing faces and the corner post.
      const centre=Math.round(x/offset)*offset
      const dx=x-centre
      if(Math.abs(centre)>offset)continue
      if(Math.abs(Math.abs(dx)-.0695)<.0001)p.setX(i,centre+Math.sign(dx)*.095)
      else if(Math.abs(Math.abs(dx)-.05742)<.0001)p.setX(i,centre+Math.sign(dx)*.067)
    }else{
      if(y<foot-.24||y>=head-.004)continue
      // Translate each crossbar rigidly. Only the vertical lattice strips
      // and recessed skirt stretch. The thin mouldings stay on their rails.
      const row=Math.max(0,Math.round(rows*(y-foot)/(head-foot)))
      const rise=lift*(1-row/rows)
      p.setXYZ(i,x*(1-batter*rise),y+rise,p.getZ(i)-run*rise)
    }
  }
  if(name===parts[64])markReveals(g)
  g.computeBoundingBox()
  g.computeBoundingSphere()
}

// Each recessed panel has two horizontal edges under the projecting rails.
// Derive the reveal from the actual mesh after fitting, so the moving leaves
// and the side bays keep their own dimensions in both levels of detail.
function markReveals(g){
  const p=g.attributes.position,heights=new Set()
  for(let i=0;i<p.count;i++)heights.add(Math.round(p.getY(i)*1000))
  const edges=[...heights].sort((a,b)=>a-b)
  const limits=new Float32Array(p.count*2)
  if(edges.length===6){
    for(let i=0;i<p.count;i++){
      const y=Math.round(1000*p.getY(i))
      const lo=edges.indexOf(y)&~1
      limits[i*2]=(y-edges[lo])*.001
      limits[i*2+1]=(edges[lo+1]-y)*.001
    }
  }else limits.fill(1)
  g.setAttribute('reveal',new BufferAttribute(limits,2))
}

export function panelFinish(m){
  if(m.name!=='timber_wood64')return
  m.customProgramCacheKey=()=> 'screen-inset'
  m.onBeforeCompile=shader=>{
    const varying='varying vec2 vReveal;\n'
    shader.vertexShader='attribute vec2 reveal;\n'+varying+shader.vertexShader.replace(
      '#include <begin_vertex>','#include <begin_vertex>\n vReveal=reveal;')
    shader.fragmentShader=varying+shader.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      float shade=mix(.39,1.,smoothstep(.002,.039,vReveal.y));
      shade*=mix(.73,1.,smoothstep(.001,.016,vReveal.x));
      diffuseColor.rgb*=shade*vec3(1.18,1.03,.94);
    `)
  }
}
