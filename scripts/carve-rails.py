"""Profile, bed and notch gallery crossings at the column line in mm.
See gallery-caps.md. CSG runs here, not on a phone.
"""

import math, json, argparse, runpy
from sill_frame import capital, rear4
from pathlib import Path
import numpy as np
from manifold3d import Manifold as Solid, CrossSection, OpType, Mesh64

lib = runpy.run_path(str(Path(__file__).with_name("carve-gallery.py")))
block, finish = lib["block"], lib["finish"]
C, S, T = lib["C"], lib["S"], lib["T"]
# Post radius and pitch, soffit height from sill, number of jumps, first
# projections at hip and post, widths of hip, post, intercolumnar arm.
levels = [
    (11249.028, 2135, 1177, 3, 838.3, 583.96, 89.5, 88.75, 87.8),
    (10762.564, 1947.5, 1175, 3, 838.3, 567, 80.25, 80, 80.25),
    (10257.993, 1897.5, 1191, 3, 718.3, 581.13, 89, 85, 82),
    (9712.381, 1851, 877, 2, 725.8, 586.78, 86.15, 84.85, 82.7),
]


def transverse(poly, back, front):
    return (
        CrossSection([np.array(poly, dtype="d")])
        .extrude(front - back)
        .rotate((90, 0, 0))
        .translate((0, front, 0))
    )


def radial(poly, w):
    return transverse(poly, -w, w).rotate((0, 0, 90))


def combine(a):
    return Solid.batch_boolean(a, OpType.Add)


def shift(x):
    return x, 0, 0


def mirror(a):
    return a.mirror((1, 0, 0))


def arc(d, h):
    return [
        (d - 100 + 100 * math.sin(j * math.pi / 8), h + 100 - 100 * math.cos(j * math.pi / 8))
        for j in range(5)
    ]


def roll(a, b, start, high):
    return [
        (a + t * b, start + h * (high - start))
        for t, h in [(0, 0), (0.34, 0.066), (0.64, 0.221), (0.86, 0.460), (1, 0.688)]
    ]


def validate(a):
    assert a.status().name == "NoError" and a.volume() > 0
    assert len(a.decompose()) == 1, (len(a.decompose()), [b.volume() for b in a.decompose()])
    return a


def independent(a, b):
    assert abs((a ^ b).volume()) < 0.1, (a ^ b).volume()


def build(i):
    r, pitch, y, n, tip, project, w, wp, wm = levels[i]
    X = r * T

    def top(h):
        return h + 0.718 * (y - h) / n

    high = top(223)
    # Liang's through member continues past both columns. The raised
    # profiles along the face belong to the same timber. The rear face
    # of the core reaches the recessed board on the fifth south side.
    run = block(-X + 449, X - 449, -118, 75, 195, top(212))
    # Outboard of the scribed step the two cantilevers have the original
    # width and 100 mm roll. The bed across the corner is at 223.
    tab = transverse(
        [
            (X - 500, 195),
            (X + 330, 195),
            (X + 330, 225),
            *arc(X + tip, 225),
            (X + tip, high - 2),
            (X - 500, high - 2),
        ],
        -w,
        w,
    )
    # Scarf to the angle block in its own frame. The sloping mitre
    # must match both the front and back of the infill below.
    tab -= block(-253.45, 650, -650, 650, 180, 223).rotate((0, 0, -22.5)).translate(shift(X))
    run += tab + mirror(tab)
    radialCuts = []
    # First two crossing seats. The real lap is concealed. Split each
    # pair at half height while retaining a solid full-width web.
    for j, (station, depth, foot, half, reach, ear, throat) in enumerate(
        [
            (0, wm, 212, 210, 500 if i < 2 else 602, 302, [85, 83, 83, 77.7][i]),
            (pitch, wp, 225, 260, 459 if i == 3 else 500, 370, [85, 83, 83, 82.8][i]),
        ]
    ):
        z = top(foot)
        ramp = [
            (reach - 280 + t * 280, foot + h * (z - foot))
            for t, h in [(0, 0), (0.61, 0.098), (0.912, 0.323), (1, 0.64), (1, 1)]
        ]
        relief = transverse([(-x, h) for x, h in ramp[::-1]] + ramp, -84 if i == 0 else -80, 118)
        # The local profile and fore-edge cannot cut into either ear.
        # The top step stays continuous over the two cheeks.
        stop = block(-half, half, -130, 130, 190, foot)
        ch = combine(
            [block(depth, half, -128, -throat, foot, ear), block(depth, half, throat, 128, foot, ear)]
        )
        clearance = stop + ch + mirror(ch)
        rear = [(-520, foot)]
        ahead = roll(project - 358, 358, foot, z)
        arm = radial([(-520, z), *rear[::-1], *ahead, (project, z)], depth)
        middle = (z + foot) / 2
        topSlot = block(-depth, depth, -125, 125, middle, z + 1)
        soleSlot = block(-depth, depth, -118, 118, foot - 1, middle)
        trim = clearance + topSlot
        run += relief.translate(shift(station))
        run -= trim.translate(shift(station))
        if station:
            run += relief.translate(shift(-station))
            run -= trim.translate(shift(-station))
        radialCuts.append(validate(arm - soleSlot))

    # The two through arms cross at 45 degrees. Cut opposite ends of the
    # same stock with complementary shoulders. The angle arm has the
    # upper third of the crossing. No aligned sheets inside the post.
    def fromHip(g):
        return g.rotate((0, 0, -22.5)).translate(shift(X))

    def neighbor(g):
        return g.translate(shift(X)).rotate((0, 0, -45)).translate(shift(X))

    # Neighbor's left hip becomes our right hip when its axial frame
    # rotates by -45 degrees around the common post.
    B = neighbor(run)
    first = 223 + (high - 2 - 223) / 3
    second = 223 + 2 * (high - 2 - 223) / 3
    diagonal = fromHip(radial([(-520, high), (-520, 223), *arc(590, 223), (590, high)], w))
    overlap = run ^ B
    a = run - (overlap ^ block(X - 290, X + 290, -140, 140, first, 500))
    b = B - (overlap ^ block(X - 290, X + 290, -140, 140, 170, first))
    low, upper = diagonal.split_by_plane((0, 0, -1), -second)
    hip = diagonal - ((a + b) ^ low)
    a -= upper
    b -= upper
    # Transfer the machined left end back into the axial frame.
    clip = block(-X - 1250, -X + 750, -300, 300, 100, 520)
    left = b.translate(shift(-X)).rotate((0, 0, 45)).translate(shift(-X))
    a = (a - clip) + (left ^ clip)
    run = validate(a)
    B = neighbor(run)
    for other in [run, B]:
        independent(other, hip)
    independent(run, B)
    check = [run, radialCuts[0], radialCuts[1].translate(shift(pitch))]
    for g in check[1:]:
        independent(run, g)
    # Shape the inner faces of the four ears to the actual incoming
    # directions of the two arms. Both generations meet the same shoulder.
    shoulders = []
    for u in [-253.45, w]:
        for q in [-253.45, [85, 83, 83, 81.3][i]]:
            ear = block(u, -w if u < 0 else 253.45, q, q + (253.45 - [85, 83, 83, 81.3][i]), 223, 326)
            cut = validate(fromHip(ear) - (run + B))
            assert cut.volume() / ear.volume() > 0.42
            independent(cut, hip)
            shoulders.append(cut)
    return [run, *radialCuts, hip.translate(shift(-X)), combine(shoulders).translate(shift(-X))]


