"""Real assembled roof and cap, in mm. Execute from the repository root.

All contacts use intersections of projected triangles on opposing planes.
The older retained meshes are allowed to have uncapped seams. No new timber
is allowed that concession. Full and closed-view buffers are both tested.
"""

from eave_stock import (
    ROOT,
    mm,
    bounds,
    rot,
    mesh,
    pieces,
    comps,
    runpy,
    np,
    subprocess,
    json,
    defaultdict,
)
import sys

bed = runpy.run_path(ROOT / "scripts/check-eave-joints.py")["bed"]
covers = runpy.run_path(ROOT / "scripts/bake-return-access.py")["covers"]
spec = json.loads((ROOT / "src/roof-frame.json").read_text())


def read(high):
    cmd = ["node", "scripts/roof-assembly.mjs"]
    return json.loads(subprocess.check_output(cmd + (["--detail"] if high else []), cwd=ROOT))


def axis(row):
    for t in row["tx"]:
        q = np.asarray(t).reshape(4, 4).T
        assert np.max(np.abs(q[:3, 3])) < 1e-7
        i = round(np.arctan2(q[2, 0], q[0, 0]) * 4 / np.pi) % 8
        assert np.max(abs(rot(np.eye(3), np.pi * i / 4) - q[:3, :3].T[[0, 2, 1]][:, [0, 2, 1]])) < 1e-6
        yield i


def faces(g, key="ix"):
    return np.array(g["pts"])[np.array(g[key], int).reshape(-1, 3)]


def check_canopy_rim(q, status):
    # The upper hub meets the next casting. Only the rim left open at
    # that joint may be closed for the volume test. Check the actual
    # unsealed edges before accepting the temporary cap returned by mm.
    v, ix = np.unique(q.reshape(-1, 3), axis=0, return_inverse=True)
    f = ix.reshape(-1, 3)
    edges = np.stack([f, np.roll(f, 1, axis=1)], axis=2).reshape(-1, 2)
    edges, counts = np.unique(np.sort(edges, axis=1), axis=0, return_counts=True)
    assert counts.max() == 2
    rim = edges[counts == 1]
    points, degree = np.unique(rim, return_counts=True)
    assert len(points) in (5, 32) and np.all(degree == 2)
    assert status == f"cap{len(points)}"
    assert np.max(abs(v[points, 2] - 14657)) < .01
    assert np.max(abs(np.linalg.norm(v[points, :2], axis=1) - 135)) < .01


def parse(d):
    t = {}
    m = {}
    covered = []
    rafters = []

    def insert(name, q, solid, angle):
        assert name not in t, name
        t[name] = rot(q, np.pi * angle / 4)
        if solid is not None:
            m[name] = solid.rotate([0, 0, angle * 45])

    for role in ("attic", "mast"):
        row = d[role]
        assert list(axis(row)) == [0]
        a = mesh(row)
        pos = 0
        for key, part in spec.items():
            if key.startswith("rod") != (role == "mast"):
                continue
            size = len(part[-1]) // 3
            q = a[pos : pos + size]
            v, status = mm(q)
            assert status == "ok" and len(v.decompose()) == 1, (key, status)
            insert(key, q, v, 0)
            pos += size
        assert pos == len(a)
        covered.append(faces(row, "hidden"))
    assert len(t) == 445
    for label, g in d.items():
        if label in ("attic", "mast"):
            continue
        sid = int(label[:3])
        ids = list(axis(g))
        for name, idx, q in pieces(sid, {**g, "l": 5}):
            a, b = bounds(q)
            if b[2] < 1500:
                continue
            if 652 <= sid < 711:
                if a[:2].max() > -49 or b[:2].min() < 49 or a[2] > 14320:
                    continue
                if sid == 660 and (a[2] > 7250 or b[2] < 14300):
                    continue
                v, status = mm(q)
                assert v, (name, status)
                if sid == 657:
                    check_canopy_rim(q, status)
                else:
                    assert status in ("ok", "exact"), (name, status)
                insert("spire" + (name if sid == 656 else str(sid)), q, v, 0)
            elif sid == 598 and len(q) < 180:
                v, status = mm(q)
                assert v, (name, status)
                rafters.append(v)
            else:
                v, status = mm(q)
                for i in ids:
                    key = ("hip" if sid == 598 else name) + "." + str(i)
                    insert(key, q, v, i)
    return t, m, np.vstack(covered), rafters


