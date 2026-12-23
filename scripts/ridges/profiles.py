"""Diagonal masonry runs, in metres. Foot stations follow the existing roof.
The upper ordinates, end rakes and course counts are photographic estimates.
The last 0.35 m carries a level animal seat on storeys 0–4.
"""

import itertools
from math import cos, pi, sin

import numpy as np

# (radius, bed, top of masonry below the covers)
stations = [
    [
        (12.696, 12.076, 12.214),
        (13.650, 11.618, 11.977),
        (14.695, 11.156, 11.626),
        (15.621, 10.826, 11.296),
        (16.416, 10.592, 11.022),
        (17.315, 10.371, 10.739),
        (18.060, 10.211, 10.539),
        (18.473, 10.129, 10.471),
        (18.822, 10.063, 10.460),
    ],
    [
        (12.306, 15.936, 16.395),
        (13.090, 15.585, 16.103),
        (13.867, 15.283, 15.806),
        (14.407, 15.107, 15.597),
        (14.762, 15.003, 15.455),
        (15.512, 14.804, 15.185),
        (15.930, 14.703, 15.061),
        (16.275, 14.620, 15.026),
    ],
    [
        (11.779, 24.661, 25.198),
        (12.132, 24.487, 25.052),
        (12.907, 24.138, 24.672),
        (13.534, 23.911, 24.366),
        (13.824, 23.818, 24.237),
        (14.605, 23.596, 23.950),
        (15.110, 23.465, 23.824),
        (15.477, 23.375, 23.801),
    ],
    [
        (11.233, 33.171, 33.872),
        (12.014, 32.819, 33.438),
        (12.668, 32.569, 33.104),
        (12.910, 32.487, 32.993),
        (13.675, 32.250, 32.677),
        (14.214, 32.096, 32.509),
        (14.577, 31.997, 32.468),
    ],
    [
        (10.642, 41.496, 42.098),
        (11.170, 41.238, 41.809),
        (11.558, 41.077, 41.633),
        (12.059, 40.897, 41.412),
        (12.811, 40.669, 41.137),
        (13.090, 40.594, 41.043),
        (13.467, 40.497, 41.019),
    ],
    [
        (1.442, 53.573, 53.815),
        (3.814, 52.104, 52.342),
        (6.129, 50.730, 50.995),
        (8.288, 49.659, 49.968),
        (9.697, 49.053, 49.370),
        (10.443, 48.765, 49.063),
        (11.198, 48.543, 48.767),
        (11.638, 48.450, 48.671),
        (12.070, 48.354, 48.592),
        (12.393, 48.290, 48.558),
    ],
]
# Horizontal run from the top of each exposed end to its toe, heading outwards.
rakes = [0.088, 0.081, 0.093, 0.095, 0.032, 0.012]
courses = [6, 6, 7, 8, 3, 1]
# Centreline of the narrow projecting starter roll under each end.
ends = [19.541, 17.013, 16.183, 15.218, 14.348, 13.623]
s, c = sin(pi / 8), cos(pi / 8)


def unit(v):
    return v / np.maximum(1e-12, np.linalg.norm(v, axis=-1, keepdims=True))


def curve(x, y):
    slopes = np.gradient(y, x)

    def sample(t):
        i = max(0, min(len(x) - 2, np.searchsorted(x, t) - 1))
        d = x[i + 1] - x[i]
        f = np.clip((t - x[i]) / d, 0, 1)
        return (
            y[i]
            + (y[i + 1] - y[i]) * f * f * (3 - 2 * f)
            + d * f * (1 - f) * ((1 - f) * slopes[i] - f * slopes[i + 1])
            + min(0, t - x[0]) * slopes[0]
            + max(0, t - x[-1]) * slopes[-1]
        )

    return sample


