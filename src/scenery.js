// Five receding ink washes, rendered only on resize.
let pageSize=''
export function scenery(){
  const w=innerWidth,h=innerHeight,land=document.getElementById('land'),paper=document.getElementById('grain')
  if(!w||!h||pageSize===w+'x'+h)return
  pageSize=w+'x'+h
  const ratio=Math.min(2,3840/w,3840/h)
  land.width=w*ratio;land.height=h*ratio
  const c=land.getContext('2d')
  c.scale(ratio,ratio)
  let seed=1056
  function rand(){seed=(Math.imul(seed,22695477)+1)>>>0;return seed/4294967296}
  const noise=Array.from({length:8192},()=>rand()-.5)
  const sample=x=>{const j=Math.floor(x),t=x-j;return noise[j]+(noise[j+1]-noise[j])*t*t*(3-2*t)}
  const inks=['#919e9a','#969e98','#7e928b','#889187','#92896f']
  for(let i=0;i<inks.length;i++){
    const y=.30+.068*i,base=.655+.027*i
    const ink=c.createLinearGradient(0,y*h,0,h*base)
    ink.addColorStop(0,inks[i]);ink.addColorStop(1,'#edefe200')
    c.fillStyle=ink;c.globalAlpha=.25+i*.016;c.beginPath();c.moveTo(-1,h*base)
    for(let x=-1;x<=w+1;x+=.7){
      const u=x/w,t=u*5.5+21+i*8.3
      const ripple=.127*sample(t)+.074*sample(t*2.6)+.043*sample(t*6.4)+.019*sample(t*17)+.009*sample(t*58)+.007*sample(t*119)
      let line=y+ripple+(.19-.037*i)*Math.sin(Math.PI*u)
      if(w<620)line=.48+(line-.55)*.61
      c.lineTo(x,h*line+rand()*1.7)
    }
    c.lineTo(w+1,h*base);c.closePath();c.fill()
  }
  // Keep the ridges light beside the silhouette. A broad break in the
  // ink separates the foot of the hills from the stone platform.
  c.globalCompositeOperation='destination-out'
  const mist=c.createRadialGradient(.5*w,.626*h,.045*h,.5*w,.626*h,Math.min(.61*w,.70*h))
  mist.addColorStop(0,'rgba(0,0,0,.88)');mist.addColorStop(1,'rgba(0,0,0,0)')
  c.globalAlpha=1;c.fillStyle=mist;c.fillRect(0,0,w,h)
  c.globalCompositeOperation='source-over'
  if(w>720){
    c.strokeStyle='#737a6b';c.globalAlpha=.46;c.lineWidth=1.2;c.lineCap='round'
    for(const [u,v,s] of [[.804,.22,6.4],[.826,.20,5],[.852,.209,4],[.863,.186,3.1]]){
      c.save();c.translate(w*u,h*v);c.beginPath();c.moveTo(-s,-.27*s)
      c.quadraticCurveTo(-s*.24,-s*.2,0,s*.32);c.quadraticCurveTo(.28*s,-.41*s,s,-.65*s);c.stroke();c.restore()
    }
  }
  paper.width=w;paper.height=h
  const paint=paper.getContext('2d'),sheet=paint.createImageData(w,h)
  const bytes=new Uint32Array(sheet.data.buffer)
  for(let i=0;i<bytes.length;i++){const tone=20+Math.floor(rand()*217);bytes[i]=0xce000000|(tone*0x010101)}
  paint.putImageData(sheet,0,0)
}
const glyphs={
 alignment:'M4 4h16v16H4z M12 2v20 M6 10l2 2-2 2m12-4-2 2 2 2',
 draw:'M3 4h18v16H3z M6 9h12v7H6z M9 6v12M15 6v12 M6 12h12',
 photos:'M3 6h15v15H3z M6 3h15v15 M3 17l5-5 4 4 2-2 4 4 M14 10a1 1 0 1 1-2 0 1 1 0 0 1 2 0',
 listen:'M9 2v2M2 16Q4 13 4.5 8.5C5 3 13 3 13.5 8.5Q14 13 16 16Q9 14 2 16ZM9 15v3.5M9 18.5l1.5 2L9 23l-1.5-2.5Z',
 day:'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0 M12 4V1m0 19v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',
 wide:'M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6',
 small:'M8 3v5H3m13-5v5h5M3 16h5v5m8 0v-5h5',
 layers:'M2 8l10-5 10 5-10 5z M2 12l10 5 10-5M2 16l10 5 10-5',
 pins:'M16 9a4 4 0 1 1-8 0 4 4 0 1 1 8 0 M12 13v5M6 18H3v3h18v-3h-3',
 rotate:'M4 10v4.5h4.5 M4 14Q1 7 12 7Q21 7 21 12Q21 18 9 17 M12 3v4m0 10v4',
 home:'M3 4v6h6M3.5 10A8.5 8.5 0 1 1 5 17',
 about:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0 M12 7h.01M11 11h1v6h1',
 main:'M12 2 3 7v10l9 5 9-5V7Z M3 7l9 5 9-5 M12 12v10',
 south:'M2 9q4 0 7-5h6q3 5 7 5L22 10H2Z M6 10v8m12-8v8M10 18v-5h4v5M3 18h18M2 21h20M12 2v2',
 east:'M2 9q5-1 10-6 5 5 10 6H2ZM5 9v10h14V9M3 19h18M8 12v4M12 12v4M16 12v4',
 top:'M2 17q8-5 10-13 3 8 10 13H2ZM12 2v3M9 17l3-12 3 12 M3 20h18',
 frame:'M2 4h20v3H2z M3 8l3 4h12l3-4 M5 12v9h3v-9 M16 12v9h3v-9 M8 10h8',
 near:'M1 4h22M3 4v3q0 3 4 3h10q4 0 4-3V4 M7 4v4m10-4v4M5 10q0 5 5 5h4q5 0 5-5M9 15v6m6-6v6M12 4v8',
 section:'M2 12l10-9 10 9M5 10v11m14-11v11M5 12h14M8 9h8M9 12v9m6-9v9M2 21h20'
}
export const icon=name=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+glyphs[name]+'"/></svg>'
export function toolbar(){
  const button=([id,caption],label=true)=>'<button type="button" id="'+id+'" title="'+caption+'" aria-label="'+caption+'">'+icon(id)+(label?'<span>'+caption+'</span>':'')+'</button>'
  document.getElementById('tools').innerHTML=[['alignment','实景叠合'],['draw','图纸对照'],['photos','图册'],['day','日照'],['listen','风铃'],['wide','全屏']].map(pair=>button(pair,pair[0]!=='wide')).join('')
  const listen=document.getElementById('listen')
  listen.className='interactive'
  listen.querySelector('svg').insertAdjacentHTML('beforeend',
    '<path class="play" d="M18 6l6 4-6 4Z"/><path class="stop" d="M17.5 6h2v8h-2zM22 6h2v8h-2z"/>')
  document.getElementById('stack').innerHTML=[['layers','构件分层'],['pins','构件标注'],['rotate','自动旋转'],['home','恢复全景']].map(pair=>button(pair,false)).join('')
  document.querySelector('nav').innerHTML=[['main','全景'],['south','正面'],['east','侧面'],['top','屋顶'],['frame','梁柱'],['near','斗栱'],['section','塔内']].map(([name,title])=>'<button data-preset="'+name+'">'+icon(name)+title+'</button>').join('')
  document.getElementById('about').innerHTML=icon('about')+'<span>图录说明</span>'
  if(matchMedia('(pointer:coarse)').matches)document.getElementById('help').innerHTML='单指旋转<i></i>双指缩放与平移'
}

