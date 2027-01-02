"""Check the same occluded timbers and nearby rails at two crop scales."""
from functools import lru_cache
from pathlib import Path
import sys

from PIL import Image, ImageStat

PLATES = Path(__file__).resolve().parents[1] / 'assets' / 'plates'

# Yumeto 13, 15. Each pair uses a single exposure. Coordinates are
# rectangles in the left and right plate after registration, not two
# independently chosen points with a similar brightness. Rail controls
# prevent a change to the entire exposure from masking shadow leaks.
WINDOWS = [
    ('ea1', 'e1', (232, 30, 320, 97), (649, 78, 722, 133),
     (318, 145, 402, 209), (721, 173, 791, 227)),
    ('no1', 'north', (1940, 75, 2092, 128), (864, 674, 918, 693),
     (1724, 174, 1797, 233), (789, 709, 814, 729)),
    ('no2', 'north', (1398, 45, 1452, 116), (742, 389, 761, 414),
     (1284, 174, 1338, 240), (702, 435, 721, 458)),
]


@lru_cache()
def luma(path):
    with Image.open(path) as source:
        return source.convert('L')


def check(models):
    for near, wide, t1, t2, r1, r2 in WINDOWS:
        for folder, layer in ((PLATES, 'real'), (models, 'model')):
            a, b = [luma(folder / f'{k}-{layer}.webp') for k in (near, wide)]
            if (a.size, b.size) != tuple(luma(PLATES / f'{k}-real.webp').size for k in (near, wide)):
                raise ValueError(f'{near} {wide} changed registration')
            back, rail = ([ImageStat.Stat(m.crop(rect)).median[0]
                           for m, rect in ((a, u), (b, v))] for u, v in ((t1, t2), (r1, r2)))
            print(f'{near} / {wide} {layer:5s}  sheltered {back}  rail {rail}')
            # Allow resampling of small recesses, but not a reversal of
            # the front/back order or a large luma jump across frames.
            if abs(back[0] - back[1]) > 14 or abs(rail[0] - rail[1]) > 12 or min(
                    front - rear for front, rear in zip(rail, back)) < 2:
                raise SystemExit(f'Recheck shadow coverage on {near} and {wide}')


if __name__ == '__main__':
    check(Path(sys.argv[1]) if len(sys.argv) > 1 else PLATES)
