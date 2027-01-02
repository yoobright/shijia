// Photo picks and projected model centres are stored independently in crop pixels.
import {runCount} from './eave-grid.js'
import rows from './eave-rows.json'
import sealGuide from './seal-guide.json'
import samples from './tile-marks.json'
import {angles,photo} from './angles.js'
import {eaveViews} from './eaves.js'

const nw=angles.find(a=>a.id==='nw')
const floors=['副阶','一层','二层','三层','四层','五层']
const sources={
  so:['南','西端','东端',photo('ScareCriterion12','应县木塔2020_(2).jpg','by-sa','4.0',true)],
  se:['东南','南端','东端',photo('Yumeto','20250604_Ying_Xian_Muta_(080826).jpg','by-sa','4.0',true)],
  ea:['东','南端','北端',photo('Yumeto','20250604_Ying_Xian_Muta_(081247).jpg','by-sa','4.0',true)],
  ne:['东北','东端','北端',photo('Yumeto','20250604_Ying_Xian_Muta_(081325).jpg','by-sa','4.0',true)],
  no:['北','东端','西端',photo('Yumeto','20250604_Ying_Xian_Muta_(081622).jpg','by-sa','4.0',true)],
  nw:['西北','北端','西端',photo('Zhangzhugang','Yingxian_Fogong_Si_Shijia_Ta_2013.08.30_13-10-29.jpg','by-sa','3.0',true)],
  we:['西','北端','南端',photo('Yumeto','20250604_Ying_Xian_Muta_(081824).jpg','by-sa','4.0',true)],
  sw:['西南','西端','南端',photo('林高志','中國山西太原古蹟431.jpg','by-sa','4.0',true)]
}
const notes={
  se0:'东端饰件遮挡局部，沿滴水的凹弧复核。',
  se1:'两端与相邻坡面有重叠，南端前两垄较密。',
  se2:'从南端数，近照中第 28 至 33 枚连续回折，接着五枚盘曲，第 39 枚再见回折。',
  se3:'东侧端部角瓦受到遮挡，结合东面照片复核。',
  se4:'南端三枚间距收窄，高处纹饰难辨。',
  se5:'南端首枚紧邻角瓦。从南端向东读约 29 个普通垄位。',
  ea0:'南端角瓦与首枚普通瓦当之间可辨一片宽滴水，近中段数枚受高光影响。',
  ea1:'两端先收密，角瓦与第一枚之间略宽。',
  ea2:'北端脊饰在倒数两垄之间，末片滴水接到最外的角瓦。',
  ea3:'南端第一枚受角饰遮挡，结合相邻东南面斜照读数。',
  ea4:'南端反光，北端以角瓦前的凹弧为界。',
  ea5:'以南北两角间的普通垄为准，四个机位合读 34 位。北端两枚在斜视时显得更窄。',
  we0:'中段垄距较大，南侧逐渐收紧。沿两翼逐枚复点为 48 枚。',
  we1:'北端与角饰有遮挡，南端滴水逐渐抬起，端部可能差一枚。',
  we2:'2013 年两张近照都能从北端数出第 5、11、32 枚回折纹。',
  we3:'2013 年近照中，第 14、15 枚与第 17、18 枚各是一对回折纹。第 24 至 30 枚连续盘曲。',
  we4:'结合 2013 年近照，核对北端滴水与角瓦的分界，端部可能差一枚。',
  we5:'北端第一枚当面有残损，仍占一垄。合看四处实景读到 29 个普通垄位。',
  so0:'以南面正射图为准，两端参照 2008 年林高志正面照片。格线遮挡处估读，容许相差一枚。',
  so1:'右端少量树枝遮挡，结合南面斜照复核。',
  so2:'2013 年正面与斜照都能看到，从西数第 5 至 7 枚同为回折纹，第 5 枚外圈较浅。',
  so3:'2013 年近照从西数，第 25、26 枚与第 30、31 枚各有一对回折纹。模型按两角间的相对位置排布。',
  so4:'另据 2013 年斜照，整排 36 枚都能辨出盘曲的厚弧，外圈珠纹深浅各异。',
  so5:'两面角瓦之间，两处实拍合读 30 个普通垄位。',
  no0:'沿两端角瓦至中央逐枚复核，东端抬起较明显，西端受亮光干扰。',
  no1:'东北角下方可见首枚普通当面，西端与角瓦间隙较窄。',
  no2:'东端起翘后数枚偏低，中段渐向西抬起，不宜按水平直线排瓦。',
  no3:'东端第二垄与角饰重叠。另核北偏东斜照，可辨约 39 至 40 枚，暂取 39 枚。',
  no4:'向西端追踪滴水下沿，结合北偏东机位校验两角，边缘可能差一枚。',
  no5:'以东北角至西北角的轮廓为界，三处实景可交叉读到 36 个普通垄位。',
  nw3:'北端角瓦受透视压缩，结合另一张西面近照核对。',
  nw4:'从北端数第九垄的当面有暗缺口，两侧滴水仍连续。',
  nw5:'以北角到西角为界，仰视近照和三组远景合读约 31 个普通垄位。',
  ne0:'角饰挡住了两端，图中虚线表示估读位置。',
  ne1:'东端有一枚被遮挡，结合偏东机位估排。',
  ne2:'靠近两端的几垄比中间密，滴水也随之收窄。',
  ne3:'东端角瓦与第一枚相邻，结合北面斜视核对。',
  ne4:'北端受遮挡，计数可能相差一枚。',
  ne5:'靠北的最末一垄只露很窄一段。合看两处机位，估作 34 个普通垄位。',
  sw0:'脚手架遮挡，另据无架斜照估排，可能相差两枚。',
  sw1:'向南端看，滴水的弧线随筒瓦逐渐抬起。',
  sw2:'按筒瓦中线复核两翼，端部计数可能相差一枚。',
  sw3:'角瓦与普通瓦当的分界模糊，估读为 38 至 39 枚。',
  sw4:'沿圆当下方的明暗相间处复核间距，角端可能差一枚。',
  sw5:'两端角瓦与筒瓦在斜视下局部叠在一起。三处实拍合读约 30 个普通垄位。'
}
// Centres and crops in original plate pixels, shared by the photograph
// and its projection. Leave the tile counts and measurement marks intact.
export const ridgeViews=['hip-porch','hip-one','hip-beast','hip-three','hip-low','hip-five']
const hips=[
  ['脊端',565,1070,390,228,'副阶脊兽立在脊端，套兽则在瓦当下方。实拍中脚手架遮住了部分瓦口。','ridge'],
  ['脊端',656,802,356,202,'沿左侧轮廓辨认脊兽和向外探出的套兽。压顶瓦向后接入屋面。','ridge'],
  ['脊兽',304,378,548,274,'扇形冠饰下方可见张开的兽口。顺着兽座向右看，浅色叠瓦夹在两道灰瓦之间。','ridge'],
  ['叠瓦',314,364,525,287,'脊座前缘略微倾斜，侧面薄瓦层层相叠，最上方的压顶瓦分段搭接。','ridge'],
  ['卷尾',307,274,473,254,'四层脊兽身形低，头部仰起，背后有内卷的短尾。下方的筒瓦沿脊脚搭接。','ridge'],
  ['牵链',473,347,594,292,'五层脊端以圆瓦封头。铁链从靠内的一段脊背引向塔刹，檐下仍有套兽。','ridge']
]
const metric=(v)=>Number((v/10).toFixed(1))
function view(id){
  const face=id.slice(0,2),level=Number(id[2])
  const [label,left,right,source]=sources[face]
  const credit=id==='so0'?angles.find(a=>a.id==='south').credit:source
  const {size,ends,marks,estimated,observed,model}=samples[id]
  const count=runCount(({so:'S',ea:'E',we:'W',no:'N'})[face]??face.toUpperCase(),level)
  const diameter=metric(rows.diameterMm[level])
  const pitch=metric(2*Math.tan(Math.PI/8)*rows.eaveRadiusMm[level]/(count+1))
  const [[x0,y0],[x1,y1]]=ends
  const span=x1-x0
  const caption=`模型本面推排 ${count} 枚，角瓦另计。外径约 ${diameter} 厘米，基准中心距约 ${pitch} 厘米。${level===5?"五层各面影像估读差异较大。":""}`
  const mid=marks?.[2*Math.floor(observed/2)+1]??(y0+y1)/2
  const spots=[
    [left,x0+.085*span,y0,.31*span,.19*span,notes[id]+' 两枚圆当之间的凹弧为滴水。','left-end'],
    ['中段',(x0+x1)/2,mid,.38*span,.19*span,caption,'row'],
    [right,x1-.085*span,y1,.31*span,.19*span,notes[id]+' 最外一片滴水收在角瓦下方。','right-end']
  ]
  if(id==='so3'||id==='so4')spots.push(['灰砖与筒瓦',size[0]*.48,mid-60,span*.61,span*.25,
    '从瓦当向上看筒瓦与灰砖的分界。斜脊附近的垄身逐渐收短。瓦宽按当面直径和垄距推拟。','apron'])
  if(id==='se3')spots.push(['四层角',624,99,964,274,'三层瓦口上方是四层。看「壯觀」两侧的转角，斜栱逐跳向外伸出，横栱在第二跳斗上方。','bracket'])
  if(id==='se0')spots.push(['副阶柱列',1374,957,1440,396,
    '从「金光普照」匾向右看。两根柱头同在檐影下，旧漆的深浅沿木纹变化。切到三维，可从柱颈一直看到柱脚。','shafts'])
  if(id==='se1')spots.push(['枋间土壁',873,319,576,246,
    '栏杆下方，横枋之间可见窄窄的暗红灰面。转到侧面看，灰面退在枋后，遇到斗脚便收住。灰层背后的做法为推定。','earth'])
  if(id==='ea1')spots.push(['二层交手栱',432,225,586,278,
    '栏杆下方，两路斜栱伸向平座转角。顺着栱头往上看，斗底承在栱背上，斗口转向，托住外侧横枋。','hip-seat'])
  if(id==='ea2')spots.push(['三层交手栱',327,238,470,250,
    '从栏杆下缘找出两枚相邻的斗，再沿各自的斜栱往回看。外端相交处可见木头上下错开，内部开口按承接关系推拟。','hip-seat'])
  if(id==='nw3')spots.push(['四层横棂',1221,84,409,169,
    '三层瓦口上方是四层平座。两只斗之间留有窄口，中间一道横棂，两端接在立框上。横棂的位置参考西北面照片，内侧做法为推拟。','nw-rail'])
  if(id==='we0')spots.push(['西面格栅',1358,424,332,180,
    '副阶瓦顶上方有一处透空。两侧灰壁之间可辨四根窄棂，分成五道空隙。下槛被瓦顶遮住，高度按墙间余量推拟。','west-grille'])
  if(face==='nw')spots.push(hips[level])
  if(id==='nw4')spots[0]=[left,marks[14],marks[15],span*.36,span*.205,notes[id],'left-end']
  return {id,face,level,marks,estimated,observed,model,count,impressions:sealGuide[id],full:'整坡',size,spots,credit,direction:floors[level],
    title:label+'面 · '+floors[level],caption:caption+notes[id],
    view:({no0:'kiln0',so1:'kiln1',so2:'kiln2',so3:'kiln3',so4:'kiln4',se3:'corner4',se2:'se-hip',ea2:'se-hip',we0:'west-porch','nw4':'nw-high','ne2':'ne-tile','sw3':'sw-tile'})[id]}
}
// The lower northwest eaves already have registered pairs. Reuse them,
// keeping #compare/nw and #compare/nw2 available to existing links.
const lowerNW=[nw,nw,eaveViews.find(a=>a.id==='nw2')].map((source,level)=>({
  ...source,prefix:source.id,id:['nw-porch','nw-first','nw-second'][level],
  title:'西北面 · '+floors[level],direction:floors[level],face:'nw',level,
  count:rows.ordinaryPerFace[level],initialSpot:level===2?'row':nw.spots[level][6],
  spots:[...(level===2?source.spots:[nw.spots[level]]),hips[level]],view:level===2?'nw-tile':undefined
}))
export const tileViews=[...lowerNW,...Object.keys(samples).map(view)]
export function tileGroups(selected){
  return Object.entries(sources).map(([face,[label]])=>{
    const target=tileViews.find(a=>a.face===face&&a.level===selected.level)
    return {id:target.id,label,face}
  })
}