def place(stock, x):
    return stock.translate(shift(x))


def corner(stock, X):
    return place(stock.rotate((0, 0, -22.5)), X)


def neighbor(stock, X):
    return place(place(stock, X).rotate((0, 0, -45)), X)


def original(stock, X):
    return place(place(stock, -X).rotate((0, 0, 45)), -X)


def small(foot, height):
    # Twelve measured outline vertices with the foot registered on
    # the actual bearing plane rather than on a bounding box minimum.
    return Solid.hull_points(
        [
            (a * w, b * w, h)
            for h, w in [(foot, 98.45), (foot + 71, 153.6), (foot + height, 153.6)]
            for a in [-1, 1]
            for b in [-1, 1]
        ]
    )


def mirrorPair(g):
    return g + mirror(g)


def cheeks(foot, bed, w, throat):
    u = block(w, 153.6, throat, 153.6, bed - 0.1, foot + 173.2)
    return mirrorPair(u + u.mirror((0, 1, 0)))


class Bay:
    def __init__(self, i):
        self.i = i
        r, self.p, y, self.n, tip, proj, self.w, self.wp, self.wm = levels[i]
        self.X = r * T
        self.r = r
        self.y = y
        self.tips = [
            [838.3, 1258.3, 1678.3],
            [838.3, 1258.3, 1703],
            [718.3, 1046.9, 1698],
            [725.8, 1254.3],
        ][i]
        self.proj = [proj, [947, 917, 942, 952][i], [1317, 1312, 1352, 0][i]]
        self.reach = [
            [([500, 897.5, 897.5]), [500, 897.5, 897.5]],
            [[500, 897.5, 897.5], [500, 897.5, 897.5]],
            [[602, 1029.5, 1020], [500, 882, 877]],
            [[602, 1035], [459, 803]],
        ][i]
        self.side = [145, 146.5, 147.15, 148.95][i]
        self.ear = [85, 83, 83, 82.8][i]
        self.me = 77.7 if i == 3 else self.ear
        self.rails = []

    def y0(self, j, h):
        return h + j * (self.y - h) / self.n

    def H(self, j, h):
        return self.y0(j + 0.718, h)

    def limits(self, j):
        p = self.p
        seam = (self.reach[0][j] + p - self.reach[1][j]) / 2
        if self.i >= 2 and j > 0:
            seam = 1200
        return seam, self.X - 539

    def arm(self, j, post):
        foot = 225 if post else 212
        start = self.y0(j, foot)
        z = self.H(j, foot)
        stop = self.proj[j]
        w = self.wp if post else self.wm
        end = -834
        rear = [(end, start)]
        ahead = roll(stop - 358, 358, start, z)
        return radial([(end, z), *rear[::-1], *ahead, (stop, z)], w)

    def wing(self, j, post):
        foot = 225 if post else 212
        start = self.y0(j, foot)
        z = self.H(j, foot)
        reach = self.reach[post][j]
        ramp = [
            (reach - 280 + t * 280, start + h * (z - start))
            for t, h in [(0, 0), (0.61, 0.098), (0.912, 0.323), (1, 0.64), (1, 1)]
        ]
        return transverse([(-x, h) for x, h in ramp[::-1]] + ramp, -70, 118)

    def flank(self, j):
        # Side blocks shared by post and middle are counted only once.
        out = []
        for post in [0, 1]:
            for s in ([1, -1] if post else [1]):
                if post and s < 0 and j > 0 and self.i > 1:
                    continue
                a = self.reach[post][j] - 105
                if not post and j == 1 and self.i == 2:
                    a = 1022.5
                if not post and j == 2 and self.i == 2:
                    a = 1020.25
                if not post and j == 1 and self.i == 3:
                    a = 1041.5
                out.append((post, post * self.p + a * s))
        return out

    def next(self, j):
        # Form a continuous section with front profiles at each station.
        low = self.y0(j, 223)
        high = self.H(j, 223)
        start, end = low + 2, high - 2
        tip = self.tips[j]
        X = self.X
        seam, cornerstep = self.limits(j)
        run = block(-seam, seam, -75, 75, self.y0(j, 212), self.H(j, 212))
        span = block(seam, cornerstep, -75, 75, self.y0(j, 225), self.H(j, 225))
        tab = transverse(
            [(cornerstep, start), *arc(X + tip, start), (X + tip, end), (cornerstep, end)],
            -self.w,
            self.w,
        )
        run += mirrorPair(span + tab)
        # The relief is integral with the beam, never an overlapping box.
        run += self.wing(j, 0)
        run += mirrorPair(place(self.wing(j, 1), self.p))
        # The two wider upper sweeps end on one common small block.
        # Plane the post-side lip flush with the shared central bed.
        if self.i >= 2:
            plane = self.H(j, 212)
            run -= mirrorPair(block(840, seam, -120, 160, plane, plane + 20))
        for post, x in self.flank(j - 1):
            h = self.y0(j, 225 if post else 212)
            stop = self.ear if post else self.me
            run -= mirrorPair(place(block(-self.side, self.side, stop, 130, h - 19, h + 85), x))
        cross = []
        for post, x, width in [(0, 0, self.wm), (1, self.p, self.wp)]:
            y = self.y0(j, 225 if post else 212)
            z = self.H(j, 225 if post else 212)
            mat = self.arm(j, post)
            half = (y + z) / 2
            mat -= block(-width - 1, width + 1, -75, 118, y - 1, half)
            slot = place(block(-width, width, -100, 140, half, z + 1), x)
            run -= mirrorPair(slot) if post else slot
            cross.append(validate(mat))
        stop = [590, 980, 1330][j]
        rear = -834
        hip = corner(radial([(rear, high), (rear, low), *arc(stop, low), (stop, high)], self.w), X)
        # Seat the upper shoulder in both lower cheeks. A 307.2 mm
        # crossing has very little wood left if a full skew band is
        # subtracted right up to the top of the ear. Scribe the arms too.
        bed = self.H(j - 1, 223)
        angleSeat = corner(cheeks(bed, low, self.w, 90), X)
        run -= mirrorPair(angleSeat)
        if j == 1:
            for station, tongue, h in [(0, self.wm, 212), (self.p, self.wp, 225)]:
                slot = place(cheeks(self.H(j - 1, h), self.y0(j, h), tongue, 75), station)
                run -= slot if not station else mirrorPair(slot)
        # Complementary crossing ends at the corner, angle arm at the top.
        B = neighbor(run, X)
        l = low + (end - low) / 3
        u = low + 2 * (end - low) / 3
        overlap = run ^ B
        a = run - (overlap ^ block(X - 290, X + 290, -140, 140, l, high + 5))
        b = B - (overlap ^ block(X - 290, X + 290, -140, 140, low - 1, l))
        under, top = hip.split_by_plane((0, 0, -1), -u)
        hip -= (a + b) ^ under
        a -= top
        b -= top
        clip = block(-X - 1900, -X + 500, -300, 300, low - 10, high + 10)
        a = (a - clip) + (original(b, X) ^ clip)
        check = neighbor(a, X)
        independent(a, hip)
        independent(a, check)
        independent(hip, check)
        for m, x in zip(cross, (0, self.p)):
            independent(place(m, x), a)
        return [validate(a), *cross, place(validate(hip), -X)]

    def frame(self):
        self.rails = [build(self.i)]
        for j in range(1, self.n):
            self.rails.append(self.next(j))
        return self.rails


