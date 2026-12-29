"""Five rectangular courses, measured in millimetres from a 46 m datum.
The stations follow the existing five ties. Section and housing profiles
are reconstructed. Liang describes rectangular stock, not cylindrical purlins.
"""

import numpy as np
from manifold3d import Manifold as M, CrossSection as X, OpType
from math import tan, pi

T = tan(pi / 8)
SEATS = [
    (9636.55, 2232, 0.55),
    (7657.35, 3151, 0.525),
    (5662.65, 4188.8, 0.601),
    (3523.55, 5523, 0.72),
    (1331.95, 7170, 0.82),
]


def rim(i):
    r, z, rake = SEATS[i]
    if i == 4:
        # The inner 198 mm support the brick drum. The outboard shoulder
        # is 64 mm lower to receive the upper ends of the cedar rafters.
        shape = [(1202, 6910), (1445, 6910), (1445, 7070), (1400, 7106), (1400, 7170), (1202, 7170)]
        return (
            X.even_odd([np.asarray(shape, dtype=float)])
            .extrude(1800)
            .transform([[0, 0, 1, -900], [1, 0, 0, 0], [0, 1, 0, 0]])
            .trim_by_plane((1, T, 0), 0)
            .trim_by_plane((-1, T, 0), 0)
            .as_original()
            .simplify(0.01)
        )
    out = 85
    setback = 24 if i == 2 else 12
    shape = [
        (r - out, z - 260),
        (r + out, z - 260),
        (r + out, z - (out + setback) * rake),
        (r - setback, z),
        (r - out, z),
    ]

    # Short bevel at the upper edge, distinct from a round purlin.
    # The first ring follows the flare of the eave.
    def length(a, b, ya, yb):
        t = X.even_odd([np.asarray(shape)]).extrude(b - a)
        t = t.transform([[0, 0, 1, a], [1, 0, 0, 0], [0, 1, (yb - ya) / (b - a), ya]])
        return t

    curve = [(0, 0), (1990, 4), (3010, 10), (3530, 16), (4100, 27)] if not i else [(0, 0), (4200, 0)]
    t = M.batch_boolean([length(a, b, ya, yb) for (a, ya), (b, yb) in zip(curve, curve[1:])], OpType.Add)
    if i == 0:

        def bed(p):
            if p[2] < z - 200:
                p[2] = z - 260
            return p

        t = t.warp(bed)
    return (
        (t + t.mirror((1, 0, 0)))
        .trim_by_plane((1, T, 0), 0)
        .trim_by_plane((-1, T, 0), 0)
        .as_original()
        .simplify(0.01)
    )


def house_hip(beam):
    # Centred on the bisector. The masonry drum has two intersecting
    # facets at the back of the hip. Scribe both, then all five seats.
    tip = 1400 / np.cos(pi / 8)
    shape = [(-500, 0), (500, 0), (500, tip - T * 500), (0, tip), (-500, tip - T * 500)]
    beam -= X.even_odd([np.array(shape)]).extrude(8000)
    for i in range(5):
        m = rim(i).rotate([0, 0, 22.5])
        beam -= m + m.mirror([1, 0, 0])
    return beam
