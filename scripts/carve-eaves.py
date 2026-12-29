"""Fit the outer hip crossings offline. The installed timber surfaces, not
ideal boxes or screen pixels, constrain the housed ends and raking seats.
Requires manifold3d and the audit dependencies in eave_stock.py.
"""

from eave_stock import (
    mf,
    np,
    data,
    gather,
    ROOT,
    rot,
    hip,
    first,
    mesh,
    pieces,
    mm,
    bounds,
    bb,
    json,
    defaultdict,
)
from itertools import combinations
from roof_rings import house_hip

M = mf.Manifold
pitch = 22.5


def rz(s, k):
    return s.rotate([0, 0, k * pitch])


def box(a, b, c, d, e, f):
    return M.cube([b - a, d - c, f - e]).translate([a, c, e])


def above(s, h):
    return s.trim_by_plane((0, 0, 1), h)


def below(s, h):
    return s.trim_by_plane((0, 0, -1), -h)


def section(points, across, width, k=0):
    # A vertical profile extruded across the fibres.
    cs = mf.CrossSection.even_odd([np.asarray(points, dtype="d")])
    s = cs.extrude(width).rotate([90, 0, 0]).translate([0, across + width / 2, 0])
    return rz(s, k)


def plane(m, origin, height):
    return m.project().simplify(0.015).extrude(height).translate([0, 0, origin])


def join(*parts):
    return M.batch_boolean(parts, mf.OpType.Add)


def flat(m):
    # The original single-precision vertices can differ by two microns on
    # a common plane. Merge coplanar cut faces before export.
    return m.as_original().simplify(0.012)


def lap(lo, hi, seat):
    # A shoulder is open towards assembly, not a closed void inside a stick.
    # Always start on the uncut stock so the two cutters are complementary.
    return lo - plane(hi, seat, 4200), hi - plane(lo, seat - 4200, 4200)


def three(a, b, c, h1, h2):
    # The upper timber crosses BOTH lower ones at the second shoulder.
    # Do not cut the third mortise using the already reduced middle web.
    x = plane(a, -3400, 3400 + h1)
    y = plane(b, h1, 3600)
    z = plane(c, h2, 3600)
    return a - y - z, b - x - z, c - plane(a, -3400, 3400 + h2) - plane(b, -3400, 3400 + h2)


def axis(s):
    q = s.to_mesh64().vert_properties
    return min(range(8), key=lambda k: np.ptp(rot(q, -np.pi / 8 * k)[:, 1]))


def solid_limits(s):
    return np.array(s.bounding_box()).reshape(2, 3)


def val(s):
    return s.volume() / 1e6


class CutList:
    def __init__(self, stock, level):
        self.stock = stock
        self.level = level
        self.used = set()
        self.out = {}
        self.beds = []
        self.partial = {}

    def take(self, name):
        assert name not in self.used, name
        self.used.add(name)
        p, m, flag, *_ = self.stock[name]
        if flag == "cut":
            # Old cheeks are open at the bed and sometimes on the
            # hidden inner side. Re-extrude their plan, not missing faces.
            low, high = bounds(p)[:, 2]
            shape = mf.CrossSection.hull_points(p.reshape(-1, 3)[:, :2])
            m = shape.extrude(high - low).translate([0, 0, low])
        assert m and m.volume() > 100, name
        return m

    def through(self, name, n):
        # Several aligned timbers share two vertices with a separate
        # rear block. Keep its grain, contacts and triangle order intact.
        self.skip(name)
        self.partial[name] = n
        s, status = mm(self.stock[name][0][:n])
        assert status == "ok", (name, status)
        return s

    def skip(self, *keys):
        for key in keys:
            assert key in self.stock and key not in self.used, key
            self.used.add(key)

    def put(self, name, m, k=None, slope=0):
        assert name not in self.out, name
        body = flat(m)
        assert body.status() == mf.Error.NoError and body.volume() > 1000, (
            name,
            body.status(),
            body.volume(),
        )
        self.out[name] = (body, axis(body) if k is None else k, slope)
        return body

    def block(self, name, ears, cutters=(), top=None, height=None, foot=None, delta=None):
        base = self.take(name)
        tips = [self.take(k) for k in ears]
        if delta is not None:
            base = base.translate(delta)
            tips = [a.translate(delta) for a in tips]
        z = base.bounding_box()[5]
        if top is None:
            top = round(z, 2)
        if abs(z - top) > 0.005:
            base = remap(base, z, top)
        if foot is not None:
            base = above(base, foot)
        shapes = [base]
        for tip in tips:
            if height is not None:
                tip = below(tip, height)
            if top < z - 0.5:
                tip = remap(tip, tip.bounding_box()[2], top - 2)
            for other in cutters:
                tip = tip - plane(other, -1400, 4600)
            for p in tip.decompose():
                # Suppress unattached shavings along the old rectangular
                # cheeks. They do not form an independent timber.
                if p.volume() > 35000 and (p ^ base).volume() > 60:
                    shapes.append(p)
        return flat(join(*shapes))


def remap(s, z, d):
    def change(v):
        q = np.array(v)
        q[np.abs(q[:, 2] - z) < 0.02, 2] = d
        return q

    return s.warp_batch(change)


