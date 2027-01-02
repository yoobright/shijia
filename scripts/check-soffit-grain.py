"""Compare joints across the underside of a roof, inside each rafter gap.

The statistic describes visible contrast, not the albedo of a timber.
The images have different camera response curves and lens sharpness.
"""

from math import exp, sqrt
from pathlib import Path
from statistics import mean, median
from sys import argv

from PIL import Image

PLATES = Path(__file__).resolve().parents[1] / "assets/plates"

# Full-size photo and render. y start, y stop, centres of the visible bays.
# The second set includes three shaded west views. Keep these even though
# the western boards retain more variation than the photographs.
# With 36 round rafters on the top storey the centre line runs inside
# a gap. Project the round timber from each of the five cameras and
# centre each five-pixel probe on an open strip. Of the consecutive
# runs of the same length, use the one closest to the photo in x.
# Keep all photo locations, y intervals and acceptance limits fixed.
SITES = {
    "no3": (
        (376, 401, [601, 628, 654, 679, 706, 732, 757, 782]),
        (376, 401, [610, 636, 664, 690, 717, 741, 768, 791]),
    ),
    "no5": (
        (155, 198, [405, 425, 447, 468, 489, 509, 529, 550]),
        (166, 209, [415, 435, 456, 477, 498, 518, 539, 559]),
    ),
    "ea3": (
        (328, 350, [531, 554, 577, 600, 624, 648, 673, 697]),
        (330, 352, [539, 562, 585, 609, 633, 656, 679, 703]),
    ),
    "se2": (
        (404, 433, [663, 691, 718, 744, 769, 797, 826]),
        (403, 432, [675, 704, 732, 761, 789, 818, 845]),
    ),
    "e5": (
        (31, 58, [619, 663, 710, 756, 801]),
        (33, 60, [620, 665, 709, 754, 795]),
    ),
    "ne2": (
        (396, 423, [690, 716, 742, 770, 798, 825, 850]),
        (398, 425, [687, 716, 745, 774, 803, 831, 860]),
    ),
    "ne3": (
        (331, 364, [541, 563, 586, 610, 635, 657, 682, 705]),
        (335, 367, [549, 573, 596, 620, 644, 668, 691, 715]),
    ),
    "we3": (
        (327, 359, [521, 545, 566, 590, 612, 635, 658, 681]),
        (333, 362, [530, 552, 575, 597, 620, 642, 665, 687]),
    ),
    "we4": (
        (273, 307, [405, 425, 445, 465, 485, 505, 525, 544, 565, 585]),
        (276, 310, [419, 439, 458, 478, 498, 518, 538, 558, 577, 597]),
    ),
    "ea4": (
        (280, 318, [422, 443, 463, 482, 501, 521, 541, 562, 582, 602]),
        (282, 319, [432, 453, 473, 493, 514, 535, 555, 575, 596, 616]),
    ),
    "we5": (
        (254, 294, [380, 398, 417, 434, 452, 467]),
        (257, 297, [383, 401, 419, 437, 454, 472]),
    ),
}
EXTRA = {
    "ea5": (
        (255, 282, [357, 375, 394, 412, 430, 448, 466, 483]),
        (261, 286, [355, 373, 391, 410, 428, 446, 465, 483]),
    ),
    "ne4": (
        (283, 318, [435, 455, 476, 497, 517, 537, 557, 578, 598]),
        (282, 323, [436, 457, 478, 498, 519, 540, 562, 582, 603]),
    ),
    "ne5": (
        (263, 305, [399, 417, 435, 452, 470, 488, 507, 524]),
        (272, 311, [399, 418, 437, 456, 475, 494, 513, 532]),
    ),
    "we2": (
        (365, 389, [651, 676, 701, 724, 751, 777, 803, 829]),
        (366, 389, [658, 685, 711, 738, 765, 791, 818, 845]),
    ),
}
INITIAL = ("no3", "no5", "ea3", "se2", "e5")


def blur(values, sigma):
    n = round(4 * sigma)
    kernel = [exp(-0.5 * (i / sigma) ** 2) for i in range(-n, n + 1)]
    s = sum(kernel)
    row = values[:n][::-1] + values + values[-n:][::-1]
    return [sum(k * row[i + j] for j, k in enumerate(kernel)) / s for i in range(len(values))]


def correlation(a, b):
    ma, mb = mean(a), mean(b)
    x, y = [v - ma for v in a], [v - mb for v in b]
    return sum(u * v for u, v in zip(x, y)) / sqrt(
        sum(v * v for v in x) * sum(v * v for v in y) + 1e-7
    )


def readings(pixels, rect, shift=0, sigma=0.7):
    y0, y1, xs = rect
    responses, contrasts = [], []
    for x in xs:
        def luma(dx, y):
            r, g, b = pixels[x + dx + shift, y]
            return 0.2126 * r + 0.7152 * g + 0.0722 * b

        row = [median(luma(dx, y) for dx in range(-2, 3)) for y in range(y0, y1)]
        curve = blur(row, sigma)
        level = max(8, median(curve))
        details = [(a - b) / level for a, b in zip(curve, blur(curve, 3))]
        responses.append(details)
        absolute = sorted(map(abs, details))
        r = 0.9 * (len(absolute) - 1)
        k = int(r)
        contrasts.append(absolute[k] + (r - k) * (absolute[k + 1] - absolute[k]))
    # Look for repeated joint patterns, allowing 2 pixels for board slope.
    repeat = [
        max(correlation(a[2:-2], b[2 + j:len(b) - 2 + j]) for j in range(-2, 3))
        for a, b in zip(responses, responses[1:])
    ]
    return median(contrasts), median(repeat)


def scan(path, rect):
    with Image.open(path) as source:
        pixels = source.convert("RGB").load()
        contrast, _ = readings(pixels, rect)
        repeated = median(
            readings(pixels, rect, dx, sigma)[1]
            for dx in (-1, 0, 1)
            for sigma in (0.57, 0.73, 0.93)
        )
        return contrast, repeated


def check(directory):
    rows = {}
    for key, (photo, model) in {**SITES, **EXTRA}.items():
        a, b = scan(PLATES / f"{key}-real.webp", photo)
        c, d = scan(directory / f"{key}-model.webp", model)
        print(f"{key:5}  contrast {a:.3f} {c:.3f}   adjacent bays {b:.3f} {d:.3f}")
        rows[key] = abs(a - c), abs(b - d)
    for group, limit in [(INITIAL, 0.034), (set(SITES) - set(INITIAL), 0.058)]:
        assert mean(rows[k][0] for k in group) < limit, "board joints lost or exaggerated"
    # Four further views include a separate source of error at the top.
    # Report those explicitly, including regressions against the earlier wood.
    print("second holdout MAE", round(mean(rows[k][0] for k in EXTRA), 4))
    assert mean(rows[k][1] for k in SITES) < 0.17, "repeated bands across rafters"


if __name__ == "__main__":
    check(Path(argv[1]) if len(argv) > 1 else PLATES)
