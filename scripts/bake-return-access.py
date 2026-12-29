"""Bake light and the optional closed-view draw range (NumPy, embreex, Shapely).

The complete triangle list, including the bottoms and mortises, remains
available for cuts. Only pairs of opposite coplanar faces that cover a
whole facet are excluded from the normal exterior draw.
"""
import base64
import json
import subprocess
from pathlib import Path
from runpy import run_path
import numpy as np
from embreex import rtcore_scene
from embreex.mesh_construction import TriangleMesh

from shapely.geometry import Polygon
from shapely.ops import unary_union
from shapely import STRtree,box

def covers(tris,reference):
    # The reference geometry is rounded to 0.01 mm for transport.
    # Work in mm and only accept opposing coplanar whole facets.
    ref=reference.astype('d')
    p=ref.min(axis=1);q=ref.max(axis=1)
    nn=np.cross(ref[:,1]-ref[:,0],ref[:,2]-ref[:,0])
    nn/=np.maximum(1.e-16,np.linalg.norm(nn,axis=1,keepdims=True))
    out=[]
    tol=.019
    trees=[STRtree(box(p[:,a]-tol,p[:,b]-tol,q[:,a]+tol,q[:,b]+tol))
        for a,b in ((1,2),(2,0),(0,1))]
    for t in tris:
        n=np.cross(t[1]-t[0],t[2]-t[0]);n/=np.linalg.norm(n)
        j=int(np.argmax(abs(n)));ax=[(j+1)%3,(j+2)%3]
        tri=Polygon(t[:,ax])
        sel=trees[j].query(tri)
        sel=sel[nn[sel]@n<-.999998]
        sel=sel[(abs((ref[sel]-t[0])@n)<tol).all(1)]
        if not len(sel):
            out.append(False)
            continue
        # Refuse partial coverage. No raster probes used in this test.
        mask=unary_union([Polygon(k[:,ax])for k in ref[sel]]).buffer(tol,join_style='mitre')
        out.append(bool(mask.covers(tri)))
    return np.array(out)

ROOT=Path(__file__).resolve().parents[1]
access=run_path(str(ROOT/'scripts/bake-paired-access.py'))['access']
fixtures="""
import {rows,prepareReturn} from './scripts/return-fixtures.mjs'
for(const [p,c,b] of rows){
  const output=[]
  const ids=[p-1,p,c-1,c,b]
  if(p!==120)ids.push(b-2,b-1,c+1)
  if(p===339)ids.push(389,390,383,384)
  if(p===583)ids.push(565)
  for(const sid of ids){
    const {g,start:added}=prepareReturn(sid,true)
    const start=sid===586||sid===565?null:added
    const {position:P,normal:N}=g.attributes
    const pts=a=>Array.from({length:a.count},(_,i)=>[a.getX(i),a.getY(i),a.getZ(i)])
    output.push([sid,start??null,pts(P),start==null?[]:pts(N),Array.from(g.index.array)])
  }
  console.log(JSON.stringify(output))
}
"""
def samples(parts):
    # Shared profiles are used in both cardinal and diagonal bays. Bake
    # them against the mean of two *separate* visibility tests. Stacking
    # the mutually exclusive profiles would leave a false dark band.
    alternating=any(sid==389 for sid,*_ in parts)
    scenes=[rtcore_scene.EmbreeScene() for _ in range(2 if alternating else 1)]
    meshes=[]
    selected=[]
    blockers=[]
    # The fourth inner arm now runs through only in the four bays
    # without a main N-S beam. No common face may depend on it.
    # Select by stream ID, independent of the order of eave courses.
    tables=json.loads((ROOT/'src/eave-stock.json').read_text())[1:]
    (removed,)=[row['588']['near'] for row in tables if '588' in row]
    for sid,start,pos,normals,idx in parts:
        p=np.array(pos,dtype='f')
        t=np.array(idx,dtype='i').reshape(-1,3)
        present=np.ones(len(t),dtype=bool)
        if sid==588:
            assert start==0 and len(t)==removed[0]
            for first,count in zip(removed[1::2],removed[2::2]):
                present[first:first+count]=False
        # Both sides of the same corner. A plate seen straight on has
        # one post in a neighbouring octant on either side.
        for angle in (0,-np.pi/4,np.pi/4):
            c,s=np.cos(angle),np.sin(angle)
            xyz=p@np.array([[c,0,s],[0,1,0],[-s,0,c]],dtype='f')
            for diagonal,scene in enumerate(scenes):
                local=bool(diagonal) ^ (angle!=0)
                if sid in (383,384) and local or sid in (389,390) and not local:
                    continue
                meshes.append(TriangleMesh(scene,xyz,t[present]))
        if start is not None:
            blockers.append(present[t[:,0]>=start])
            selected.append((p[start:],np.array(normals,dtype='f')[start:],t[t[:,0]>=start]-start))
    assert len(selected) in (3,5,7),len(selected)
    result=[]
    for i,(pts,n,t) in enumerate(selected):
        use=scenes if i<5 else scenes[1:]
        q=sum(access(scene,pts,n,t) for scene in use)/len(use)
        # All faces are independent flat cuts. Average only vertices
        # that have the same position AND normal on a continuous face.
        xyz=np.column_stack((np.round(pts,5),np.round(n,3)))
        _,idx=np.unique(xyz,return_inverse=True,axis=0)
        idx=idx.ravel()
        q=(np.bincount(idx,weights=q)/np.bincount(idx))[idx]
        v=np.rint(q*15).astype('B')
        assert len(v)%2==0
        result.append(base64.b64encode((v[::2]|(v[1::2]<<4)).tobytes()).decode())
        print(len(v),np.round(np.percentile(q,(10,50,90)),3))
    # Check both adjacent octants. Use only the newly fitted members,
    # which share identical positions in both detail streams.
    tris=np.vstack([pts[t] for pts,n,t in selected]).astype('d')*1000
    # L3 has four cardinal forks alternating with four radial bays.
    # The last two parts occur *only* in the diagonal bays. The
    # common end faces must survive even in their absence. Never
    # borrow a diagonal bay from its cardinal neighbour either.
    shared=sum(len(t) for _,_,t in selected[:5])
    common=tris[:shared]
    permanent=common[np.concatenate(blockers[:5])]
    copies=[permanent]
    for angle in (-np.pi/4,np.pi/4):
        c,s=np.cos(angle),np.sin(angle)
        copies.append(permanent@np.array([[c,0,s],[0,1,0],[-s,0,c]]))
    mask=covers(common,np.vstack(copies))
    if len(tris)>shared:
        local=tris[shared:]
        mask=np.r_[mask,covers(local,np.vstack(copies+[local]))]
    masks=[]
    i=0
    for pts,n,t in selected:
        hidden=mask[i:i+len(t)]
        masks.append(base64.b64encode(np.packbits(hidden,bitorder='little').tobytes()).decode())
        i+=len(t)
    print('intact view',mask.sum(),'of',len(mask),'facets hidden')
    return result,masks

if __name__=='__main__':
    data=subprocess.check_output(['node','--input-type=module','-e',fixtures],cwd=ROOT).splitlines()
    lights,masks=zip(*(samples(json.loads(row)) for row in data))
    import sys
    for name,rows in [('mask',masks),('access',lights)]:
        path=ROOT/f'src/return-{name}.json'
        code=json.dumps(rows,separators=(',',':'))+'\n'
        if '--check'in sys.argv:
            assert path.read_text()==code,name
        else:
            temp=path.with_suffix('.new')
            temp.write_text(code)
            temp.replace(path)
