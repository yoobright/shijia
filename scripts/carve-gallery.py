"""Cut the paired projecting ends at the gallery corners offline.
Coordinates in millimetres from the corner post. See gallery-caps.md.
"""
import argparse,json,math
from pathlib import Path
import numpy as np
from manifold3d import Manifold as Solid, CrossSection

S,C,T = math.sin(math.pi/8), math.cos(math.pi/8), math.tan(math.pi/8)
# Post radius, outer plank radius, outer binder face, soffit, outer
# joist station, tie width/2 rear tie station, radial tail end and last notch.
courses = [
    (11249.028,12860,1248.5,98,2135,93,835,628,1122.3),
    (10762.564,12490,1212.9,73,1947.5,93,805,606,1086.7),
    (10257.993,11910,1194.5,88,1897.5,93,830,619,1068.3),
    (9712.381,11300,1305.5,58,1851,86.15,474.78,298,1183.8),
]

def prism(loop,bottom,top):
    return CrossSection([np.array(loop,dtype='d')]).extrude(top-bottom).translate((0,0,bottom))

def block(x0,x1,z0,z1,y0,y1):
    return Solid.cube([x1-x0,z1-z0,y1-y0]).translate((x0,z0,y0))

def hip(x0,x1,z0,z1,bottom,top):
    return block(x0,x1,z0,z1,bottom,top).rotate((0,0,-22.5))

def finish(piece):
    assert piece.status().name=='NoError' and piece.volume()>0
    mesh=piece.simplify(.001).to_mesh64()
    p=np.round(np.array(mesh.vert_properties)[:,:3],3)
    t=np.array(mesh.tri_verts)
    assert len(set(map(tuple,p)))==len(p)
    # Keep the compact shared point list. The renderer splits only
    # normals on the exposed cut faces, never screen-space decals.
    X,Y,Z=p[t].transpose((1,0,2))
    assert np.min(np.linalg.norm(np.cross(Y-X,Z-X),axis=1))>.1
    return [np.rint(p.ravel()*1000).astype(int).tolist(),t.ravel().tolist()]

def layer(r,edge,front,lip,pitch,w,lock,start,shoulder):
    d=edge-r
    m=d*T
    # Housed into the underside of the floor edging. Each crosses
    # the centre on the diagonal joist. Terminate inside the opposite
    # return. Neither projects a second loose tongue below the fascia.
    # On five the long projection reaches the back of this housing.
    # Respect the outer binder and the floor behind it on both faces.
    inner,outer=max(d-291,front),d-94
    assert inner>=front and outer>inner
    left=m-490
    bed,upper=lip,185
    mid=(bed+upper)/2
    end=(d+66)*math.sqrt(2)
    A=prism([(left,inner),(end-inner,inner),(end-outer,outer),(left,outer)],bed,upper)
    B=A.mirror((C,-S,0))
    below,above=A.split_by_plane((0,0,-1),-mid)
    cutA,cutB=A-(B^above),B-below
    assert abs((cutA^cutB).volume())<.1
    both=A+B
    # The lower radial through-member carries both arms.
    # The inner heel is captured under the preceding transverse
    # binder. Leave a full-depth web between adjacent housings.
    # Inside the fifth corner the two existing ears taper to U=82.44.
    fifth=lock<500
    toe=80 if fifth else w
    tie=hip(-w,w,start,(d-w*S)/C,0,164)
    if fifth:
        for a,b in [(-w-1,-toe),(toe,w+1)]:
            tie-=hip(a,b,start-1,650,-1,170)
    def groove(stock,u,v,step):
        # Cut from the two faces, leaving the ridge of the V at U=0.
        one=prism([(-100,u), (u*T,u),(v*T,v),(-100,v)],step,200)
        return stock-(one+one.mirror((C,-S,0)))
    tie=groove(tie,lock-83,lock+83,82)
    if fifth:
        tie=groove(tie,774.7,900.9,82)
    tie=groove(tie,shoulder,2300,lip)

    # The diagonal joist runs between the two faces. Its back has two
    # shoulders following the mitre, leaving no edge in the load seat.
    a=(front-122*S)/C
    b=front/C
    c=(d+105)/C
    tip=prism([(-122,a),(0,b),(122,a),(122,c),(-122,c)],lip,lip+260).rotate((0,0,-22.5))-both
    # Split the outer plank at the three joists, and over both arms.
    # The opposite end uses the same outline reflected about bay centre.
    x=-r*T+pitch+95.5
    plank=prism([(x,front),(T*front-122/C,front),(m-122/C,d),(x,d)],lip,lip+260)-both
    members=[cutA,cutB,tie,tip,plank]
    for i,p in enumerate(members):
        assert len(p.decompose())==1, (r,i)
        for j,q in enumerate(members[:i]):
            assert abs((p^q).volume())<.1, (r,i,j,(p^q).volume())
    return [finish(p) for p in members]

def packed():
    return json.dumps([layer(*row) for row in courses],separators=(',',':'))+'\n'

if __name__=='__main__':
    flags=argparse.ArgumentParser()
    flags.add_argument('--check',action='store_true')
    path=Path(__file__).resolve().parents[1]/'src/gallery-spurs.json'
    if flags.parse_args().check:
        assert path.read_text()==packed()
        print('gallery cuts OK')
    else:
        path.write_text(packed())
