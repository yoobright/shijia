"""Inspect the installed meshes, including the two rotated adjacent faces."""

from eave_stock import R, Y, C, bounds, bb, data, rot, hip, first, mm, mesh, pieces, ROOT, np, json
from itertools import combinations
from collections import Counter, defaultdict
from shapely.geometry import Polygon
from shapely.ops import unary_union
import sys

tables = json.loads((ROOT / "src/eave-stock.json").read_text())[1:]


def read_layer(loaded, hi, layer):
    l = next(iter(layer.values()))["level"]
    info = {int(i): spec for i, spec in layer.items()}
    stock = {}
    solids = {}

    def add(name, t, original=False):
        t = hip(t, l)
        s, st = mm(t)
        if not original:
            assert st == "ok", (name, st)
            assert s.volume() > 5000, name
        if s is not None:
            solids[name] = (t, s)

    extra = {2: [216, 240, 212, 249], 5: [565, 589, 598]}.get(l, [])
    for sid in [*range(first[l], first[l] + 5), *extra]:
        g = loaded[sid]
        assert {k % 8 for k in g["rotations"]} == set(range(8)), sid
        if sid not in info:
            for k, ix, t in pieces(sid, g):
                add(k + "*", t, True)
            continue
        spec = info[sid]
        a = spec["near" if hi else "far"]
        original = a[0] - sum(a[2::2])
        if original:
            for k, ix, t in pieces(sid, {**g, "ix": g["ix"][: original * 3]}):
                add(k + "*", t, True)
        t = mesh(g)
        pos = original
        for key, p in sorted(spec["stock"].items(), key=lambda x: int(x[0])):
            end = pos + len(p[-1]) // 3
            n = f"{sid}:{key}"
            add(n, t[pos:end])
            pos = end
        if sid == 586 and not hi:
            add("586:0*", t[pos:], True)
            assert len(t) - pos == 384
            pos = len(t)
        assert len(t) == pos, sid
    return l, solids


def rotated(solids, l, step):
    extra = {}
    for n, (t, s) in solids.items():
        name = n + ("N" if step < 0 else "P")
        q = rot(t + [0, R[l] / C, 0], np.pi / 4 * step) - [0, R[l] / C, 0]
        a = s.translate([0, R[l] / C, 0]).rotate([0, 0, 45 * step]).translate([0, -R[l] / C, 0])
        extra[name] = q, a
    return extra


def overlaps(solids, l):
    base = list(solids)
    all_parts = {**solids, **rotated(solids, l, 1), **rotated(solids, l, -1)}
    names = list(all_parts)
    pos = np.array([bounds(t) for t, s in all_parts.values()])
    low = pos[:, 0]
    high = pos[:, 1]
    out = []
    for i, k in enumerate(base):
        if "*" in k:
            continue
        ix = np.where((np.minimum(high, high[i]) - np.maximum(low, low[i]) > 0.001).all(1))[0]
        for j in ix:
            n = names[j]
            if i == j or j < i and "*" not in n:
                continue
            r = all_parts[k][1] ^ all_parts[n][1]
            if r.volume() > 0.2:
                out.append((r.volume(), k, n, bb(np.array(r.bounding_box()))))
    return sorted(out, reverse=True)


def dep(t):
    a, b, c = t.transpose(1, 0, 2)
    n = -np.cross(b - a, c - a)
    return n[:, 2] / 2, np.ptp(t[:, :, 2], axis=1) < 0.01


def bed(p, q, covered=None):
    av, u = dep(p)
    bv, v = dep(q)
    limit = 1 if covered is None else 0.001
    top = av > limit
    bottom = bv < -limit
    flat = sloped = 0
    for r, f in zip(p[top], u[top]):
        sel = bottom & (np.minimum(r.max(0), q.max(1)) + 0.02 > np.maximum(r.min(0), q.min(1))).all(1)
        for b, g in zip(q[sel], v[sel]):
            uv = Polygon(r[:, :2]).intersection(Polygon(b[:, :2]))
            if uv.area < 0.01:
                continue
            c = np.array([*uv.centroid.coords[0], 1.0])

            def coeff(t):
                return np.linalg.solve(np.hstack([t[:, :2], np.ones((3, 1))]), t[:, 2])

            delta = coeff(r) - coeff(b)
            if covered is not None:
                # Resolve thin patches by the gap at each corner of the
                # clipped polygon rather than a low-precision slope.
                normal_a = -np.cross(r[1] - r[0], r[2] - r[0])
                normal_b = -np.cross(b[1] - b[0], b[2] - b[0])
                if normal_a[2] / np.linalg.norm(normal_a) < 0.62:
                    continue
                if normal_a @ normal_b > -0.98 * np.linalg.norm(normal_a) * np.linalg.norm(normal_b):
                    continue
                gap = np.array(uv.exterior.coords) @ delta[:2] + delta[2]
                contact = max(abs(gap)) < 0.025
            else:
                contact = np.linalg.norm(delta[:2]) < 0.001 and abs(c @ delta) < 0.04
            if contact:
                if covered is not None:
                    covered.append(uv)
                if f and g:
                    flat += uv.area
                else:
                    sloped += uv.area
    return flat, sloped


