"""Build the second-storey hip, its earth pocket, and shared visibility data.

Run with Python 3.12, numpy 2.3.5, manifold3d 4.0.0 and embreex 4.4.0.post1.
No boolean operations, light rays or new draw passes are needed on a phone.
Units are mm, in the (transverse, radially outward, up) frame at the corner.
See docs/corner-dou.md for evidence and limits of the reconstruction.
"""

import argparse
import base64
import math
import subprocess
from copy import deepcopy
from embreex import rtcore_scene
from embreex.mesh_construction import TriangleMesh
import json
from pathlib import Path
import numpy as np
from manifold3d import Manifold as Solid, CrossSection, Mesh64, OpType

C, S = np.cos(np.pi / 8), np.sin(np.pi / 8)


def block(x0, x1, d0, d1, h0, h1):
    return Solid.cube([x1 - x0, d1 - d0, h1 - h0]).translate([x0, d0, h0])


def purlin():
    vertices, ind = deepcopy(raw["beam"])
    # Close both mitres before scribing. In the model the omitted faces
    # continue into the next octant. Hip coordinates reverse handedness.
    edges = set()
    for row in ind:
        for i, j in zip(row, row[1:] + row[:1]):
            if (j, i) in edges:
                edges.remove((j, i))
            else:
                edges.add((i, j))
    assert len(edges) == 12
    mate = dict(edges)
    while mate:
        start = next(iter(mate))
        centre = len(vertices)
        path = [start]
        while path[-1] in mate:
            i = path[-1]
            j = mate.pop(i)
            ind.append([j, i, centre])
            path.append(j)
        assert path[-1] == start
        vertices.append(np.mean(np.array(vertices)[path[:-1]], 0).tolist())
    solid = Solid(
        Mesh64(
            np.array(vertices, dtype="float64"),
            np.array(ind, dtype="uint64")[:, ::-1].copy(),
        )
    )
    assert solid.status().name == "NoError" and solid.volume() > 0
    return solid


def dou(base, bottom, top, neck, high):
    def ring(params, h):
        t, d, width, depth = params
        return [
            [t + i * width / 2, d + j * depth / 2, h] for i in (-1, 1) for j in (-1, 1)
        ]

    return Solid.hull_points(ring(bottom, base) + ring(top, neck) + ring(top, high))


# The line on which the arms meet. These are local fit parameters,
# not transcribed survey heights. Do not move the three visible ang ends.
U0 = 1988.0
M = 1414.0
rake = (1954.046 - 1217.635) / (2474 - 820)


# x outwards on the projecting limb, y across the member
def trans(s):
    return s.transform([[C, -S, 0, 0], [S, C, 0, U0], [0, 0, 1, 0]])


def other(s):
    return s.mirror((1, 0, 0))


def across(points, hw):  # transverse section in d, h
    return (
        CrossSection([points])
        .extrude(2 * hw)
        .transform([[0, 0, 1, -hw], [1, 0, 0, 0], [0, 1, 0, 0]])
    )


# The outside of the upper ang is a bevel. Its back terminates in a
# level seat, then steps up to the rake. The 132.6 mm length of the
# flat follows the profile of Wang #1113. The location and housing are
# reconstructed from the west end of the south eave and the north view.
BEVEL = (2474.0, 1217.635)
SOLE = 1208.0
HEEL = BEVEL[0] + (BEVEL[1] - SOLE) * (2732.247 - BEVEL[0]) / (BEVEL[1] - 867)
END = HEEL - 6
TOE = HEEL + 13
BACK = END - 132.6
STOP = BEVEL[1] + (BEVEL[0] - BACK) * rake
LAND = SOLE + 56.0


def ease(a, b, c, reach):
    """Small tangent roll where the front arris of the ang turns under."""
    p = np.asarray(b)
    left = np.asarray(a) - p
    right = np.asarray(c) - p
    lo = p + reach * left / np.linalg.norm(left)
    hi = p + reach * right / np.linalg.norm(right)
    return [tuple((1 - u)**2 * lo + 2 * u * (1 - u) * p + u**2 * hi)
            for u in (0, 1 / 3, 2 / 3, 1)]


