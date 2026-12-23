"""Replacement for mesh 233. World units in metres. The same local chain serves eight hips."""

from math import asinh, cos, cosh, pi, sin, sinh, sqrt

import numpy as np


def chain(old):
    # Keep the original iron rod through the finial. Do not keep the old, raised foot.
    faces = old["indices"].reshape(-1, 3)
    rod = faces[:20]
    assert np.max(abs(old["POSITION"][rod, 1] - 62.415)) < 0.032
    keep, inv = np.unique(rod.reshape(-1), return_inverse=True)
    xyz, normals, uv, colors = (
        old[key][keep].tolist() for key in ("POSITION", "NORMAL", "TEXCOORD_0", "COLOR_0")
    )
    triangles = inv.reshape(-1, 3).tolist()
    radial = np.array([sin(pi / 8), 0.0, cos(pi / 8)])
    up = np.array([0.0, 1.0, 0.0])
    across = np.cross(radial, up)

    def section(origin, radius, a, b, length, shade, sides=3):
        start = len(xyz)
        for i in range(sides):
            alpha = i * (2 * pi / sides)
            normal = a * cos(alpha) + b * sin(alpha)
            xyz.append(origin + normal * radius)
            normals.append(normal)
            uv.append([length / 0.38, i / sides])
            colors.append([shade, shade, shade, 255])
        return start

    def bridge(base, nxt, size):
        for i in range(size):
            j = (i + 1) % size
            triangles.extend(([base + i, nxt + i, nxt + j], [base + i, nxt + j, base + j]))

    # 103, both western silhouettes. The chain takes off roughly 1.2 m above
    # the end of the hip measured along the slope. Fit on arc length, not radius.
    r0, y0, r1, y1 = 0.49, 62.415, 11.2, 48.861
    k = 8.50
    center = 0.5 * (r0 + r1) + k * asinh((y0 - y1) / (2 * k * sinh((r1 - r0) / (2 * k))))
    datum = y0 - k * cosh((r0 - center) / k)
    first = sinh((r0 - center) / k)
    count = 96
    pitch = k * (sinh((r1 - center) / k) - first) / count
    # Eight stations define the ends and shoulders of each closed, oblong link.
    # Adjacent ends overlap axially, but cross in perpendicular planes.
    bend, wire, overlap = 0.0185, 0.0064, 0.0073
    for j in range(count):
        slope = first + (j + 0.5) * pitch / k
        h = sqrt(1 + slope * slope)
        p = radial * (center + k * asinh(slope)) + up * (datum + k * h)
        t = (radial + up * slope) / h
        e = (up - radial * slope) / h
        v, w = (across, -e) if j % 2 else (e, across)
        half = 0.5 * pitch + overlap - bend
        start = len(xyz)
        for i in range(8):
            a = i * pi / 4
            d = t * cos(a) + v * sin(a)
            side = 0 if i in (2, 6) else (1 if i in (7, 0, 1) else -1)
            section(
                p + t * (side * half) + bend * d,
                wire,
                d,
                w,
                pitch * (j + i / 8),
                211 if i % 4 == 0 else 245,
            )
        for i in range(8):
            bridge(start + 3 * i, start + 3 * ((i + 1) % 8), 3)

    # A buried staple passes through the final horizontal link. The visible
    # projection above the tile is under 55 mm. Slope at the crown is -0.215.
    arch = np.array(
        [
            [-0.017, -0.043],
            [-0.017, 0.026],
            [-0.007, 0.036],
            [0.021, 0.030],
            [0.030, 0.018],
            [0.030, -0.047],
        ]
    )
    start = len(xyz)
    for i, (dr, dy) in enumerate(arch):
        x, y = arch[min(i + 1, len(arch) - 1)] - arch[max(0, i - 1)]
        out = (radial * (-y) + up * x) / np.hypot(x, y)
        section(
            radial * (r1 + dr) + up * (48.849 + dy),
            0.0085,
            out,
            -across,
            i * 0.032,
            175 if i in (0, 5) else 226,
            4,
        )
        if i in (0, 5):
            for j in range(1, 5):
                normals[-j] = (normals[-j] - up * 0.3) / sqrt(1.09)
        if i:
            bridge(start + 4 * (i - 1), start + 4 * i, 4)
    # Close both hidden ends; neighbouring sections share their ring indices.
    for i in (1, 2):
        triangles.extend(
            ([start, start + i, start + i + 1], [start + 20, start + 21 + i, start + 20 + i])
        )
    assert len(triangles) <= len(faces)
    return {
        "POSITION": np.asarray(xyz, np.float32),
        "NORMAL": np.asarray(normals, np.float32),
        "TEXCOORD_0": np.asarray(uv, np.float32),
        "COLOR_0": np.asarray(colors, np.uint8),
        "indices": np.asarray(triangles, np.uint16).reshape(-1, 1),
    }
