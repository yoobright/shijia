// Bind the independent review and the recorded WebGL samples to the candidate
// before committing. An improvement can be shipped without certifying 95.
import {createHash} from 'node:crypto'
import {readFileSync,readdirSync,statSync} from 'node:fs'
import {resolve} from 'node:path'
import {fileURLToPath} from 'node:url'
import {porchShifts} from './porch-shifts.mjs'
import {auditReview} from './authenticity-score.mjs'

export function fingerprint(){
  const root=fileURLToPath(new URL('..',import.meta.url))
  const h=createHash('sha256')
  function add(path){
    const file=resolve(root,path)
    if(statSync(file).isDirectory()){
      for(const f of readdirSync(file).sort())add(path+'/'+f)
    }else{
      h.update(path+'\0').update(createHash('sha256').update(readFileSync(file)).digest())
    }
  }
  for(const p of ['src','catalog.js','index.html','assets','scripts/capture-base-colour.py',
    'scripts/base-colour-pass.mjs','scripts/porch-transition.mjs','scripts/porch-shifts.mjs',
    'scripts/check-visual-submission.mjs','scripts/authenticity-score.mjs'])add(p)
  return h.digest('hex')
}

export function checkSubmission(shot,review,revision){
  if(shot.revision!==revision||review.revision!==revision)throw Error('评图或渲染不属于当前候选')
  const {summary,failures}=porchShifts(shot.samples)
  if(failures.length)throw Error('转角复核未通过 '+JSON.stringify(failures))
  for(const k of ['reviewer','scope','overview','orbit','stream','light','holdout','counterexample']){
    if(typeof review[k]!=='string'||!review[k].trim())throw Error('缺少独立复核依据 '+k)
  }
  if(!Array.isArray(review.blockers)||review.blockers.length)throw Error('有待解决的发布阻断项')
  if(review.verdict==='整塔达标'){
    if(!review.overall||auditReview(review.overall).status!=='达标')throw Error('整塔评审未通过')
  }else if(review.verdict!=='同意阶段提交')throw Error('缺少独立放行结论')
  return summary
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  const [file,record]=process.argv.slice(2)
  if(file==='--revision')console.log(fingerprint())
  else{
    if(!file||!record)throw Error('请提供本轮的 transition/comparison.json 和独立复核记录 JSON')
    const parse=p=>JSON.parse(readFileSync(p))
    console.log(checkSubmission(parse(file),parse(record),fingerprint()))
  }
}