def slant():
    under = (820, 1680.047)
    chin = (2718, 835)
    brow = (2732.247, 867)
    blank = across(
        [
            under,
            *ease(under, chin, brow, 21),
            *ease(chin, brow, (HEEL, SOLE), 13),
            *ease(brow, (HEEL, SOLE), (BACK, SOLE), 6),
            (BACK, SOLE),
            (BACK, STOP),
            (820, 1954.046),
        ],
        92.5,
    )

    # The two lower arrises turn into the rounded chin seen from
    # below. The easing dies away in front of the existing bottom
    # seat. Leave the bearing itself and all of the shaft intact.
    bottom = (under[1] - chin[1]) / (chin[0] - under[0])
    limit = chin[1] + bottom * chin[0]
    for j in [-1, 1]:
        for flare, bevel in [(0.034, 1.53), (0.017, 0.45)]:
            normal = np.array([-j * bevel, bottom - flare, 1])
            value = limit - 92.5 * bevel - 2100 * flare
            blank = blank.trim_by_plane(normal, value / np.linalg.norm(normal))
    return blank


def seats():
    # The continuous arms cross over the notched upper ang, then
    # rise at their ends by 47.1 mm to the beds of the four blocks.
    h = M - 247.05
    reach = 85.0

    def edge(t, j):
        rows = [
            (t - 235, h),
            (t - 147, h + 7.5),
            (t - 89, h + 22.5),
            (t - 43, h + 50.5),
            (t - 13, h + 90),
            (t, h + 137),
            (t, M),
            (t - 184, M),
            (t - 184, M - 23.55),
            (t - 207.55, M - 47.1),
            (157, M - 47.1),
            (157, 1490),
        ]

        return [(x * j, z) for x, z in rows]

    path = edge(562, -1) + edge(542, 1)[::-1]
    shape = (
        CrossSection([path[::-1]])
        .extrude(170.0)
        .transform([[1, 0, 0, 0], [0, 0, 1, -reach], [0, 1, 0, 0]])
    )
    whole = trans(shape)
    # Both raking ears bear against the projecting member below.
    # At the crossing raise the inside of the two shoulders clear.
    whole = whole - block(-145, 145, 1500, 2500, 900, 1332)
    low = block(-700, 700, 1200, 2700, 500, 1261) + block(
        -145, 145, 1400, 2500, 1200, 1411
    )
    left = whole - (other(trans(block(-400, 400, -reach, reach, 900, 1700))) - low)
    right = other(whole) - (whole ^ low)
    base = slant() - whole - other(whole)
    # The short end is let into the ang. Continue the scribe on
    # its inside shoulder. The toe rolls forward above the heel.
    limit = 1522.0
    start = BEVEL[0] - (limit - BEVEL[1]) / rake
    cap = across(
        [
            (start, limit),
            (BACK, STOP),
            (BACK, SOLE),
            (END, SOLE),
            (TOE - 5, SOLE + 9),
            (TOE, SOLE + 17),
            (TOE, limit),
        ],
        92.5,
    )
    # Keep the 170 mm width where it crosses the arms. At the front
    # retain a broader, flat end and soften its two exposed corners.
    outline = [(85, 1700), (85, 2170), (92.5, 2240),
               (92.5, TOE - 14), (89, TOE - 5), (80, TOE)]
    plan = CrossSection([outline + [(-w, d) for w, d in outline[::-1]]])
    cap = (cap ^ plan.extrude(1900)) - whole - other(whole)
    return left, right, base, cap


def slab(lo, hi):
    return Solid.hull_points(np.r_[lo, hi])


def cover():
    # The roof mesh is open in the eave direction. Extrude each of
    # the actual underside facets upwards for the scribe.
    part = []
    for j, tris in enumerate(raw["roof"]):
        for t in np.asarray(tris):
            n = np.cross(t[1] - t[0], t[2] - t[0])
            if (
                n[2] < 0.05 * np.linalg.norm(n)
                or t[:, 2].min() > 2050
                or t[:, 1].min() > 2630
                or t[:, 1].max() < 1510
            ):
                continue
            t = np.round(t, 3)
            top = np.array(t)
            top[:, 2] = 2500
            part.append(slab(t, top))
            if j:
                part.append(other(part[-1]))
    return Solid.batch_boolean(part, OpType.Add)