def mitre(X, depth, a, b):
    return Solid.hull_points([(s * (X + d * T), d, h) for s in (-1, 1) for d in depth for h in (a, b)])


def flare(x, y, z, w):
    return Solid.hull_points(
        [
            (x + s * u, d * 160, h)
            for s in (-1, 1)
            for d in (-1, 1)
            for u, h in [(105, y), (w, (y - 2) * 0.3 + 0.7 * z), (w, z + 3)]
        ]
    )


def halfspace(g):
    return g.split_by_plane((1, 0, 0), 0)[0]


class Course(Bay):
    def stock(self, j):
        X = self.X
        if j == self.n:
            return mitre(X, [-83, 83], self.y, self.y + 164) + neighbor(
                mitre(X, [-83, 83], self.y, self.y + 164), X
            )
        row = self.rails[j]
        a, mid, post, ang = row[:4]
        return combine([a, neighbor(a, X), mid, place(post, self.p), place(ang, X)])

    def setup(self):
        self.frame()
        self.units = [self.stock(j) for j in range(self.n + 1)]
        self.heads = []
        self.fill = []
        for j in range(self.n):
            X = self.X
            a = self.units[j]
            b = self.units[j + 1]
            z = min(self.H(j, h) for h in (212, 225, 223)) - 3
            top = max(self.y0(j + 1, h) for h in (212, 225, 223)) + 3
            patch = mitre(X, [-66, 60], z, top)
            cuts = []
            blocks = []
            for k, (x, h) in enumerate([(0, 212), (self.p, 225), (X, 223)]):
                if k != 2 and not (j == 0 or self.i == 3):
                    continue
                y0 = self.H(j, h)
                body = small(y0, 173.2)
                blank = corner(body, x) if k == 2 else place(body, x)
                cuts.append(blank)
                fit = blank - b
                if k == 2:
                    fit = fit - a
                validate(fit)
                blocks.append([k, x, fit])
            self.heads.append(blocks)
            for post, x in self.flank(j):
                h = 225 if post else 212
                cuts.append(flare(x, self.H(j, h), self.y0(j + 1, h), self.side))
            # Exclude the clearance volumes about the small blocks, not just
            # rectangular bounding boxes; each splay is visible above the sill.
            bits = (halfspace(patch) - combine(cuts)) - (a + b)

            self.fill.append(bits)
        return self


# Lower tongue intersects both adjacent ties above the forks. The
# exposed shaft is unaltered. Coordinate frame u along wall, q out.
R = [302, 288, 265, 255]
lean = [(1475, -19, -30.178), (1473, -20, -2.414), (1489, -7, 13.279), (1175, -2.5, 30.178)]


