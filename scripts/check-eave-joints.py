"""Inspect the installed meshes, including the two rotated adjacent faces."""

from eave_stock import (
    HIP_RAFTERS,
    COURSE_RAFTERS,
    R,
    C,
    bounds,
    bb,
    data,
    rot,
    hip,
    first,
    mm,
    mesh,
    pieces,
    ROOT,
    np,
    json,
)
from itertools import combinations
from shapely.geometry import Polygon, box
from shapely.ops import unary_union
import sys

tables = json.loads((ROOT / "src/eave-stock.json").read_text())[1:]


def read_layer(loaded, hi, layer):
    l = next(iter(layer.values()))["level"]
    info = {int(i): spec for i, spec in layer.items()}
    solids = {}

    def add(name, t, original=False):
        t = hip(t, l)
        if name.startswith("118:") and (t[:, :, 2].max() < 0 or t[:, :, 2].min() > 3250):
            return
        s, st = mm(t)
        if not original:
            assert st == "ok", (name, st)
            assert s.volume() > 5000, name
        if s is not None:
            assert name not in solids, name
            solids[name] = (t, s)

    extra = {2: [216, 240, 212, 249], 5: [565, 589, 598]}.get(l, [])
    if l in HIP_RAFTERS:
        extra.append(HIP_RAFTERS[l][0])
    if l == 1:
        info[118] = next(item["118"] for item in tables if "118" in item)
    extra.extend({0: [118], 1: [118, 163], 3: [317, 321, 345], 4: [445, 463, 466]}.get(l, []))
    if 1 <= l <= 4:
        a = (210, 315, 439, 559)[l - 1]
        extra.extend((a - 1, a, a + 1))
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
        if sid == 598:
            # The axial round shaft was part of the retained GLB stock,
            # ahead of the re-cut child hip. Its cap uses material 38.
            original -= 154 if hi else 88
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
        assert len(t) == pos, sid
    if 1 <= l <= 4:
        from sill_frame import levels, soffits

        a, r, y, *_ = levels[l - 1]
        g = soffits()[l - 1]
        t = g["throat"]
        add(f"{a}:316", t[t[:, :, 2].max(1) < y + 0.05])
        if l == 3:
            t = g["cardinal"]
            add("439:404", t[t[:, :, 2].min(1) < y - 1500])
    return l, solids


def rotated(solids, l, step):
    extra = {}
    for n, (t, s) in solids.items():
        name = n + ("N" if step < 0 else "P")
        q = rot(t + [0, R[l] / C, 0], np.pi / 4 * step) - [0, R[l] / C, 0]
        a = s.translate([0, R[l] / C, 0]).rotate([0, 0, 45 * step]).translate([0, -R[l] / C, 0])
        extra[name] = q, a
    return extra


def core(solid, margin=0.012):
    # The stock is snapped to 0.01 mm then installed in float32. Very
    # thin films can cover hundreds of square centimetres. Reject a
    # connected bite that survives displacements along all six axes,
    # even where the volume alone is below the 500 mm³ guard.
    lo, hi = np.array(solid.bounding_box()).reshape(2, 3)
    if (hi - lo).min() <= margin * 2:
        return 0.0
    t = solid
    for shift in np.eye(3) * margin:
        for sign in (1, -1):
            t = t ^ solid.translate(shift * sign)
            if t.is_empty():
                return 0.0
    return t.volume()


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
                v = core(r)
                assert v < 0.001, ("Continuous overlap", l, k, n, r.volume(), v, r.bounding_box())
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
    if not top.any() or not bottom.any():
        return flat, sloped
    # Cull triangle pairs before clipping in plan. At the long purlins
    # a single pair of bounding boxes spans many rafter beds.
    qlo, qhi = q.min(1), q.max(1)
    q0, q1 = qlo[bottom].min(0), qhi[bottom].max(0)
    top &= (np.minimum(p.max(1), q1) + 0.02 > np.maximum(p.min(1), q0)).all(1)
    for r, f in zip(p[top], u[top]):
        sel = bottom & (np.minimum(r.max(0), qhi) + 0.02 > np.maximum(r.min(0), qlo)).all(1)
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


def bilateral_seat(p, base, top, width, start, end, minimum, drift):
    patches = []
    for name in (top, top + "N"):
        bed(p[base][0], p[name][0], patches)
    contact = unary_union(patches)
    sides = [contact.intersection(box(i, start, i + width, end)).area for i in (-width, 0)]
    assert min(sides) > minimum and abs(sides[0] - sides[1]) < drift, (base, sides)
    print("Left and right beds", base, np.round(sides, 1))


