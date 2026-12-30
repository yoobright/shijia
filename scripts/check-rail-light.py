"""Compare the panel area under the lip to exposed wood in the same image.

python scripts/check-rail-light.py [directory-of-model-plates]
Uses Pillow. Locked coordinates in the original web plates, independent for
photograph and model. Returns a diagnostic, not a material reflectance or score.
"""

from argparse import ArgumentParser
from pathlib import Path
from statistics import median

from PIL import Image

PLATES = Path(__file__).resolve().parents[1] / 'assets/plates'
# left, right, then top at strip centre, projected panel depth, dY/dX
# Keep the tilted lines in the southwest view. A level scan there would
# cross both the moulding and the plank.
FACES = {
    'ea1': (742, 892, (139.8, 44, .017), (122.55, 40, .0099)),
    'ne1': (817, 970, (161.0, 46, .002), (120.47, 43, .010)),
    'we1': (743, 842, (134.1, 43, -.020), (95.06, 41, -.0035)),
    'e5': (410, 643, (564.0, 68, 0), (550.73, 67, .0051)),
    'railphoto': (615, 886, (334.2, 177, -.060), (324.78, 164, -.0542)),
}


def contrast(file, left, right, line):
    top, depth, slope = line
    with Image.open(file) as image:
        assert right <= image.width and top + depth <= image.height
        gray = image.convert('RGB').convert('L', (.2126, .7152, .0722, 0))
    light = gray.load()
    cx = .5 * (left + right)

    def sample(a, b, delta):
        return median(median(light[x, round(top + delta + dy + slope * (x - cx))]
                             for x in range(left, right))
                      for dy in range(round(depth * a), round(depth * b)))

    return median(sample(.10, .20, delta) / max(1, sample(.67, .80, delta))
                  for delta in (-1, 0, 1))


def main():
    parser = ArgumentParser(description=__doc__)
    parser.add_argument('folder', nargs='?', default=PLATES, type=Path)
    args = parser.parse_args()
    print('view          photo   model    delta')
    for view, (left, right, photo, model) in FACES.items():
        measured = contrast(PLATES / f'{view}-real.webp', left, right, photo)
        rendered = contrast(args.folder / f'{view}-model.webp', left, right, model)
        print(f'{view:<12} {measured:6.3f}  {rendered:6.3f}  {rendered-measured:+7.3f}')


if __name__ == '__main__':
    main()
