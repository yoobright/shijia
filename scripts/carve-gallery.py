"""Cut the paired projecting ends at the gallery corners offline.
Coordinates in millimetres from the corner post. See gallery-caps.md.
"""
import argparse,json,math
from pathlib import Path
import numpy as np
from manifold3d import Manifold as Solid, CrossSection

S,C,T = math.sin(math.pi/8), math.cos(math.pi/8), math.tan(math.pi/8)
# Post line, binder front, single-side projection from the mitre,
# soffit, joist station, half-width, rear notch, heel and last notch.
courses = [
    (11249.028,12497.528,429,98,2135,98.45,835,628,1122.3),
    (10762.564,11975.464,592,73,1947.5,98.45,805,606,1086.7),
    (10257.993,11452.493,496,88,1897.5,98.45,830,619,1068.3),
    (9712.381,11017.881,0,58,1851,86.15,474.78,298,1183.8),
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

def layer(r,edge,over,lip,pitch,w,lock,start,shoulder):
    fifth=over==0
    d=edge-r
    rear=d-(121.7 if fifth else 126.2)
    reach=d+(268 if fifth else 230)
    left=-r*T+pitch+95.5
    # The crossed ends seen on 2-4 are the two returns of the edge
    # planks. The lower step seats on the binder; only the free tips
    # descend below that plane. Keep the lap clear of the radial tie.
    if not fifth:
        mid=(164+lip+260)/2
        end=(d+rear)/2*T+over
        A=block(left,end,rear,d,164,lip+260)
        A+=prism([(d*math.sqrt(2)-rear,rear),(end,rear),(end,d),(d*T,d)],lip+48,164)
        # Keep both shoulders and the existing 126.2 mm fitted lap.
        # Outside the last housing the free end keeps the wider section.
        # These widths fit different sets of observed end faces on 2 and 3.
        exposed={429:156.88,592:236.18}.get(over,d-rear)
        if over in (429,592):
            rise=(exposed-(d-rear))*.5
            lo,hi=rear-rise,d+rise
            # Move the shoulder clear of the adjoining mitre. The
            # setback is inferred, the contact at the crossing fixed.
            face=hi*math.sqrt(2)+60
            extension=prism([(face-lo,lo),(end,lo),(end,hi),(face-hi,hi)],lip+48,lip+260)
            A+=extension
        # Beyond the full width of the corner block the ends retain
        # their depth. Leave the seated section unchanged at the lap.
        soffit=lip+(260-266.39 if over==429 else 16)
        stop=hip(-5000,154,-5000,5000,-250,500)
        # Follow only the existing underside. Copying the entire
        # plank downwards would cross the adjacent mitred binder.
        leg=(A-stop).slice(lip+49)
        A+=leg.extrude(lip+49-soffit).translate((0,0,soffit))
        B=A.mirror((C,-S,0))
        below,above=A.split_by_plane((0,0,-1),-mid)
        cutA,cutB=A-(B^above),B-below
        both=A+B
    # The heel is captured under the preceding transverse binder.
    toe=80 if fifth else w
    tie=hip(-w,w,start,(reach-w*S)/C,0,164)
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

    # At the fifth corner two shorter planks terminate against the
    # diagonal. Do not copy the lower galleries' projecting pair here.
    half=87 if fifth else w
    def projecting(q,h):
        a,b,c=(q-half*S)/C,q/C,(reach+76)/C
        return prism([(-half,a),(0,b),(half,a),(half,c),(-half,c)],h,lip+260).rotate((0,0,-22.5))

    tip=projecting(d,lip)
    if fifth:
        tip+=projecting(rear,164)
        plank=prism([(left,rear),(T*rear-half/C,rear),(d*T-half/C,d),(left,d)],164,lip+260)
        members=[tie,tip,plank]
    else:
        # One radial timber. House it below the transverse returns,
        # turn up its underside at the front of the corner block and
        # carry a 244 mm end section out to the tip.
        rise=d/C+44
        pocket=hip(-w-1,w+1,rise,(reach+80)/C,-1,lip+16)
        stock=(tie+(tip-both))-pocket
        members=[cutA,cutB,stock]
    for i,p in enumerate(members):
        assert len(p.decompose())==1, (r,i)
        for j,q in enumerate(members[:i]):
            assert abs((p^q).volume())<.1, (r,i,j,(p^q).volume())
    solids=[finish(p) for p in members]
    # Fixed slots: two returns, lower tie, diagonal, short edge plank.
    return [[[],[]],[[],[]],*solids] if fifth else [*solids[:2],[[],[]],solids[2],[[],[]]]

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