def post_foot(p, sid, n):
    # A low return abuts the post sideways. Rotate its true contact
    # onto the horizontal test plane, and check the broad bottom too.
    def side(k):
        mesh = rot(p[f"{sid}:{n+k}"][0], -np.pi / 8)
        return mesh[:, :, [1, 2, 0]]
    stem = side(44)
    for k in (12, 28):
        wing = side(k)
        flat, _ = bed(wing, stem) if k == 12 else bed(stem, wing)
        assert flat >= 326 * 120.5 * .999, (sid, n+k, flat)
        v = wing[:, :, [2, 0, 1]]
        area, horizontal = dep(v)
        assert -area[horizontal & (abs(v[:, 0, 2]) < .01)].sum() > 148000


def skew_ears(name, body, bed_z):
    # Slice through the full 72.5 mm ears, clear of the 30 mm collar.
    # A generous total seat area can conceal one pair of vanishing
    # cheeks. Require all four and compare areas in the same section.
    for z in (bed_z + 8, bed_z + 36, bed_z + 64):
        pieces = body.slice(z).decompose()
        assert len(pieces) == 4, (name, z, len(pieces))
        areas = [part.area() for part in pieces]
        assert min(areas) > 3100 and min(areas) > .99 * max(areas), (name, z, areas)
        for part in pieces:
            shell, = part.to_polygons()
            width = Polygon(shell).minimum_rotated_rectangle.minimum_clearance
            assert width > 37, (name, z, width)