def shoulder_ring():
    verts, faces = raw["beam"]
    p = np.asarray(verts)
    f = np.array(faces)
    cut = p[f, 0].max(1) > -600.0
    ix = list(set(f[cut].ravel()) & set(f[~cut].ravel()))
    plane = np.array(sorted(p[ix], key=lambda v: (v[1], -v[2])))
    assert len(plane) == 6
    plane[[4, 5]] = plane[[5, 4]]
    return plane


def collar(roof):
    edge = shoulder_ring()
    h = edge[:, 2].min()

    # close both separated ends with diagonal crossings instead of
    # stopping two squared ends above one pair of blocks.
    def band(t, width, bottom, top):
        x = np.array([-width, -width, -width + 14, width - 14, width, width])
        z = [top, bottom + 14, bottom, bottom, bottom + 14, top]
        return np.column_stack((C * t - S * x, U0 + S * t + C * x, z))

    # Level 2, both ends. The pitch rises above the centre purlin.
    # Keep the foot, lap and exposed end arris. Leave enough stock
    # under the last two curved rafters to scribe separate seats,
    # including where the nearer one crosses the half-lap.
    rows = [
        edge,
        band(-307, 93, h, 1947),
        band(218, 93, h, 1933),
        band(436, 93, h, 1877),
        band(560, 93, h, 1850),
        band(658, 93, h + 12, 1814),
        band(731, 93, h + 36, 1797),
        band(767, 93, h + 79, 1783),
        band(778, 93, h + 116, 1782),
    ]
    # Each ring is closed. Do not introduce extra vertices along
    # the oblique shoulder that meets the original purlin.
    n = len(edge)
    t = []
    for j in range(len(rows) - 1):
        for i in range(n):
            a, b = j * n + i, j * n + (i + 1) % n
            t.extend([[a, b, b + n], [a, b + n, a + n]])
    end = (len(rows) - 1) * n
    for i in range(1, n - 1):
        t.extend([[0, i + 1, i], [end, end + i, end + i + 1]])
    b = Solid(Mesh64(np.vstack(rows).copy(), np.array(t, dtype="uint64")))
    assert b.status().name == "NoError" and b.volume() > 0, (b.status(), b.volume())
    whole = b - roof
    # Two complementary housings, with one continuous bearing in the
    # lap. The central hip scribe is shared by all representations.
    low = block(-900, 900, 1200, 3000, 800, 1711)
    return whole - (other(b) - low), (other(b) - (b ^ low)) - roof


def closing(cap, roof, beam, west=False):
    """A separate earthen solid over a scribed timber return.

    The red filling ends above a recessed step, with a rounded, slightly
    flared toe and a single shoulder against the underside of the hip.
    The wood joints are already complete when this solid is added.
    """
    # Use the same profile to cut the wood and close the earth. The
    # short vertical return and the long, raised shoulder behind it
    # are visible in oblique views. Neither runs to the tip of the ang.
    bed = [
        (2110, 1522),
        (2154, 1483),
        (2401, 1389),
        (2401, 1333),
        (BACK + 35, 1324),
        (BACK + 35, LAND),
        (TOE - 9, LAND),
    ]
    stock = cap ^ across([(1300, 0), (2600, 0), (2600, LAND)] +
                         bed[::-1] + [(1300, 1522)], 200)
    p = bed + [
        (TOE - 2, LAND + 7),
        (TOE - 3, LAND + 20),
        (2478, LAND + 48),
        (2460, LAND + 85),
        (2467, LAND + 124),
        (2490, LAND + 179),
        (2496, LAND + 264),
        (2486, LAND + 330),
        (2474, LAND + 402),
        (2444, LAND + 454),
        (2339, 1775),
        (2326, 1650),
        (2276, 1596),
        (2191, 1573),
        (2144, 1547),
    ]
    fill = across(p, 96)
    side = [
        (76, 2110),
        (84, 2224),
        (85, BACK),
        (90, 2398),
        (88, 2446),
        (86, 2478),
        (71, 2506),
        (58, 2524),
    ]
    return_edge = (
        CrossSection([side + [(-w, d) for w, d in side[::-1]]])
        .extrude(1100)
        .translate([0, 0, 1000])
    )
    infill = (fill ^ return_edge) - roof - beam
    # A slightly narrower shoulder where the plaster rolls under the hip.
    end = (
        CrossSection(
            [
                [
                    (-120, 1000),
                    (120, 1000),
                    (96, 1470),
                    (92, 1564),
                    (82, 1642),
                    (66, 1790),
                    (-68, 1790),
                    (-85, 1649),
                    (-94, 1558),
                    (-96, 1465),
                ]
            ]
        )
        .extrude(940)
        .transform([[1, 0, 0, 0], [0, 0, 1, 1780], [0, 1, 0, 0]])
    )
    if not west:
        return stock, infill ^ end
    # The relief at the west end of the south eave rolls over both arrises.
    # Leave the timber visible in the centre, as in the upward view.
    # Chamfer and side rise are estimates, not dimensions of the seat.
    turn = across(
        [(2380, LAND - 1), (2469, LAND - 38), (2486, LAND - 35),
         (2496, LAND - 26), (2502, LAND - 5), (2498, LAND + 15),
         (2468, LAND + 63), (2380, LAND + 47)], 109
    )
    contour = [(87, 2378), (98, 2435), (98, 2477),
               (95, 2490), (87, 2499), (73, 2502)]
    side = CrossSection([contour + [(-w, d) for w, d in contour[::-1]]])
    section = [(0, LAND - 10), (55, LAND - 11), (71, LAND - 15),
               (81, LAND - 24), (86, LAND - 34), (102, LAND - 43),
               (98, LAND + 13), (86, LAND + 60), (72, LAND + 74)]
    # Transverse section extruded in the outward direction.
    cut = CrossSection([section+[(-w,h) for w,h in section[-1:0:-1]]])
    edge = cut.extrude(360).transform([[1,0,0,0],[0,0,1,2310],[0,1,0,0]])
    skin = turn ^ side.extrude(1400) ^ edge
    return stock, (infill ^ end) + (skin - stock)


