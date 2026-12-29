import assert from 'node:assert/strict'
import {BufferAttribute,BufferGeometry} from 'three'
import {fitBalconySeats,fitSharedSeats,fitDeckBeams} from '../src/balcony-seats.js'

const close=(a,b)=>Math.abs(a-b)<.00001

export function checkBalconySeats(doc,attribute,name){
  // Keep these checks independent of the fitter. Test the actual contact
  // against the original, untouched heel vertices on all four decks.
  const levels=[
    [11.249028,16.720,17.160957],
    [10.762564,25.500,25.940477],
    [10.257993,34.210,34.654308],
    [9.712381,42.375,42.823734]
  ].map(([r,base,foot])=>({r,base,foot,feet:[],lips:[],backs:[],sills:[],bands:[]}))
  let shared=0,deck=0,joists=0
  for(const mesh of doc.meshes)for(const f of mesh.primitives){
    if(![30,31,55,133].includes(f.material))continue
    const original=attribute(f.attributes.POSITION)
    const p=new BufferAttribute(original.slice(),3)
    const g=new BufferGeometry().setAttribute('position',p)
    const m=doc.materials[f.material]
    g.setIndex(new BufferAttribute(attribute(f.indices),1))
    const ix=g.index.count
    fitBalconySeats(g,m)
    const copy=g.clone()
    copy.setAttribute('position',new BufferAttribute(original.slice(),3))
    copy.boundingBox=null
    fitBalconySeats(copy,f.material)
    assert.deepEqual(p.array,copy.attributes.position.array)
    assert.equal(p.array.length,original.length)
    assert.equal(g.index.count,ix)
    for(let i=0;i<p.count;i++){
      const x=p.getX(i),y=p.getY(i),z=p.getZ(i)
      const changed=x!==original[3*i]||y!==original[3*i+1]||z!==original[3*i+2]
      if(!changed&&f.material!==31)continue
      const row=levels.find(v=>y>v.base-.005&&y<v.base+1.2)
      if(!row){assert(!changed);continue}
      const {r,base,foot}=row,d=z-r
      if(!changed){
        if(close(d,.095)&&y>=foot-.00001&&y<foot+.011)row.feet.push([x,y])
        continue
      }
      if(f.material===31){
        assert.equal(x,original[3*i])
        assert.equal(y,original[3*i+1])
        assert(close(d,.118)&&close(original[3*i+2]-r,.0855))
        if(y>=foot&&y<foot+.013)row.lips.push([x,y])
      }else{
        if(f.material===55&&Math.abs(x)<2.32){
          assert(d>.94&&d<1.57&&close(y,original[3*i+1]-.012))
          joists++
          continue
        }
        assert(close(Math.abs(x),z*(Math.SQRT2-1)))
        if(f.material===30){
          assert(close(d,.043))
          if(close(y,base-.004))row.backs.push(Math.sign(x))
        }else if(close(d,.100)&&close(y,foot+.002))row.sills.push(Math.sign(x))
        else if(close(d,.060)&&close(y,foot-.001))row.bands.push(Math.sign(x))
      }
    }
    fitBalconySeats(g,f.material)
    assert.deepEqual(p.array,copy.attributes.position.array)
    fitDeckBeams(g,m)
    deck+=(ix-g.index.count)/3
    const prior=g.index.count
    fitSharedSeats(g,m)
    shared+=(prior-g.index.count)/3
    if(ix!==g.index.count){
      const used=new Set(g.index.array)
      const removed=new Set(attribute(f.indices).filter(i=>!used.has(i)))
      for(const i of removed){
        const y=p.getY(i)
        if(f.material===30){
          assert(levels.some(({base})=>y>base+.87&&y<base+1.39))
        }else assert(y>34.98&&y<35.487||y>43.15&&y<43.338)
      }
      // No half-deleted side or hanging ear may survive removal.
      const src=attribute(f.indices)
      for(let i=0;i<src.length;i+=3){
        const hits=Number(removed.has(src[i]))+Number(removed.has(src[i+1]))+Number(removed.has(src[i+2]))
        assert(hits===0||hits===3)
      }
    }
    const fitted=g.index
    fitSharedSeats(g,f.material)
    fitDeckBeams(g,f.material)
    assert.equal(fitted,g.index)
  }
  assert.equal(joists,144)
  assert.equal(deck,48)
  // The eight shared ears now enter this cut with all twelve faces.
  assert.equal(shared,name.startsWith('overview')?216:264)
  for(const {feet,lips,backs,sills,bands} of levels){
    for(const xs of [backs,sills,bands])assert.deepEqual(new Set(xs),new Set([-1,1]))
    // Both outer corners of each of the three first arms coincide with
    // the outer corners of their dou, with 2 mm of vertical engagement.
    const match=new Set()
    for(const [x,y] of lips){
      assert(feet.some(([u,v])=>close(u,x)&&close(v+.002,y)),name+' unsupported arm end '+[x,y])
      match.add(x)
    }
    assert.equal(match.size,6)
  }
  console.log(name,'balcony bearings, four courses and all six feet per bay checked')
}
