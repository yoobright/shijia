"""Compare the visible lap pattern between the north porch rolls.

Uses the two original-size plates and Pillow only. The frequency check
concerns the visible light/dark cycle, not a count of buried clay pieces.
"""
import argparse
from math import exp, floor
from pathlib import Path
from statistics import median

from PIL import Image

PLATES = Path(__file__).resolve().parents[1] / 'assets' / 'plates'
# Measured independently in the two plates. The camera is not orthographic.
# Photo tracks through the troughs, rectified in the uncropped #15 frame.
GROOVES = [
    [1413, 1412, 1405, 1404, 1400], [1462, 1460, 1458, 1455, 1451],
    [1512, 1512, 1510, 1507, 1505], [1561, 1560, 1559, 1557, 1556],
    [1607, 1607, 1606, 1606, 1606], [1655, 1655, 1654, 1655, 1658],
    [1704, 1704, 1703, 1704, 1706], [1753, 1753, 1753, 1754, 1759],
]
# Rendered crown centres. Sample halfway across each interval.
ROLLS = [
    [1392, 1385, 1374, 1364, 1349], [1432, 1427, 1420, 1411, 1401],
    [1473, 1469, 1465, 1459, 1454], [1514, 1512, 1510, 1506, 1505],
    [1555, 1555, 1555, 1554, 1558], [1596, 1598, 1600, 1602, 1609],
    [1637, 1640, 1646, 1651, 1661], [1678, 1683, 1693, 1700, 1714],
    [1720, 1727, 1740, 1750, 1766],
]


def interpolate(knots, xs, y):
    for i, (a, b) in enumerate(zip(knots, knots[1:])):
        if y <= b:
            return xs[i] + (xs[i+1] - xs[i]) * (y - a) / (b - a)
    raise ValueError('Track leaves registered part of the roof')


def axis(j, y, photo):
    if photo:
        row = y + 2188
        x = interpolate([2790, 2812, 2836, 2870, 2904], GROOVES[j], row)
        return round(x + (row - 2880) * (-.86 + (x - 1040)*.0019) - 24)

    def roll(i):
        return round(interpolate([602, 626, 660, 681, 710 - .9*(i+2)], ROLLS[i], y))

    return round((roll(j) + roll(j+1)) / 2)


def residual(values, sigma=3.8):
    # Remove the low-frequency slope of illumination along each strip.
    n = round(4*sigma)
    weights = [exp(-.5*(i/sigma)**2) for i in range(-n, n+1)]
    total = sum(weights)
    u = values[:n][::-1] + values + values[-n:][::-1]
    return [v - sum(w*x for w, x in zip(weights, u[i:])) / total for i, v in enumerate(values)]


def trace(pixels, j, photo, dx):
    levels = []
    for y in range(623, 702):
        x = axis(j, y, photo) + dx
        levels.append(median(pixels[x+d, y] for d in range(-3, 4)))
    h = residual(levels)
    ordered = sorted(h)

    def quantile(f):
        t = f*(len(h)-1)
        k = floor(t)
        return ordered[k] + (ordered[k+1] - ordered[k])*(t-k)

    # Estimate the visible spacing independently of the contrast test.
    # The 4..9 px lag range covers the apparent pitch in this crop.
    def correlation(k):
        a, b = h[:-k], h[k:]
        norm = (sum(x*x for x in a) * sum(x*x for x in b))**.5
        return sum(x*y for x, y in zip(a, b)) / max(norm, 1e-8)

    peak = max(range(4, 10), key=correlation)
    return (quantile(.90) - quantile(.10)) / max(1, median(levels)), peak


def sample(filename, photo):
    with Image.open(filename) as im:
        if im.size != (3048, 1280):
            raise ValueError('Re-register the north grooves after changing the camera')
        gray = im.convert('L')
    rows = []
    for dx in (-2, 0, 2):
        traces = [trace(gray.load(), j, photo, dx) for j in range(8)]
        contrast, spacing = map(median, zip(*traces))
        print(f'{filename.name} dx {dx:+} contrast {contrast:.3f} lag {spacing:g} px')
        rows.append((contrast, spacing))
    return rows


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('models', nargs='?', type=Path, default=PLATES)
    args = parser.parse_args()
    ref = sample(PLATES/'no0-real.webp', True)
    test = sample(args.models/'no0-model.webp', False)
    (target, lag), (actual, pitch) = ref[1], test[1]
    if not .74*target < actual < 1.35*target or abs(pitch - lag) > 1.5:
        raise SystemExit('Check the height, shading and exposure of the north laps')


if __name__ == '__main__':
    main()
