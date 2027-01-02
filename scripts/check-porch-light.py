"""Registered A/B test for the two directions of grazing light on the north porch.

The witnesses look along the same nine runs, at different dates and angles.
Each sample is an in-frame difference in display luma, never a diffuse colour.
Use --originals with the full, unscaled photographs to reproduce the readings.
"""

from argparse import ArgumentParser
from pathlib import Path
from statistics import median

from PIL import Image, ImageOps

PLATES = Path(__file__).resolve().parents[1] / "assets" / "plates"

# Runs 20..28 counted from the NE hip. Reproject the *visible* chords if
# a camera changes. Each strip records rear x, y, width and front x, y,
# width in pixels. Centre and width in the oblique view account for the
# neighbouring barrel cutting off the left shoulder. See docs/porch-light.md.
SHOULDERS = {
    "no0": ((3048, 1280), 0.21, (-29.127, -18.633, -28.674, -23.16, -25.252, -20.246, -16.726, -17.71, -10.666), (
        (1399.207, 585.740, 27.622, 1394.641, 603.952, 28.480),
        (1438.635, 584.786, 27.237, 1435.290, 602.970, 28.083),
        (1477.852, 583.830, 27.289, 1475.722, 601.988, 28.138),
        (1517.076, 582.875, 27.342, 1516.163, 601.006, 28.192),
        (1556.309, 581.919, 27.395, 1556.612, 600.023, 28.246),
        (1595.549, 580.963, 27.448, 1597.070, 599.040, 28.301),
        (1634.798, 580.007, 27.501, 1637.536, 598.057, 28.356),
        (1674.054, 579.051, 27.554, 1678.010, 597.074, 28.411),
        (1713.440, 578.094, 27.852, 1718.619, 596.090, 28.718),
    )),
    "side": ((1152, 2048), 0.178, (32.873, 31.347, 29.271, 31.438, 34.4, 27.314, 28.543, 26.757, 36.455), (
        (649.939, 1352.445, 11.948, 659.644, 1361.235, 12.263),
        (663.125, 1353.165, 12.015, 673.154, 1361.954, 12.331),
        (676.254, 1353.882, 12.082, 686.605, 1362.670, 12.399),
        (689.334, 1354.596, 12.160, 700.004, 1363.383, 12.479),
        (702.377, 1355.307, 12.277, 713.363, 1364.093, 12.598),
        (715.365, 1356.015, 12.391, 726.665, 1364.800, 12.714),
        (728.297, 1356.720, 12.504, 739.908, 1365.504, 12.830),
        (741.175, 1357.422, 12.615, 753.094, 1366.204, 12.943),
        (753.998, 1358.120, 12.725, 766.222, 1366.902, 13.055),
    )),
}


def sample(pixels, x, y):
    i, j = int(x), int(y)
    u, v = x - i, y - j
    return ((1 - v) * ((1 - u) * pixels[i, j] + u * pixels[i + 1, j])
            + v * ((1 - u) * pixels[i, j + 1] + u * pixels[i + 1, j + 1]))


def difference(pixels, project, steps):
    def wing(sign):
        return median(sample(pixels, *project(i / (steps - 1), sign, dx))
                      for i in range(steps) for dx in range(-2, 3))

    return wing(1) - wing(-1)


def rendered(image, offset, station):
    x, y, w, u, v, span = station

    def project(t, sign, dx):
        shoulder = (offset * sign + .026 * dx) * (w + t * (span - w))
        return x + t * (u - x) + shoulder - .5, y + t * (v - y) - .5

    return difference(image.load(), project, 21)


# Image-space guides from the two originals. Use the first two bracketing
# troughs for the elevation, the visible shoulder for the oblique. The shear
# follows the changing perspective across a slope, independently of the mesh.
FRONT = [(1370, 1364), (1416, 1413), (1464, 1462), (1514, 1512), (1563, 1561),
         (1611, 1607), (1658, 1655), (1707, 1704), (1755, 1753), (1803, 1803)]
# In #22 the cap at (1188, 4041) is the hip, (1248, 4051) is N1.
# Follow the shoulder back from the die at (2207, 4172) for N20.
OBLIQUE = [(2237, 2286, 2334, 2383, 2431, 2473, 2521, 2565, 2609),
           (2234, 2282, 2330, 2379, 2425, 2466, 2511, 2556, 2602),
           (2231, 2278, 2322, 2368, 2414, 2455, 2500, 2547, 2590),
           (2228, 2272, 2318, 2365, 2406, 2446, 2493, 2538, 2586)]


def original(image, key, n):
    def project(t, sign, dx):
        q, d = .08 + .12 * t, 7 * sign + dx
        if key == 'no0':
            y = 2762 + q * 117
            a = max(0, (y - 2772) / 18)
            x = d + sum(l + a * (r - l) for l, r in FRONT[n:n+2]) / 2
            return x + (y - 2880) * (-.86 + (x - 1040) * .0019), y
        lo = (3954, 3956, 3957, 3958, 3960, 3961, 3963, 3965, 3967)[n]
        hi = (4154, 4155, 4156, 4158, 4159, 4160, 4161, 4162, 4163)[n]
        y = lo + q * (hi - lo) - .33 * d
        i = int(y >= 3980) + int(y >= 4000)
        a = (y - (3970, 3980, 4000)[i]) / (10 if i == 0 else 20)
        x = OBLIQUE[i][n] * (1 - a) + OBLIQUE[i + 1][n] * a - 14 + d
        return x + (y - 4160) * (.87 + (x - 1650) * .00122), y

    return difference(image.load(), project, 50)


def main():
    parser = ArgumentParser()
    parser.add_argument('models', nargs='?', type=Path, default=PLATES)
    parser.add_argument('--originals', type=Path, nargs=2, metavar=('MORNING', 'AFTERNOON'))
    args = parser.parse_args()
    failed = []
    for i, (key, (size, offset, ref, rows)) in enumerate(SHOULDERS.items()):
        if args.originals:
            with Image.open(args.originals[i]) as source:
                photo = ImageOps.exif_transpose(source).convert('RGB').convert('L')
            check = [original(photo, key, j) for j in range(9)]
            if max(abs(a - b) for a, b in zip(check, ref)) > .1:
                raise ValueError(f'{key}: check original dimensions and orientation {check}')
        with Image.open(args.models / f'{key}-model.webp') as image:
            if image.size != size:
                raise ValueError(f'{key}: re-register the visible shoulders')
            gray = image.convert('L')
        points = [rendered(gray, offset, row) for row in rows]
        matches = sum(a * b > 0 for a, b in zip(ref, points))
        target, measured = median(ref), median(points)
        print(f'{key} right minus left (8-bit luma) photo {target:+.2f} model {measured:+.2f} direction {matches}/9')
        # A shift of a few photo pixels can lose an individual shoulder.
        # Keep the sign across the slope, and reject flat or blown contrast.
        if matches < 8 or not .65 <= measured / target <= 1.35:
            failed.append(key)
    if failed:
        raise SystemExit('Recheck light direction and exposure on ' + ', '.join(failed))


if __name__ == '__main__':
    main()