def outer_bays(level, p, seat):
    # All thresholds below are projected contact areas in mm². They
    # flag a missing seat or veneer-thin contact, not a load rating.
    def pair(sid, a, b, area=15000):
        seat(f"{sid}:{a}", f"{sid}:{b}", area)

    def crossing(sid, courses):
        for a, b, c in courses:
            pair(sid, a, b, 18000)
            pair(sid, b, c, 16000)

    upper = f"{first[level]+4}:0"
    beam = f"{HIP_RAFTERS[level][0]}:0"
    for end in ("", "N"):
        seat(upper + end, beam, 29000)
    if level == 0:
        seat("123:0*", "121:216", 479500)
        seat("123:21859", "121:216", 13000)
        seat("123:21859N", "121:216", 13000)
        crossing(122, [(116, 224, 0), (160, 268, 44), (204, 312, 88)])
        pair(121, 396, 772, 47000)
        seat("121:772", "122:88", 32000)
        crossing(121, [(584, 960, 216)])
        for i in range(2):
            step = 376 * i
            a = lambda n: f"121:{n+step}"
            anchor = f"122:{204+108*i}"
            # The long arm must remain on top. Reversing the lap
            # leaves only ~1563 mm² below the skew block at its head.
            seat(a(352), anchor, 73000)
            seat(anchor, a(396), 44000)
            seat(a(396), a(440), 45000)
            seat(a(440), a(584), 71000)
            for n in [476, 512, 548]:
                seat(a(396), a(n), 32500)
                seat(a(n), a(584), 32000)
            seat(a(584), "123:0" + ("N" if i else ""), 0, 220000)
            a = lambda n: f"119:{n+580*i}"
            b = lambda n: f"120:{n+88*i}"
            seat(a(0), a(108), 85000)
            seat(a(108), b(0), 31000)
            seat(a(21564), a(564), 16000)
            seat("123:432", a(564), 30000)
            seat(b(44), a(564), 28000)
            seat(a(564), a(498), 35000)
            seat(a(498), "123:0", 0, 50000)
            seat(a(564), "123:21859", 47000)
            upper = f"119:{23200+i}"
            seat(a(564), upper, 407800)
            seat(a(498), upper, 7700)
            seat("123:21859", upper, 22200)
            # Check both sides of the hip, including the neighbour's bay.
            d = 636 * i
            post_foot(p, 119, 2012 + d)
            seat(f"119:{2056+d}", f"119:{2068+d}", 294 * 294 * .999)
            for n in (2398, 2440):
                pair(119, 2362 + d, n + d, 36000)
                seat(f"119:{n+d}", "123:432", 45000)
            seat(f"119:{1444+42*i}", f"120:{264+28*i}", 24000)
            seat(f"119:{21444+42*i}", f"120:{264+28*i}", 24000)
        for n in range(23100, 23115):
            seat(f"119:{n}", "123:21859", 50000)
        seat("119:1280", "120:176", 25000)
        seat("120:220", "119:1864", 27500)
        seat("119:1798", "123:0", 0, 49000)
    elif level == 1:
        post_foot(p, 156, 1888)
        seat("156:1932", "156:1944", 294 * 294 * .999)
        crossing(159, [(120, 320, 0), (148, 348, 492), (204, 404, 44), (76, 92, 292)])
        seat("158:0", "159:120", 92000)
        seat("159:0", "158:66", 35000)
        seat("158:66", "159:492", 51000)
        seat("159:492", "158:108", 35000)
        for i in range(2):
            a = lambda n: f"156:{n+944*i}"
            b = lambda n: f"157:{n+120*i}"
            seat(a(108), b(0), 30000)
            seat(a(228), b(44), 9500)
            seat(b(44), a(670), 0, 41000)
            seat(a(670), b(60), 0, 50000)
            seat(b(60), a(712), 34000, 8000)
            seat(a(712), b(76), 49000)
            seat(a(712), a(928), 19500)
            seat(a(928), a(862), 37000)
            for n in (778, 820, 862):
                seat(a(n), "160:0", 0, 49000)
            block = f"158:{726+618*i}"
            seat(f"159:{232+200*i}", block, 36000)
            seat(block, f"159:{276+200*i}", 52500)
            seat("158:174", "160:0" + ("N" if i else ""), 0, 27300)
        seat("157:328", "156:2486", 0, 32000)
        seat("156:2486", "157:344", 0, 42000)
        seat("157:344", "156:2552", 23000, 6500)
        seat("156:2552", "157:360", 46000)
        seat("157:360", "160:0", 0, 160000)
    elif level == 3:
        crossing(341, [(60, 210, 0), (88, 238, 444), (116, 266, 540), (144, 294, 540)])
        seat("342:25000", "342:0", 1680000)
        seat("342:25000", "342:25000N", 32000)
        crossing(339, [(264, 292, 1324)])
        for i in range(2):
            a = lambda n: f"340:{n+496*i}"
            seat(a(580), f"340:{25001+i}", 32000)
            seat(f"340:{25001+i}", "342:25000" + ("N" if i else ""), 38000)
            seat(a(580), a(624), 34000)
            seat(a(580), a(694), 24500)
            for n in (624, 694):
                seat(a(n), "342:25000" + ("N" if i else ""), 0, 50000)
            rail = "342:8386" + ("N" if i else "")
            for n in (430, 472):
                seat(a(n), rail, 36000)
            tip = f"338:{758+774*i}"
            wedge = ("342:456", "342:30457")[i]
            seat("342:432", wedge, 22000)
            seat(wedge, tip, 22000)
            arm = f"339:{264+28*i}"
            seat(f"338:{1832+i*42}", arm, 30000)
            seat(arm, f"338:{2378+i*66}", 30000)
            seat(arm, f"338:{23006+i}", 20000)
        for n in [458, 500, 1232, 1274, 2062, 2104, 2378, 2444]:
            seat(f"338:{n}", "342:8386", 36000)
        for n in range(23003, 23008):
            seat(f"338:{n}", "342:8414", 36000)
        for i, n in enumerate((758, 1532, 2362)):
            seat(f"338:{n}", "342:8394", 19500)
            seat("342:8386", f"338:{n}", 19500)
            seat("342:8394", f"338:{23000+i}", 19500)
            seat(f"339:{44+88*i}", f"338:{n}", 26000)
            seat(f"338:{n-66}", "342:25000", 0, 46500)
        seat("342:8386", "341:44", 10400)
        seat("341:44", "342:8394", 10400)
        seat("341:540", "340:174", 29500)
        seat("340:174", "341:44", 17000)
        seat("341:44", "317:0", 31100)
        seat("317:0", "354:0", 0, 41000)
        # The projecting strip is halved at the mitre. Measure the
        # footprint on each side of the supporting roll, not the portion
        # attributed to each instance in the draw list.
        bilateral_seat(p, "341:44", "342:25000", 81, 1089, 1550, 13700, 630)
    elif level == 4:
        crossing(461, [(116, 356, 0), (144, 384, 536), (172, 412, 28), (192, 432, 28)])
        seat("461:0", "460:24000", 33000)
        seat("460:24000", "461:144", 52000)
        seat("461:536", "460:24001", 33000)
        seat("460:24001", "461:172", 54000)
        seat("461:28", "460:174", 35000)
        seat("460:174", "460:146", 34500)
        seat("463:0", "463:0N", 22500)
        bilateral_seat(p, "460:146", "463:0", 103, 670, 1070, 19000, 12)
        seat("463:0", "462:0", 0, 1150000)
        for i in range(2):
            a = lambda n: f"460:{n+396*i}"
            b = lambda n: f"461:{n+i*240}"
            side = "N" if i else ""
            seat(b(144), b(56), 41000)
            # Check the two oblique seats in both handed frames, after
            # the angled cuts. The upper blade meets a different pair
            # of bearings from those of the lower arm.
            seat(b(116), a(282), 47000)
            seat(a(282), b(144), 68000)
            seat(a(282), b(56), 9000)
            seat(b(144), a(390), 46500)
            seat(a(390), b(172), 31000)
            # The blade remains full width on the 178 mm bearing.
            # Check both cheek cuts in the installed octant, including the
            # flat part, the start of the taper and both terminal arrises.
            blade = rot(p[b(172)][0].reshape(-1, 3), -(1 if i else 7) * np.pi / 8)
            end = 1365 * np.sqrt(2)
            for length, z, width in (
                (1424.015, 940, 178),
                (end - 450, 936.66, 178),
                (end, 910, 90),
                (end, 930, 90),
            ):
                x, y, h = blade.T
                edge = y[(abs(x - length) < .04) & (abs(h - z) < .04)]
                assert len(edge) and max(abs(edge.min() + width/2), abs(edge.max() - width/2)) < .04

            seat(a(390), b(192), 55000)
            for n, bed_z in [(282, 575), (390, 940)]:
                skew_ears(a(n), p[a(n)][1], bed_z)
            # The small patch on the diagonal is not the sole seat.
            # Preserve the broad transverse contact and the small return.
            seat(b(56), a(218), 30500)
            seat(b(144), a(218), 700)
            seat(a(218), b(172), 9000)
            # The two plain blocks run on the opposite side of the hip.
            other = lambda n: f"461:{n+240*(1-i)}"
            seat(other(116), a(326), 31000)
            seat(a(326), other(144), 42000)
            seat(other(144), a(434), 31000)
            seat(a(434), other(172), 45000)
            seat(a(218), b(268), 35500)
            seat(b(268), b(172), 41000)
            seat(b(192), b(172), 41000)
            for n in (542, 578):
                seat(b(268), a(n), 30500)
                seat(a(n), "462:12102" + side, 31500)
            for n in (470, 506):
                seat(b(192), a(n), 30500)
                seat(a(n), "463:0" + side, 0, 32500)
            seat(b(192), f"460:{25001+i}", 32000)
            seat(f"460:{25001+i}", "463:0" + side, 40000)
            # The new lower wing passes beneath the other half. Each
            # strip has a horizontal and a raked bed over the centre.
            seat("460:146", "463:0" + side, 4500, 4500)
            # The short first jump stops at the side of the hip.
            sign = 1 if i else -1
            assert abs(min(p[b(56)][0][:, :, 0].flatten() * sign) - 89) < 0.04
            assert abs(min(p[b(268)][0][:, :, 0].flatten() * sign) - 95) < 0.04
            assert min(p[b(192)][0][:, :, 0].flatten() * sign) < -600
        for n in (568, 610, 1370, 1412, 2226, 2268):
            seat(f"458:{n}", "462:12102", 36000)
        for n in (652, 694, 736, 1454, 1496, 1538, 2310, 2352, 2394):
            seat(f"458:{n}", "463:0", 0, 33000)
        for n in range(24100, 24107):
            seat(f"458:{n}", "462:12354", 36000)
        for n in (84, 188, 312):
            seat("462:12354", f"466:{n}", 13000)
        for i, n in enumerate((348, 524, 736)):
            seat(f"459:{88*i}", f"458:{24000+i*3}", 9000)
            seat(f"458:{24002+i*3}", f"459:{n}", 14000)
            seat(f"459:{44+88*i if i<2 else 276}", f"459:{n}", 26500)
        seat("462:432", "445:12", 57600)
        assert not any(k in p for k in ("459:220", "459:248"))


