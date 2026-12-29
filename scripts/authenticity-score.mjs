// Offline review only. Keep the score and its evidence out of the viewer.
export const rubric={
  A1:10,A2:12,A3:8,
  S1:8,S2:10,S3:10,S4:7,
  P1:9,P2:6,P3:6,P4:4,
  M1:4,M2:3,M3:3
}

// Deductions are unsigned decimal strings. Sum them as scaled integers,
// including amounts which cannot be represented by a JS number.
function amount(value){
  if(typeof value!=='string'||!/^\d+(\.\d+)?$/.test(value))
    throw Error('倒扣请填写非负十进制数')
  const [whole,fraction='']=value.split('.')
  return {digits:BigInt(whole+fraction),places:fraction.length}
}
function format(value,precision){
  const mag=(value<0n?-value:value).toString().padStart(precision+1,'0')
  const tail=mag.slice(-precision).replace(/0+$/,'')
  return (value<0n?'-':'')+mag.slice(0,-precision)+(tail?'.'+tail:'')
}

export function evaluate({scores,deductions,range,pending=[]}){
  const groups={A:0,S:0,P:0,M:0}
  if(!scores||Object.keys(scores).length!==Object.keys(rubric).length)
    throw Error('请给出 14 项基础分')
  for(const [item,limit] of Object.entries(rubric)){
    const n=scores[item]
    if(typeof n!=='number'||!Number.isInteger(2*n)||n<0||n>limit)
      throw Error(item+' 基础分越界或精度不符')
    groups[item[0]]+=n
  }
  const base=Object.values(groups).reduce((a,b)=>a+b,0)
  const bounds=range??[base,base]
  if(!Array.isArray(bounds)||bounds.length!==2||bounds[0]>base||bounds[1]<base||
     bounds.some(n=>typeof n!=='number'||!Number.isInteger(2*n)||n<0||n>100))
    throw Error('基础分区间不符')
  const causes=new Set()
  if(!Array.isArray(deductions)||!Array.isArray(pending))throw Error('请列出异常和待核项')
  const values=deductions.map(row=>{
    for(const field of ['cause','view','evidence','impact']){
      if(typeof row[field]!=='string'||!row[field].trim())throw Error('缺少异常依据 '+field)
    }
    const key=row.cause.trim()
    if(causes.has(key))throw Error('相同根因请合并 '+key)
    causes.add(key)
    if(typeof row.veto!=='boolean')throw Error('需明确有无结构硬伤')
    const a=amount(row.amount)
    if(a.digits===0n)throw Error('已解除的异常请从本轮倒扣中移除')
    return a
  })
  const precision=values.reduce((p,v)=>Math.max(p,v.places),1)
  const scale=10n**BigInt(precision)
  const total=values.reduce((sum,v)=>sum+v.digits*10n**BigInt(precision-v.places),0n)
  const net=n=>BigInt(2*n)*scale/2n-total
  const print=n=>format(n,precision)
  const veto=deductions.some(row=>row.veto)
  const status=veto||net(base)<95n*scale?'未通过':pending.length?'待核':'达标'
  return {groups,base,deducted:print(total),net:print(net(base)),
    range:bounds.map(n=>print(net(n))),veto,status}
}