def socket(c, hip):
    i = c.i
    height, x, d = lean[i]
    if hip:
        x, d = 0, d / C

    levels = [370, c.y + 164]
    poly = []
    for y in levels:
        p = (y - 370) / (height - 370)
        for j in range(20):
            t = j * math.pi / 10 + (math.pi / 8 if hip else 0)
            poly.append([x * p + R[i] * math.cos(t), d * p + R[i] * math.sin(t), y])
    full = Solid.hull_points(poly).simplify(0.001)
    w = c.w if hip else c.wp

    # Leave four strong opposed legs, clear of the leaning bracket bands.
    # Angular cheeks follow the returning arms, not just a rectangular slot.
    def sector():
        return lib["prism"](
            [
                (w, (max(83, c.w) + w * S) / C if hip else 118),
                (330, (max(83, c.w) + 330 * S) / C if hip else 118),
                (330, 330),
                (w, 330),
            ],
            370,
            c.y + 164,
        )

    a = mirrorPair(sector())
    aperture = a + a.mirror((0, 1, 0))
    foot = full ^ aperture
    if not hip:
        # Scribe the outside corners only where the small flanking
        # blocks would graze the round. Keep the lower footprint.
        x0 = 354 if i == 3 else 395
        depth = [131.5, 140, 129, 136.35][i]
        floor = c.H(0, 225)
        shoulder = (floor - 2) * 0.3 + 0.7 * c.y0(1, 225)
        end = c.y0(1, 225) + 85
        hind = Solid.hull_points(
            [
                (x0 + a * half, q * v, h)
                for h, half, v in [(floor, 105, 95), (shoulder, c.side, depth), (end, c.side, depth)]
                for a in [-1, 1]
                for q in [-1, 1]
            ]
        )
        foot -= mirrorPair(hind)
        assert len(foot.decompose()) == 4
    # Turn the full hip only after the local fork has been profiled.
    transform = lambda g: corner(g, c.X) if hip else place(g, c.p)
    return transform(foot), transform(aperture)


# Transverse arms in front of the wall. Cut the returning ends jointly
# with the radial timber, including both angled returns at the hip.
def halflap(a, b, h):
    common = a ^ b
    assert common.volume() > 4000000
    openA = b.slice(h).extrude(600).translate((0, 0, h))
    openB = a.slice(h).extrude(600).translate((0, 0, h - 600))
    below = validate(a - openA)
    above = validate(b - openB)
    independent(below, above)
    return below, above


def straight_profile(start, end, d, w, h, z):
    rise = [(0, 0.656), (15.322, 0.416), (70.416, 0.192), (176.04, 0.052), (326, 0)]
    lo = [(start + x, h + (z - h) * v) for x, v in rise]
    hi = [(end - x, h + (z - h) * v) for x, v in rise]
    return transverse([(start, z), *lo, *hi[::-1], (end, z)], d - w, d + w)


def straight_arms(c, post, j, fork=False):
    i = c.i
    hm = 225 if post else 212
    h = c.y0(j, hm)
    z = c.H(j, hm)
    arm = c.rails[j][2 if post else 1]
    w = c.ear if post else c.me
    jump = [471.96, 455, 469.13, 474.78][i]
    d = jump if j == 1 else [835, 805, 830][i]
    reach = c.reach[int(post)][0] if j == 1 else 500
    spans = [(reach, d, h, z - 2)]
    if j == 2 and (post or i == 0 or i == 1 and not fork):
        spans.append((c.reach[int(post)][2], jump, h, z - 4))
    pieces = []
    for reach, d, low, high in spans:
        wing = straight_profile(-reach, reach, d, w, low, high)
        # Wang 9626/9562, 9498/9554: the transverse arm carries
        # the low half. Cut all the way through both open sides. Cutting
        # just the common solid leaves a thin cap on the taller member.
        if i == 3 and not post:
            # #13403 has a raised tongue, unlike #13518. Leave the
            # shoulder on either side of the web arm. The mating half
            # lap behind the crown is inferred, not shown by #13459.
            peak = high - 47.1
            notch = transverse(
                [
                    (98.45, peak + 23.55),
                    (122, peak),
                    (369.55, peak),
                    (393.1, peak + 23.55),
                    (393.1, high + 1),
                    (98.45, high + 1),
                ],
                d - w - 1,
                d + w + 1,
            )
            wing = validate(wing - mirrorPair(notch))
        split = (low + high) / 2
        a = c.wp if post else c.wm
        cap = validate(wing - block(-a, a, d - w - 1, d + w + 1, split, high + 1))
        arm = validate(arm - block(-a - 1, a + 1, d - w, d + w, h - 1, split))
        independent(arm, cap)
        pieces.append(finish(cap))
    return arm, pieces


