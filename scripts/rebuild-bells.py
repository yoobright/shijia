"""Wind bells under the hip beams of the timber pagoda at Yingxian.
Keeps all eight radial instances of a tier. Y up, metres. Pivots at beam soffits.
Usage: python scripts/rebuild-bells.py assets/yingxian.glb.gz whole.glb mips
Requires NumPy, scipy, Pillow and shapely >=2.1. Supply the other existing
overview JPEGs in mips before generating the stream. Only the wind bell
primitives, texture set and associated metadata are replaced.
"""

from pathlib import Path
from math import sin, cos, pi, tau
from collections import Counter
import numpy as np, json, struct, sys, io
from shapely import Polygon, constrained_delaunay_triangles
from scipy.ndimage import gaussian_filter
from PIL import Image

# Surveyed elevation is unchanged. The offsets, bell dimensions and fit are visual estimates.
# Surface intersections sampled on the actual cedar and timber meshes.
anchors = np.array(
    [
        [[7.347923, 9.5676912, 17.7394555], [7.0504432, 9.4830075, 17.0212754]],
        [[6.3790776, 14.1056609, 15.4004552], [6.0782474, 14.0569245, 14.674187]],
        [[6.0508225, 22.863794, 14.6079775], [5.7829434, 22.8099012, 13.9612603]],
        [[5.6846578, 31.4984413, 13.7239777], [5.3557197, 31.5021173, 12.9298507]],
        [[5.3535838, 39.9378985, 12.9246944], [5.0784483, 39.8907664, 12.2604586]],
        [[5.1037944, 47.6825805, 12.3216492], [4.8397538, 47.5854675, 11.6841992]],
    ]
)
kinds = [
    ("crescent", "gourd"),
    ("circle", "circle"),
    ("rosette", "rosette"),
    ("plain", "rosette"),
    ("crescent", "gourd"),
    ("rosette", "gourd"),
]
slots = [(False, True), (False, False), (False, False), (False, True), (False, True), (False, False)]
leaves = [(1, 1), (1, 1), (0, 1), (1, 0), (0, 0), (1, 0)]
scales = [(0.82, 1.05), (0.80, 1.0), (0.82, 0.99), (0.94, 1.11), (0.82, 1.005), (0.84, 1.0)]


def vec(x, y, z):
    return np.array([x, y, z], float)


def norm(x):
    return x / np.maximum(1.0e-13, np.linalg.norm(x, axis=-1, keepdims=True))


X, Y, Z = np.eye(3)


# A shared, seamless cast-metal swatch. Main colour is neutral so vertex
# tints can distinguish soot-dark castings, warm rims and cooler patinas.
def cast():
    rng = np.random.default_rng(149)
    h, w = 384, 768

    def fog(s, stretch=1):
        f = gaussian_filter(rng.normal(size=(h, w)), (s * stretch, s), mode="wrap")
        return f / f.std()

    def mix(x, a, b):
        return np.clip((x - a) / (b - a), 0, 1)

    flow = fog(1.9, 14)
    fine = fog(0.52)
    fleck = fog(1.22)
    large = 0.64 * fog(24) + 0.50 * fog(8) + 0.24 * fog(2.8)
    field = large + 0.21 * flow + 0.12 * fine
    patina = mix(field + 0.16 * fleck, 0.16, 1.15)
    pits = mix(fleck + 0.28 * fine + 0.23 * field, 1.58, 2.47)
    salt = mix(0.34 * fine + 0.43 * fleck + 0.37 * field, 1.17, 1.61)
    wear = mix(0.44 * field + 0.71 * fog(4) + 0.39 * flow + 0.22 * fine, 1.4, 2.2)
    grain = 3.5 * fine + 5 * fleck + 4 * flow + 5 * large
    oxide = mix(0.72 * field + 0.44 * fog(4) + 0.23 * fleck, -0.49, -1.6)
    base = (
        np.array([177, 163, 140])
        + grain[:, :, None]
        + patina[:, :, None] * [-29, -14, -7]
        + oxide[:, :, None] * [-35, -43, -42]
    )
    base += (
        wear[:, :, None] * [28, 25, 22]
        - pits[:, :, None] * [35, 33, 29]
        + salt[:, :, None] * [44, 45, 44]
    )
    # Vertical mould seam and a broken ridge, aligned with the quarter panels.
    x = (np.arange(w) + 0.5) / w
    line = np.exp(-((np.abs(((x * 8 + 0.5) % 1) - 0.5) / 0.014) ** 2))[None, :] * (0.82 + 0.14 * large)
    base += line[:, :, None] * [24, 22, 17]
    rough = 145 + patina * 58 + oxide * 33 + 10 * fleck + pits * 15 - 25 * wear + 38 * salt - 18 * line
    metallic = 187 - 83 * patina - 48 * oxide + 60 * wear - 26 * pits - 122 * salt + line * 9
    metal = np.stack([rough, rough, metallic], axis=-1)
    height = (
        0.06 * fine
        + 0.135 * fleck
        + 0.34 * field
        + 0.055 * flow
        - 0.64 * pits
        + 0.88 * line
        + 0.15 * salt
    )

    def diff(axis):
        return np.roll(height, -1, axis) - np.roll(height, 1, axis)

    relief = norm(np.stack([-diff(1), diff(0), np.full_like(fine, 2.55)], axis=2)) * 127 + 128
    for label, array in [("color", base), ("normal", relief), ("roughness", metal)]:
        buf = io.BytesIO()
        im = Image.fromarray(np.clip(array, 0, 255).astype("uint8"))
        im.save(
            buf, format="JPEG", quality=88 if label != "normal" else 90, optimize=True, subsampling=0
        )
        yield "windbell-" + label, buf.getvalue()