def key(i, part):
    return f"{i}:{part}"


def keys(i, *ps):
    return [key(i, p) for p in ps]


def reflect(x):
    return x.mirror((1, 0, 0))


# Local station t follows the facade and d points out. The last crossing
# ends at t=474.2. Retain the original web, grain and bearing height.
# Only the rolls beyond the two outer seats are re-stationed. The 75,
# 115 and 212 offsets fit the photo and are not surveyed dimensions.
def fifth_arm(arm, right):
    if right:
        arm = reflect(arm)

    def fit_ends(v):
        q = rot(v, -np.pi / 8)
        t = q[:, 0]
        t[t < -880] -= 75
        end = t > 600
        t[end] = 515 + (t[end] - 639) * (752 - 515) / 325
        return rot(q, np.pi / 8)

    arm = arm.warp_batch(fit_ends)
    return reflect(arm) if right else arm


def fifth_tip(j, side):
    # A diagonal timber cut across the line of the facade. A square cut
    # across its own axis presents an extra tall, tilted face on both
    # oblique views. Leave the 34 mm terminal flat over the full width.
    j.skip(key(585, 82 + 124 * side))
    billet = rz(box(-1840, -591.14, -86.15, 86.15, 600, 980.8), -1)
    profile = section(
        [
            (203, 728.8),
            (854, 728.8),
            (1068, 713),
            (1068, 747),
            (956, 827),
            (864, 918),
            (816, 980.8),
            (203, 980.8),
        ],
        750,
        1770,
        5,
    )
    tip = billet ^ profile
    # The shallow shoulder is close to the outer cheeks in all three
    # photographs. Model its uncertain seam separately, bearing on the
    # flat crossing below and the underside of the cap above. Leave the
    # triangular opening on the bay side and the recess near the corner.
    shoulder = section(
        [
            (-988, 1097),
            (-988, 1044),
            (-904, 986),
            (-887, 980.8),
            (-566, 980.8),
            (-531, 996),
            (-512, 1023),
            (-512, 1079),
            (-554, 1097),
        ],
        700,
        236,
        1,
    )
    if side:
        tip, shoulder = reflect(tip), reflect(shoulder)
    j.put(key(584, 900 + side), shoulder, 7 if side else 1)
    return tip


def fifth_cap(j, right, soffit):
    d = 236 if right else 0
    # Extend the cap 75 mm along with the outer seat.
    # A short tongue engages the centre block, without three tapered
    # shoulders trying to share the last few cm under the eave.
    j.skip(key(584, 382 + d))
    side = section(
        [
            (-1305, 1120),
            (-1290, 1111),
            (-1264, 1102),
            (-1227, 1097),
            (330, 1097),
            (330, 1220),
            (-1305, 1220),
        ],
        671,
        167,
        1,
    )
    side = side.trim_by_plane((-1, 0, 0), 72)
    side = side - box(-103, 0, 250, 950, 960, 1136)
    # Bevel the back shoulder to keep it within the underside, even as
    # the two eave beams curve up and draw apart towards the corner.
    # Local d=587.5..754.5. At the hip the underside starts at d=619.
    side = rz(side, -1)
    side = side.trim_by_plane((0, 1, -0.42), (587.5 - 0.42 * 1097) / np.hypot(1, 0.42))
    side = side.trim_by_plane((0, -1, -0.26), (-754.5 - 0.26 * 1097) / np.hypot(1, 0.26))
    side = rz(side, 1)
    if right:
        side = reflect(side)
    side = side - soffit
    return j.put(key(584, 382 + d), side, 7 if right else 1)