def outer_cross(c):
    X = c.X
    i = c.i
    j = c.n - 1
    row = c.rails[j]
    main = row[0]
    other = neighbor(main, X)
    hip = place(row[3], X)
    h = c.y0(j, 223)
    z = c.H(j, 223)
    low = [471.96, 455, 469.13, 474.78][i]
    w = [85, 83, 83, 81.3][i]
    width = [473.18, 472.175, 480.217, 486.751][i]

    def lattice(offset):
        start = h + offset - 2
        end = z + offset - 5
        ramp = [
            (-1024 + a * width, start + (end - start) * b)
            for a, b in [(0, 0.74), (0.103, 0.557), (0.32, 0.322), (0.65, 0.102), (1, 0)]
        ]
        small = transverse([(-1024, end), *ramp, (24, start), (24, end)], low - w, low + w)
        if i == 3:
            return [small]
        tall = straight_profile(-1385, 961, [835, 805, 830][i], w, start, end)
        return [small, tall]

    inner = [place(a, X) for a in lattice(0)]
    line = [place(a.mirror((C, -S, 0)), X) for a in lattice(4)]
    for n in range(len(inner)):
        # Interlock the two parallel arms independently with their own
        # slant arm. The latter is the projecting end of a through beam.
        other, inner[n] = halflap(other, inner[n], (h + z) / 2 - 3)
        main, line[n] = halflap(main, line[n], (h + z) / 2 + 1)
    if i != 3:
        # Three-way crossing at the top. Alternate a low lip, middle
        # web and high lip. Never slot either return all the way through.
        a, b = inner[1], line[1]
        a, b = halflap(a, b, h + (z - h) / 3)
        low_part, high_part = hip.split_by_plane((0, 0, -1), -(h + 2 * (z - h) / 3))
        hip = validate(hip - ((a + b) ^ low_part))
        inner[1] = validate(a - high_part)
        line[1] = validate(b - high_part)
        row[3] = place(hip, -X)
    clip = block(-X - 1900, -X + 500, -300, 300, h - 10, z + 10)
    main = validate((main - clip) + (original(other, X) ^ clip))
    row[0] = main
    used = [main, neighbor(main, X), hip, *inner, *line]
    for k, g in enumerate(used):
        for p in used[:k]:
            independent(g, p)
    return [[finish(place(m, -X)) for m in group] for group in [inner, line]]


def crossbars(c):
    out = [[], []]
    for j in range(1, c.n):
        for post in (0, 1):
            if not post and (c.i == 1 or c.i == 2 and j == 1):
                continue
            arm, faces = straight_arms(c, post, j)
            c.rails[j][1 + post] = arm
            out[post] += faces
    return [*out, *outer_cross(c)]


def side_forks(c, arm):
    # Four cardinal bays of the third gallery only. Keep the inclined
    # centre line and the actual rolled tips. Seat both heels at the
    # same height without breaking through the longitudinal web.
    start = c.y0(2, 212) + 2
    end = c.H(2, 212) - 2
    path = [
        (103 - t * 475.603, start + b * (end - start))
        for t, b in [(0, 0.74), (0.103, 0.557), (0.32, 0.322), (0.65, 0.102), (1, 0)]
    ]
    bent = radial([(-1616.797, start), *path[::-1], (103, end), (-1616.797, end)], c.wm)
    angle = math.degrees(0.918275)
    full = bent.rotate((0, 0, -angle)).translate((853, 805, 0))
    stock = c.rails[2][0]
    stock, body, a, b = slant_lap(stock, arm, full, start, end)
    return body, [finish(a), finish(mirror(b))], finish(stock), bed_render(c, stock, body, a, b)


# Register the inner stack at the web sill, lower through-member and
# slab. Liang: tier two + four at the second and third galleries,
# fourth gallery also uses the second jump except at the four
# intercardinal centre bays. On five use the second jump and head.
# Keep the tier ratios from Wang 4335/4343, 6776, 12219–12195 and
# 15406/15405. They are reference proportions, not timber tolerances.
depths = [4838.084, 4562.863, 4128.305, 3913.44]
lower = [[184.5, 260.6], [141.6, 200], [250.4, 258.3], [325.6, 325.6]]
higher = [[193.4, 227.9, 134.4], [165.2, 200, 165.1], [166.8], [152.9]]


floorFrame = runpy.run_path(str(Path(__file__).with_name("floor-frame.py")))["frame"]


