// A block and its reflection need not have the same dimensions, but
// they frequently have identical triangle indices and vertex patterns.
// Store those patterns once. The original .01 mm integers stay exact.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {decodeReturns} from '../src/return-codec.js'

export function packReturns(models){
  const coordinates=new Map(),patterns=new Map()
  function id(map,key){
    if(!map.has(key))map.set(key,map.size)
    return map.get(key)
  }
  const digit=n=>{
    if(n<0||n>=87||!Number.isInteger(n))throw Error('Invalid return profile digit')
    return String.fromCharCode(40+n)
  }
  function visit(v){
    if(Array.isArray(v)){
      // Both ordinary timbers and the split fifth-floor boards end in
      // [positions, indices]. Never rely on JSON property order.
      const [p,q]=v.slice(-2)
      if(!Array.isArray(p)||!Array.isArray(q)||!Number.isInteger(p[0])||p.length<12)return v.map(visit)
      const keys=new Map(),axes=[[],[],[]]
      for(let i=0;i<p.length;i++)axes[i%3].push(digit(id(keys,p[i])))
      let code=''
      for(const key of keys.keys()){
        const n=id(coordinates,key)
        code+=digit(Math.floor(n/87))+digit(n%87)
      }
      return {lead:v.slice(0,-2),code,v:id(patterns,axes.flat().join('')),f:id(patterns,q.map(digit).join(''))}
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
    build.onLoad({filter:/[/\\]return-data\.json$/},({path})=>({
      contents:JSON.stringify(packReturns(JSON.parse(readFileSync(path,'utf8')))),
      loader:'json'
    }))
  }
}