def fifth(j):
    # The lower arms, the two diagonals and the outward branch occupy
    # three levels. Preserve the existing rear return and thin lip beyond.
    a, b, c = three(*[j.take(n) for n in ("584:174", "584:410", "585:0")], 267.6, 312.6)
    base = j.block("584:0", keys(584, 18, 28, 38, 48), (a, b, c), height=357.6)
    j.put("584:0", base, 0)
    for key0, s, k in [("584:174", a, 7), ("584:410", b, 1), ("585:0", c, 4)]:
        j.put(key0, s, k)
    # The back roll and the outward diagonal continue across the same
    # supporting block, as one through member rather than overlapping ends.
    j.skip("584:202", "584:438", "585:54", "585:178")
    front = section(
        [
            (-776, 526.37),
            (-751.1, 458.71),
            (-693.2, 405.24),
            (-599, 369.51),
            (-476, 357.6),
            (761.23, 357.6),
            (907.19, 369.65),
            (1018.97, 405.8),
            (1087.68, 459.91),
            (1117.23, 528.36),
            (1117.23, 614),
            (0, 614),
            (0, 611),
            (-776, 611),
        ],
        0,
        172.3,
        1,
    )
    c = j.through("585:302", 44)
    a, b, c = three(front, reflect(front), c, 442, 529)
    j.put("585:178", a, 1)
    j.put("585:54", b, 7)
    j.put("585:302", c, 4)
    arms = [fifth_arm(j.take(n), i) for i, n in enumerate(keys(585, 102, 226))]
    left, right, centre = three(*arms, j.take("585:26"), 812, 898)
    j.put("585:26", centre, 4)
    head = j.block("584:58", keys(584, 78, 84, 90, 96), (left, right, centre))
    j.put("584:58", head, 0)
    soffit = j.stock["586:0"][1] + j.stock["586:0N"][1]
    # The two outer purlins meet underneath the hip. Scribe the
    # underside locally; avoid lowering the deflected purlins and the
    # five courses they carry. Further up, fit the five attic rings.
    beam = j.take("598:0")
    from eave_stock import R, C, Y

    move = np.array([0, R[5] / C, Y[5] - 46000])
    j.put("598:0", house_hip((beam - soffit).translate(move)).translate(-move), 4, -0.25)
    sideCaps = []
    for i, arm in enumerate([left, right]):
        d = 236 * i
        tip = fifth_tip(j, i)
        # Split the flat, full-height shank above each diagonal seat.
        # The tapered last 34 mm stay out of these cuts.
        joint, tip = lap(arm, tip, 854)
        j.put(key(585, 102 + 124 * i), joint, 1 if not i else 7)
        j.put(key(585, 82 + 124 * i), tip, 7 if not i else 1)
        j.put(
            key(584, 230 + d),
            j.block(key(584, 230 + d), keys(584, 250 + d, 256 + d, 262 + d, 268 + d), (joint, tip)),
            1 if not i else 7,
        )
        j.put(
            key(584, 274 + d), j.block(key(584, 274 + d), keys(584, 294 + d, 302 + d)), 1 if not i else 7
        )
        cap = fifth_cap(j, i, soffit)
        sideCaps.append(cap)
        for n in (310 + d, 346 + d):
            seat = j.block(
                key(584, n),
                keys(584, n + 20, n + 28),
                (cap,),
                height=1127 if n == 346 + d else 1155,
                foot=980.8,
                delta=rot(np.array([-115 if n == 310 + d else -75, 0.0, 0.0]), np.pi / 8)
                * ([-1, 1, 1] if i else [1, 1, 1]),
            )
            j.put(key(584, n), seat, 1 if not i else 7)
    mid = j.take("584:102")
    mid = above(below(mid, 1215), 1097)
    mid = mid - soffit - sideCaps[0] - sideCaps[1]
    j.put("584:102", mid, 4)
    neck = j.block("584:130", keys(584, 150, 156, 162, 168), [mid, *sideCaps], top=1097, height=1151)
    j.put("584:130", neck, 0)


def row2(lower):
    # The mud-line gong and the diagonal of the next face are two ends
    # of one timber. Roll-off follows the original back/front curves.
    t = 0 if lower else 355
    shift = 0 if lower else 308
    lead = 0 if lower else 390.33
    rear = [(-553, 393.28), (-536.65, 339.16), (-489.34, 282.58), (-395.32, 242.73), (-261, 226)]
    fore = [
        (550.63, 223),
        (684.95, 240.43),
        (778.98, 281.95),
        (826.28, 340.9),
        (842.63, 397.29),
        (842.63, 479.31),
    ]
    p = [(x - shift, h + t) for x, h in rear] + [(-135, 226 + t), (-135, 223 + t)]
    p.extend((x + lead, h + t) for x, h in fore)
    p.extend([(160, 479.31 + t), (160, 472 + t), (-553 - shift, 472 + t)])
    return section(p, 0, 179, 1)


def leg2(j):
    r = row2(True)
    a, b, c = three(r, reflect(r), j.take("236:0"), 306, 391)
    j.skip(*keys(235, 174, 682), *keys(236, 76, 198))
    j.put("235:174", a, 1)
    j.put("235:682", b, 7)
    j.put("236:0", c, 4)
    j.put("235:0", j.block("235:0", keys(235, 18, 30, 42, 54), [a, b, c]), 0)
    r = row2(False)
    a, b, c = three(r, reflect(r), j.through("236:912", 60), 662, 745)
    j.skip(*keys(235, 268, 776), *keys(236, 104, 226))
    j.put("235:268", a, 1)
    j.put("235:776", b, 7)
    j.put("236:912", c, 4)
    j.put("235:66", j.block("235:66", keys(235, 84, 96), foot=476.47), 0)
    for i in (0, 1):
        d = 508 * i
        k = 7 if i else 1
        j.put(
            key(235, 202 + d),
            j.block(key(235, 202 + d), keys(235, 220 + d, 232 + d, 244 + d, 256 + d), foot=472),
            k,
        )
        # The two old oblique shoulders had the same corner points but
        # opposite choices of the diagonal on a twisted face. Fit one
        # seat with a single, level foot, mirrored at the corner.
        j.skip(*keys(235, 472 + d, 490 + d, 510 + d))

        def course(h, half, length, shear):
            return [(739.63 + x * length + y * shear, y * half, h) for x in [-1, 1] for y in [-1, 1]]

        face = course(547.79, 120, 240, 120)
        bed = M.hull_points(np.array(course(479.31, 105, 95, 0) + face))
        upper = (
            mf.CrossSection.hull_points(np.asarray(face)[:, :2])
            .extrude(115.21)
            .translate([0, 0, 547.79])
        )
        upper -= box(200, 1200, -89.5, 89.5, 578, 700)
        seat = rz(bed + upper, 7)
        j.put(key(235, 472 + d), reflect(seat) if i else seat, 1 if i else 7)