def validate(level, solids, hi):
    # Areas are projected onto a horizontal plane, in square millimetres.
    # Check the actual transformed floats, not just nominal station data.
    p = {**solids, **rotated(solids, level, -1)}
    count = 0
    for k, (t, m) in solids.items():
        if "*" in k:
            continue
        # The two boards at the second floor are separated by the breast beam.
        assert len(m.decompose()) == (2 if k == "216:12" else 1), k

    def seat(a, b, level=0, rake=0):
        nonlocal count
        x, y = bed(p[a][0], p[b][0])
        assert x >= level and y >= rake, (a, b, x, y, level, rake)
        count += 1

    if level == 2:
        for shift in (0, 1):
            a = lambda k: f"233:{k+944*shift}"
            b = lambda k: f"234:{k+120*shift}"
            seat(b(44), a(670), 0, 41850)
            seat(a(670), b(60), 0, 46650)
            seat(b(60), a(712), 33700, 6450)
            seat(a(712), a(928), 46600)
            for j in (778, 820, 862):
                seat(b(76), a(j), 32600)
                seat(a(j), "237:0*", 0, 48000)
            h = lambda k: f"235:{k+508*shift}"
            v = lambda k: f"236:{k+122*shift}"
            seat(h(296), h(362), 49200)
            seat(h(530), h(362), 3910)
            seat(h(362), h(406), 31750)
            seat(h(406), v(166), 34040)
            seat(h(362), v(166), 7200, 68200)
            seat(h(596), "236:60", 38000 if shift else 6600)
            seat(v(132), "236:44", 36100 if shift else 6600)
        # The short vertical return steps back onto the lower shelf.
        # Its two contact patches have overlapping horizontal projections.
        # Record the area of the union, not their sum, as the footprint.
        board = "235:148*" if hi else "235:132*"
        earth = "212:12*"
        footprints = []
        flat, rake = bed(p[board][0], p[earth][0], footprints)
        net = unary_union(footprints).area
        assert abs(flat - 21312.4) < 3 and abs(flat + rake - 69831.3) < 4, (flat, rake)
        assert abs(net - 65639.5) < 4, net
        for a, b in combinations((board, earth, "236:120*"), 2):
            vol = (p[a][1] ^ p[b][1]).volume()
            assert vol < 100, (a, b, vol)
        print("Earth return, flat and net horizontal projection", round(flat, 1), round(net, 1))
        seat("236:132", "236:254", 49400)
        seat("235:596", "235:1104", 54800)
        seat("240:0", "216:12", 1819000)
        seat("216:12", "249:0*" if hi else "249:1480*", 0, 29300)
    else:
        for shift in (0, 1):
            for j in (440, 482, 524):
                n = f"582:{j+606*shift}"
                seat(f"583:{52*shift}", n, 31900)
                seat(n, "586:0*", 0, 47200)
            cap = f"584:{382+236*shift}"
            rail = "586:0*" + ("N" if shift else "")
            seat(f"584:{310+236*shift}", cap, 45450)
            seat(f"584:{346+236*shift}", cap, 32750)
            seat("584:102", cap, 4690)
            seat(cap, rail, 0, 185700 if shift else 187180)
            seat(rail, "598:0", 0, 29500)
            seat(f"584:{230+236*shift}", f"585:{82+124*shift}", 26800)
            seat(f"585:{102+124*shift}", f"585:{82+124*shift}", 39600)

            # Both top blocks sit on the horizontal arm. The short
            # bevelled shoulder spans the lap without filling the side gap.
            arm, lip, shoulder = f"585:{102+124*shift}", f"585:{82+124*shift}", f"584:{900+shift}"
            seats = [f"584:{n+236*shift}" for n in (310, 346)]
            seat(arm, seats[0], 31200)
            seat(arm, seats[1], 31200)
            seat(arm, shoulder, 17300)
            seat(lip, shoulder, 50080)
            seat(shoulder, cap, 72430)

            def along(part):
                a = p[part][0].reshape(-1, 3)
                return rot(a * ([-1, 1, 1] if shift else [1, 1, 1]), -np.pi / 8)

            a = along(lip)
            edge = a[np.abs(a[:, 1] - 1068) < 0.03]
            assert len(edge) > 0 and abs(np.ptp(edge[:, 0]) - np.sqrt(2) * 172.3) < 0.08
            assert np.max(np.abs(bounds(edge)[:, 2] - [713, 747])) < 0.03
            # The terminal, intermediate bevels and start of the flat
            # run across the full lip. Its seat continues under the shoulder.
            for d, h in ((956, 827), (864, 918), (816, 980.8)):
                line = a[(abs(a[:, 1] - d) < 0.03) & (abs(a[:, 2] - h) < 0.03)]
                assert len(line) > 0 and abs(np.ptp(line[:, 0]) - np.sqrt(2) * 172.3) < 0.08
            q = along(shoulder)
            assert np.max(np.abs(bounds(q)[:, 2] - [980.8, 1097])) < 0.03
            assert np.max(np.abs(bounds(q)[:, 1] - [582, 818])) < 0.03
            assert max(along(seats[1])[:, 0]) < min(q[:, 0]) - 42
            assert max(q[:, 0]) < min(along(seats[0])[:, 0]) - 124
            assert abs(max(along(arm)[:, 0]) - 752) < 0.035
        seat("585:102", "585:226", 37350)
        seat("583:104", "582:1374", 19100)
        seat("582:1374", "583:116", 0, 18800)
        seat("582:1684", "583:168", 26800)
        seat("583:168", "582:1832", 35700, 7850)
        seat("582:1832", "583:220", 47900)
        seat("583:220", "586:0*", 0, 191500)
    print("Verified interfaces", level, "near" if hi else "overview", count, flush=True)


def run(h):
    d = data(h, True)
    for layer in tables:
        l, solids = read_layer(d, h, layer)
        out = overlaps(solids, l)
        print(l, h, len(solids), len(out), "max", out[:1], flush=True)
        assert not out or out[0][0] <= 500, (l, out[:4])
        validate(l, solids, h)
        if "--report" in sys.argv:
            for v, a, b, x in out[:30]:
                print(round(v, 1), a, b, x)


if __name__ == "__main__":
    for h in (True, False):
        run(h)
