"""Bake the eave and corner seal PBR atlas (metres in GLB, millimetres here).

Usage: python scripts/bake-seal.py <Zhangzhugang 12-54-46.jpg> <ScareCriterion12 (6).jpg> <Zhangzhugang 13-10-29.jpg> <folder>
Only the unscaled, unrotated source photographs match the coordinates below.
Attribution, source links and CC BY-SA 4.0 adaptation terms in THIRD_PARTY_NOTICES.txt.
Dependencies: numpy, scipy and Pillow.
"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image
from scipy.interpolate import CubicSpline
from scipy.ndimage import gaussian_filter as blur, map_coordinates

# x and y point right and DOWN in glTF UV space. Radius one is the outer arris.
N = 256
axis = (np.arange(N) + .5 - N / 2) / (.46 * N)
x, y = np.meshgrid(axis, axis)
r = np.hypot(x, y)


def smooth(v):
    v = np.clip(v, 0, 1)
    return v * v * (3 - 2 * v)


def stroke(path):
    # Swept rounded strokes of varying width. Endpoints are not mirrored
    # across the centre where a trace is visibly incomplete.
    path = np.array(path)
    s = np.r_[0., np.cumsum(np.linalg.norm(np.diff(path[:, :2], axis=0), axis=1))]
    field = np.zeros_like(x)
    for u, v, width in CubicSpline(s, path)(np.linspace(0, s[-1], int(s[-1] * 145) + 3)):
        i, j = ((np.array([v, u]) * .46 + .5) * N).astype(int)
        region = np.s_[i-23:i+24, j-23:j+24]
        d = ((x[region]-u)**2 + (y[region]-v)**2) / width**2
        field[region] = np.maximum(field[region], np.exp(-.97 * d))
    return field


def lines(kind):
    # Two distinguishable families on ordinary faces. These splines
    # describe raised clay, not the darkness of a photographic shadow.
    if kind == 0:
        # 12-54-46 SE2 nos. 7, 8, 15 and 16, checked against (6) 29–33.
        # The two returns turn back inside their own outline. The narrow
        # gap under each terminal and the common diagonal are important:
        # separate parallel waves do not produce this silhouette.
        top = [
            (-.338,-.456,.038),(-.242,-.450,.046),(-.116,-.479,.052),
            (.065,-.494,.052),(.144,-.435,.045),(.145,-.344,.044)]
        tab = [
            (-.414,-.174,.048),(-.306,-.311,.064),(-.14,-.278,.071),
            (.037,-.251,.072),(.193,-.253,.071),(.259,-.294,.072),
            (.290,-.402,.076),(.373,-.366,.046)]
        bar = [
            (-.547,.096,.039),(-.421,.045,.068),(-.227,.002,.084),(-.057,-.026,.086),
            (.124,-.02,.090),(.306,-.019,.079),(.419,-.046,.065),(.458,-.128,.042)]
        spur = [
            (-.417,-.155,.044),(-.328,-.082,.057),(-.19,-.042,.051)]
        bend = [
            (.13,-.015,.073),(.234,.079,.072),(.332,.143,.068),(.370,.224,.039)]
        loop = [
            (.198,.158,.039),(.06,.193,.067),(-.109,.185,.063),(-.272,.213,.072),
            (-.311,.297,.079),(-.233,.404,.092),(-.059,.448,.094),
            (.129,.409,.092),(.268,.321,.079),(.321,.230,.048)]
        paths = [top,tab,bar,spur,bend,loop]
    elif kind == 2:
        paths = [
            [(-.45,-.25,.07),(-.37,-.44,.089),(-.16,-.5,.10),(.03,-.43,.06)],
            [(-.49,-.17,.05),(-.33,-.09,.096),(-.03,-.21,.11),(.2,-.29,.11),(.43,-.2,.063)],
            [(-.47,.05,.06),(-.18,.10,.117),(.13,.022,.1),(.42,.068,.097),(.55,-.08,.043)],
            [(-.51,.24,.05),(-.28,.31,.08),(-.02,.24,.09),(.23,.28,.081),(.46,.22,.04)],
            [(-.32,.48,.05),(-.13,.44,.078),(.14,.47,.082),(.31,.38,.054)]]
    else:
        # (6), E2 nos. 1, 3 and 5. A broad sweep lies in front of the
        # upper group, with smaller relief below. No repeated rosettes
        # inside the rim. At worn stations the same profile is shallower.
        body = stroke([
            (-.591,-.141,.040),(-.536,.073,.082),(-.461,.210,.129),
            (-.287,.204,.153),(-.091,.112,.144),(.119,-.013,.128),
            (.265,-.113,.109),(.373,-.136,.085),(.486,-.049,.04)])
        head = [
            [(-.573,-.148,.042),(-.495,-.34,.076),(-.36,-.455,.084),
             (-.317,-.378,.095),(-.228,-.277,.073),(-.063,-.291,.055)],
            [(-.474,-.076,.035),(-.375,-.128,.095),(-.263,-.083,.074),(-.199,.047,.039)],
            [(-.223,-.182,.058),(-.101,-.108,.074),(.015,-.122,.086),
             (.097,-.229,.087),(.142,-.302,.091),(.21,-.263,.032)],
            [(-.201,-.507,.044),(-.05,-.494,.067),(.091,-.423,.088),
             (.251,-.423,.056),(.326,-.339,.033)],
            [(.319,-.259,.04),(.388,-.324,.075),(.496,-.20,.074),(.561,-.07,.038)]]
        foot = [
            [(-.449,.291,.038),(-.387,.395,.061),(-.208,.45,.089),(-.078,.412,.054)],
            [(-.194,.528,.028),(-.047,.547,.067),(.103,.507,.06),(.182,.516,.051)],
            [(-.142,.333,.04),(.045,.303,.06),(.174,.366,.066),(.28,.438,.034)],
            [(.051,.201,.027),(.194,.101,.047),(.371,.175,.062),(.453,.139,.039)],
            [(.336,.277,.037),(.432,.221,.070),(.534,.074,.072),(.524,-.033,.043)]]
        ridge = np.maximum.reduce([stroke(p) for p in head])
        base = np.maximum.reduce([stroke(p) for p in foot])
        # The broad central sweep is legible after the smaller marks
        # have begun to wear away. The lower two short ridges should
        # not read as a second parallel band.
        return np.maximum.reduce((1.46*body, .82*ridge, .65*base))
    return np.maximum.reduce([stroke(p) for p in paths])


def bake(kind, source, centre, u, v):
    # Register the photographed ellipses. Retain fine weathering and local
    # height residuals, removing directional light and the white background.
    sx = centre[0] + x*u[0] + y*v[0]
    sy = centre[1] + x*u[1] + y*v[1]
    sample = map_coordinates(source, [sy,sx], order=1)
    interior = smooth((.96-r)/.14)
    signal = blur(sample,.92)-blur(sample,5.2)
    signal = np.tanh(signal / np.std(signal[r<.75]) * .81) * interior
    if kind == 0:
        # Match the bead ring against another, less worn impression
        # from the south row. Remove broad illumination before combining.
        second = map_coordinates(source, [2424-2*x+30*y,1465+27*x-3*y], order=1)
        residual = blur(second,1.15)-blur(second,5.6)
        signal = .63*signal + .37*interior*np.tanh(residual/np.std(residual[r<.75]))
    rng = np.random.default_rng(74610+kind)

    def noise(s):
        f = blur(rng.normal(size=x.shape),s,mode='wrap')
        return f/f.std()

    fine, clay, flake, erosion = (noise(s) for s in (.68,11,1.63,5.2))
    age = smooth((erosion+.45*flake+.65*clay-.52)/2.3)
    pit = smooth((fine-.37*flake-1.33)/1.9)
    marks = lines(kind)
    rho = r+.005*flake+.008*erosion
    theta = np.arctan2(y,x)+.013*erosion
    angle = theta + .11*kind
    # Use the visible arc to estimate the bead repeat. Worn or obscured
    # stretches are approximations, particularly on the corner closure.
    step = 2*np.pi/(24 if kind==0 else 28)
    bead = np.exp(-((rho-.816)/.071)**2 - (((angle/step+.5)%1-.5)*step*.816/.069)**2)
    rim = np.exp(-((rho-.937)/.039)**2)+.91*np.exp(-((rho-.69)/.031)**2)
    bed = smooth((rho-.63)/.09)*smooth((1.01-rho)/.065)
    groove = np.exp(-((rho-.65)/.021)**2)
    trace = (6.8,6.,6.9,4.5)[kind]*marks + (4.4,3.85,1.55,2.8)[kind]*bead
    trace += rim*2.05 + 1.84*bed - .52*groove
    # The small intervals on the returned die are dark and triangular
    # in the (6) exposure. Separate a narrow pocket from the raised
    # lands that flank it. Where only a partial ring survives on the
    # coiled face, abrade the outer bead row in larger patches.
    socket = np.zeros_like(r)
    if kind == 0:
        s = np.abs((angle/step)%1-.5)*step*.816
        w = .030 + .039*smooth((rho-.754)/.118)
        socket = np.exp(-((rho-.816)/.074)**4 - (s/w)**2)
        trace += .42*bead + .57*bed - 3.24*socket
    elif kind in (1,3):
        trace -= (1.45 if kind==1 else 2.15)*bead*smooth((clay+.32*erosion+.96)/1.1)
        trace += .54*rim - .42*age*bed
    # Local variation in release and wear breaks up the bead row, without
    # engraving the same high-frequency photograph twice around the body.
    relief = trace*(1-.44*age) + .80*signal + .15*flake + .06*fine - .32*pit
    if kind != 2:
        crests = (1.62,1.64,0.,.36)[kind]*marks
        relief += crests + .80*bead - .47*signal - .07*flake
        relief += (.31*clay-.29*erosion)*smooth((.75-r)/.54)
    # Scale gradients by physical texel pitch. Use the same height profile
    # for broad cavity darkening and the view-dependent highlights.
    dy,dx = np.gradient(blur(relief,.73),84./(.46*N))
    normal = np.stack([-dx,-dy,np.ones_like(x)],axis=2)
    normal /= np.linalg.norm(normal,axis=2,keepdims=True)
    occlusion = np.clip(blur(relief,4.1)-relief,0,2.2)
    grey = 143+4.1*clay+4.2*flake+4*fine+6*signal+1.7*relief-17*occlusion-7*pit
    grey += (4.,-3.,1.,3.)[kind]-8*groove
    if kind != 2:
        # Hold the matrix near the clay of the barrel. Narrow hollows
        # collect dirt. A raking highlight is supplied by the normal map.
        grey += 1.46*clay - 1.95*fine - 3.4*signal - 2.9*occlusion
        grey -= (2.4,10.8,0.,6.3)[kind]*smooth((.9-r)/.22)
        grey -= 14*socket*(1.-.6*age)
        grey += (5.2,1.6,0.,.2)[kind]*bed
    color = np.stack([grey+2+clay,grey+.4,grey-1.8-1.2*clay],axis=2)
    rough = np.clip(.86-.013*trace+.038*age+.026*fine+.02*socket,.68,.97)
    mr = np.stack([np.ones_like(x),rough,np.zeros_like(x)],axis=2)
    return color,normal*127.5+127.5,mr*255


def northwest_detail(source):
    """Northwest, fourth eave, ninth station. Preserve the photographed dark
    recess without asserting a through-hole or inventing a missing motif."""
    sy, sx = np.meshgrid((np.arange(116)-57.5)/48, (np.arange(116)-57.5)/48, indexing='ij')
    rad = np.hypot(sx, sy)
    sample = map_coordinates(source, [2102+12.8*sy-1.3*sx,986.5+8.1*sx+sy], order=1)
    dark = smooth((114-sample)/66)*smooth((1.05-rad)/.29)
    stone = (sample-118)*.34 + 136
    brightness = stone*(1-.69*dark)
    dy, dx = np.gradient(blur(1.35*np.exp(-((rad-.898)/.075)**2)-6*dark,1.5), 1.56)
    norm = np.stack([-dx,-dy,np.ones_like(sx)],axis=2)
    norm /= np.linalg.norm(norm,axis=2,keepdims=True)
    clay = np.stack([brightness+3,brightness+1,brightness],axis=2)
    mr = np.stack([np.ones_like(rad),.89+.065*dark,np.zeros_like(rad)],axis=2)
    return clay, norm*127.5+127.5, mr*255


def main(a,b,west,out):
    out = Path(out)
    out.mkdir(parents=True,exist_ok=True)
    def read(file,size):
        with Image.open(file) as im:
            if im.size != size:
                raise ValueError(f'Expected uncropped image {size}')
            return np.asarray(im.convert('L'),dtype=np.float32)
    front = read(a,(5472,3648))
    oblique = read(b,(5408,3489))
    cells = [bake(0,front,(3526,2367),(28.5,2.3),(2.,30.5)),
             bake(1,oblique,(3017,280),(59.5,13.),(5.,63.)),
             bake(2,front,(2776,2196),(31.,1.),(1.,30.8)),
             bake(3,oblique,(2462,244),(49.,-15.),(-4.,44.))]
    detail = northwest_detail(read(west,(5472,3648)))
    for slot,quality,small,tiles,inset in zip(['color','normal','roughness'],[91,94,86],[128,128,64],zip(*cells),detail):
        sheet = np.vstack((np.hstack(tiles[:2]),np.hstack(tiles[2:])))
        # Fit a fifth small stamp between the other four circular charts.
        # Ten texels of gutter protect the smoothed rim during mip filtering.
        offset = np.arange(116)-57.5
        mask = np.hypot(offset[:,None],offset[None,:]) < 58
        sheet[198:314,198:314][mask] = inset[mask]
        im = Image.fromarray(np.rint(sheet).clip(0,255).astype('uint8'))
        im.save(out/f'seal-{slot}.jpg',subsampling=0,quality=quality,optimize=True)
        im.resize((small,small),Image.Resampling.LANCZOS).save(out/f'mip-seal-{slot}.jpg',subsampling=0,quality=88)


if __name__ == '__main__':
    main(*sys.argv[1:])
