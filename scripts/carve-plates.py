"""Cut both ends of the six octagonal eave plates, off the render path.

Use right-handed plan axes (along the face, out from the centre, up).
The viewer permutes Y and Z. All distances here are in millimetres.
The two halves exchange places between adjacent faces.
"""
import argparse
import json
import math
from pathlib import Path

import numpy as np
from manifold3d import CrossSection

# Preserve the observed front spans on the porch and floors 2–4.
# Hidden first-storey return and the fifth flat take their lengths
# from the paired research model, members 992 and 15466.
levels = [(14982.5,765), (11537.5,268.96), (11037,652),
          (10658.5,562), (10225.5,584), (9638,503.27)]
T = math.sqrt(2) - 1


def make(r, extension):
    x = r*T + extension
    w, h = 185, 170
    # Retain the clipped back arris on the fourth storey.
    cut = 32 if r == 10225.5 else 0
    # Both ends in e5 present broad, nearly level faces. Retain the
    # reference length at the mid-line and cut the end obliquely.
    bevel = .68*w if r == 9638 else 0
    pts = [(x+bevel-cut,-w), (x+bevel,-w+cut), (x-bevel,w),
           (-x+bevel,w), (-x-bevel,-w+cut), (-x-bevel+cut,-w)]
    a = CrossSection([np.array(pts, dtype=float)]).extrude(h).translate((0,r,-h))

    def member():
        return a - a.rotate((0,0,-45)).trim_by_plane((0,0,-1),h/2) - \
                   a.rotate((0,0,45)).trim_by_plane((0,0,1),-h/2)

    plate = member()
    assert plate.status().name == 'NoError' and len(plate.decompose()) == 1
    for direction in (-45,45):
        other = plate.rotate((0,0,direction))
        assert abs((plate ^ other).volume()) < .01
        assert abs((plate + other).volume()-2*plate.volume()) < .01
    assert abs(plate.volume()+(a ^ a.rotate((0,0,45))).volume()-a.volume()) < .01
    mesh=plate.simplify(.0001).to_mesh64()
    v=np.array(mesh.vert_properties)[:,:3]
    v[:,1]-=r
    q=np.rint(v*1000).astype(int)
    # Swap vertical and depth here, and reverse the winding to match.
    faces=np.array(mesh.tri_verts)[:,[0,2,1]]
    assert len(np.unique(q,axis=0))==len(q)
    return [q[:,[0,2,1]].ravel().tolist(),faces.ravel().tolist()]


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--check', action='store_true')
    opts = parser.parse_args()
    path = Path(__file__).resolve().parents[1] / 'src/plate-stock.json'
    rows=[make(*p) for p in levels]
    data=json.dumps(rows,separators=(',',':'))+'\n'
    if opts.check:
        assert path.read_text()==data, 'Stale or mismatched half-lap template'
    else:
        path.write_text(data)
    print('Eave plates, faces by course', [len(x[1])//3 for x in rows])
