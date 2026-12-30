// Installed surfaces in each of the 32 outer frames. Test a clearance
// on each side of the shaft. A buried through rail has no such end cuts.
import assert from 'node:assert/strict'
import {Matrix4} from 'three'
import {writeFileSync} from 'node:fs'
import {doc,detail} from './bearing-fixtures.mjs'
import {fitStreamPart} from '../src/stream.js'

// foot, top of sill, underside of header, head, bottom and top apothems
const levels=[
  [18195,18422,20700,21102,11218.85,11037],
  [26973,27175,29482,29864,10760.15,10658.5],
  [35699,35916,38198,38575,10271.27,10225.5],
  [43550,43737,45941,46313,9742.56,9638]
]
const posts=[203,308,432,552]
const rings=doc.meshes.flatMap(m=>m.primitives).filter(p=>posts.includes(p.extras?.sid))
const front=new Set(['post','under','cedar_red57','post_red61','red_red62'])
const close=(a,b)=>Math.abs(a-b)<.05

// Cut along x (or z for the two horizontal floor layers), in mm.
function cut(faces,y,d,axis=0){
  const hits=[],z=1-axis
  for(const [a,b,c] of faces){
    const u=b[2]-a[2],v=c[2]-a[2],m=b[z]-a[z],n=c[z]-a[z],det=u*n-v*m
    if(Math.abs(det)<1e-6)continue
    const r=((y-a[2])*n-(d-a[z])*v)/det,s=((d-a[z])*u-(y-a[2])*m)/det
    if(r>-1e-8&&s>-1e-8&&r+s<1.00000001)hits.push(a[axis]+r*(b[axis]-a[axis])+s*(c[axis]-a[axis]))
  }
  return hits.sort((a,b)=>a-b).filter((v,i,a)=>!i||v-a[i-1]>.001)
}

