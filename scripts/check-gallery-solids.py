"""Volume checks on the two installed gallery meshes, in millimetres."""

import numpy as np
import json, subprocess
from pathlib import Path
from collections import defaultdict, Counter
from itertools import combinations
from shapely.geometry import Polygon, Point
from shapely import union_all
from manifold3d import Mesh64, Manifold, ManifoldError

root = Path(__file__).resolve().parents[1]
bases = [
    (11.249028, 16.72, 1177),
    (10.762564, 25.5, 1175),
    (10.257993, 34.21, 1191),
    (9.712381, 42.375, 877),
]


def components(t):
    at = defaultdict(list)
    for j, tr in enumerate(t):
        for p in tr:
            at[tuple(p)].append(j)
    unvisited = set(range(len(t)))
    while unvisited:
        start = min(unvisited)
        found = set()
        stack = [start]
        while stack:
            j = stack.pop()
            if j not in unvisited:
                continue
            unvisited.remove(j)
            found.add(j)
            for p in t[j]:
                stack.extend(at[tuple(p)])
        yield start, t[sorted(found)]


def local(tris, i):
    r, b, y = bases[i]
    return ((np.asarray(tris)[:, :, [0, 2, 1]] - [0, r, b]) * 1000).copy()


def split_edges(points, faces):
    # Some planar quads in the original seats meet smaller quads
    # along their straight sides. Match existing intermediate vertices
    # for the topology audit without moving any visible surface.
    edge = Counter((u, v) for a, b, c in faces for u, v in [(a, b), (b, c), (c, a)])
    extra = {}
    remaining = {e for e, n in edge.items() if edge[e[::-1]] < n}
    ends = np.unique([p for e in remaining for p in e])
    if not len(ends):
        return points, faces
    for u, v in remaining:
        a = points[u]
        d = points[v] - a
        t = (points[ends] - a) @ d / (d @ d)
        cuts = (
            (t > 1e-6)
            & (t < 1 - 1e-6)
            & (np.linalg.norm(points[ends] - a - t[:, None] * d, axis=1) < 0.006)
        )
        if cuts.any():
            extra[u, v] = list(ends[cuts][np.argsort(t[cuts])])
    out = []
    vert = points.tolist()
    for a, b, c in faces:
        loop = [a, *extra.get((a, b), []), b, *extra.get((b, c), []), c, *extra.get((c, a), [])]
        if len(loop) == 3:
            out.append(loop)
        else:
            center = len(vert)
            vert.append(points[[a, b, c]].mean(0))
            out.extend([[loop[j - 1], loop[j], center] for j in range(len(loop))])
    return np.array(vert), np.array(out, dtype="u8")


def solid(t, label):
    p, f = np.unique(t.reshape(-1, 3), axis=0, return_inverse=True)
    f = f.reshape(-1, 3)[:, ::-1].astype("u8").copy()

    def create(v, ix):
        try:
            m = Manifold(Mesh64(v, ix))
        except ManifoldError:
            return None
        return m if m.status().name == "NoError" and m.volume() > 0.1 else None

    res = create(p, f)
    if res is not None:
        return res
    res = create(*split_edges(p, f))
    if res is not None:
        return res
    raise AssertionError(f"Open or inverted solid {label} ({len(t)} triangles)")


def bottom_key(t):
    p = np.unique(t.reshape(-1, 3), axis=0)
    return tuple(map(tuple, p[p[:, 2] == p[:, 2].min()]))


def all_parts(fixture, i):
    r, b, y = bases[i]
    k = {}
    for name, faces in fixture["stock"].items():
        g = solid(local(faces, i), name)
        assert g is not None, (name, i)
        k[name] = g
    # The base of each retained block is rendered in a second material.
    # Require a real matching face including the installed y coordinate.
    caps = {}
    remainder = []
    for key, faces in fixture["rest"].items():
        if not faces:
            continue
        for j, t in components(local(faces, i)):
            name = key + ":" + str(j)
            lo = t.min((0, 1))
            hi = t.max((0, 1))
            if hi[2] < -1 or lo[2] > y + [357, 332, 347, 317][i] or lo[1] > 1700:
                continue
            if key in ("712", "713", "714", "715", "375", "386"):
                assert len(t) == 2 and len(bottom_key(t)) == 4, (name, len(t))
                label = key, bottom_key(t)
                assert label not in caps
                caps[label] = t
            else:
                remainder.append((name, t))
    for name, t in remainder:
        kbase = {"374": "375", "385": "386"}.get(name.split(":")[0], str(i + 712)), bottom_key(t)
        if len(t) in (10, 18) and kbase in caps:
            t = np.concatenate([t, caps.pop(kbase)])
        k[name] = solid(t, name)
    assert not caps, (i, len(caps))
    return k


def group(name):
    return name.startswith(
        ("37", "face", "cross", "fork", "bed", "south", "A", "B")
    ) and not name.startswith("southeast")


