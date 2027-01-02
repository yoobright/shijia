// Work on the two actual inputs to the catalogue, not just the profile
// generator. A wrong material, merged primitive or old LOD can miss a cut.
import assert from 'node:assert/strict'
import {Vector3} from 'three'
import {packReturns} from './pack-returns.mjs'
import {decodeReturns} from '../src/return-codec.js'
import {packReturnFaces} from '../src/return-seats.js'
import {roofStock} from '../src/roof-frame.js'
import masks from '../src/return-mask.json' with {type:'json'}
import {prepareReturn,rows} from './return-fixtures.mjs'
import light from '../src/return-access.json' with {type:'json'}
import attic from '../src/roof-frame.json' with {type:'json'}
import hip from '../src/eave-stock.json' with {type:'json'}
import rails from '../src/gallery-rails.json' with {type:'json'}
import models from '../src/return-data.json' with {type:'json'}

assert.deepEqual(decodeReturns(packReturns(models)),models)
assert.deepEqual(decodeReturns(packReturns(rails)),rails)
assert.deepEqual(decodeReturns(packReturns(hip)),hip)
assert.deepEqual(decodeReturns(packReturns(attic)),attic)
// Signed deltas on both sides of each length transition, including
// the old two-digit table limit. Test all four hip frames after JSON.
const limits=[0,1,34,35,36,643,644,645,3784,3785,329251,329252,7500000]
const points=limits.flatMap(x=>[x,0-x,x-2,0-x,x+1,0])
for(let axis=0;axis<8;axis++){
  const specimen=[axis,0,points,limits.flatMap(n=>[0,n,0])]
  const packed=JSON.parse(JSON.stringify(packReturns(specimen)))
  assert.deepEqual(decodeReturns(packed),specimen)
}
// Infill V must open upward before the tie is installed. A closed bridge
// over the projecting nose gave the same assembled outline, bed contacts
// and volume. Test which piece owns the head, after codec round-tripping.
// Local coordinates are in 0.01 mm, with height in the third component.
function topArea([,p,index],h){
  let area=0
  for(let i=0;i<index.length;i+=3){
    const a=3*index[i],b=3*index[i+1],c=3*index[i+2]
    if(p[a+2]!==h||p[b+2]!==h||p[c+2]!==h)continue
    area+=(p[b]-p[a])*(p[c+1]-p[a+1])-(p[b+1]-p[a+1])*(p[c]-p[a])
  }
  return area/2
}
{
  const {midCross,midNose}=models[5].middle
  const bed=17290*15540
  assert.equal(topArea(midNose,138950),bed,'fifth nose must reach the tie')
  assert.equal(topArea(midCross,138950),104260*15540-bed,'bridge over fifth nose')
  assert.equal(topArea(midNose,125150),-bed)
  assert.equal(topArea(midCross,125150),bed)
}
const shapes=new Map()
const c=Math.cos(Math.PI/8),s=Math.sin(Math.PI/8)
let hits=0,blocks=0
const joints=[
  [[461.55,455,559.305,845,814.305,930],[539.85,455,565,877.45,820,930]],
  [[461.55,455,555,850,810,914.6],[493,476.47,578,867,831.47,936.07]],
  [[491.55,455,555,875,810,914.6],[491.55,476.47,578,881.55,831.47,936.07]],
  [[461.55,442.326,536.562,845,778.889,883.489],[491.55,469.875,568.762,881.55,815.638,920.238]],
  [[null,0,0,480,447,560],[null,0,0,383,465,575]],
  [[null,0,0,672.3,620.296,719.296],[null,0,0,733.55,613.998,712.998]]
]
const bays=[
  [461.55,471.925,569.118,845,819.042,920],
  [461.55,783,883,850,1138,1240],null,
  [461.55,458.347,550.259,845,786.606,891.206],
  [441.55,474.003,560,830,812,925],
  [346.7,673.798,779.499,678.6,1043.697,1146.5]
]

