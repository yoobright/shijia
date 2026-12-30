"""Compare the shadow under an eave with the rafter row in the same view.

Use rank statistics on the display values. A change of exposure between
photographs is less important than which parts of the same eave go dark.
The input is a directory of rendered *-model.webp plates. No network needed.
"""

from argparse import ArgumentParser
from array import array
from math import floor
from pathlib import Path
from statistics import mean, median

from PIL import Image, ImageMath

PLATES = Path(__file__).resolve().parents[1] / "assets/plates"
# The fascia crest in each unscaled original. Fix both registrations
# before comparing versions so a change in the light cannot move a box.
CRESTS = {
    "ea3": (265, 264), "we3": (267, 268), "ne3": (265, 264),
    "se3": (274, 272), "no3": (301, 298), "sw3": (166, 169),
    "ea4": (220, 227), "we4": (221, 227), "ne4": (217, 226),
    "se4": (224, 222), "no4": (243, 246), "sw4": (147, 146),
}
OFFSETS = [(0, 0)] + [(x, y) for x in (-.025, .025) for y in (-.012, .012)]


def percentile(values, fraction):
    k = (len(values) - 1) * fraction
    i = floor(k)
    return values[i] + (values[i + 1] - values[i]) * (k - i)


def samples(source, crest):
    # Two viewing sizes, two box widths and five small displacements.
    for width in (390, source.width):
        size = width, round(source.height * width / source.width)
        red, green, blue = source.resize(size, Image.Resampling.LANCZOS).split()
        # Store 10,000 * Y to distinguish codes near the reference quantiles.
        img = ImageMath.lambda_eval(
            lambda c: c["R"] * 2126 + c["G"] * 7152 + c["B"] * 722,
            R=red, G=green, B=blue,
        )
        for span in (.50, .36):
            for dx, dy in OFFSETS:
                def band(top, bottom):
                    row = crest / source.height + dy
                    rect = (round((.5 + dx - span / 2) * img.width),
                            round((row + top) * img.height),
                            round((.5 + dx + span / 2) * img.width),
                            round((row + bottom) * img.height))
                    if rect[1] < 0 or rect[3] > img.height:
                        raise ValueError(f"Registration outside {img.size}: {rect}")
                    return array("i", img.crop(rect).tobytes())

                ref = sorted(band(.062, .146))
                p10, p50 = (percentile(ref, f) for f in (.1, .5))
                whole = band(.175, .385)
                dark = sum(v < p10 for v in whole) / len(whole)
                mid = sum(v < p50 for v in whole) / len(whole)
                upper, lower = band(.188, .260), band(.290, .373)
                order = (sum(v < p10 for v in upper) / len(upper)
                         - sum(v < p10 for v in lower) / len(lower))
                yield dark, mid, order


def main():
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("models", type=Path, nargs="?", default=PLATES)
    parser.add_argument("--photos", type=Path, default=PLATES)
    args = parser.parse_args()
    losses = []
    inversions = pairs = 0
    for name, (yc, yr) in CRESTS.items():
        with Image.open(args.photos / f"{name}-real.webp") as photo, \
                Image.open(args.models / f"{name}-model.webp") as model:
            if photo.size != model.size:
                raise ValueError(f"Plate size mismatch for {name}")
            ref = list(samples(photo.convert("RGB"), yc))
            test = list(samples(model.convert("RGB"), yr))
        errors = [abs(median(v[i] for v in ref) - median(v[i] for v in test))
                  for i in (0, 1)]
        wrong = sum(a[2] * b[2] < 0 for a, b in zip(ref, test))
        losses.append(errors)
        inversions += wrong
        pairs += len(ref)
        print(f"{name}  P10 {errors[0]:.3f}  P50 {errors[1]:.3f}  "
              f"reversed {wrong}/{len(ref)}")
    p10, p50 = map(mean, zip(*losses))
    print(f"Mean share errors {p10:.4f}, {p50:.4f}. Reversed {inversions}/{pairs}.")
    # Guard against returning to a uniformly open soffit. This is a
    # regression threshold on the selected views, not a realism score.
    if p10 > .105 or p50 > .09 or inversions > pairs * .16:
        raise SystemExit("Recheck the third and fourth storeys in raking light")


if __name__ == "__main__":
    main()
