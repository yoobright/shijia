import {MathUtils} from 'three'
import {solarDay,solarPosition} from './solar.js'
import {lunarDay,lunarPosition} from './lunar.js'
import {moonProjection,moonVisibility,phaseName,moonlight} from './moonlight.js'
import {paintMoon,paintHills} from './scenery.js'

const {smoothstep,lerp,clamp}=MathUtils
const $=id=>document.getElementById(id)
const iso=date=>date.toISOString().slice(0,10)
const beijing=()=>new Date(Date.now()+8*3600000)
const day=86400000
const pad=n=>String(n).padStart(2,'0')
const clock=m=>pad(Math.floor(m/60))+':'+pad(m%60)
const pct=v=>v*100+'%'
const weather={晴朗:0,薄云:42,阴天:92}

// Colours of the sky at its zenith, the horizon, the ground, and in the
// miniature. Interpolate in display space, including the two twilights.
const stops=[
  [-10,[0x17273b,0x53667a,0x293c50,0x1c304a,0x74899a]],
  [-5,[0x414d69,0xc9a091,0x706872,0x495676,0xe0aa8c]],
  [0,[0xb19991,0xffd5a6,0xe1c3a7,0xd08057,0xffdd9f]],
  [12,[0xe8d7c6,0xfff0d8,0xebe1d3,0xebb18d,0xffdfa7]],
  [30,[0xe7e7df,0xf6f2e8,0xeae4d8,0xeed9b4,0xfff2ca]],
  [65,[0xd6e3e7,0xf9f7ed,0xede8df,0xb6d8e4,0xffefcd]]
]
const overcast=[0xd6dfe3,0xf3f3ef,0xe7e6e1,0xb9c7d2,0xe3e5e2]
const darkCloud=[0x1c2532,0x454e5c,0x303942,0x283443,0x667483]
function palette(height,grey,night){
  const i=stops.findIndex(([h])=>h>=height)
  const [[low,a],[high,b]]=stops.slice(i<0?-2:Math.max(0,i-1))
  const t=clamp((height-low)/(high-low),0,1)
  return a.map((color,k)=>{
    const channel=(c,d)=>c>>d&255
    return 'rgb('+[16,8,0].map(d=>{
      const clear=lerp(channel(color,d),channel(b[k],d),t)
      const cloud=lerp(channel(overcast[k],d),channel(darkCloud[k],d),night)
      return Math.round(lerp(clear,cloud,grey))
    }).join(',')+')'
  })
}
let frame,direction=0,lastMoon
export function moonViewport(w,h,x){
  frame={w,h,x}
  positionMoon(direction,true)
}
export function positionMoon(yaw,force=false){
  if(!force&&yaw===direction)return
  direction=yaw
  if(!lastMoon||!frame)return
  const {w,h,x}=frame,{x:side,y:up}=moonProjection(lastMoon,yaw)
  const pad=clamp(Math.min(innerWidth,innerHeight)*.05,21,55)+18
  const horizon=h<innerHeight-1?Math.min(h-25,Math.max(.43*innerHeight,.66*h)):.43*h
  const zenith=Math.min(horizon*.64,Math.max(pad+55,h*.13))
  const moon=$('moon')
  moon.style.left=x+side*Math.max(0,(side>0?w-x:x)-pad)+'px'
  moon.style.top=lerp(horizon,zenith,up)+'px'
}

