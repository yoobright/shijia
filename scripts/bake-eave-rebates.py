"""Rebuild the scribed fascia controls from the two delivered GLB levels.

Needs Node, numpy, scipy and shapely >= 2. Coordinates below are mm in
the slope frame X (along eave), H (up), R (out). Check without writing
by default. --emit sends only the table to stdout for review.
"""
import argparse
import json
from pathlib import Path
import subprocess

import numpy as np
import shapely as sh
from scipy.optimize import linprog

HERE = Path(__file__).resolve().parent
K, C, S = np.tan(np.pi/8), np.cos(np.pi/8), np.sin(np.pi/8)


def normal(p):
    return np.cross(p[:, 1] - p[:, 0], p[:, 2] - p[:, 0])


def plan(p):
    return sh.polygons(p[:, :, [0, 2]])


def weights(q, x):
    basis = np.concatenate((q[:, :, [0, 2]], np.ones_like(q[:, :, :1])), axis=-1)
    return np.einsum('mi,mij->mj', np.c_[x, np.ones(len(x))], np.linalg.inv(basis))


def samples(p, q, ids, n, limit=1e-6):
    # A linear height difference reaches its extrema at vertices of
    # the projected overlap polygons. Use those exact locations.
    a, b = plan(p), plan(q)
    i, j = sh.STRtree(b).query(a, predicate='intersects')
    both = sh.intersection(a[i], b[j])
    keep = sh.area(both) > limit
    i, j, both = i[keep], j[keep], both[keep]
    pts, u = sh.get_coordinates(both, return_index=True)

    def height(t):
        axis = normal(t)
        return t[:, 0, 1] - ((pts[:, 0]-t[:, 0, 0])*axis[:, 0] +
                             (pts[:, 1]-t[:, 0, 2])*axis[:, 2])/axis[:, 1]

    m = np.zeros((len(pts), n))
    m[np.arange(len(pts))[:, None], ids[j[u]]] = weights(q[j[u]], pts)
    return m, height(p[i[u]])-height(q[j[u]]), sh.area(both)[u]/np.bincount(u)[u], j[u]


def solve(cost, a, b, bounds):
    r = linprog(cost, a, b, bounds=bounds)
    if not r.success:
        raise ValueError(r.message)
    return r.x


def corner(level, data, stops, depth):
    # Fit one cheek clearing both sides of the child hip on both LODs.
    # In hip coordinates the columns are lateral, radial and up.
    hips = []
    for tier in ('near', 'far'):
        p = np.asarray(data[tier]['hip'])*1000
        x, y, z = p.transpose(2, 0, 1)
        for sign in (-1, 1):
            side = np.stack([sign*(x*C-z*S), y, x*S+z*C], 2)
            hips.append(side[:, ::-1] if sign < 0 else side)
    z = np.asarray(data['lower']['radius'])*1000
    y = np.asarray(data['lower']['low'])*1000

    def rail(d):
        x, r = stops*K*z, z-d
        x *= r/z
        return np.c_[r*S-x*C, x*S+r*C, y+63]

    board = sh.polygons(np.r_[rail(0)[-3:, :2], rail(89)[:-4:-1, :2]])
    s, v = np.vstack([sh.get_coordinates(sh.intersection(plan(p), board)) for p in hips]).T
    pivot = round(v[s >= s.max()-3].min()+42)
    centre, slope = solve([1, 0], np.c_[-np.ones(len(s)), pivot-v], -s, [(0, 200), (-.1, .1)])
    centre += .13 + (1.06 if level == 5 else 0)
    last = 11 if level == 5 else 12
    fractions, anchors, apex, correction = [], [], [], []
    for d in [0, 8, 16, depth]:
        q = rail(d)
        delta = q[:, 0] - centre - slope*(q[:, 1]-pivot)
        a = delta[last]
        tick = round(1e6*a/(a-delta[-1]))
        fractions.append(tick)
        if d not in (8, depth):
            continue
        j = np.flatnonzero(delta > 0)[-1]
        assert j == last
        contact = q[j] + (q[j+1]-q[j])*a/(a-delta[j+1])
        anchors.append(contact)
        apex.append(q[-1])
        # L5 joins across the last two original intervals.
        diff = contact - (q[j]+(q[-1]-q[j])*tick/1e6)
        correction.append(max(0, diff[2])+.25*max(0, diff[1]))
    ids = np.array([[0, 1, 3], [0, 3, 2]])
    q = np.asarray(anchors+apex)[ids][:, :, [0, 2, 1]]
    tests = [samples(p[normal(p)[:, 1] > .001], q, ids, 4, .00001) for p in hips]
    rise = solve(np.ones(4), -np.vstack([t[0] for t in tests]),
                 -np.concatenate([t[1] for t in tests]), (1, None))
    if level == 5:
        rise[:2] += correction
    return fractions, np.ceil((rise+.18)*100).astype(int).tolist()


def interpolate(t, rail):
    i = t.astype(int)
    f = (t-i)[:, None]
    return rail[i]*(1-f) + rail[np.minimum(i+1, len(rail)-1)]*f


def strip(rails, t):
    n = len(t)
    i = np.arange(n-1)
    ids = np.r_[np.c_[i, i+1, i+1+n], np.c_[i, i+1+n, i+n]]
    return ids, np.vstack([interpolate(t, r) for r in rails])[ids]