class Surface:
    """Build indexed strips with separate UV charts at hard corners."""

    def __init__(self):
        self.verts = []
        self.faces = []

    def patch(self, rows, flip=False):
        start = len(self.verts)
        width = len(rows[0])
        for j, row in enumerate(rows):
            self.verts.extend(row)
            if not j:
                continue
            for k in range(width - 1):
                a = start + (j - 1) * width + k
                b = a + width
                self.faces.extend(
                    [(a, b, a + 1), (a + 1, b, b + 1)] if flip else [(a, a + 1, b), (a + 1, b + 1, b)]
                )

    def arrays(self):
        v = np.array(self.verts)
        r, y, w, u, h, tone = v.T
        xyz = np.column_stack([s * r + c * w, y, c * r - s * w])
        uv = np.column_stack([u, h])
        ix = np.array(self.faces)
        a, b, d = ix.T
        e1, e2 = xyz[b] - xyz[a], xyz[d] - xyz[a]
        du, dv = uv[b] - uv[a], uv[d] - uv[a]
        det = du[:, 0] * dv[:, 1] - du[:, 1] * dv[:, 0]
        assert np.min(abs(det)) > 1e-12

        def mean(data):
            total = np.zeros_like(xyz)
            for k in ix.T:
                np.add.at(total, k, unit(data))
            return unit(total)

        n = mean(np.cross(e1, e2))
        tan = mean((e1 * dv[:, 1, None] - e2 * du[:, 1, None]) / det[:, None])
        bitan = mean((e2 * du[:, 0, None] - e1 * dv[:, 0, None]) / det[:, None])
        tan = unit(tan - n * np.sum(n * tan, 1)[:, None])
        handed = np.where(np.sum(np.cross(n, tan) * bitan, 1) < 0, -1, 1)
        return {
            "POSITION": xyz.astype("f"),
            "NORMAL": n.astype("f"),
            "TANGENT": np.column_stack((tan, handed)).astype("f"),
            "TEXCOORD_0": uv.astype("f"),
            "COLOR_0": np.column_stack([tone, tone, tone, np.full(len(v), 255)]).clip(0, 255).astype("B"),
            "indices": ix.reshape(-1, 1).astype("H"),
        }


def join(a, b):
    return {
        k: np.concatenate((v, b[k] + len(a["POSITION"]) if k == "indices" else b[k]))
        for k, v in a.items()
    }


def flashing(prim):
    # Only the last 52 faces belong to the octagonal apron. Its UVs,
    # contact shading and interface with the purlins are unchanged.
    ids, new = np.unique(prim["indices"][-156:], return_inverse=True)
    assert min(prim["POSITION"][ids, 0]) < 0
    return {k: new.reshape(-1, 1).astype("H") if k == "indices" else v[ids] for k, v in prim.items()}


def bedding_depth(sheet, run, widths, apron, level):
    """Project the outside of the fillet onto the adjacent pan triangles."""
    x, y, z = sheet["POSITION"].T.astype(float)
    points = np.column_stack((s * x + c * z, y, c * x - s * z))
    a, b, d = points[sheet["indices"].reshape(-1, 3)].transpose(1, 0, 2)
    b, d = b - a, d - a
    det = b[:, 0] * d[:, 2] - b[:, 2] * d[:, 0]
    det[abs(det) < 1e-10] = np.nan
    depth = []
    for r, w in zip(run, widths):
        x, z = r - a[:, 0], -w - a[:, 2]
        u = (x * d[:, 2] - z * d[:, 0]) / det
        v = (z * b[:, 0] - x * b[:, 2]) / det
        within = (u >= -1e-5) & (v >= -1e-5) & (u + v <= 1.00001)
        hits = (a[:, 1] + u * b[:, 1] + v * d[:, 1])[within]
        # The half-round starter covers the last few centimetres beyond
        # the field of tiles. Let the exposed bed die into its underside.
        depth.append(max(0.117, apron(r) - hits.max() + 0.024) if hits.size else 0.136)
    assert max(depth) < 0.29 and max(depth) > 0.14, (level, depth)
    # Continue the mortar into the valley between samples, without a step.
    return np.array([max(depth[max(0, i - 1) : i + 2]) for i in range(len(depth))])