def strut2(h):
    # W1555/1571: two raised lands at the back and a long rake
    # returning to the underside of the side ang (W1539).
    grade = (1488.8 - 532) / (1629 + 520)
    tip = lambda h: 1629 - (h - 532) / grade
    # The study profile runs out to a mathematical point. Retain its
    # inclined bearing and projected reach but square off the last
    # 20–24 mm of end grain in a matching shallow seat under the ang.
    return section(
        [
            (-473.8, 1036),
            (-373.8, h),
            (tip(936), h),
            (tip(936), 955),
            (tip(955), 955),
            (tip(1134), 1134),
            (128, 1134),
            (104.6, 1181),
            (-92, 1181),
            (-115.5, 1134),
            (-253, 1134),
            (-277, 1181),
            (-473.8, 1181),
        ],
        795,
        170,
        5,
    )


def second(j):
    leg2(j)
    # The ang at the high side is always last. A vertical plunge leaves a
    # flat bearing, then an upright shoulder ahead of each shoulder bed.
    a, b, c = three(j.take("236:132"), j.take("236:254"), j.take("236:44"), 1001, 1069)
    x, y, z = three(j.through("235:596", 44), j.through("235:1104", 44), j.take("236:60"), 1359, 1426)
    c -= box(-120, 120, 812.19, 1075.19, 500, 931)
    j.put("236:44", c, 4, -0.44523)
    j.put("236:60", z, 4, -0.44523)
    # A 4 mm offset staggers the cross arms. The bed under the second
    # keeps a raised land outside the footprint of the first.
    base = j.block("235:108", keys(235, 126, 138, 150, 162), [a, b, c], foot=831.47, top=935)
    j.put("235:108", base - a - b - c, 0)
    for i in [0, 1]:
        d, e = 508 * i, 122 * i
        k = 7 if i else 1
        axis = 3 if i else 5

        def left(s):
            return reflect(s) if i else s

        lower, h1 = (b, 935) if i else (a, 931)
        upper = y if i else x
        side = j.take(key(236, e + 166))
        high = j.take(key(236, e + 182))
        lower, side = lap(lower, side, 1026)
        upper, high = lap(upper, high, 1381)
        side -= left(rz(box(698.5, 961.5, 650, 940, 350, h1), 5))
        side -= left(rz(box(-131.5, 131.5, 650, 940, 1140, 1288), 5))
        j.skip(key(235, d + 362))
        strut = left(strut2(h1))
        side -= strut
        j.put(key(235, d + 362), strut, axis)
        delta = rot(np.array([0, 37, 0.0]), np.pi * 5 / 8)
        if i:
            delta[0] *= -1
        j.put(
            key(235, d + 296),
            j.block(
                key(235, d + 296),
                keys(235, d + 314, d + 326, d + 338, d + 350),
                [strut],
                foot=827,
                top=h1,
                delta=delta,
            ),
            k,
        )
        j.put(
            key(235, d + 406),
            j.block(
                key(235, d + 406),
                keys(235, d + 424, d + 436, d + 448, d + 460),
                [side],
                delta=delta * 17 / 37,
            ),
            k,
        )
        seat = j.block(
            key(235, d + 530),
            keys(235, d + 548, d + 560, d + 572, d + 584),
            [lower, side],
            foot=834.31,
            top=h1,
        )
        j.put(key(235, d + 530), seat, k)
        cap = j.stock[key(235, d + 640)][1]
        upper -= cap
        upper -= j.stock["233:586N" if i else "233:1572"][1]
        j.put(key(236, e + 132), lower, k)
        j.put(key(235, d + 596), upper, k)
        j.put(key(236, e + 166), side, axis, -0.44523)
        j.put(key(236, e + 182), high, axis, -0.44523)


def face_box(level, x0, x1, d0, d1, h0, h1):
    from eave_stock import R, T

    run = R[level] * T
    return rz(box(x0 - run, x1 - run, d0, d1, h0, h1), 1)