class Mesh:
    def __init__(self):
        self.faces = []

    def mark(self, center, size, angle):
        self.anchor = center
        self.size = size
        a = pi / 8 + angle
        self.mat = np.array([[cos(a), 0, -sin(a)], [0, 1, 0], [sin(a), 0, cos(a)]])

    def face(self, pts, direction, shade, group, uv=None):
        pts = np.asarray(pts)
        back = np.dot(np.cross(pts[1] - pts[0], pts[2] - pts[0]), direction) < 0
        if back:
            pts = pts[::-1]
        if uv is None:
            ax = np.argmax(abs(norm(direction)))
            local = pts[:, [(ax + 1) % 3, (ax + 2) % 3]]
            uv = local / [0.71, 0.34] + [0.37, 0.11]
            if direction[ax] > 0:
                uv[:, 1] *= -1
        elif back:
            uv = uv[::-1]
        points = np.round(self.anchor + pts @ self.mat * self.size, 7).astype("f")
        if np.ndim(shade) < 2:
            shade = [shade] * len(pts)
        elif back:
            shade = shade[::-1]
        corners = list(zip(points, uv, shade))
        for j in range(2, len(pts)):
            self.faces.append((group, [corners[0], corners[j - 1], corners[j]]))

    def build(self):
        # Hash by smoothing group, retaining hard edges on the open lip and holes.
        keys = {}
        points = []
        colors = []
        maps = []
        ix = []
        posids = {}
        weld = []
        for group, tri in self.faces:
            for xyz, uv, c in tri:
                p = (group, tuple(xyz))
                key = p, tuple(np.round(uv, 6)), tuple(c)
                if key not in keys:
                    keys[key] = len(points)
                    points.append(xyz)
                    maps.append(uv)
                    colors.append(c)
                    weld.append(posids.setdefault(p, len(posids)))
                ix.append(keys[key])
        v = np.array(points, dtype=float)
        u = np.asarray(maps)
        t = np.array(ix).reshape(-1, 3)
        i, j, k = t.T
        a, b = v[j] - v[i], v[k] - v[i]
        f = np.cross(a, b)
        assert np.min(np.linalg.norm(f, axis=1)) > 1.0e-10
        nn = np.zeros((len(posids), 3))
        tan = np.zeros_like(v)
        du, dv = u[j] - u[i], u[k] - u[i]
        det = du[:, 0] * dv[:, 1] - du[:, 1] * dv[:, 0]
        assert (abs(det) > 1e-12).all(), np.sum(abs(det) < 1e-12)
        tg = norm((a * dv[:, 1:] - b * du[:, 1:]) / det[:, None])
        hand = np.zeros(len(points))
        for z in range(3):
            l = t[:, z]
            e1 = norm(v[t[:, (z + 1) % 3]] - v[l])
            e2 = norm(v[t[:, (z + 2) % 3]] - v[l])
            angle = np.arccos((e1 * e2).sum(1).clip(-1, 1))[:, None]
            np.add.at(nn, np.array(weld)[l], norm(f) * angle)
            np.add.at(tan, l, tg * angle)
            np.add.at(hand, l, np.sign(det))
        normals = norm(nn[weld])
        tangents = norm(tan - np.sum(normals * tan, axis=1, keepdims=True) * normals)
        tangents = np.c_[tangents, np.where(hand > 0, 1.0, -1.0)]
        assert np.min((normals[i] * norm(f)).sum(1)) > -0.05
        edges = Counter(
            (tuple(v[ii]), tuple(v[jj])) for row in t for ii, jj in zip(row, [row[1], row[2], row[0]])
        )
        un = [e for e, n in edges.items() if n != 1 or edges[e[::-1]] != 1]
        if un:
            raise ValueError(("open edges", len(un), un[:2]))
        return dict(
            POSITION=v.astype("<f4"),
            NORMAL=normals.astype("<f4"),
            TEXCOORD_0=u.astype("<f4"),
            COLOR_0=np.c_[np.clip(np.asarray(colors) * 255, 0, 255), np.full(len(colors), 255)].astype(
                "u1"
            ),
            TANGENT=tangents.astype("<f4"),
            indices=t.astype("<u2").reshape(-1),
        )


