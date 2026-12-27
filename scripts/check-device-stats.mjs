// The performance panel counts actual completions, including on browsers
// that withhold the underlying GPU name. Do not count callbacks or events.
import assert from 'node:assert/strict'
import {deviceStats} from '../src/device-stats.js'

globalThis.location={search:'',hash:''}
assert.equal(deviceStats(null),undefined)

location.search='?perf=1'
let now=0,poll,wait=false,removed=false
globalThis.performance={now:()=>now}
globalThis.requestAnimationFrame=fn=>{assert.equal(poll,undefined);poll=fn}
globalThis.window=new EventTarget()
const canvas=new EventTarget(),elements={summary:{},div:{},button:{}}
const panel={querySelector:id=>elements[id],remove:()=>{removed=true}}
globalThis.document=Object.assign(new EventTarget(),{
  createElement:()=>panel,body:{append(){}},
  getElementById:()=>({getAttribute:()=>null}),closest:()=>true
})
let open=0
const gl={
  getExtension:()=>null,getParameter:()=>'WebGL 2',drawingBufferWidth:780,drawingBufferHeight:1688,
  fenceSync:()=>++open,TIMEOUT_EXPIRED:1,WAIT_FAILED:2,
  clientWaitSync:(_,flags,timeout)=>{assert.equal(timeout,0);return wait?1:0},
  deleteSync:()=>open--
}
const stats=deviceStats({domElement:canvas,getContext:()=>gl,info:{programs:[{},{}]}})
function tick(t,blocked=false){
  now=t;wait=blocked
  const f=poll;poll=undefined;f()
}
function read(){panel.ontoggle();return elements.div.textContent}
function down(pointerId){canvas.dispatchEvent(Object.assign(new Event('pointerdown'),{pointerId}))}
stats.frame(false,'overview',false)
tick(100,true)
assert.match(read(),/模型首帧　—/)
tick(350)
assert.match(read(),/首帧提交　0.00 秒\n提交至绘完　0.35 秒\n首帧程序数　2/)
assert.match(read(),/模型首帧　0.35 秒/)
stats.frame(false,'overview',false)
assert.equal(open,0)
now=500
document.dispatchEvent(new Event('click'))
stats.frame(true,'refining',false)
tick(800)
assert.match(read(),/首次剖面　0.30 秒\n含佛像完成　—/)
stats.frame(true,'full',true)
tick(1400)
assert.match(read(),/含佛像完成　0.90 秒/)
down(1)
stats.motion();stats.motion()
stats.frame(false,'overview',true)
tick(1450,true);tick(1500)
stats.motion();stats.frame(false,'overview',true)
tick(1600)
assert.match(read(),/旋转　10.00 FPS · 2 帧/)
down(2)
stats.motion();stats.frame(false,'overview',true)
tick(1650)
assert.match(read(),/缩放　20.00 FPS · 1 帧/)
stats.motion();stats.frame(false,'overview',true)
elements.button.onclick()
tick(1740,true)
assert(removed)
assert.equal(open,0)
stats.motion();stats.frame(false,'overview',true)
assert.equal(open,0)
console.log('Verified opt-in timing, fence completion, gesture coalescing, section stages and teardown')
