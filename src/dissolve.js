// Keep the last complete frame over the same camera pose. Wait for the new
// pixels to reach the GPU before fading so a slow GPU cannot skip the fade.
export function createDissolve(canvas,gl){
  const veil=document.createElement('canvas')
  const reduced=matchMedia('(prefers-reduced-motion:reduce)')
  const ctx=veil.getContext('bitmaprenderer')
  if(!ctx||!window.createImageBitmap||!veil.animate)return {cancel(){},present(){}}
  veil.setAttribute('aria-hidden','true')
  veil.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none'
  veil.hidden=true
  canvas.after(veil)
  let epoch=0,prior=null,animation=null,wait=0,fence=null
  function stop(){
    clearTimeout(wait)
    if(fence)gl.deleteSync(fence)
    fence=null
    animation?.cancel();animation=null
  }
  function cancel(){
    epoch++
    prior?.close();prior=null
    stop()
    if(!veil.hidden){veil.hidden=true;ctx.transferFromImageBitmap(null)}
  }
  function present(status){
    if(reduced.matches||status==='overview'){cancel();return}
    const old=prior
    prior=null
    const n=++epoch
    if(old){
      stop()
      veil.width=old.width;veil.height=old.height
      ctx.transferFromImageBitmap(old)
      veil.hidden=false
      fence=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0)
      function ready(){
        if(fence&&gl.clientWaitSync(fence,0,0)===gl.TIMEOUT_EXPIRED){
          wait=setTimeout(ready,12)
          return
        }
        stop()
        animation=veil.animate([{opacity:1},{opacity:0}],{duration:185,easing:'ease-in-out'})
        animation.onfinish=evt=>{
          if(animation!==evt.target)return
          veil.hidden=true;ctx.transferFromImageBitmap(null);animation=null
        }
      }
      wait=setTimeout(ready,12)
    }
    if(status==='refining'){
      createImageBitmap(canvas).then(image=>{
        if(epoch===n)prior=image
        else image.close()
      }).catch(()=>{})
    }
  }
  return {cancel,present}
}
