"""Common geometry audit of octagonal eave timbers. All lengths are in mm.
In the local frame u runs transverse to the hip, v runs out, h is up.
Input geometry retains the stream triangle numbers prior to contact packing.
"""

import numpy as np, json, subprocess
from pathlib import Path
from collections import Counter
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components

S, C, T = np.sin(np.pi / 8), np.cos(np.pi / 8), np.tan(np.pi / 8)
R = np.array([14982.5, 11537.5, 11037.0, 10658.5, 10225.5, 9638.0])
Y = np.array([8012.0, 12531.0, 21272.0, 30034.0, 38745.0, 46483.0])
first = np.array([119, 156, 233, 338, 458, 582])
# Each stream starts with the hip beam, followed by retained circular
# rafters. The second and fifth eaves have separate seat builders.
HIP_RAFTERS = {0: (133, 52), 1: (169, 47), 3: (354, 41), 4: (475, 39)}
COURSE_RAFTERS = {**HIP_RAFTERS, 2: (249, 43), 5: (598, 37)}
ROOT = Path(__file__).resolve().parents[1]


def data(high=True, after=False):
    cmd = ["node", "scripts/eave-stock.mjs"]
    return {
        int(k): v
        for k, v in json.loads(
            subprocess.check_output(
                cmd + (["--detail"] if high else []) + (["--after"] if after else []), cwd=ROOT
            )
        ).items()
    }


def mesh(p):
    return np.asarray(p["pts"])[np.asarray(p["ix"], dtype=np.intp).reshape(-1, 3)]


def comps(tri, eps=0.0001):
    # Some entire source rows (217 and 566) are retired when assembling
    # the gallery. Their vertex buffers survive with an empty index.
    if not len(tri):
        return
    _, node = np.unique(np.rint(tri.reshape(-1, 3) / eps), axis=0, return_inverse=True)
    vv = node.reshape(-1, 3)
    i, j = vv.ravel(), np.roll(vv, 1, axis=1).ravel()
    m = coo_matrix((np.ones(len(i)), (i, j)), shape=(i.max() + 1, i.max() + 1))
    _, cc = connected_components(m, directed=False)
    for lab in np.unique(cc):
        ix = (cc[vv[:, 0]] == lab).nonzero()[0]
        yield ix, tri[ix]


def bounds(x):
    p = x.reshape(-1, 3)
    return np.array([p.min(0), p.max(0)])


def bb(p):
    return " ".join("%5.0f" % v for v in bounds(p).ravel())


def rot(q, a):
    c, s = np.cos(a), np.sin(a)
    return q @ np.array([[c, s, 0], [-s, c, 0], [0, 0, 1]])


def hip(q, l):
    return rot(q, np.pi / 8) - [0, R[l] / C, Y[l]]


def norm(q, l):
    return q - [R[l] * T, R[l], Y[l]]


def pieces(sid, p):
    l = p["l"]
    for ix, t in sorted(comps(mesh(p)), key=lambda a: a[0][0]):
        yield "%d:%d" % (sid, ix[0]), ix, t


import runpy, manifold3d as mf
from scipy.spatial import cKDTree
from itertools import combinations
from collections import defaultdict

lib = runpy.run_path(ROOT / "scripts/check-gallery-solids.py")
split_edges = lib["split_edges"]


def mm(t, check=False):
    v, j = np.unique(t.reshape(-1, 3), axis=0, return_inverse=True)
    f = j.reshape(-1, 3)[:, ::-1].copy().astype("u8")

    def solid(p, c):
        try:
            m = mf.Manifold(mf.Mesh64(p, c))
            if m.status().name == "NoError" and m.volume() > 0.1:
                return m
        except mf.ManifoldError:
            pass

    q = solid(v, f)
    if q:
        return q, "ok"
    sets = cKDTree(v).query_pairs(0.006)
    ix = np.arange(len(v))
    for a, b in sets:
        ix[ix == ix[b]] = ix[a]
    f = ix[f].astype("u8")
    f = f[~(f == np.roll(f, 1, axis=1)).any(axis=1)]
    q = solid(v, f)
    if q:
        return q, "exact"
    u, e = split_edges(v, f)
    q = solid(u, e)
    if q:
        return q, "edges"
    edges = Counter((a, b) for a, b, c in e for a, b in [(a, b), (b, c), (c, a)])
    remain = set((a, b) for a, b in edges if edges[(a, b)] > edges[(b, a)])
    add = []
    groups = []
    while remain:
        a, b = remain.pop()
        pl = [a, b]
        while pl[-1] != a:
            nxt = next((z for z in remain if z[0] == pl[-1]), None)
            if not nxt:
                return None, "amb"
            remain.remove(nxt)
            pl.append(nxt[1])
        pts = u[pl[:-1]]
        lab = len(pts)
        groups.append(lab)
        if lab < 3:
            continue
        if np.linalg.svd(pts - pts.mean(0), compute_uv=False)[2] > 0.05:
            return None, "cut"
        if lab == 3:
            add.append(pl[:3][::-1])
        else:
            center = len(u)
            u = np.vstack([u, pts.mean(0)])
            for a, b in zip(pl, pl[1:]):
                add.append([b, a, center])
    if not add:
        return None, "open"
    q = solid(u, np.vstack([e, add]).astype("u8"))
    if q:
        return q, "cap" + ",".join(map(str, groups))
    return None, "bad"


def gather(d, l, others=()):
    bl = first[l]
    ps = {}
    for sid in [bl + 2, bl + 3, bl + 4, bl, bl + 1] + list(others):
        p = d[sid]
        for name, ix, t in pieces(sid, p):
            pair = sid not in (bl + 2, bl + 3)
            for k in [0, 1] if pair else [0]:
                a = name + ("N" if k else "")
                q = hip(rot(t, -np.pi / 4 * k), l)
                lo, hi = bounds(q)
                if lo[0] > 2950 or hi[0] < -2950 or hi[1] < -1550:
                    continue
                if np.ptp(q.reshape(-1, 3)[:, 2]) < 0.01:
                    m, state = None, "sheet"
                else:
                    m, state = mm(q)
                ps[a] = (q, m, state, ix, lo, hi)
    return ps


def collisions(ps):
    names = list(ps)
    lo = np.array([ps[n][-2] for n in names])
    hi = np.array([ps[n][-1] for n in names])
    result = []
    for j, a in enumerate(names):
        p, m, s, *_ = ps[a]
        if m is None:
            continue
        for k in np.where((np.minimum(hi[j], hi[:j]) - np.maximum(lo[j], lo[:j]) > 0.012).all(1))[0]:
            b = names[k]
            q, n, t, *_ = ps[b]
            if n is None:
                continue
            r = m ^ n
            if r.volume() > 100:
                v = np.array(r.bounding_box()).reshape(2, 3)
                result.append(
                    (float(r.volume() / 1e6), a, b, v, r.volume() / min(m.volume(), n.volume()))
                )
    return sorted(result, reverse=True, key=lambda e: e[0])
