// Coincident corners are split into independent charts for the cheeks,
// end grain and upper ledge. Reconnect them by position offline. Small
// solid blocks must retain both bearing planes when the mesh is simplified.
export function solidBlocks(positions,source,low){
  const size=positions.length/3
  const byPoint=new Map(),links=new Uint32Array(size)
  function root(k){
    let r=k
    while(links[r]!==r)r=links[r]
    while(links[k]!==k){
      const next=links[k];links[k]=r;k=next
    }
    return r
  }
  for(let j=0;j<size;j++){
    const k=positions[3*j]+','+positions[3*j+1]+','+positions[3*j+2]
    if(!byPoint.has(k))byPoint.set(k,j)
    links[j]=byPoint.get(k)
  }
  for(let j=0;j<source.length;j+=3){
    const a=root(source[j])
    links[root(source[j+1])]=a
    links[root(source[j+2])]=a
  }
  const counts=new Uint32Array(size),reduced=new Uint32Array(size),nv=new Uint32Array(size)
  for(const p of byPoint.values())nv[root(p)]++
  for(let j=0;j<source.length;j+=3)counts[root(source[j])]++
  for(let j=0;j<low.length;j+=3)reduced[root(low[j])]++
  const change=new Set()
  for(let j=0;j<size;j++){
    if(counts[j]!==12||nv[j]!==8)continue
    if(reduced[j]<12)change.add(j)
  }
  if(!change.size)return low
  const out=[]
  for(const ix of [low,source]){
    for(let j=0;j<ix.length;j+=3){
      if(change.has(root(ix[j]))===(ix===source))out.push(ix[j],ix[j+1],ix[j+2])
    }
  }
  return Uint32Array.from(out)
}