def make(west=False):
    roof = cover()
    left, right, nose, cap = seats()
    a, b = collar(roof)
    beam = a + b
    cap, infill = closing(cap, roof, beam, west)
    pieces = [
        ("cap", cap, (0, 1)),
        ("upper-ang", nose, (0, 1)),
        ("armA", left, (C, S)),
        ("armB", right, (C, -S)),
        ("back", a, (C, S)),
        ("front", b, (C, -S)),
        ("cover", infill, (0, 1)),
    ]
    span = purlin()
    for k, (t, d) in enumerate([(420.5, 1812), (795, 1806), (1169.5, 1803)]):
        billet = dou(
            1461.195, (t, 1804.258, 210, 170), (t, d, 290, 263), 1548, 1668.195
        )
        blank = billet.transform([[-C, -S, 0, 0], [-S, C, 0, 0], [0, 0, 1, 0]])
        pieces.append(("seat" + str(k), blank - span, (-C, -S)))
    # A 290 x 263 spread (table 8). The 184 x 170 feet and the
    # tip offsets are inferred. Check both camera directions and the full
    # bed area after any change to the two ends of a wing.
    for t in (-470.0, 450.0):
        foot = (t, 0.0, 184.0, 170.0)
        raw = dou(M, foot, (t, 0.0, 290, 263), M + 65.0, 1622.0)
        blank = trans(raw)
        # The two high shoulders come together on the transverse
        # line between their feet. Keep the full seats below.
        if t < 0:
            blank -= block(-800, 800, U0, 2600, 900, 2000)
        else:
            blank -= block(-800, 800, 1300, U0, 900, 2000)
        pieces.append(("wing" + str(t), blank - beam, (C, S)))
    return pieces, roof


def shapes(west=False):
    pieces, roof = make(west)
    result = []
    for i, (name, body, _) in enumerate(pieces):
        solid = body.simplify(0.002)
        assert solid.status().name == "NoError" and solid.volume() > 0, name
        assert len(solid.decompose()) == 1 and (solid ^ roof).volume() < 1, name
        for key, p, _ in pieces[:i]:
            assert (solid ^ p).volume() < 1, (name, key)
        mesh = solid.to_mesh64()
        v = np.rint(mesh.vert_properties[:, :3] * 100).astype(int)
        f = np.array(mesh.tri_verts)
        assert len(v) == len(np.unique(v, axis=0)) and len(v) < 256, name
        x, y, z = v[f].transpose((1, 0, 2))
        assert np.linalg.norm(np.cross(y - x, z - x), axis=1).min() > 1, name
        result.append([v.flatten().tolist(), f.flatten().tolist()])
    return result


