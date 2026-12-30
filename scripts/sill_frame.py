"""Transfer between lit-storey ties and gallery bearings, in millimetres.
Axes and course heights are shared by both streams. All cuts are offline.
"""

from functools import lru_cache
from eave_stock import Y, R, C, T, S, mf, np, pieces, mm, hip

M = mf.Manifold
# upper post radius, seat datum, depth of inner ring, bay station, leading
# ends and height (see gallery-sills.md for the three photo adjustments), then
# different soffits of the already-installed transverse floor timbers.
levels = (
    (210, 11249.028, 16720, 4838.084, 2135, 484.12, 165.68, 533.67, 542.33, 541),
    (315, 10762.564, 25500, 4562.863, 1947.5, 616, 165.68, 533, 541.67, 540.33),
    (439, 10257.993, 34210, 4128.305, 1897.5, 630, 170, 538.33, 547, 545.67),
    (559, 9712.381, 42375, 3913.44, 1851, 600, 165.68, 544.5, 551, 550),
)


def block(a, b, c, d, e, f):
    return M.cube([b - a, d - c, f - e]).translate([a, c, e])


def diagonal(a, b, start, stop, width, axis, breadth):
    # Start and end cuts are horizontal. The longitudinal sides are parallel.
    v = np.array([[a - width, start], [a + width, start], [b + width, stop], [b - width, stop]], float)
    return mf.CrossSection([v]).extrude(breadth).rotate([90, 0, 0]).translate([0, axis + breadth / 2, 0])


def tip(s, z, top):
    def change(v):
        q = np.array(v)
        q[abs(q[:, 2] - z) < 0.02, 2] = top
        return q

    return s.warp_batch(change)


def half(s, h, up):
    return s.trim_by_plane((0, 0, up), h * up)


def meet(a, b):
    q, t = np.array(a.bounding_box()).reshape(2, 3)
    r, u = np.array(b.bounding_box()).reshape(2, 3)
    return (np.minimum(t, u) - np.maximum(q, r) > 0.001).all()


def trim(m, obs):
    v = [other for other in obs if meet(m, other) and (m ^ other).volume() > 10]
    return M.batch_boolean([m, *v], mf.OpType.Subtract) if v else m


def adjacent(m, l, sign):
    v = [0, R[l] / C, 0]
    return m.translate(v).rotate([0, 0, 45 * sign]).translate([0, -v[1], 0])


def plate(r, centre, span, bottom, ht, extra):
    # Opposite half depths at the ends. The two exposed tips are continuous.
    x = (r + centre) * T + extra
    band = block(-x, x, centre - span, centre + span, bottom, bottom + ht)

    def mate(d):
        return band.translate([0, r, 0]).rotate([0, 0, d]).translate([0, -r, 0])

    return band - half(mate(45), bottom + ht / 2, -1) - half(mate(-45), bottom + ht / 2, 1)


def capital(i):
    _, r, _, _, _, reach, height, *_ = levels[i]
    # End checks in the photographs are not carried through the lap.
    # Only soften the exposed arrises, leaving the complete bearing intact.
    d = 169.665
    band = plate(r, 0, d, -height, height, reach)
    x = r * T + reach
    pts = [(s * (x - 38), v * d, h) for s in [-1, 1] for v in [-1, 1] for h in [-height, 0]]
    for s in [-1, 1]:
        a, b = (9, 16) if s > 0 else (14, 8)
        pts.extend(
            (s * x, w, z)
            for w, z in [
                (-d + a, -b),
                (-d + 2 * a, -5),
                (d - 2 * b, -5),
                (d - a, -a),
                (d - b, -height + a + 9),
                (d - 2 * b, -height + 6),
                (-d - a + 2 * b, -height + 8),
                (-d + 7, -height - 3 + 2 * a),
            ]
        )
    return band ^ M.hull_points(np.asarray(pts))


def rear4(cardinal):
    # Only the straight bays sit across the 196.90 wide projecting arm.
    beam = plate(levels[2][1], -3538.305, 94.11, -2450.22, 432.30, 162)
    return beam - block(-98.47, 98.47, -3640, -3440, -2460, -2329.90) if cardinal else beam


