// Only positions and indices are copied, once on the first close approach.
// If workers are unavailable, retain the oriented-frustum selection.
export function visibility(rows){
  let worker,failed=false,seq=0
  const queries=new Map()
  function fallback(){
    failed=true
    worker?.terminate()
    for(const done of queries.values())done(null)
    queries.clear()
  }
  return ()=>{
    if(failed)return Promise.resolve(null)
    if(!worker){
      try{
        worker=new Worker('assets/cover-worker.js?v=stream21')
        worker.onerror=fallback
        worker.onmessageerror=fallback
        worker.onmessage=({data:{ticket,visible}})=>{
          queries.get(ticket)?.(visible.length?new Set(visible):null)
          queries.delete(ticket)
        }
        worker.postMessage({init:rows.map(({sid,base})=>[sid,base.attributes.position.array,base.index.array])})
      }catch{fallback();return Promise.resolve(null)}
    }
    const list=[]
    for(const row of rows){
      if(!row.level.visible||!row.mask)continue
      const transforms=[]
      for(let j=0;j<row.instances.length;j++){
        if(row.mask&(1<<j))transforms.push(row.instances[j].clip.elements)
      }
      list.push([row.sid,transforms])
    }
    return new Promise(done=>{
      const ticket=++seq
      queries.set(ticket,done)
      worker.postMessage({ticket,list})
      setTimeout(()=>{if(queries.has(ticket))fallback()},3000)
    })
  }
}
