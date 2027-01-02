// Same thresholds for the offline WebGL test and the pre-submission check.
// These are regressions under a uniform sky, not limits on real photographs.
export function porchShifts(samples){
  if(!Array.isArray(samples)||samples.length!==8)throw Error('须检查副阶全部八角')
  const failures=[],summary={corners:8,panels:48}
  function record(key,v,max,where){
    summary[key]=Math.max(summary[key]||0,v)
    if(!(v<=max))failures.push({key,v,max,where})
  }
  const median=a=>a.sort((x,y)=>x-y)[a.length>>1]
  for(const [k,states] of samples.entries()){
    for(const name of ['overview','close','detailed','return','repeat']){
      const panels=states[name]
      if(!Array.isArray(panels)||panels.length!==6)throw Error('缺少角部两侧样本 '+[k,name])
      for(const {Y,rb,spread} of panels){
        if(![Y,rb,spread].every(Number.isFinite)||Y<=32||Y>=242||spread<0)
          throw Error('无效的灰壁取样 '+[k,name])
      }
      for(const key of ['Y','rb']){
        const face=a=>median(a.map(p=>p[key]))
        record('corner_'+key,Math.abs(face(panels.slice(0,3))-face(panels.slice(3))),
          key==='Y'?16:10,[k,name])
        // A single anomalous bay cannot move a three-bay median. In
        // order along the eaves, the actual corner falls between 2 and 3.
        record('edge_'+key,Math.abs(panels[2][key]-panels[3][key]),
          key==='Y'?16:10,[k,name])
        // Surviving paint changes the hue within a panel run. Apply a
        // separate tolerance there under the same neutral illumination.
        for(const j of [0,1,3,4])record('neighbour_'+key,
          Math.abs(panels[j][key]-panels[j+1][key]),key==='Y'?16:20,[k,name,j])
      }
    }
    for(const [from,to,limit] of [['close','detailed',10],['overview','return',7],
      ['overview','close',14],['detailed','return',14],['overview','repeat',1]]){
      states[from].forEach((p,j)=>{
        for(const key of ['Y','rb']){
          const delta=Math.abs(p[key]-states[to][j][key])
          record(from+'_'+to+'_'+key,delta,limit,[k,j])
        }
      })
    }
  }
  // A blank wall would pass the shift tests by deleting the late pigment.
  const east=name=>[...samples[1][name].slice(3),...samples[2][name].slice(0,3)]
  const contrast=name=>median(east(name).map(x=>x.spread))
  summary.eastDetailGain=contrast('detailed')-contrast('close')
  if(!(summary.eastDetailGain>2))failures.push('缺少东面近景残彩')
  return {summary,failures}
}