def check_fan(sticks):
    # Cut the outer run twice, clear of the eave cap and the purlin joint.
    # A diagonal cut through a centrally symmetric section keeps its centre.
    def section(q, depth):
        a, b = q.reshape(-1, 3), np.roll(q, -1, axis=1).reshape(-1, 3)
        cut = (a[:, 1] < depth) != (b[:, 1] < depth)
        a, b = a[cut], b[cut]
        x = a[:, 0] + (b[:, 0] - a[:, 0]) * (depth - a[:, 1]) / (b[:, 1] - a[:, 1])
        return (x.min() + x.max()) / 2, (x.max() - x.min()) / 2

    sticks = [s.vert_properties[s.tri_verts, :3].astype(float) for s in sticks]
    outer, inner = np.array(sorted((section(q, 11500), section(q, 10550))
                                   for q in sticks)).transpose(1, 2, 0)
    yaw = np.degrees(np.arctan2(outer[0] - inner[0], 950))
    for x, r in (outer, inner):
        # Up to 0.5 mm of quantisation / polygon asymmetry in the overview.
        assert np.max(abs(np.diff(x[8:-8]) - 265)) < 0.6
        assert np.max(abs(x + x[::-1])) < 0.6
        assert np.min(np.diff(x) - r[1:] - r[:-1]) > 60
    assert np.max(abs(yaw[8:-8])) < 0.04
    assert np.max(abs(yaw + yaw[::-1])) < 0.04
    assert np.all(np.diff(yaw[-9:]) > 2.5)
    assert abs(yaw[-1] - 22.253) < 0.02
    assert abs(yaw[-8] - 2.928) < 0.02


