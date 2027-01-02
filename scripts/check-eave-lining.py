"""Check the assembled lining, from the veranda to the fifth eave.

A vertical distance between two triangular faces is affine over the
intersection of their plans. Check every vertex of each such polygon,
including intersections of edges. Units are mm. No images/renderer needed.
"""
from pathlib import Path
import json
import subprocess

import numpy as np
import shapely as sh

HERE = Path(__file__).parent


def normals(t):
    return np.cross(t[:, 1]-t[:, 0], t[:, 2]-t[:, 0])


def heights(t, xy):
    n = normals(t)
    return t[:, 0, 1] - ((xy-t[:, 0, [0, 2]]) * n[:, (0, 2)]).sum(1) / n[:, 1]


def plan(t):
    return sh.polygons(t[:, :, [0, 2]])


def gap(top, deck, coverage):
    a, b = plan(top), plan(deck)
    i, j = sh.STRtree(b).query(a, predicate="intersects")
    common = sh.intersection(a[i], b[j])
    keep = sh.area(common) > .01
    area = np.bincount(i[keep], weights=sh.area(common[keep]), minlength=len(top))
    ratio = area / sh.area(a)
    assert ratio.min() > coverage and ratio.max() < 1.002, (ratio.min(), ratio.max())
    xy, k = sh.get_coordinates(common[keep], return_index=True)
    delta = heights(deck[j[keep][k]], xy) - heights(top[i[keep][k]], xy)
    return delta, ratio


def piece(data):
    tri = np.reshape(data, (-1, 3, 4))
    return tri[:, :, :3] * 1000, tri[:, 0, 3].astype(int)


def verify(row, expected, near):
    (wood, marks), (rail, codes), (deck, _) = map(piece, row)
    assert np.all(normals(deck)[:, 1] < 0)
    seq = np.unique(marks[marks > 145])
    assert len(seq) == expected and np.all(np.diff(seq) == 1)
    flights = np.asarray([wood[marks == code] for code in seq])
    # The two upper quadrilaterals follow the short nose bevel (detail only).
    start = 8 if near else 0
    top = flights[:, start:start+4].reshape(-1, 3, 3)
    assert np.all(normals(top)[:, 1] > 0)
    # At the front, the head continues under the fascia. The lining
    # itself still covers at least 80% of each triangle in plan.
    height, _ = gap(top, deck, .80)
    assert -.01 < height.min() and height.max() < 3, (height.min(), height.max())
    # One front pair per opening. Check the actual top vertices of each
    # pair, including the rising ends next to the corner beams.
    face = np.flatnonzero(codes > 0)[::2]
    ids, sizes = np.unique(codes[codes > 0], return_counts=True)
    assert np.array_equal(ids, np.arange(33, 32+expected)) and np.all(sizes == 2)
    # The paired roof of the tooth is emitted immediately before its
    # front. Require the shared edge, not just the corresponding code.
    roof = np.column_stack((face-2, face-1))
    for i, pair in zip(face, roof, strict=True):
        front = set(map(tuple, rail[i:i+2].reshape(-1, 3)))
        rim = set(map(tuple, rail[pair].reshape(-1, 3)))
        assert len(front & rim) == 2
    crowns = rail[roof.flatten()]
    assert np.all(normals(crowns)[:, 1] > 0)
    above, _ = gap(crowns, deck, .99)
    assert .25 < above.min() and above.max() < 8., (above.min(), above.max())
    return len(seq), height.max(), above.min(), above.max()


data = json.loads(subprocess.check_output(["node", HERE/"flying-stock.mjs", "--lining"]))
for level, (count, pair) in enumerate(zip([52, 47, 43, 41, 39, 36], data, strict=True)):
    assert len(pair) == 2
    for lod, row in enumerate(pair):
        n, high, lo, hi = verify(row, count, lod == 0)
        print(level, "near" if not lod else "overview", n, "heads, max gap %.3f mm" % high,
              n-1, "teeth, relief %.3f to %.3f mm" % (lo, hi))
