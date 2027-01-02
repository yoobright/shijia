"""Author the fifth-storey frame and caisson, without radial duplication.

Y in this file is south, Z is up from a 46 m datum. Dimensions are in
millimetres. See docs/roof-frame.md for sources and interpretative choices.
Run after carve-eaves.py, not as part of the viewer or the web build.
"""

from dataclasses import dataclass
import json, sys, runpy
from eave_stock import data, ROOT, mm, pieces, T, C, np, mf
from roof_rings import rim
from rear_arm_seats import FIFTH_LINE, FIFTH_DEPTH, FIFTH_LAP

stock = runpy.run_path(ROOT / "scripts/carve-eaves.py")
M = mf.Manifold
box, flat, join, rz, reflect, lap, serial = [
    stock[k] for k in ("box", "flat", "join", "rz", "reflect", "lap", "serial")
]


def prism(shape, z, h):
    return mf.CrossSection.even_odd([np.array(shape, dtype="d")]).extrude(h - z).translate([0, 0, z])


def side_box(r, d, a, b):
    u, v = r - d / 2, r + d / 2
    return prism([(-u * T, u), (u * T, u), (v * T, v), (-v * T, v)], a, b)


def axis_box(x, w, y, Y, b, h):
    return box(x - w / 2, x + w / 2, y, Y, b, h)


def solid_row(s):
    return np.array(s.bounding_box()).reshape(2, 3)


def ring(r, d, a, b):
    return [rz(side_box(r, d, a, b), i * 2) for i in range(8)]


@dataclass
class Item:
    solid: object
    axis: int
    recent: bool

    def __post_init__(self):
        self.p, self.q = solid_row(self.solid)


class Set:
    def __init__(self):
        self.ps = {}

    def sides(self, d):
        for sid in (565, 583, 584, 585, 587, 588, 589, 715, 586, 598, 566):
            if sid not in d:
                continue
            for k, ix, t in pieces(sid, d[sid]):
                q = t - [0, 0, 46000]
                if q[:, :, 2].max() < 1502:
                    continue
                if sid == 598 and len(t) < 180:
                    continue
                m, st = mm(q)
                if m:
                    for i in range(8):
                        self.add(k + "." + str(i), rz(m, i * 2), i * 2, recent=False)
        return self

    def add(self, k, m, g=0, recent=True):
        assert k not in self.ps and m.status() == mf.Error.NoError and m.volume() > 102, (
            k,
            m.status(),
            m.volume(),
        )
        if recent:
            m = flat(m)
        self.ps[k] = Item(m, g % 8, recent)
        return m

    def __getitem__(self, k):
        return self.ps[k].solid

    def near(self, m, d=0):
        a, b = solid_row(m)
        for k, o in self.ps.items():
            if (np.minimum(o.q, b) - np.maximum(o.p, a) > -d).all():
                yield k, o.solid

    def house(self, m, against=None, minimum=1):
        parts = [
            v for k, v in self.near(m) if (against is None or against(k)) and (v ^ m).volume() > minimum
        ]
        return m if not parts else M.batch_boolean([m, *parts], mf.OpType.Subtract)


A = 1824.5
BT = 2120
UPPER = 3294 - 613.46451
THREE = 4741 - 613.46451


def arch(x, run, top, lower=False):
    # Widths from the trimmed transverse profiles (W16483/86,
    # W16495/16506, W16490/16501), not their surface control nets.
    a, b, h = (84.89921, 47.55520, 503.33881) if lower else (81.45700, 45.62709, 613.46451)
    half = [(a + 4 * b * t * (1 - t), top - h * (1 - t)) for t in np.linspace(0, 1, 13)]
    contour = [(x + w, z) for w, z in half] + [(x - w, z) for w, z in half[::-1]]
    return stock["section"](contour, 0, 2 * run)


def base(p):
    for sign in (1, -1):
        axis = sign * A
        beam = arch(axis, 5810, BT, True)
        for end in (1, -1):
            y = end * 4572
            beam += axis_box(axis, 169.79842, y - 212, y + 212, 1555.70, BT - 480)
        p.add("five" + str(sign), p.house(beam), 4)
    for i in range(8):
        if i in (2, 3, 6, 7):
            # The last arm and the blocking next to it close the diagonal
            # only on the four east/west corners.
            sh = rz(
                prism(
                    [(-92, 4518.54), (0, 4556.65), (92, 4518.54), (92, 6356.89), (-92, 6356.89)],
                    1555.7,
                    1666.7,
                ),
                -1,
            )
            p.add("fourth" + str(i), rz(sh, 2 * i), 2 * i + 3)
        # Along the wall, the linggong of the second rear jump carries a
        # continuous beam at the full width of the top face. A level bed.
        luohan = rz(side_box(FIFTH_LINE, FIFTH_DEPTH, 1872.50, 2064), 2 * i)
        p.add("rear" + str(i), luohan, 2 * i)


