"""Plate-level checks for all five upper roofs. No date or albedo is inferred.

The DJI plate has low evening sidelight. Keep the other two faces separate
from the nearly front-facing southwest, because their incident angles differ.
The long-lens south plate tests lap relief, not the evening contrast.
"""
import argparse
from pathlib import Path
from statistics import mean, median
from PIL import Image, ImageFilter

# 4.5 m central runs projected into the 1440 x 1980 air plate. PIL orders
# a quadrilateral down the left edge, then up the right edge. All sample
# centres stay clear of the terminals and the mortar beside a hip.
FACES = {
    'S': [
        (958,1486,929,1465,1000,1447,1028,1468), (941,1246,912,1226,984,1215,1012,1235),
        (925,1008,904,993,976,989,996,1004), (911,783,890,769,962,771,982,785),
        (899,580,854,558,926,566,971,588)],
    'SW': [
        (664,1501,662,1477,785,1477,788,1502), (665,1254,663,1232,785,1232,788,1255),
        (666,1010,665,994,786,995,789,1011), (667,780,666,766,787,767,789,781),
        (668,574,665,553,785,554,790,575)],
    'W': [
        (401,1467,427,1446,510,1464,483,1485), (419,1232,445,1213,528,1224,502,1244),
        (438,1000,456,986,540,991,521,1005), (454,780,473,766,556,766,537,780),
        (468,583,508,561,592,555,551,577)]}


def contrast(plate, quad):
    # Use robust row contrast so unknown gain and broad vertical shade
    # are not confused with the separation of a roll from its channel.
    patch = plate.transform((124, 24), Image.Transform.QUAD, quad, Image.Resampling.BILINEAR)
    p = patch.load()
    values = []
    for y in range(24):
        row = sorted(p[x, y] for x in range(124))
        for j in (12, 18):
            a, b = row[j], row[-1-j]
            values.append((b-a)/max(1, b+a))
    return median(values)


def relief(plate):
    # Use whole strips, not preselected grooves. This still works when
    # the number and phase of rolls on a particular face are changed.
    p = plate.load()
    for top in (365, 495):
        texture = []
        for x in range(821, 1136, 3):
            y = [p[x, t] for t in range(top-8, top+108)]
            local = sorted(y[j]-sum(y[j-8:j+9])/17 for j in range(8,108))
            texture.append((local[89]-local[10])/max(1, median(y)))
        yield sorted(texture)[78]


# South face on source 47. Measure six channels down the runoff, plus
# both of their flanks. y=310 and 621 are the ends of each fitted axis.
# Keep the independent photo coordinates even with the camera re-fitted.
PAN_TRACKS = (
    ((918,962,1005,1047,1092,1136), (919,962,1007,1051,1095,1141)),
    ((920,963,1005,1048,1090,1133), (916,961,1005,1050,1094,1139)),
)


def profile(plate, axes, y0, y1):
    pix = plate.load()
    bands = []
    for offset in (-10, -5, 0, 5, 10):
        channels = []
        for u, v in zip(*axes):
            samples = []
            for y in range(y0-9, y1+10):
                x = round(u+(v-u)*(y-310)/311) + offset
                samples.append(median(pix[x+i, y] for i in range(-2, 3)))
            residual = sorted(samples[j] - sum(samples[j-9:j+10])/19
                              for j in range(9, len(samples)-9))
            tail = round(.1*(len(residual)-1))
            channels.append((residual[-1-tail]-residual[tail])/max(1, median(samples[9:-9])))
        bands.append(median(channels))
    return bands


def check(air, roofseat):
    errors = []
    if any(img.size != (1440,1980) for img in air) or any(img.size != (2000,896) for img in roofseat):
        raise ValueError('Use uncropped air and roofseat plates')
    for sigma in (0, .7):
        images = [img.filter(ImageFilter.GaussianBlur(sigma)) if sigma else img for img in air]
        for face, quads in FACES.items():
            c = [[contrast(img,q) for q in quads] for img in images]
            gap = [abs(a-b) for a,b in zip(*c)]
            print(face, sigma, 'photo / model', *[' '.join('%.3f'%n for n in v) for v in c])
            if mean(gap) > .070 or max(gap) > .125:
                errors.append(f'{face} contrast drift at {sigma} px')
            if face == 'SW':
                for i, (a,b) in enumerate(zip(*c),1):
                    if not .68*a < b < 1.37*a:
                        errors.append(f'{face}{i} weak or exaggerated channel at {sigma} px')
    for n, (photo,model) in enumerate(zip(*map(relief,roofseat)),1):
        print('roofseat',n,'relief %.3f / %.3f'%(photo,model))
        if not .30*photo < model < 1.70*photo:
            errors.append(f'Lost or exaggerated lap detail in south strip {n}')
    for top, bottom in ((360,467),(494,602)):
        a,b = (profile(im,axes,top,bottom) for im,axes in zip(roofseat,PAN_TRACKS))
        print('roofseat',top,bottom,'pan / model',*(round(x,3) for x in a+b))
        # A flat ribbon across the trough, or a groove with every step
        # smoothed away, can still pass the whole-strip statistic.
        if not .64*a[2] < b[2] < 1.37*a[2] or mean(abs(x-y) for x,y in zip(a,b)) > .132:
            errors.append(f'South pan profile outside tolerance at {top}')
        if mean(b[1:4]) < 1.43*mean((b[0],b[4])):
            errors.append(f'Laps cross both bedded flanks at {top}')
    if errors:
        raise SystemExit('\n'.join(errors))


if __name__=='__main__':
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('--plates',type=Path,default=Path(__file__).resolve().parents[1]/'assets/plates')
    p.add_argument('--air-model',type=Path)
    p.add_argument('--roofseat-model',type=Path)
    a = p.parse_args()
    def pair(name, override):
        return [Image.open(path).convert('L') for path in
                (a.plates/f'{name}-real.webp', override or a.plates/f'{name}-model.webp')]
    check(pair('air',a.air_model),pair('roofseat',a.roofseat_model))