// A common noise field gives the disc and its passing wisps the same grain.
function ink(seed){
  function rand(){seed=(Math.imul(seed,22695477)+1)>>>0;return seed/4294967296}
  const field=Float32Array.from({length:16384},()=>rand()-.5)
  const mix=(a,b,t)=>a+(b-a)*t*t*(3-2*t)
  function sample(x,y){
    const i=Math.floor(x),j=Math.floor(y)
    const k=(i+127*j)&16383
    const row=k=>mix(field[k&16383],field[(k+1)&16383],x-i)
    return mix(row(k),row(k+127),y-j)
  }
  return {sample,rand}
}
// Reuse paper grain and the horizontal wisps as the phase changes. Only
// the terminator rotates. At a given height the projected terminator is
// (1 - 2k) times the half chord, so the bright fraction is exactly k.
let lunarPaper
const radius=58
function moonPaper(){
  const {sample,rand}=ink(1056)
  const w=480,h=360
  const layer=()=>{
    const canvas=document.createElement('canvas')
    canvas.width=w;canvas.height=h
    return canvas.getContext('2d')
  }
  const disk=layer(),veil=layer()
  const body=disk.createImageData(w,h),mist=veil.createImageData(w,h)
  const pixels=body.data,fog=mist.data
  for(let y=0,k=0;y<h;y++)for(let x=0;x<w;x++,k+=4){
    const a=x-w/2,b=y-h/2,d=Math.hypot(a,b)
    const grain=rand()-.5
    const texture=sample(x/27,y/23)+.5*sample(x/8,y/7)+.3*sample(x/3,y/3)
    const edge=d-radius+.82*texture+.5*grain
    const disc=Math.max(0,Math.min(1,.6-edge*.56))
    const halo=.24*Math.exp(-Math.max(0,edge)/26)*Math.max(0,1-d/180)
    const flow=b+5*sample(x/83,y/72)+2*sample(x/23,y/19)
    const haze=Math.exp(-(((flow-26)/9)**2+((a+52)/102)**2))
      +.82*Math.exp(-(((flow-36)/3.8)**2+((a+91)/84)**2))
      +.59*Math.exp(-(((flow+22)/4.5)**2+((a-106)/65)**2))
    const wash=haze*(.6+.68*sample(x/26,y/4)+.28*grain)
    const tone=11*texture+11*grain
    pixels[k]=fog[k]=249+tone-41*wash
    pixels[k+1]=fog[k+1]=239+tone-27*wash
    pixels[k+2]=fog[k+2]=210+tone
    pixels[k+3]=255*disc*(.97+.044*texture-.32*wash)
    fog[k+3]=255*(1-disc)*(halo+.24*wash+.044*texture*halo)
  }
  disk.putImageData(body,0,0);veil.putImageData(mist,0,0)
  return {disk:disk.canvas,veil:veil.canvas}
}
export function paintMoon(canvas,moon,background=false){
  const {disk,veil}=lunarPaper??=moonPaper()
  const {observedIllumination:k,tilt,apparentAltitude:h,semidiameter:r}=moon
  const c=canvas.getContext('2d'),{width:w,height:t}=canvas
  c.clearRect(0,0,w,t)
  c.save()
  c.translate(w/2,t/2)
  const scale=background?1:w/(2*radius+2)
  c.scale(scale,scale)
  if(background){
    // Clip the lower limb at the refracted horizon during rise and set.
    if(h<r){
      c.beginPath();c.rect(-240,-180,480,180+radius*h/r);c.clip()
    }
    c.globalAlpha=Math.sqrt(k)
    c.drawImage(veil,-240,-180)
  }
  c.globalAlpha=1
  const rotation=(tilt-90)*Math.PI/180
  c.rotate(rotation)
  const q=1-2*k
  c.beginPath()
  c.arc(0,0,radius,-Math.PI/2,Math.PI/2)
  c.ellipse(0,0,Math.abs(q)*radius,radius,0,Math.PI/2,-Math.PI/2,q>0)
  c.closePath();c.clip()
  c.rotate(-rotation)
  c.drawImage(disk,-240,-180)
  c.restore()
}