def eaves(p):
    # Paired over-beams above each ordinary bay and one over each hip.
    # On the south and north sides they continue on the lines of the
    # long primary beams. The r1 lining closes just behind their toes.
    F = 1770.0
    G = BT
    notches = ring(FIFTH_LINE, FIFTH_DEPTH + .02, FIFTH_LAP - 46000, F + 1)
    H = 2359
    for i in range(8):
        for j in (-1, 1, 0):

            def stock(a, b, h, y, w=170):
                def pair(d):
                    if not j:
                        return [(x * w * 0.5, d / C) for x in (-1, 1)]
                    centre = j * (A + (9638 - d) * (1949 - A) / (9638 - 5591.69845))
                    return [(centre + x * w * 0.5, d) for x in (-1, 1)]

                sh = prism(pair(a) + pair(b)[::-1], h, y)
                return rz(sh, i * 2 if j else i * 2 - 1)

            g = i * 2 + (4 if j else 3)

            def add(n, m):
                return p.add(n + f".{i}.{j}", m, g)

            begin = 5810 if j else 5972
            band = stock(begin, 9519.55 if j else 9487, F, G)
            # The luohan beam carries the rear head of the infill. Through lap
            # at each over-beam, cut at the same station on both timbers.
            for k, u in list(p.near(band)):
                if not k.startswith("rear"):
                    continue
                # The contact at the bisector covers both sides of the hip.
                if (band ^ u).volume() < 1:
                    continue
                cap, band = lap(u, band, 1964)
                p.ps[k] = Item(flat(cap), p.ps[k].axis, True)
            add("grass", band)
            # Qi over the existing breast beam, under each over-beam.
            # Leave the lower half continuous. At the corner both adjacent
            # arms meet over this same qi, each on its own side of the mitre.
            qi = stock(6380, 9450, 1692.3 if j else 1686, F, 164) - notches[i]
            if not j:
                qi -= notches[i - 1]
            add("qi", qi)
            if j:
                add("joint", stock(5810, 5972, 1705.7, F))
            # The long plate over the beam continues inwards on the central
            # north-south frames. Its top meets the block under the lower purlin.
            if i in (0, 4) and j:
                continue
            cap = stock(6020, 8393, G, H)
            add("plate", cap)
            add("pad", stock(7210, 8038, H, 2669, 173))


def framework(p, name, mid, w, a, b, length, diag, level):
    # Four straight and four oblique sticks. Unlike joining two
    # coincident mitred ends, each blade extends beyond the crossing
    # and the vertical load is carried along a full-width shoulder.
    parts = [
        rz(box(-d, d, mid - w / 2, mid + w / 2, a, b), i * 2) for i, d in enumerate(4 * [length, diag])
    ]
    for j in range(0, 8, 2):
        for t in ((j - 1) % 8, (j + 1) % 8):
            if name == "tieMid.":
                parts[j], parts[t] = lap(parts[j], parts[t], level)
            else:
                parts[t], parts[j] = lap(parts[t], parts[j], level)
    for i, v in enumerate(parts):
        p.add(name + str(i), v, 2 * i)


