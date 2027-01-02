"""Test the recessed teeth between flying rafters against both their neighbours.

Coordinates are in the original plates. In each photograph x,y is the middle
gap of a seven-gap group and slope is image rise per pixel. The individual
model centres are registered from the tooth faces, with no search for minima.
Measure relative diffuse light in the same exposure. Do not treat these
display values as reflectance, or include a circular rafter head below them.
"""

from pathlib import Path
from statistics import mean, median
import sys

from PIL import Image

PLATES = Path(__file__).resolve().parents[1] / 'assets/plates'
# Photo x, y, pitch, slope. Model pitch, then centres from left to right.
ROWS = {
    'ea3': ((601.5, 314, 24, .03), 24,
            [(538,317), (562,318), (586,318), (608,319), (632,320), (656,320), (679,321)]),
    'se3': ((623, 324, 24, 0), 24.5,
            [(541,331), (565,331), (590,331), (614,330), (637,330), (662,330), (687,329)]),
    'we3': ((590, 314, 23.5, 0), 23,
            [(528,319), (552,319), (574,318), (598,318), (620,318), (643,318), (666,318)]),
    'no3': ((678, 356, 26.6, -.065), 27,
            [(582,361), (609,360), (634,359), (661,358), (688,358), (714,356), (740,355), (767,355)]),
    'ea4': ((503.5, 269, 20.3, .03), 21,
            [(433,270), (453,271), (474,272), (495,272), (515,273), (536,274), (557,274), (577,275)]),
    'se4': ((513, 270, 20, .018), 21,
            [(457,270), (478,270), (499,270), (519,270), (540,270), (561,270)]),
    'we4': ((484.5, 261, 19, 0), 20,
            [(438,266), (458,266), (478,266), (499,266), (518,266), (539,266), (559,265)]),
    'no4': ((565, 293, 22.5, -.04), 23,
            [(481,299), (503,299), (527,298), (550,298), (573,297), (596,297), (619,296)]),
}


def ratio(img, seats, pitch):
    rgb = img.convert('RGB').load()

    def brightness(x, y):
        def sample(col, row):
            r, g, b = rgb[col, row]
            return .2126*r + .7152*g + .0722*b

        return median(sample(round(x)+i, round(y)+j)
                      for i in (-1, 0, 1) for j in (-1, 0, 1))

    def offset(dx, dy):
        def local(x, y):
            neighbours = [brightness(x+s*pitch/2, y) for s in (-1, 1)]
            return brightness(x, y)/max(1, mean(neighbours))

        return median(local(x+dx, y+dy) for x, y in seats)

    return median(offset(i,j) for i in (-1, 0, 1) for j in (-1, 0, 1))


def read(models):
    for k, ((x,y,p,s), pitch, centres) in ROWS.items():
        with Image.open(PLATES/f'{k}-real.webp') as a, Image.open(models/f'{k}-model.webp') as b:
            assert a.size == b.size
            row = [(x+i*p, y+i*p*s) for i in range(-3, 4)]
            yield k, ratio(a, row, p), ratio(b, centres, pitch)


def main(models):
    rows = list(read(models))
    for k, a, b in rows:
        print(f'{k}: tooth / flanking rafters {a:.3f} {b:.3f}')
    # A small average must not hide a bright bar on the shaded side
    # or a row of holes on the side facing the morning sun.
    for group in [('ea','se'), ('we','no')]:
        pairs = [(a,b) for k,a,b in rows if k[:2] in group]
        assert mean(abs(a-b) for a,b in pairs) < .15, group
        assert all(.40 < b < 1.04 for _,b in pairs), group


if __name__ == '__main__':
    main(Path(sys.argv[1]) if len(sys.argv) > 1 else PLATES)