def inner(c):
    i = c.i
    y = c.y
    X = c.X
    d = depths[i]
    w = 81.457
    level = 1
    j = c.rails[level]
    low = c.y0(level, 212)
    high = c.H(level, 225)

    def band(height, top, offset=0, half=w):
        return mitre(X, [-d + offset - half, -d + offset + half], height, top)

    def both(rail):
        return rail + neighbor(rail, X)

    def extended(rail, bars, open_top=False):
        for m in bars:
            # The angle and central tail end slightly lower than the
            # post axes. Open the housing to the top of the stock.
            # Subtracting only their outline would leave a 0.3–5.6 mm
            # wooden lid above the tail, blocking vertical assembly.
            tool = mirrorPair(m)
            if open_top:
                tool = tool + tool.translate((0, 0, 10))
            rail -= tool
        return validate(rail)

    courses = []

    def stack(proportions, bottom, top):
        scale = (top - bottom) / sum(proportions)
        for p in proportions:
            finish = bottom + p * scale
            courses.append(band(bottom, finish))
            bottom = finish

    stack(lower[i], 0, low)
    shelf = band(low, high)
    crossing = both(shelf)
    front = mitre(X, [-83, 83], y, y + 164)
    if i == 3:
        # The upper cheeks of the side blocks narrow to different
        # openings on five. Match their stations, not a global width.
        for x, w0 in ((1041.5, c.me), (c.p + 698, c.ear)):
            slot = block(x - c.side, x + c.side, w0, 83.1, y - 1, y + 85)
            front -= mirrorPair(slot + slot.mirror((0, 1, 0)))
    cap = band(y, y + 110)
    bearing = band(y + 110, y + 164, -4, 211)
    # All upper bearers lap across the middle of the inner plate,
    # sharing its cap. The last 55 mm are carried by the plate, and
    # the plate itself retains a full 55 mm in the crossing.
    below = both(band(y - 80, y + 55))
    above = both(bearing)
    head = both(mitre(X, [-83, 83], y - 2, y + 82))
    beams = []
    radial = []

    # A non-projecting tail has a square saw cut. For a through timber
    # there is no separate rolled piece hidden inside the rear extension.
    def join(stock, ring, half, reach, base, high):
        keep = stock.split_by_plane((0, 1, 0), -300)[0]
        tail = keep + block(-half, half, -reach - 60, -300, base, high)
        cut = ring.split_by_plane((0, 0, -1), -(base + high) / 2)[0]
        return validate(tail - cut)

    for k, (x, b, h) in enumerate([(0, c.wm, 212), (c.p, c.wp, 225), (X, c.w, 223)]):
        iship = k == 2
        distance = d / C if iship else d
        a = 22.5 if iship else 0

        def here(s):
            return place(s.rotate((0, 0, -a)), x)

        def row(g):
            return here(g) if k != 1 else mirrorPair(here(g))

        # Start with the actual web arm, complete with its outer laps.
        # Leave the two post axes parallel to the centre run.
        term = j[k + 1]
        start = c.y0(level, h)
        top = c.H(level, h)
        raw = term.rotate((0, 0, a))
        cut = place(crossing, -x).rotate((0, 0, a))
        lower_tie = here(join(raw, cut, b, distance, start, top))
        radial.append(lower_tie)
        j[k + 1] = place(lower_tie, -x)
        # Upper bearer between outer and inner transverse plates.
        g = here(block(-b, b, -distance - 35, 50, y, y + 164))
        t = validate(g - below - above - head)
        if i == 3 and k == 1:
            # Carry the existing half-height tongue over the entire
            # end of the fifth-floor girder, leaving its centre intact.
            stop = 6205.70 - c.r
            t -= block(x - b - 1, x + b + 1, -d - 40, stop, y - 1, y + 55)

        beams.append(t)
        if k == 1:
            beams.append(mirror(t))
    # An angled crossing shared by two ring segments must machine both.
    full = extended(shelf, radial, True)
    bridge = None
    side_beds = None
    if i == 3:
        lo = low * lower[i][0] / sum(lower[i])
        # Only the low E/W pair needs the projecting ledge. A full
        # octagon would encroach on the girder ends and oblique chords.
        side_beds = [courses[1], courses[1] + mitre(X, [-d - w - 99, -d - w], lo, low)]
        courses[1] = None
    if i == 2:
        # The long third-jump tail shown in Wang 11859 belongs at
        # the intercardinal station. Liang distinguishes the cardinal
        # bays and all posts, whose second jump runs to the ring.
        a, b = c.y0(2, 212), c.H(2, 212)
        bridge = band(a, b)
        longest = join(c.rails[2][1], bridge, c.wm, d, a, b)
        c.rails[2][1] = longest
        fitted = extended(bridge, [longest])
        independent(fitted, longest)
        c.rings = [[finish(full), None], [finish(extended(shelf, radial[1:], True)), finish(fitted)]]
        courses.append(band(high, a))
        stack(higher[i], b, y)
    else:
        courses.append(full if i != 3 else None)
        if i == 3:
            side_beds.extend((full, radial[1]))
        stack(higher[i], high, y)
    cap = extended(cap, beams)
    front = extended(front, beams)
    # Form the ledge as the inward projection of the last full course.
    lo = courses[-1].bounding_box()[2]
    courses[-1] += mitre(X, [-d - 215, -d - w], lo, y)
    last = 2 if i == 2 else 3
    frame = floorFrame(c, d, courses[last:], cap, bearing, beams, high, bridge, side_beds, lib)
    for a in radial:
        independent(a, both(full))
    top = combine([both(g) for g in [cap, bearing, front]])
    for n, a in enumerate(beams):
        independent(a, top)
        for b in beams[:n]:
            independent(a, b)

    def wrap(ts, xs):
        return [finish(place(t, -x)) for t, x in zip(ts, xs)]

    # The negative post is reflected at assembly time.
    return dict(
        ring=[finish(q) if q is not None else None for q in courses[:last]],
        frame=frame,
        upper=wrap([front, beams[0], beams[1], beams[-1]], [0, 0, c.p, X]),
    )


# The third gallery has a pair of diagonal arms on the four cardinal
# bays. Only the other four have a raised transverse profile on the
# upper courses. Keep the common beam, vary the housing and the infill.
# The pair crosses under the radial arm, above the wide cross beam.
# Cut from the outside faces. Subtracting just the intersection would
# maroon a two-millimetre veneer on either side of a shoulder.
def slant_lap(run, arm, one, foot, top):
    q = (top - foot) / 4
    center = foot + 2 * q
    left = one.mirror((1, 0, 0))

    def space(a, z):
        return a.slice(center).extrude(600).translate((0, 0, z))

    # Each diagonal carries its own mid-height lip where they cross.
    a = validate(one - space(left, center))
    b = validate(left - space(one, center - 600))
    mid = one + left
    lower = validate(run - space(mid, center - q))
    upper = validate(arm - space(mid, center + q - 600))
    # Keep the common section continuous even at a four-way joint.
    a = validate(a - (lower + upper))
    b = validate(b - (lower + upper))
    for k, x in enumerate([lower, a, b, upper]):
        for m in [lower, a, b, upper][:k]:
            independent(x, m)
    return lower, upper, a, b


def bed_render(c, run, arm, a, b):
    # The diagonal pair finishes 2 mm below the full through member.
    # Where its lap opens the rail, follow both seated heads with the
    # underside of the earthen fill. Raising the entire branch instead
    # would change the end of the roll at the next projection.
    h = c.H(2, 212)
    seat = ((a + b).slice(h - 2.1) ^ c.fill[2].slice(h + .1)).simplify(.001)
    assert seat.num_contour() == 1
    tongue = validate(seat.extrude(2).translate((0, 0, h - 2)))
    for part in (run, arm, a, b, c.fill[2]):
        independent(tongue, part)
    return tongue