def validate(d):
    t, m, masked, rafters = parse(d)
    print(
        "Members",
        len(spec),
        len(t) - len(spec),
        "other components",
        len(rafters),
        "rafter profiles",
        flush=True,
    )
    names = list(t)
    lo, hi = np.array([bounds(t[k]) for k in names]).transpose(1, 0, 2)
    pairs = {}
    maximal = (0, "", "")
    # Distances in the main GLB are single precision. Compare opposing
    # faces within 0.04 mm and report *volumes* in cubic millimetres.
    for i, k in enumerate(spec):
        a = lo[i]
        b = hi[i]
        assert k == names[i]
        candidates = (
            np.where((np.minimum(b, hi[i + 1 :]) - np.maximum(a, lo[i + 1 :]) > -0.04).all(1))[0] + i + 1
        )
        for j in candidates:
            n = names[j]
            if n in m and (np.minimum(b, hi[j]) - np.maximum(a, lo[j]) > 0).all():
                vol = (m[n] ^ m[k]).volume()
                maximal = max(maximal, (vol, k, n))
            for u, v in [(k, n), (n, k)]:
                surface = sum(bed(t[u], t[v]))
                if surface > 10:
                    pairs[u, v] = surface
    print("Bearing pairs", len(pairs), "maximum overlap mm³", maximal, flush=True)
    incoming = defaultdict(set)
    for a, b in pairs:
        incoming[b].add(a)
    missing = [k for k in spec if not incoming[k]]
    print("No lower support:", missing)
    if "--report" in sys.argv:
        for k in (
            "five1",
            "upper1",
            "three1",
            "wingF1/0",
            "lining1",
            "square1",
            "purlin4.0",
            "ridge0",
            "rod",
            "tieLower1",
            "rear0",
            "dwarf0",
            "eastWest1",
            "northSouth1",
            "highPost1/1",
        ):
            print(k, [(n, round(pairs[n, k], 1)) for n in sorted(incoming[k])])
        print("foot", [(u, v, round(x, 1)) for (u, v), x in pairs.items() if "spire" in u + v][:20])
    assert maximal[0] < 1500 and not missing
    # Check the opposing diagonal beams at each of the two crossings.
    # Rounding the fitted notch coordinates may leave separate slivers
    # on its cheeks. A volume limit alone also admits a short thick spur.
    for sign in (-1, 1):
        u, v = (f"wingF{sign}/{i}" for i in (0, 1))
        spans = []
        for part in (m[u] ^ m[v]).decompose():
            points = np.asarray(part.to_mesh64().vert_properties)[:, :3]
            if not len(points):
                continue
            centred = points - points.mean(axis=0)
            axis = np.linalg.svd(centred, full_matrices=False)[2][-1]
            spans.append(float(np.ptp(centred @ axis)))
        area = pairs.get((u, v), 0) + pairs.get((v, u), 0)
        widest = max(spans, default=0)
        print(u, v, "bearing mm²", round(area, 2), "max sliver thickness mm", round(widest, 6))
        assert area > 93000 and widest < 0.04, (u, v, area, spans)
    # Require a path down from every timber to the pre-existing brackets.
    # Two opposing shoulders can meet one another without an outside support.
    grounded = set(t) - set(spec)
    while True:
        extra = {k for k in spec if k not in grounded and incoming[k] & grounded}
        if not extra:
            break
        grounded.update(extra)
    assert not set(spec) - grounded, set(spec) - grounded

    def check(a, b, required):
        area = pairs.get((a, b), 0)
        assert area >= required, (a, b, area, required)

    for sign in ("1", "-1"):
        five, upper, three = (n + sign for n in ("five", "upper", "three"))
        for j in (0, 4):
            check("587:848." + str(j), five, 44560)
        for j in ((0, 5) if sign == "1" else (1, 4)):
            check("587:784." + str(j), five, 50110)
        check(five, "tieLower" + sign, 1614000)
        check(five, "lining" + sign, 148700)
        check("lining" + sign, upper, 134800)
        for side in ("N", "S"):
            check("padLower" + side + sign, upper, 462400)
            check("padPlate" + side + sign, three, 378700)
        for j in range(2):
            check(upper, "wingF" + sign + "/" + str(j), 107600)
        for j in ("1", "-1"):
            check("small" + sign, "eastWest" + j, 47140)
            check("eastWest" + j, "northSouth" + sign, 75000)
            check("square" + sign, "squareSide" + j, 10800)
            check(upper, "square" + j, 4440)
            check(upper, "wallHead" + j, 4400)
            for i in range(5 if j == "1" else 4):
                check(five, "inner." + j + "R" + str(i), 3785)
        for j in range(13):
            check(five, "outer." + sign + "R" + str(j), 3785)
        check("clamp" + sign, "rod", 10440)
        for name, target in [(five, 264.909), (upper, 254.168), (three, 254.168)]:
            v = bounds(t[name])
            assert abs(v[1, 0] - v[0, 0] - target) < 0.04
    for i in range(8):
        k = str(i)
        # Moving either of the post arms from the GLB into the fitted
        # stock changes triangle offsets. Identify the seven seats by
        # position, not the old ordinal of the centre linggong.
        support = []
        for name in incoming["rear" + k]:
            if name.startswith("583:"):
                lo, hi = bounds(rot(t[name], -i * np.pi / 4))
                support.append(((lo[0] + hi[0]) / 2, name))
        expected = [-3362, -2520, -1160, 0, 1160, 2520, 3362]
        assert len(support) == len(expected), (k, support)
        for x, (centre, name) in zip(expected, sorted(support)):
            assert abs(centre - x) < .04, (name, x, centre)
            check(name, "rear" + k, 161900 if x == 0 else 46200)
        # At a corner, each mitred end rests on its own half of the qi.
        for sign in (-1, 0, 1):
            qi = f"qi.{i}.{sign}"
            seats = [a for (u, v), a in pairs.items() if u == qi and v.startswith("583:")]
            assert len(seats) == (1 if sign else 2), (qi, seats)
            assert min(seats) >= (25400 if sign else 13750), (qi, seats)
        check("ridge" + k, "button", 2640)
        for j in (k, str((i - 1) % 8)):
            check("lowOct" + j, "dwarf" + k, 7300)
            check("dwarf" + k, "upperOct" + j, 7300)
            check("upperOct" + j, "ridge" + k, 1640)
            check("ridge" + k, "lid" + j, 50800)
        for j in range(5):
            name = f"purlin{j}.{k}"
            check(f"589:{j*12}.{k}", name, 253000)
            for side in (k, str((i + 1) % 8)):
                check(name, "hip." + side, (28490, 28490, 28490, 25490, 7100)[j])
        check("purlin4." + k, "spire652", 213300)
    check("rod", "spire660", 9999)
    for name in ("spire652", "spire654", "spire656:0", "spire656:736", "spire657"):
        assert (m["spire660"] ^ m[name]).volume() < 0.01
    assert (m["spire652"] ^ m["spire654"]).volume() < 0.01
    assert sum(bed(t["spire660"], t["spire657"])) > 9999
    # Line contacts on the bevels. Probe one tenth mm into the seat.
    # Two pairs of very short tails are supported at the hip instead.
    assert len(rafters) == 36
    check_fan([v.to_mesh() for v in rafters])
    hits = []
    for i in range(5):
        ring = m[f"purlin{i}.0"]
        sticks = [v for v in rafters if v.bounding_box()[1] < ring.bounding_box()[4]]
        assert all((v ^ ring).volume() < 0.2 for v in sticks)
        hits.append(sum((v.translate([0, 0, -0.1]) ^ ring).volume() > 0.5 for v in sticks))
    assert hits == [36, 28, 20, 10, 2], hits
    # Covered triangles of the new, non-instanced frame must stay covered
    # after both the old rectangular ceiling and the radial roof have gone.
    ref = np.vstack(list(t.values()))
    assert np.all(covers(masked, ref))
    hidden = faces(d["587"], "hidden")
    assert len(hidden) == 666
    for i in range(8):
        q = rot(hidden, i * np.pi / 4)
        assert np.all(covers(q[q[:, :, 2].min(1) > 1540], ref))
    print("Checked 44 lattice ends, 40 purlins, 8 ribs and", sum(hits), "rafter seats per sector")
    return {k: t[k] for k in spec}


if __name__ == "__main__":
    low = validate(read(False))
    high = validate(read(True))
    for key in spec:
        assert np.array_equal(low[key], high[key]), key
    print("Roof framing and plinth agree across LODs")