def core(p):
    # Two primary bays. Independent of the eight rotations of the eaves.
    # The longitudinal stack follows the surveyed north-south planes
    # through the flat posts. Each tier has a bearing at each end.
    for sign in (1, -1):
        x = sign * A

        def run(n, w, a, b, y, h):
            return p.add(n + str(sign), axis_box(x, w, a, b, y, h), 4)

        def pair(n, w, a, b, y, h):
            run(n + "S", w, a, b, y, h)
            run(n + "N", w, -b, -a, y, h)

        # Housed lattice ends sit on the two shoulders of the beam.
        # The backing timber retains an uninterrupted 96 mm web.
        q = axis_box(x, 170, -8393, 8393, BT, 2250)
        p.add("tieLower" + str(sign), q, 4)
        pad = axis_box(x, 170, 3598, 7960, 2250, 2669) + axis_box(x, 170, 3598, 6437, 2669, UPPER)
        p.add("padLowerS" + str(sign), pad, 4)
        p.add("padLowerN" + str(sign), pad.mirror((0, 1, 0)), 4)
        p.add("upper" + str(sign), arch(x, 6437, 3294), 4)
        q = axis_box(x, 164, -6229, 6229, 3294, 3447)
        p.add("tieUpper" + str(sign), q, 4)
        # Middle ring formed in one layer on top of the ties.
        pair("padUpper", 164, 1870, 4726, 3447, 3619)
        pair("padDeep", 164, 2103, 4611, 3619, 3999)
        pair("padPlate", 164, 2103, 4611, 3999, THREE)
        p.add("three" + str(sign), arch(x, 4428, 4741), 4)
        pair("rise", 166, 863, 2190, 4741, 5111)
        run("small", 176, -2395, 2395, 5111, 5406)
    framework(p, "tieTop.", 3523.55, 163, 4741, 5041, 1863, 1850, 4891)
    # Top pair across the tower, two shorter transverse ties, four
    # cut corners and the splayed bearers of the top plate.
    for sign in (-1, 1):
        z = sign * 1331.95
        p.add("eastWest" + str(sign), box(-2087, 2087, z - 134, z + 134, 5406, 5844), 0)
        p.add("northSouth" + str(sign), axis_box(z, 280, -1835, 1835, 5844, 6208), 4)
    for sign in (-1, 1):
        z = sign * 1331.95
        # Short cardinal frame below the mitred neck.
        side = box(-1835, 1835, z - 79.5, z + 79.5, 5844, 6208)
        for t in (-1, 1):
            key = "northSouth" + str(t)
            q, side = lap(p[key], side, 6026)
            p.ps[key] = Item(flat(q), 4, True)
        p.add("stile" + str(sign), side, 0)
    framework(p, "peak.", 1331.95, 198, 6208, 6458, 886, 917, 6333)
    for i in range(8):
        p.add("collar" + str(i), rz(side_box(1331.95, 178, 6458, 6688), 2 * i), i * 2)


def diagonal(p, name, u, a, b, depth, height, h, over=0):
    # Two 45-degree beams mirrored on each side of the north-south frames.
    # u is the intercept with the east-west centreline.
    w = depth / np.sqrt(8)
    arm = prism(
        [(x + r * w, u - x + r * w) for x, r in [(a, -1), (b, -1), (b, 1), (a, 1)]], h, h + height
    )
    for sign in (1, -1):
        f = arm if sign > 0 else reflect(arm)
        m = f.mirror((0, 1, 0))
        if (f ^ m).volume() > 1:
            f, m = lap(f, m, h + height / 2)
        for j, n in enumerate([f, m]):
            z = j * 2 - 1
            if over:
                key = ("upper" if name == "wingF" else ("padDeepN" if j else "padDeepS")) + str(sign)
                main, n = lap(p[key], n, over)
                p.ps[key] = Item(flat(main), 4, True)
            p.add(name + str(sign) + "/" + str(j), n, 2 if sign * z > 0 else 6)


def high(p):
    for n, a, b, z, h in [
        ("wingA", 3950, 5800, 1705.7, 1873.7),
        ("wingB", 3817, 5993, 1873.7, 2247.7),
        ("wingC", 4217, 5993, 2247.7, 2424.7),
        ("wingD", 4217, 5993, 2424.7, 2559.7),
        ("wingE", 4217, 5993, 2559.7, 2820),
        ("wingF", 1529, 5993, 2820, 3294),
    ]:
        diagonal(p, n, 5011, a, b, 306, h - z, z, 3057 if n == "wingF" else 0)
    for i in (-1, 1):
        for e in (-1, 1):
            name = str(i) + "/" + str(e)

            def slab(k, d, w, a, b, z, h):
                u, v = sorted((e * a, e * b))
                p.add(k + name, axis_box(i * d, w, u, v, z, h), 4)

            slab("midSeat", 5662.65, 163, 442, 871, 3294, 3447)
            slab("highSeat", 3523.55, 252, 739, 1668, 3999, 4161)
            slab("highPost", 3523.55, 163, 814, 1593, 4161, 4741)
    framework(p, "tieMid.", 5662.65, 163, 3447, 3706.79, 2754, 2754, 3576)
    diagonal(p, "sideBridge", 5011, 2777, 4329, 202, 170, 3294)
    diagonal(p, "sidePost", 5011, 2881, 4226, 202, 378, 3464)
    diagonal(p, "sideSill", 5011, 1244, 4519, 202, 157, 3842, 3920)