def offset(j, hi, lo):
    l = j.level
    a, r, y, q, pitch, reach, height, mid, side, crown = levels[l - 1]
    z = y - Y[l]
    d = r - R[l]

    def face(x):
        return x.translate([-R[l] * T, d, z]).rotate([0, 0, 22.5])

    def along(x):
        return x.translate([0, d / C, z])

    def name(n, sid=a):
        return f"{sid}:{n}"

    def tap(n, m, axis=1, slope=0, sid=a):
        return j.put(name(n, sid), m, axis, slope)

    stock = {}
    for s in (a, a + 1):
        for k, ix, t in pieces(s, hi[s]):
            body, st = mm(hip(t, l))
            assert body is not None, k
            stock[k] = body
    # Use the existing inner plate, which already ends at the bisector.
    tap(372, stock[name(372)])

    # Four distinct closed, skewed shafts support the two rings. Check both
    # roof tessellations as the lead-in of an eave rafter can differ by mm.
    roofs = []
    roof_id = (169, 249, 354, 475)[l - 1]
    for detail in [hi, lo]:
        row = []
        for key, i, t in pieces(roof_id, detail[roof_id]):
            q1 = hip(t, l)
            if np.min(q1[:, :, 2]) > 3150 or np.max(q1[:, :, 2]) < 1900:
                continue
            # Level two moves the hip to the end of the overview
            # buffer. Identify that diagonal by its full span, not
            # by offset zero (now the nearest rafter on the next face).
            is_hip = np.ptp(t[:, :, 0]) > 1620 if l == 2 else i[0] == 0
            if is_hip:
                # One open rear cap. No inspection triangle serves as a seat.
                ob = mm(q1)[0]
                if ob is None:
                    continue
                row.append((0, ob))
            else:
                if np.min(t[:, :, 1]) > R[l] + 50:
                    continue
                ob = mm(q1)[0]
                if ob is None:
                    continue
                row.append((1 + int(i[0]), ob))
                if np.min(t[:, :, 0]) < -r * T + 400:
                    row.append((-1 - int(i[0]), adjacent(ob, l, -1)))
        roofs.append(row)

    def mortises(post):
        bb = np.array(post.bounding_box()).reshape(2, 3)
        mid = bb.mean(0)
        cuts = {}
        for group in roofs:
            for ix, beam in group:
                if not meet(beam, post):
                    continue
                area = beam ^ post
                if area.volume() < 10:
                    continue
                if ix == 0:
                    cuts.setdefault(0, []).append(beam)
                    continue
                # Group the two approximations of one tail by its position.
                p = np.array(area.bounding_box()).reshape(2, 3).mean(0)
                key = next(
                    (k for k in cuts if k != 0 and np.linalg.norm(np.asarray(k) - p) < 58), tuple(p)
                )
                cuts.setdefault(key, []).append(beam)
        # Cut to the common envelope where alternate polygon counts meet
        # the post. Keep the housing open so no internal leaf is created.
        cutters = []
        limit = block(bb[0, 0] - 50, bb[1, 0] + 50, bb[0, 1] - 50, bb[1, 1] + 50, *bb[:, 2])
        for ix, grp in cuts.items():
            if ix == 0 and len(grp) == 1:
                cutters.append(grp[0])
            else:
                cutters.append(M.batch_hull([x ^ limit for x in grp]))
        return trim(post, cutters)

    # Seat the top ties in the shaft. Their ends continue under the
    # upper ring to the original stop instead of ending in butt joints.
    ties = []
    for sid, n in [(a, 352), (a + 1, 0), (a + 1, 20), (a + 1, 40)]:
        timber = stock[name(n, sid)]
        if sid != a:
            timber = tip(timber, z - 170, z - height)
        ties.append(tap(n, timber, sid=sid))
    extra = ties + [adjacent(ties[n], l, -1) for n in (0, 1)]
    posts = []
    for n in (0, 76, 152, 228):
        m = stock[name(n)]
        if n != 228:
            m = tip(m, z - 170, z - height)
        if n == 0:
            # The upper angled tips remain continuous. Scribe the underside
            # of the foot to the tip and retain the broad seat on either side.
            obs = [j.out[k][0] for k in ("159:60", "236:60") if k in j.out]
            m = trim(m, obs)
        if n != 228:
            m = mortises(m)
        posts.append(tap(n, trim(m, extra), 8))
    all_posts = posts + [adjacent(posts[n], l, 1) for n in (0, 3)]
    # Near each end of the grass beams, rather than inside the outer binder.
    foot = round(posts[0].bounding_box()[2] - z - 222, 2)
    h = foot + 432.30
    for index, centre in enumerate((-610, (610, 610, 590, 630)[l - 1] - q)):
        if not (l == 3 and index == 1):
            timber = plate(r, centre, 94.11, foot, 432.30, 162)
            # The 3rd gallery shares the crown of a short central beam
            # in the 2nd eave. A relief opens at the outer face of the sill.
            if l == 2 and not index:
                timber -= block(-1039.02, 1039.02, -637.585, -500, foot - 1, -2454)
            band = face(timber)
            if l == 3:
                ear = j.out["342:8442"][0]
                band = trim(band, [adjacent(ear, l, k) for k in (-1, 1)])
            tap(304 + index * 100, band)
        batch = a - 1
        tap(60 + 12 * index, face(block(-94, 94, centre - 86, centre + 86, h, mid)), 8, sid=batch)
        for jx, f in enumerate((-1, 1)):
            m = diagonal(f * 220, f * pitch, h, side, 112, centre, 172)
            tap(12 + 12 * jx + 24 * index, face(m), 1, (side - h) / (f * (pitch - 220)), sid=batch)

    # The two oblique timbers rise from separate positions on the same
    # diagonal grass beam. Both finish on the lower face of a floor arm.
    run = q / C
    for k, sign in enumerate((1, -1)):
        centre = -run / 2 + sign * 161
        end = -745 if sign > 0 else -run + 563
        m = diagonal(centre, end, foot, crown, 142, 0, 182).rotate([0, 0, 90])
        tap(328 + 12 * k, along(m), 4, (crown - foot) / (end - centre))

    # Panel stock and the hip boards are machined only at the joint.
    # The sheathing is not a bearing. Leave 0.02–0.03 mm at the shaft
    # to allow for the two independent quantization frames after turning.
    liners = []
    for i, shaft in enumerate(all_posts):
        centre = np.array(shaft.bounding_box()).reshape(2, 3).mean(0)
        # Both copies of the second-storey hip post have a scribed
        # foot. Scaling too far expands the recess into the return.
        scale = 1.00008 if l == 2 and i in (0, len(posts)) else 1.00012
        liners.append(shaft.translate(-centre).scale([scale, scale, 1]).translate(centre))
    front = (118, 216, 321, 445)[l - 1]
    for k, (m, ax, slope) in list(j.out.items()):
        if int(k.split(":")[0]) != front:
            continue
        new = trim(m, liners)
        if new is not m:
            del j.out[k]
            j.put(k, new, ax, slope)


