"""Relative colour and weathering on registered porch plates. Requires Pillow.

Use the same cameras, crops and exposure protocol as assets/plates. Compare
areas in one exposure, never absolute reflectance between photographs. The
tolerances flag missing effects and obvious discontinuities, not a rating.
"""

import argparse
from math import dist
from pathlib import Path
from statistics import median

from PIL import Image


PLATES = Path(__file__).resolve().parents[1] / "assets" / "plates"
SIZES = {"we0": (2502, 1050), "air": (1440, 1980), "side": (1152, 2048), "se0": (2758, 1158), "ne0": (2680, 1124)}


def lab(rgb):
    def linear(x):
        u = x / 255
        return u / 12.92 if u <= .04045 else ((u + .055) / 1.055) ** 2.4

    def f(x):
        return x ** (1 / 3) if x > (6 / 29) ** 3 else (841 * x / 108 + 4 / 29)

    r, g, b = map(linear, rgb)
    x = f((.4124564 * r + .3575761 * g + .1804375 * b) / .95047)
    y = f(.2126729 * r + .7151522 * g + .072175 * b)
    z = f((.0193339 * r + .119192 * g + .9503041 * b) / 1.08883)
    return 116 * y - 16, 500 * (x - y), 200 * (y - z)


def plate(root, key, source):
    with Image.open(root / f"{key}-{source}.webp") as img:
        if img.size != SIZES[key]:
            raise ValueError(f"{key}: re-register sample boxes before comparing a new crop")
        return img.convert("RGB")


def pixels(image, x, y, w, h):
    region = image.crop((x, y, x + w, y + h))
    return region.get_flattened_data() if hasattr(region, "get_flattened_data") else region.getdata()


def colour(image, x, y, w, h):
    # The median rejects narrow streaks, nail heads and edge highlights.
    return lab(map(median, zip(*pixels(image, x, y, w, h))))


def lightness(image, x, y, w, h):
    # Include both pan and cover tiles. Each sample spans several channels.
    return median(lab(p)[0] for p in pixels(image, x, y, w, h))


def samples(root, source):
    # Two heights in shade. Stay clear of the column capital and its shadow line.
    out = {}
    # The survey camera uses a single registration per facade. The right
    # NE shaft projects 44 px from its photographic centre. Sampling the
    # photo at the model pixel (or vice versa) would measure wall pigment.
    for key, photo, render in [
        ("se0", (1043, 1694), (1049, 1709)),
        ("ne0", (995, 1623), (1012, 1667)),
    ]:
        centres = photo if source == "real" else render
        img = plate(root, key, source)
        for i, y in enumerate((.907, .938)):
            a, b = (colour(img, x - 14, round(y * img.height) - 13, 28, 26) for x in centres)
            out[f"{key} columns {i + 1}"] = dist(a[1:], b[1:])

    air = plate(root, "air", source)
    out["air roof"] = lightness(air, 630, 1580, 130, 40) - lightness(air, 630, 1640, 130, 30)
    side = plate(root, "side", source)
    for x, y, w in [(573, 1368, 114), (748, 1384, 106)]:
        out[f"side roof {x}"] = lightness(side, x, y, w, 16) - lightness(side, x, y + 16, w, 16)
    return out


def column_ring(root):
    """White diffuse pass. Eight orthographic faces, 14 x 4.8 m at 81 px/m."""
    result = {-1.0: [], 0.0: [], 1.48: []}
    for side in ("so", "se", "ea", "ne", "no", "nw", "we", "sw"):
        with Image.open(root / f"post{side}lit-model.webp") as source:
            if source.size != (1134, 389):
                raise ValueError(f"Unexpected orthographic registration at {side}")
            img = source.convert("RGB")
            # A right-hand corner is also the next face's left corner.
            for y, samples_at_height in result.items():
                for x in (-6.2, -2.226, 2.226):
                    cx, cy = round(img.width/2 + 81*x), round(img.height/2 - 81*y)
                    samples_at_height.append(colour(img, cx - 8, cy - 21, 16, 42)[1:])
    for y, row in result.items():
        gaps = [dist(a, b) for a, b in zip(row, row[1:] + row[:1])]
        print(f"height {y+5.8:.2f} m, 24 adjacent pairs, max Δab {max(gaps):.2f}, "
              f"mean Δab {sum(gaps) / len(gaps):.2f}")


def west_grille(root, source):
    # Registered once on the two jambs. Sample the centres of all five
    # gaps and four inner stiles. The oblique views share the same photo.
    image = plate(root, "we0", source)
    if source == "real":
        gaps, bars, y = (1325, 1341, 1357, 1373, 1389), (1334, 1349, 1365, 1381), 413
    else:
        gaps, bars, y = (1332, 1349, 1365, 1382, 1399), (1341, 1359, 1374, 1390), 423

    def strip(x, r):
        rgb = pixels(image, x - r, y, 2 * r + 1, 26)
        return median(.2126 * red + .7152 * green + .0722 * blue for red, green, blue in rgb)

    dark = [strip(x, 2) for x in gaps]
    light = [strip(x, 1) for x in bars]
    if min(light) <= 0:
        raise ValueError("West grille disappeared")
    # Compare within one exposure. This is an image ratio, not albedo.
    return median(dark) / median(light), max(dark) / min(light), max(light) / min(light)


def check_grille(root, failures):
    photo = west_grille(PLATES, "real")
    model = west_grille(root, "model")
    print("west grille (median gap / stile, brightest gap / darkest stile, stile spread)")
    print("photo", *(round(x, 3) for x in photo), "model", *(round(x, 3) for x in model))
    if not (.45 * photo[0] <= model[0] <= 1.8 * photo[0] and model[1] < .57):
        failures.append("west gap / stile")
    if model[2] > photo[2] * 1.20:
        failures.append("west adjacent stile contrast")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("models", type=Path, nargs="?", default=PLATES)
    parser.add_argument("--ring", type=Path, help="also report a registered eight-face white-light pass")
    args = parser.parse_args()
    if args.ring:
        column_ring(args.ring)
    real, model = samples(PLATES, "real"), samples(args.models, "model")
    failures = []
    check_grille(args.models, failures)
    print(f"{'pair':16} {'metric':6}  photo   model")
    for key, reference in real.items():
        value = model[key]
        columns = "columns" in key
        metric = "Δab" if columns else "ΔL*"
        print(f"{key:16} {metric:6} {reference:6.2f}  {value:6.2f}")
        if columns:
            # Aged timber may differ. Reject a change of pigment class.
            ok = value < reference + 4
        else:
            # Signed drop across the projected drip. The oblique side has
            # a much shallower gradient than the aerial image.
            ok = .55 * reference <= value <= 1.55 * reference
        if not ok:
            failures.append(key)
    if failures:
        raise SystemExit("Inspect physical continuity: " + ", ".join(failures))


if __name__ == "__main__":
    main()
