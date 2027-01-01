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


# Three distinct views of the second eave. Each pair follows the same
# shoulder in the photo and render. Coordinates are in the original plates.
ROLLS = [
    ('e2', 'topL', [(591, 267), (604, 273), (626, 276)], [(588, 235), (604, 244), (614, 245)], 18),
    ('e2', 'topR', [(862, 275), (888, 273), (902, 265)], [(870, 245), (884, 241), (896, 234)], 18),
    ('e2', 'lowerL', [(661, 351), (681, 355), (710, 357)], [(662, 344), (681, 348), (710, 351)], 17),
    ('e2', 'lowerR', [(773, 355), (811, 349), (830, 346)], [(774, 351), (803, 348), (818, 345)], 17),
    ('c2', 'topL', [(897, 412), (909, 419), (925, 421)], [(894, 390), (902, 394), (910, 395)], 13),
    ('c2', 'topR', [(1097, 421), (1114, 419), (1121, 413)], [(1098, 395), (1109, 393), (1117, 389)], 13),
    ('c2', 'lowerL', [(940, 470), (957, 477), (980, 479)], [(941, 470), (957, 473), (980, 475)], 13),
    ('c2', 'lowerR', [(1030, 479), (1057, 476), (1073, 470)], [(1030, 475), (1053, 473), (1065, 470)], 13),
]
STRIPS = [
    ('nearLower', (952, 394, 997, 412), (955, 368, 993, 382), (952, 407, 986, 420), (953, 378, 987, 393)),
    ('rearLower', (997, 409, 1037, 417), (998, 383, 1037, 398), (995, 423, 1035, 431), (996, 397, 1036, 414)),
    ('nearSeat', (955, 344, 989, 354), (955, 330, 989, 339), (956, 352, 985, 363), (956, 335, 987, 346)),
    ('rearSeat', (1012, 350, 1053, 358), (1011, 334, 1053, 344), (1008, 360, 1049, 372), (1008, 339, 1049, 352)),
]


def rolled_edge(img, knots, step):
    # Three rows centred on the bevel, then the same lines higher up.
    path = [(x, round(y0 + (x - x0) * (y1 - y0) / (x1 - x0)))
            for (x0, y0), (x1, y1) in zip(knots, knots[1:])
            for x in range(x0, x1)] + [knots[-1]]
    low, high = [int(median(img.getpixel((x, y + d - up))
                            for x, y in path for d in (-1, 0, 1)))
                 for up in (0, step)]
    return low - high


def second_eave(args):
    samples = {}
    for name in ("e2", "c2", "b2"):
        for kind, directory in (("model", args.models), ("real", args.photos)):
            with Image.open(directory / f"{name}-{kind}.webp") as plate:
                samples[name, kind] = plate.convert("L")
    errors = []
    for name, key, observed, rendered, step in ROLLS:
        actual = rolled_edge(samples[name, "real"], observed, step)
        model = rolled_edge(samples[name, "model"], rendered, step)
        errors.append(abs(actual - model))
        print(name, key, actual, model)
    side = []
    for key, a, b, c, d in STRIPS:
        real, model = [int(median(img.crop(box).tobytes())) - int(median(img.crop(back).tobytes()))
                       for img, box, back in ((samples["b2", "real"], a, b),
                                              (samples["b2", "model"], c, d))]
        side.append(abs(real - model))
        print("b2", key, real, model)
    print(f"Mean edge and side errors {mean(errors):.2f}, {mean(side):.2f}")
    if mean(errors) > 24 or mean(side) > 6:
        raise SystemExit("Check the rolled ends and bevels at the second eave")


# The central folded return at the fourth hip and the two free lips at
# the second hip are different surfaces. Read the same three pieces in
# each image: diagonal arm, underside next to the socket, bearing face.
# Each pair of triples gives the registration in the original and model.
FOLDS = {
    "wing4":  ([(779, 691), (781, 765), (785, 815)], [(782, 680), (782, 748), (782, 804)]),
    "wing4f": ([(405, 284), (406, 331), (403, 373)], [(402, 273), (402, 323), (404, 368)]),
    "wing4b": ([(502, 347), (494, 397), (484, 435)], [(494, 328), (492, 389), (483, 431)]),
    "wing4s": ([(474, 290), (467, 319), (457, 360)], [(471, 306), (464, 333), (441, 366)]),
}


def fold_contrast(image, points):
    # A 10 px window, shifted by ±4 px to check the sign away from
    # a single texture feature. Keep the oblique view as a counterexample.
    trials = []
    rgb = image.convert("RGB")
    for dx in (-4, 0, 4):
        for dy in (-4, 0, 4):
            samples = []
            for x, y in points:
                x, y = x + dx, y + dy
                if not (5 <= x <= rgb.width - 5 and 5 <= y <= rgb.height - 5):
                    raise ValueError(f"Outside plate: {x}, {y}")
                box = rgb.crop((x - 5, y - 5, x + 5, y + 5))
                samples.append(median(.2126 * r + .7152 * g + .0722 * b
                                      for r, g, b in zip(*[c.tobytes() for c in box.split()])))
            front, fold, seat = samples
            trials.append((fold - front, fold - seat))
    return tuple(map(median, zip(*trials)))


def fourth_hip(args):
    errors = []
    reversed_pairs = []
    for name, (photo, model) in FOLDS.items():
        with Image.open(args.photos / f"{name}-real.webp") as im:
            real = fold_contrast(im, photo)
        with Image.open(args.models / f"{name}-model.webp") as im:
            trial = fold_contrast(im, model)
        print(f"{name}  fold−front, fold−seat  {real[0]:+.1f}, {real[1]:+.1f}"
              f" → {trial[0]:+.1f}, {trial[1]:+.1f}")
        for a, b in zip(real, trial):
            errors.append(abs(a - b))
            if a < -15 and b >= 0:
                reversed_pairs.append(name)
    print(f"Fourth hip mean absolute contrast error {mean(errors):.1f}")
    if reversed_pairs or mean(errors) > 16:
        raise SystemExit(f"Check the shadow at the fourth hip. Reversals: {reversed_pairs}")


def main():
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("models", type=Path, nargs="?", default=PLATES)
    parser.add_argument("--photos", type=Path, default=PLATES)
    args = parser.parse_args()
    second_eave(args)
    fourth_hip(args)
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
