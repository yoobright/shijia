// A block and its reflection need not have the same dimensions, but
// they frequently have identical triangle indices and vertex patterns.
// Store those patterns once. The original .01 mm integers stay exact.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {decodeReturns} from '../src/return-codec.js'

export function packReturns(models){
  // Reset the local two-digit dictionary at each storey boundary of
  // the eave table. The first element is rail stock, followed by floors.
  if(Array.isArray(models)&&Array.isArray(models[0])&&
    models.slice(1).every(v=>Object.values(v)[0]?.stock)){
    const result={layers:models.map(v=>packReturns(v))}
    assert.deepEqual(decodeReturns(result),models)
    return result
  }
  const coordinates=new Map(),patterns=new Map()
  function id(map,key){
    if(!map.has(key))map.set(key,map.size)
    return map.get(key)
  }
  const digit=n=>{
    if(n<0||n>=87||!Number.isInteger(n))throw Error('Invalid return profile digit')
    return String.fromCharCode(40+n)
  }
  // Signed deltas keep adjacent corners cheap. A leading 73..85
  // introduces one more digit. 86 introduces two for wide boards.
  function pattern(list){
    let code='',prev=0
    for(const next of list){
      const d=next-prev,n=d<0?-2*d-1:2*d
      code+=n<73?digit(n):n<1204?digit(73+Math.floor((n-73)/87))+digit((n-73)%87):
        digit(86)+digit(Math.floor((n-1204)/87))+digit((n-1204)%87)
      prev=next
    }
    return id(patterns,code)
  }
  function visit(v){
    if(Array.isArray(v)){
      // Both ordinary timbers and the split fifth-floor boards end in
      // [positions, indices]. Never rely on JSON property order.
      const [p,q]=v.slice(-2)
      if(!Array.isArray(p)||!Array.isArray(q)||!Number.isInteger(p[0])||!Number.isInteger(q[0])||p.length<12)return v.map(visit)
      const keys=new Map(),axes=[[],[],[]]
      for(let i=0;i<p.length;i++)axes[i%3].push(id(keys,p[i]))
      let code=''
      for(const key of keys.keys()){
        const n=id(coordinates,key)
        code+=digit(Math.floor(n/87))+digit(n%87)
      }
      return {lead:v.slice(0,-2),code,v:pattern(axes.flat()),f:pattern(q)}
    }
    if(v&&typeof v==='object')return Object.fromEntries(Object.entries(v).map(([k,x])=>[k,visit(x)]))
    return v
  }
  const tree=visit(models)
  const result={tree,points:[...coordinates.keys()],patterns:[...patterns.keys()]}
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