def circle(x, h, r, n=12):
    return [(x + r * cos(a * tau / n), h + r * sin(a * tau / n)) for a in range(n)]


def cuts(kind, inner):
    if kind == "slots":
        return [
            [
                (u + dx, 0.146 + dy)
                for dx, dy in [
                    (-0.004, -0.012),
                    (-0.002, -0.015),
                    (0.004, -0.014),
                    (0.004, 0.013),
                    (0.001, 0.015),
                    (-0.004, 0.014),
                ]
            ]
            for u in [-0.019, 0, 0.019]
        ]
    if kind == "plain":
        return []
    if kind == "rosette":
        return [
            [
                (a * (0.004 + 0.015 * x), 0.161 + b * (0.004 + 0.015 * y))
                for x, y in [(0, 0), (1, 0), (0.87, 0.52), (0.52, 0.87), (0, 1)]
            ]
            for a in (-1, 1)
            for b in (-1, 1)
        ]
    if kind == "circle":
        return [circle(0, 0.155, 0.021 if inner else 0.024, 16)]
    if kind == "gourd":
        return [
            [
                (x, 0.157 + y)
                for x, y in [
                    (0, -0.031),
                    (0.008, -0.028),
                    (0.012, -0.021),
                    (0.011, -0.015),
                    (0.007, -0.01),
                    (0.02, -0.006),
                    (0.025, 0.002),
                    (0.025, 0.011),
                    (0.019, 0.017),
                    (0, 0.018),
                    (-0.019, 0.017),
                    (-0.025, 0.011),
                    (-0.025, 0.002),
                    (-0.02, -0.006),
                    (-0.007, -0.01),
                    (-0.011, -0.015),
                    (-0.012, -0.021),
                    (-0.008, -0.028),
                ]
            ]
        ]
    return [
        [
            (-0.026, 0.145),
            (-0.02, 0.144),
            (-0.01, 0.148),
            (0, 0.149),
            (0.012, 0.148),
            (0.021, 0.144),
            (0.026, 0.145),
            (0.025, 0.152),
            (0.019, 0.159),
            (0.011, 0.164),
            (0, 0.166),
            (-0.011, 0.164),
            (-0.019, 0.159),
            (-0.025, 0.152),
        ]
    ]