export function paintHills(canvas){
  const {width:w,height:h}=canvas,c=canvas.getContext('2d')
  const {sample,rand}=ink(650)
  for(let i=0;i<4;i++){
    const ink=c.createLinearGradient(0,h*.28,0,h)
    ink.addColorStop(0,'#434b50');ink.addColorStop(1,'#777567')
    c.fillStyle=ink;c.globalAlpha=.24+.075*i
    c.beginPath();c.moveTo(0,h)
    for(let x=0;x<=w;x++){
      const u=x/w,v=1-(u-.68)**2
      const ripple=.24*sample(u*5,7*i)+.082*sample(u*22,8*i)+.044*sample(u*57,9*i)
      const y=.49+.114*i+.12*Math.cos(10*u+2.1*i)+ripple
      c.lineTo(x,h*(y+(.22-v*.22)+.16*Math.max(0,1-2.2*u))+1.8*rand())
    }
    c.lineTo(w,h);c.closePath();c.fill()
  }
  c.globalAlpha=.58;c.strokeStyle='#444339';c.lineWidth=2.6;c.lineCap='round'
  for(const [x,y,s] of [[672,78,14],[704,61,11],[745,66,9]]){
    c.beginPath();c.moveTo(x-s,y-2);c.quadraticCurveTo(x-6,y-1,x,y+5)
    c.quadraticCurveTo(x+3,y-4,x+s,y-6);c.stroke()
  }
}