def deck(p):
    # Continue the front and rear ledges into the narrow tips of the
    # two mitres. A detached wedge against the bowed beam would have
    # less than a square centimetre of flat bearing.
    span = box(-A, A, -4500, 4500, 1700, 2122)
    pieces = [rz(side_box(4068, 206, 1705.70, 2120), i * 2) for i in range(8)]
    for i in (0, 4):
        for j in [(i - 1) % 8, i + 1]:
            pieces[i] += pieces[j] ^ span
            pieces[j] -= span
    for i, q in enumerate(pieces):
        ledge = p.house(q, lambda k: not k.startswith("ledge"))
        for j, v in enumerate(ledge.decompose()):
            p.add("ledge" + str(i) + "." + str(j), v, i * 2)


def ceiling(p):
    # Sticks meet in shallow laps. Outer edges are trimmed to the diagonal
    # arms already in place. The two main beams interrupt the side grids.
    # Recessed backing is a separate, thin course.
    def put(n, m, g):
        assert len(m.decompose()) == 1, n
        p.add(n, m, g)

    def trim(m):
        return p.house(m, lambda k: k.startswith("wingB"))

    def sticks(n, across, along):
        for i, (a, m) in enumerate(across):
            for j, (b, v) in enumerate(along):
                if (m ^ v).volume() <= 1:
                    continue
                # Next to the raking beam run the tongues OVER the continuous
                # sticks so the short ends do not hang off the primary beam.
                if n.startswith("outer") and i in (4, 8) and j < 3:
                    v, m = lap(v, m, 2151)
                else:
                    m, v = lap(m, v, 2151)
                along[j] = (b, v)
            put(n + "R" + str(i), m, a)
        for i, (a, m) in enumerate(along):
            put(n + "S" + str(i), m, a)

    for sign in (-1, 1):

        def flip(m):
            return m if sign == 1 else reflect(m)

        def mirror(m):
            return m if sign == 1 else m.mirror((0, 1, 0))

        south = sign > 0
        # Front and rear complete bays. Six squares across. The degree of
        # recession is different on the two sides of the well.
        inside = 1728 if south else 2303
        prefix = "inner." + str(sign)
        across = [
            (0, mirror(box(-1776.5, 1776.5, r, r + 103, 2120, 2185)))
            for r in np.linspace(inside, 3925, 5 if south else 4)
        ]
        along = [
            (4, mirror(axis_box(x, 114, inside, 4028, 2120, 2185)))
            for x in np.linspace(-1719.5, 1719.5, 7)
        ]
        sticks(prefix, across, along)
        put(prefix + "Board", mirror(box(-1739.5, 1739.5, inside + 103, 4028, 2185, 2195)), 4)
        # East and west. The first wide diagonal continues through the edge,
        # so end the boards and the sticks against its actual plan.
        thick = 133
        corner = (3998 + thick / 2) / np.sqrt(0.5)
        outer = 4064.5

        def skirt(a, b):
            return prism(
                [(x, t * (corner - x)) for x, t in ((1872.5, 1), (outer, 1), (outer, -1), (1872.5, -1))],
                a,
                b,
            )

        shape = flip(skirt(2120, 2185))
        across = []
        along = []
        for z in np.linspace(-3334, 3334, 13):
            pieces1 = trim(shape ^ flip(box(1872.5, 4070, z - 51.5, z + 51.5, 2120, 2185))).decompose()
            for m in pieces1:
                assert m.volume() > 250000
                across.append((0, m))
        for x in np.linspace(2224, 3500, 3):
            m = shape ^ flip(axis_box(x, 105, -3860, 3860, 2120, 2185))
            along.append((4, m))
        for j in [-1, 1]:
            t = rz(box(-4300, 4300, 3950, 4064.5, 2120, 2185), -2)
            m = shape ^ flip(t if j > 0 else t.mirror((0, 1, 0)))
            along[:3] = [(a, v - m) for a, v in along[:3]]
            along.append((6 if j * sign > 0 else 2, m))
        prefix = "outer." + str(sign)
        sticks(prefix, across, along)
        m = trim(flip(skirt(2185, 2195)))
        put(prefix + "Board", m, 4)