def joint_posts_2(j):
    # Exterior regular bays, not the angled corner. A first pair of
    # horizontal crossings, two raking arms and a level return at the nose.
    for i, x in enumerate((-2081, 2081)):

        def cross(n):
            return key(233, n + 944 * i)

        def out(n):
            return key(234, n + 120 * i)

        def block(n, ears, h=None, cut=()):
            return j.block(cross(n), [cross(a + n) for a in ears], cut, foot=h)

        short = (18, 30)
        long = (18, 30, 42, 54)
        a, b = lap(j.take(cross(108)), j.take(out(0)), 327)
        j.put(cross(108), a, 1)
        j.put(out(0), b, 5)
        j.put(cross(0), block(0, long, cut=(a, b)), 1)
        jump = key(234, 1144 + 212 * i)
        a, b = lap(j.take(cross(294)), j.through(jump, 44), 682)
        j.put(cross(294), a, 1)
        j.put(jump, b, 5)
        for n in [66, 144, 186]:
            j.put(cross(n), block(n, short, 455), 5 if n == 66 else 1)
        for n in [330, 372]:
            j.put(cross(n), block(n, short, 810), 1)
        for n in [458, 500]:
            j.put(cross(n), block(n, short, 1160), 1)
        # A flat bed arrests sliding on each sloping timber. Do not cut
        # across the full width at the thin, exposed tip.
        lower = j.take(out(44))
        upper = j.take(out(60))
        ledge = face_box(2, x - 120, x + 120, 698.5, 961.5, 400, 910)
        lower -= ledge
        a, lower = lap(j.take(cross(414)), lower, 1012)
        b, upper = lap(j.take(cross(542)), upper, 1375)
        j.put(cross(228), block(228, long, 810, (a, lower)), 1)
        j.put(cross(414), a, 1)
        j.put(cross(542), b, 1)
        # W2252 is the raking block. W2268 has a level underside.
        # Match the slope of the actual second ang, including its footprint.
        q = rot(j.stock[out(60)][0], -np.pi / 8)
        v = q.reshape(-1, 3)
        p, r = v[np.argmax(v[:, 2] - np.ptp(v[:, 2]) * (v[:, 2] > 1800))], v[np.argmin(v[:, 2])]
        grade = (p[2] - r[2]) / (p[1] - r[1])
        assert -0.433 < grade < -0.431

        def rake(v):
            q = rot(v, -np.pi / 8)
            q[:, 2] += (q[:, 1] - p[1]) * grade + p[2] - 1061.80
            return rot(q, np.pi / 8)

        base = block(670, short, cut=(upper,))
        seat = base.warp_batch(rake)
        j.put(cross(670), seat, 5, grade)
        # The bottom extends past both sides of the ang. Only the horizontal
        # width in contact bears. Leave a shoulder at the downhill stop.
        cut = face_box(2, x - 112, x + 112, 1205, 1395, 954.8, 1260)
        lower = lower - seat
        lo, hi = lap(j.take(cross(928)), j.take(out(76)), 1326)
        j.put(cross(712), block(712, long, cut=(lo, hi)), 5)
        for n in [778, 820, 862]:
            ears = long if n == 862 else short
            cap = j.block(cross(n), [cross(a + n) for a in ears], top=1590, foot=1460.64)
            j.put(cross(n), cap - j.stock["237:0"][1], 1)
        upper -= j.out[cross(712)][0]
        upper -= plane(lo, 1200.64, 1200)
        j.put(cross(928), lo, 5)
        j.put(out(76), hi, 1)
        j.put(out(44), lower, 5, grade)
        j.put(out(60), upper, 5, grade)


def joint_posts_5(j):
    # The short paired sticks inside the fifth-level ludou are only
    # 134.6 high. Their top is flush with the ears, below the first jump.
    soffit = j.stock["586:0"][1]
    for i in (0, 1):

        def cross(n):
            return key(582, n + 606 * i)

        def block(n, count, bottom, cut=(), **kw):
            ears = [cross(n + 18 + 12 * k) for k in range(count)]
            return j.block(cross(n), ears, cut, foot=bottom, **kw)

        a, b = lap(j.take(cross(66)), j.take(cross(118)), 296.6)
        j.put(cross(66), a, 1)
        j.put(cross(118), b, 5)
        j.put(cross(0), block(0, 4, None, (a, b), height=363.9), 1)
        name = key(583, 324 + 232 * i)
        a, b = lap(j.take(cross(170)), j.through(name, 48), 492.1)
        j.put(cross(170), a, 1)
        j.put(name, b, 5)
        for n in [206, 248]:
            j.put(cross(n), block(n, 2, 620.30), 1)
        for n in [290, 332]:
            j.put(cross(n), block(n, 2, 991.50), 1)
        name = key(583, 52 * i)
        a, b = lap(j.take(cross(590)), j.take(name), 861.1)
        j.put(cross(590), a, 5)
        j.put(name, b, 1)
        j.put(cross(374), block(374, 4, 620.3, (a, b)), 5)
        for n in [440, 482, 524]:
            cap = block(n, 4 if n == 524 else 2, 995.1, top=1130)
            j.put(cross(n), cap - soffit, 5 if n == 524 else 1)