// The miniature always faces south. The main panorama rotates with the
// camera. Sample the track only when the civil date changes.
function chartPoint(moon){
  return [110+172*clamp((moon.azimuth-45)/270,0,1),
    61-44*Math.sin(Math.max(0,moon.apparentAltitude)*Math.PI/180)]
}
function lunarCalendar(date){
  const {rise,set,transit}=lunarDay(date)
  const samples=Array.from({length:145},(_,i)=>i*10)
  for(const t of [rise,set,transit])if(t!=null)samples.push(t)
  samples.sort((a,b)=>a-b)
  let move=true,path='',best=0,watch=null
  for(const t of samples){
    const moon=lunarPosition(date,t)
    if(moon.apparentAltitude+moon.semidiameter<-.001){move=true;continue}
    const [x,y]=chartPoint(moon)
    path+=(move?'M':'L')+x.toFixed(1)+' '+y.toFixed(1)
    move=false
    const score=moonlight(moon,solarPosition(date,t).altitude,0)
    if(score>best){best=score;watch=t}
  }
  $('moonPath').firstElementChild.setAttribute('d',path)
  return {moonrise:rise,moonset:set,moonTransit:transit,watchMoon:watch}
}
const angles=(az,h)=>'方位 '+Math.round(az)%360+'°　高度 '+Math.round(h)+'°'
function drawMoon(moon,grey,solarHeight){
  const {observedIllumination:k,apparentAltitude:h}=moon
  const {disc,track}=moonVisibility(moon,solarHeight,grey)
  const canvas=$('moon'),mini=$('moonDisc'),icon=$('phaseIcon')
  paintMoon(icon,moon)
  $('moonInfo').textContent=phaseName(moon.phase)+' · '+(k*100).toFixed(1)+'%'
  $('moonInfo').title='月面受光比例'
  $('moonAngles').textContent=angles(moon.azimuth,h)
  $('moonPath').style.opacity=track
  canvas.style.opacity=mini.style.opacity=disc
  canvas.hidden=mini.hidden=!disc
  lastMoon=disc?moon:null
  if(!disc)return
  const [x,y]=chartPoint(moon)
  mini.style.left=pct(x/300)
  mini.style.top=pct(y/100)
  paintMoon(canvas,moon,true,grey)
  const chart=mini.getContext('2d')
  chart.clearRect(0,0,mini.width,mini.height)
  chart.drawImage(icon,0,0,mini.width,mini.height)
  positionMoon(direction,true)
}

function backdrop(minutes,events,height,grey,night,moon){
  const body=document.body,disc=$('sunDisc'),mount=$('sunMount')
  const [top,horizon,ground,start,end]=palette(height,grey,night)
  body.style.backgroundImage='linear-gradient('+top+','+horizon+' 49%,'+ground+')'
  $('wash').style.opacity=$('sunBirds').style.opacity=(1-night)*(1-.52*grey)
  $('land').style.filter=night?'brightness('+(1-.61*night)+')':''
  const isNight=height<-4
  body.classList.toggle('by-night',isNight)
  body.dataset.sky=isNight?'night':grey>.8?'cloudy':grey>.1?'veil':height<18?'warm':'clear'
  const {sunrise,noon,sunset}=events
  drawMoon(moon,grey,height)
  mount.style.background='linear-gradient(165deg,'+start+','+end+')'
  const halfDay=minutes<=noon ? noon-sunrise : sunset-noon
  const transit=clamp(.5+.5*(minutes-noon)/halfDay,0,1)
  disc.style.left=pct(.405+.52*transit)
  disc.style.bottom=pct(.295+.49*Math.sin(Math.PI*transit))
  disc.style.opacity=smoothstep(height,-2,1)*(1-.68*grey)
  $('sunHills').style.filter=night?'brightness('+(1-.5*night)+')':''
  $('timeName').textContent=height<-6?(moon.apparentAltitude+moon.semidiameter>0?'夜间':'月在地平线下'):height<1?(minutes<noon?'黎明':'暮色'):
    height<12?(minutes<noon?'清晨':'傍晚'):Math.abs(minutes-noon)<40?'正午':minutes<noon?'上午':'下午'
}

