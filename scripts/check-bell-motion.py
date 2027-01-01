"""Sweep the metal contacts in both live meshes. Offline only: numpy, scipy and python-fcl."""
from pathlib import Path
import json
import subprocess

import fcl
import numpy as np
from scipy.spatial.transform import Rotation

from eave_stock import comps

UP = np.array([0., 1., 0.])
IDENTITY = np.eye(3)


def mesh(tri):
    pts, indices = np.unique(tri.reshape(-1, 3), axis=0, return_inverse=True)
    body = fcl.BVHModel()
    body.beginModel(len(tri), len(pts))
    body.addSubModel(pts, indices.reshape(-1, 3))
    body.endModel()
    return fcl.CollisionObject(body)


def distance(moving, fixed, rotation=IDENTITY, translation=None):
    if translation is None:
        translation = np.zeros(3)
    moving.setTransform(fcl.Transform(rotation, translation))
    return fcl.distance(moving, fixed, fcl.DistanceRequest(), fcl.DistanceResult())


def contact(a, b):
    # At rest the surfaces are within numerical clearance. Gravity must
    # close the gap, not move the two parts apart or along parallel faces.
    gap = distance(a, b)
    assert 0 < gap < .025 and distance(a, b, translation=-.12*UP) == 0, gap
    a.setTransform(fcl.Transform())
    return gap


def turn(axis, angle):
    return Rotation.from_rotvec(angle*axis).as_matrix()


def audit(d):
    # Work in the common, unscaled casting. The fixed eyes hang from each
    # other. The lower wire, hook and vane turn with the rod, so measure
    # them in the rod's own frame independently of its current deflection.
    scale = d["scale"]
    eyes = sorted((p for _, p in comps(np.array(d["mount"])) if len(p) > 45),
                  key=lambda t: t[:, :, 1].min())
    lower, upper = map(mesh, eyes)
    rod = np.array(d["rod"])
    height = d["hinge"]
    pieces = [p for _, p in comps(rod)]
    wire, = [mesh(p) for p in pieces if p[:, :, 1].min() < -height]
    hook, = [mesh(p) for p in pieces if -height < p[:, :, 1].min() < -height+40]
    plate = mesh(np.array(d["plate"]))
    gaps = [contact(lower, upper), contact(wire, hook), contact(plate, wire)]
    drop, _, bevel, bias, radius = d["seat"]
    pivot = -UP*(height+drop)
    angle = d["axis"]-np.pi/4-d["turn"]
    axis = np.array([np.cos(angle), 0., -np.sin(angle)])
    clearances = []
    for a in np.linspace(-.63, .63, 253):
        slope = np.tan(a)
        lift = bevel*abs(slope) + bias*slope + radius*(1/np.cos(a)-1)
        spin = turn(axis, -a) @ turn(UP, .34*a)
        shift = pivot-spin @ (pivot-UP*lift)
        gap = distance(plate, wire, spin, shift)
        assert 0 < gap < .05, ("vane", a, gap)
        assert distance(plate, hook, spin, shift) > 0
        clearances.append(gap)

    # Omit the bearing inside the cap. Include all four striking arms.
    metal = mesh(rod[rod[:, :, 1].max(axis=1) < -130])
    shell = mesh(np.array(d["shell"]))
    axis = np.array([-np.cos(d["axis"]), 0., np.sin(d["axis"])])
    limit = d["stop"]
    hits = []
    for sign in (-1, 1):
        for a in np.linspace(0, limit, 81):
            gap = distance(metal, shell, turn(axis, sign*a))
            assert gap > 0, ("early contact", a)
        assert gap < .025, ("silent stop", sign, gap)
        assert distance(metal, shell, turn(axis, sign*(limit+.0003))) == 0
        hits.append(gap)
    return np.array([*gaps, min(clearances), max(clearances), *hits])*scale


if __name__ == "__main__":
    root = Path(__file__).resolve().parents[1]
    records = []
    for args in ([], ["--detail"]):
        rows = json.loads(subprocess.check_output(["node", "scripts/bell-motion.mjs", *args], cwd=root))
        assert len(rows) == 12
        values = []
        for k, row in enumerate(rows):
            values.append(audit(row))
            print("detail" if args else "overview", k, values[-1].round(5))
        records.append(np.array(values))
    assert np.max(np.abs(records[0]-records[1])) < .01
    print("In mm: crown, hook, neck at rest, min/max neck clearance, gap just before negative/positive impact")