def second_hip(p):
    # The uncut diagonal switches ends of the index buffer on simplification.
    # Identify it by the full span across the course in the face frame.
    diagonal = [k for k, (t, _) in p.items() if k.startswith("249:") and k.endswith("*")
                and np.ptp(rot(t, -np.pi / 8)[:, :, 0]) > 1620]
    assert len(diagonal) == 1, diagonal
    return diagonal[0]


def in_wall(p):
    from shapely.affinity import rotate
    from shapely.geometry import box
    from eave_stock import T

    # The wall now has cut-outs around the gallery posts. Count only
    # opposing contact inside the old strip, never the rest of a post.
    window = rotate(box(-2 * R[2] * T - 1000, -154, 1000, 52), 22.5, origin=(0, 0))
    bottom = []
    top = []
    for n in ("216:12", "315:0", "315:0P", "315:76", "315:152"):
        bed(p["240:0"][0], p[n][0], bottom)
        bed(p[n][0], p[second_hip(p)][0], top)
    seat = unary_union(bottom).intersection(window).area
    bearing = unary_union(top).intersection(window).area
    assert seat >= 1819000 and bearing >= 29300, (seat, bearing)
    print("Net wall strip", round(seat), round(bearing))


def frame_interfaces(l, solids, loaded, samples):
    from sill_frame import levels

    if not 1 <= l <= 4:
        return {}
    a = levels[l - 1][0]
    b = (221, 326, 450, 570)[l - 1]
    lower = (163, 240, 345, 466)[l - 1]
    doc = {**solids, **rotated(solids, l, 1), **rotated(solids, l, -1)}
    incoming = {k: hip(t, l) for k, t in samples.items()}
    outgoing = {}
    count = 0

    def seat(x, y, minimum):
        nonlocal count
        f, r = bed(doc[x][0], doc[y][0])
        assert f >= minimum, (l, x, y, round(f), minimum)
        count += 1
        return f

    def top(n, names, minimum):
        nonlocal count
        q = doc[n][0]
        lo, hi = bounds(q)
        areas = []
        for k in names:
            m = incoming[k]
            faces = m[((m.max(1) + 0.05 > lo) & (m.min(1) < hi + 0.05)).all(1)]
            f, r = bed(q, faces)
            assert f >= minimum, (l, n, k, round(f), minimum)
            areas.append(f)
            count += 1
        outgoing[n] = min(areas)

    # Check each end of each tie. A plan aligned by depth but stopped
    # against the cylindrical side of a post yields zero here.
    feet = []
    for sid, k, u, v in (
        (a, 352, "228", "228P"),
        (a + 1, 0, "0P", "152"),
        (a + 1, 20, "152", "76"),
        (a + 1, 40, "76", "0"),
    ):
        for post in (u, v):
            shaft, tie = f"{a}:{post}", f"{sid}:{k}"
            flat = seat(shaft, tie, 23000)
            # The old edge chamfer is sixteen mm. Check the flat and
            # the total projected footprint of the two bevels separately.
            regions = []
            bed(doc[shaft][0], doc[tie][0], regions)
            net = unary_union(regions).area
            assert net >= 28000, (l, shaft, tie, flat, net)
            feet.append(net)
        seat(f"{sid}:{k}", f"{a}:{372 if sid==a else 316}", 220000)
    # Four physical shafts, with the opposite face at the hip included.
    for n in (0, 76, 152, 228):
        post = f"{a}:{n}"
        if n == 228:
            # On 4 the inner bed is the second connected solid. Seek
            # the common face, independently of indexing in the GLB.
            first = max(
                (name for name in solids if name.startswith(f"{lower}:") and name.endswith("*")),
                key=lambda k: bed(doc[k][0], doc[post][0])[0],
            )
        else:
            first = f"{lower}:0"
        seat(first, post, 86000)
        if n in (0, 228):
            seat(first + "N", post, 86000)
        seat(post, f"{a}:{372 if n==228 else 316}", 45000)

    # The bottoms of these three blocks are separate puzuoUnder
    # triangles. Match each one to the four corners of its actual shaft.
    from eave_stock import Y

    datum = levels[l - 1][2]
    tiles = mesh(loaded[711 + l])
    pads = tiles[(abs(tiles[:, :, 2] - datum) < 0.02).all(axis=1)]
    assert len(pads) == 6
    for batch in (b, b + 2):
        faces = mesh(loaded[batch])
        floor = faces[abs(faces[:, :, 2] - datum) < 0.02]
        for n in (0, 1) if batch == b else (2,):
            pair = pads[2 * n : 2 * n + 2]
            for point in pair.reshape(-1, 3):
                assert np.min(np.linalg.norm(floor - point, axis=1)) < 0.025, (batch, n, point)
            key = f"dou-{n}"
            incoming[key] = hip(pair, l)
            if batch == b:
                top(f"{a}:316", [key], 125000)
            else:
                # Both plates share the hip block. Check the union, not
                # two half-laps each credited with the whole plan.
                from shapely.geometry import Point

                pads_hit = []
                first = f"{a}:316"
                for stem in (first, first + "N"):
                    area, _ = bed(doc[stem][0], incoming[key], pads_hit)
                    # Most of the foot necessarily bears on the upper leaf.
                    # Two small tips touch the lower leaf outside the crossing.
                    assert area > (77000 if stem.endswith("N") else 450), (l, stem, area)
                    count += 1
                net = unary_union(pads_hit)
                q = Point(hip(pair.reshape(-1, 3).mean(0), l)[:2])
                print("Hip foot", l, round(net.area), round(net.boundary.distance(q), 2), flush=True)
                assert abs(net.area - 279.6**2) < 2
                assert net.buffer(0.015).contains(q) and net.buffer(0.015).boundary.distance(q) > 139.75

    top(f"{a}:372", ["crest"], 650000)
    for axis in (304, 316, 404):
        seat(f"{a}:{axis}", f"{a}:{axis}N", 162800 if axis == 316 else 34000)

    # Real contact below each relief. Do not turn a collision into an empty
    # socket, or copy a housing over a bay without that beam.
    def member(sid, index):
        return hip(next(t for key, ix, t in pieces(sid, loaded[sid]) if int(ix[0]) == index), l)

    def bearing(below, above, limit):
        nonlocal count
        low, tall = mm(below)[0], mm(above)[0]
        overlap = (low ^ tall).volume()
        flat, _ = bed(below, above)
        assert flat >= limit and overlap < 500, (l, flat, limit, overlap)
        count += 1

    if l == 2:
        bearing(member(712, 116), doc["315:304"][0], 252800)
    if l == 3:
        piece = doc["439:404"][0]
        bearing(member(383, 372), piece, 37040)
        assert (mm(member(375, 14))[0] ^ doc["439:404"][1]).volume() < 500
        other = incoming["chamfer"]
        other = other[other[:, :, 2].max(1) < datum - Y[l] - 1500]
        # The two arrays have distinct floor plans. Only the projecting arm
        # in a cardinal bay interrupts the lower face of the rear strip.
        alt, state = mm(other)
        assert state == "ok"
        gap = alt.volume() - doc["439:404"][1].volume()
        assert abs(gap - 196.94 * 188.22 * 120.32) < 2500, (gap, alt.volume())
        for key in ("438:36", "438:48", "438:72"):
            bearing(other, doc[key][0], 31000)
        bearing(other, doc["439:404N"][0], 45800)
        bearing(doc["439:404P"][0], other, 45800)

    # Each of the two sills crosses both grass beams and a corner beam.
    # Use actual pieces rather than stream offsets, which change with LOD.
    def below(member):
        q = doc[member][0]
        areas = []
        for n, (p, _) in solids.items():
            if not n.startswith(f"{lower}:"):
                continue
            f, _ = bed(p, q)
            if f > 9000:
                areas.append(f)
        return sorted(areas, reverse=True)

    for j in range(2):
        sill = f"{a}:{304+j*100}"
        bearings = below(sill)
        assert len(bearings) >= 3 and bearings[2] > 30000, (sill, bearings)
        for k in (12 + 24 * j, 24 + 24 * j, 60 + 12 * j):
            part = f"{a-1}:{k}"
            seat(sill, part, 31000)
            heads = ("throat",)
            if k >= 60:
                if l == 2:
                    heads = ("plain", "forked")
                if l == 3:
                    heads = ("cardinal", "chamfer")
            top(part, heads, 27000)
        radial = f"{a}:{328+12*j}"
        bearings = below(radial)
        assert bearings and bearings[0] > 50000, (radial, bearings)
        top(radial, ["throat"], 45000)
    print(
        "Cross-storey",
        l,
        count,
        "min tie end",
        round(min(feet)),
        "min brace head",
        round(min(outgoing.values())),
        flush=True,
    )
    return outgoing


