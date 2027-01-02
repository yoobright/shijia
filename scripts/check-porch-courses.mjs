// Probe the assembled ceramic return in the actual index order of each
// GLB. The supporting board is measured from its vertices, independently
// of the analytic seat used in drip.js. Distances here are in metres.
import {Matrix4} from 'three'
import assert from 'node:assert/strict'
import {assembleTower} from '../src/assemble.js'
import {eaves} from '../src/roof-tiles.js'
import {sectors,runCount} from '../src/eave-grid.js'
import {station} from './check-roof-tiles.mjs'
import {untextured} from './untextured.mjs'

const {front,wing,lift}=eaves[0],oct=Math.tan(Math.PI/8)
const clamp=x=>Math.max(0,Math.min(1,x))
function ramp(x){
  const a=clamp(x)
  return a*a*(3-2*a)
}
function panEdge(g,side){
  // Match the profile used in the depth and painted programs. Even
  // where the seats have shifted sideways the pan remains continuous.
  const {position:p,panBed:bed}=g.attributes
  const count=runCount(side,0)+1,pitch=2*oct*front/count
  const points=[]
  for(let j=0;j<p.count;j++){
    const x=p.getX(j),z=p.getZ(j)
    if(z<front-.00001)continue
    const tip=clamp(2*Math.abs(x)/(oct*z)-1)
    const k=clamp(1-(front-z)/lift)
    const swept=x*(1-wing*tip**4*k*k*(1+.78*(1-k))/z)
    const px=station(0,side,[x,z])
    const f=px/pitch+.5*(count%2)
    const d=f-Math.floor(f)-.5
    const flare=Math.abs(px-swept)/pitch
    const curve=16+2.1*Math.max(ramp((flare-.008)/.058),ramp((tip-.27)/.40))
    const h=bed.getX(j)+.013*Math.min(1,curve*d*d)*(1-ramp((Math.abs(x)/(oct*z)-.77)/.23))
    points.push([x,h,z])
  }
  return points.sort((a,b)=>a[0]-b[0])
}

function boardEdge(g){
  const {position:p,eavePart:mark}=g.attributes
  const row=new Map()
  for(let i=0;i<p.count;i++){
    if(!mark.getZ(i)||mark.getX(i)!==1)continue
    const x=p.getX(i),y=p.getY(i),z=p.getZ(i)
    const key=Math.round(1000*x/(oct*z))
    if(!row.has(key)||row.get(key)[2]<z)row.set(key,[x,y,z])
  }
  assert.equal(row.size,27,'Simplification lost a porch bearing')
  return [...row.values()].sort((a,b)=>a[0]-b[0])
}
function at(line,x){
  const j=line.findIndex(a=>a[0]>=x)
  assert(j>0,'Outside the fitted eave')
  const [a,b,c]=line[j-1],[d,e,f]=line[j]
  const t=(x-a)/(d-a)
  return [b+(e-b)*t,c+(f-c)*t]
}
function pointOnStrip(g,offset,count,x,z){
  const {position:p}=g.attributes
  for(let i=offset;i<offset+count;i+=3){
    const a=g.index.getX(i),b=g.index.getX(i+1),c=g.index.getX(i+2)
    const ax=p.getX(a),az=p.getZ(a)
    const ux=p.getX(b)-ax,uz=p.getZ(b)-az,vx=p.getX(c)-ax,vz=p.getZ(c)-az
    const det=ux*vz-uz*vx
    if(Math.abs(det)<1e-10)continue
    const u=((x-ax)*vz-(z-az)*vx)/det
    const v=((z-az)*ux-(x-ax)*uz)/det
    if(Math.min(u,v,1-u-v)>=-.00002)return (1-u-v)*p.getY(a)+u*p.getY(b)+v*p.getY(c)
  }
  assert.fail('Open drip at '+x+','+z)
}

