"""Bake local contact on the installed gallery joints. See carve-corner.py
for requirements. No runtime rays, textures or material permutations.
"""

import argparse
import base64
import json
import runpy
import subprocess
from pathlib import Path
import numpy as np


def join_render(layer, light):
    # A continuous clay field is cut into triangles around the ears.
    # Even within one field the neighbouring triangles can sample the
    # overhang at different distances. Average identical front vertices
    # before quantisation. Include the fork inserts on gallery 3. Do not
    # mix the gallery 2 W or gallery 4 N variant with the other orientations.
    joined = {}
    for name, indices in layer["render"].items():
        v, n, _ = layer["query"][name]
        p = np.asarray(v).reshape(-1, 3)
        normals = np.asarray(n).reshape(-1, 3)
        for j in indices:
            key = (name in ("west", "north"), *np.rint(p[j] * 100000), *np.rint(normals[j] * 1000))
            joined.setdefault(key, []).append((name, j))
    edges = 0
    for row in joined.values():
        if len(row) < 2:
            continue
        value = np.mean([light[name][j] for name, j in row])
        for name, j in row:
            light[name][j] = value
        edges += len({name for name, _ in row}) > 1
    # Four shared edges, three points along each edge, on two courses.
    # On gallery 3 the return at the top of each slant has an additional
    # corner in common with the main field, at u = ±80.25 mm.
    assert edges == (4 * 3 * 2 + 2 if "forked" in light else 0), edges


def bake():
    common = runpy.run_path(str(root / "scripts/carve-corner.py"))
    covers = runpy.run_path(str(root / "scripts/bake-return-access.py"))["covers"]
    data = json.loads(
        subprocess.check_output(["node", str(root / "scripts/check-gallery-caps.mjs"), "--light"])
    )
    result = {}
    for i, layer in enumerate(data):
        # Do not trace a diagonal arm against the straight crosspiece
        # that occupies this space only in the other four bays.
        def lighting(geometry):
            pts = np.array(geometry, dtype="f").reshape(-1, 3)
            scene = common["rtcore_scene"].EmbreeScene()
            mesh = common["TriangleMesh"](scene, pts, np.arange(len(pts), dtype="i").reshape(-1, 3))
            return scene, mesh, pts

        # The NS pair is not an octagonal instance. For the core
        # itself assemble the actual two alternating half sets, not
        # eight copies of a preferred floor bay.
        def whole(core, radial):
            frame = [np.asarray(core)]
            for j in range(8):
                angle = j * np.pi / 4
                c, s = np.cos(angle), np.sin(angle)
                frame.append(np.asarray(radial[j % 2]) @ [[c, 0, -s], [0, 1, 0], [s, 0, c]])
            return np.concatenate(frame)

        inside = whole(layer["core"], layer["radial"])
        main = lighting(layer["near"])
        other = lighting(layer["alternate"]) if layer["alternate"] else None
        north = lighting(layer["north"]) if layer["north"] else None
        joists = lighting(inside)
        refs = [np.asarray(src) * 1000 for src in layer["refs"]]
        # A single spatial index per fixture. Never omit partially buried
        # faces or contacts which disappear at a different mesh density.
        queries = list(layer["query"].values())
        index = [np.array(q[2]).reshape(-1, 3) for q in queries]
        tris = np.vstack([np.array(q[0]).reshape(-1, 3)[t] for q, t in zip(queries, index)]) * 1000
        core = np.concatenate(
            [np.full(len(f), name == "joists") for f, name in zip(index, layer["query"])]
        )
        common_mask = np.zeros(len(tris), dtype=bool)
        common_mask[~core] = np.logical_and.reduce([covers(tris[~core], ref) for ref in refs])
        distant = whole(layer["distant"], layer["outer"])
        common_mask[core] = covers(tris[core], inside * 1000) & covers(tris[core], distant * 1000)
        masks = np.split(common_mask, np.cumsum([len(t) for t in index])[:-1])
        light = {}
        for key, (pos, normal, faces) in layer["query"].items():
            scene = (
                joists if key == "joists" else
                north if key == "north" else
                other if key in ("chamfer", "front5", "plain", "west") else main
            )[0]
            n = np.array(normal, dtype="f").reshape(-1, 3)
            start = common["origin"](
                np.array(pos, dtype="f").reshape(-1, 3), n, np.array(faces).reshape(-1, 3)
            )
            assert np.isfinite(start).all()
            light[key] = common["ambient"](scene, start, n, rays=256)
        join_render(layer, light)
        for key, mask in zip(layer["query"], masks):
            values = light[key]
            levels = np.rint(np.clip(values, 0, 1) * 15).astype("uint8")
            if len(levels) % 2:
                levels = np.append(levels, np.uint8(0))
            bits = levels[::2] | (levels[1::2] << 4)
            hidden = np.packbits(mask, bitorder="little")
            result[f"{i}-{key}"] = [
                base64.b64encode(bits).decode(),
                base64.b64encode(hidden).decode() if mask.any() else "",
            ]
        del main, other, joists, scene
    return result


if __name__ == "__main__":
    root = Path(__file__).resolve().parents[1]
    flags = argparse.ArgumentParser()
    flags.add_argument("--check", action="store_true")
    path = root / "src/gallery-access.json"
    text = json.dumps(bake(), separators=(",", ":")) + "\n"
    if flags.parse_args().check:
        assert text == path.read_text()
        print("gallery contact data OK")
    else:
        path.write_text(text)