def ridge(level, original, sheet):
    rs, base, crown = np.array(stations[level]).T
    low, high = curve(rs, base), curve(rs, crown)
    root, tip = rs[0], rs[-1]
    apex = level == 5
    count = courses[level]
    toe = tip + rakes[level]
    bed, body, roll, cover = [Surface() for _ in range(4)]
    # Splayed grey bedding narrows over the projecting half-round tile.
    run = np.r_[rs, [toe + 0.028, (toe + ends[level]) * 0.5, ends[level] - 0.125, ends[level]]]
    # Sink the apron under the starter roll as it leaves the masonry.
    terminal = [9.865, 14.398, 23.151, 31.771, 40.235, 47.996][level]

    def apron(r):
        u = np.clip((r - toe) / (ends[level] - toe), 0, 1)
        return low(r) + u * (terminal - low(ends[level]) - 0.06) - 0.03 * np.sin(pi * u)

    f = np.maximum(0, (run - toe) / (ends[level] - toe))
    widths = 0.213 * (1 - 0.40 * f - 0.41 * f**9)
    depth = bedding_depth(sheet, run, widths, apron, level)

    def section(i):
        r = run[i]
        # The two wings share the same seat, with a flared lower arris.
        return [
            (widths[i] * x, apron(r) + h, col)
            for x, h, col in (
                (1, -depth[i], 96),
                (0.98, -0.088, 139),
                (0.92, -0.025, 182),
                (0.74, 0.051, 191),
                (0, 0.069, 168),
            )
        ]

    for sign in [1, -1]:
        bed.patch(
            [
                [(r, y, sign * x, r / 1.56, (y - apron(r)) / 1.17, col) for x, y, col in section(i)]
                for i, r in enumerate(run)
            ],
            sign < 0,
        )
    for i in [0, -1]:
        rows = [
            [(run[i], y, sign * x, sign * x / 0.78, -y / 0.78, col) for sign in [-1, 1]]
            for x, y, col in section(i)
        ]
        bed.patch(rows[:-1], i == 0)
        # One triangle closes the triangular crown of the end face.
        n = len(bed.verts)
        bed.verts.append(rows[-1][0])
        bed.faces.append((n - 1, n - 2, n) if i == 0 else (n - 2, n - 1, n))
    bed.patch(
        [
            [(r, apron(r) - depth[i], sign * widths[i], r / 1.56, sign * 0.17, 94) for sign in [-1, 1]]
            for i, r in enumerate(run)
        ]
    )
    # Thin bands of overlapping clay. Each exposed edge projects beyond
    # its bed joint. Carry that same small relief across the outer face.
    cuts = []
    for j in range(count):
        for a, offset, tone in [(0, -0.002, 153), (0.20, 0.002, 220), (0.91, 0.004, 211)]:
            cuts.append(((j + a) / count, offset, tone))
    cuts.append((1, -0.003, 192))

    def course(r, f, step, tone, sign, end=False):
        reach = max(0, 1 - (tip - r) / 0.40)
        x = r + reach * ((1 - f) * rakes[level] + step * 1.04)
        w = (
            0.139
            + 0.008 * reach
            - 0.006 * f
            + step
            + 0.002 * sin(22 * f + level)
            + 0.0017 * sin(f * 37 + r * 7)
        ) * sign
        start = low(x) + 0.033
        y = start + (high(x) - start) * f + 0.018 * f * (1 - f) * sin(9 * x + level + f * 20)
        return (
            x,
            y,
            w,
            (w if end else x) / 1.34,
            -f * count / 6.0,
            tone * (0.92 + 0.085 * cos(r * 7 + level + f * 5)),
        )

    for sign in [1, -1]:
        body.patch([[course(r, *key, sign) for key in cuts] for r in rs], sign < 0)
    for r in [root, tip]:
        body.patch([[course(r, *key, sign, True) for sign in [-1, 1]] for key in cuts], r == root)
    for edge in [0, -1]:
        body.patch(
            [
                [
                    course(r, *cuts[edge], sign, True)[:3] + (r / 1.34, sign * 0.38, 185)
                    for sign in [-1, 1]
                ]
                for r in rs
            ],
            edge != 0,
        )

    # One segment per visible overlap. A narrow bevel casts its own
    # dark line, without a double set of fake joints in the shader.
    def rolls(target, start, stop, n, section, sign, top):
        seams = np.linspace(start, stop, n + 1)
        for j, (a, b) in enumerate(itertools.pairwise(seams)):
            rows = []
            for r, f in [(a, 0.88), (b - 0.023, 1), (b, 0.94)]:
                line = []
                for k, (x, y, t) in enumerate(section):
                    z = high(r) if top else low(r)
                    h = z + y * f
                    w = x * sign * (f if top else 1 + 0.29 * (f - 1))
                    line.append(
                        (
                            r,
                            h,
                            w,
                            r / 0.78,
                            k * 0.064,
                            t * (0.92 + 0.07 * sin(5 * j + level)) * (0.84 if r == a else 1),
                        )
                    )
                rows.append(line)
            target.patch(rows, sign < 0)
            # Return the exposed nose to the bedding, including at the last tile.
            edge = rows[-1]
            baseY = (high(b) - 0.042) if top else (low(b) - 0.008)
            target.patch(
                [
                    [
                        (
                            r,
                            baseY if top else y,
                            w if top else 0.119 * sign,
                            w / 0.78 if top else 0.119 * sign / 0.78,
                            (baseY if top else y) / 0.78,
                            t * 0.75,
                        ),
                        (r, y, w, w / 0.78, y / 0.78, t * 0.92),
                    ]
                    for r, y, w, u, v, t in edge
                ],
                sign < 0,
            )

    foot = [
        (0.147, 0.002, 110),
        (0.19, 0.017, 156),
        (0.207, 0.061, 175),
        (0.185, 0.113, 211),
        (0.127, 0.130, 155),
    ]
    if level >= 4:
        foot = [(x, y * (1.24 if apex else 1.18), col) for x, y, col in foot]
    for sign in [1, -1]:
        rolls(roll, root, toe - 0.004, round((toe - root) / 0.40), foot, sign, False)
    tile = [
        (0.124, -0.038, 103),
        (0.123, 0.009, 130),
        (0.113, 0.033, 139),
        (0.084, 0.059, 153),
        (0.044, 0.075, 160),
        (0, 0.079, 161),
    ]
    tile += [(-x, y, t) for x, y, t in tile[-2::-1]]
    finish = tip + 0.014 if apex else tip - 0.253
    rolls(cover, root, finish, round((finish - root) / 0.35), tile, 1, True)
    result = [part.arrays() for part in (bed, body, roll, cover)]
    if not apex:
        result[0] = join(result[0], flashing(original))
    return result


