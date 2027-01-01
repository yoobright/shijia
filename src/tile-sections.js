import {lengths} from './eave-grid.js'
import {eaves} from './roof-tiles.js'

// Porch through fifth storey. Model fits to the silhouettes in we0–5,
// no0, petals and roofseat, not surveyed dimensions. First five in mm.
// Hollow below the old lip, centre thickness correction, shoulder relief,
// exposed steps of pan and cover, wash at sockets and wear on fired rims.
export const sections=[
  {hollow:55,thickness: 5,relief: 4,cheek:.77,pan:18,roll:11,wash:.94,wear:.58},
  {hollow:29,thickness: 3,relief:11,pan:16,roll:10,wash:.70,wear:.46},
  {hollow:32,thickness: 1,relief:15,pan:15,roll:12,wash:.77,wear:.71},
  {hollow:26,thickness:-2,relief:12,pan:13,roll: 8,wash:.54,wear:.64},
  {hollow:23,thickness:-3,relief:14,pan:12,roll: 9,wash:.48,wear:.51},
  {hollow:31,thickness: 2,relief:10,pan:17,roll: 7,wash:.81,wear:.86}
]
export function sectionFor(rowLength,height){
  const level=eaves.findIndex(f=>height<f.below)
  if(lengths[level]?.includes(rowLength))return sections[level]
}
export const claySections='const vec4 sections[6]=vec4[6]('+sections.map(
  s=>'vec4('+[s.pan/1000,s.roll/1000,s.wash,s.wear].join(',')+')'
).join(',')+');'
