"""Check solid window intersections in the assembled tower.

Run with the same manifold3d/scipy environment as check-eave-joints.py.
check-window-tie.mjs supplies unmasked triangles after placement and
checks the distances to both faces of the through posts independently.
"""

import itertools
import json
import subprocess
from collections import Counter
from pathlib import Path
from tempfile import TemporaryDirectory

import numpy as np

from eave_stock import ROOT, bb, bounds, comps, mm, rot


def inspect(path):
    data = json.loads(path.read_text())
    shapes, pairs = {}, {}

    def solid(t):
        raw = t.tobytes()
        if raw not in shapes:
            volume, how = mm(t)
            assert how == "ok", (bb(t), how)
            shapes[raw] = volume
        return shapes[raw]

    def split(label, triangles):
        for j, t in comps(triangles):
            yield label, int(j[0]), solid(t), *bounds(t)
            # The left corner post belongs to the preceding octant.
            if label == "shaft" and t[:, :, 0].min() > 3000:
                u = rot(t, np.pi / 4)
                yield "adjacent", 0, solid(u), *bounds(u)

    cache = {}
    for level, faces in enumerate(data["rows"], start=2):
        tested = 0
        largest = 0
        assert len(faces) == 8
        for side, group in enumerate(faces):
            items = []
            for name, num in group.items():
                if num not in cache:
                    mesh = np.array(data["pieces"][num])
                    cache[num] = list(split(name, mesh))
                items.extend(cache[num])
            names = Counter(row[0] for row in items)
            expected = dict(shaft=3, adjacent=1, lintel=3, sills=6,
                            deck=1, underlay=1, outer=6, inner=3)
            if side % 2:
                expected.update(middle=1, inner=4)
            assert names == expected, names
            for first, second in itertools.combinations(items, 2):
                k, i, v, a, b = first
                q, j, w, c, d = second
                if (a > d + .05).any() or (b < c - .05).any():
                    continue
                tested += 1
                if (v, w) not in pairs:
                    pairs[v, w] = abs((v ^ w).volume())
                shared = pairs[v, w]
                # Single precision at 46 m can leave a thin numerical
                # sliver at a meeting plane. Never round a failure away.
                assert shared < 1, (path.stem, level, side, k, i, q, j, shared)
                largest = max(largest, shared)
        print(f"{path.stem} L{level}: {tested} pairs, max {largest:.7f} mm³")


def main():
    with TemporaryDirectory() as folder:
        subprocess.run(["node", "scripts/check-window-tie.mjs", folder],
                       cwd=ROOT, check=True)
        for name in ("overview", "detail", "master"):
            inspect(Path(folder, name + ".json"))


if __name__ == "__main__":
    main()