def middle_5(j):
    def block(n, count, bottom, cut=(), **kw):
        name = key(582, n)
        ears = keys(582, *[n + 18 + 12 * k for k in range(count)])
        return j.block(name, ears, cut, foot=bottom, **kw)

    # Combine the two returns of the plinth, with a single saddle on top.
    plinth = join(*(j.take(k) for k in keys(582, 1212, 1224, 1240)))
    j.put("582:1212", plinth, 1)
    half = below(j.take("582:1322"), 415.3)
    pad = above(below(j.take("583:104"), 415.3), 325.3)
    a, b = lap(half, pad, 370)
    front = above(remap(j.take("582:1374"), 426.30, 438), 374)
    front = front - j.stock["583:116"][1]
    b, front = lap(b, front, 390)
    base = block(1256, 4, None, (a, b, front))
    j.put("582:1256", base, 1)
    j.put("582:1322", a, 1)
    j.put("583:104", b, 5)
    j.put("582:1374", front, 1)
    a, b = lap(j.take("582:1428"), j.take("583:116"), 544.5)
    j.put("582:1428", a, 1)
    j.put("583:116", b, 5)
    # The 2081.3 mm profile is carved in the fascia (yin-ke), not a
    # 48 mm wide, independently suspended beam. Keep its relieved front
    # and join it to the backing when housing the arms in underlay().
    bar = j.take("582:1548")
    arm = j.take("583:168")
    wing, arm = lap(j.take("582:1684"), arm, 882)
    # Li fig. 1 and 24: the middle of this bay has a second turned end
    # below a single seat and a short cap. Only the flanking post sets
    # have the bamboo cut. The rear linggong is in carve-returns.py.
    j.skip("582:1898", "582:1736", "583:272", *keys(582, 1748, 1766, 1778, 1790, 1808, 1820))

    # Keep the original roll right up to its bearing, drawing its nose
    # back to the front of the foot. The second arm still crosses the
    # rib on the first jump and runs back to the existing interior return.
    # A flat landing cut behind the roll must not tilt the whole arm.
    # Introduce a step outside the wing before clipping the crown.
    def nose_roll(q):
        v = rot(q, -np.pi / 8)
        tip = v[:, 1] > 500
        v[tip, 1] -= 39.65
        roll = tip & (v[:, 2] < 1000)
        v[roll, 2] = 779.5 + 0.65 * (v[roll, 2] - 779.5)
        return rot(v, np.pi / 8)

    arm = arm.warp_batch(nose_roll)
    seat = j.take("582:1832").translate([0, 0, 947.7 - 1005.678])
    arm = arm - seat - face_box(5, -120, 120, 558.50, 1000, 947.7, 1500)
    # Preserve a full tongue through the backing up to the middle lap.
    arm -= face_box(5, -120, 120, -108, 99, 550, 911.6)
    j.relief = rz(
        rz(bar, -1).warp_batch(
            lambda v: np.column_stack((v[:, 0], np.where(v[:, 1] < 75, 0, v[:, 1]), v[:, 2]))
        ),
        1,
    )
    j.put("582:1684", wing, 1)
    j.put("583:168", arm, 5)
    j.put("582:1386", block(1386, 2, 673.8, (arm, wing)), 5)
    for n in [1464, 1506]:
        j.put(key(582, n), block(n, 2, 673.8), 1)
    for n in [1600, 1642]:
        j.put(key(582, n), block(n, 2, 1043.7), 1)
    j.skip(*keys(582, 1850, 1862, 1874, 1886))
    rear = face_box(5, -136.35, 136.35, 512.9, 573.85, 1041.7, 1124.32)
    lip = face_box(5, -136.35, 136.35, 749.85, 810.8, 1041.7, 1124.32)
    j.put("582:1832", join(seat, rear, lip), 1)
    cap = j.take("583:220")

    def to_outer(q):
        v = rot(q, -np.pi / 8)
        v[:, 1] = np.where(v[:, 1] > 340.2, 749.85, 573.85)
        v[:, 2] = 1044.72 + (v[:, 2] - 1082.5) * 0.61
        return rot(v, np.pi / 8)

    j.put("583:220", cap.warp_batch(to_outer) - j.stock["586:0"][1], 1)


def candidate(a, b, tol=0.008):
    l, r = solid_limits(a)
    m, n = solid_limits(b)
    return (np.minimum(r, n) - np.maximum(l, m) > tol).all()


def subtract(s, obs):
    parts = [p for p in obs if candidate(s, p) and (s ^ p).volume() > 12]
    if not parts:
        return s
    return M.batch_boolean([s, *parts], mf.OpType.Subtract)


def frame_clearance(j, d, ids):
    # Collect real crossing members from this face and both corner
    # instances. Work in the same corner frame as the diagnostic rays.
    from eave_stock import R, Y, C

    boards = {}
    arms = []
    h = j.level
    shift = [0, R[h] / C, Y[h]]

    def other(s):
        return rz(s.translate(shift), 2).translate(-np.asarray(shift))

    for sid in ids:
        for k, ix, t in pieces(sid, d[sid]):
            q = hip(t, h)
            if k in j.used:
                count = j.partial.get(k)
                if count is None or len(t) == count:
                    continue
                q = q[count:]
            s, st = mm(q)
            if s is None:
                continue
            if sid in (first[h], first[h] + 1):
                arms.append(s)
            elif sid in (first[h] + 2, first[h] + 3):
                arms.extend([s, other(s)])
            else:
                boards[k] = s
    for n, (s, k, g) in j.out.items():
        arms.append(s)
        if int(n.split(":")[0]) in (first[h] + 2, first[h] + 3):
            arms.append(other(s))
    return arms, boards