export function checkWindowCuts(scene,mode,output){
  const rows=levels.map(()=>Array.from({length:8},()=>({})))
  const pieces=[],byGeometry=new Map()
  // A nested sector may be installed as a separate object or one
  // instance of an eight-way batch. Count using the composed matrices.
  const instance=new Matrix4(),matrix=new Matrix4()
  scene.traverse(m=>{
    if(!m.isMesh||!front.has(m.material.name))return
    let g=m.geometry
    const {sid}=g.userData
    if(mode==='detail'&&posts.includes(sid)){
      const row=detail({extras:g.userData})
      fitStreamPart(row,g,sid)
      m.geometry=g=row
    }
    if(!g.boundingBox)g.computeBoundingBox()
    const {min,max}=g.boundingBox,mat=m.material.name,ix=g.index.array
    if((max.x<1.4&&mat!=='post_red61')||max.z<9.3||max.y<18.18||min.y>46.32)return
    for(const [l,[foot,sill,head,top]] of levels.entries()){
      if(min.y*1000>top+.01||max.y*1000<foot-.01)continue
      const assembled=[]
      function take(key,start=0,end=ix.length/3,filter){
        let record=byGeometry.get(g)
        if(!record)byGeometry.set(g,record={})
        if(record[key]===undefined){
          const p=g.attributes.position,pts=new Map(),faces=[]
          const at=i=>{
            if(!pts.has(i))pts.set(i,[p.getX(i)*1000,p.getZ(i)*1000,p.getY(i)*1000])
            return pts.get(i)
          }
          for(let j=start*3;j<end*3;j+=3){
            const t=[at(ix[j]),at(ix[j+1]),at(ix[j+2])]
            if(!filter||filter(t))faces.push(t)
          }
          if(!faces.length)return
          record[key]=pieces.push(faces)-1
        }
        assembled.push([key,record[key]])
      }
      if(mat==='post'&&min.x< -1.5&&close(max.y*1000,top)){
        if(close(min.y*1000,foot)){
          const n=mode==='overview'?doc.accessors[rings[l].indices].count/3-36:1524
          take('shaft',0,n)
          if(ix.length/3>n)take('lintel',n)
        }else if(close(min.y*1000,head+52))take('lintel')
      }
      if(mat==='under'&&max.x>4.3)take('underlay',0,ix.length/3,
        tri=>tri.every(([x,z,y])=>y>=foot-.01&&y<=sill-167+.01&&z>9200))
      if(mat==='cedar_red57'&&close(max.y*1e3,sill-47))take('deck',12)
      if(mat==='post_red61'&&close(min.y*1e3,foot))take('sills')
      if(mat==='post_red61'&&max.x<.13&&close(min.y*1e3,sill))take('middle')
      if(mat==='red_red62'&&min.y*1e3>sill-10&&max.y*1e3<head+10)
        take(max.x>3?'outer':'inner')
      if(!assembled.length)continue
      for(let j=0;j<(m.isInstancedMesh?m.count:1);j++){
        matrix.copy(m.matrixWorld)
        if(m.isInstancedMesh){m.getMatrixAt(j,instance);matrix.multiply(instance)}
        const a=matrix.elements,i=(Math.round(Math.atan2(a[8],a[10])*4/Math.PI)+8)%8
        const place=rows[l][i]
        for(const [key,value] of assembled){
          assert.equal(place[key],undefined,[mode,l,i,key].join('/'))
          place[key]=value
        }
      }
    }
  })
  if(output)writeFileSync(output,JSON.stringify({levels,rows,pieces}))
  let count=0,worst=0
  for(const [l,[foot,sill,head,top,base,tip]] of levels.entries()){
    for(const [n,row] of rows[l].entries()){
      const id=[mode,l+2,n].join('/')
      assert.equal(Object.keys(row).length,n%2?8:7,id+' '+Object.keys(row))
      const f=key=>pieces[row[key]]
      assert.equal(row.middle!==undefined,n%2===1,id)
      const y=head-14.81
      const d=base+(tip-base)*(y-foot)/(top-foot)-33
      const strips=cut(f('inner'),y,d)
      if(n%2){
        const post=cut(f('middle'),y,d)
        assert.equal(post.length,2)
        assert(!strips.some(x=>Math.abs(x)<90))
        for(const x of post){
          const delta=Math.min(...strips.map(u=>Math.abs(u-x)))
          assert(delta<.02,id+' centre stile has no rebate')
          worst=Math.max(worst,delta)
          count++
        }
      }else assert.equal(strips.filter(x=>Math.abs(x)<800).length,0,id)
      const adjacent=f('shaft').filter(t=>t[0][0]>3000).map(t=>t.map(([x,z,y])=>
        [(x-z)*Math.SQRT1_2,(x+z)*Math.SQRT1_2,y]))
      for(const [key,y] of [['sills',foot+9],['sills',sill-41.98],['sills',head+12.14],
        ['lintel',head+75],['lintel',top-13],['jambs',sill+18],['jambs',head-17]]){
        for(const d of [-41,0,46]){
          const z=base+(tip-base)*(y-foot)/(top-foot)+d
          const edge=cut(adjacent,y,z).concat(cut(f('shaft'),y,z)).slice(1,-1)
          const ends=key==='jambs'?cut(f('outer'),y,z).concat(cut(f('inner'),y,z)):cut(f(key),y,z)
          assert.equal(edge.length,6,id)
          if(key!=='jambs')assert.equal(ends.length,6,id+' '+key)
          for(const x of edge){
            const delta=Math.min(...ends.map(t=>Math.abs(t-x)))
            assert(delta<.05,id+' '+[key,x,y,z,delta].join(' '))
            worst=Math.max(worst,delta)
            count++
          }
        }
      }
      for(const [key,y] of [['deck',sill-105],['underlay',foot+11]]){
        const u=cut(f('shaft'),y,base)
        for(let i=0;i<4;i+=2){
          const x=(u[i]+u[i+1])/2+23
          const delta=Math.abs(cut(f('shaft'),y,x,1).at(-1)-cut(f(key),y,x,1)[0])
          assert(delta<.05,id+' '+key)
          worst=Math.max(worst,delta)
          count++
        }
      }
    }
  }
  console.log(mode,'32 frames,',count,'distances, max clearance mm',+worst.toFixed(5))
}
