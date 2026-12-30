"""Compare nearby surfaces within each full-size registered WebP plate.

Run with Pillow and NumPy. The samples measure relative display values,
not albedo, illuminance or a fitted weight in the authenticity assessment.
"""
from argparse import ArgumentParser
from pathlib import Path
from statistics import mean

import numpy as np
from PIL import Image

PLATES = Path(__file__).resolve().parents[1] / "assets/plates"
LUMA = np.array([.2126, .7152, .0722])

# Two sides of the north passage, light wall reveal / surviving finish.
# The actual arrises in the photograph and the model differ by several px.
WALL = {
    "north": (((648, 1262, 661, 1332), (667, 1262, 677, 1332)),
              ((664, 1262, 672, 1332), (673, 1262, 677, 1332))),
    "side": (((802, 1636, 812, 1695), (823, 1636, 835, 1695)),
             ((815, 1636, 824, 1695), (836, 1636, 848, 1695))),
}

# Origin of local crop, then the cheek / adjacent timber in each exposure.
# b3 is an unchanged control. Retain the upward view even where an arm
# partly obscures the cheek.
CHEEKS = {
    "c4": ((1668, 1014), ((249, 100, 299, 126), (158, 113, 195, 129)),
           ((236, 112, 278, 135), (156, 121, 183, 138))),
    "e4": ((1252, 200), ((278, 106, 306, 132), (49, 67, 59, 107)),
           ((282, 108, 305, 133), (41, 68, 50, 107))),
    "b3": ((1026, 500), ((117, 109, 143, 133), (125, 63, 145, 86)),
           ((123, 89, 150, 112), (134, 39, 157, 64))),
}

# Transverse timber between round and square heads. Coordinates in a
# fixed crop, half-band, comparison spacing, photo trace, model trace.
# Follow the slope instead of selecting the brightest few columns.
ROOTS = {
    "no4": ((350, 220, 745, 364), 2, 10,
            [(0, 84), (60, 85), (140, 81), (205, 80), (285, 80), (390, 78)],
            [(0, 85), (48, 85), (144, 83), (216, 83), (312, 81), (390, 79)]),
    "no3": ((802, 250, 1133, 410), 2, 11,
            [(0, 102), (78, 100), (147, 96), (231, 91), (318, 87)],
            [(0, 108), (48, 107.5), (144, 103.5), (240, 99), (288, 95), (318, 91)]),
    "beam": ((420, 0, 1000, 148), 5, 21,
             [(10, 24), (135, 31), (260, 36), (415, 43), (568, 48)],
             [(10, 4), (130, 7), (202, 8), (322, 11), (442, 14), (568, 16)]),
    "e2": ((540, 102, 824, 228), 4, 15,
           [(22, 95), (76, 84), (128, 70), (176, 56)],
           [(22, 110), (62, 100), (86, 84), (110, 82), (134, 64), (170, 60)]),
    "corner": ((260, 0, 544, 126), 4, 15,
               [(12, 78), (76, 63), (132, 47), (180, 35)],
               [(31, 92), (55, 78), (79, 68), (103, 64), (127, 46), (151, 38), (177, 38)]),
    "wing4": ((1252, 246, 1536, 372), 5, 19,
              [(65, 8), (144, 23), (227, 42), (275, 55)],
              [(65, 52), (89, 53), (137, 68), (185, 76), (233, 86), (275, 97)]),
    "c4": ((908, 208, 1192, 334), 5, 19,
           [(55, 8), (123, 23), (208, 39), (277, 49)],
           [(55, 47), (103, 63), (151, 79), (223, 102), (277, 118)]),
}


def plate(directory, name, which, crop):
    path = directory / (name + "-model.webp") if which else PLATES / (name + "-real.webp")
    with Image.open(path) as im:
        if crop[2] > im.width or crop[3] > im.height:
            raise ValueError(f"Unexpected image dimensions {path} {im.size}")
        return np.asarray(im.crop(crop).convert("RGB"), float)


def wall(directory, name, which):
    a, b = WALL[name][which]
    im = plate(directory, name, which, (0, 0, b[2] + 1, b[3] + 4)) + 1
    values = []
    for dx in (-1, 0, 1):
        for dy in (-4, 0, 4):
            def sample(box):
                x, y, r, t = box
                c = im[y+dy:t+dy, x+dx:r+dx]
                return c @ LUMA, np.log(c[..., 0] / c[..., 1])

            y, z = sample(a)
            u, v = sample(b)
            values.append((np.median(y / np.median(u, axis=1, keepdims=True)),
                           np.median(z - np.median(v, axis=1, keepdims=True))))
    return np.median(values, axis=0)


def cheek(directory, name, which):
    (x, y), *groups = CHEEKS[name]
    im = plate(directory, name, which, (x, y, x+348, y+196)) @ LUMA
    values = []
    for dx, dy in [(0, 0), (-4, -4), (-4, 4), (4, -4), (4, 4)]:
        a, b = (np.median(im[t+dy:v+dy, s+dx:u+dx]) for s, t, u, v in groups[which])
        values.append(a / b)
    return np.array([np.median(values)])


def rail(directory, name, which):
    crop, h, r, *lines = ROOTS[name]
    im = plate(directory, name, which, crop) @ LUMA
    points = lines[which]
    x = np.arange(points[0][0], points[-1][0])
    y = np.interp(x, *np.array(points).T)
    ratios = []
    for shift in (0, -h/2, h/2, -h, h):
        py = np.rint(y + shift).astype(int)

        def strip(d, width):
            rows = py[:, None] + np.arange(d-width, d+width+1)
            good = (rows >= 0) & (rows < len(im))
            rows = rows[good.any(axis=1)]
            vals = im[rows.clip(0, len(im) - 1), x[good.any(axis=1), None]]
            vals[~good[good.any(axis=1)]] = np.nan
            return np.median(np.nanmedian(vals, axis=1))

        # The close frontal photograph is clipped just above the rail.
        ref = strip(r, h) if name == "beam" else (strip(-r, h) + strip(r, h)) / 2
        ratios.append(strip(0, max(1, h//2)) / ref)
    return np.array([mean(ratios)])


def main():
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("directory", nargs="?", type=Path, default=PLATES)
    d = parser.parse_args().directory
    failures = []
    for task, views, limits in ((wall, WALL, [.22, .19]), (cheek, CHEEKS, [.19]),
                               (rail, ROOTS, [.21])):
        errors = []
        for n in views:
            a, b = (task(d, n, which) for which in (0, 1))
            errors.append(abs(a - b))
            print(task.__name__, n, "photo", a.round(3), "model", b.round(3))
        delta = np.mean(errors, axis=0)
        print("mean absolute error", delta.round(4))
        if not np.all(delta <= limits):
            failures.append(task.__name__)
    if failures:
        raise SystemExit("Recheck the registered views for " + ", ".join(failures))


if __name__ == "__main__":
    main()
