"""Fit the two N–S beams and the boarding bearers to the inner gallery.
Input and output here are in millimetres. X east, Z south, H up.
The research model locates members, not their hidden mortises.
"""

import math
from itertools import combinations
import numpy as np
from manifold3d import Manifold as Solid, OpType

# Liang, 承重及楼板. Wang et al., main pairs 3715/16, 6649/81,
# 11862/63, 15273/302. Inner face, outer face, half length, section rise.
principal = [
    (1766.859, 2240.783, 6895.61, 557.394),
    (1766.859, 2240.783, 6895.61, 557.394),
    (1641.264, 2115.188, 6895.61, 557.394),
    (1572.166, 2046.09, 6205.70, 557.394),
]
# Along and across the 22.5° chord. Long member beneath short one.
chords = [
    (5774.36, -1448.0, 1448.0),
    (5774.36, -1448.0, 1448.0),
    (5618.59, -1383.48, 1512.52),
    (5388.45, -1288.15, 1607.85),
]
short_cross = [3401.12, 3546.45, 2913.42, 2913.42]
across = [2003.82, 1995.75, 876.14, 1809.13]
fork = [4248.43, 4089.42, 3983.05, None]
C = math.cos(math.pi / 8)
S = math.sin(math.pi / 8)
T = S / C
P = math.sqrt(0.5)
half = 98.45
bed = 81.457


def local(g, x, z):
    return g.translate((x, z, 0))


def turn(g, a):
    return g.rotate((0, 0, -a * 22.5))


def both(g):
    return g + g.mirror((0, 1, 0))


def reflect(g):
    return g.mirror((1, 0, 0))


def cut_at(g, h, upper=True):
    return g.split_by_plane((0, 0, 1), h)[0 if upper else 1]


