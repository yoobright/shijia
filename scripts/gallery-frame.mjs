// Inspect final installed faces, before the closed-view index partition.
// A seat passes only when the matching *other* timber has an opposing
// horizontal face. A centre point or two overlapping bounds cannot pass.
import assert from 'node:assert/strict'
import cuts from '../src/gallery-rails.json' with {type:'json'}
import {area} from './bearing-footprint.mjs'

export function inspectFrame(i,groups,samples,{flat,opposed,faceKey}){
  const spec=cuts[i],sid=[221,326,450,570][i]
  const levels=spec.rows.length,stock={},rest={},plans={}
  function match(source,key,...names){
    const g=samples[key],idx=g.index.array,p=g.attributes.position
    const available=rest[source]??=new Map(groups[source].map(t=>[faceKey(t),t]))
    let first=0
    for(const [tag,item] of names){
      if(!item)continue
      const triangles=[],end=first+item[1].length
      for(;first<end;first+=3){
        const triple=Array.from(idx.subarray(first,first+3),j=>[p.getX(j),p.getY(j),p.getZ(j)])
        const face=faceKey(triple)
        assert(available.has(face),'missing '+tag+' in group '+source)
        triangles.push(available.get(face))
        available.delete(face)
      }
      assert(!stock[tag])
      stock[tag]=triangles
      plans[tag]=flat(triangles)
    }
    assert.equal(first,idx.length,'incomplete manifest '+key)
  }
  const row=[]
  for(const [j,[rail,mid,post,hip,ears]] of spec.rows.entries()){
    row.push(['rail'+j,rail],['mid'+j,mid],['post'+j,post],['left'+j,post],
      ['hip'+j,hip],['cheeks'+j,ears],['panel'+j,spec.fill[j]],['other'+j,spec.fill[j]])
  }
  if(i===2)row.push(['A',spec.variant.upper[0]],['B',spec.variant.upper[1]])
  for(const [j,k,item] of spec.heads){
    row.push(['cap'+j+k,item])
    if(k===1)row.push(['cap'+j+'L',item])
  }
  match(sid+1,'throat',...row,['capital',spec.capital])
  const [mid,post,a,b]=spec.crosses
  const list=(tag,arr)=>arr.map((g,j)=>[tag+j,g])
  match(sid+2,'front2',...list('wingA',a),...list('wingB',b))
  match(sid,'front3',...list('bar',mid),...post.flatMap((v,j)=>[['barP'+j,v],['barL'+j,v]]))
  const {upper,ring,frame}=spec.inner
  match(sid-13,'legs',['legP',spec.stems[0]],['legL',spec.stems[0]],['legH',spec.stems[1]])
  match(sid+4,'rear',['rim',upper[0]],['tie',upper[1]],['tieP',upper[2]],['tieL',upper[2]],['tieH',upper[3]])
  match(sid+5,'crest',...list('ring',ring))
  match(sid+6,'joists',...frame.pieces.map(([tag,k])=>['core-'+tag,frame.templates[k]]))
  if(i===1){
    const fork=[],plain=[],front=[],short=[]
    for(const [j,[m,n,x,y,right,left]] of Object.entries(spec.profiles)){
      fork.push(['fork'+j,m],['faceA'+j,x],['faceB'+j,x])
      plain.push(['plain'+j,n],['nose'+j,y])
      front.push(...list('cross'+j,right))
      short.push(...list('flat'+j,left))
    }
    const [a,b,c,d]=spec.branch
    match(376,'forked',...fork,['A',a],['B',b],['south',c])
    match(387,'plain',...plain,['southeast',d])
    match(374,'front4',...front)
    match(385,'front5',...short)
  }
  if(i===2){
    for(const type of ['cardinal','chamfer'])match(type,type,...list(type,spec.variant[type]))
  }
  if(spec.angled)match(i===1?374:sid,'angled',['bedA',spec.angled],['bedB',spec.angled])

  const contacts={}
  function check(below,above,minimum){
    const source=plans[below].filter(f=>f.up)
    const total=plans[above].filter(f=>!f.up).flatMap(f=>opposed(source,f)).reduce((acc,t)=>acc+area(t),0)
    assert(total>minimum,JSON.stringify({level:i+2,below,above,total,minimum}))
    contacts[below+'/'+above]=Math.round(total)
  }
  for(let j=0;j<levels;j++){
    const beams=i===1&&j===2?['south','southeast']:i===2&&j===1?['cardinal0','chamfer0']:['rail'+j]
    for(const rail of beams){
      for(const post of ['post','left'])check(rail,post+j,26000)
      if(j===0)check(rail,'mid0',36000)
      if(j===1)for(const name of ['cap00','cap01','cap0L','cap02'])check(name,rail,20000)
    }
    check('hip'+j,'cap'+j+'2',31000)
    if(j)check('cap'+(j-1)+'2','hip'+j,47000)
  }
  for(const [arm,seat] of [['mid0','cap00'],['post0','cap01'],['left0','cap0L']])check(arm,seat,30000)
  for(const [j] of post.entries())for(const side of ['P','L']){
    check('bar'+side+j,(side==='P'?'post':'left')+(j?2:1),25000)
  }
  for(const [j] of mid.entries())if(i!==2)check('bar'+j,'mid'+(j?2:1),25000)
  if(i===1){
    for(const [source,target] of [['cross10','fork1'],['cross20','fork2'],['flat10','plain1'],
      ['flat20','plain2'],['flat21','plain2']])check(source,target,25000)
  }
  if(i===2){
    for(const tag of ['cardinal','chamfer']){
      check(tag+'2',tag+'1',26000)
      check('bar0',tag+'3',26000)
    }
    check('chamfer6','chamfer7',26000)
    check('chamfer8','chamfer3',28000)
    check('cardinal4','cardinal1',23000)
    check('chamfer5','chamfer3',23000)
    for(const key of ['cardinal1','chamfer3','cardinal3','chamfer1']){
      const length=Math.min(...stock[key].flat().map(v=>v[2]))
      const long=key==='cardinal1'||key==='chamfer3'
      assert(Math.abs(length-(long?6.069688:9.423993))<.00001,key+' tail')
    }
  }
  if(spec.angled){
    check('A','B',26000)
    for(const side of ['A','B']){
      check('bed'+side,side,i===1?52000:50000)
      if(i===1)check('cross10','bed'+side,34800)
      else{
        check('cardinal2','bed'+side,34800)
        check(side==='A'?'chamfer6':'chamfer7','bed'+side,32800)
      }
    }
  }
  for(const label of ['tie','tieP','tieL','tieH']){
    check('rim',label,12500)
  }
  if(i!==2){
    const centre=i===1?['fork1','plain1']:['mid1']
    for(const name of [...centre,'post1','left1'])check(i===3?'core-shelf0':'ring2',name,21500)
  }
  return {contacts,stock,rest:Object.fromEntries(Object.entries(groups).map(([name,faces])=>
    [name,rest[name]?Array.from(rest[name].values()):faces]))}
}
