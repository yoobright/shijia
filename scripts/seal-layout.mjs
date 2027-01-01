import assert from 'node:assert/strict'
import {writeFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import field from './seal-observations.json' with {type:'json'}
import counts from './eave-observations.json' with {type:'json'}
import plates from '../src/tile-marks.json' with {type:'json'}
import grid from '../src/eave-rows.json' with {type:'json'}

function plateID(face){
  const key=face.slice(0,-1)
  return ({S:'so',W:'we',N:'no',E:'ea'}[key]??key.toLowerCase())+face.at(-1)
}

// One-based ordinary rolls seen from outside. Both hip ends are anchors,
// never counted as ordinary rolls. Do not interpolate motifs between anchors.
export function modelStation(face,position){
  const key=face.slice(0,-1),level=Number(face.at(-1))
  const from=counts[key][0][level],to=grid.ordinaryPerFace[level]
  assert(Number.isInteger(position)&&position>=1&&position<=from)
  const x=position*(to+1)/(from+1)
  if(x%1!==.5)return Math.round(x)
  // At an exact half pitch the closer projected centre breaks the tie.
  // Compare only the registered abscissa, never the motif or colour.
  const {marks,model}=plates[plateID(face)]
  const i=Math.floor(x),u=marks[2*(position-1)]
  assert(Number.isFinite(u)&&model.length===2*to)
  return Math.abs(u-model[2*i-2])<Math.abs(u-model[2*i])?i:i+1
}

export function registerSeals(){
  const observed={},overlap=new Set(),rims=new Map(),landmarks=new Set()
  let identified=0
  for(const {face,photo,first,marks,centres,softRim=[],visibleUpper=[],visibleLower=[]} of field.cuts){
    const n=counts[face.slice(0,-1)][0][Number(face.at(-1))]
    const [,width,height]=field.photos[photo]
    assert(Number.isInteger(first)&&first>=1&&first+marks.length-1<=n,face)
    assert.match(marks,/^[RC?]+$/)
    assert.equal(marks.length,centres.length,face+' landmarks')
    const row=observed[face]??=Array(n).fill('?')
    for(const p of [...visibleUpper,...visibleLower]){
      assert(softRim.includes(p)&&marks[p-first]==='C')
      assert(visibleUpper.includes(p)!==visibleLower.includes(p))
    }
    for(const position of softRim){
      assert(Number.isInteger(position)&&position>=first&&position<first+marks.length)
      const id=face+'-'+position
      const detail=visibleUpper.includes(position)?'U':visibleLower.includes(position)?'L':''
      if(rims.has(id))assert.equal(rims.get(id),detail)
      rims.set(id,detail)
    }
    centres.forEach(([x,y],i)=>{
      assert(x>(centres[i-1]?.[0]??0)&&x<width&&y>0&&y<height,photo+' #'+(first+i))
      const id=face+'-'+(first+i)
      assert(!landmarks.has(photo+'-'+id),'Duplicate observation '+photo+' '+id)
      landmarks.add(photo+'-'+id)
      const j=first+i-1
      if(marks[i]==='?')return
      identified++
      if(row[j]!=='?'){
        assert.equal(row[j],marks[i],face+' conflicting readings at '+(j+1))
        overlap.add(id)
      }
      row[j]=marks[i]
    })
  }
  const layout={}
  for(const [face,source] of Object.entries(observed)){
    const n=grid.ordinaryPerFace[Number(face.at(-1))]
    const row=Array(n).fill('?')
    source.forEach((mark,i)=>{
      const rim=rims.get(face+'-'+(i+1))
      if(mark==='?')return
      const j=modelStation(face,i+1)-1
      assert(j>=0&&j<n)
      assert(row[j]==='?'||row[j].toUpperCase().replace(/[LU]/,'C')===mark,face+' unequal counts merge different types at '+(j+1))
      // Where two identical readings share one station keep the softer one.
      row[j]=rim!==undefined?(rim||mark.toLowerCase()):row[j]==='?'?mark:row[j]
    })
    layout[face]=row.join('')
  }
  const stats=s=>{
    const returned=s.match(/R/ig)?.length||0,coiled=s.match(/[CLU]/ig)?.length||0
    return {distinct:returned+coiled,returned,coiled}
  }
  const rows=Object.values(layout).join('')
  // Partial marks are separate hypotheses. Keep them out of
  // the counts above and never overwrite a reading on either grid.
  const guide={}
  for(const [face,row] of Object.entries(observed)){
    // Capture the two independent scales before adding any suggestions.
    const id=plateID(face),projection=layout[face].toUpperCase().replace(/[LU]/g,'C')
    assert.equal(plates[id].marks.length,2*row.length,id)
    assert.equal(plates[id].model.length,2*projection.length,id)
    guide[id]=[row.join(''),projection]
  }
  const candidates=field.candidates??[]
  for(const {face,photo,position,variant} of candidates){
    const raw=observed[face], mapped=layout[face]
    assert.equal(raw[position-1],'?')
    assert(field.cuts.some(c=>c.photo===photo&&c.face===face&&c.marks[position-c.first]==='?'))
    assert.match(variant,/^[rc]$/)
    const j=modelStation(face,position)-1
    assert.equal(mapped[j],'?')
    layout[face]=mapped.slice(0,j)+variant+mapped.slice(j+1)
  }
  return {layout,guide,photos:Object.keys(field.photos).length,faces:Object.keys(layout).length,
    centres:landmarks.size,identified,overlap:overlap.size,
    photo:stats(Object.values(observed).flat().join('')),model:stats(rows),
    candidates:candidates.length,softRims:rows.match(/[rcLU]/g)?.length||0}
}

// Compare only pairs legible together on at least one original. Never
// bridge a hip, count the same physical pair twice or use model indices.
// A strict repeat at lag d requires the same class at i and i + d.
// Count contradictions. Absence of a contradiction would not prove a rule.
export function samePhotoPairs(lag,minimum=1){
  assert(Number.isInteger(lag)&&lag>0)
  const rows=new Map()
  for(const {face,photo,first,marks} of field.cuts){
    const id=face+'-'+photo
    if(!rows.has(id))rows.set(id,{face,at:new Map()})
    const {at}=rows.get(id)
    for(let j=0;j<marks.length;j++)if(marks[j]!=='?')at.set(first+j,marks[j])
  }
  const pairs=new Map()
  for(const {face,at} of rows.values())for(const [j,left] of at){
    const right=at.get(j+lag)
    if(!right)continue
    const key=face+'-'+j
    const pair=pairs.get(key)??{types:left+right,n:0}
    assert.equal(pair.types,left+right,key)
    pair.n++
    pairs.set(key,pair)
  }
  const out={lag,CC:0,RR:0,CR:0,RC:0,total:0,different:0}
  for(const {types,n} of pairs.values())if(n>=minimum){
    out[types]++
    out.total++
    if(types[0]!==types[1])out.different++
  }
  return out
}

if(process.argv[1]===fileURLToPath(import.meta.url)){
  const {layout,guide,...audit}=registerSeals()
  console.log(audit)
  if(process.argv.includes('--spacing')){
    const lags=Array.from({length:12},(_,i)=>i+1)
    for(const minimum of [1,2]){
      console.log('Minimum shared originals',minimum)
      console.table(lags.map(d=>samePhotoPairs(d,minimum)))
    }
  }
  if(process.argv.includes('--write')){
    writeFileSync(new URL('../src/seal-guide.json',import.meta.url),JSON.stringify(guide,null,2)+'\n')
    writeFileSync(new URL('../src/seal-layout.json',import.meta.url),JSON.stringify(layout,null,2)+'\n')
  }else{
    const {default:ticks}=await import('../src/seal-guide.json',{with:{type:'json'}})
    assert.deepEqual(ticks,guide,'Regenerate the count guide with --write')
    const {default:current}=await import('../src/seal-layout.json',{with:{type:'json'}})
    assert.deepEqual(current,layout,'Regenerate with node scripts/seal-layout.mjs --write')
  }
}
