// Keep the original hundredth-mm grid. Three integer shears align a
// timber with its axes for transport. Subtract the same rounded shifts
// in reverse order to recover every vertex, even on a diagonal hip.
// tan(a/2), sin(a) at multiples of 22.5°, with a binary denominator.
const shears=[[0,0],[208575,401273],[-434334,-741455],[-208575,-401273]]
  .map(row=>row.map(n=>n/1048576))
export function frameShears(lead){
  return shears[lead.length===2?lead[0]&3:0]
}

export function decodeReturns(source){
  if(!source.words)return source
  const tables=source.words.map(code=>{
    const out=[]
    let last=0
    for(let j=0;j<code.length;j++){
      let v=code.charCodeAt(j)-40
      if(v>=84){
        let n=v-82
        v=0
        while(n--)v=v*87+code.charCodeAt(++j)-40
      }else if(v>=70)v=70+(v-70)*87+code.charCodeAt(++j)-40
      last+=(v>>>1)^-(v&1)
      out.push(last)
    }
    return out
  })
  function unpack(item){
    if(Array.isArray(item))return item.map(unpack)
    if(!item||typeof item!=='object')return item
    if(!item.order)return Object.fromEntries(Object.entries(item).map(([k,x])=>[k,unpack(x)]))
    const {order,f,lead}=item
    const [u,a,v,b,w,c]=order.map(i=>tables[i])
    const [t,s]=frameShears(lead)
    const p=new Array(a.length*3)
    for(let i=0;i<a.length;i++){
      let x=u[a[i]],y=v[b[i]]
      x-=Math.round(y*t)
      y+=Math.round(x*s)
      x-=Math.round(y*t)
      p[i*3]=x;p[i*3+1]=y;p[i*3+2]=w[c[i]]
    }
    return [...lead,p,tables[f]]
  }
  return unpack(source.tree)
}
