"""Rebuild diffuse access from the fitted exterior. Needs NumPy, SciPy and embreex. Optional zopfli."""

from pathlib import Path
import argparse, gzip, json, subprocess
import numpy as np
from scipy.ndimage import gaussian_filter
from embreex import rtcore_scene
from embreex.mesh_construction import TriangleMesh

ROOT = Path(__file__).resolve().parents[1]
ASSET = ROOT / "assets/timber-light.bin.gz"
W, H, D = 144, 40, 56


def bake(scene, bnd, rays):
    h, lo, hi, inner, outer = bnd
    z, y, x = np.mgrid[:D, :H, :W].astype("f") + 0.5
    p = np.stack(
        (h * (2 * x / W - 1), lo + (hi - lo) * y / H, inner + (outer - inner) * z / D), -1
    ).reshape(-1, 3)
    # Keep the return from the adjacent bay. Exclude the unused exterior.
    use = abs(p[:, 0]) < p[:, 2] * 0.415 + 2.25
    origin = p[use].copy()
    summed = np.zeros(len(origin), "f")
    axis = np.empty_like(origin)
    # Fibonacci sphere. Distance falloff for diffuse multibounce, with a
    # small sky preference. Only the local occlusion, never direct sunlight.
    for j in range(rays):
        up = (2 * j + 1) / rays - 1
        a = j * 2.39996323
        r = np.sqrt(1 - up * up)
        axis[:] = [r * np.sin(a), up, r * np.cos(a)]
        dist = scene.run(origin, axis, np.full(len(origin), 4.0, "f"), query="DISTANCE")
        d = np.minimum(1.0, 0.25 * dist)
        summed += (1.0 + up * 0.28) * d / (0.26 + 0.74 * d)
    shade = np.zeros(len(p), "f")
    shade[use] = summed / rays
    return gaussian_filter(shade.reshape(D, H, W), sigma=(0.56, 0.56, 0.54))


def storage(data):
    # Restore in src/shelter.js before uploading the original texture.
    columns = data.reshape(2, D, 5, H, W).transpose(0, 2, 3, 4, 1)
    return b"YXL1" + columns.tobytes()


def compress(raw):
    try:
        import zopfli.gzip
    except ImportError:
        return gzip.compress(raw, compresslevel=9, mtime=0)
    return zopfli.gzip.compress(raw, numiterations=3)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    out = parser.add_mutually_exclusive_group()
    out.add_argument("--check", action="store_true")
    out.add_argument("--output", type=Path, default=ASSET)
    args = parser.parse_args()
    boxes = json.loads((ROOT / "src/timber-bounds.json").read_text())
    assert len(boxes) == 10
    faces = subprocess.check_output(["node", "scripts/timber-sector.mjs"], cwd=ROOT)
    xyz = np.frombuffer(faces, dtype="<f4").reshape(-1, 3).copy()
    assert np.isfinite(xyz).all() and len(xyz) > 1000000
    scene = rtcore_scene.EmbreeScene()
    mesh = TriangleMesh(scene, xyz, np.arange(len(xyz), dtype="i").reshape(-1, 3))
    result = np.zeros((D * 2, H * 5, W), "f")
    for i, box in enumerate(boxes):
        layer = bake(scene, box, 256)
        k, j = divmod(i, 5)
        result[k * D : (k + 1) * D, j * H : (j + 1) * H] = layer
        print("band", i, np.percentile(layer, [10, 50, 90]).round(3), flush=True)
    raw = storage(np.uint8(np.rint(result * 63) * 4))
    if args.check:
        if gzip.decompress(ASSET.read_bytes()) != raw:
            raise SystemExit("Expected shelter volume differs from current assembly")
        print("All ten shelter bands verified")
    else:
        content = compress(raw)
        tmp = args.output.with_suffix(".tmp")
        tmp.write_bytes(content)
        tmp.replace(args.output)
        print(len(content), "compressed bytes", flush=True)


if __name__ == "__main__":
    main()