def shell(g, kind, inner, level):
    # A short shoulder and tapered cast wall with four arched cusps. Unwrap the pierced belt in quadrants.
    n = 10
    narrow = inner and level != 2

    # The inner bell has a longer shoulder and a wider arch. The outer bell
    # ends in short rounded feet. Keep all four lobes part of the hollow casting.
    def surf(a, h, r):
        square = 0.046 if narrow else 0.067
        r *= 1 - square * cos(4 * a) + 0.006 * sin(3 * a + level) + 0.004 * cos(7 * a - 0.4 * level)
        return vec(r * sin(a), -h, r * cos(a))

    def lip(a):
        d = abs((a + pi / 4) % (pi / 2) - pi / 4)
        span = 0.774 if narrow else 0.594
        drop = 0.089 if narrow else 0.074
        arch = max(0.0, 1 - (d / span) ** 2) ** 0.58
        base = 0.377 if narrow else 0.357
        return (
            base
            - drop * arch
            + 0.0038 * sin(5 * a + level)
            + 0.0021 * sin(11 * a - level)
            - (0.003 if d > 0.75 else 0.0)
        )

    def on(a, h):
        return a / tau + 0.125 + (0.375 if inner else 0), (h - 0.056) / 0.34

    def pol(a):
        return vec(sin(a), 0, cos(a))

    # Broad local colour under neutral light. Upper bells look cooler against sky.
    body = [
        [(0.91, 0.76, 0.57), (0.93, 0.81, 0.63)],
        [(0.77, 0.85, 0.86), (0.67, 0.72, 0.75)],
        [(0.66, 0.64, 0.63), (0.59, 0.61, 0.62)],
        [(0.73, 0.71, 0.72), (0.64, 0.67, 0.70)],
        [(0.43, 0.49, 0.62), (0.64, 0.66, 0.69)],
        [(0.44, 0.50, 0.59), (0.40, 0.45, 0.55)],
    ]
    outer = np.array(body[level][int(inner)])
    seat = np.array([0.105, 0.093, 0.078])
    edge = 0.48 * outer + np.array([0.56, 0.56, 0.53])
    shoulder = 0.074 if narrow else 0.079
    waist = 0.098 if narrow else 0.100

    def bands(a, b):
        def span(z):
            h = lip(z)
            return [
                (0.023, 0.077),
                (0.054, 0.085),
                (0.068, 0.096),
                (shoulder, 0.117),
                (waist, 0.212),
                (0.120, h - 0.010),
                (0.122, h - 0.003),
                (0.120, h),
                (0.115, h - 0.001),
                (0.113, h - 0.006),
                (waist - 0.007, 0.212),
                (shoulder - 0.007, 0.117),
                (0.061, 0.101),
                (0.023, 0.089),
            ]

        A, B = span(a), span(b)
        tones = [
            seat,
            0.51 * outer,
            0.75 * outer,
            0.87 * outer,
            outer,
            0.95 * outer,
            edge,
            edge,
            0.70 * outer,
            0.34 * outer,
            seat,
            seat,
            seat,
            seat,
        ]
        for j in range(len(A) - 1):
            if j in (3, 10):
                continue
            data = [(a, *A[j]), (b, *B[j]), (b, *B[j + 1]), (a, *A[j + 1])]
            pts = [surf(z, h, r) for z, r, h in data]
            if j in (6, 7):
                uv = [(z / tau + 0.125, 0.945 + f * 0.014) for (z, r, h), f in zip(data, [0, 0, 1, 1])]
            elif j < 6:
                uv = [on(z, h) for z, r, h in data]
            else:
                uv = [on(-z, h) for z, r, h in data]
            group = "mouth" if j in (6, 7) else "back" if j > 7 else "bronze"
            normal = np.cross(pts[3] - pts[0], pts[1] - pts[0])
            g.face(pts, normal, [tones[j], tones[j], tones[j + 1], tones[j + 1]], group, uv)
        for k, d in [(0, 1), (-1, -1)]:
            pts = [surf(a, *A[k][::-1]), surf(b, *B[k][::-1]), -Y * A[k][1]]
            g.face(pts, Y * d, seat, ("seat", d))

    for side in range(4):
        zero = side * pi / 2
        for j in range(n):
            bands(zero + (j / n - 0.5) * pi / 2, zero + ((j + 1) / n - 0.5) * pi / 2)
        rect = [
            ((j / n - 0.5) * 0.152, h)
            for h, jj in [(0.117, range(n + 1)), (0.212, range(n, -1, -1))]
            for j in jj
        ]
        secondary = "slots" if slots[level][int(inner)] else "plain" if kind == "crescent" else kind
        holes = cuts(kind if side == 0 else secondary if side == 3 else "plain", inner)
        poly = Polygon(rect, holes)

        def wrap(u, h, offset=0):
            a = zero + u * pi / 0.304
            return surf(a, h, shoulder + (waist - shoulder) * (h - 0.117) / 0.095 - offset)

        for t in constrained_delaunay_triangles(poly).geoms:
            uv = list(t.exterior.coords)[:3]
            a = zero + sum(x for x, h in uv) * pi / 0.912
            for off, shade, group, d in [(0, outer, "bronze", 1), (0.007, seat, "back", -1)]:
                pp = [wrap(x, h, off) for x, h in uv]
                tint = [shade * (0.87 + 0.13 * (h - 0.117) / 0.095) if d > 0 else seat for x, h in uv]
                g.face(pp, d * pol(a), tint, group, [on(d * (zero + x * pi / 0.304), h) for x, h in uv])
        for hidx, hole in enumerate(holes):
            ring = Polygon(hole).exterior
            for i, (a, b) in enumerate(zip(ring.coords, list(ring.coords)[1:])):
                u = (a[0] + b[0]) * 0.5
                ang = zero + u * pi / 0.304
                pts = [wrap(*a), wrap(*b), wrap(*b, 0.007), wrap(*a, 0.007)]
                edgevec = (a[1] - b[1]) * vec(cos(ang), 0, -sin(ang)) + (a[0] - b[0]) * Y
                g.face(
                    pts,
                    edgevec if ring.is_ccw else -edgevec,
                    [edge, edge, seat, seat],
                    ("cut", side, hidx, i),
                )