// Use the same divider for the pictures and the two independent scales.
export function tickGuide(angle,projected=false){
  const [w,h]=angle.size,marks=projected?angle.model:angle.marks
  const pitch=w/(marks.length/2+1)*.84
  const elements=[],lines=[],coils=[],returns=[]
  const known=angle.impressions?.[projected?1:0]
  const px=value=>Number(value.toFixed(2))
  const r=px(.204*pitch),d=px(1.42*r)
  const circle=`a${r} ${r} 0 1 1 ${2*r} 0a${r} ${r} 0 1 1 ${-2*r} 0Z`
  const diamond=`l${d} ${d}l${-d} ${d}l${-d} ${-d}Z`
  for(let j=0;j<marks.length;j+=2){
    const x=marks[j],y=marks[j+1],index=j/2+1
    const last=marks.length/2
    const long=index===1||index===last||(index%5===0 && last-index>1)
    const sign=y>h-2.1*pitch?-1:1
    const length=long?1.25:.87
    const tick='M'+x+' '+px(y+.42*pitch*sign)+' V'+px(y+length*pitch*sign)
    if(!projected&&angle.estimated?.includes(x))elements.push(`<path d="${tick}" stroke-dasharray="4 3"/>`)
    else lines.push(tick)
    const type=known?.[index-1],cy=y+.89*pitch*sign
    // A dark centre and a filled diamond differ even in monochrome.
    if(type==='C')coils.push(`M${px(x-r)} ${px(cy)}${circle}`)
    if(type==='R')returns.push(`M${x} ${px(cy-d)}${diamond}`)
    if(long)elements.push(`<text x="${x}" y="${y+1.83*pitch*sign}">${index}</text>`)
  }
  elements.push(`<path d="${lines.join('')}"/>`)
  if(coils.length)elements.push(`<path class="fo-coil" d="${coils.join('')}"/>`)
  if(returns.length)elements.push(`<path class="fo-return" d="${returns.join('')}"/>`)
  return `<svg aria-hidden="true" hidden class="fo-ticks ${projected?'fo-projected':'fo-original'}" viewBox="0 0 ${w} ${h}" stroke-width="${pitch*.085}" font-size="${pitch*.8}">${elements.join('')}</svg>`
}