def select(stock, i, a):
    def keep(name):
        if i == 1:
            if group(name):
                return a
            if name.startswith(("38", "plain", "nose", "flat", "southeast")):
                return not a
        if i == 2:
            if name.startswith("cardinal"):
                return a
            if name.startswith("chamfer"):
                return not a
        return True

    return {key: g for key, g in stock.items() if keep(key)}


def examine(fixture, i):
    base = all_parts(fixture, i)
    examine_core(base, i)
    base = {k: g for k, g in base.items() if not k.startswith("core-")}
    rr = bases[i][0] * 1000
    tested = 0
    embedded = 0
    largest = 0
    for a in ([True, False] if i in [1, 2] else [True]):
        ls = select(base, i, a)
        for name, g in select(base, i, not a).items():
            if g.bounding_box()[0] < -1420:
                ls["n/" + name] = g.rotate((0, 0, -45)).translate((2**-0.5 * rr, (2**-0.5 - 1) * rr, 0))
        bb = {k: np.array(g.bounding_box()).reshape(2, 3) for k, g in ls.items()}
        for name, key in combinations(ls, 2):
            if name.startswith("n/") and key.startswith("n/"):
                continue
            thick = np.minimum(bb[name][1], bb[key][1]) - np.maximum(bb[name][0], bb[key][0])
            if min(thick) < 0.005:
                continue
            tested += 1
            t = ls[name] ^ ls[key]
            v = t.volume()
            # The reference asset uses an integral 4 mm overlap to
            # join a dou's own rectangular ears to the block. No
            # allowance across timbers, caps, or new stock.
            sid = name.split(":")[0]
            if (
                v > 500
                and sid == key.split(":")[0]
                and sid in ("221", "223", "326", "328", "374", "385", "450", "452", "570", "572")
                and abs(thick[2] - 4) < 0.01
                and v < 130000
            ):
                embedded += 1
                continue
            largest = max(largest, v)
            assert v <= 500, (i + 2, a, name, key, v, t.bounding_box())
    print(
        f"{i+2}: {tested} broad phase pairs, {embedded} integral ear joins, residual {largest:.2f} mm³"
    )


def planes(g):
    m = g.to_mesh64()
    t = np.array(m.vert_properties[:, :3])[m.tri_verts]
    flat = t[np.ptp(t[:, :, 2], axis=1) < 0.005]
    pp = defaultdict(list)
    for a, b, c in flat:
        u, v = b - a, c - a
        area = u[0] * v[1] - u[1] * v[0]
        if abs(area) > 1e-6:
            pp[round(float(a[2]), 3), area > 0].append(Polygon((a[:2], b[:2], c[:2])))
    return [(z, u, union_all(polys)) for (z, u), polys in pp.items()]