IRON = np.array([0.22, 0.20, 0.188])
RUST = np.array([0.56, 0.355, 0.25])


def cylinder(m, a, b, r, color, sides=7, taper=1):
    d = norm(b - a)
    u = norm(np.cross(d, X if abs(d[0]) < 0.7 else Y))
    v = np.cross(d, u)
    circle = [u * cos(tau * i / sides) + v * sin(tau * i / sides) for i in range(sides)]
    lo = [a + c * r for c in circle]
    hi = [b + c * r * taper for c in circle]
    key = len(m.faces)
    for i, q in enumerate(circle):
        uv = [(x, y) for x, y in [(i - 1, 0), (i, 0), (i, 1), (i - 1, 1)]]
        uv = np.array(uv) * [tau * r / sides / 0.71, -np.linalg.norm(b - a) / 0.34] + [0.3, 0.6]
        m.face([lo[i - 1], lo[i], hi[i], hi[i - 1]], q, color, ("cyl", key), uv)
    m.face(lo, -d, color, ("cap", key))
    m.face(hi, d, color, ("end", key))


def oval(m, h, w, l, r, angle, color, n=12):
    # Two interlocked eyes, using orthogonal ring planes.
    axis = vec(cos(angle), 0, sin(angle))
    across = np.cross(axis, Y)
    key = len(m.faces)

    def hoop(i):
        t = i * tau / n
        radial = norm(axis * l * cos(t) + Y * w * sin(t))
        p = axis * w * cos(t) + Y * (l * sin(t) - h)
        return p, [(p + r * (radial * cos(j * tau / 5) + across * sin(j * tau / 5))) for j in range(5)]

    for i in range(n):
        a, A = hoop(i - 1)
        b, B = hoop(i)
        for j in range(5):
            t = [A[j - 1], A[j], B[j], B[j - 1]]
            uv = (
                np.array([(i - 1, j - 1), (i - 1, j), (i, j), (i, j - 1)])
                * [tau * l / n / 0.71, tau * r / 5 / 0.34]
                + 0.24
            )
            m.face(t, np.mean(t, axis=0) - (a + b) / 2, color, ("eye", key), uv)


def fixture(m):
    cylinder(m, Y * 0.033, -Y * 0.013, 0.008, IRON, 8, 1.25)
    oval(m, 0.023, 0.015, 0.018, 0.0057, 0, IRON)
    oval(m, 0.052, 0.016, 0.021, 0.0057, pi / 2, IRON * 1.34)
    cylinder(m, -Y * 0.065, -Y * 0.082, 0.009, IRON, 8, 1.65)
    cylinder(m, -Y * 0.074, -Y * 0.085, 0.022, RUST, 10, 1.42)


