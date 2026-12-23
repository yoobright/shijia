// Each crop keeps the same pinhole camera for the full slope. Points are in
// the cropped photograph's pixel coordinates, without model reprojection.
import rows from './eave-rows.json'
import samples from './tile-marks.json'
import {angles,photo} from './angles.js'

const nw=angles.find(a=>a.id==='nw')
const floors=['副阶','一层','二层','三层','四层','五层']
const sources={
  nw:['西北','北端','西端',photo('Zhangzhugang','Yingxian_Fogong_Si_Shijia_Ta_2013.08.30_13-10-29.jpg','by-sa','3.0',true)],
  ne:['东北','东端','北端',photo('Yumeto','20250604_Ying_Xian_Muta_(081325).jpg','by-sa','4.0',true)],
  sw:['西南','西端','南端',photo('林高志','中國山西太原古蹟431.jpg','by-sa','4.0',true)]
}
const notes={
  nw3:'北端角瓦受透视压缩，结合另一张西面近照核对。',
  nw4:'从北端数第九垄的当面有暗缺口，两侧滴水仍连续。',
  nw5:'北端与角瓦重叠，按同层另一角度估排。',
  ne0:'角饰挡住了两端，图中虚线表示估读位置。',
  ne1:'东端有一枚被遮挡，结合偏东机位估排。',
  ne2:'靠近两端的几垄比中间密，滴水也随之收窄。',
  ne3:'东端角瓦与第一枚相邻，结合北面斜视核对。',
  ne4:'北端受遮挡，计数可能相差一枚。',
  ne5:'最外一垄的轮廓较模糊，纹样借用下层近照。',
  sw0:'脚手架遮挡，另据无架斜照估排，可能相差两枚。',
  sw1:'向南端看，滴水的弧线随筒瓦逐渐抬起。',
  sw2:'按筒瓦中线复核两翼，端部计数可能相差一枚。',
  sw3:'角瓦与普通瓦当的分界模糊，估读为 38 至 39 枚。',
  sw4:'沿圆当下方的明暗相间处复核间距，角端可能差一枚。',
  sw5:'角瓦与两旁的筒瓦略有重叠，端部可能差一枚。'
}
const metric=(v)=>Number((v/10).toFixed(1))
function view(id){
  const face=id.slice(0,2),level=Number(id[2]),key=face.toUpperCase()
  const [label,left,right,credit]=sources[face]
  const {size,ends,marks,estimated}=samples[id]
  const count=rows.counts[key][level]
  const diameter=metric(rows.diameters[key][level])
  const pitch=metric(2*Math.tan(Math.PI/8)*rows.eaveRadiusMm[level]/(count+1))
  const [[x0,y0],[x1,y1]]=ends
  const span=x1-x0
  const caption=`每坡约 ${count} 枚，角瓦另计。外径约 ${diameter} 厘米，中段中心距约 ${pitch} 厘米。均据照片估算。`
  const mid=marks?.[2*Math.floor(count/2)+1]??(y0+y1)/2
  const spots=[
    [left,x0+.085*span,y0,.31*span,.19*span,notes[id]+' 两枚圆当之间的凹弧为滴水。','left-end'],
    ['中段',(x0+x1)/2,mid,.38*span,.19*span,caption,'row'],
    [right,x1-.085*span,y1,.31*span,.19*span,notes[id]+' 最外一片滴水收在角瓦下方。','right-end']
  ]
  if(id==='nw4')spots[0]=[left,marks[14],marks[15],span*.36,span*.205,notes[id],'left-end']
  return {id,face,level,marks,estimated,full:'整坡',size,spots,credit,direction:floors[level],
    title:label+'面 · '+floors[level],caption:caption+notes[id],
    view:({'nw4':'nw-high','ne2':'ne-tile','sw3':'sw-tile'})[id]}
}
export const tileViews=[{...nw,direction:'下三檐',face:'nw',level:0},...Object.keys(samples).map(view)]
export function tileGroups(selected){
  return Object.entries(sources).map(([face,[label]])=>{
    const target=tileViews.find(a=>a.face===face&&a.level===selected.level)??tileViews[0]
    return {id:target.id,label:label+'面',face}
  })
}

// Labels follow the photograph alone. Keep them out of the comparison
// whenever the user drags the divider over to the model.
export function tickGuide(angle){
  const [w,h]=angle.size,marks=angle.marks
  const pitch=w/(marks.length/2+1)*.84
  const elements=[]
  for(let j=0;j<marks.length;j+=2){
    const x=marks[j],y=marks[j+1],index=j/2+1
    const last=marks.length/2
    const long=index===1||index===last||(index%5===0 && last-index>1)
    const sign=y>h-2.1*pitch?-1:1
    const length=long?1.25:.87
    const dash=angle.estimated?.includes(x)?' stroke-dasharray="4 3"':''
    elements.push(`<path d="M${x} ${y+.42*pitch*sign} V${y+length*pitch*sign}"${dash}/>`)
    if(long)elements.push(`<text x="${x}" y="${y+1.83*pitch*sign}">${index}</text>`)
  }
  return `<svg aria-hidden="true" hidden class="fo-ticks" viewBox="0 0 ${w} ${h}" stroke-width="${pitch*.085}" font-size="${pitch*.8}">${elements.join('')}</svg>`
}
