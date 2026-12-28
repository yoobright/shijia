// Four and five. The overview retained a different ring at each end
// of some rolls. Restore the horizontal chord at the full part's bearing
// elevation. The inner ends and UV seams are separate vertex copies.
// Heights in metres. Only the packed part has an overview sid.
const beds={
  458:[[38.964695,38.945],[38.991695,38.967],[39.329697,39.305]],
  459:[[38.956631,38.945],[38.995693,38.945],[38.983631,38.967],[39.022694,38.967]],
  582:[[46.718761,46.7123],[46.733299,46.7123],[46.755371,46.7123],
    [46.81334,46.8083],[46.82468,46.8083],[46.872028,46.8469],[46.923634,46.8983],
    [47.243229,47.2181],[47.295418,47.2625],[47.303715,47.2625]],
  583:[[46.886898,46.8469],[46.910709,46.8983],[46.938625,46.8983],[47.258659,47.2181],
    [47.298096,47.2625],[47.303715,47.2625],[47.571644,47.5655]]
}
const done=new WeakSet()
const near=(a,b)=>Math.abs(a-b)<.00001

// At the fourth wall run two upper blocks occupied the same shoulder.
// b4/c4 obscure this joint behind the plaque. Wang's research model
// (members 16264/16240) has one bearing at the inner bay joint. Centre
// its 210 mm foot over the existing 22.5 mm joint between the arms.
// Material 133 supplies the two separate bottom caps.
function join(g){
  const p=g.attributes.position,discard=new Set()
  for(let i=0;i<p.count;i++){
    const y=p.getY(i)
    if(y<39.55499||y>39.75501)continue
    const x=p.getX(i),z=Math.abs(p.getZ(i)-10.2255)
    const sole=near(y,39.555)&&near(z,.095)
    if(!sole&&!near(z,.129)&&!near(z,.083))continue
    const w=sole?.105:.14715
    if(near(Math.abs(Math.abs(x)-.815),w))p.setX(i,x+Math.sign(x)*.11625)
    else if(near(Math.abs(Math.abs(x)-1.0475),w))discard.add(i)
  }
  if(!discard.size)return
  const keep=[],ix=g.index.array
  for(let i=0;i<ix.length;i+=3){
    if(!discard.has(ix[i])||!discard.has(ix[i+1])||!discard.has(ix[i+2]))keep.push(ix[i],ix[i+1],ix[i+2])
  }
  g.setIndex(keep)
}

const len=Math.hypot(.109,.091)
function seatHead({position:p,normal:n,tangent:t},i,y){
  if(Math.abs(p.getX(i))>.084||p.getZ(i)<10.0398)return
  // Same 15 mm lift as the adjacent fifth post, but on the short
  // second jump of the intermediate set. Retain the end of the slope.
  if(near(y,47.2775))p.setY(i,47.2625)
  else if(!near(y,47.3535))return
  if(n&&n.getY(i)<-.8&&n.getZ(i)>.56&&n.getZ(i)<.59){
    n.setXYZ(i,0,-.109/len,.091/len)
    if(t)t.setXYZ(i,0,.091/len,.109/len)
  }
}

export function fitTopBearing(g,m){
  const id=typeof m==='number'?m:m?.name==='timber_wood31'?31:m?.name==='cedar_wood32'?32:m?.name==='puzuoUnder'?133:0
  const table=beds[g.userData.sid]
  if((id!==31&&id!==133&&!(id===32&&table))||done.has(g))return
  if(!g.boundingBox)g.computeBoundingBox()
  const {min,max}=g.boundingBox
  const four=(id===31&&near(min.y,38.745)&&min.x<0&&min.z>9.9)||
    (id===133&&min.y<39.556&&max.y>39.554&&min.x<0&&max.z>10.3)
  const five=id===31&&near(min.y,46.483)&&min.x<0&&min.z>9
  if(!four&&!five&&!table)return
  done.add(g)
  if(four)join(g)
  const p=g.attributes.position
  if(table||five)for(let i=0;i<p.count;i++){
    const y=p.getY(i)
    if(five)seatHead(g.attributes,i,y)
    if(table)for(const [h,seat] of table)if(near(y,h)){p.setY(i,seat);break}
  }
  g.computeBoundingBox()
  g.computeBoundingSphere()
}