export function bindDaylight(light){
  const date=$('sunDate'),year=$('sunYear'),time=$('sunTime'),cloud=$('cloud')
  const choices=document.querySelectorAll('#lighting button,#lunarEvents button')
  // The time slider steps in minutes. Keep the photo's seconds in
  // the solar calculation until the user chooses another time.
  let seconds=0
  let current='',events,yearStart,inputFrame=0,queuedDay
  // Calendar work includes an entire day of lunar positions. Sample only
  // the last drag position before paint. Buttons and typed dates stay immediate.
  function queueInput(){
    if(inputFrame)return
    inputFrame=requestAnimationFrame(()=>{inputFrame=0;update()})
  }
  function calendar(value){
    queuedDay=null
    const d=new Date(value+'T00:00:00Z'),y=d.getUTCFullYear()
    current=date.value=value
    yearStart=Date.UTC(y,0,1)
    year.max=(Date.UTC(y+1,0,1)-yearStart)/day
    year.value=1+(d.getTime()-yearStart)/day
    const stamp=y+'年'+(d.getUTCMonth()+1)+'月'+d.getUTCDate()+'日'
    $('dateName').textContent=stamp
    year.setAttribute('aria-valuetext',stamp)
    year.style.setProperty('--progress',pct((year.value-1)/(year.max-1)))
    events=solarDay(value)
    const {sunrise:s,sunset:e}=events
    const at=t=>pct(t/1440)
    time.style.backgroundImage='linear-gradient(90deg,#42546d '+at(s-70)+',#dc936b '+at(s)+',#ebcc93 '+at(s+74)+',#ebcc93 '+at(e-74)+',#dc936b '+at(e)+',#42546d '+at(e+70)+')'
    for(const [key,when] of Object.entries({...events,...lunarCalendar(value)})){
      const button=$(key)
      const minute=when==null?null:Math.min(1439,Math.round(when))
      button.disabled=minute==null
      button.dataset.minute=minute??''
      button.querySelector('span').textContent=minute==null?'—':clock(minute)
      button.title=key==='watchMoon'?(minute==null?'当日夜间无可见月光':'晴空下当日月光较强的时刻'):
        minute==null?'当日无'+button.firstChild.textContent:''
    }
  }
  function update(){
    if(inputFrame){
      cancelAnimationFrame(inputFrame)
      inputFrame=0
    }
    if(queuedDay&&queuedDay!==current)calendar(queuedDay)
    queuedDay=null
    const minutes=+time.value+seconds/60,grey=cloud.value/100
    const {altitude,azimuth}=solarPosition(current,minutes)
    const moon=lunarPosition(current,minutes)
    const night=1-smoothstep(altitude,-10,0)
    const text=clock(+time.value)+(seconds?':'+pad(seconds):'')
    $('clock').value=text
    time.setAttribute('aria-valuetext',text)
    $('sunAngles').textContent='太阳　'+angles(azimuth,altitude)
    cloud.nextElementSibling.value=cloud.value+'%'
    cloud.style.setProperty('--progress',cloud.value+'%')
    for(const b of $('weather').children)b.setAttribute('aria-pressed',String(+cloud.value===weather[b.textContent]))
    for(const b of choices)b.setAttribute('aria-pressed',String(!b.disabled&&minutes===+b.dataset.minute))
    backdrop(minutes,events,altitude,grey,night,moon)
    light(azimuth,altitude,grey,night,moon)
  }
  date.oninput=()=>{if(date.validity.valid&&date.value!==current){calendar(date.value);update()}}
  date.onblur=()=>{date.value=current}
  year.oninput=()=>{
    queuedDay=iso(new Date(yearStart+(year.value-1)*day))
    queueInput()
  }
  time.oninput=()=>{seconds=0;queueInput()}
  cloud.oninput=queueInput
  $('moonTime').dataset.minute=1260
  for(const b of choices)b.onclick=()=>{seconds=0;time.value=b.dataset.minute;update()}
  for(const [name,amount] of Object.entries(weather)){
    const button=document.createElement('button')
    button.textContent=name
    button.onclick=()=>{cloud.value=amount;update()}
    $('weather').append(button)
  }
  $('sunNow').onclick=()=>{
    seconds=0
    const now=beijing()
    calendar(iso(now));time.value=now.getUTCHours()*60+now.getUTCMinutes();update()
  }
  function reset(minutes=600,selectedDate,cloudCover=0){
    const fallback=beijing().getUTCFullYear()+'-08-16'
    date.value=selectedDate||fallback
    calendar(date.validity.valid?date.value:fallback)
    seconds=Math.round(minutes*60)%60
    time.value=Math.floor(minutes);cloud.value=cloudCover;update()
  }
  $('sunReset').onclick=()=>reset()
  paintHills($('sunHills'))
  reset()
  return reset
}