def support_graph(level, solids, upper):
    # Scan both directions of each contact, including the two next bays.
    # No assumptions about an arm's partner. The named checks above
    # separately prevent a wrong neighbour masking a missing connection.
    neighbours = {**solids, **rotated(solids, level, -1), **rotated(solids, level, 1)}
    names = list(neighbours)
    limits = np.array([bounds(t) for t, _ in neighbours.values()])
    low, high = limits[:, 0], limits[:, 1]
    # These free ends and final courses transfer no load from another
    # member *in this cut list*. They still need a bed from below.
    last = {
        # post_foot tests the full side joint of each decorative return.
        0: {"119:2024", "119:2040", "119:2660", "119:2676"},
        1: {"118:47801", "156:1900", "156:1916"},
        3: {"341:178", "341:194", "341:328", "341:344", "321:45401"},
        4: {"462:12102", "445:44201"},
    }[level]
    # The top of the hip beam takes roof boards outside this cut list.
    last.add(f"{HIP_RAFTERS[level][0]}:0")
    assert last.issubset(solids)
    count = 0
    for i, (name, (q, _)) in enumerate(solids.items()):
        if "*" in name:
            continue
        up = upper.get(name, 0)
        down = 0
        window = (np.minimum(high, high[i]) + 0.05 > np.maximum(low, low[i])).all(1)
        for j in np.flatnonzero(window):
            if i == j:
                continue
            t = neighbours[names[j]][0]
            up += sum(bed(q, t))
            # The earthen return fits below the beam. Do not credit
            # it with carrying timber in the support graph.
            if names[j].rstrip("PN") != "317:0":
                down += sum(bed(t, q))
        assert down > 9000 or abs(low[i, 2]) < 0.05, (level, name, "foot", down)
        assert up > 9000 or name in last, (level, name, "top", up)
        count += 1
    print("Checked neighbours of", count, "members at level", level, flush=True)