# Liang, fourth gallery, (c) and (d). Both have a pair of upper branches.
# Only the intercardinal faces have a second pair sharing the lower bed
# with a splayed, chamfered transverse arm. The photographs and text do
# not resolve the hidden tongue. Cut it into the actual receiving stock.
def fourth_branches(c, arm, upper):
    height = c.y0(2 if upper else 1, 212)
    head = c.H(2 if upper else 1, 212) - 2
    angle = math.degrees(0.778605)
    if upper:
        # Keep all five roll samples and their endpoints.
        bed = height + 2
        path = [
            (103 - t * 483.645, bed + v * (head - bed))
            for t, v in [(0, 0.74), (0.103, 0.557), (0.32, 0.322), (0.65, 0.102), (1, 0)]
        ]
    else:
        bed = height
        # The first head is shorter. Leave a level surface under the
        # foot on it. The second branch bears across that same block.
        path = [
            (-247 - t * 276, bed + v * (head - bed))
            for t, v in [(0, 0.74), (0.103, 0.557), (0.32, 0.322), (0.65, 0.102), (1, 0)]
        ]
    end = path[0][0]
    rear = -1641.0
    profile = radial([(rear, bed), *path[::-1], (end, head), (rear, head)], c.wm)
    beam = profile.rotate((0, 0, -angle)).translate((853, 830, 0))
    if upper:
        row = c.rails[2]
        row[0], arm, a, b = slant_lap(row[0], arm, beam, bed, head)
        # Both the cardinal and the diagonal bays carry this pair.
        c.fill[2] += bed_render(c, row[0], arm, a, b)
        return arm, [finish(a), finish(mirror(b))]
    # The four lower cheeks of the central block are retained.
    # Scribe the back of the incoming members instead.
    sole = next(m for k, x, m in c.heads[0] if k == 0)
    beam = validate(beam - sole)
    independent(beam, sole)
    run, arm, a, b = slant_lap(c.rails[1][0], arm, beam, bed, head)
    return arm, a, b, run


def fourth(c):
    # Both types have an upper pair. Feed the long tail into different
    # ring courses. A short tail ends in a square cut.
    top = c.rails[2]
    top[1], up = fourth_branches(c, top[1], True)
    low = c.rails[1]
    front, base = straight_arms(c, 0, 1)
    diagonal, down, other, rail = fourth_branches(c, front, False)
    start = c.y0(1, 212)
    end = c.H(1, 212) - 2
    d = 469.13
    # The lower branches replace the long tips of the straight wing.
    # Carve a short rolled nose, then scribe its inner arris to each arm.
    wing = straight_profile(-462, 462, d, c.me, start, end)
    wing -= block(-c.wm, c.wm, d - c.me - 1, d + c.me + 1, (start + end) / 2, end + 1)
    wing = validate(wing - mirrorPair(down))
    independent(wing, diagonal)
    independent(wing, down)
    plain = low[0]

    def short(t):
        return validate(t.split_by_plane((0, 1, 0), -834)[0])

    head = top[1]
    low[0] = low[1] = top[1] = None
    return dict(
        upper=up,
        cardinal=[
            finish(plain),
            finish(front),
            base[0],
            finish(short(head)),
            *c.rings[0],
            None,
            None,
            None,
            finish(rear4(True)),
        ],
        chamfer=[
            finish(rail),
            finish(short(diagonal)),
            finish(wing),
            finish(head),
            *c.rings[1],
            finish(down),
            finish(mirror(other)),
            # The shorter lower arm leaves the rear centre without the
            # low soffit available in the four straight bays. Carry only
            # those four posts through to the higher transverse member.
            finish(block(-94, 94, -3624.305, -3452.305, c.y0(1, 212), c.y0(2, 212))),
            finish(rear4(False)),
        ],
    )


def angled_bed(c):
    # Wang 5242 retains a square upper block. At 9634 the *foot*
    # is square, but the two top edges follow the raised branch.
    third = c.i == 1
    a = 0.918275 if third else 0.778605
    ca, sa = math.cos(a), math.sin(a)
    x, d = (395, 455) if third else (497, 469.13)
    depth = 140 if third else 129
    rise = c.y0(2, 212)
    low = c.H(1, 212) - 2
    hi = rise + 85
    shoulder = rise - 28
    pts = []
    for sign in (-1, 1):
        for end in (-1, 1):
            xc = x if third else 853 + (d + end * depth - 830) * sa / ca
            u = c.side if third else 194.25
            pts.append([xc + sign * u, d + end * depth])
    axis = 805 if third else 830
    # Keep a ruled face between matching corners of the foot and
    # shoulder. A convex hull would change the skew of the flare.
    levels = [[(x + 105 * s, d + 95 * e, low) for s, e in ((-1, -1), (1, -1), (1, 1), (-1, 1))]]
    for h in [shoulder, hi]:
        levels.append([(*pts[j], h) for j in [0, 2, 3, 1]])
    v = np.array(sum(levels, []), dtype="d")
    faces = [[0, 2, 1], [0, 3, 2], [8, 9, 10], [8, 10, 11]]
    for j in [0, 4]:
        for k in range(4):
            s, t = j + k, j + (k + 1) % 4
            faces.extend([[s, t, t + 4], [s, t + 4, s + 4]])
    full = validate(Solid(Mesh64(v, np.array(faces, dtype="u8"))))
    opening = block(-c.wm, c.wm, -1600, 0, rise + 2, hi + 1)
    cut = opening.rotate((0, 0, -math.degrees(a))).translate((853, axis, 0))
    result = validate(full - cut)
    ears = result.slice(hi - 5).decompose()
    assert len(ears) == 2 and min(t.area() for t in ears) > 14000
    return finish(result)


