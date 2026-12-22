// Only positions and indices are copied, once on the first close approach.
// If workers are unavailable, retain the oriented-frustum selection.
export function visibility(rows){
  let worker,failed=false,seq=0,active,pending,timer
  function fallback(){
    failed=true
    clearTimeout(timer)
    worker?.terminate()
    active?.done(null)
    pending?.done(null)
    active=pending=null
  }
  function dispatch(query){
    active=query
    timer=setTimeout(fallback,3000)
    try{worker.postMessage({ticket:query.ticket,list:query.list})}
    catch{fallback()}
  }
  return ()=>{
    if(failed)return Promise.resolve(null)
    if(!worker){
      try{
        worker=new Worker('assets/cover-worker.js?v=stream21')
        worker.onerror=fallback
        worker.onmessageerror=fallback
        worker.onmessage=({data:{ticket,visible}})=>{
          if(ticket!==active?.ticket)return
          clearTimeout(timer)
          active.done(visible.length?new Set(visible):null)
          active=null
          if(pending){dispatch(pending);pending=null}
        }
        worker.postMessage({init:rows.map(({sid,base})=>[sid,base.attributes.position.array,base.index.array])})
      }catch{fallback();return Promise.resolve(null)}
    }
    const list=[]
    for(const row of rows){
      if(!row.level.visible||!row.probeMask)continue
      const transforms=[]
      for(let j=0;j<row.instances.length;j++){
        if(!(row.probeMask&(1<<j)))continue
        const matrix=row.instances[j].clip.elements
        // A deferred camera must survive in-place updates on later frames.
        transforms.push(active?matrix.slice():matrix)
      }
      list.push([row.sid,transforms])
    }
    return new Promise(done=>{
      const query={ticket:++seq,list,done}
      if(!active){dispatch(query);return}
      // Never make the latest camera wait for a long queue of obsolete ones.
      pending?.done(null)
      pending=query
    })
  }
}