def well(p):
    # Square opening between the high beams, here centred 264 mm to the
    # north as in the reference caisson. The outer bays are unequal.
    for sign in (-1, 1):
        n = str(sign)
        r = 1728 if sign > 0 else 2303
        lo, hi = sorted((sign * r, sign * (r + 103)))
        # Four uprights and three panels at each end stand over the first
        # crosspiece of the square ceiling. The board does not run under them.
        xs = (-1589, -575, 575, 1589)
        for j, x in enumerate(xs):
            p.add("wallPost" + n + "." + str(j), axis_box(x, 102, lo, hi, 2185, 3294), 8)
        for j, (x, y) in enumerate(zip(xs, xs[1:])):
            p.add("wallPanel" + n + "." + str(j), box(x + 51, y - 51, lo + 42, hi - 42, 2185, 3294), 8)
        p.add("wallHead" + n, box(-1786, 1786, lo, hi, 3294, 3424))
        # Two end panels of the square well.
        u = -264 + sign * 1495
        cap = box(-1786, 1786, u - 52, u + 52, 3294, 3424)
        p.add("square" + n, cap)
        a, b = sorted((max(hi, lo) if sign < 0 else lo, u + 52 * sign))
        for j, x in enumerate(np.linspace(-1589, 1589, 7)):
            if j in (0, 6):
                continue
            # Rest over shallow ledges in the two crosspieces.
            q = axis_box(x, 102, a - 35, b + 35, 3294, 3424)
            for k in ["wallHead" + n, "square" + n]:
                cap, q = lap(p[k], q, 3359)
                p.ps[k] = Item(flat(cap), 0, True)
            p.add("squareY" + n + "." + str(j), q, 4)
        p.add("shortBoard" + n, box(-1739.5, 1739.5, a, b, 3424, 3436), 4)
    # Both cheeks run through to the opposed crosspieces. Cover the thin
    # gap above the upper beams outside the well without filling the gallery.
    for sign in (-1, 1):
        n = str(sign)
        q = axis_box(sign * 1495, 104, -264 - 1547, -264 + 1547, 3294, 3424)
        for k in ["square-1", "square1"]:
            cap, q = lap(p[k], q, 3359)
            p.ps[k] = Item(flat(cap), 0, True)
        p.add("squareSide" + n, q, 4)
        p.add("sideBack" + n, axis_box(sign * 1643, 192, -264 - 1547, -264 + 1547, 3424, 3436), 4)

    def pos(m):
        return m.translate([0, -264, 0])

    for i in range(8):

        def add(k, m, d=0):
            p.add(k + str(i), pos(rz(m, i * 2)), i * 2 + d)

        add("lowOct", side_box(1495, 104, 3424, 3514))
        # A post straddles each mitre and carries both ends of the top ring.
        a = side_box(1495, 96, 3514, 3727)
        blocks = box(-543, 543, 1300, 1700, 3500, 3740)
        corner = (a - blocks) ^ box(0, 800, 1400, 1590, 3514, 3727)
        corner += rz(reflect(corner), -2)
        add("dwarf", corner, 8)
        add("cheek", box(-543, 543, 1491, 1512, 3514, 3727))
        add("upperOct", side_box(1495, 104, 3727, 3805))
        if i % 2 == 0:
            # Triangular planks beside the chamfer, over the meeting of
            # the two members of the square.
            a = 1547
            b = a * (np.sqrt(2) - 1)
            add("triangle", prism([(a, a), (a, b), (b, a)], 3424, 3442))


