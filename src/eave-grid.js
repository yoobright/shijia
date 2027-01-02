import rows from './eave-rows.json' with {type:'json'}

// Number of ordinary terminals between the two hip caps. Use independent
// counts only where multiple photographs register the same run. Elsewhere
// keep the level estimate, including where either shoulder is hidden.
export const sectors=['S','SE','E','NE','N','NW','W','SW']
export const runCount=(side,level)=>rows.measuredRuns[side+level]??rows.ordinaryPerFace[level]
// Undo the end shift before blending between the two measured terminal
// axes. On the top slope that shift can exceed 30% of a pitch.
export function wingRun(level,along,mm,outer,inner){
  if(level!==5)return Math.max(0,along)
  const end=along-inner/mm
  if(end<1)return Math.max(0,(along*mm-outer)/(mm+inner-outer))
  const q=Math.min(1,(end-1)/6.5)
  return along-inner/mm*(1-q*q*(3-2*q))
}
export const lengths=rows.ordinaryPerFace.map((n,i)=>
  [...new Set([n,...sectors.map(s=>runCount(s,i))])])
