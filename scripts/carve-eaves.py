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
    HIP_RAFTERS,
    COURSE_RAFTERS,
    mesh,
    pieces,
    mm,
    bounds,
    json,
    defaultdict,
)

from roof_rings import house_hip
import sill_frame
import rear_arm_seats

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


def extend_second_board(board, course):
    # The backing blanks stop at the outside of the *upper* pair of
    # blocks. That cut across all three courses was visible as a black
    # rectangle in c2 and ne2. Extend each piece to its own bed before
    # subtracting the actual paired arms, ears and diagonal returns.
    # Keep the original mitres and depths on both sides of the joint.
    origin = placed(2, 0)
    direction = placed(2, 1) - origin

    def extend(p):
        u = (p - origin) @ direction
        end = np.abs(np.abs(u) - 1003) < .02
        t = np.sign(u[end]) * [340, 686, 940][course]
        p = p.copy()
        p[end] += (t - u[end])[:, None] * direction
        return p

    # Behind each exposed lime strip the stock lining ended 6 mm
    # below the next timber. Close it after separating the blanks,
    # before scribing the bottom of the next course against the arms.
    top = round(solid_limits(board)[1, 2], 2)
    return remap(board.warp_batch(extend), top, top + 6)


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
        if h == 2:
            board = extend_second_board(board, ((offset - 348) // 24) % 3)
        else:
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
    if l != 2:
        beam = 598 if l == 5 else HIP_RAFTERS[l][0]
        k, ix, t = next(pieces(beam, d[beam]))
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
        if sid == 121:
            continue
        if k in ("235:596", "235:1104"):
            a, b = bounds(p[:44])
        choices = [
            (max(abs(low - a).max(), abs(high - b).max()), key)
            for key, (_, _, _, _, low, high) in other.items()
            if key.split(":")[0] == str(sid) and not key.endswith("N")
        ]
        err, key = min(choices)
        assert (
            err
            < (
                17
                if k
                in ("157:44", "157:60", "157:164", "157:180", "234:44", "234:60", "234:164", "234:180")
                else 16
            )
            and key not in pair.values()
        ), (k, key, err)
        pair[k] = key
    return pair


def adjacent(s, l=0, turn=1):
    from eave_stock import R, C

    v = np.array([0, R[l] / C, 0])
    return rz(s.translate(v), 2 * turn).translate(-v)


def octagon(l, depth, width, bottom, height):
    from eave_stock import R, T

    p = []
    for sign in (1, -1):
        d = depth + sign * width / 2
        x = (R[l] + d) * T
        p.extend([placed(l, side * x, d)[:2] for side in (sign, -sign)])
    return mf.CrossSection.hull_points(p).extrude(height).translate([0, 0, bottom])


def rear0(j):
    # Liang's rear luohan fang crosses the interior heads at the second
    # jump. It is a single mitred run, not a second set of porch beams.
    z = 1287
    rail = octagon(0, -845, 170, z, 190)
    corner = j.stock["123:512"][1]
    heads = [j.out[k][0] for k in keys(119, 564, 1144)] + [corner, adjacent(corner)]
    j.put("123:21859", subtract(rail, heads), 1)
    # Use the checked cap and shoulder sizes of the outer jump.
    names = keys(119, 414, 432, 444)
    blank = join(*[j.stock[v][1] for v in names])
    a, b = solid_limits(blank)
    idx = 0

    def place(x, high, n):
        nonlocal idx
        seat = blank.translate(placed(0, x, -845) - placed(0, -2641, 850))
        low = seat.bounding_box()[2]
        h = j.stock[key(120, n)][1].bounding_box()[5] if n else high
        h = round(h, 2)

        def move(w):
            v = w.copy()
            v[:, 2] = np.where(
                w[:, 2] > 1282, w[:, 2] + z - 1289.61, h + (w[:, 2] - low) * (z - h) / (1289.61 - low)
            )
            return v

        j.put(key(119, 23100 + idx), seat.warp_batch(move), 1)
        idx += 1

    for sign in [1, -1]:
        for x in [1811, 2641]:
            place(sign * x, 0, 872 if sign == 1 else 664)
        for x in [3892.5, 4216, 4539.5]:
            place(sign * x, 0, 1456 if sign == 1 else 1340)
        place(sign * 5400, 1174, None)
        place(sign * 790, 1162.24, None)
    place(0, 0, 1224)


def placed(l, x, d=0, h=0):
    from eave_stock import R, T

    return rot(np.array([x - R[l] * T, d, h]), np.pi / 8)


def extend_porch(j):
    # Rejoin each of the two full-depth beams behind the column.
    for side, back, n in [(-1, 456, 564), (1, 484, 1144)]:
        k = key(119, n)
        name = key(123, back)
        tail = j.take(name)
        tip, orient, _ = j.out.pop(k)
        z0, z1 = solid_limits(tip)[:, 2]
        t = section([(-165, 930), (154, 930), (444, z0), (595, z0), (595, z1), (-165, z1)], 0, 170, 5)
        j.put(k, join(tail, tip, t.translate(placed(0, 2226 * side))), orient)
    # The oblique infill pair goes through the central crossing.
    p = placed(0, 0)
    for k in keys(120, 264, 292):
        arm, a, _ = j.out.pop(k)
        q = arm.to_mesh64().vert_properties
        j.put(k, M.hull_points(np.vstack([q, 2 * p * [1, 1, 0] + q * [-1, -1, 1]])), a)
    n = "120:1000"
    lower, a, _ = j.out.pop(n)
    # Raise the run between the forward and inward jump shoulders.
    h = lower.bounding_box()[5]
    high = section([(-699, h - 2), (-677, 916.24), (677, 916.24), (699, h - 2)], 0, 166, 5).translate(p)

    def longer(v):
        q = rot(v - p, -np.pi / 8)
        x = q[:, 0]
        q[:, 0] = np.sign(x) * (abs(x) + np.maximum(abs(x) - 83, 0) * (571 - 458) / (458 - 83))
        return rot(q, np.pi / 8) + p

    j.put(n, join(lower.warp_batch(longer), high), a)


def porch_crosstie(j):
    s, t = keys(123, 432, 444)
    # Whole face of the upper pillar-line timber, between returns.
    from eave_stock import R, C

    def width(p):
        u = rot(p, -np.pi / 8)
        u[:, 2] = np.maximum(930.0, np.where(u[:, 2] < 1020, 930, u[:, 2]))
        # keep the mitre on the existing stock
        return rot(u, np.pi / 8)

    tie = join(j.take(s).warp_batch(width), j.take(t))
    n0, n1 = keys(120, 264, 292)
    l, a, _ = j.out.pop(n0)
    h, b, _ = j.out.pop(n1)
    l, tie, h = three(l, tie, h, 996, 1075)
    j.put(n0, l, a)
    j.put(n1, h, b)
    for k in keys(119, 564, 1144):
        arm, a, _ = j.out.pop(k)
        tie, arm = lap(tie, arm, 1030)
        j.put(k, arm, a)
    sh = np.array([0, R[0] / C, 0])
    fixed = []
    for n, (v, *_) in j.out.items():
        if int(n.split(":")[0]) in (121, 122):
            fixed.extend([v, rz(v.translate(sh), 2).translate(-sh)])
    for k in keys(123, 512):
        v = j.stock[k][1]
        fixed.extend([v, rz(v.translate(sh), 2).translate(-sh)])
    j.put(s, subtract(tie, fixed), 1)


def slotted(j, seq, span, count, **kw):
    k = key(seq, span)
    return j.block(k, keys(seq, *[span + 18 + 12 * i for i in range(count)]), **kw)


def crossing(j, low, high, height=None):
    a, ka, sa = j.out.pop(low)
    b, kb, sb = j.out.pop(high)
    if height is None:
        bounds = solid_limits(a ^ b)
        height = round(bounds[:, 2].mean(), 2)
        assert np.ptp(bounds[:, 2]) > 60, (low, high, bounds)
    x, y = lap(a, b, height)
    j.put(low, x, ka, sa)
    j.put(high, y, kb, sb)


def stock_arm(j, seq, ns, k=None):
    for q in keys(seq, *ns):
        j.put(q, j.take(q), k)


def split_arm(j, seq, n, k=5):
    name = key(seq, n)
    chunks = sorted(j.take(name).decompose(), key=lambda m: -m.volume())
    assert len(chunks) == 2, name
    j.put(name, chunks[0], k)
    j.put(key(seq, n + 20000), chunks[1], 1)


def regular0(j):
    A = lambda n: key(119, n)
    B = lambda n: key(120, n)
    stock_arm(j, 119, [108, 294, 688, 874, 1280, 1400, 1594, 2176, 2362, 2812, 2998], 1)
    stock_arm(j, 119, [564, 1144, 1864, 2632, 3268], 5)
    stock_arm(j, 120, [44, 132, 220, 408, 540], 1)
    stock_arm(j, 120, [0, 88, 176, 320, 364, 452, 496], 5)
    for n, x in [(2362, -4216), (2998, 4216)]:
        # Adapt the lateral extent to the two end seats before cutting
        # the neighbouring oblique returns at the corner.
        m, ax, _ = j.out.pop(A(n))
        pos = placed(0, x)

        def width(points):
            q = rot(points - pos, -np.pi / 8)
            q[:, 0] = np.sign(q[:, 0]) * np.interp(abs(q[:, 0]), [0, 509.5, 789.5], [0, 427, 560])
            return rot(q, np.pi / 8) + pos

        j.put(A(n), m.warp_batch(width), ax)
    for n in [584, 792, 1000]:
        split_arm(j, 120, n)
    for n in [264, 292]:
        x = j.take(B(n))
        j.put(B(n), remap(x, x.bounding_box()[2], 916.24), 7 if n == 264 else 3)
    for n, t in [
        (108, 0),
        (294, 584),
        (688, 88),
        (874, 792),
        (1280, 176),
        (1400, 1000),
        (1594, 1000),
        (2176, 320),
        (2362, 364),
        (2812, 452),
        (2998, 496),
    ]:
        crossing(j, A(n), B(t))
    for n, t in [(44, 564), (132, 1144), (220, 1864), (408, 2632), (540, 3268)]:
        s, a, b = j.out.pop(A(t))
        j.put(A(t), remap(s, s.bounding_box()[5], j.out[B(n)][0].bounding_box()[5]), a, b)
    extend_porch(j)
    for n, t in [(44, 564), (132, 1144), (220, 1864), (408, 2632), (540, 3268)]:
        crossing(j, B(n), A(t))
    porch_crosstie(j)
    # seat height shared with the outward arm
    rail = j.stock["123:0"][1]

    def block(n, num=2):
        k = A(n)
        s = j.stock[k][1]
        z = s.bounding_box()[5]
        count = [0, 580, 1172, 2068, 2704]
        foot = None if n in count else round(s.bounding_box()[2] + 2, 2)
        if n in (2068, 2704):
            foot = 303.5
        cap = z > 1250
        cutters = [
            t
            for name, (t, _, _) in j.out.items()
            if candidate(s.translate([0, 0, 38]), t) and t.bounding_box()[2] > z - 30
        ]
        bedding = n in (330, 372, 910, 952, 1630, 1672, 2398, 2440, 3034, 3076)
        if cap:
            top = round(z + 12, 2)
            cutters.append(rail)
        else:
            top = 930 if bedding else None
        shift = None
        if n in (2398, 2440, 3034, 3076):
            x = (-4216 if n < 3000 else 4216) + (-461.55 if n in (2398, 3034) else 461.55)
            z = solid_limits(s).mean(axis=0)
            shift = placed(0, x, 0, z[2]) - z
        shape = slotted(j, 119, n, num, cutters=cutters, foot=foot, top=top, delta=shift)
        if cap:
            shape = shape - rail
        if not cap:
            shape = subtract(shape, [v for v, _, _ in j.out.values()])
        if n in (1444, 1486):

            ctr = placed(0, 0)
            # Mirror the diagonal bearings to the rear of the same cross.
            block = rz(shape.translate(-ctr), 8).translate(ctr)
            j.put(key(119, n + 20000), subtract(block, [v for v, _, _ in j.out.values()]), 1)
        j.put(k, shape, 7 if n == 1880 else 3 if n == 1946 else 1)

    for start in [0, 580, 2068, 2704]:
        for off in [0, 66, 144, 186, 228, 330, 372, 414, 456, 498]:
            block(start + off, 4 if off in (0, 228, 498) else 2)
    for n in [1172, 1238, 1316, 1358, 1444, 1486, 1528, 1630, 1672, 1714, 1756, 1798, 1880, 1946]:
        block(n, 4 if n in (1172, 1528, 1798, 1880, 1946) else 2)

    for m, k in [(228, 564), (808, 1144)]:
        at = placed(0, 0, 850, 0) - placed(0, 0)
        low = j.stock[A(m)][1].translate(-at)
        w = low.bounding_box()
        low = remap(low, w[5], 930)
        tips = [j.stock[t][1].translate(-at) for t in keys(119, *[m + 18 + i * 12 for i in range(4)])]
        body = above(join(low, *tips), 814.31)
        j.put(A(21000 + k), subtract(body, [v for v, _, _ in j.out.values()]), 1)
    rear0(j)
    porch_backing(j)


def short_posts(j):
    # Xiao II §3.3.2. Wang 106–109, 30333–35 and 31505: a vertical
    # short post with low independent returns. In the second storey
    # 33366–67 show a different support, a continuous raised saddle.
    # Fit the existing bearing heights, not the survey file's datum.
    l = j.level
    sid, starts = {0: (119, (2012, 2648)), 1: (156, (1888,)), 2: (233, (1888,))}[l]
    for n in starts:
        bed = j.take(key(sid, n))
        centre = np.mean(np.array(bed.bounding_box()).reshape(2, 3), axis=0)
        x = round(rot(centre - placed(l, 0), -np.pi / 8)[0], 2)
        j.skip(*keys(sid, n + 12, n + 28))
        stem = key(sid, n + 44)
        top = round(j.take(stem).bounding_box()[5], 2)
        if l == 2:
            # The measured curve turns back under the outer roll.
            # Retain the lower shoulder under the 279.6 mm post.
            # The front lime field is scribed from this same contour.
            half = json.loads((ROOT / "src" / "second-saddle.json").read_text())
            rim = [(-u, h) for u, h in reversed(half)] + half
            j.put(key(sid, n), section(rim, 0, 364.52, 1).translate(placed(l, x)), 1)
            r, base = half[0]
        else:
            # Approximate the two low curls. Neither end is a triangular
            # brace and neither sits underneath the central post.
            r, base = 163, 0
            rim = [(r, 0), (r, 120.5), (272, 108), (363, 80), (400, 68), (442, 70),
                   (475, 63), (524, 45), (550, 42), (595, 52), (608, 48), (616, 33), (619.35, 0)]
            for k, sign in ((12, -1), (28, 1)):
                profile = [(u * sign, h) for u, h in rim]
                j.put(key(sid, n + k), section(profile, 0, 326, 1).translate(placed(l, x)), 1)
        j.put(stem, face_box(l, x - r, x + r, -r, r, base, top), 9)


def porch_backing(j):
    # Liang, section on rufu. Wang 30311 and 31182 run in depth
    # above the column and hip beams, respectively. Maintain their
    # common bed through the lap with the continuous rear course.
    rail, _, _ = j.out.pop("123:21859")
    for side, i in [(-1, 0), (1, 1)]:
        # Retain the installed offset of the inner post instead of
        # centring a narrow upper stick over only one end of a skew beam.
        half = 65.57
        block = j.out[key(119, 498 + 580 * i)][0]
        q = section(
            [(-3445, 1350), (694, 1350), (700, 1294), (782, 1294), (782, 1553.73), (-3445, 1553.73)],
            0,
            2 * half,
            5,
        )
        body = q.translate(placed(0, side * 2226))

        def offset(p):
            a = p.copy()
            direction = placed(0, 1) - placed(0, 0)
            a += ((rot(a, -np.pi / 8)[:, 1] * 0.0326) * side)[:, None] * direction
            return a

        body = body.warp_batch(offset)
        rail, body = lap(rail, body, 1414)
        j.put(key(119, 23200 + i), body - j.stock["123:0"][1] - block, 5)
    # Continue the uppermost arm through the wall. Retain both the
    # existing three-way lap at the nose and the full 420 mm below.
    tip = j.out.pop("121:216")[0]
    tail = box(-71, 71, -3728, 752, 1350, 1526)
    raw = rail
    opposite = adjacent(tail)
    rail, tail = lap(rail, tail, 1414)
    rail, _ = lap(rail, opposite, 1414)
    tail = tail - plane(adjacent(raw, 0, -1), -3400, 4814)
    j.put("121:216", join(tip, tail), 4)
    j.put("123:21859", rail, 1)


def porch_angle(j):
    # Two oblique returns pass the corner column and become arms on the opposite side.
    def cross(a, b, c, h, t=85):
        return three(j.take(a), j.take(b), j.take(c), h + t, h + 2 * t)

    for n, r, c, h in [(116, 224, 0, 200), (160, 268, 44, 565)]:
        a, b, d = keys(122, n, r, c)
        for k, v, ang in zip((a, b, d), cross(a, b, d, h), (7, 1, 4)):
            j.put(k, v, ang)
    a, b, e = cross("122:204", "122:312", "122:88", 930, 64)
    x, y, e = three(j.take("121:396"), j.take("121:772"), e, 1015, 1100)
    p, q, c = cross("121:584", "121:960", "121:216", 1295, 63)
    soffit = j.stock["123:0"][1] + j.stock["123:0N"][1]
    for i, (arm, side, top) in enumerate([(x, a, p), (y, b, q)]):
        side, arm = lap(side, arm, 1026)
        j.put(key(121, 396 + i * 376), arm, 7 if i else 1)
        j.put(key(122, 204 + i * 108), side, 1 if i else 7)
        j.put(key(121, 584 + i * 376), top - soffit, 7 if i else 1)
    j.put("122:88", e, 4)
    j.put("121:216", c - soffit, 4)


def common_back(j, d):
    l = j.level
    sid = first[l] + 4
    arms, b = frame_clearance(j, d, list(range(first[l], sid + 1)))
    start, steps = {0: (384, 2), 1: (396, 4), 3: (384, 4), 4: (384, 3)}[l]
    fixed = [v for k, v in b.items() if not start <= int(k.split(":")[1]) < start + steps * 24]
    if l == 0:
        from eave_stock import R, C

        v = np.array([0, R[l] / C, 0])
        fixed.append(rz(b["123:512"].translate(v), 2).translate(-v))
    for i in range(steps):
        q = start + 24 * i
        n, m = keys(sid, q, q + 12)
        j.skip(n, m)
        wall = flat(join(b[n], b[m]))
        if l == 3 and i == 2:
            # Carry the back ends of both column heads across the 6 mm reveal.
            hi = round(solid_limits(wall)[1, 2], 2)
            pads = [face_box(3, x - 135, x + 135, -87, -3, hi - 2, hi + 6) for x in (-1899, 1899)]
            wall = flat(join(wall, *pads))
        if l == 4 and i == 2:
            # Set the panel on three full-width lands, behind the reveal.
            hi = round(solid_limits(wall)[1, 2], 2)
            pads = [
                face_box(l, x - 135, x + 135, -90, -18, hi - 2, hi + 6) for x in (-1862.5, 0, 1862.5)
            ]
            wall = flat(join(wall, *pads))
        # Allow one hundredth mm along the inner and outer faces of
        # the continuous fascia for export to the two floating point meshes.
        if l == 0 and i == 0:
            wall = remap(wall, wall.bounding_box()[2], 559.31)
        cutters = []
        for s in [q for s in getattr(j, "clear", []) for q in [s, adjacent(s, l)]] + arms:
            if candidate(wall, s) and axis(s) == 1 and s.volume() > 5e6:
                u = rz(s, -1)
                y1, y2 = solid_limits(u)[:, 1]
                y = (y1 + y2) / 2
                u = u.translate([0, -y, 0]).scale([1, 1 + (0.024) / (y2 - y1), 1]).translate([0, y, 0])
                if l == 0 and i == 1:
                    h1, h2 = solid_limits(u)[:, 2]
                    if 813 < h2 < 815:
                        u = remap(u, h2, h2 + 0.009)
                if l == 3 and s.volume() > 50e6:

                    h1, h2 = solid_limits(u)[:, 2]
                    for t in (h1, h2):
                        u = remap(u, t, t + 0.015000 * (-1 if t == h1 else 1))
                s = rz(u, 1)
            cutters.append(s)
        g = flat(flat(subtract(wall, cutters + fixed)))
        pieces = [
            v
            for v in g.decompose()
            if v.volume() > 2000
            and min(np.ptp(solid_limits(v), axis=0)) > 1.5
            and (l != 3 or v.volume() > 45000)
        ]

        for r, member in enumerate(sorted(pieces, key=lambda t: t.bounding_box()[0])):
            j.put(n if not r else key(sid, q + 30000 + r), member, 1)


def along(j, k):
    a = j.stock[k][0]
    u = rot(a, -np.pi / 8).reshape(-1, 3)[:, 1:]
    q = u[u[:, 0].argmin()]
    z = u[np.argmin(u[:, 1])]
    p = min((t for t in u if abs(t[0] - q[0]) < 0.1), key=lambda x: x[1])
    m = (z[1] - p[1]) / (z[0] - p[0])
    return m, p[1] - p[0] * m


def rake_seat(j, sid, n, count, upper, grade, bias, height):
    z = j.stock[key(sid, n)][-1][2]
    base = slotted(j, sid, n, count, cutters=[upper])
    h = base.bounding_box()[2]

    def rake(v):
        q = rot(v, -np.pi / 8)
        q[:, 2] = (
            np.minimum(0, q[:, 2] - z) * height / (z - h)
            + np.maximum(0, q[:, 2] - z)
            + q[:, 1] * grade
            + bias
        )
        return rot(q, np.pi / 8)

    return base.warp_batch(rake)


def top_bed(j, sid, n, count, rail, foot, axis=1, raiseby=15):
    k = key(sid, n)
    z = j.stock[k][-1][2]
    bed = slotted(j, sid, n, count, foot=foot, top=round(z + raiseby, 2), cutters=[rail])
    return j.put(k, bed - rail, axis)


def regular1(j):
    a = lambda n: key(156, n)
    b = lambda n: key(157, n)
    rail = j.stock["160:0"][1]
    for i in [0, 1]:
        p = 944 * i
        q = 120 * i

        def c(n):
            return a(n + p)

        def v(n):
            return b(n + q)

        def block(n, count=2, foot=None, top=None, cut=(), ax=1):
            return j.put(c(n), slotted(j, 156, n + p, count, cutters=cut, foot=foot, top=top), ax)

        lower = j.take(v(44))
        upper = j.take(v(60))
        for u, k, h in [(108, v(0), 327), (294, b(404 + 376 * i), 682)]:
            if u == 294:
                split_arm(j, 157, 404 + 376 * i)
                arm = j.out.pop(k)[0]
            else:
                arm = j.take(k)
            s, t = lap(j.take(c(u)), arm, h)
            j.put(c(u), s, 1)
            j.put(k, t, 5)
            if u == 108:
                block(0, 4, cut=(s, t))
        for n, ax in [(66, 5), (144, 1), (186, 1)]:
            block(n, 2, 455, cut=(s, t), ax=ax)
        for n in (330, 372):
            block(n, 2, 810)
        x, h = lap(j.take(c(414)), lower, 1038)
        y, u = lap(j.take(c(542)), upper, 1394)
        j.put(c(414), x, 1)
        j.put(c(542), y, 1)
        m, w = along(j, v(60))
        ml, _ = along(j, v(44))
        xx = -2114 if i == 0 else 2114
        h = h - face_box(1, xx - 140, xx + 140, 707, 993, 400, 910)
        block(228, 4, 810, cut=(x, h))
        for n in (458, 500):
            block(n, 2, 1160, cut=(y,))
        for n in (586, 628):
            block(n, 2, 1518, 1605, cut=(j.stock["160:384"][1],))
        toe = j.take(c(928))
        toe = remap(toe, toe.bounding_box()[5], 1526.95)
        cap, toe = lap(j.take(v(76)), toe, 1397)
        j.put(v(76), cap, 1)
        j.put(c(928), toe, 5)
        hold = block(712, 4, cut=(cap, toe), ax=5)
        for n in (778, 820, 862):
            top_bed(j, 156, p + n, 4 if n == 862 else 2, rail, 1526.95)
        on = rake_seat(j, 156, 670 + p, 2, u, m, w, 107)
        j.put(c(670), on, 5, m)
        j.put(v(44), h - on, 5, ml)
        j.put(v(60), u - hold - plane(toe, 1266.95, 1300), 5, m)
    for n, t, h in [(2052, 240, 655), (2238, 284, 1010)]:
        f, g = lap(j.take(a(n)), j.take(b(t)), h)
        j.put(a(n), f, 1)
        j.put(b(t), g, 5)
        if t == 240:
            j.put(a(1944), slotted(j, 156, 1944, 4, cutters=[f, g], foot=351.5), 1)
    for n in (2010, 2088, 2130):
        j.put(a(n), slotted(j, 156, n, 2, foot=783, cutters=[f, g]), 5 if n == 2010 else 1)
    for n in (2274, 2316):
        j.put(a(n), slotted(j, 156, n, 2, foot=1138), 1)
    lower, upper = j.take(b(328)), j.take(b(344))
    m, w = along(j, b(344))
    ml, _ = along(j, b(328))
    tie = j.take("160:384")
    tie, upper = lap(tie, upper, 1714)
    j.put("160:384", tie, 1)
    lower = lower - face_box(1, -111, 111, 707, 993, 400, 1238)
    u, lower = lap(j.take(a(2358)), lower, 1363)
    j.put(a(2172), slotted(j, 156, 2172, 4, foot=1138, cutters=[u, lower]), 1)
    j.put(a(2358), u, 1)
    for n in (2402, 2444):
        j.put(a(n), slotted(j, 156, n, 2, foot=1488, top=1605, cutters=[tie]), 1)
    on = rake_seat(j, 156, 2486, 4, upper, m, w, 107)
    j.put(a(2486), on, 5, m)
    j.put(b(328), lower - on, 5, ml)
    cap = j.take(b(360))
    cap = remap(cap, cap.bounding_box()[5], 1650)
    j.put(b(360), cap - rail, 1)
    f = j.take(a(2552))
    f = remap(f, f.bounding_box()[2], 1461)
    hold = j.put(
        a(2552),
        join(f, *[j.take(a(n)) - plane(cap, 1000, 1400) for n in [2570, 2582, 2594, 2606]]) - rail,
        5,
    )
    j.put(b(344), upper - hold, 5, m)


def stretch_end(s, k, o, d):
    def extend(x):
        v = rot(x, -k * np.pi / 8)
        v[np.abs(v[:, 0] - o) < 0.9, 0] = d
        return rot(v, k * np.pi / 8)

    return flat(s.warp_batch(extend))


def angle1(j):
    a = lambda n: key(158, n)
    b = lambda n: key(159, n)
    rail = j.stock["160:0"][1] + j.stock["160:0N"][1]

    def put(n, x, k, g=0):
        return j.put(b(n), x, k, g)

    def block(n, num=2, ax=1, foot=None, top=None, cuts=(), subtract_=()):
        shape = slotted(j, 158, n, num, foot=foot, top=top, cutters=cuts)
        return j.put(a(n), subtract(shape, subtract_), ax)

    def take(n):
        return j.take(b(n))

    def tail(n, k, q):
        s = stretch_end(j.take(a(q)), k, -15, 5)
        u = stretch_end(take(n), k, 0, -5)
        return flat(s + u)

    low1 = tail(120, 7, 1612)
    low2 = tail(320, 1, 1476)
    hip = take(0)
    block(0, 4, 0, cuts=[low1, low2, hip])
    for v, n, k in zip(three(low1, low2, hip, 308, 393), [120, 320, 0], [7, 1, 4]):
        put(n, v, k)
    up1 = tail(148, 7, 1676)
    up2 = tail(348, 1, 1540)
    rh = j.through(b(492), 44)
    block(66, 2, 0, 476.47, cuts=[rh])
    for v, n, k in zip(three(up1, up2, rh, 662, 746), [148, 348, 492], [7, 1, 4]):
        put(n, v, k)
    # Main three at the second jump
    grade = (526 - 1510) / 2210
    low = take(44)
    high = take(60)
    end = take(76)
    d, e = j.take(a(522)).translate([0, 0, 2]), j.take(a(1140)).translate([0, 0, -2])
    f, g = j.take(a(640)).translate([0, 0, 2]), j.take(a(1258)).translate([0, 0, -2])
    # Head of the second arm sits in the saddle before the first
    # of the two sloping shoulders.
    hold = block(108, 4, 0, 831.47, cuts=[low, d, e])
    low = low - hold
    d, e, low = three(d, e, low, 1015, 1100)
    f, g, high = three(f, g, high, 1368, 1452)

    def longer(n, k, reach):
        w = take(n)

        def mirror(v):
            p = rot(v, -np.pi / 8 * k)
            p[:, 0] = -p[:, 0] * reach / p[:, 0].max()
            return rot(p, np.pi / 8 * k)

        # reflect exact stock around local transverse plane, trim the roll
        w = rz(w, -k)
        size = w.bounding_box()[3]
        rear = w.mirror([1, 0, 0]).scale([reach / size, 1, 1])
        return flat(rz(stretch_end(w, 0, 0, -1) + rear, k))

    left, right = longer(176, 7, 1836), longer(376, 1, 1836)
    north, east = longer(204, 7, 2380), longer(404, 1, 2380)
    left, right = lap(left, right, 1058)
    north, east, low = three(north, east, low, 1365, 1448)
    put(44, low, 4, grade)
    put(60, high, 4, grade)
    for i, (r, t, u, v) in enumerate([(d, f, left, north), (e, g, right, east)]):
        q = 618 * i
        k = 1 + 6 * i
        z = 200 * i
        l = remap(take(232 + z), 936, 933)
        m = take(276 + z)
        r, u, l = three(r, u, l, 1015, 1100)
        t, v, m = three(t, v, m, 1366, 1450)
        # lap the rear ends separately
        tname = ["156:1486", "156:542"][i]

        def adj(s, sign=-1):
            return adjacent(s, 1, sign) if i else s

        tip, w, h = j.out.pop(tname)
        tip = adj(tip)
        tip, t = lap(tip, t, 1425)
        j.put(tname, adj(tip, 1), w, h)
        # common seat for the two overlapping scatter blocks
        old = ["156:1572", "156:586"][i]
        hold0, w, h = j.out.pop(old)
        n = 684 + q
        j.skip(*keys(158, n, n + 18, n + 30))
        j.put(old, adj(adj(hold0) - t, 1), w, h)
        j.put(a(522 + q), r, k)
        j.put(a(640 + q), t, k)
        put(176 + z, u, 8 - k)
        put(204 + z, v, 8 - k)
        put(232 + z, l, 5 - i * 2)
        put(276 + z, m, 5 - i * 2)
        block(282 + q, 4, 2 + k if not i else 5, 479.31, cuts=[up1, up2])
        block(348 + q, 2, k, 834.31, cuts=[r, u, l])
        for n in (556, 598):
            block(n + q, 2, k, 1184, cuts=[t, v, m])
        block(390 + q, 4, 3 if i == 0 else 5, 1183.45, cuts=[v])
        block(726 + q, 4, k, 1183, 1291, cuts=[m, v])
        for n, target in [(456, 1530.33), (792, 1538)]:
            top_bed(j, 158, n + q, 4, rail, target, k, 48)
        for p0, offset, top, baseh in [(1504, 20, 578, 478), (1568, 20, 933, 833)]:
            n = p0 + i * 136
            off = 8 if n in (1504, 1640) else 6
            obj = j.block(
                a(n),
                keys(158, *[n + 20 + w * off for w in range(16 // off if off == 8 else 4)]),
                cutters=[up1, up2] if off == 8 else [l, left, right],
                foot=baseh,
                top=top,
            )
            j.put(a(n), obj, k)
    # Upper crossing on projecting third ang
    spines = []
    for n, k in [(92, 1), (292, 7)]:
        x = rz(take(n), -k)
        limit = x.bounding_box()[3]
        y = x.mirror([1, 0, 0]).translate([2 * limit - 1, 0, 0])
        spines.append(flat(rz(x + y, k)))
    end, w, z = three(end, *spines, 1360, 1480)
    put(76, end, 4, grade)
    put(92, w, 1)
    put(292, z, 7)
    for i in (0, 1):
        n = 240 + 618 * i
        top_bed(j, 158, n, 2, rail, 1594.17, 1 + 6 * i, 50)
    block(174, 4, 0, 1594.17, 1718, cuts=[rail], subtract_=[rail])
    for lower, above, n in [(376, 232, 1058), (176, 432, 1058), (404, 276, 1408), (204, 476, 1408)]:
        crossing(j, b(lower), b(above), n)
    # bridge in the intermediate run at the first outer jump
    stock = j.out.pop("160:384")[0]
    lower, k, g1 = j.out.pop(b(76))
    flank = j.out[b(60)][0]
    rail = stock + adjacent(stock, 1, -1)
    jp = 1732
    railL, lower = lap(rail, lower, jp)
    j.put(b(76), lower, k, g1)
    j.put("160:384", subtract(stock, [lower, flank, adjacent(lower, 1), adjacent(flank, 1)]), 1)


def third_return(j, bottom):
    # The inner central assembly was exported as one shell, including a
    # return block. Reuse the measured stations but give each grain its axis.
    pos = placed(3, 0)
    if bottom:
        k = "339:1136"
        body, cap = sorted(j.take(k).decompose(), key=lambda s: -s.volume())
        roller = [
            (286, 550.26),
            (344.48, 565.86),
            (396.08, 602.49),
            (433.92, 658.98),
            (458, 712.87),
            (458, 786.61),
        ]
        d = -461.55
        edge = 668.43
        arm = [
            (-945, 712.87),
            (-913.92, 658.98),
            (-865.08, 602.49),
            (-798.48, 565.86),
            (-723, 550.26),
            (529, 550.26),
            (650.72, 565.86),
            (758.12, 602.49),
            (836.88, 658.98),
            (887, 712.87),
            (887, 786.61),
            (-945, 786.61),
        ]
        tag = 21136
    else:
        k = "339:1324"
        j.skip(k)
        roller = [
            (323, 891.21),
            (381.48, 907.24),
            (433.08, 944.91),
            (470.92, 1002.99),
            (495, 1058.39),
            (495, 1134.21),
        ]
        d = -845
        edge = 996.21
        cap = rz(
            M.hull_points(
                [
                    (sign * x, d + side * y, z)
                    for x, y, z in [(80.25, 90, 786.61), (160, 150, 861.21), (160, 150, 968.21)]
                    for sign in (1, -1)
                    for side in (1, -1)
                ]
            ),
            1,
        ).translate(pos)
        arm = [
            (-1057, 980.21),
            (-930, 891.21),
            (-164, 891.21),
            (1502, 881.76),
            (1520, 923.76),
            (1293, 1130.52),
            (-680, 1134.21),
            (-930, 1134.21),
            (-1057, 1008.21),
        ]
        tag = 21324
    back = section([(-x, z) for x, z in reversed(roller)] + roller, d, 166, 1).translate(pos)
    spoke = section(arm, 0, 160.5, 5).translate(pos)
    back, spoke = lap(back, spoke, edge)
    j.put(key(339, tag), cap - back - spoke, 1)
    j.put(key(339, tag + 1), back, 1)
    return spoke


def dualrail3():
    return octagon(3, 780, 126.212, 1224.93, 244.012), octagon(3, 780, 126.212, 1547.78, 244.012)


def regular3(j):
    lower, upper = dualrail3()
    ceiling = j.stock["342:0"][1]
    a = lambda n: key(338, n)
    b = lambda n: key(339, n)

    def block(n, count=2, foot=None, top=None, cut=(), ax=1):
        return j.put(a(n), slotted(j, 338, n, count, cutters=cut, foot=foot, top=top), ax)

    def plan(x, d0, d1, h0, h1):
        return face_box(3, x - 128, x + 128, d0, d1, h0, h1)

    def stem(x, z0, run=920):
        # Reunite the outward head with its inward shoulder.
        r = -762 if x else -1050
        s = section(
            [
                (r, 1373.49 if x else 1227.78),
                (36, 1373.49 if x else 1227.78),
                (36, z0),
                (1509, z0),
                (1509, z0 + 59),
                (1040, 1547.78),
                (r, 1547.78),
            ],
            0,
            160,
            5,
        ).translate(placed(3, x))
        c = face_box(3, x - 80, x + 80, -164 if x else -1050, 1040, 1547.78, 1725.78)
        return (s - j.stock[b(692 if x < 0 else 1100)][1] if x else s), c

    for i in range(3):
        p = 774 * i if i < 2 else 1560
        span0 = 88 * i
        mid = i == 2
        x = [-1899, 1899, 0][i]

        def row(n):
            return a(n + p)

        def bar(n):
            return b(n + span0)

        def unit(n, *args, **kwargs):
            return block(n + p, *args, **kwargs)

        first, cross = lap(j.take(row(108)), j.take(bar(0)), 340 if mid else 321)
        j.put(row(108), first, 1)
        j.put(bar(0), cross, 5)
        unit(0, 4, cut=[first, cross])
        second = b([320, 728, 1136][i])
        if mid:
            u = third_return(j, True)
        else:
            split_arm(j, 339, [320, 728][i])
            u = j.out.pop(second)[0]
        w = row(422 if mid else 294)
        beam, u = lap(j.take(w), u, 665 if mid else 658)
        j.put(w, beam, 1)
        if mid:
            short, u = lap(j.take(a(1788)), u, 665)
            j.put(a(1788), short, 1)
        j.put(second, u, 5)
        for n in (66, 144, 186):
            unit(
                n,
                2,
                458.35 if mid else 442.33,
                cut=[beam, u] + ([short] if mid else []),
                ax=5 if n == 66 else 1,
            )
        if not mid:
            for n in (330, 372):
                unit(n, 2, 778.89)
        name3 = b([416, 824, 1324][i])
        f = third_return(j, False) if mid else j.take(name3)
        # A short flat step under the third block follows the actual crown.
        depth = 1123 if not mid else 1128
        f = f - plan(x, 1038, 1322, depth, 1175)
        lateral = row(458 if mid else 414)
        d, f = lap(j.take(lateral), f, 1003)
        j.put(lateral, d, 1)
        j.put(name3, f, 5)
        unit(356 if mid else 228, 4, 786.61 if mid else 778.89, cut=[d, f])
        for n in (502, 544) if mid else (458, 500):
            unit(n, 2, 1128.52 if mid else 1123.13, 1224.93, [lower])
        if mid:
            for side in range(2):
                n = 264 + 28 * side
                l = j.take(b(n))
                j.put(b(n), l, 7 - 4 * side)
                block(1832 + side * 42, 2, 800.26, 881.52, [l])
                block(2378 + side * 66, 4, 1115.9, 1224.93, [lower], 3 + 4 * side)
        z = 1206.78 if mid else 1209.69
        wing, head = stem(x, z)
        r, t = lap(lower, wing, 1345)
        j.skip(row(802 if mid else 758))
        l, t = lap(j.take(bar(44)), t, 1338)
        unit(586 if mid else 542, 4, depth, z, [l, t])
        # House the cap directly on the transverse member, with
        # clearance for the inclined cut on the side of the head.
        for n in (652, 694, 736) if mid else (608, 650, 692):
            centre = n in (736, 692)
            top = 1466.78 if mid else 1469.69
            if centre:
                cap = slotted(j, 338, p + n, 4, foot=top, top=1591, cutters=[ceiling]) - ceiling
                t = t - cap
                head = head - cap
                j.put(row(n), cap, 5)
            else:
                top_bed(j, 338, p + n, 2, ceiling, top, 1, 18)
        j.put(row(802 if mid else 758), t, 5)
        j.put(bar(44), l, 1)
        s, head = lap(upper, head, 1645)
        j.put(a(23000 + i), head, 5)
        lower, upper = r, s
    j.put("342:8386", lower, 1)
    j.put("342:8394", upper, 1)
    upper2 = full_return(j)
    finish_back3(j, upper2)


def third_roll(e):
    # The end visible from both sides at the third eave turns up. Keep
    # the original root, width, and three-way crossing below the plateau.
    lo, hi = solid_limits(e)
    bottom = lo[2]
    nose = section(
        [
            (1089, bottom),
            (1475, bottom),
            (1564, bottom + 3),
            (1646, bottom + 20),
            (1710, bottom + 47),
            (1746, bottom + 86),
            (1768, bottom + 132),
            (1768, 1505),
            (1544, 1505),
            (1544, 1623.29),
            (1148, 1623.29),
            (1114, 1613.29),
            (1089, 1613.29),
        ],
        -(lo[0] + hi[0]) / 2,
        hi[0] - lo[0],
        4,
    )
    return flat(e.trim_by_plane((0, -1, 0), -1090) + nose)


def third_fill(beam):
    # Separate exterior plaster return, respecting the underside of
    # the hip. Neither the inboard extent nor a hidden tenon was surveyed.
    profile = [
        (1551, 1505),
        (1756, 1505),
        (1762, 1530),
        (1759, 1540),
        (1765, 1558),
        (1770, 1610),
        (1769, 1664),
        (1756, 1875),
        (1492, 1875),
        (1492, 1648),
        (1546, 1628),
        (1558, 1600),
        (1567, 1593),
        (1555, 1577),
        (1562, 1551),
    ]
    q = section(profile, 0, 152, 4)
    q = q.trim_by_plane((1, -1, 0), -1827 / np.sqrt(2))
    q = q.trim_by_plane((-1, -1, 0), -1827 / np.sqrt(2))
    return flat(q - beam)


def third_cheek(beam):
    # The two soffit stations in front of the last lap are inferred from
    # the paired views. Leave the top surface and the bell mount fixed.
    def underside(vertices):
        for v, z, dz in [(1602.58, 1722.29, 53), (1807.68, 1658.39, 94.1)]:
            mask = (np.abs(vertices[:, 1] - v) < 0.04) & (np.abs(vertices[:, 2] - z) < 13)
            assert mask.any(), (v, z)
            vertices[mask, 2] += dz
        return vertices

    return beam.warp_batch(underside)


def angle3(j):
    a = lambda n: key(340, n)
    b = lambda n: key(341, n)
    rail = j.stock["342:0"][1] + j.stock["342:0N"][1]

    def first_join(k, side, bk):
        tip = stretch_end(j.take(b(side)), k, 0, -4)
        rear = stretch_end(j.take(a(bk)), k, -15, 3)
        return flat(rear + tip)

    def pair(names, members, h1, h2):
        for n, t, k in zip(names, three(*members, h1, h2), [7, 1, 4]):
            j.put(b(n), t, k)

    def unit(n, num=2, k=1, foot=None, top=None, cuts=()):
        m = slotted(j, 340, n, num, foot=foot, top=top, cutters=cuts)
        return j.put(a(n), m, k)

    p = first_join(7, 60, 1360)
    q = first_join(1, 210, 1232)
    root = j.take(b(0))
    unit(0, 4, 0, cuts=[p, q, root])
    pair([60, 210, 0], (p, q, root), 298, 382)
    u = flat(j.take(b(88)) + j.take(a(1424)))
    v = flat(j.take(b(238)) + j.take(a(1296)))
    h = j.through(b(444), 60)
    pair([88, 238, 444], (u, v, h), 636, 724)
    unit(66, 2, 4, 469.88, cuts=[h])

    def lengthen(n, k):
        # Follow the continuing column-line run, both faces.
        w = j.take(b(n))
        x = rz(w, -k)
        return stretch_end(w, k, x.bounding_box()[0], -1263)

    l = lengthen(116, 7)
    r = lengthen(266, 1)
    e = j.take(b(540))
    j.clear = [l, r, e, p, q, u, v, root, h]
    l, r, e = three(l, r, e, 993, 1076)
    x = j.take(b(144)).translate([0, 0, 2])
    y = j.take(b(294)).translate([0, 0, -2])
    unit(108, 4, 4, 815.64, cuts=[x, y, e])
    x, y, e = three(x, y, e, 994, 1075)
    j.put(b(540), e, 4)
    arms = []
    for i, (side, beam) in enumerate([(x, l), (y, r)]):
        d = 150 * i
        s = 496 * i
        k = 1 + i * 6
        side, beam = lap(side, beam, 1035)
        j.put(b(116 + d), beam, 8 - k)
        j.put(b(144 + d), side, k)
        name = a(240 + s)
        m = j.block(name, keys(340, 258 + s, 278 + s), foot=472.64, cutters=[u, v])
        j.put(name, m, 3 + i * 2)
        unit(298 + s, 4, k, 818.4, cuts=[side, beam])
        long = j.take(a(580 + s)).translate([0, 0, 2 - i * 4])
        short = j.take(a(666 + s))
        long = flat(long + short)
        arms.append(long)
        for nn, hh, t, stock in [(1260, 442.32, 536.56, [u, v]), (1324, 778.89, 914.53, [l, r])]:
            off = nn + 128 * i
            j.put(
                a(off), j.block(a(off), keys(340, off + 20, off + 28), foot=hh, top=t, cutters=stock), k
            )
    e = j.take(b(44))
    e = third_roll(remap(e, 1248.29, 1260.29))
    x, y, e = three(*arms, e, 1335, 1410)
    lower = j.out.pop("342:8386")[0]
    upper = j.out.pop("342:8394")[0]
    both = lower + adjacent(lower, 3, -1)
    stop = upper + adjacent(upper, 3, -1)
    # Two mirrored rails at the hip axis.
    e = e - plane(both, 0, 1342)
    e = e - plane(stop, 1547.78, 600)
    lower = lower - e - adjacent(e, 3)
    upper = upper - e - adjacent(e, 3)
    unit(174, 4, 4, 1161.4, cuts=[x, y, e])
    j.put(b(44), e, 4)
    for i, t in enumerate((x, y)):
        d = 150 * i
        s = 496 * i
        k = 1 + i * 6
        stock = []
        for n in (178, 194):
            point = j.take(b(n + d))
            point = remap(point, point.bounding_box()[2], 1260.29)
            t, point = lap(t, point, 1370)
            # Both tips met the lower rail in a tall triangular
            # sliver. The cut follows its actual arris across the lap.
            if n == 194:
                point = point - (adjacent(lower, 3, -1) if i else lower)
            point = point - rail
            stock.append(point)
            j.put(b(n + d), point, 8 - k)
        t = t - rail
        j.put(a(580 + s), t, k)
        unit(364 + s, 4, k, 1164.17, 1260.29, cuts=[t, *stock])
        unit(514 + s, 4, 3 + 2 * i, 1158.53, 1260.29, cuts=[t, *stock])
        for n in (430, 472):
            unit(n + s, 2, k, 1158.53, 1224.93, cuts=[both])
        for n in (624, 694):
            top_bed(j, 340, n + s, 2, rail, 1484.29, k, 43)
    j.put("342:8386", lower, 1)
    j.put("342:8394", upper, 1)


def full_return(j):
    # Two diagonal arms cross at the heart of the intermediate cluster.
    c = placed(3, 0)
    rail = octagon(3, -845, 126.212, 1227.78, 224)
    upper = octagon(3, -845, 126.212, 1547.78, 244.012)

    def extend(n, k):
        j.out.pop(key(339, n))
        roll = [
            (710, 881.52),
            (881, 905.43),
            (1043, 956.99),
            (1150, 1012.07),
            (1201, 1054.96),
            (1201, 1115.90),
        ]
        outline = [(-x, z) for x, z in reversed(roll)] + roll
        return section(outline, 0, 160.5, k).translate(c)

    u = extend(264, 7)
    v = extend(292, 3)
    key3 = "339:1324"
    arm, _, _ = j.out.pop(key3)
    u, v, arm = three(u, v, arm, 961, 1040)
    j.put("339:264", u, 7)
    j.put("339:292", v, 3)
    j.put(key3, arm, 5)
    for k, cutter in zip(["338:1832", "338:1874"], [u, v]):
        block, ax, g = j.out.pop(k)
        j.put(k, block - cutter, ax, g)
    # Twin shoulder joints under and over the back of the head.
    for label, belt, h in [("338:2362", rail, 1345), ("338:23002", upper, 1645)]:
        member, ax, g = j.out.pop(label)
        belt, member = lap(belt, member, h)
        j.put(label, member, ax, g)
        if h == 1345:
            rail = belt
        else:
            upper = belt
    # Intact rolled ends at the column arms. Close the two open runs.
    # Keep the two original rolled shoulders and the housed beds
    # on the column beams. Carry the running head into the hip arm.
    outer = face_box(3, -3530, 3530, -942, -740, 1210, 1460)
    belt = rail ^ outer
    for x, n in [(-1933, 560), (1933, 968)]:
        gap = face_box(3, x - 755, x + 755, -942, -740, 1210, 1460)
        belt = flat((belt - gap) + j.take(key(339, n)))
    corner = j.take("341:792")
    corner, inner = lap(corner, belt, 1358)
    blank, inner = lap(adjacent(j.stock["341:792"][1], 3), inner, 1358)
    corner = corner - plane(adjacent(belt, 3, -1), 1358, 1000)
    j.put("341:792", corner, 0)
    j.put("342:8414", inner, 1)

    def clone(n, ori, target, bottom, top, out, ax):
        b = j.out[key(338, n)][0].translate(-placed(3, *ori))
        b = rz(b, 8).translate(placed(3, *target))
        h0 = b.bounding_box()[2]
        z0 = 1224.93

        def warp(x):
            q = x.copy()
            q[:, 2] = np.where(
                x[:, 2] > z0, x[:, 2] - z0 + top, (x[:, 2] - h0) * (top - bottom) / (z0 - h0) + bottom
            )
            return q

        b = b.warp_batch(warp)
        if out == 23005:
            b = b - j.out["338:2362"][0]
        j.put(key(338, out), b - inner, ax)

    clone(2062, [-354, 780], [354, -845], 1134.21, 1227.78, 23003, 1)
    clone(2104, [354, 780], [-354, -845], 1134.21, 1227.78, 23004, 1)
    clone(2062, [-354, 780], [0, -845], 1134.21, 1227.78, 23005, 1)
    clone(2378, [-772, 780], [809, -845], 1115.9, 1227.78, 23006, 3)
    clone(2444, [772, 780], [-809, -845], 1115.9, 1227.78, 23007, 7)
    # Long inner girder crosses both running ties over the column.
    return upper


def finish_back3(j, rail):
    items = []
    for k in ("345:198", "345:320", "345:492"):
        s = j.stock[k][1]
        items.extend([s, adjacent(s, 3)])
    for k in ["339:692", "339:1100", "341:1020"]:
        items.append(j.stock[k][1])
        if k == "341:1020":
            items.append(adjacent(j.stock[k][1], 3))
    j.put("342:8442", subtract(rail, items), 1)


def back4(j):
    j.skip("459:736")
    pos = placed(4, 0)
    d = -830
    roll = [
        (328, 925),
        (386.48, 941.04),
        (438.08, 978.7),
        (475.92, 1036.78),
        (500, 1092.18),
        (500, 1168),
    ]
    seat = rz(
        M.hull_points(
            [
                (sign * x, d + side * y, z)
                for x, y, z in [(82, 90, 812), (160, 150, 925), (160, 150, 1002)]
                for sign in (1, -1)
                for side in (1, -1)
            ]
        ),
        1,
    ).translate(pos)
    stem = section(
        [
            (-1042, 1014),
            (-915, 925),
            (1300, 925),
            (1300, 957),
            (885, 1193),
            (-710, 1168),
            (-891, 1168),
            (-1042, 1042),
        ],
        0,
        164,
        5,
    ).translate(pos)
    rest = section([(-x, z) for x, z in reversed(roll)] + roll, d, 166, 1).translate(pos)
    rest, stem = lap(rest, stem, 1030)
    j.put("459:20736", seat - rest - stem, 1)
    j.put("459:20737", rest, 1)
    return stem


def small_four(j, i, x, d, foot, top, sides):
    # New central beds use the same stock as the block at the
    # second jump. Use a separate list for the uncut blank.
    temp = CutList(j.stock, j.level)
    v = placed(4, x, d, top) - placed(4, -1862.5, 810, 925)
    bed = slotted(temp, 458, 458, 4, delta=v, foot=foot, top=top, cutters=sides)
    j.put(key(458, 24000 + i), subtract(bed, sides), 1)


def regular4(j):
    # First jump carries the Luohan fang. The higher eaves plate rests
    # on a separate short tie above the second jump.
    firstrail = octagon(4, 480, 126.212, 1294.04, 244.012)
    roof = j.stock["462:0"][1]
    support = j.take("463:0")
    radial = support - roof.translate([0, 0, -0.007])
    tips = wing_stock(radial, 4, 779.85, 911.84, 1367.25, 988, 1416.5)
    eave = j.put("463:0", tips - adjacent(roof, 4, -1) - adjacent(roof, 4, 1), 1)
    j.skip("459:220", "459:248")
    for i in range(3):
        mid = i == 2
        x = [-1862.5, 1862.5, 0][i]
        p = [0, 802, 1616][i]

        def a(n):
            return key(458, p + n)

        def b(n):
            return key(459, n)

        def unit(n, count=2, foot=None, top=None, cut=(), k=1):
            return j.put(a(n), slotted(j, 458, p + n, count, foot=foot, top=top, cutters=cut), k)

        edge = 222 if mid else 200
        beam = above(j.take(a(66)), edge)
        radial = above(j.take(b(88 * i)), edge)
        unit(0, 4, cut=[radial, beam])
        beam, radial = lap(beam, radial, 349 if mid else 322)
        j.put(a(66), beam, 1)
        j.put(b(88 * i), radial, 5)
        arm = b(672 if mid else 320 + i * 176)
        t = j.take(arm)
        second = j.take(a(372 if mid else 330))
        under = j.take(a(252))
        for n in (102, 144):
            unit(n, 2, 474 if mid else 447, cut=[t, under])
        unit(186, 4, 474 if mid else 447, cut=[t, second])
        small_four(j, 3 * i, x, 0, 474 if mid else 447, 560, [under, t])
        under, t = lap(under, t, 686)
        second, t = lap(second, t, 686)
        j.put(arm, t, 5)
        j.put(a(372 if mid else 330), second, 1)
        j.put(a(252), under, 1)
        for n in ((288, 330) if mid else (288,)):
            unit(n, 2, 812)
        front = a(566 if mid else 524)
        upper = b(736 if mid else 348 + 176 * i)
        far = b(276 if mid else 44 + 88 * i)
        t = back4(j) if mid else j.take(upper)
        f = j.take(front)
        end = j.take(far)
        for n in ((416, 458) if mid else (374, 416)):
            unit(n, 2, 812, cut=[f, t])
        unit(500 if mid else 458, 4, 812, cut=[end, t])
        small_four(j, 3 * i + 1, x, 0, 812, 925, [t, j.stock["462:432"][1]])
        small_four(j, 3 * i + 2, x, 480, 812, 925, [t, f])
        f, t = lap(f, t, 1045)
        end, t = lap(end, t, 1045)
        j.put(front, f, 1)
        j.put(far, end, 1)
        for n in ((610, 652) if mid else (568, 610)):
            unit(n, 2, 1177, 1294.04, [firstrail])
        for n in ((694, 736) if mid else (652, 694)):
            top_bed(j, 458, p + n, 2, eave, 1177, 1, 22)
        centre = p + (778 if mid else 736)
        if mid:
            t = t - face_box(4, -130, 130, 650, 974, 1186, 1240)
        cap = slotted(j, 458, centre, 4, foot=1177, top=1320, cutters=[eave, t]) - eave - t
        j.put(key(458, centre), cap, 5)
        j.put(upper, t, 5)
    j.put("462:12102", firstrail, 1)


def angle4(j):
    a = lambda n: key(460, n)
    b = lambda n: key(461, n)

    def put(n, s, k):
        return j.put(b(n), s, k)

    def take(n):
        return j.take(b(n))

    def unit(n, k, h, t=None, cuts=(), four=False, until=()):
        m = j.block(
            a(n),
            keys(460, *([n + 20 + i * 6 for i in range(4)] if four else [n + 20, n + 28])),
            foot=h,
            top=t,
            cutters=cuts,
        )
        if n in (938, 974):
            m = remap(m, m.bounding_box()[2], h)
        return j.put(a(n), subtract(m, until), k)

    def coax(n, m, k, cap):
        left = j.take(a(m))
        right = take(n)

        # Move both halves to the same axis as the slot on the skew
        # block. Project the facade offset onto the diagonal normal.
        v = 0 if cap == 465 else (60 if k == 7 else -60) / np.sqrt(2)

        def straight(x):
            q = rz(x, -k)
            y = solid_limits(q)[:, 1].mean()
            return rz(q.translate([0, v - y, 0]), k)

        left = remap(left, left.bounding_box()[5], cap)
        return flat(straight(left) + straight(right))

    x = coax(116, 650, 7, 465)
    y = coax(356, 254, 1, 465)
    r = take(0)
    root = j.block(a(0), keys(460, 18, 28, 38, 48), cutters=[x, y, r])
    j.put(a(0), root, 0)
    x, y, r = three(x, y, r, 294, 380)
    put(116, x, 7)
    put(356, y, 1)
    put(0, r, 4)
    # Let the back tie stop against both diagonal shoulders. Its end
    # is present in the uncut stock and stays in the original buffer.
    rear = j.stock["466:232"][1]
    assert np.allclose(solid_limits(rear)[1], [98.45, -164, 1065], atol=0.1)
    x = coax(144, 758, 7, 830) - rear
    y = coax(384, 362, 1, 830) - rear
    s = take(536)
    unit(
        58,
        4,
        465,
        575,
        [s],
        True,
        [j.stock[b(n)][1].trim_by_plane((d, 0, 0), 89) for n, d in [(56, -1), (296, 1)]],
    )

    def heart(n, h, top, blank, cut):
        delta = (0, -543 if blank == 58 else -915.5, 0)
        w = CutList(j.stock, 4)
        t = w.block(
            a(blank),
            keys(460, *[blank + 20 + 6 * i for i in range(4)]),
            delta=delta,
            foot=h,
            top=top,
            cutters=cut,
        )
        if blank == 58:
            # The centre block receives the two shifted arms. Keep
            # the width. W9769 supplies the depth of the shared bed.
            t = t.scale([1, 307.2 / 258, 1])
        j.put(a(n), subtract(t, cut), 0)

    heart(24000, 465, 575, 58, [x, y, s])
    x, y, s = three(x, y, s, 660, 745)
    # Cut the first jump guazi gong off at the sides of the hip.

    for i, t in enumerate((x, y)):
        d = 240 * i
        k = 1 + 6 * i
        q = take(56 + d)
        q = q.trim_by_plane((-1 + 2 * i, 0, 0), 89)
        unit(282 + 396 * i, 5 - 2 * i, 465, 575, [t, q], True, [s])
        unit(326 + 396 * i, 5 - 2 * i, 465, 575, [x if i else y])
        t, q = lap(t, q, 696)
        put(56 + d, q, k)
        put(144 + d, t, 8 - k)
    put(536, s, 4)
    # Second jump has three crossing timbers and a second, higher bed.
    x = take(192)
    y = take(432)
    r = take(28)

    def extend(n, k):
        w = rz(take(n), -k)
        p, y, h = solid_limits(w).mean(axis=0)
        w = w.translate([0, -y, 0])
        # Keep full width through the seat. Pare the projecting cheeks
        # equally over the final 450 mm, beyond the last shoulder.
        tip = w.bounding_box()[3]
        for side in (-1, 1):
            w = w.trim_by_plane((-44, side * 450, 0), (-44 * tip - 45 * 450) / np.hypot(44, 450))
        return stretch_end(rz(w, k), k, w.bounding_box()[0], -1263)

    u = [extend(172, 7), extend(412, 1)]
    j.clear = [*u]
    heart(24001, 830, 940, 102, [*u, r])
    u0, u1, r = three(*u, r, 1022, 1109)
    u = [u0, u1]
    unit(102, 4, 830, 940, [x, y, r], True)
    x, y, r = three(x, y, r, 1022, 1109)
    rail = j.out["462:12102"][0]
    belt = rail + adjacent(rail, 4, -1)
    eave = j.out["463:0"][0]
    both = eave + adjacent(eave, 4, -1)
    for i, t in enumerate((x, y)):
        d = 240 * i
        h = 396 * i
        k = 1 + 6 * i
        v = u[i]
        w = take(268 + d)
        w = stretch_end(w, k, 35, 149)
        w = w.trim_by_plane((-1 + 2 * i, 0, 0), 95)
        if i:
            w = w.translate([0, 0, -3])
        unit(218 + h, k, 830, 943.5, [w, v], until=[r, v])
        unit(390 + h, 5 - i * 2, 830, 940, [t, v], True, [v])
        unit(434 + h, 5 - i * 2, 830, 940, [*u])
        t, v = lap(t, v, 1068)
        w, v = lap(w, v, 1060)
        put(192 + d, t, k)
        put(268 + d, w, k)
        put(172 + d, v, 8 - k)
        for n in (542, 578):
            unit(n + h, k, 1188.5, 1294.04, [belt], until=[belt])
        for n in (470, 506):
            unit(n + h, k, 1192, 1390, [both], until=[both])
    put(28, r, 4)
    tail = j.take(a(146))
    unit(174, 4, 1195, 1327, [tail, both], True, [both])
    j.put(a(146), tail - both, 4)


def close_porch(j):
    # Porch.js is a drawing shell with deliberately open sides.
    # Recover the original two bearing profiles instead of boxing the ears.
    records = [(key(121, n), ang) for n, ang in [(0, 0), (48, 0), (80, 0), (112, 4), (148, 0), (180, 4)]]
    for d in (0, 376):
        records.extend(
            (key(121, n + d), k if not d else 8 - k)
            for n, k in [(244, 1), (280, 1), (316, 7), (352, 7), (440, 1), (476, 1), (512, 1), (548, 1)]
        )
    for k in j.stock:
        if k.startswith("121:") and k not in j.used and not k.endswith("N"):
            j.skip(k)
    for k, ang in records:
        t = j.stock[k][0].reshape(-1, 3)
        f = round(t[:, 2].min())
        h = f + (200 if f == 0 else 110)
        r = h - (70 if f == 0 else 30)
        cap = t[abs(t[:, 2] - r) < 0.03, :2].round(3)
        bottom = t[abs(t[:, 2] - f) < 0.03, :2].round(3)
        m = M.hull_points([(*q, e) for a, e in [(cap, r), (cap, h), (bottom, f)] for q in a])
        ear = mf.CrossSection.hull_points(cap).extrude(120 if not f else 85).translate([0, 0, h])
        for name, (arm, _, _) in j.out.items():
            if int(name[:3]) in (121, 122) and candidate(ear, arm):
                ear = ear - plane(arm, 0, 2000)
        tips = [p for p in ear.decompose() if p.volume() > 24000]
        block = join(m, *tips)
        s = [j.stock[name][1] for name in ["123:0", "123:0N"]]
        j.put(k, subtract(block, s), ang)


def backrail4(j):
    # Behind the pillar. The crown of the radial member carries
    # a block, then the running fang beneath the crossing rafter ties.
    rail = octagon(4, -830, 126.212, 1260, 244.012)
    top = []
    for n in (84, 188, 312):
        q = key(466, n)
        t = j.take(q)
        side = rail + adjacent(rail, 4, -1) if n == 312 else rail
        wipe = plane(t, 1350, 400)
        _, t = lap(side, t, 1350)
        j.put(q, t, 4 if n == 312 else 5)
        top.append(wipe)
        if n == 312:
            top.append(adjacent(wipe, 4))
    rail = j.put("462:12354", subtract(rail, top), 1)
    # Shape the two forked blocks against the actual rail.
    for name in ("459:460", "459:636", "461:740"):
        s = j.take(name)
        j.put(name, subtract(s, [rail, adjacent(rail, 4, -1)]), 0 if name.startswith("461") else 1)
    n = 0
    for x in (-1903, 0, 1903):
        for sign in (-1, 0, 1):
            if sign == 0 and x != 0:
                continue
            u = x + sign * 401.1
            high = 1168 if x == 0 else 1164
            v = placed(4, u, -830, 1260) - placed(4, -2612.5, 480, 1294.04)
            b = slotted(CutList(j.stock, 4), 458, 568, 2, top=1260, foot=high, delta=v, cutters=[rail])
            if not x and not sign:
                b = b - j.out["459:736"][0]
            j.put(key(458, 24100 + n), b - rail, 1)
            n += 1


def extra_stock(j, d):
    l = j.level
    for sid in {0: [118], 1: [118, 163], 3: [321, 345], 4: [445, 463, 466]}[l]:
        for k, ix, t in pieces(sid, d[sid]):
            if k in j.stock:
                continue
            q = hip(t, l)
            m, st = mm(q)
            j.stock[k] = q, m, st, ix, *bounds(q)


def trim_flakes(j):
    for k, (m, a, g) in list(j.out.items()):
        sid = int(k.split(":")[0])
        if sid not in (118, 321, 445, first[j.level] + 4):
            continue
        if m.num_tri() < 30:
            continue
        parts = m.as_original().simplify(0.022).decompose()
        for i in range(3):
            if len(parts) > 1:
                main = max(parts, key=lambda s: s.volume())
                assert sum(abs(s.volume()) for s in parts if s is not main) < 300, (k, len(parts))
                m = main
            else:
                m = parts[0]
            p = clean(m)
            parts = p.decompose()
            if len(parts) == 1:
                break
        j.out[k] = m, a, g


def stores(s, width):
    return [u for u in s.decompose() if val(u) > width and min(np.ptp(solid_limits(u), axis=0)) > 1.5]


# The upper board has one straight bevel, planed to the common
# underside of the round rafter run, followed by two deeper end
# housings for the hip beams. Only the side of an open roof mesh
# inside this board is used, never its triangulated inspection cap.
RAFTERS = {0: 133, 1: 169, 3: 354, 4: 475}


def clear_rafters(board, l, high, low):
    from eave_stock import R, Y

    # Locate each slope in the fitted central bay. The nominal outer
    # edge is d=52. Use a margin in depth on both sides of the board.
    sid = RAFTERS[l]
    pitch = {0: 0.43215, 1: 0.48203, 3: 0.49551, 4: 0.55005}[l]
    ceiling = []
    hips = []
    for lod in (high, low):
        roof = mesh(lod[sid])
        name, idx, end = next(pieces(sid, lod[sid]))
        assert idx[0] == 0
        q = hip(end, l)
        h, status = mm(q)
        assert status == "cap6" and abs(q[:, :, 0].mean()) < 5, (l, name, status)
        hips.extend([h, adjacent(h, l)])
        p = np.delete(roof, idx, axis=0) - [0, R[l], Y[l]]
        a = p.reshape(-1, 3)
        b = np.roll(p, 1, axis=1).reshape(-1, 3)
        live = [a[(a[:, 1] >= -155) & (a[:, 1] <= 54)]]
        for d in [-155, 54]:
            hit = (a[:, 1] - d) * (b[:, 1] - d) < 0
            live.append(
                a[hit] + (b[hit] - a[hit]) * ((d - a[hit, 1]) / (b[hit, 1] - a[hit, 1]))[:, None]
            )
        v = np.vstack(live)
        ceiling.append(np.min(v[:, 2] + pitch * v[:, 1]))
    height = round(min(ceiling) - 0.03, 3)
    assert 1900 < height < 2850
    # Perpendicular to h = height - pitch * d in facade coordinates.
    slope = np.array([0.0, -pitch, -1.0])
    local = rz(board, -1)
    bevel = local.trim_by_plane(slope, -height / np.linalg.norm(slope))
    return flat(subtract(rz(bevel, 1), hips))


def board_fit(j, d, low_detail):
    from eave_stock import R, C

    l = j.level
    b = first[l] + 4
    front = {0: 118, 1: 118, 3: 321, 4: 445}[l]
    top = {0: None, 1: 163, 3: 345, 4: 466}[l]
    arms, f = frame_clearance(j, d, list(range(first[l], b + 1)) + [front] + ([top] if top else []))
    mid = lambda s: s.trim_by_plane((-1, 0, 0), 0).trim_by_plane((1, 1, 0), -R[l] / (C * np.sqrt(2)))
    # Corner and interior posts are separate meshes.
    arms.extend(v for n, v in f.items() if n.startswith(str(b) + ":"))
    if l == 0:
        arms.append(adjacent(f["123:512"], 0))
    if l == 4:
        arms.append(adjacent(j.out["466:312"][0], 4))

    def fit(n, g, fixed, threshold=0.002):
        s = flat(subtract(mid(g), fixed))
        p = stores(s, threshold)

        if p:
            for ix, t in enumerate(sorted(p, key=lambda t: t.bounding_box()[0])):
                sid, idx = map(int, n.split(":"))
                j.put(n if ix == 0 else key(sid, 43000 + idx * 100 + ix), t, 1)
        return s

    if top:
        u = key(top, 0)
        rest = [v for n, v in f.items() if n.startswith(str(top) + ":") and n != u]
        fit(u, f[u], arms)
        j.skip(u)
        arms.extend(rest + [adjacent(v, l) for v in rest])
    wall = {0: [0, 12, 24], 1: [48, 60, 72], 3: [24, 36, 48], 4: [12, 24, 36]}[l]
    panel = keys(front, *wall)
    j.skip(*panel)
    merged = flat(join(*[f[n] for n in panel]))
    # Set the front of the continuous inner sheathing just behind the
    # back face of the deepest step on the fascia. Clear the full width
    # of the upper belt instead of leaving islands within its mortises.
    low, high = solid_limits(f[panel[1]])[:, 2]
    end = solid_limits(f[panel[0]])[0, 2]
    plane0 = face_box(l, -19000, 19000, -107.1, 350, low - 1, end)
    merged = flat(merged - plane0)
    if top:
        z, t = solid_limits(f[key(top, 0)])[:, 2]
        merged = flat(merged - face_box(l, -19000, 19000, -800, 350, z, t))
    merged = clear_rafters(merged, l, d, low_detail)
    fit(panel[0], merged, arms, 0.04)
    if l == 3:
        j.skip(key(front, 12))
    if l == 1:
        n = key(front, 36)
        j.skip(n)
        obs = list(arms)
        for sid, ns in [(156, [542, 1486, 2358]), (158, [640, 1258])]:
            for r in ns:
                block = j.stock[key(sid, r)][1]
                x = rz(block, -1 if r != 1258 else 1)
                a, b = solid_limits(x)[:, 1]
                centre = np.array([0, (a + b) / 2, 0])
                board = rz(
                    x.translate(-centre).scale([1, 1 + 0.16 / (b - a), 1]).translate(centre),
                    1 if r != 1258 else -1,
                )
                obs.append(board)
                if sid == 158:
                    obs.append(adjacent(board, l))
        fit(n, f[n], obs, 0.18)

    trim_flakes(j)


def wing_stock(m, l, d0, d1, z0, reach, crossing):
    # Extend both ends of the lower strip past the mitre. Leave the
    # upper meeting faces in place. Cut one heel high and the other low.
    from eave_stock import R, T

    s = box(0, reach, d0, d1, z0, z0 + 100)
    end = rz(s, 1).trim_by_plane((1, 0, 0), -0.07)
    far = rz(rz(end, -1).mirror((1, 0, 0)).translate([-2 * R[l] * T, 0, 0]), 1)
    raw = flat(join(m, end, far))
    a, b = adjacent(raw, l, -1), adjacent(raw, l, 1)
    return flat(raw - plane(a, crossing, 3400) - plane(b, crossing - 3400, 3400))


def wing_blocks(j, sid, support, x, d, bottom, top):
    # W7239/7255 and W9881/9753. The local underside of the actual
    # crossing dictates the depth and lateral position of the slot.
    levels = [(bottom, 98.45), (bottom + 71, 153.6), (top, 153.6)]
    points = [[x + a * w, d + b * w, h] for h, w in levels for a in (-1, 1) for b in (-1, 1)]
    blank = rz(M.hull_points(np.array(points)), 1)
    j.put(f"{sid}:25001", blank - support, 1)
    j.put(f"{sid}:25002", reflect(blank) - adjacent(support, j.level, -1), 7)


def scribe_crown(j, hi, purlin):
    # Work at the actual splay. In each stream the first piece is
    # the diagonal hip. Only the round shafts enter these seat cuts.
    l = j.level
    sid, count = COURSE_RAFTERS[l]
    if l == 2:
        # The two sets of corner blocks are paired. On this twisted
        # hexagonal section the stock's one-way triangle diagonal
        # follows only one of their beds. Keep the stations fixed and
        # reflect the facet split about the centre of the bay.
        stock = next(pieces(237, hi[237]))[2]
        half = stock[stock[:, :, 0].mean(1) > 0]
        mirrored = np.concatenate([half, half[:, ::-1] * [-1, 1, 1]])
        assert len(mirrored) == len(stock)
        assert np.array_equal(np.unique(mirrored.reshape(-1, 3), axis=0),
                              np.unique(stock.reshape(-1, 3), axis=0))
        purlin, status = mm(hip(mirrored, l))
        assert status == "cap6,6", status
    rods = []
    for n, ix, q in pieces(sid, hi[sid]):
        if n == f"{sid}:0":
            continue
        r, status = mm(hip(q, l))
        assert status == "cap12" and r is not None, (n, status)
        rods.append(r)
    assert len(rods) == count, (sid, len(rods), count)
    j.put(f"{first[l]+4}:0", purlin - join(*rods), 1)


def outer_seats(j, hi):
    l = j.level
    sid, _ = HIP_RAFTERS[l]
    key = f"{first[l]+4}:0"
    blade = f"{sid}:0"
    purlin, beam = j.take(key), j.take(blade)

    if l == 3:
        # Carry the third tier's projecting ends on a distinct
        # underlay. Never notch the top beam down to its lower lap.
        h = 1723.29
        base = wing_stock(below(purlin, h), 3, 1149, 1275.2, 1623.29, 1180, 1673.29)
        # Seat the strip on both corner heads. Its old lower arris
        # varied by a few mm on the two sides of the octant.
        stem = j.out["341:44"][0]
        base = base - stem - adjacent(stem, 3, 1)
        purlin = flat(above(purlin, h))
        s = j.put("342:25000", base - adjacent(purlin, 3, -1) - adjacent(purlin, 3, 1), 1)
        wing_blocks(j, 340, s, 1015.7, 1147.7, 1484.29, 1657.5)
    if l == 4:
        s = j.out["463:0"][0]
        wing_blocks(j, 460, s, 778, 814, 1192, 1388)

    # The old purlins stopped at the bisector, but each half crossed
    # the full hip. The purlins keep the lower wood, the hip the upper.
    h = {0: 1803, 1: 1979, 3: 1908, 4: 1654}[l]
    purlin = flat(purlin - above(beam, h) - above(adjacent(beam, l, 1), h))
    # Scribe the crowns, not the rafter profiles. The matching generators
    # are kept in the low mesh as well (see build-overview.mjs).
    scribe_crown(j, hi, purlin)
    top = beam - below(purlin, h) - below(adjacent(purlin, l, -1), h)
    if l == 3:
        top = third_cheek(top)
        j.put("317:0", third_fill(top), 4)
    j.put(blade, top, 4, -0.32)


def cut_level(j, hi, lo):
    if j.level == 0:
        porch_angle(j)
        close_porch(j)
        regular0(j)
    if j.level == 1:
        regular1(j)
        angle1(j)
    if j.level == 3:
        regular3(j)
        angle3(j)
    if j.level == 4:
        regular4(j)
        angle4(j)
        backrail4(j)
    common_back(j, hi)
    board_fit(j, hi, lo)
    outer_seats(j, hi)


def templates(l, hi, lo):
    d = whole(hi, l)
    k = whole(lo, l)
    j = CutList(d, l)
    if l in (0, 1, 3, 4):
        extra_stock(j, hi)
        extra_stock(CutList(k, l), lo)
    if l in (2, 5):
        {2: second, 5: fifth}[l](j)
    else:
        cut_level(j, hi, lo)
    if l == 2:
        joint_posts_2(j)
    if l == 5:
        joint_posts_5(j)
        middle_5(j)
    if l == 5:
        # Liang, top roof and well. The gallery has no flat ceiling,
        # and the two north-south frames cannot be tiled radially.
        j.skip(*keys(566, 0, 8), *keys(589, *range(60, 420, 12)), *keys(565, 36, 48, 60, 72, 84))
    if l in (2, 5):
        underlay(j, hi)
        # The second and top roofs already have their own corner laps.
        # Scribe the span without changing the soffit or the hip cheek.
        scribe_crown(j, hi, j.take(f"{first[l]+4}:0"))
    if l == 0:
        sill_frame.pair(j, face_box)
    elif l < 5:
        sill_frame.offset(j, hi, lo)
    if l <= 2:
        short_posts(j)
    rear_arm_seats.fit(j, section)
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
        if n == 121:
            continue
        a, b = d[name][3], k[lookup[name]][3]
        if name in j.partial:
            a = a[: j.partial[name]]
            b = b[: min(j.partial[name], len(b))]
        high[n].extend(a)
        low[n].extend(b)
    if 1 <= l <= 4:
        # Retain the 12 faces of the unrelated upper inner headpiece.
        a = sill_frame.levels[l - 1][0]
        for s in (a - 1, a, a + 1):
            for layer, g in ((high, hi), (low, lo)):
                layer[s].extend(range(12 if s == a - 1 else 0, len(g[s]["ix"]) // 3))
    # The fourth inward arm occurs only at the east and west
    # corners. Fit those four in the non-radial attic.
    if l == 0:
        high[121].extend(range(len(hi[121]["ix"]) // 3))
        low[121].extend(range(len(lo[121]["ix"]) // 3))
    if l == 5:
        for g in (high, low):
            g[588].extend(range(244, 260))
    # Former two-triangle underside cards corresponding to the changed
    # seats are separate in the overview and in the full GLB.
    dark = 710 + l
    backs = {2: [108, 18, 130, 28, 162, 10, 184, 16, 202, 10], 5: [54, 56]}.get(l, [])
    for i, n in zip(backs[::2], backs[1::2]):
        high[dark].extend(range(i, i + n))
        low[dark].extend(range(i, i + n))
    # The porch and the first lit floor share a single stream of undersides.
    for mat_id, groups in {
        0: (711, [(0, 108), (110, 134)]),
        3: (713, [(78, 122)]),
        4: (714, [(92, 82)]),
    }.items():
        if l != mat_id:
            continue
        sid, xs = groups
        for a, cnt in xs:
            high[sid].extend(range(a, a + cnt))
            low[sid].extend(range(a, a + cnt))
    # The unbatched GLB groups each storey separately, including the
    # otherwise shared dark soffits. Other full stock matches the stream.
    raw = {
        # The standalone inner headpiece accompanies the cedar braces
        # only in the batched delivery, never in the full model.
        **{i: [48, 0, 48] for i in (209, 314, 438, 558)},
        711: [108, 0, 108],
        713: [82, 0, 82],
        714: [80, 0, 80],
        118: [36, 0, 36],
        321: [48, 0, 48],
        445: [36, 0, 36],
        566: [20, 0, 20],
        216: [48, 0, 48],
        565: [164, 0, 164],
        712: [30, 0, 16, 18, 10],
        715: [2, 0, 2],
        **{n: [count, 0, count] for n, count in [(133, 136), (169, 124), (354, 112), (475, 112)]},
        598: [184, 0, 184],
        589: [420, 60, 360],
    }
    pack = {}
    if l == 3:
        # Retain the entire original mud band, append the small separate
        # infill in the same floor, material and eight-way instancing row.
        assert len(hi[317]["ix"]) == len(lo[317]["ix"]) == 36

        pack[317] = {
            "mat": 21,
            "level": 3,
            "y": 24440,
            "near": [12],
            "far": [12],
            "full": [12],
            "stock": floor[317],
        }
    for n in sorted(high):

        def spec(source, target):
            a = target[n]
            # fitHipCrossing matches the original stream before fitEaveBoards
            # retires the extra central rafter on the fifth roof.
            count = source[n]["before"] if n == 598 else len(source[n]["ix"]) // 3
            return [count, *strips(a)]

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
        if n == 711:
            pack[n]["backs"] = [[86, 0, 86], 12531]
            pack[n]["extra"] = [[48, 0, 48], 12531]
        if n == 713:
            pack[n]["backs"] = [[40, 0, 40], 30034]
        if n == 714:
            pack[n]["backs"] = [[2, 0, 2], 38745]
        if n == 712:
            pack[n]["backs"] = [[76, 0, 18, 22, 28, 54, 10], 21272]
        if n == 715:
            pack[n]["backs"] = [[54, 0, 54], 46483]
        print(
            n, len(high[n]), len(low[n]), "->", sum(len(p[-1]) // 3 for p in floor.get(n, {}).values())
        )
    return pack


def production():

    hi, lo = data(), data(False)
    layers = [templates(l, hi, lo) for l in (2, 5, 0, 1, 3, 4)]
    # Preserve the table order. The fifth rail now shares the full cut
    # with the other five courses instead of a separate coarse profile.
    rail = []
    # Both are L1 in the GLB. The stream groups their backings
    # together with the coffer, while the full assembly has a separate
    # occurrence for each eave. Keep the third, coffer part untouched.
    from eave_stock import R, Y, C

    lower = next(v for v in layers if 118 in v and v[118]["level"] == 0)[118]
    upper = next(v for v in layers if 118 in v and v[118]["level"] == 1).pop(118)
    shift = np.rint(100 * np.array([0, (R[1] - R[0]) / C, Y[1] - Y[0]])).astype(int)
    for n, (k, p, q, f) in upper["stock"].items():
        assert n not in lower["stock"]
        lower["stock"][n] = [k, p, (np.array(q).reshape(-1, 3) + shift).flatten().tolist(), f]
    lower["near"] = lower["far"] = [220, 0, 84]
    # Lowest arris of the four unbatched first-storey purlins.
    # The 13.086 m source vertex rounds up in float32.
    lower["extra"] = [[48, 0, 48], 13086]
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