function checkSolids({g,start},count,board=false){
  assert(Number.isInteger(start))
  const {position:p,normal:n,tangent:t,uv}=g.attributes
  assert.equal(p.count-start,count)
  const vertex=new Vector3(),normal=new Vector3()
  const key=new Map(),seams=new Set()
  const faces=[]
  let volume=0
  for(let i=start;i<p.count;i++){
    const v=vertex.fromBufferAttribute(p,i).clone()
    faces.push(v)
    const xyz=v.toArray().join()
    if(!key.has(xyz))key.set(xyz,key.size)
    normal.fromBufferAttribute(n,i)
    assert(Math.abs(normal.lengthSq()-1)<.0001)
    vertex.fromBufferAttribute(t,i)
    assert(Math.abs(normal.dot(vertex))<.0005&&Math.abs(t.getW(i))===1)
    if(!board)assert(uv.getY(i)>0&&uv.getY(i)<1,'crossed timber islands')
  }
  const idx=g.index.array
  const all=[]
  for(let j=0;j<idx.length;j+=3){
    const tri=[idx[j],idx[j+1],idx[j+2]]
    const [a,b,d]=tri.map(i=>new Vector3().fromBufferAttribute(p,i))
    all.push([a,b,d])
    if(tri[0]<start)continue
    const ids=tri.map(i=>key.get(faces[i-start].toArray().join()))
    for(let k=0;k<3;k++){
      const j=ids[k],l=ids[(k+1)%3]
      assert.notEqual(j,l)
      if(!seams.delete(l+','+j)){
        assert(!seams.has(j+','+l))
        seams.add(j+','+l)
      }
    }
    const area=vertex.crossVectors(b.clone().sub(a),d.clone().sub(a))
    assert(area.length()>1e-10)
    assert(area.dot(normal.fromBufferAttribute(n,tri[0]))>0)
    volume+=a.dot(area)/6
    if(!seams.size){
      assert(volume>0,'inverted solid')
      volume=0
      blocks++
    }
  }
  assert.equal(seams.size,0)
  return all
}

// The triangulation need not match. Both upward and downward surfaces
// must be present at the same height at five distinct points on each bed.
function checkContact(tris,frame,x,hip,station,h,hint,w=61,z=71){
  const C=hip?c:1,S=hip?s:0,Y=(frame.y+h)/1000
  const faces=tris.filter(t=>t.every(p=>Math.abs(p.y-Y)<.000016))
  for(const [u,d] of [[3.6,1.2],[w,z],[-w,z],[-w,-z],[w,-z]]){
    const X=(x+C*u-S*(station+d))/1000,Z=(frame.r-S*u-C*(station+d))/1000
    let up=false,down=false
    for(const [a,b,c] of faces){
      const ab=(b.x-a.x)*(Z-a.z)-(b.z-a.z)*(X-a.x)
      const bc=(c.x-b.x)*(Z-b.z)-(c.z-b.z)*(X-b.x)
      const ca=(a.x-c.x)*(Z-c.z)-(a.z-c.z)*(X-c.x)
      if(ab>=-1e-10&&bc>=-1e-10&&ca>=-1e-10)down=true
      if(ab<=1e-10&&bc<=1e-10&&ca<=1e-10)up=true
    }
    assert(up&&down,JSON.stringify({hint,x,u,d,station,h,up,down}))
    hits++
  }
}