def round_end(parts):
    # The aerial clearly separates the small round seal at the end of
    # the high roll from the normal disc projecting over the eaves.
    r, y = 12.445, 48.521
    collar = Surface()
    collar.patch(
        [
            [
                (x, y + a * sin(i * pi / 8), a * cos(i * pi / 8), x / 0.78, i * 0.036, shade)
                for i in range(17)
            ]
            for x, a, shade in [(r - 0.115, 0.079, 124), (r - 0.023, 0.081, 159), (r, 0.074, 136)]
        ]
    )
    # Run the lower cover under the rounded stop, leaving the outer
    # disc and the last two drip joints in their measured positions.
    parts[0] = {k: v.copy() for k, v in parts[0].items()}
    pos = parts[0]["POSITION"]
    inner = pos[:, 0] * s + pos[:, 2] * c < 12.60
    assert inner.any()
    pos[inner] += np.array([-0.22 * s, 0.053, -0.22 * c])
    parts[0] = join(parts[0], collar.arrays())
    for j in (1, 2):
        copy = {k: v.copy() for k, v in parts[j].items()}
        p = copy["POSITION"]
        p[:] = (p - [(ref := 13.645 if j == 1 else 13.695) * s, 47.990, ref * c]) * 0.91 + [
            r * s,
            y,
            r * c,
        ]
        parts[j] = join(parts[j], copy)
    return parts
