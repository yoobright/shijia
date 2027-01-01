"""Observed positions, and a second check on the WebP pixels shipped to the reader."""
import csv
import re
import sys
from pathlib import Path
from statistics import median

from PIL import Image

root = Path(__file__).resolve().parent
plates = Path(sys.argv[1]) if len(sys.argv) > 1 else root.parent / 'assets/plates'


def parse_map():
    # Reject a mirrored octant or filling in the unknown sites. Read the
    # actual shader table, not a second copy of its position constants.
    source = (root.parent / 'src/wood-pigments.js').read_text()
    data = source.split('vec4 marks[16]')[1].split(');')[0]
    cells = re.findall(r'vec4\(([^)]+)\)', data)
    assert len(cells) == 16
    result = set()
    for i, row in enumerate(cells):
        v = list(map(float, row.split(',')))
        if len(v) == 1:
            v = v * 4
        assert len(v) == 4
        prefix = ('0' if i < 8 else '3') + 'S SE E NE N NW W SW'.split()[i % 8]
        for side, x, weight in [('L', *v[:2]), ('R', *v[2:])]:
            if not x:
                assert not weight
                continue
            assert 0 < weight <= 1 and (4.5 < x < 5.3 if i < 8 else 2.9 < x < 3.3)
            result.add(prefix + side)
    return result


def observations():
    with (root / 'plate-observations.csv').open(encoding='utf-8') as f:
        rows = [r for r in csv.DictReader(f) if r['read'] == 'A']
    assert parse_map() == {r['location'] for r in rows}
    for level, count, u, w in [('0', 11, .324, .025), ('3', 13, .507, .039)]:
        group = [r for r in rows if r['location'].startswith(level)]
        assert len({r['location'] for r in group}) == count
        ratios, widths = [], []
        for r in group:
            if not (r['xCorner'] and r['xInner']):
                continue
            x0 = float(r['xCorner'])
            length = float(r['xInner']) - x0
            ratios.append((float(r['x']) - x0) / length)
            if r['w']:
                widths.append(float(r['w']) / abs(length))
        assert abs(median(ratios) - u) < .002 and abs(median(widths) - w) < .002
        print('course', level, count, 'locations, position', round(median(ratios), 3),
              'width', round(median(widths), 3))


# Ordered samples: top, bottom, left, right and the two flanks of
# unmarked wood. These are projections in the published model views.
# Oblique sites where the full mark spans too few pixels are excluded.
# The five calibrated porch views use the same sample centres
# transferred through the mark plane (15.088 m from the tower axis).
# The source locations, comparison strips and thresholds stay fixed.
windows = {
    'e0': [
        ((344,732),(344,745),(338,740),(350,738),(329,741),(359,736)),
        ((986,737),(987,750),(980,742),(993,744),(971,741),(1002,746)),
    ],
    'se0': [
        ((684,966),(684,975),(680,971),(688,971),(673,971),(695,971)),
        ((2114,954),(2115,963),(2110,959),(2119,959),(2104,959),(2125,959)),
    ],
    'ea0': [
        ((628,912),(627,920),(624,916),(632,916),(619,916),(638,916)),
        ((1998,924),(1998,933),(1994,928),(2002,928),(1988,928),(2008,928)),
    ],
    'ne0': [
        ((661,929),(660,937),(656,933),(665,933),(650,933),(671,933)),
        ((2023,947),(2024,956),(2020,951),(2028,952),(2013,951),(2034,952)),
    ],
    'no0': [
        ((788,1054),(787,1064),(783,1060),(793,1059),(776,1060),(800,1059)),
        ((2363,1020),(2365,1030),(2359,1025),(2369,1025),(2352,1025),(2376,1025)),
    ],
    'we0': [
        ((591,863),(591,871),(588,867),(595,867),(582,867),(600,867)),
        ((1902,870),(1903,878),(1899,874),(1907,874),(1893,874),(1912,874)),
    ],
    'c3': [
        ((1091,689),(1090,697),(1087,693),(1094,692),(1081,694),(1100,691)),
    ],
    'b3': [
        ((573,760),(573,769),(569,765),(578,764),(563,765),(584,763)),
        ((956,769),(956,778),(952,773),(960,774),(946,772),(965,775)),
    ],
}


def light(r, g, b):
    return .2126 * r + .7152 * g + .0722 * b


def sample(im, x, y):
    return median(light(*im.getpixel((x+i, y+j))) for i in (-1, 0, 1) for j in (-1, 0, 1))


def marks():
    for k, cases in windows.items():
        im = Image.open(plates / (k + '-model.webp')).convert('RGB')
        for item, points in enumerate(cases):
            t, b, l, r, a, z = [sample(im, *p) for p in points]
            contrast = (t + b - l - r) / (a + z)
            assert .17 < contrast < 1.45, (k, item, contrast)
            if k == 'ea0' and item == 1:
                # The two faded light strokes are visible against wood
                # in three views. The sides are not solid black.
                assert (t+b)/(a+z) > 1.25 and (l+r)/(a+z) > .64
            print(k, item, round(contrast, 3))


def tone(im, x, y, width, height):
    rgb = im.load()
    pixels = [rgb[i, j] for i in range(x, x+width) for j in range(y, y+height)]
    return (median(light(*p) for p in pixels), median(r-g for r, g, b in pixels),
            median(b-g for r, g, b in pixels))


def plaques():
    # Compare the same timber by the two projecting ears and across the
    # upper edge, not against an absolute RGB target from a photograph.
    with Image.open(plates / 'e5-model.webp') as src:
        im = src.convert('RGB')
        ref = tone(im, 656, 108, 98, 18)
        for x in (599, 801):
            a = tone(im, x, 104, 19, 15)
            print('ear', x, round(a[0]-ref[0], 1), a[1]-ref[1])
            assert -31 < a[0]-ref[0] < -3 and abs(a[1]-ref[1]) < 9

    # The post under each hook should not read as a bright red block.
    for k, feet, w, h, step in [
        ('se0', [(704, 966), (839, 966)], 5, 5, 11),
        ('e0', [(1017, 741), (1212, 774)], 9, 7, 18),
    ]:
        with Image.open(plates / (k + '-model.webp')) as src:
            im = src.convert('RGB')
            for x, y in feet:
                a, b, c = [tone(im, x-w//2+dx, y-h//2, w, h)[1] for dx in (0, -step, step)]
                print(k, 'foot', x, a-(b+c)/2)
                assert abs(a-(b+c)/2) < 13
            if k == 'e0':
                blue = tone(im, 1100, 688, 48, 15)[2]
                print(k, 'blue', blue)
                assert blue > 15


if __name__ == '__main__':
    observations()
    marks()
    plaques()