# Sample on the actual mesh vertex islands. Offset towards the centres
# of the incident triangles so an arris does not see through its neighbour.
def ambient(scene, origin, n, rays=384, recess=0.54):
    a = np.cross(n, [0.0, 1.0, 0.0]).astype("f")
    a[np.abs(n[:, 1]) > 0.9999] = [1, 0, 0]
    a /= np.linalg.norm(a, axis=1)[:, None]
    b = np.cross(n, a)
    out = np.zeros(len(n))
    for j in range(rays):
        u = (j + 0.5) / rays
        theta = 2.39996323 * j
        direction = (
            math.sqrt(u) * math.cos(theta) * a
            + math.sqrt(u) * math.sin(theta) * b
            + math.sqrt(1 - u) * n
        ).astype("f")
        d = scene.run(origin, direction, np.full(len(n), recess, "f"), query="DISTANCE")
        v = np.clip(d / recess, 0.0, 1.0)
        out += v / (0.37 + 0.63 * v)
    return np.float32(out / rays)


def origin(p, n, t):
    ctr = p[t].mean(1)
    c = np.zeros_like(p)
    np.add.at(c, t.ravel(), ctr.repeat(3, axis=0))
    c /= np.bincount(t.ravel())[:, None]
    delta = c - p
    d = np.linalg.norm(delta, axis=1)
    return np.ascontiguousarray(
        p + n * 0.003 + delta * np.minimum(0.53, 0.014 / np.maximum(d, 1e-6))[:, None]
    )


def script(*args, data=None):
    return json.loads(
        subprocess.check_output(
            ["node", str(root / "scripts/corner-purlin.mjs"), *args],
            input=None if data is None else json.dumps(data).encode(),
        )
    )


def ambient_field(profiles):
    material = script("light", data=profiles)
    faces = []
    for sid, g in material["geometry"].items():
        group = np.array(g)
        faces.append(group)
        if sid in {"237", "242", "246", "249"}:
            faces.append(group * [-1.0, 1.0, 1.0])
    verts = np.concatenate(faces)
    pts = np.ascontiguousarray(verts.reshape(-1, 3) * 0.001, dtype="f")
    scene = rtcore_scene.EmbreeScene()
    geom = TriangleMesh(scene, pts, np.arange(len(pts), dtype="i").reshape(-1, 3))
    offset = np.array([11.037 * np.tan(np.pi / 8), 21.272, 11.037])
    basis = np.array([[C, S, 0], [0, 0, 1], [-S, C, 0]])
    access = {}
    for label, (pos, nor, ix) in material["query"].items():
        p = ((np.array(pos).reshape(-1, 3) - offset) @ basis).astype("f")
        n = (np.array(nor).reshape(-1, 3) @ basis).astype("f")
        start = origin(p, n, np.array(ix).reshape(-1, 3))
        assert np.isfinite(start).all()
        sky = ambient(scene, start, n)
        access[label] = base64.b64encode(np.rint(sky * 255).astype("uint8")).decode()
    del geom
    return access


if __name__ == "__main__":
    root = Path(__file__).resolve().parents[1]
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true")
    parser.add_argument("--out", type=Path, default=root / "src/corner-stock.json")
    args = parser.parse_args()
    raw = script()
    profiles = shapes()
    data = dict(profiles=profiles, rings=raw["rings"], access=ambient_field(profiles))
    # #69, #211 and #218 all show the same southwest corner. Do not
    # propagate this local return of the finish to the other seven.
    alt = shapes(west=True)
    assert all(p == q for i, (p, q) in enumerate(zip(alt, profiles)) if i != 6)
    data["west"] = [alt[6], ambient_field(alt)["212-crowns"]]
    encoded = json.dumps(data, separators=(",", ":")) + "\n"
    if args.check:
        assert args.out.read_text() == encoded, "regenerate corner-stock.json"
    else:
        new = args.out.with_suffix(".new")
        new.write_text(encoded)
        new.replace(args.out)
    print(
        f"{len(profiles)} profiles, {len(encoded)} bytes including shared light and rail stations"
    )
