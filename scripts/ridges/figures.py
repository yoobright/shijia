"""Photographic profile refinements for the Yingxian hip and beam figures.

Figures share the original atlas and topology. All offsets are millimetres
in the hip frame (outwards, up, lateral), derived from the original sockets.
The caller assigns instances to the individual compass bearings.
"""

import numpy as np

_S, _C = np.sin(np.pi / 8), np.cos(np.pi / 8)
_AXES = np.array([[_S, 0.0, _C], [0.0, 1.0, 0.0], [_C, 0.0, -_S]])
# Original high and low foot origins followed by the two beam collars.
_ORIGIN = {
    43: (18699.4793, 10440.9489),
    65: (16158.1640, 15002.6739),
    102: (15361.4842, 23782.4718),
    146: (14461.9913, 32447.8925),
    185: (13309.8144, 41000.3663),
    184: (14504.2064, 40021.0),
    222: (13829.8761, 47784.0),
}


def _ease(a, b, v):
    t = np.clip((v - a) / (b - a), 0.0, 1.0)
    return t * t * (3.0 - 2.0 * t)


def _tall(p):
    # High folded back, gently convex chest and a receding upper neck.
    # 69 and 88 show an upturned muzzle and a fan above the forehead.
    x, y, z = p.T
    chest = _ease(5, 106, y) * (1 - _ease(146, 306, y))
    rear = _ease(56, 176, -x) * _ease(14, 95, y)
    neck = _ease(150, 344, y)
    head = _ease(284, 414, y)
    crest = _ease(470, 568, y)
    u = x + 13 * chest - 17 * neck + 7 * head - 14 * crest + 13 * rear
    v = y - 21 * _ease(110, 344, y) + 0.105 * x * head - 12 * rear
    w = z * (1.0 + 0.078 * chest - 0.046 * neck + 0.096 * crest)
    return np.column_stack((u, v, w))


def _rolled(p):
    # 88 upper and 73. Raise the inward curl behind the round shoulder,
    # shorten the throat and lift the snout. Keep the first foot ring fixed.
    x, y, z = p.T
    breast = _ease(8, 85, y) * (1 - _ease(100, 172, y))
    tail = _ease(76, 147, -x) * _ease(15, 142, y)
    curl = tail * _ease(108, 200, y)
    head = _ease(114, 219, y)
    u = x + 11 * breast - 10 * head + 17 * curl - 0.083 * (y - 219) * head
    v = y + 27 * tail - 9 * head + 0.147 * (x - 18) * head
    w = z * (1.0 + 0.081 * breast + 0.057 * head)
    return np.column_stack((u, v, w))


def _short(p, glazed):
    # Keep the mortise completely stationary. These beam-end masks are
    # distinct from the upright ridge animals. 55 shows a raised, rounded
    # nose. 47/73/103 show a much flatter lip and lower chin on the green pair.
    x, y, z = p.T
    cheek = _ease(0, 92, x)
    lip = _ease(83, 203, x)
    chin = _ease(18, 105, -y)
    nose = _ease(20, 86, y)
    u = x - (0.36 if glazed else 0.43) * (x - 15) * cheek
    u += (13.0 if glazed else 11.0) * lip * nose
    v = y * (1.0 - (0.215 if glazed else 0.14) * cheek)
    v += cheek * (chin * (8.0 if glazed else 13.0) - nose * 6.0)
    v += (-23.0 if glazed else 18.0) * lip
    v -= (16.0 if glazed else 9.0) * np.tanh(y / 58.0) * _ease(72, 157, x)
    v += (14.0 if glazed else 6.0) * _ease(55, 126, -y) * _ease(93, 155, x)
    # Thicker bridge and nostril lobes, without closing the mouth.
    v += (10.0 if glazed else 13.0) * _ease(16, 82, y) * _ease(95, 181, x)
    w = z * (1.0 + (0.12 if glazed else 0.095) * cheek + 0.07 * lip + 0.094 * lip * nose)
    return np.column_stack((u, v, w))


def _unit(a):
    return a / np.maximum(np.linalg.norm(a, axis=1, keepdims=True), 1.0e-12)


def _reshape(prim, key, shape, glazed=False):
    out = {k: a.copy() for k, a in prim.items()}
    base = np.array([*_ORIGIN[key], 0.0])
    local = (out["POSITION"] @ _AXES) * 1000.0 - base
    # On the four lower roofs each primitive also contains a separate beam
    # mask at least 0.7 m farther out. Leave every one of its bytes intact.
    sel = local[:, 0] < 400.0
    p = local[sel]
    q = shape(p)
    moved = np.any(q != p, axis=1)
    idx = np.flatnonzero(sel)[moved]
    p = p[moved]
    out["POSITION"][idx] = ((q[moved] + base) * 0.001) @ _AXES
    # All four primitives evaluate exactly the same smooth deformation at
    # their seams. Use its differential for tangents and its inverse transpose
    # for normals. Retain tangent handedness and the original UV islands.
    step = 0.01
    jac = np.stack([(shape(p + d) - shape(p - d)) / (2 * step) for d in np.eye(3) * step], axis=2)
    if np.any(np.linalg.det(jac) <= 0.1):
        raise ValueError("Folded hip figure")
    n = out["NORMAL"][idx] @ _AXES
    t = out["TANGENT"][idx, :3] @ _AXES
    n = _unit(np.einsum("nji,nj->ni", np.linalg.inv(jac), n))
    t = np.einsum("nij,nj->ni", jac, t)
    t = _unit(t - n * np.sum(t * n, axis=1, keepdims=True))
    out["NORMAL"][idx] = n @ _AXES
    out["TANGENT"][idx, :3] = t @ _AXES
    if glazed:
        # Linear vertex colour. Preserve the modelled occlusion, mouth
        # recesses and relief. Muted pale green-blue over grey ceramic.
        tint = np.array([0.485, 0.928, 0.867])
        out["COLOR_0"][:, :3] = np.rint(out["COLOR_0"][:, :3] * tint)
    return out


def beasts(original):
    """Return transformed meshes without mutating the original attribute arrays."""
    result = dict(original)
    for k in (43, 65, 102, 146, 185):
        fn = _rolled if k == 185 else _tall

        # Narrow the third-storey crown and neck against the side plate.
        if k == 146:

            def third(p):
                q = _tall(p)
                q[:, 1] -= 46 * _ease(97, 480, p[:, 1])
                q[:, 0] *= 1.0 - 0.04 * _ease(137, 438, p[:, 1])
                return q

            fn = third
        result[k] = [_reshape(p, k, fn) for p in original[k]]
        # Cut a deeper shade into the recess at the seat.
        for p in result[k]:
            h = p["POSITION"][:, 1] - _ORIGIN[k][1] * 0.001
            f = np.where(h < -0.08, 1.0, 0.73 + 0.25 * _ease(-0.02, 0.11, h))
            p["COLOR_0"][:, :3] = (p["COLOR_0"][:, :3] * f[:, None]).round()
    result[186] = [_reshape(p, 222, lambda v: _short(v, True), True) for p in original[222]]
    result["short"] = [_reshape(p, 184, lambda v: _short(v, False)) for p in original[184]]
    return result