def underlay(j, d, report=False):
    h = j.level
    sid = first[h] + 4
    piecesToFit = list(range(first[h], sid + 1))
    if h == 2:
        piecesToFit += [216, 240, 249]
    elif h == 5:
        piecesToFit += [565, 589]
    arms, b = frame_clearance(j, d, piecesToFit)

    def finish(k, s, stuff, ignore=0):
        # Mitres must stop on the bisector on both ends even where a
        # previous backing board was drawn through the neighbouring face.
        from eave_stock import R, C

        s = s.trim_by_plane((-1, 0, 0), 0).trim_by_plane((1, 1, 0), -R[h] / (C * np.sqrt(2)))
        fitted = flat(subtract(s, stuff))
        parts = fitted.decompose()
        keep = [p for p in parts if p.volume() > ignore and min(np.ptp(solid_limits(p), axis=0)) > 1.2]
        if report:
            print(
                k,
                "stock",
                round(val(s), 3),
                "parts",
                len(parts),
                "keep",
                len(keep),
                "tri",
                sum(p.num_tri() for p in keep),
                "discard",
                round(sum(val(x) for x in parts) - sum(val(x) for x in keep), 5),
            )
        if keep:
            j.put(k, join(*keep), 1)
        return fitted

    if h == 2:
        # The angular heel meets the back of this ring. This is upstream
        # of the outermost bearing visible at the b2 plate.
        for k in ["237:336", "240:0"]:
            j.skip(k)
            finish(k, b[k], arms, 400)
    # The returns from the inner columns are part of other batches.
    # They stop just inside the wall but their shoulders cut both leaves.
    from eave_stock import R, C

    shift = np.array([0, R[h] / C, 0])
    extra = []
    for n, s in b.items():
        if n.startswith("240:" if h == 2 else "589:") or n == "249:0":
            extra.extend([s, rz(s.translate(shift), 2).translate(-shift)])
    full = []
    for offset in {2: [348, 372, 396, 420, 444, 468], 5: [394]}[h]:
        k, k2 = keys(sid, offset, offset + (12 if h == 2 else 324))
        j.skip(k, k2)
        # The stock is a compound of stepped courses. Union its
        # individual solids before intersecting the next housing.
        board = flat(join(*b[k].decompose(), b[k2]))
        if h == 5:
            board = flat(board + j.relief)
        full.append(board)
        finish(k, board, arms, 2000)
    if h == 2:
        panels = keys(216, 12, 24, 36, 48)
        j.skip(*panels)
        finish(panels[0], below(flat(join(*[b[k] for k in panels])), 2760.45), arms + full + extra, 2000)
    if h == 5:
        # The enclosed boards stop at the adjacent head ring and ceiling.
        # Join the two overlapping cap profiles before letting in the heads.
        panels = keys(565, 12, 24, 96)
        j.skip(*panels)
        finish(panels[0], flat(join(*[b[k] for k in panels])), arms + full + extra, 2000)
        # The original lower inset consists of five single planes.
        # Their painted front is retained, the back stops at the lime.
        for n in range(384, 394, 2):
            name = key(586, n)
            j.skip(name)
            p = j.stock[name][0].reshape(-1, 3)
            q = M.hull_points(np.vstack((p, p + [-0.028 * -382.68343, -0.028 * 923.87953, 0])))
            finish(name, q, arms + full, 800)


def whole(d, l):
    # Keep both mitres of long boards, not just the near end in the
    # inspection volume.
    p = gather(d, l)
    other = {2: [216, 240], 5: [565, 589, 566]}.get(l, [])
    for sid in [first[l], first[l] + 1, first[l] + 4, *other]:
        for k, ix, t in pieces(sid, d[sid]):
            q = hip(t, l)
            if k not in p:
                m, st = mm(q)
                p[k] = (q, m, st, ix, *bounds(q))
    if l == 5:
        k, ix, t = next(pieces(598, d[598]))
        q = hip(t, l)
        m, st = mm(q)
        p[k] = (q, m, st, ix, *bounds(q))
    return p


def clean(s):
    from scipy.spatial import cKDTree
    from eave_stock import split_edges

    # Collapse the micron-wide line where two old float32 vertices define
    # one arris. Split a bordering triangle at an existing T junction if
    # dropping a collinear face exposed that edge. Never fill a visible gap.
    m = s.to_mesh64()
    v = m.vert_properties[:, :3].copy()
    ix = np.arange(len(v))
    for a, b in sorted(cKDTree(v).query_pairs(0.035)):
        ix[ix == ix[b]] = ix[a]
    f = ix[m.tri_verts]
    f = f[~(f == np.roll(f, 1, axis=1)).any(axis=1)]
    a, b, c = v[f].transpose(1, 0, 2)
    alt = np.linalg.norm(np.cross(b - a, c - a), axis=1) / np.linalg.norm(
        v[f] - np.roll(v[f], 1, axis=1), axis=2
    ).max(1)
    v, f = split_edges(v, f[alt > 0.0048])
    result = M(mf.Mesh64(v.copy(), f.astype("u8")))
    assert (
        result.status() == mf.Error.NoError
        and abs(result.volume() - s.volume()) < 0.0001 * s.volume() + 250
    )
    return result


def serial(s, k, slope):
    m = clean(s).to_mesh64()
    p = np.rint(m.vert_properties * 100).astype(int)
    pt, back = np.unique(p, axis=0, return_inverse=True)
    f = back[m.tri_verts].astype("u8")
    a, b, c = pt[f].transpose(1, 0, 2)
    assert np.all(np.linalg.norm(np.cross(b - a, c - a), axis=1) > 0)
    body = M(mf.Mesh64(pt / 100, f.copy()))
    assert body.status() == mf.Error.NoError
    return [int(k), slope, pt.flatten().tolist(), f.flatten().tolist()]