def bearing_depth(body, portion):
    # Vertical line through the centroid of an actual convex contact
    # polygon, not through the air between disconnected patches. The
    # highest two crossings bound the timber immediately under the seat.
    x, y = portion.centroid.coords[0]
    xy = np.array([x, y])
    keep = ((body[:, :, :2].min(1) < xy) & (xy < body[:, :, :2].max(1))).all(1)
    hits = []
    for a, b, c in body[keep]:
        if not Polygon([a[:2], b[:2], c[:2]]).covers(portion.centroid):
            continue
        n = np.cross(b - a, c - a)
        if abs(n[2]) > 1e-9:
            hits.append(a[2] + ((a[:2]-xy) @ n[:2]) / n[2])
    hits = sorted(set(round(z, 5) for z in hits))
    assert len(hits) >= 2, (x, y, hits)
    return hits[-1] - hits[-2]


def verify_rafters(level, solids, p, detail):
    # The level-2 diagonal and the two end pieces of the rising purlin
    # are retained originals. Include those joints even when both sides
    # of a contact lie outside the patch table.
    sid, num = COURSE_RAFTERS[level]
    main = f"{first[level]+4}:0"
    bearings = [main]
    diagonal = None
    if level == 2:
        diagonal = second_hip(p)
        end = "235:248*" if detail else "235:232*"
        bearings.extend((end, end + "P"))
    clusters, sections = [], []
    ends = dict.fromkeys(bearings[1:], 0)
    for name, (q, shaft) in solids.items():
        if not name.startswith(f"{sid}:") or "*" not in name or name == diagonal:
            continue
        lo, hi = bounds(q)
        contact = []
        for key in bearings:
            rail, solid = p[key]
            touching = (np.minimum(rail.max(1), hi) + 0.05 > np.maximum(rail.min(1), lo)).all(1)
            if not touching.any():
                continue
            patch = []
            bed(rail[touching], q, patch)
            if patch:
                if key != main:
                    ends[key] += 1
                contact.extend(patch)
                sections.append((bearing_depth(rail, max(patch, key=lambda g: g.area)), name, key))
            if key != main:
                bite = solid ^ shaft
                assert bite.volume() <= 500 and core(bite) < 0.001, (name, key, bite.volume())
        total = unary_union(contact).area
        assert total > 5000, (level, name, total)
        clusters.append(total)
    assert len(clusters) == num, (level, len(clusters))
    assert all(n == 3 for n in ends.values()), ends
    print("Rafters on purlin", level, num, "min contact", round(min(clusters), 1),
          "least sampled section", min(sections), "end supports", ends)