def examine_core(base, i):
    rr = bases[i][0] * 1000
    rim = rr - [4838.084, 4562.863, 4128.305, 3913.44][i]
    core = {k: g.translate((0, rr, 0)) for k, g in base.items() if k.startswith("core-")}
    ls = core.copy()
    for j in range(8):
        for k, g in select(base, i, j % 2 == 0).items():
            # The independent underfloor braces terminate below the joists.
            # Their feet and heads are checked in frame_interfaces on the
            # preceding eave. They remain in examine() for solid collisions.
            if g.bounding_box()[2] < -180 or k == "chamfer8":
                continue
            if k.startswith("core-") or g.bounding_box()[1] + rr > rim + 1300:
                continue
            ls[f"{j}/{k}"] = g.translate((0, rr, 0)).rotate((0, 0, -45 * j))
    assert len(core) == [70, 70, 66, 62][i]
    bb = {k: np.array(g.bounding_box()).reshape(2, 3) for k, g in ls.items()}
    floor = {k: planes(g) for k, g in ls.items()}
    contact = defaultdict(list)
    tested = 0
    largest = 0
    for a, b in combinations(ls, 2):
        ext = np.minimum(bb[a][1], bb[b][1]) - np.maximum(bb[a][0], bb[b][0])
        if min(ext) < -0.006:
            continue
        if a in core and min(ext) > 0.005:
            v = ls[a] ^ ls[b]
            overlap = abs(v.volume())
            tested += 1
            largest = max(largest, overlap)
            assert overlap < 100, (a, b, overlap, v.bounding_box())
        for h, u, p in floor[a]:
            for z, f, q in floor[b]:
                if f == u or abs(h - z) > 0.006:
                    continue
                join = p.intersection(q)
                if join.area > 1:
                    below, above = (a, b) if u else (b, a)
                    contact[above].append((below, h, join))

    # Induction from the eight installed inner sills: a connected
    # group of members supported only by one another cannot enter.
    sill = [210, 315, 439, 559][i]
    anchors = {
        k
        for k, b in bb.items()
        if k.split("/")[-1].startswith(f"{sill}:")
        and abs(b[0, 2] + 170) < 0.005
        and abs(b[1, 2]) < 0.005
    }
    assert len(anchors) == 8
    fixed = anchors.copy()
    while True:
        reached = {k for k, l in contact.items() if any(n in fixed and p.area > 1000 for n, h, p in l)}
        if reached <= fixed:
            break
        fixed.update(reached)
    assert fixed == set(ls), (i, fixed.symmetric_difference(ls))
    bearings = []

    # A 3 mm downward rigid trial for every ring and all the new stock
    # together. Only interference with a body outside the moving set counts.
    def descent(moving):
        blocked = 0
        for k in moving:
            for n, h, p in contact[k]:
                if n not in moving and p.area > 1000:
                    volume = (ls[k].translate((0, 0, -3)) ^ ls[n]).volume()
                    assert volume > p.area * 2.9, (i, k, n, p.area, volume)
                    blocked += 1
        assert blocked
        return blocked

    descent(set(core))
    for face in ("ring0", "ring1", "ring2", "cardinal4", "chamfer4"):
        group = {k for k in ls if k.endswith("/" + face)}
        if group:
            descent(group)
    for face in ("core-tie", "core-band", "core-bed", "core-shelf"):
        group = {k for k in core if k.startswith(face)}
        if group:
            descent(group)

    # Centre of volume and the convex hull of actual bottom contacts.
    # This is a geometric diagnostic, not a capacity or safety check.
    def bearing(k, n):
        return sum(p.area for key, h, p in contact[k] if key == n)

    margins = []
    for k, g in core.items():
        m = g.to_mesh64()
        t = np.array(m.vert_properties[:, :3])[m.tri_verts]
        w = np.linalg.det(t)
        xy = (w @ t[:, :, :2].sum(1)) / (4 * w.sum())
        hull = union_all([j for n, z, j in contact[k] if j.area > 1000]).convex_hull
        assert hull.contains(Point(xy)), (i, k, xy)
        margins.append(hull.boundary.distance(Point(xy)))
        if k.startswith(
            ("core-side", "core-oblique", "core-brace", "core-cross", "core-east", "core-south")
        ):
            assert len({n for n, h, p in contact[k] if p.area > 10000}) >= 2, (i, k)
    for k in ("core-cross0", "core-cross1", "core-east"):
        assert bearing("core-south", k) > 38760
        for n in ("core-main0", "core-main1"):
            assert bearing(k, n) > 20670
    assert min(margins) > 14
    # Sweep through each change of section. Each main is one
    # continuous beam. In particular the bottom notch on five is
    # local to the rear arm and both shoulders remain intact.
    sections = []
    for name in ("core-main0", "core-main1"):
        beam = ls[name].rotate((90, 0, 0))
        levels = np.unique(beam.to_mesh64().vert_properties[:, 2])
        minimum = float("inf")
        for lo, hi in zip(levels, levels[1:]):
            if hi - lo < 0.03:
                continue
            for z in (lo + 0.01, (lo + hi) / 2, hi - 0.01):
                face = beam.slice(z)
                assert len(face.decompose()) == 1, (i + 2, name, z)
                minimum = min(minimum, face.area())
        assert minimum > (121950 if i == 3 else 206320), (i, name, minimum)
        sections.append(round(minimum))
    for j in range(4):
        root = "core-chord" + str(j)
        seat = "core-cushion" + str(j)
        beam = "core-main" + str(j % 2)
        face = 0 if j < 2 else 4
        assert len({n for n, h, p in contact[root] if n in anchors and p.area > 19000}) == 2
        assert bearing(seat, root) > 570000
        # Both the short diagonal and the inner stack must stop the
        # girder. A mating vertical cheek does not count.
        inner = bearing(beam, f"core-tie{face}b0p0") if i < 3 else bearing(beam, f"core-shelf{face}")
        width = [6895.61, 6895.61, 6895.61, 6205.70][i]
        assert abs(bb[beam][0, 1] + width) < 0.01 and abs(bb[beam][1, 1] - width) < 0.01
        assert len(ls[beam].decompose()) == 1
        assert bearing(beam, seat) > 101000 and inner > 53000
        bearings.append([round(bearing(beam, seat)), round(inner)])
    print(
        f"{i+2}: {len(core)} inner members, {tested} pairs, max {largest:.2f} mm³, min margin {min(margins):.2f} mm, four ends {bearings}, net sections {sections}"
    )


def run(hi):
    print("detail" if hi else "overview")
    data = json.loads(
        subprocess.check_output(
            ["node", str(root / "scripts/check-gallery-caps.mjs"), "--stock"]
            + (["--detail"] if hi else [])
        )
    )
    for i, f in enumerate(data):
        examine(f, i)


if __name__ == "__main__":
    run(True)
    run(False)