def tongue(m, leaf, turn, level, inner):
    # The arm ends run towards the low feet. The eye and hook are forged in
    # the plane normal to the leaf. Both swing about the pin below the crown.
    cylinder(m, -Y * 0.085, -Y * 0.324, 0.0056, IRON, 6, 1.08)
    cylinder(m, -Y * 0.284, -Y * 0.310, 0.014, RUST, 8, 1.12)
    for a in [pi / 4, -pi / 4]:
        d = vec(sin(a), 0, cos(a))
        for s in (-1, 1):
            cylinder(m, -Y * 0.298, d * s * 0.084 - Y * 0.272, 0.0076, RUST, 6, 1.25)
    axis = vec(cos(turn), 0, sin(turn))
    front = np.cross(axis, Y)
    # An open, bent iron hook. No closed eye floating below the clapper.
    path = [
        (0.0, 0.317),
        (-0.004, 0.330),
        (-0.010, 0.340),
        (-0.009, 0.349),
        (-0.003, 0.355),
        (0.005, 0.356),
        (0.011, 0.351),
        (0.012, 0.343),
    ]
    key = len(m.faces)

    def bend(j):
        p, h = path[j]
        dx, dh = np.subtract(path[min(j + 1, len(path) - 1)], path[max(j - 1, 0)])
        center = axis * p - Y * h
        out = norm(axis * dh + Y * dx)
        return center, [
            center + 0.0033 * (out * cos(q * tau / 5) + front * sin(q * tau / 5)) for q in range(5)
        ]

    for j in range(1, len(path)):
        a, A = bend(j - 1)
        b, B = bend(j)
        for i in range(5):
            pts = [A[i - 1], A[i], B[i], B[i - 1]]
            uv = np.array([(i - 1, j - 1), (i, j - 1), (i, j), (i - 1, j)]) * [0.007, 0.027] + 0.56
            m.face(pts, np.mean(pts, axis=0) - (a + b) / 2, IRON * 1.46, ("hook", key), uv)
        if j == 1:
            m.face(A, a - b, IRON, ("endhook", key))
        if j == len(path) - 1:
            m.face(B, b - a, IRON, ("tip", key))
    if not leaf:
        return
    # The wire passes through both the hook and the pierced neck of the sail.
    oval(m, 0.369, 0.010, 0.018, 0.0032, turn + pi / 2, IRON * 1.66, 10)
    skew = [0.004, -0.011, 0.003, -0.009, 0, -0.012][level]
    outline = [
        (-0.008, 0.376),
        (0.008, 0.376),
        (0.025, 0.393),
        (0.033, 0.420),
        (0.041, 0.516 + skew),
        (0.004, 0.519),
        (-0.043, 0.516 - skew),
        (-0.034, 0.420),
        (-0.024, 0.394),
    ]
    hole = circle(0, 0.389, 0.0064, 10)
    poly = Polygon(outline, [hole])

    def plate(x, h, t):
        # Slight cup and twist in a thin sheet, rolled edges catching daylight.
        u = (h - 0.376) / 0.14
        if level == 0 and inner:
            x *= 0.76
            h -= 0.021 * max(0, u - 0.12)
        return (
            axis * (x + 0.002 * u * u)
            - Y * h
            + front * (t + 1.32 * x * x + u * x * 0.072 - 0.002 * sin(u * pi))
        )

    def uv(x, h):
        return [0.703 + x / 0.71, 0.147 + (h - 0.376) / 0.34]

    def sail(x, h):
        c = np.array([0.43, 0.29, 0.25]) if level != 3 else np.array([0.45, 0.362, 0.34])
        return c * (0.48 + 0.62 * np.clip((h - 0.374) / 0.063, 0, 1)) * (1.38 if abs(x) > 0.031 else 1)

    for tri in constrained_delaunay_triangles(poly).geoms:
        q = list(tri.exterior.coords)[:3]
        for d in [1, -1]:
            m.face(
                [plate(x, h, d * 0.00135) for x, h in q],
                d * front,
                [sail(x, h) for x, h in q],
                ("sail", key, d),
                [uv(x, h) for x, h in q],
            )
    for r, rim in enumerate([outline, hole]):
        ring = Polygon(rim).exterior
        for j, (a, b) in enumerate(zip(ring.coords, list(ring.coords)[1:])):
            pts = [plate(*p, t) for p, t in [(a, 0.00135), (b, 0.00135), (b, -0.00135), (a, -0.00135)]]
            d = (a[1] - b[1]) * axis + (a[0] - b[0]) * Y
            side = 1 if ring.is_ccw == bool(r) else -1
            m.face(
                pts,
                d * side,
                [0.82, 0.68, 0.53] if not r else [0.18, 0.14, 0.11],
                ("sail-rim", key, r, j),
                [(0.65, 0.17), (0.70, 0.17), (0.70, 0.18), (0.65, 0.18)],
            )


