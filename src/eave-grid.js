import rows from './eave-rows.json' with {type:'json'}

// Number of ordinary terminals between the two hip caps. Use independent
// counts only where multiple photographs register the same run. Elsewhere
// keep the level estimate, including where either shoulder is hidden.
export const sectors=['S','SE','E','NE','N','NW','W','SW']
export const runCount=(side,level)=>rows.measuredRuns[side+level]??rows.ordinaryPerFace[level]
export const lengths=rows.ordinaryPerFace.map((n,i)=>
  [...new Set([n,...sectors.map(s=>runCount(s,i))])])