def rear_bearings(level, p, hi, seat):
    # A valid centre contact cannot stand in for an unsupported arm end.
    # Test opposite faces and a common vertical patch through the three
    # levels. On the fifth floor the upper blocks are further apart;
    # the intervening long arm, not a vertical shim, spans the offset.
    def check_path(names, limits, overlap):
        shared = None
        for a, b, minimum in zip(names, names[1:], limits):
            seat(a, b, minimum)
            covered = []
            bed(p[a][0], p[b][0], covered)
            patch = unary_union(covered)
            shared = patch if shared is None else shared.intersection(patch)
        assert shared.area >= overlap, (names, shared.area, overlap)

    if level == 1:
        for i, foot in enumerate((96, 96, 600, 600, 600, 360, 360)):
            rail = 31009 if i == 0 else 31008 if i == 6 else 31007
            check_path([f"157:{foot}*", f"157:{31000+i}", f"157:{rail}", "210:304"],
                       [31550, 51500, 263000], 24000)
    elif level == 2:
        for side, foot in enumerate((1144, 976) if hi else (1032, 864)):
            for i in (0, 1):
                n = 31000 + 10 * side + i
                check_path([f"234:{foot}*", f"234:{n}", f"234:{n+2}", "315:304"],
                           [32400, 48600, 160000], 24000)
    elif level == 5:
        for side, foot in enumerate(("583:660", "583:428")):
            # The arm ends, unlike the breast beam slot, move out.
            t = rot(p[foot][0], -np.pi / 8)
            assert abs(np.ptp(t[:, :, 0]) - 1039.8) < .03
            seat(foot, ("589:156*", "589:60*")[side], 32500)
            n = 31000 + 10 * side
            for i in range(3):
                lower = foot if i < 2 else ("585:0*P" if side else "585:0*")
                check_path([lower, f"583:{n+i}", f"583:{n+3}"], [32800, 46200], 22000)
                seat(f"583:{n+3}", f"583:{n+4+i}", 32000)
            # The axial frame and its half laps are installed separately,
            # then tested on all eight faces in check-roof-frame.py.