def lantern(p):
    for i in (-1, 1):
        p.add("lining" + str(i), axis_box(i * 1742.5, 68, -2303, 1728, 2120, UPPER), 4)
        p.add("cheekBack" + str(i), axis_box(i * 1746, 80, -1707, 1179, 3294, 3424), 4)
    # Eight hipped ribs without the lattice of the first floor. Top
    # boards mitre at each arris and sit directly on the ribs.
    rho = 1495
    neck = 91
    depth = 78
    roof = 3805
    lift = 4725 - 26 - depth
    slope = (lift - roof) / (rho - neck)

    def course(a, b, low, h):
        m = side_box((a + b) / 2, b - a, low, low + h)
        return m.transform([[1, 0, 0, 0], [0, 1, 0, 0], [0, -slope, 1, rho * slope]])

    def pin(m, i):
        return rz(m, 2 * i).translate([0, -264, 0])

    face = course(neck, rho, roof, depth)
    # Full horizontal bearing at the feet, above the upper bevel.
    face += side_box(1518, 46, roof, roof + depth)
    border = prism([[v * T - d, v] for v, d in ((91, 0), (91, 36), (1541, 36), (1541, 0))], 3700, 4800)
    rib = face ^ border
    rib += rz(reflect(rib), -2)
    # Closely fitted upper cap. A horizontal rebate at the tip leaves
    # the eight raking members below the button and the back boards behind.
    cover = course(128, rho, roof + depth, 26) + side_box(1518, 46, roof + depth, roof + depth + 26)
    seat = lift + depth - slope * (128 - neck)
    rib -= side_box((128 + neck) / 2, 128 - neck, seat, 4900)
    rib -= rz(side_box((128 + neck) / 2, 128 - neck, seat, 4900), -2)
    for i in range(8):
        p.add("ridge" + str(i), pin(rib, i), i * 2 + 3)
        p.add("lid" + str(i), pin(cover, i), i * 2)

    # The centre button receives all eight ends under one flat collar.
    q = join(*ring(64.05, 127.9, seat, 4725)).hull()
    q += join(*ring(neck / 2 + 0.05, neck - 0.1, lift, seat)).hull()
    p.add("button", q.translate([0, -264, 0]))


def rebates(p):
    # Rebate each long tie on its underside where the lattice ends sit.
    # Preserve full width between tongues, including beside the square lid.
    for i in (-1, 1):
        for n in ("tieUpper", "tieLower"):
            k = n + str(i)
            v = p[k]
            q = p.house(
                v,
                lambda m: m.startswith(
                    ("inner.", "outer.", "lining", "cheekBack", "square", "wallHead")
                ),
            )
            p.ps[k] = Item(flat(q), 4, True)


def crown(p):
    for i in range(5):
        for j, m in enumerate([rz(rim(i), 2 * k) for k in range(8)]):
            p.add(f"purlin{i}.{j}", m, 2 * j)
    # Two pairs of north-south timbers clamp the square iron mast.
    # The second pair bears on the collar up against the inner surface
    # of the top ring. The nail head rests on both lower shoulders.
    bottom = box(-50, 50, -50, 50, 5944, 7170) + box(-105, 105, -95, 95, 5894, 5994)
    for i in (1, -1):
        q = axis_box(i * 136, 172, -1568, 1568, 5844, 6208)
        for j in (-1, 1):
            k = "stile" + str(j)
            m, q = lap(p[k], q, 6026)
            p.ps[k] = Item(flat(m), 0, True)
        p.add("clamp" + str(i), q - bottom, 4)
        q = axis_box(i * 136, 172, -1388, 1388, 6573, 6688)
        q += axis_box(i * 136, 172, -1214.94, 1214.94, 6688, 6823)
        for j in (0, 4):
            k = "collar" + str(j)
            p.ps[k] = Item(flat(p[k] - q), 0, True)
        p.add("upperClamp" + str(i), q, 4)
    p.add("rod", bottom)


def author(loaded):
    p = Set().sides(loaded)
    for build in (base, eaves, core, high, deck, ceiling, well, lantern, rebates, crown):
        build(p)
    parts = {}
    for k, v in p.ps.items():
        if not v.recent:
            continue
        assert len(v.solid.decompose()) == 1, k
        axis = 8 if k.startswith(("wallPost", "wallPanel", "dwarf", "rod")) else v.axis
        slope = 0
        if k.startswith("ridge"):
            slope = (-1 if int(k[5:]) < 3 or int(k[5:]) == 7 else 1) * 0.537
        try:
            parts[k] = serial(v.solid, axis, slope)
        except Exception as e:
            raise RuntimeError(k) from e
    return parts


if __name__ == "__main__":
    parts = author(data(True, True))
    payload = json.dumps(parts, separators=(",", ":")) + "\n"
    name = ROOT / "src/roof-frame.json"
    print(len(parts), "solids", sum(len(g[-1]) // 3 for g in parts.values()), "faces")
    if "--check" in sys.argv:
        assert name.read_text() == payload
    else:
        tmp = name.with_suffix(".tmp")
        tmp.write_text(payload)
        tmp.replace(name)