def strips(a):
    a = np.array(sorted(a))
    return [int(v) for g in np.split(a, np.where(np.diff(a) > 1)[0] + 1) for v in (g[0], len(g))]


def map_pieces(j, other):
    # Streamed stock and the lower-poly overview have independent buffers.
    # Match real extents, never assume proportional offsets between them.
    pair = {}
    for k in sorted(j.used):
        p, _, _, f, a, b = j.stock[k]
        sid = int(k.split(":")[0])
        if k in ("235:596", "235:1104"):
            a, b = bounds(p[:44])
        choices = [
            (max(abs(low - a).max(), abs(high - b).max()), key)
            for key, (_, _, _, _, low, high) in other.items()
            if key.split(":")[0] == str(sid) and not key.endswith("N")
        ]
        err, key = min(choices)
        assert (
            err < (17 if k in ("234:44", "234:60", "234:164", "234:180") else 16)
            and key not in pair.values()
        ), (k, key, err)
        pair[k] = key
    return pair


def templates(l, hi, lo):
    d = whole(hi, l)
    k = whole(lo, l)
    j = CutList(d, l)
    {2: second, 5: fifth}[l](j)
    if l == 2:
        joint_posts_2(j)
    if l == 5:
        joint_posts_5(j)
        middle_5(j)
    if l == 5:
        # Liang, top roof and well. The gallery has no flat ceiling,
        # and the two north-south frames cannot be tiled radially.
        j.skip(*keys(566, 0, 8), *keys(589, *range(60, 420, 12)), *keys(565, 36, 48, 60, 72, 84))
    underlay(j, hi)
    lookup = map_pieces(j, k)
    floor = {}
    for name, (s, ax, slope) in j.out.items():
        sid, n = map(int, name.split(":"))
        try:
            floor.setdefault(sid, {})[n] = serial(s, ax, slope)
        except Exception:
            print("error", name)
            raise
    high, low = defaultdict(list), defaultdict(list)
    for name in sorted(j.used):
        n = int(name.split(":")[0])
        a, b = d[name][3], k[lookup[name]][3]
        if name in j.partial:
            a = a[: j.partial[name]]
            b = b[: min(j.partial[name], len(b))]
        high[n].extend(a)
        low[n].extend(b)
    # The fourth inward arm occurs only at the east and west
    # corners. Fit those four in the non-radial attic.
    if l == 5:
        for g in (high, low):
            g[588].extend(range(244, 260))
    # Former two-triangle underside cards corresponding to the changed
    # seats are separate in the overview and in the full GLB.
    dark = 710 + l
    backs = {2: [108, 18, 130, 28, 162, 10, 184, 16, 202, 10], 5: [54, 56]}[l]
    for i, n in zip(backs[::2], backs[1::2]):
        high[dark].extend(range(i, i + n))
        low[dark].extend(range(i, i + n))
    if l == 5:
        low[586].extend(range(50))
    # The unbatched GLB groups each storey separately, including the
    # otherwise shared dark soffits. Other full stock matches the stream.
    raw = {
        566: [20, 0, 20],
        216: [48, 0, 48],
        565: [164, 0, 164],
        712: [30, 0, 16, 18, 10],
        715: [2, 0, 2],
        598: [184, 0, 184],
        589: [420, 60, 360],
    }
    pack = {}
    for n in sorted(high):

        def spec(source, target):
            a = target[n]
            return [len(source[n]["ix"]) // 3, *strips(a)]

        near, far = spec(hi, high), spec(lo, low)
        stock = mesh(hi[n])[high[n]]
        y = round(stock[:, :, 2].min())
        pack[n] = {
            "mat": hi[n]["mat"],
            "level": l,
            "y": y,
            "near": near,
            "far": far,
            "full": raw.get(n, near),
            "stock": floor.get(n, {}),
        }
        if n == 565:
            pack[n]["extra"] = [[60, 0, 60], 47706]
        if n == 712:
            pack[n]["backs"] = [[76, 0, 18, 22, 28, 54, 10], 21272]
        if n == 715:
            pack[n]["backs"] = [[54, 0, 54], 46483]
        print(
            n, len(high[n]), len(low[n]), "->", sum(len(p[-1]) // 3 for p in floor.get(n, {}).values())
        )
    return pack


def production():
    import subprocess

    hi, lo = data(), data(False)
    layers = [templates(l, hi, lo) for l in (2, 5)]
    rail = json.loads(subprocess.check_output(["node", "scripts/corner-purlin.mjs", "fifth"], cwd=ROOT))
    return [rail, *layers]


if __name__ == "__main__":
    import sys

    name = ROOT / "src/eave-stock.json"
    out = json.dumps(production(), ensure_ascii=False, separators=(",", ":")) + "\n"
    if "--check" in sys.argv:
        assert name.read_text() == out
    else:
        dest = name.with_suffix(".tmp")
        dest.write_text(out)
        dest.replace(name)
