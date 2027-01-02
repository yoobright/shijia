import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {evaluate,rubric,auditReview,zones} from './authenticity-score.mjs'

const review={scores:{...rubric,S2:4},range:[90.5,97.5],deductions:[]}
const fault=(cause,amount,veto=false)=>({cause,amount,veto,
  view:'示例',evidence:'算术测试',impact:'独立异常'})
const two=[fault('甲','68'),fault('乙','45')]
const calc=deductions=>evaluate({...review,deductions})
assert.deepEqual(calc(two),{groups:{A:30,S:29,P:25,M:10},base:94,deducted:'113',
  net:'-19',range:['-22.5','-15.5'],veto:false,status:'未通过'})
assert.equal(calc([fault('甲','134.25')]).net,'-40.25')
assert.equal(calc([fault('甲','900719925474099333.0501')]).net,'-900719925474099239.0501')
assert.equal(calc([fault('甲','0.1'),fault('乙','0.2')]).net,'93.7')
assert.throws(()=>calc([two[0],two[0]]),/相同根因/)
for(const amount of ['-2','NaN','Infinity','0','',68])
  assert.throws(()=>calc([fault('甲',amount)]))
assert.throws(()=>evaluate({...review,scores:{...rubric,S2:11}}),/S2/)
assert.throws(()=>evaluate({...review,scores:{...rubric,P3:undefined}}),/P3/)
const grade=(deductions,pending=[])=>evaluate({scores:rubric,deductions,pending})
assert.equal(grade([fault('甲','5')]).status,'达标')
assert.equal(grade([fault('甲','5.1')]).status,'未通过')
assert.equal(grade([fault('甲','1',true)]).status,'未通过')
assert.equal(grade([],['复核遮挡']).status,'待核')

const impressions=Object.fromEntries(['mobile','oblique','zoom'].map(view=>
  [view,{view,finding:'观察',counterexample:'反证'}]))
const parts=zones.map(zone=>({zone,expected:'预期',observed:'检查结果',view:'正面',independent:'侧面',state:'实见'}))
const audit=(changes={},rows=parts)=>auditReview({scores:rubric,deductions:[],
  audit:{impressions,parts:rows},...changes})
assert.equal(audit().status,'达标')
assert.throws(()=>audit({},parts.slice(1)),/遗漏部位/)
assert.throws(()=>audit({audit:{impressions:{},parts}}),/缺少核查依据/)
const variant=patch=>[...parts,{...parts[0],...patch}]
assert.throws(()=>audit({},variant({independent:'正面'})),/独立检验/)
assert.equal(audit({},variant({state:'被挡'})).status,'待核')
assert.throws(()=>audit({},variant({state:'误剔除'})),/承重/)
assert.throws(()=>audit({deductions:[fault('缺口','1',false)]},
  variant({state:'误剔除',bearing:true,cause:'缺口'})),/结构否决/)
const missing=variant({state:'漏建',bearing:true,cause:'承托缺失'})
assert.throws(()=>audit({},missing),/倒扣与结构否决/)
const critical=audit({deductions:[fault('承托缺失','1',true)]},missing)
assert.equal(critical.net,'99')
assert.equal(critical.status,'未通过')

const path=new URL('../docs/authenticity-records.json',import.meta.url)
const records=JSON.parse(readFileSync(path))
const legacyEnd=records.findIndex(row=>row.name==='椽间横木、四明外槽与北门墙皮')
assert.ok(legacyEnd>=0,'复核旧记录分界')
for(const [i,entry] of records.entries()){
  if(i>legacyEnd)assert.ok(entry.audit,entry.name+' 需附全貌反证及构件清单')
  const {groups,base,deducted,net,range,status,veto}=entry.audit?auditReview(entry):evaluate(entry)
  assert.deepEqual([base,deducted,net,range],entry.expected,entry.name)
  assert.equal(veto,entry.deductions.some(f=>f.veto))
  if(veto)assert.equal(status,'未通过')
  console.log(entry.name,groups,base,'−',deducted,'=',net,range,status)
}

// Reproduce the three defects which a flattering fixed close-up missed.
// The checker must read individual samples even if the summary says "OK".
import {checkSubmission} from './check-visual-submission.mjs'
const names=['overview','close','detailed','return','repeat']
const frame=()=>Array.from({length:6},()=>({Y:125,rb:16,spread:12}))
const samples=Array.from({length:8},()=>Object.fromEntries(names.map(s=>[s,frame()])))
for(const {detailed} of samples)for(const p of detailed)p.spread=36
const submission={revision:'a',reviewer:'独立复核',scope:'测试件',overview:'整塔',
  orbit:'八角',stream:'放大缩回',light:'换光',holdout:'留出面',counterexample:'反证',
  blockers:[],plates:'同版叠合图',scorecard:'本轮',
  overall:{revision:'a',name:'本轮',scores:review.scores,deductions:[],audit:{impressions,parts}},
  verdict:'同意阶段提交'}
const run=(rows,changes={})=>checkSubmission({revision:'a',samples:rows},{...submission,...changes},'a')
assert.equal(run(samples).panels,48)
assert.throws(()=>run(samples.slice(1)),/八角/)
assert.throws(()=>run(samples,{revision:'b'}),/当前候选/)
assert.throws(()=>run(samples,{counterexample:''}),/独立复核/)
assert.throws(()=>run(samples,{blockers:['异色']}),/阻断/)
assert.throws(()=>run(samples,{plates:''}),/独立复核/)
assert.throws(()=>run(samples,{overall:null}),/整塔评审/)
assert.throws(()=>run(samples,{scorecard:'上轮'}),/最新一轮/)
assert.throws(()=>run(samples,{overall:{...submission.overall,revision:'b'}}),/整塔评分不属于/)
assert.throws(()=>run(samples,{overall:{...submission.overall,
  deductions:[fault('异色','3',true)]}}),/否决/)
assert.throws(()=>run(samples,{verdict:'待评'}),/放行/)
const whole={verdict:'整塔达标'}
assert.throws(()=>run(samples,whole),/整塔评审/)
const overall={revision:'a',name:'本轮',scores:rubric,deductions:[],audit:{impressions,parts}}
assert.equal(run(samples,{...whole,overall}).panels,48)
assert.throws(()=>run(samples,{...whole,overall:{...overall,scores:review.scores}}),/整塔评审/)
assert.throws(()=>run(samples,{...whole,overall:{...overall,
  audit:{impressions,parts:missing},deductions:[fault('承托缺失','1',true)]}}),/整塔评审/)
for(const alter of [
  s=>{for(const phase of names)for(const p of s[2][phase].slice(0,3))p.Y+=24},
  // One bay is wrong in every state. No transition or median changes.
  s=>{for(const phase of names)s[2][phase][3].Y+=21},
  s=>{for(const phase of names)s[6][phase][5].Y+=22},
  s=>{for(const phase of names)s[7][phase][2].rb+=13},
  s=>{for(const phase of names)s[3][phase][1].rb-=24},
  s=>{s[1].detailed[4].Y+=20},
  s=>{s[1].return[4].rb+=15},
  s=>{for(const k of s)k.detailed=k.close}
]){
  const next=structuredClone(samples)
  alter(next)
  assert.throws(()=>run(next),/未通过/)
}