def plate(c):
    # One sector, including the timber crossing the radial seam.
    # A 20-sided post rotated by 45 degrees does not reflect about
    # that seam. Cut the other half using the adjacent sector's post.
    height, dx, dd = lean[c.i]
    pitch = c.p
    r = R[c.i]
    floor = c.y + 298
    front = [1248.5, 1212.9, 1194.5, 1305.5][c.i]
    assert floor == height

    def column(hip):
        x0 = c.X if hip else pitch
        points = []
        for j in range(20):
            a = math.pi * 0.1 * j
            for h in (floor - 134, floor):
                slope = (h - 370) / (height - 370)
                points.append(
                    (
                        x0 + (dd * T if hip else dx) * slope + r * math.cos(a),
                        dd * slope + r * math.sin(a),
                        h,
                    )
                )
        return validate(Solid.hull_points(points).simplify(0.001))

    reach = (c.r + front) * T
    board = lib["prism"]([(-reach, front), (0, -c.r), (reach, front)], floor - 134, floor)
    post = column(False)
    hip = column(True)
    holes = mirrorPair(post) + hip + original(hip, c.X)
    bored = validate(board - holes)
    assert abs(board.volume() - bored.volume() - (2 * post.volume() + hip.volume())) < 1
    assert abs((holes ^ bored).volume()) < 0.1
    # The three projecting timbers extend inwards through the 134 mm
    # course. The axial member reaches the inner line. On the two sides
    # the fitted column holes already occupy that course. Stop the stock
    # in front of the bores, clear even of the offset upper section.
    volume = bored.volume()
    slots = 0
    for x in (-pitch, 0, pitch):
        z = 350 if x else -depths[c.i]
        housing = block(x - 95.5, x + 95.5, z, front, floor - 134, floor)
        assert (housing ^ holes).volume() < 0.1
        bored = validate(bored - housing)
        slots += housing.volume()
    assert abs(volume - bored.volume() - slots) < 1
    return [finish(bored), finish(place(post, -pitch)), finish(place(hip, -c.X))]


def west_patches(c):
    # West, northern two bays only. Zhangzhugang 13:04:13, Yumeto
    # 08:18:24. Carry the scribed ends right up to the flared blocks.
    # Preserve a shallow back: the photographs do not prove a through
    # opening. Keep the diagonal infill at the hip past 4100 mm.
    spans = [(468, 1720, 2590), (840, 1300, 2995)]
    west = []
    for patch, (a, b, d) in zip(c.fill, spans):
        tool = block(a, b, -44, 80, 400, 900) + block(d, 4100, -44, 80, 400, 900)
        cut = patch - tool
        assert len(cut.decompose()) == len(patch.decompose())
        assert 0 < cut.volume() < patch.volume()
        independent(cut, tool)
        west.append(finish(cut))
    return west


def north_patches(c):
    # 2008, views 555 and 556. The two small recesses follow the
    # inclined cheeks of the posts. Retain the crossbeam and the
    # entire back. No photographic evidence for a through opening.
    field = c.fill[0]
    tool = block(500, 1450, -44, 80, 400, 600)
    cut = field - tool
    assert len(cut.decompose()) == len(field.decompose())
    assert 0 < cut.volume() < field.volume()
    independent(cut, tool)
    return finish(cut)


def rails(i):
    c = Course(i).setup()
    posts = [socket(c, False), socket(c, True)]
    result = []
    for j, row in enumerate(c.rails):
        run, mid, post, ang = row[:4]
        for stem, opening in posts:
            independent(stem, c.units[j])
            independent(stem, c.fill[j])
        for k, x, head in c.heads[j]:
            if j == c.n - 1:
                width = (c.wm, c.wp, c.w)[k]
                stub = block(-width, width, -290, 50, c.y, c.y + 164)
                head -= corner(stub, x) if k == 2 else place(stub, x)
                validate(head)
            if k:
                stem, opening = posts[k - 1]
                head = validate(head - opening)
                independent(head, stem)
                if j == 0:
                    h = c.H(0, 223 if k == 2 else 225)
                    cheeks = head.slice(h + 145).decompose()
                    assert len(cheeks) == 4 and min(t.area() for t in cheeks) > 2590
            result.append([j, k, finish(place(head, -x))])
    stems = [finish(place(stem, -x)) for x, (stem, _) in zip((c.p, c.X), posts)]
    crosses = crossbars(c)
    gallery = inner(c)
    variant = fourth(c) if i == 2 else None
    profiles = {}
    branch = None
    if i == 1:
        for j in (1, 2):
            run, mid = c.rails[j][:2]
            rise = c.y0(j, 212)
            top = c.H(j, 212)
            strip = block(-970, 970, 75, 125, rise - 5, top + 5)
            c.rails[j][0] = validate(run - strip)
            wing = run ^ strip
            full, bars = straight_arms(c, 0, j, True)
            rear, extensions = straight_arms(c, 0, j)
            c.rails[j][1] = None
            straight = full + block(-c.wm, c.wm, 75, 118, rise, (top + rise) / 2)
            extra = halfspace(mitre(c.X, [-66, 60], rise, c.y0(j + 1, 212))) ^ flare(
                792.5, top, c.y0(j + 1, 212), c.side
            )
            extra = extra - (c.units[j] + c.units[j + 1])
            independent(extra, c.fill[j])
            if j == 2:
                straight, branch, slant, tongue = side_forks(c, straight)
                # Here only the four cardinal bays have a diagonal slot.
                # Pack the lip with their existing infill, not the ring.
                extra += tongue
                branch += [slant, finish(run)]
                c.rails[j][0] = None
                wing = None
            profiles[j] = [
                *map(finish, [straight, rear, extra]),
                finish(wing) if wing else None,
                bars,
                extensions,
            ]
    rows = [[finish(a) if a is not None else None for a in row] for row in c.rails]
    return dict(
        floor=plate(c),
        capital=finish(capital(i)),
        angled=angled_bed(c) if i in (1, 2) else None,
        variant=variant,
        branch=branch,
        crosses=crosses,
        inner=gallery,
        rows=rows,
        heads=result,
        stems=stems,
        fill=[finish(b) for b in c.fill],
        **({"west": west_patches(c)} if i == 0 else {}),
        **({"north": north_patches(c)} if i == 2 else {}),
        profiles=profiles,
    )


def packed():
    return json.dumps([rails(i) for i in range(4)], separators=(",", ":")) + "\n"


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--check", action="store_true")
    path = Path(__file__).resolve().parents[1] / "src/gallery-rails.json"
    data = packed()
    if parser.parse_args().check:
        assert path.read_text() == data
        print("gallery rails OK")
    else:
        path.write_text(data)