def slots(level, flights, rails):
    # The same mouth widths enclose the dense bevel and simplified tip.
    xs = rails[0][:, 0]
    stops = np.arange(len(xs), dtype=float)
    ids, q = strip(rails, stops)
    ends = {}

    def extend(t, width):
        x = np.interp(t, stops, xs)+width
        t = np.interp(x, xs, stops)
        nearest = round(t)
        if 0 < (xs[nearest]-x)*np.sign(width) < 8:
            t = nearest
        return round(t, 5)

    for run in flights:
        for code, p in run.items():
            if code < (193 if level in (0, 5) else 192):
                continue
            footprint = sh.convex_hull(sh.multipoints(p.reshape(-1, 3)[:, [0, 2]]))
            pts, j = sh.get_coordinates(sh.intersection(footprint, plan(q)), return_index=True)
            u = (weights(q[j], pts)*(ids[j] % len(xs))).sum(1)
            ends.setdefault(code, []).extend(u)
    bounds = [[extend(min(a), -1.6), extend(max(a), 1.6)] for a in ends.values()]
    low, high = np.array(bounds).T
    t = np.unique(np.r_[low, high, stops])
    inside = ((t[:-1, None] >= low) & (t[1:, None] <= high)).any(1)
    # Remove only intermediate points within 1 mm of both chords.
    path = [interpolate(t, r) for r in rails]
    x = path[0][:, 0]
    keep = np.ones(len(t), bool)
    for j in range(1, len(t)-1):
        if inside[j-1] == inside[j]:
            f = (x[j]-x[j-1])/(x[j+1]-x[j-1])
            keep[j] = max(np.linalg.norm((1-f)*r[j-1]+f*r[j+1]-r[j]) for r in path) >= 1
    return t[keep], np.r_[inside, False][keep]


def heights(level, run, dense, rails, t, slots):
    # Extract the four top triangles emitted by flight(), then add
    # the two top bevel triangles omitted from the distant drawing.
    start = 8 if dense else 0
    top = [p[start:start+4] for p in run.values()]
    if dense:
        top.extend(p[:2] for p in run.values())
    p = np.vstack(top)
    assert (normal(p)[:, 1] > 0).all()
    p[p[:, :, 0].mean(1) < 0, :, 0] *= -1
    if level not in (0, 5):
        centre = run[192][start:start+4]
        if dense:
            centre = np.vstack([centre, run[192][:2]])
        p = np.vstack([p, centre*[-1, 1, 1]])
    n = len(t)
    ids, q = strip(rails, t)
    a, h, area, j = samples(p, q, ids, 2*n)
    assert slots[j % (n-1)].all()
    # Minimise area-weighted clearance, leaving timber above the seat.
    x = interpolate(t, rails[0])[:, 0]
    cross = np.c_[-np.eye(n), np.eye(n)]
    slope = np.kron(np.eye(2), (np.eye(n, k=1)-np.eye(n))[:-1])
    step = np.tile(np.diff(x)*.31, 2)
    cost = np.einsum('ij,i->j', a, area)
    limits = np.r_[-h, np.full(n, -1), np.full(n, 49), step, step]
    w = solve(cost/cost.sum()+1e-6, np.vstack([-a, cross, -cross, slope, -slope]),
              limits, [(7, 52)]*n+[(2, 44)]*n).reshape(2, n)
    ends = slots | np.r_[False, slots[:-1]]
    for line in w:
        line[~ends] = np.interp(x[~ends], x[ends], line[ends])
    result = np.rint((w+.023)*100).astype(int)
    assert np.min(a @ result.ravel()/100-h) > 0
    return result


def build(level, data, stops, compact):
    depth = [72, 62, 89, 89, 89, 89][level]
    fractions, arch = corner(level, data, stops, depth)
    offsets = np.rint((np.asarray(data['lower']['radius'])*1000-data['r']*1000)*100).astype(int)
    y = np.asarray(data['lower']['low'])*1000
    last = 11 if level == 5 else 12
    rails = []
    for j, d in [(3, depth), (2, 16)]:
        r = data['r']*1000 + offsets*.01 - d
        if j == 3:
            r[:last] -= 89-depth
        q = np.c_[r*stops*K, y, r]
        rails.append(np.vstack([q[:last+1], q[last]+(q[-1]-q[last])*fractions[j]*1e-6]))
    flights = [{int(c): np.asarray(p)*1000 for c, p in data[k]['flights'].items()} for k in ('near', 'far')]
    t, mask = slots(level, flights, rails)
    near, far = [heights(level, run, not i, rails, t, mask) for i, run in enumerate(flights)]
    ticks = np.rint(t*1e5).astype(int)
    if compact:
        ticks, far = np.diff(ticks, prepend=0), near-far
    table = np.vstack([np.where(mask, ticks, -ticks), near, far]).T.tolist()
    return [offsets.tolist(), depth, fractions, arch, table, data['upper']['light'], data['lower']['light']]


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--emit', action='store_true')
    parser.add_argument('--absolute', action='store_true')
    args = parser.parse_args()
    source = json.loads(subprocess.check_output(['node', HERE/'rebate-stock.mjs']))
    stops = np.asarray(source['stations'])
    out = [build(i, row, stops, not args.absolute) for i, row in enumerate(source['levels'])]
    if args.emit:
        print('[\n'+',\n'.join('  '+json.dumps(r, separators=(',', ':')) for r in out)+'\n]')
    else:
        assert out == json.loads((HERE.parent/'src/eave-rebates.json').read_text()), 'Fascia controls changed'
        print('Verified', len(out), 'eaves and', sum(len(row[4]) for row in out), 'paired stations')
