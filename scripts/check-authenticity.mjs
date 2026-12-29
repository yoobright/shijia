import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {evaluate,rubric} from './authenticity-score.mjs'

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

const path=new URL('../docs/authenticity-records.json',import.meta.url)
for(const entry of JSON.parse(readFileSync(path))){
  const {groups,base,deducted,net,range,status,veto}=evaluate(entry)
  assert.deepEqual([base,deducted,net,range],entry.expected,entry.name)
  assert.equal(veto,entry.deductions.some(f=>f.veto))
  if(veto)assert.equal(status,'未通过')
  console.log(entry.name,groups,base,'−',deducted,'=',net,range,status)
}