def validate(level, solids, hi, upper):
    # Areas are projected onto a horizontal plane, in square millimetres.
    # Check the actual transformed floats, not just nominal station data.
    p = {**solids, **rotated(solids, level, -1), **rotated(solids, level, 1)}
    count = 0
    for k, (t, m) in solids.items():
        if "*" in k:
            continue
        # The two boards at the second floor are separated by the breast beam.
        assert len(m.decompose()) == (2 if k == "216:12" else 1), k

    def seat(a, b, level=0, rake=0):
        nonlocal count
        # Narrow triangles around the new scribed rails are verified
        # vertex by vertex on the actual contact polygons.
        exact = b.rstrip("NP") in {
            "123:0", "160:0", "237:0", "342:25000", "463:0", "462:0", "586:0", "317:0", "354:0"
        }
        x, y = bed(p[a][0], p[b][0], [] if exact else None)
        assert x >= level and y >= rake, (a, b, x, y, level, rake)
        count += 1

    if level == 2:
        # Second-storey post on the depressed bed, then its own
        # central block. The unaltered block can be in either buffer.
        seat("233:1888", "233:1932", 279.6 ** 2 * .999)
        q = [k for k, (t, _) in p.items() if k.startswith("233:") and k.endswith("*")
             and abs(t[:, :, 2].min() - 380) < .01 and abs(t[:, :, 2].max() - 650) < .01]
        assert len(q) == 1, q
        seat("233:1932", q[0], 279.6 ** 2 * .999)
        for shift in (0, 1):
            a = lambda k: f"233:{k+944*shift}"
            b = lambda k: f"234:{k+120*shift}"
            seat(b(44), a(670), 0, 41850)
            seat(a(670), b(60), 0, 46650)
            seat(b(60), a(712), 33700, 6450)
            seat(a(712), a(928), 46600)
            for j in (778, 820, 862):
                seat(b(76), a(j), 32600)
                seat(a(j), "237:0", 0, 48000)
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
        seat("240:0", "216:12", 1638000)
        seat("216:12", second_hip(p), 0, 8000)
        in_wall(p)
    elif level == 5:
        for shift in (0, 1):
            for j in (440, 482, 524):
                n = f"582:{j+606*shift}"
                seat(f"583:{52*shift}", n, 31900)
                seat(n, "586:0", 0, 47200)
            cap = f"584:{382+236*shift}"
            rail = "586:0" + ("N" if shift else "")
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
        seat("583:220", "586:0", 0, 191500)
    if level in (0, 1, 3, 4):
        if level == 0:
            for i in range(2):
                block = f"119:{30325+i}"
                seat(f"119:{108+i*580}", block, 4800)
                seat(f"120:{88*i}", block, 33300)
                seat(block, f"119:{294+i*580}", 60000)
                seat(block, f"120:{584+i*208}", 18650)
                pieces = solids[block][1].slice(600).decompose()
                assert len(pieces) == 4 and all(2995 < v.area() < 3015 for v in pieces)
        outer_bays(level, p, seat)
        if "--graph" in sys.argv:
            support_graph(level, solids, upper)
    rear_bearings(level, p, hi, seat)
    verify_rafters(level, solids, p, hi)
    print("Verified interfaces", level, "near" if hi else "overview", count, flush=True)


def run(h):
    from sill_frame import soffits

    caps = soffits()
    d = data(h, True)
    for layer in tables:
        l, solids = read_layer(d, h, layer)
        out = overlaps(solids, l)
        print(l, h, len(solids), len(out), "max", out[:1], flush=True)
        assert not out or out[0][0] <= 500, (l, out[:4])
        upper = frame_interfaces(l, solids, d, caps[l - 1] if 1 <= l <= 4 else {})
        validate(l, solids, h, upper)
        if "--report" in sys.argv:
            for v, a, b, x in out[:30]:
                print(round(v, 1), a, b, x)


if __name__ == "__main__":
    for h in (True, False):
        run(h)
