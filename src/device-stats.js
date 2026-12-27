// Opt in on the viewing device with ?perf=1. Nothing is transmitted or stored.
export function deviceStats(renderer){
  if(new URLSearchParams(location.search).get('perf')!=='1')return
  const canvas=renderer.domElement,gl=renderer.getContext()
  const debug=gl.getExtension('WEBGL_debug_renderer_info')
  const backend=gl.getParameter(debug?debug.UNMASKED_RENDERER_WEBGL:gl.RENDERER)
  const panel=document.createElement('details')
  panel.id='deviceStats'
  panel.innerHTML=`<style>
    #deviceStats{position:fixed;z-index:6;left:var(--pad);top:calc(var(--top) + clamp(102px,13vh,136px));color:#37362e;background:#fcfaf3f5;border:1px solid var(--line);box-shadow:var(--shadow);border-radius:10px;font:12px/1.6 system-ui,sans-serif;font-variant-numeric:tabular-nums}
    #deviceStats summary{cursor:pointer;padding:6px 11px;color:#85422d;white-space:nowrap}
    #deviceStats[open]{width:min(269px,90vw);max-height:calc(100dvh - 166px - var(--top));overflow:auto;overscroll-behavior:contain}
    #deviceStats div{padding:8px 11px 0;border-top:1px solid var(--line);white-space:pre-line;overflow-wrap:anywhere}
    #deviceStats small{display:block;padding:6px 11px;color:#635f55;font-size:11px}
    #deviceStats button{color:#85422d;padding:6px 11px}
    @media(max-width:595px){#deviceStats{top:calc(94px + var(--top))}}
    @media(max-height:580px) and (orientation:landscape){#deviceStats{top:calc(56px + var(--top));max-height:calc(100dvh - 70px - var(--top))}}
  </style>
  <summary>本机测速</summary><div></div>
  <small>单指旋转或双指缩放，连续操作两秒。每项保留最近一次结果。按手势改变视角后完成的 WebGL 帧计时，含异步查询延迟。数据仅在本页显示。</small>
  <button type="button">结束测速</button>`
  document.body.append(panel)
  const title=panel.querySelector('summary'),body=panel.querySelector('div')
  const controller=new AbortController()
  const opts={capture:true,passive:true,signal:controller.signal}
  const pointers=new Set(),samples={}
  const now=()=>performance.now()
  let submitted,first,programs,cut=location.hash==='#section'?{start:0}:null
  let run,pending,lastWheel=-Infinity,lastPaint=-Infinity,timer
  const seconds=ms=>ms==null?'—':(ms/1000).toFixed(2)+' 秒'
  function paint(){
    clearTimeout(timer)
    lastPaint=now()
    const rows=[]
    for(const kind of ['旋转','缩放']){
      const s=samples[kind]
      if(!s){rows.push(kind+'　待操作');continue}
      const fps=s.elapsed>0?(1000*s.count/s.elapsed).toFixed(2)+' FPS':'采样中'
      rows.push(kind+'　'+fps+' · '+s.count+' 帧 / '+seconds(s.elapsed))
      if(s===run)title.textContent=kind+' '+fps
    }
    body.textContent=[
      '模型首帧　'+seconds(first),
      '首帧提交　'+seconds(submitted),
      '提交至绘完　'+seconds(first==null?null:first-submitted),
      '首帧程序数　'+(programs??'—'),
      '首次剖面　'+seconds(cut?.first),
      '含佛像完成　'+seconds(cut?.full),...rows,
      '画布　'+gl.drawingBufferWidth+' × '+gl.drawingBufferHeight,backend
    ].join('\n')
  }
  panel.ontoggle=paint
  panel.querySelector('button').onclick=()=>{
    clearTimeout(timer);controller.abort();panel.remove()
  }
  paint()
  canvas.addEventListener('pointerdown',e=>{
    pointers.add(e.pointerId)
    if(pointers.size===1)run=null
  },opts)
  for(const type of ['pointerup','pointercancel'])window.addEventListener(type,e=>pointers.delete(e.pointerId),opts)
  canvas.addEventListener('wheel',()=>{lastWheel=now()},opts)
  document.addEventListener('click',e=>{
    if(cut?.full!=null||!e.target.closest('#cut,[data-preset="section"],[data-key="section"]'))return
    if(document.getElementById('cut').getAttribute('aria-pressed')!=='true')cut={start:now()}
  },opts)
  function motion(){
    const t=now()
    if(controller.signal.aborted||(!pointers.size&&t-lastWheel>50))return
    const kind=pointers.size===1?'旋转':'缩放'
    if(run?.kind!==kind||(!pointers.size&&t-run.last>300))run={kind,start:t,count:0}
    run.last=t
    pending=run
  }
  function frame(section,status,statue){
    const gesture=pending,study=section?cut:null
    pending=null
    if(controller.signal.aborted||first!=null&&!gesture&&(!study||study.full!=null))return
    if(submitted==null){
      submitted=now()
      programs=renderer.info?.programs?.length
    }
    // The stream owns its own fence and may delete it on the next frame.
    // Only sample real submissions. Never wait synchronously or count RAFs.
    const fence=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0)
    if(!fence)return
    requestAnimationFrame(function poll(){
      const state=gl.clientWaitSync(fence,0,0)
      if(!controller.signal.aborted&&state===gl.TIMEOUT_EXPIRED){requestAnimationFrame(poll);return}
      gl.deleteSync(fence)
      if(controller.signal.aborted||state===gl.WAIT_FAILED)return
      const t=now()
      first??=t
      if(study){
        study.first??=t-study.start
        if(status==='full'&&statue)study.full??=t-study.start
      }
      if(gesture){
        gesture.count++
        gesture.elapsed=t-gesture.start
        samples[gesture.kind]=gesture
      }
      if(t-lastPaint>250)paint()
      else{clearTimeout(timer);timer=setTimeout(paint,260-(t-lastPaint))}
    })
  }
  return {motion,frame}
}
