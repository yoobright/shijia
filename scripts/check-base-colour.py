"""Compare lossless sRGB captures from inspect-base-colour.mjs (requires Pillow).

Run with the base-colour directory, then a second directory captured with
normal lighting at the same two solar bearings. PNGs must be lossless and
registered. This checks light isolation, not field reflectance.
"""
import argparse
import json
from pathlib import Path
from PIL import Image, ImageChops, ImageStat

# Fixed apertures. The right eave in airsub crosses the sky beyond x=800.
FRAMES = {
    key: (view["width"], view["height"])
    for key, view in json.loads(Path(__file__).with_name("base-colour-cameras.json").read_text()).items()
}


def read(root, key, bearing):
    with Image.open(root / f"{key}{bearing}-model.png") as im:
        if im.format != "PNG" or im.size != FRAMES[key]:
            raise ValueError(f"{key}: verify format and register the capture again")
        return im.convert("RGB")


def changes(a, b):
    r, g, b = ImageChops.difference(a, b).split()
    delta = ImageChops.lighter(r, ImageChops.lighter(g, b))
    return delta.width * delta.height - delta.histogram()[0], delta.getextrema()[1]


def compare(base, lit):
    failures = []
    for key, (w, h) in FRAMES.items():
        area = (0, 0, 800 if key == "airsub" else w, h)
        pair = [read(base, key, side) for side in ("west", "east")]
        light = [read(lit, key, side).crop(area) for side in ("west", "east")]
        full, peak = changes(*pair)
        region = [im.crop(area) for im in pair]
        changed, maximum = changes(*region)
        moved, amplitude = changes(*light)
        print(f"{key:10} full {full:6}/{w*h}, max {peak:3}   fixed {changed:6}/{area[2]*h}, "
              f"max {maximum:3}   lit {moved:6}, max {amplitude:3}")
        if changed or max(ImageStat.Stat(region[0]).stddev) < 4:
            failures.append(f"{key} unstable or empty material pass")
        if moved < area[2] * h / 100 or amplitude < 8:
            failures.append(f"{key} inconclusive lighting control")
        if key == "airsub":
            for name, box in (("sheltered", (332, 76, 462, 116)), ("washed", (332, 136, 462, 166))):
                print(" " * 10, name, "sRGB median", ImageStat.Stat(pair[0].crop(box)).median)
    if failures:
        raise SystemExit(", ".join(failures))


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("base", type=Path)
    parser.add_argument("lit", type=Path)
    args = parser.parse_args()
    compare(args.base, args.lit)
