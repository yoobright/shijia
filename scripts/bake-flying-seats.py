"""Scribe the short bearing under each flying rafter on both source meshes.

Work in millimetres. Only the seat coefficients are shipped. The near and
overview meshes retain the same upper bearing plane and the same round caps.
"""
from argparse import ArgumentParser
from pathlib import Path
import json
import subprocess

import numpy as np

ROOT = Path(__file__).resolve().parents[1]
TABLE = ROOT / "src/fillet-beds.json"
COUNTS = [52, 47, 43, 41, 39, 36]


def installed(stock=False):
    cmd = ["node", "scripts/flying-stock.mjs"]
    return json.loads(subprocess.check_output(cmd + (["--stock"] if stock else []), cwd=ROOT))


def triangles(raw):
    return np.asarray(raw).reshape(-1, 3, 3) * 1000


def shoulder(row, toe, crown):
    # Use only triangles incident on the actual 12-sided head ring.
    near = row[(abs(row - toe) < 66).all(2).any(1)]
    q = np.unique(near.reshape(-1, 3), axis=0)
    assert sum(np.linalg.norm(q - toe, axis=1) < 62) == 12
    return near - crown


def cut(q, axis, depth):
    a = q.reshape(-1, 3)
    b = np.roll(q, -1, axis=1).reshape(-1, 3)
    u, v = a @ axis, b @ axis
    mask = (u <= depth) & (v > depth)
    hits = a[mask] + (b[mask] - a[mask]) * ((depth - u[mask]) / (v[mask] - u[mask]))[:, None]
    return a[u <= depth], hits


def flank(shaft, u, v):
    # A long simplified face may extend across several purlins. Clip it to
    # the back of the rail before taking the supporting plane through the
    # crown and the upper arris of the head. Do each flank separately.
    points = np.concatenate(cut(shaft, v, 54))
    x, z, y = points @ u, points @ v, points[:, 1]
    i = np.flatnonzero((abs(x - 30.5) < .05) & (abs(z) < 12) & (y > -11))[0]
    d = z - x * z[i] / x[i]
    use = d > .15
    return round(((y - x * y[i] / x[i])[use] / d[use]).max() * 100000)


def cut_face(shaft, u, v):
    # The facet between the head crown and the next arris can continue
    # to a different vertex than a decimated adjoining face. Recover its
    # plane only where the two broad tangents no longer seat either side.
    p = shaft @ u
    mask = (np.linalg.norm(shaft, axis=2) < .01).any(1)
    mask &= ((abs(p - 30.5) < .05) & (abs(shaft @ v) < 12) &
             (shaft[:, :, 1] > -11)).any(1)
    q = shaft[mask]
    assert len(q) == 1
    back = np.concatenate([cut(q, v, 54)[1], cut(q[:, ::-1], v, 54)[1]])
    covers = min(back @ u) < 3 and max(back @ u) > 24
    n = np.cross(q[0, 1] - q[0, 0], q[0, 2] - q[0, 0])
    return round(-100000 * (n @ v) / n[1]), covers


def seat(frame, rows):
    toe, crown, u, v, end = np.asarray(frame)
    toe, crown, end = toe * 1000, crown * 1000, end * 1000
    bodies = [shoulder(row, toe, crown) for row in rows]
    start = (toe - crown) @ v
    tail = (end - crown) @ v
    deck = toe[1] + 162

    def heights(d):
        return [cut(q, v, d)[1][:, 1].max() for q in bodies]

    # A 13 mm heel leaves room for the existing deck and for a dressed
    # tail. Interpolate along the actual span instead of dropping the
    # same vertical amount on every pitch.
    depth = tail
    for _ in range(3):
        top = deck - crown[1] + (end[1] - deck) * (depth - start) / (tail - start)
        depth += (top - max(heights(depth)) - 13) * 3.4
    assert 300 < depth < 375
    data = [round(depth * 100)]
    for body, y in zip(bodies, heights(depth)):
        data.extend([flank(body, -u, v), flank(body, u, v), round(y * 100)])
    # Check whether both coarse support planes lose contact with the
    # centre of their facet. A single dedicated cut suffices otherwise.
    left, right = [cut_face(bodies[1], sign * u, v) for sign in (-1, 1)]
    if min(data[4] - left[0], data[5] - right[0]) > 100:
        assert left[1] and right[1]
        data.extend([left[0], right[0]])
    return data


def main():
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true")
    args = parser.parse_args()
    records = []
    for count, (frames, near, coarse) in zip(COUNTS, installed(stock=True), strict=True):
        assert len(frames) == count
        rows = [triangles(near[0]), triangles(coarse[0])]
        records.append([seat(frame, rows) for frame in frames])
    text = "[\n" + ",\n".join(json.dumps(a, separators=(",", ":")) for a in records) + "\n]\n"
    if args.check:
        if TABLE.read_text() != text:
            raise SystemExit("Rebuild the flying-rafter seats from the installed round heads")
    else:
        TABLE.write_text(text)
    print(sum(COUNTS), "pairs per sector on six eaves, near and overview")


if __name__ == "__main__":
    main()