for(const detail of [false,true]){
  let count=0,culled=0
  function verify(item,k,j){
    const {g}=item
    const result=checkSolids(item,atob(light[k][j]).length*2)
    const key=k+'-'+j,coords=g.attributes.position.array.slice(item.start*3)
    if(detail)assert.deepEqual(coords,shapes.get(key),'geometry swap at '+key)
    else shapes.set(key,coords)
    const before=g.index.array.slice(),range=packReturnFaces(g)
    assert(Number.isFinite(range)&&range%3===0)
    assert.equal(packReturnFaces(g),range)
    const f=atob(masks[k][j]),first=before.findIndex(v=>v>=item.start)
    const after=g.index.array
    const indices=new Map()
    for(let a=first;a<before.length;a+=3)indices.set(before[a],a)
    for(let a=0;a<first;a++)assert.equal(after[a],before[a])
    for(let a=first;a<after.length;a+=3){
      const b=indices.get(after[a]),bit=(b-first)/3
      assert(indices.delete(after[a]))
      assert.equal(before[b+1],after[a+1])
      assert.equal(before[b+2],after[a+2])
      assert.equal(!!(f.charCodeAt(bit>>3)&(1<<(bit&7))),a>=range)
    }
    assert.equal(indices.size,0)
    // L3 shares these end faces between all eight sectors. A diagonal
    // fork covers them only on four sectors. Check the actual centres
    // after partitioning, so changes to the template order are safe.
    if(k===3&&(j===2||j===3)){
      const exposed=new Set(j===2?
        ['57,31770,6065','-57,31770,6185']:
        ['1054,31387,6098','1054,31484,6152','-1054,31484,6098','-1054,31387,6152',
         '1054,31656,6065','-1054,31656,6185','1054,31619,6185','-1054,31619,6065'])
      const p=g.attributes.position
      for(let i=first;i<range;i+=3){
        const centre=[0,1,2].map(axis=>Math.round(1000/3*(
          p.getComponent(after[i],axis)+p.getComponent(after[i+1],axis)+p.getComponent(after[i+2],axis))))
        exposed.delete(centre.join())
      }
      assert.equal(exposed.size,0,[...exposed].join(' / '))
    }
    culled+=(g.index.count-range)/3*8
    return result
  }
  for(const [part,items] of [[586,models[5].boards.slice(0,4)],[565,models[5].boards.slice(4)]]){
    const item=prepareReturn(part,detail)
    const count=items.flatMap(t=>t[4]).reduce((n,shape)=>n+shape[1].length,0)
    checkSolids(item,count,true)
  }
  for(const [k,ids] of rows.entries()){
    const frame=models[k]
    const geo=ids.map((sid,j)=>{
      const item=prepareReturn(sid,detail)
      count+=8*item.delta
      return verify(item,k,j)
    })
    for(const [hip,x] of [[0,-frame.x],[0,frame.x],[1,frame.r*s/c]]){
      const tris=geo[hip].concat(geo[2])
      function pair(at,axis,points){
        const [a,h,H,b,y,Y]=points
        const hit=(d,t)=>checkContact(tris,frame,at,axis,d,t,[detail,k,hip])
        if(a!=null){hit(a,h);hit(a,H)}
        hit(b,y);hit(b,Y)
      }
      pair(x,hip,joints[k][hip])
      if(k>0&&k<5){
        const major=k===4?830:joints[k][hip][3]
        const inner=[null,2189,2165.5,2087,2072][k]
        const a=hip?0:Math.sign(x)*(inner-frame.x)*major/(frame.r-frame.ri+200)
        const y=frame.upper+322-frame.y
        const bed=joints[k][hip][5]
        // The skew in plan is in the beam, not in the seat feet.
        for(const h of [hip&&k<3?bed+490:y-96,y])
          checkContact(tris,frame,x+a,hip,major,h,[detail,k,hip,'top'],54,43)
        if(k===1&&!hip||k===3){
          for(const j of [-1,1]){
            const distance=(k===1?520:450)-98.45
            const d=hip?major+s*distance:major
            const u=j*(hip?c:1)*distance
            const base=hip?{r:frame.r-s*u,y:frame.y}:frame
            // The lower arm and the upper return are different
            // lengths. Require a positive bearing at both elevations.
            for(const h of [bed+244,y-96-[0,235,218,224][k]])
              checkContact(tris,base,x+(hip?c:1)*u,hip,d,h,[detail,k,hip,'wing'],52,54)
          }
        }
      }
      if(!hip&&x>0&&bays[k])pair(0,false,bays[k])
      // Fifth infill, in both LODs. The lower 105 mm of the cross arm
      // supports the 172.9 × 155.4 mm nose. Its head reaches the rail.
      if(!hip&&x>0&&k===5){
        checkContact(tris,frame,0,false,678.6,1251.5,[detail,'nose',k],84,75)
        const {attic:g}=roofStock()
        const rail=tris.slice()
        for(let j=0;j<g.index.count;j+=3){
          const q=[0,1,2].map(v=>new Vector3().fromBufferAttribute(g.attributes.position,g.index.getX(j+v)))
          if(q.every(v=>Math.abs(v.y-(frame.y+1389.5)/1000)<.000016))rail.push(q)
        }
        checkContact(rail,frame,0,false,678.6,1389.5,[detail,'nose-top',k],84,75)
      }
      if(!hip&&!k)pair(Math.sign(x)*4215.9774,false,[461.55,643.601,707.225,845,870.826,945])
    }
    if(k){
      const inner=[ids[2]-2,ids[2]-1].flatMap((id,j)=>{
        const item=prepareReturn(id,detail)
        count+=8*item.delta
        return verify(item,k,3+j)
      })
      const mid=[]
      if(k===3)for(const [j,id] of [389,390].entries()){
        const item=prepareReturn(id,detail)
        count+=8*item.delta
        mid.push(...verify(item,3,5+j))
      }
      const tris=inner.concat(geo[2]),r=frame.ri
      const x=r*s/c,origin={r,y:frame.y}
      const [lift,first,seat,front,head,far,cap,post] = [
        null,[355,555,810,520.02,1180.07,920.03,1396.29,2189],
        [355,555,810,520.02,1180.07,920.04,1369.23,2165.5],
        [341,541,778.889,507.78,1164.238,898.39,1288.05,2087],
        [0,200,455.4,513.9,819,909.21,1304.29,2072],
        [0,265,537,529.2,848.998,936.27,1320.52,1949]
      ][k]
      // Check the housing under the *actual* inner ring at both
      // resolutions, including the four diagonal bays on storey 3.
      const [d1,d2,d3,d4,b4,rise,end]=[
        null,[481.55,850,1290,1730,1271.07,75,104.6],
        [461.55,850,1250,1680,1271.07,72,104.6],
        [461.55,830,1190,1530,1255.238,72,104.6],
        [471.55,840,1205,1550,910,73,104.6],
        [481.55,865,1220,1645,896.998,66,78]
      ][k]
      const back=[0,830,850,850,840,860][k]
      const ceiling=frame.upper+341-frame.y
      if(k===2||k===4){
        // The gallery-side tongue belongs to the crossing at the
        // second jump, not to the arm over the upper block.
        const outer=back+(k===2?75:83)
        const tail=key=>Math.max(...frame.bay[key][1].filter((_,i)=>i%3===1).map(d=>-d/100))
        assert.equal(tail('spoke3'),2*back-outer)
        const end=tail('spoke2')
        if(k===2)assert.equal(end,2*back-outer)
        else assert(end-outer>45&&end-outer<80)
        // Edge checks on the complete central bed above this tongue.
        checkContact(tris,origin,0,false,-back,b4-rise,[detail,k,'rear cap'],84,outer-back-2)
      }
      if(k===3){
        const old=prepareReturn(386,detail).g
        for(const i of old.index.array)
          assert(Math.abs(old.attributes.position.getY(i)-(frame.y+lift+68)/1000)>.00001)
      }
      const parts=tris.concat(mid)
      const fascia=prepareReturn(710+k,detail).g
      for(let j=0;j<fascia.index.count;j+=3){
        const q=[0,1,2].map(v=>new Vector3().fromBufferAttribute(fascia.attributes.position,fascia.index.getX(j+v)))
        if(q.every(v=>Math.abs(v.y-(frame.y+ceiling)/1000)<.00002))parts.push(q)
      }
      const check=(u,d,y,w=58,z=60)=>checkContact(parts,origin,u,false,d,y,[detail,k,'infill'],w,z)
      check(0,0,lift+68,125,130)
      check(0,0,lift+200)
      for(const [index,targets] of [[1,[-d1,0,d1]],[2,[-back,0,d2]],[3,[-back,0,d2,d3]]]){
        const y=lift+200+(b4-lift-200)*index/3
        for(const h of [y-rise,y]){
          for(const d of targets)check(0,d,h)
          if(k===3&&index<3){
            for(const i of [-1,1])for(const j of [-1,1]){
              const d=j<0?-targets[0]:targets[2]
              check(i*d,j*d,h,41,45)
            }
          }
          if(index===3)for(const i of [-1,1])for(const j of [-1,1])
            {
              const d=j<0?back:d2
              check(i*(k===3?d:421.55),j*d,h,54,51)
            }
        }
      }
      check(0,d4,ceiling-end,77,84)
      check(0,d4,ceiling,74,52)
      function axis(station,h){checkContact(tris,origin,x,true,station,h,[detail,'inside',k])}
      const rear=[0,460,451.55,451.55,521.55,521.55][k]
      const h=joints[k][1][5]
      axis(0,first)
      for(const d of [-rear,0,front]){
        axis(d,seat)
        axis(d,h)
      }
      axis(far,head)
      axis(far,head+(k<5?91:48))
      const tie=frame.upper+322-frame.y
      axis(cap,tie-(k<5?90:48))
      axis(cap,tie)
      const at=post-200*(post-frame.x)/(frame.r-r+200)
      for(const z of [seat,joints[k][0][5],head,head+(k<5?91:48),...(k<5?[tie]:[])])
        checkContact(tris,origin,at,false,0,z,[detail,'side',k])
    }
    // No redundant centre-bay beam. The gallery ties and genuine
    // infill members in the other material stay in place.
    // On the fifth storey this same batch includes legitimate upper
    // ties at 47.734 and above. Test only the bracket course itself.
    const centre=geo[2].filter(f=>f.every(v=>Math.abs(v.x)<.185&&v.y<(frame.upper+500.01)/1000)&&Math.max(...f.map(v=>v.z))-Math.min(...f.map(v=>v.z))>2)
    assert.equal(centre.length,0)
  }
  console.log(detail?'detail':'overview',count,'net triangles on 6 eaves and 5 inner corners, excluding adjacent caps;',culled,'hidden,',count-culled,'in intact view')
  // Includes eight copies of the four-way L3 bay here. The full
  // octagonal, LOD and per-view budget is checked separately.
  assert(count-culled<(detail?63000:112000))
}
console.log(blocks,'closed solids and',hits,'checks on opposed contact faces')
