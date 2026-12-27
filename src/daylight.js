import {MathUtils} from 'three'
import {solarDay,solarPosition} from './solar.js'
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
function backdrop(minutes,events,height,grey,night){
  const body=document.body,disc=$('sunDisc'),mount=$('sunMount'),moon=$('moon')
  const [top,horizon,ground,start,end]=palette(height,grey,night)
  body.style.backgroundImage='linear-gradient('+top+','+horizon+' 49%,'+ground+')'
  $('wash').style.opacity=(1-night)*(1-.52*grey)
  $('land').style.filter=night?'brightness('+(1-.61*night)+')':''
  const isNight=height<-4
  body.classList.toggle('by-night',isNight)
  body.dataset.sky=isNight?'night':grey>.8?'cloudy':grey>.1?'veil':height<18?'warm':'clear'
  const {sunrise,noon,sunset}=events
  // The moon belongs to the painted landscape. Keep it beside the
  // silhouette and above the ridgeline, including at narrow aspect ratios.
  const arc=Math.cos(Math.PI*minutes/720)
  if(night>0)paintMoon(moon)
  moon.style.opacity=night*(1-.77*grey)
  moon.style.left=pct(.204+.037*Math.sin(minutes*Math.PI/720))
  moon.style.top=pct(.288-.086*arc)
  mount.style.background='linear-gradient(165deg,'+start+','+end+')'
  const halfDay=minutes<=noon ? noon-sunrise : sunset-noon
  const transit=clamp(.5+.5*(minutes-noon)/halfDay,0,1)
  const lunar=height<-2
  disc.style.left=pct(lunar ? .71+.11*Math.sin(minutes*Math.PI/720) : .405+.52*transit)
  disc.style.bottom=pct(lunar ? .53+.17*arc : .295+.49*Math.sin(Math.PI*transit))
  disc.style.opacity=(lunar?smoothstep(-height,2,8):smoothstep(height,-2,1))*(1-.68*grey)
  $('sunHills').style.filter=night?'brightness('+(1-.5*night)+')':''
  $('timeName').textContent=height<-6?'夜间':height<1?(minutes<noon?'黎明':'暮色'):
    height<12?(minutes<noon?'清晨':'傍晚'):Math.abs(minutes-noon)<40?'正午':minutes<noon?'上午':'下午'
}

export function bindDaylight(light){
  const date=$('sunDate'),year=$('sunYear'),time=$('sunTime'),cloud=$('cloud')
  let current='',events,yearStart
  function calendar(value){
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
    for(const [key,when] of Object.entries(events)){
      const button=$(key)
      button.dataset.minute=Math.round(when)
      button.querySelector('span').textContent=clock(Math.round(when))
    }
  }
  function update(){
    const minutes=+time.value,grey=cloud.value/100
    const {altitude,azimuth}=solarPosition(current,minutes)
    const night=1-smoothstep(altitude,-10,0)
    const text=clock(minutes)
    $('clock').value=text
    time.setAttribute('aria-valuetext',text)
    $('sunAngles').textContent='方位 '+Math.round(azimuth)%360+'°　高度 '+Math.round(altitude)+'°'
    cloud.nextElementSibling.value=cloud.value+'%'
    cloud.style.setProperty('--progress',cloud.value+'%')
    for(const b of $('weather').children)b.setAttribute('aria-pressed',String(+cloud.value===weather[b.textContent]))
    for(const b of $('lighting').children)b.setAttribute('aria-pressed',String(minutes===+b.dataset.minute))
    backdrop(minutes,events,altitude,grey,night)
    light(azimuth,altitude,grey,night)
  }
  date.oninput=()=>{if(date.validity.valid&&date.value!==current){calendar(date.value);update()}}
  date.onblur=()=>{date.value=current}
  year.oninput=()=>{calendar(iso(new Date(yearStart+(year.value-1)*day)));update()}
  time.oninput=cloud.oninput=update
  $('moonTime').dataset.minute=1260
  for(const b of $('lighting').children)b.onclick=()=>{time.value=b.dataset.minute;update()}
  for(const [name,amount] of Object.entries(weather)){
    const button=document.createElement('button')
    button.textContent=name
    button.onclick=()=>{cloud.value=amount;update()}
    $('weather').append(button)
  }
  $('sunNow').onclick=()=>{
    const now=beijing()
    calendar(iso(now));time.value=now.getUTCHours()*60+now.getUTCMinutes();update()
  }
  function reset(minutes=600){
    // Close to the light direction in the original loading poster.
    calendar(beijing().getUTCFullYear()+'-10-25')
    time.value=minutes;cloud.value=0;update()
  }
  $('sunReset').onclick=()=>reset()
  paintHills($('sunHills'))
  reset()
  return reset
}
