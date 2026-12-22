"""Bake six photographed infills onto L1, east porch. Requires numpy, scipy, Pillow.

Yumeto (2025), "20250604 Ying Xian Muta (081247).jpg", CC BY-SA 4.0.
https://commons.wikimedia.org/wiki/File:20250604_Ying_Xian_Muta_(081247).jpg
https://creativecommons.org/licenses/by-sa/4.0/
Changes: register the six painted fields, mask obstructing timbers, neutralize
exposure, resample to the wall UVs and encode with confidence as alpha.
The resulting texture is distributed under CC BY-SA 4.0.

Usage: python east.py input.jpg [east.webp]
Output is sRGB RGBA. With a top-left origin use U=(x+6.169504)/12.339008,
V=(8.557-y)/.549; local front z=14.8945. Only the EAST face was sampled.
"""
from pathlib import Path
import sys
import numpy as np
from PIL import Image, ImageDraw
from scipy.ndimage import distance_transform_edt, map_coordinates

# Local X along the unfolded wall, in 3032 atlas units. The last two
# entries are the observed top and bottom edges, and a polygon EXCLUDING
# the wood and drip line, expressed in unrotated original camera pixels.
panels=[
 ((136,428),((747,2945,924,2948),(736,3021,919,3023)),
  [(764,2947),(922,2950),(932,2975),(930,3008),(909,3004),(868,3005),(868,3020),(734,3018),(726,3010),(748,2995),(754,2961)]),
 ((533,826),((980,2952,1142,2956),(967,3027,1152,3029)),
  [(989,2954),(1137,2958),(1144,2976),(1149,2997),(1160,3005),(1183,3011),(1187,3027),(1033,3025),(1030,3011),(997,3010),(984,3006),(974,3006),(977,2980)]),
 ((1113,1373),((1313,2959,1443,2962),(1300,3032,1456,3034)),
  [(1315,2961),(1441,2964),(1450,2982),(1459,3011),(1482,3015),(1482,3021),(1447,3021),(1445,3033),(1270,3029),(1273,3008),(1296,3003),(1306,2980)]),
 ((1660,1920),((1614,2962,1744,2960),(1607,3036,1757,3036)),
  [(1620,2964),(1742,2962),(1754,2992),(1765,3011),(1794,3015),(1798,3033),(1611,3034),(1608,3026),(1580,3022),(1580,3016),(1603,3007),(1610,2993)]),
 ((2207,2500),((1917,2963,2072,2961),(1900,3034,2084,3032)),
  [(1921,2965),(2066,2963),(2080,2980),(2085,3010),(2064,3011),(2027,3014),(2025,3030),(1873,3033),(1876,3015),(1902,3008),(1915,2990)]),
 ((2605,2897),((2132,2961,2285,2959),(2126,3029,2306,3028)),
  [(2135,2963),(2280,2961),(2292,2990),(2310,3009),(2312,3025),(2194,3027),(2188,3013),(2154,3012),(2130,3012),(2127,2984)]),
]
def bake(photo):
    if photo.size!=(3072,4096): raise ValueError('Use original unrotated 3072x4096 photograph')
    # The original 3032 x 190 texel field is sampled once per two texels.
    # Register detail to the visible opening, not the full area behind beams.
    height,width=95,1516
    out=np.zeros((height,width,4),dtype=np.uint8)
    top,left=2920,650
    crop=photo.convert('RGB').crop((left,top,2380,3070))
    raw=np.asarray(crop,dtype='f')
    for (lo,hi),(p0,p1),ring in panels:
        start=max(0,lo//2-42)
        end=min(width,hi//2+42)
        j,i=np.mgrid[:height,start:end].astype('f')
        u=(2*i+1-lo)/(hi-lo)
        v=(2*j+1-44)/121
        a,b,c,d=[(1-v)*x+v*y for x,y in zip(p0,p1)]
        xy=(b+(d-b)*u-top,a+(c-a)*u-left)
        mask=Image.new('L',crop.size)
        ImageDraw.Draw(mask).polygon([(x-left,y-top) for x,y in ring],fill=255)
        distance=distance_transform_edt(np.asarray(mask)>0)
        alpha=np.clip((map_coordinates(distance,xy,order=1)-.8)/4.6,0,1)
        alpha=alpha*alpha*(3-2*alpha)
        measured=np.stack([map_coordinates(x,xy,order=1) for x in raw.transpose(2,0,1)],axis=2)
        # Match the exposure of the surrounding lime while retaining the
        # ochre and neutral pigments. Do not fill the photographic gaps.
        color=(measured-145.)*1.09+[163.,163.,158.]
        out[:,start:end,:3]=np.clip(color,0,255).round().astype('uint8')
        out[:,start:end,3]=np.rint(alpha*255).astype('uint8')
    # Extend border texels under transparent pixels for mip filtering.
    rgb=out[:,:,:3]
    nearest=distance_transform_edt(out[:,:,3]<12,return_distances=False,return_indices=True)
    rgb[:]=rgb[tuple(nearest)]
    return Image.fromarray(out)
if __name__=='__main__':
    dest=Path(sys.argv[2]) if len(sys.argv)>2 else Path('east.webp')
    with Image.open(sys.argv[1]) as photo: bake(photo).save(dest,quality=86,method=6)