def pair(level):
    bell = [Mesh() for _ in range(3)]
    pivots = []
    for front, anchor in enumerate(anchors[level]):
        scale = scales[level][front]
        angle = [
            (-0.24, -0.29),
            (-0.06, 0.19),
            (-0.25, -0.36),
            (0.18, 0.22),
            (-0.16, 0.08),
            (0.07, -0.16),
        ][level][front]
        for m in bell:
            m.mark(anchor, scale, angle)
        fixture(bell[0])
        shell(bell[1], kinds[level][front], bool(front), level)
        turn = [(0.13, 0.46), (-0.22, 1.20), (0.07, -0.34), (0.43, 0.38), (0.07, 0.23), (1.13, 0.11)][
            level
        ][front]
        tongue(bell[2], leaves[level][front], turn, level, front)
        pivots.append(
            [*(anchor - scale * Y * 0.096).round(6).tolist(), round(angle + pi / 8 + pi / 4, 6)]
        )
    parts = [m.build() for m in bell]
    for part in parts:
        part["TEXCOORD_0"][:, 0] += (level * 3 % 8) / 8
    return parts, pivots


def rebuild(source, output, mips):
    import gzip

    data = Path(source).read_bytes()
    if data[:2] == b"\x1f\x8b":
        data = gzip.decompress(data)
    n = struct.unpack_from("<I", data, 12)[0]
    g = json.loads(data[20 : 20 + n])
    raw = memoryview(data)[28 + n :]
    changes = {}
    maps = {i["name"]: i for i in g["images"]}
    for name, jpeg in cast():
        changes[maps[name]["bufferView"]] = jpeg
        if mips:
            f = Path(mips) / (name + ".jpg")
            f.parent.mkdir(exist_ok=True, parents=True)
            Image.open(io.BytesIO(jpeg)).resize((192, 96), Image.Resampling.LANCZOS).save(f, quality=82)
    mats = {m["name"]: m for m in g["materials"]}
    for s, k, r in [("windShell", 0.91, 0.99), ("windTongue", 0.65, 1.0), ("windMount", 0.68, 1.0)]:
        mat = mats[s]
        mat["normalTexture"]["scale"] = 0.27
        mat["pbrMetallicRoughness"].update(metallicFactor=k, roughnessFactor=r)
    pivots = []
    bells = [m for m in g["meshes"] if m["name"].endswith("·檐铎")]
    assert len(bells) == len(anchors)
    for level, m in enumerate(bells):
        parts, points = pair(level)
        pivots.append(points)
        m["extras"] = dict(
            mounts=anchors[level].tolist(),
            openings=list(kinds[level]),
            windPlates=list(leaves[level]),
            sideOpenings=list(slots[level]),
        )
        for p, arrays in zip(m["primitives"], parts):
            for key, idx in dict(p["attributes"], indices=p["indices"]).items():
                a = g["accessors"][idx]
                buf = arrays[key]
                assert not a.get("byteOffset") and a["bufferView"] not in changes
                a["count"] = len(buf)
                if "min" in a:
                    a.update(min=buf.min(0).tolist(), max=buf.max(0).tolist())
                changes[a["bufferView"]] = buf.tobytes()
        print(m["name"], [len(v["indices"]) // 3 for v in parts])
    mats["windTongue"]["extras"]["pivots"] = pivots
    block = bytearray()
    for i, v in enumerate(g["bufferViews"]):
        part = changes.get(i, raw[v.get("byteOffset", 0) : v.get("byteOffset", 0) + v["byteLength"]])
        v.update(byteOffset=len(block), byteLength=len(part))
        block.extend(part)
        block.extend(bytes(-len(block) % 4))
    g["buffers"][0]["byteLength"] = len(block)
    txt = json.dumps(g, ensure_ascii=False, separators=(",", ":")).encode()
    txt += b" " * (-len(txt) % 4)
    with Path(output).open("wb") as f:
        f.write(struct.pack("<4sIII4s", b"glTF", 2, 28 + len(txt) + len(block), len(txt), b"JSON"))
        f.write(txt)
        f.write(struct.pack("<I4s", len(block), b"BIN\0"))
        f.write(block)


if __name__ == "__main__":
    rebuild(*sys.argv[1:])