// Intersect actual triangle edges with the entire swept front arris.
// A check at the valley centre misses a heel buried behind either ear.
function bedding(g,start,end,line){
  const p=g.attributes.position
  let worst=-Infinity
  for(let i=start;i<end;i+=3){
    let hits=0
    for(let k=0;k<3;k++){
      const a=g.index.getX(i+k),b=g.index.getX(i+(k+1)%3)
      const x=p.getX(a),z=p.getZ(a),dx=p.getX(b)-x,dz=p.getZ(b)-z
      for(let j=1;j<line.length;j++){
        const [u,h,r]=line[j-1],[v,H,R]=line[j]
        if(Math.max(x,x+dx)<u||Math.min(x,x+dx)>v)continue
        const m=(R-r)/(v-u),t=(r-z+(x-u)*m)/(dz-dx*m)
        const s=(x+dx*t-u)/(v-u)
        if(!(t>=0&&t<=1&&s>=0&&s<=1))continue
        const y=p.getY(a)+t*(p.getY(b)-p.getY(a))
        worst=Math.max(worst,h+s*(H-h)-y)
        hits++
        break
      }
    }
    assert.equal(hits,2,'Drip does not straddle the arris')
  }
  return worst
}

async function inspect(file){
  const root=await untextured(file)
  for(const o of assembleTower(root))o.updateMatrix()
  root.updateMatrixWorld(true)
  const octagon=sectors.map(()=>({}))
  root.traverseVisible(m=>{
    if(!m.isMesh)return
    const key=({cap2_ceramic42:'drip',eave_red37:'board',tile:'pan'})[m.material.name]
    if(!key)return
    const g=m.geometry
    if(!g.boundingBox)g.computeBoundingBox()
    if(g.boundingBox.min.y>10||g.boundingBox.max.z<front-.01||
       (key==='drip'&&g.attributes.position.count<1000))return
    for(let j=0;j<(m.isInstancedMesh?m.count:1);j++){
      const a=new Matrix4()
      if(m.isInstancedMesh)m.getMatrixAt(j,a)
      a.premultiply(m.matrixWorld)
      const slot=(8+Math.round(4*Math.atan2(a.elements[8],a.elements[10])/Math.PI))%8
      assert(!octagon[slot][key],file+' duplicate '+key)
      octagon[slot][key]=g
    }
  })
  const falls=[],beds=[],seats=[]
  for(const [i,{pan,board,drip}] of octagon.entries()){
    const side=sectors[i],n=runCount(side,0),far=file==='overview'
    const edge=panEdge(pan,side),beam=boardEdge(board)
    const p=drip.attributes.position,size=far?28:54
    const base=n*(far?18:34),step=3*(far?22:48),first=n*(far?48:96)
    assert.equal(p.count,base+(n+1)*size)
    for(let j=0;j<=n;j++){
      let a=Infinity,b=-Infinity,back=Infinity
      for(let l=0;l<size;l++){
        const i=base+size*j+l
        a=Math.min(a,p.getX(i))
        b=Math.max(b,p.getX(i))
        back=Math.min(back,p.getZ(i))
      }
      const x=(a+b)/2
      const [top,z]=at(edge,x),[seat,r]=at(beam,x)
      const start=first+j*step,end=start+step,bottom=far?18:drip.attributes.dripFace.getZ(base+size*j+18)>.8?51:48
      const surface=q=>pointOnStrip(drip,start,far?24:30,x,q)
      const h=surface(z),under=pointOnStrip(drip,end-bottom,bottom,x,r)
      const rise=top-h,insert=seat-under
      const tag=file+' '+side+'0 watercourse '+j
      assert(z-back>.03&&z-back<.08,tag+' lost tail')
      assert(r>z&&surface(r)<h&&surface(r)>under+.021,tag+' broken run-off')
      assert(rise>.001&&rise<.022,tag+' reverse or excessive step '+rise)
      assert(insert>=-.00025&&insert<=.005,tag+' seat not engaged '+insert)
      const depth=bedding(drip,end-bottom,end,beam)
      assert(depth>.0003&&depth<.003,tag+' heel off bearing '+depth)
      seats.push(depth)
      falls.push(rise)
      beds.push(insert)
    }
  }
  const mm=a=>[Math.min(...a),Math.max(...a)].map(x=>(1000*x).toFixed(2)).join('–')
  console.log(file,falls.length,'porch channels, fall',mm(falls),'mm, seat',mm(beds),'mm, heel',mm(seats),'mm')
}
for(const name of ['overview','yingxian'])await inspect(name)
