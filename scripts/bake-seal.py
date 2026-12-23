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
    # Four traces: two close-set returned strokes, the broader diagonal
    # relief at the angle, and the flatter rounded return on the hip cap.
    if kind == 0:
        # South eave, second storey. The raised centre is continuous. Follow
        # both hooks back towards the heart, leaving narrow open counters.
        paths = [
            [(-.47,-.14,.038),(-.39,-.34,.070),(-.21,-.478,.073),(.04,-.48,.066),(.25,-.505,.042)],
            [(-.20,-.246,.048),(-.067,-.29,.075),(.146,-.25,.074),(.314,-.291,.069),(.404,-.403,.034)],
            [(-.57,.07,.042),(-.36,-.015,.079),(-.11,-.036,.084),(.154,-.006,.08),(.346,-.051,.061),(.459,-.144,.042)]]
        paths += [[(-u,-v,w) for u,v,w in p] for p in paths[:2]]
        paths.append([(-.436,.148,.05),(-.337,.042,.073),(-.08,-.008,.071),(.17,.031,.065),(.43,-.024,.054),(.536,-.116,.032)])
    elif kind == 2:
        paths = [
            [(-.45,-.25,.07),(-.37,-.44,.089),(-.16,-.5,.10),(.03,-.43,.06)],
            [(-.49,-.17,.05),(-.33,-.09,.096),(-.03,-.21,.11),(.2,-.29,.11),(.43,-.2,.063)],
            [(-.47,.05,.06),(-.18,.10,.117),(.13,.022,.1),(.42,.068,.097),(.55,-.08,.043)],
            [(-.51,.24,.05),(-.28,.31,.08),(-.02,.24,.09),(.23,.28,.081),(.46,.22,.04)],
            [(-.32,.48,.05),(-.13,.44,.078),(.14,.47,.082),(.31,.38,.054)]]
    else:
        paths = [
            [(-.63,-.24,.06),(-.45,.025,.118),(-.25,.14,.12),(.01,.13,.126),(.33,.003,.1),(.5,-.03,.066)],
            [(-.42,-.36,.06),(-.31,-.5,.076),(-.09,-.51,.082),(.06,-.39,.079),(.28,-.43,.055)],
            [(-.38,-.15,.04),(-.27,-.26,.082),(-.17,-.08,.055)],
            [(-.09,-.38,.05),(-.02,-.25,.096),(.16,-.19,.08),(.26,-.3,.053)],
            [(.35,-.43,.045),(.43,-.27,.072),(.59,-.19,.038)],
            [(-.52,.2,.051),(-.32,.31,.084),(-.13,.37,.088),(.13,.31,.06),(.35,.37,.083),(.49,.28,.05)],
            [(-.29,.54,.04),(-.02,.47,.062),(.17,.55,.039)],
            [(.10,.16,.038),(.32,.155,.076),(.48,.09,.037)]]
        # The smaller curls and notches survive on only part of the ring.
        for angle in np.linspace(.18, 2*np.pi+.18, 12, endpoint=False):
            ca,sa=np.cos(angle),np.sin(angle)
            paths.append([((.546+u)*ca-v*sa,(.546+u)*sa+v*ca,w) for u,v,w in
                [(-.101,-.030,.022),(-.050,-.109,.034),(.041,-.105,.037),
                 (.073,-.011,.038),(.022,.038,.035),(-.022,.006,.025),(-.003,-.031,.019)]])
        for u in np.linspace(-.22,.22,7):
            paths.append([(u,.187,.017),(u*1.04,.217,.022),(u*1.07,.248,.016)])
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
    trace = (6.8,6.,6.9,4.5)[kind]*marks + (4.4,3.25,1.55,3.15)[kind]*bead
    trace += rim*2.05 + 1.84*bed - .52*groove
    relief = trace*(1-.44*age) + .80*signal + .15*flake + .06*fine - .32*pit
    # Scale gradients by physical texel pitch. Use the same height profile
    # for broad cavity darkening and the view-dependent highlights.
    dy,dx = np.gradient(blur(relief,.73),84./(.46*N))
    normal = np.stack([-dx,-dy,np.ones_like(x)],axis=2)
    normal /= np.linalg.norm(normal,axis=2,keepdims=True)
    occlusion = np.clip(blur(relief,4.1)-relief,0,2.2)
    grey = 143+4.1*clay+4.2*flake+4*fine+6*signal+1.7*relief-17*occlusion-7*pit
    grey += (4.,-3.,1.,3.)[kind]-8*groove
    color = np.stack([grey+2+clay,grey+.4,grey-1.8-1.2*clay],axis=2)
    rough = np.clip(.87-.015*trace+.038*age+.026*fine,.68,.97)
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