def pair(j, face_box):
    # Porch infill, after #30325. Open the full cross, including the slim rear backing.
    for i, x in enumerate([-2226, 2226]):
        p = [
            [x + u * w - R[0] * T, 2.75 + v * w, z]
            for z, w in ((455, 98.45), (526.02, 153.585), (628.2, 153.585))
            for u in [-1, 1]
            for v in [-1, 1]
        ]
        m = M.hull_points(np.array(p)).rotate([0, 0, 22.5])
        m = (
            m
            - face_box(0, x - 162, x + 162, -107.012, 112.514, 559.30, 630)
            - face_box(0, x - 85.012, x + 85.012, -162, 162, 559.30, 630)
        )
        j.put("119:" + str(30325 + i), m, 1)
        base, k, s = j.out.pop("118:0")
        j.put("118:0", trim(base, [m]), k, s)


@lru_cache(maxsize=1)
def soffits():
    import subprocess, json
    from eave_stock import ROOT

    js = """
    import {gallerySamples} from './src/gallery-caps.js'
    const out = []
    for(let i=0;i<4;i++){
      const layer={}
      for(const [k,g] of Object.entries(gallerySamples(i))){
        if(!['throat','crest','forked','plain','cardinal','chamfer'].includes(k))continue
        const a=g.attributes.position,points=[]
        for(const n of g.index.array)points.push(a.getX(n)*1000,a.getZ(n)*1000,a.getY(n)*1000)
        layer[k]=points
      }
      out.push(layer)
    }
    console.log(JSON.stringify(out))
    """
    layers = json.loads(
        subprocess.check_output(["node", "--input-type=module", "-"], cwd=ROOT, input=js.encode())
    )
    return [{k: np.array(t).reshape(-1, 3, 3) for k, t in layer.items()} for layer in layers]