def frame(c, d, bands, cap, bearing, ties, shelf, bridge, side_beds, lib):
    block = lib["block"]
    finish = lib["finish"]
    i, y = c.i, c.y
    top = y + 164
    R = c.r - d
    aperture = R - bed
    seat = R - 215
    left, right, end, depth = principal[i]
    bottom = top - depth
    # Object-space templates. Complete hands and separate timber pieces
    # are retained for sectioning. No booleans are run by the web page.
    solids = {}
    templates = []
    schedule = []
    patterns = {}

    def keep(name, g, axis=0):
        assert not g.is_empty() and g.volume() > 100 and g.status().name == "NoError", (name, g.volume())
        chunks = g.decompose()
        assert len(chunks) == 1, (name, len(chunks), [b.volume() for b in chunks])
        assert name not in solids
        solids[name] = g
        # Save the unique shape in wood coordinates. The placement is
        # shared between the material chart and the geometric inspection.
        stock = turn(g, -axis)
        x0, z0, h0, x1, z1, h1 = stock.bounding_box()
        x = round((x0 + x1) * 0.5, 3)
        z = round((z0 + z1) * 0.5, 3)
        raw = finish(local(stock, -x, -z))
        # Only identical oriented faces share a pattern. The authoring
        # library can enumerate congruent vertices in a different order.
        points = list(zip(*[iter(raw[0])] * 3))

        def tri(i, j, k):
            a, b, c = points[i], points[j], points[k]
            return min((a, b, c), (b, c, a), (c, a, b))

        key = tuple(sorted(tri(*f) for f in zip(*[iter(raw[1])] * 3)))
        idx = patterns.setdefault(key, len(templates))
        if idx == len(templates):
            templates.append(raw)
        schedule.append([name, idx, axis, round(x * 1000), round(z * 1000)])

    def quarter(name, g, axis):
        for k in range(4):
            a = g if k % 2 == 0 else reflect(g)
            if k >= 2:
                a = a.mirror((0, 1, 0))
            keep(name + str(k), a, [axis, -axis, 8 - axis, 8 + axis][k])

    def octagon(radius):
        plate = block(-radius, radius, -radius, radius, -250, 1800)
        return plate ^ turn(plate, 2)

    clear = octagon(aperture)
    body = octagon(seat)
    # The supporting perimeter plate is 370 mm wide. The flanks of
    # the saddle run down to that actual top, 103.5 mm of bearing
    # inside the inner band. Trim both chords to the symmetry line.
    q, a, b = chords[i]
    lower = turn(block(-4000, 4000, q - half, q + half, 0, bottom / 2), 1)
    lower = lower ^ clear ^ block(0, 7000, 0, 7000, 0, 1800)
    upper = turn(block(a, b, q - half, q + half, bottom / 2, bottom), 1)
    assert (upper - clear).volume() < 0.01
    quarter("chord", lower, 5)
    quarter("cushion", upper, 5)
    # Project the cap beam onto the axes of this model. Only the NS
    # sides of the head stacks have to receive the long beam.
    stock = block(left, right, -end, end, bottom, top)
    if i == 3:
        # The 5th gallery is shallow. Wang 13486 and 15650 only
        # occupy the central stripe under 15302. A full-width cut
        # up to the tail top would discard both cheeks unnecessarily.
        ledge=(c.y0(1,225)+shelf)/2
        stock -= both(block(left - 2, right + 2, aperture, end + 1, bottom - 2, ledge))
        stock -= both(local(side_beds[3],0,c.r))
    blank = stock + reflect(stock)
    # At the two ends retain the original upper plate. The existing
    # radial beams land in open housings cut from the top of the girder.
    for timber in [bearing, *ties]:
        stock -= both(local(timber, 0, c.r))
    for j, band in enumerate([*bands, cap]):
        native = local(band, 0, c.r)
        for n in range(8):
            g = turn(native, n * 2)
            if n % 4 == 0:
                g -= blank
            for k, part in enumerate(sorted(g.decompose(), key=lambda q: q.bounding_box())):
                keep("tie" + str(n) + "b" + str(j) + "p" + str(k), part, 4 + n * 2)
    if side_beds is not None:
        for n in range(8):
            g = side_beds[int(n in (2, 6))]
            keep("bed" + str(n), turn(local(g, 0, c.r), 2 * n), 4 + n * 2)
            course=turn(local(side_beds[2],0,c.r),2*n)
            if n in (0,4):
                course-=blank
            keep("shelf"+str(n),course,4+n*2)
    if bridge is not None:
        for n in range(0, 8, 2):
            g = turn(local(bridge, 0, c.r), 2 * n)
            if n % 4 == 0:
                g -= blank
            for k, part in enumerate(sorted(g.decompose(), key=lambda q: q.bounding_box())):
                keep("band" + str(n) + "p" + str(k), part, 4 + n * 2)
    # 244.02 mm deep secondary stock. The inner ledge below the
    # plate carries each shoulder. A tongue stays below the top cover.
    h = top - 244.02
    mid = top - 122.01

    def shoe(g):
        tip = (g ^ clear) - body
        return (g ^ body) + cut_at(cut_at(tip, y), y + 110, False)

    def over(g, seat):
        return g - cut_at(seat, mid, False)

    def under(g, rail):
        return g - cut_at(rail, mid)

    ns = shoe(block(-half, half, -8000, 8000, h, top))
    ew = shoe(block(-8000, 8000, -half, half, h, top))
    keep("east", over(under(ew, ns), blank), 4)
    stock = under(stock, ew)
    q = short_cross[i]
    transverse = block(-left - 105, left + 105, q - half, q + half, h, top)
    # The three ties span between the NS beams and receive the long
    # centre joist from below. Keep both ends of that joist seated.
    keeper = over(over(ns, ew), both(transverse))
    keep("south", keeper)
    for k, sign in enumerate([q, -q]):
        g = block(-left - 105, left + 105, sign - half, sign + half, h, top)
        keep("cross" + str(k), over(under(g, ns), blank), 4)
        stock = under(stock, g)
    # A diagonal reaches each oblique face. Its return and the outer
    # joist share a mortise only where their projected feet agree.
    stop = block(right - 105, 8000, 0, 8000, -200, 1900)
    diag = turn(block(-half, half, 0, 9000, h, top), 2) ^ stop
    sideZ = across[i]
    if i in (0, 1):
        diag ^= block(0, 8000, sideZ + half, 8000, h, top)
    diag = shoe(diag)
    forkZ = fork[i]
    if forkZ:
        # Normal offset of the short diagonal relative to the main.
        intercept = forkZ * C + right * S
        brace = turn(block(-3000, 5000, intercept - half, intercept + half, h, top), 1) ^ stop
        brace = brace.split_by_plane((-P, P, 0), 0)[0]
        quarter("brace", over(over(brace, diag), blank), 5)
        diag = under(diag, brace)
        stock = under(stock, both(brace))
    quarter("oblique", over(diag, blank), 2)
    stock = under(stock, both(diag))
    if i == 2:
        offset = sideZ * C - right * S
        side = turn(block(0, 8500, offset - half, offset + half, h, top), -1) ^ stop
        direction = 3
    elif i == 3:
        # The fifth-floor pair is below the main boarding joists in
        # the reference (15303–06). Its ends seat on the second band.
        level = c.y0(1, 212)
        side = block(right - 105, aperture, sideZ - half, sideZ + half, top - 609.08, top - 409.08)
        side -= block(aperture - 99, aperture + 1, 0, 8000, 0, level)
        side -= block(0, right, 0, 8000, 0, level)
        stock -= both(side)
        quarter("side", side, 4)
    else:
        side = block(right - 105, 8000, sideZ - half, sideZ + half, h, top)
        direction = 4
    if i != 3:
        side = shoe(side)
        quarter("side", over(side, blank), direction)
        stock = under(stock, both(side))
    keep("main0", stock)
    keep("main1", reflect(stock))
    bounds = {k: np.array(v.bounding_box()).reshape(2, 3) for k, v in solids.items()}
    for a, b in combinations(solids, 2):
        if (
            np.min(np.minimum(bounds[a][1], bounds[b][1]) - np.maximum(bounds[a][0], bounds[b][0]))
            < 0.0001
        ):
            continue
        v = (solids[a] ^ solids[b]).volume()
        assert abs(v) < 0.1, (a, b, v)
    return dict(pieces=schedule, templates=templates)
