// Store sorted axis values and the order in which each is used. The
// profiles of many different timbers share one or both lists, even
// when the actual measurements differ. No building-wide point limit.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {decodeReturns,frameShears} from '../src/return-codec.js'

const digit=n=>String.fromCharCode(40+n)
function deltas(list){
  let word='',previous=0
  for(const item of list){
    const d=item-previous
    let v=d<0?-2*d-1:2*d
    if(v<70)word+=digit(v)
    else if(v<1288)word+=digit(70+Math.floor((v-70)/87))+digit((v-70)%87)
    else{
      // 84..86 introduce two, three or four base-87 digits.
      const count=v<87**2?2:v<87**3?3:4
      assert(v<87**count)
      word+=digit(82+count)
      for(let i=count-1;i>=0;i--)word+=digit(Math.floor(v/87**i)%87)
    }
    previous=item
  }
  return word
}

export function packReturns(models){
  const words=new Map(),records=[]
  function pattern(list,kind){
    const word=deltas(list)
    if(!words.has(word))words.set(word,{word,kind})
    return words.get(word)
  }
  function visit(v){
    if(Array.isArray(v)){
      const [p,q]=v.slice(-2)
      if(!Array.isArray(p)||!Array.isArray(q)||!Number.isInteger(p[0])||!Number.isInteger(q[0])||p.length<12)return v.map(visit)
      const lead=v.slice(0,-2)
      const [t,s]=frameShears(lead)
      const axes=[[],[],[]],order=[]
      for(let j=0;j<p.length;j+=3){
        let x=p[j],y=p[j+1]
        x+=Math.round(y*t)
        y-=Math.round(x*s)
        x+=Math.round(y*t)
        axes[0].push(x);axes[1].push(y);axes[2].push(p[j+2])
      }
      for(const axis of axes){
        const values=[...new Set(axis)].sort((a,b)=>a-b)
        const ids=new Map(values.map((x,i)=>[x,i]))
        order.push(pattern(values,0),pattern(axis.map(x=>ids.get(x)),1))
      }
      const record={lead,order,f:pattern(q,2)}
      records.push(record)
      return record
    }
    if(v&&typeof v==='object')return Object.fromEntries(Object.entries(v).map(([k,x])=>[k,visit(x)]))
    return v
  }
  const tree=visit(models)
  // Keep axis values, permutations and triangle lists near similar
  // words in the compressor window. Only table indices change. Decoding
  // still has the same cost and recovers the exact original integers.
  const table=[...words.values()].sort((a,b)=>a.kind-b.kind||a.word.length-b.word.length||
    (a.word<b.word?-1:a.word>b.word?1:0))
  table.forEach((entry,i)=>{entry.id=i})
  for(const r of records){
    r.order=r.order.map(e=>e.id)
    r.f=r.f.id
  }
  const result={tree,words:table.map(e=>e.word)}
  assert.deepEqual(decodeReturns(result),models)
  return result
}

export const returnTemplates={
  name:'return-templates',
  setup(build){
    build.onLoad({filter:/[/\\](return-data|gallery-rails|eave-stock|roof-frame)\.json$/},({path})=>({
      contents:JSON.stringify(packReturns(JSON.parse(readFileSync(path,'utf8')))),
      loader:'json'
    }))
  }
}
