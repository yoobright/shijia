"""Check the photographic comparison as shipped, including WebP compression.

Requires Pillow. All comparisons are within one picture. A tall grey patch
or a hard stripe in place of flaking paint cannot pass on colour alone.
"""
import argparse
from math import log
from pathlib import Path
from statistics import median
from PIL import Image

PLATES = Path(__file__).resolve().parents[1] / 'assets' / 'plates'
# Independent top and bottom picks, in native image coordinates. C3 and
# E3 view the same span. B3 is the other side of the hanging sign.
BEAMS = {
    'c3': ([1052, 1086, 1120, 1154], ([694, 690, 686, 682], [746, 742, 738, 734]),
                                      ([716, 712, 706, 702], [762, 756, 752, 748])),
    'e3': ([891, 917, 943, 969], ([824, 832, 839, 846], [865, 871, 879, 885]),
                                  ([833, 839, 844, 850], [867, 873, 879, 885])),
    'b3': ([500, 540, 580, 620], ([786, 783, 779, 775], [839, 836, 833, 830]),
                                  ([785, 782, 779, 776], [836, 834, 831, 828])),
}


def load(folder, key, model):
    suffix = 'model' if model else 'real'
    with Image.open(folder / f'{key}-{suffix}.webp') as source:
        rgb = source.convert('RGB')
    pixels = rgb.load()

    def y(x, row):
        r, g, b = pixels[x, row]
        return .2126 * r + .7152 * g + .0722 * b

    return y, pixels


def profile(source, xs, bounds):
    y, pixels = source
    rg = []
    # Exclude the overhanging plate and shadow from both samples.
    top, bottom = bounds
    offsets = []
    for shift in (-2, 0, 2):
        deltas = []
        for x, a, b in zip(xs, top, bottom):
            def band(lo, hi):
                start = round(a + lo * (b - a)) + shift
                stop = round(a + hi * (b - a)) + shift
                if shift == 0:
                    def channel(c):
                        return median(pixels[i, j][c] for i in range(x - 5, x + 6)
                                      for j in range(start, stop))
                    rg.append(log((channel(0) + 1) / (channel(1) + 1)))
                return median(y(i, j) for i in range(x - 5, x + 6) for j in range(start, stop))
            deltas.append(band(.29, .49) - band(.68, .86))
        offsets.append(median(deltas))
    # Scan every column too. A discontinuity can sit between the two bands.
    drops = []
    for i, (start, stop) in enumerate(zip(xs, xs[1:])):
        for x in range(start, stop + int(stop == xs[-1])):
            t = (x - start) / (stop - start)
            a, b = [col[i] * (1 - t) + col[i + 1] * t for col in bounds]
            rows = range(round(a + .42 * (b - a)), round(a + .78 * (b - a)))
            line = [y(x, j) for j in rows]
            drops.append(max(u - v for u, v in zip(line, line[1:])))
    return offsets, median(drops), median(a - b for a, b in zip(rg[::2], rg[1::2]))


def porch(source, model):
    y, _ = source
    # Adjacent light ground, narrow plate and broad timber under the same eave.
    windows = ([(1102, 844, 1221, 883), (1056, 911, 1486, 924), (1056, 943, 1486, 968)]
               if model else
               [(1093, 848, 1212, 887), (1051, 918, 1481, 931), (1051, 944, 1481, 969)])
    return [median(y(x, i) for x in range(l, r) for i in range(a, b))
            for l, a, r, b in windows]


def check(folder):
    for key, (xs, real, model) in BEAMS.items():
        ref, slope, rg_ref = profile(load(PLATES, key, False), xs, real)
        out, fall, rg = profile(load(folder, key, True), xs, model)
        print(key, 'upper - lower', round(ref[1], 1), [round(v, 1) for v in out],
              'median sharpest step', round(slope, 1), round(fall, 1),
              'log(R/G) upper - lower', round(rg_ref, 3), round(rg, 3))
        assert min(out) > 5 and abs(out[1] - ref[1]) < 14, (key, 'worn top band')
        assert rg < -.02 and abs(rg - rg_ref) < .10, (key, 'worn top too red')
        assert fall < max(18, slope * 1.35), (key, 'hard boundary through timber')
    real = porch(load(PLATES, 'ea0', False), False)
    model = porch(load(folder, 'ea0', True), True)
    print('east porch, ground / plate / beam', list(map(round, real)), list(map(round, model)))
    assert model[0] > model[2] > model[1] + 6
    assert abs((model[0] - model[1]) - (real[0] - real[1])) < 25


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--plates', type=Path, default=PLATES)
    check(parser.parse_args().plates)
