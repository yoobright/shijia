"""Installed suspension and motion envelope, in mm. Run without arguments for both tiers."""
from pathlib import Path
import gzip
import json
import runpy
import subprocess

import numpy as np

from eave_stock import comps, mm

HERE = Path(__file__).resolve().parent
motion = runpy.run_path(HERE / "check-bell-motion.py")
mesh, distance, turn, up = (motion[k] for k in ("mesh", "distance", "turn", "UP"))


def underside(faces, points):
    """First upward ray hit, at both ends of the fitted pin."""
    a, b, c = faces[:, 0], faces[:, 1] - faces[:, 0], faces[:, 2] - faces[:, 0]
    x, z = points[:, [0, 2]].T
    near = (np.abs(np.clip(0., faces.min(axis=1), faces.max(axis=1))[:, [0, 2]]) <= 30).all(axis=1)
    a, b, c = a[near], b[near], c[near]
    dx, dz = x[:, None] - a[:, 0], z[:, None] - a[:, 2]
    det = b[:, 0]*c[:, 2] - c[:, 0]*b[:, 2]
    with np.errstate(divide="ignore", invalid="ignore"):
        u = (dx*c[:, 2] - dz*c[:, 0])/det
        v = (dz*b[:, 0] - dx*b[:, 2])/det
        height = a[:, 1] + u*b[:, 1] + v*c[:, 1]
        keep = (u >= -1e-8) & (v >= -1e-8) & (u + v <= 1+1e-8) & (height > 0)
    h = np.where(keep, height, np.inf).min(axis=1)
    assert np.isfinite(h).all(), "Missing hip beam above the eye"
    return h


def hanger(mount, support, label):
    pin, upper, lower, boss, cap = sorted(
        (t for _, t in comps(mount)), key=lambda t: -t[:, :, 1].max())
    # Remove the forged joint before testing the exposed ring. The
    # tapered pin crosses the soffit and must intersect the fixed eye.
    # Compare to actual beam triangles, including the faceted overview.
    def solid(q):
        part, status = mm(q[:, :, [0, 2, 1]])
        assert status in ("ok", "exact"), (label, status)
        return part

    stud, eye = solid(pin), solid(upper)
    assert (stud ^ eye).volume() > 0, (label, "detached upper eye")
    bare = (eye-stud).to_mesh64()
    exposed = bare.vert_properties[bare.tri_verts][:, :, [0, 2, 1]]
    clear = distance(mesh(exposed), mesh(support))
    assert clear > 0, (label, "eye enters timber beyond pin")
    shaft = np.unique(pin.reshape(-1, 3), axis=0)
    depth = shaft[:, 1] - underside(support, shaft)
    high = shaft[:, 1] > shaft[:, 1].mean()
    assert depth[high].min() > 0 and depth[~high].max() < 0, (label, "pin outside bearing", depth)
    assert distance(mesh(boss), mesh(lower)) == 0 and distance(mesh(boss), mesh(cap)) == 0, label
    motion["contact"](mesh(lower), mesh(upper))
    return min(depth[high]), clear, lower


def radius(q):
    return np.linalg.norm(q, axis=-1).max()


def horizontal(q):
    return radius(q[..., [0, 2]])


def chord(angle, r):
    return 2*r*np.sin(angle/2)


def motion_bounds(row):
    label = (row["tier"], row["j"], row["side"])
    metal = {k: np.reshape(v, (-1, 3, 3)) for k, v in row["metal"].items()}
    wood = {k: np.reshape(v, (-1, 3, 3)) for k, v in row["wood"].items()}
    pin, eye, metal["link"] = hanger(metal["mount"], wood["timber" if row["side"] else "cedar"], label)
    fixed = mesh(np.concatenate(list(wood.values())))
    # gust.js only drives the clapper and leaf at impact. The shell is
    # bounded by breeze() at gain 1, for all phases and all exposure angles.
    body = .0406
    assert (.83+.15)*(.78+.19+.12)*(.027+.011) < body
    limit, tilt = row["stop"]+body+.00001, .63001
    size, angle = row["size"], row["axis"]
    axis = np.array([-np.cos(angle), 0., np.sin(angle)])
    shift = chord(body, 18*size)
    reach = horizontal(metal["mount"])
    gaps = {"pin depth": pin, "eye": eye}
    for kind in ("link", "shell", "rod", "plate"):
        if kind not in metal:
            continue
        q = metal[kind]
        # Include the least distance to any triangle outside the extracted
        # box. The enclosing box and wind rig use the same pin-local axes.
        lo, hi = q.min(axis=(0, 1)), q.max(axis=(0, 1))
        box = min(490-hi[0], 490+lo[0], 420-hi[1], 820+lo[1], 490-hi[2], 490+lo[2])
        moving = mesh(q)
        rest = distance(moving, fixed)
        travel = 0.
        if kind == "shell":
            travel = chord(body, radius(q-18*size*up))
        elif kind in ("rod", "plate"):
            travel = shift+chord(limit, radius(q))
            if kind == "plate":
                drop, _, bevel, bias, radius_mm = row["seat"]
                lift = (bevel+abs(bias))*np.tan(tilt)+radius_mm*(1/np.cos(tilt)-1)
                travel += chord(tilt, radius(q+(row["hinge"]+drop)*size*up))
                travel += chord(.34*tilt, horizontal(q))+size*lift
        reach = max(reach, horizontal(q)+travel)
        gap = min(box, rest)-travel
        if kind == "rod":
            # Both rotations share an axis. Cover the whole angular
            # interval by three midpoints plus a bound on the intervening
            # chord, including the offset of the body's bearing.
            near = min(rest, *(distance(moving, fixed, turn(axis, s*2*limit/3)) for s in (-1, 1)))
            gap = max(gap, min(near-shift-chord(limit/3, radius(q)), box-travel))
        assert gap > 0, (label, kind, "recheck swept clearance", gap)
        gaps[kind] = gap
    return gaps, reach


def check(rows, name):
    assert len(rows) == 94 and sum("plate" in row["metal"] for row in rows) == 91
    least, radial = {}, []
    for row in rows:
        gaps, reach = motion_bounds(row)
        pin = np.array(row["pin"])[[0, 2]]*1000
        for level, other, radius_mm in radial:
            if row["tier"] == level:
                dual = np.linalg.norm(pin-other)-reach-radius_mm
                assert dual > 0, (name, "adjacent bells", row["k"], row["j"], dual)
                gaps["pair"] = min(dual, gaps.get("pair", np.inf))
        radial.append((row["tier"], pin, reach))
        for k, v in gaps.items():
            least[k] = min(v, least.get(k, np.inf))
    print(name, len(rows), "installed bells, lower bounds in mm", {k: float(round(v, 3)) for k, v in least.items()})


if __name__ == "__main__":
    for mode in ("overview", "detail"):
        args = ["--detail"] if mode == "detail" else []
        raw = subprocess.check_output(["node", str(HERE/"bell-clearance.mjs"), *args], cwd=HERE.parent)
        check(json.loads(gzip.decompress(raw)), mode)
