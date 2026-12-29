"""Guard against a pale whole bracket at the corner of the porch.

Run with Pillow on the same registered image sizes as angles.js. For each
camera compare median colours within patches of wood, avoiding the wall,
the cap below it and the sky. Use local sRGB luma ratios for appearance
and the change in R/G, B/G across the joint for a tint check. Neither is
an absolute albedo or a photometric measurement.
"""

from math import dist, log
from pathlib import Path
from statistics import median
import sys

from PIL import Image

PLATES = Path(__file__).resolve().parents[1] / "assets" / "plates"
# Each pair is a broad cheek on the return and its neighbour in the bay.
# Pixel boxes are left, top, width and height. The tower has shifted
# relative to the ideal octagon, so re-register the photograph separately.
PAIRS = [
    ("side", "北偏东", ((382,1455,96,32), (534,1440,27,53)),
     ((382,1455,96,32), (534,1440,27,53))),
    ("north", "北门左", ((148,1066,86,35), (322,1061,21,55)),
     ((147,1069,86,35), (306,1061,21,55))),
    ("north", "北门右", ((867,1064,83,35), (782,1058,20,54)),
     ((864,1068,83,35), (784,1061,20,54))),
]


def relative(image, boxes):
    shades = []
    for x, y, w, h in boxes:
        if x < 0 or y < 0 or x+w > image.width or y+h > image.height:
            raise ValueError(f"采样区域越界 {x} {y} {w} {h}")
        px = image.load()
        rgb = [px[i, j] for i in range(x, x+w) for j in range(y, y+h)]
        r, g, b = (median(c) for c in zip(*rgb))
        luma = median(.2126*a + .7152*d + .0722*e for a, d, e in rgb)
        shades.append((luma, log(r/g), log(b/g)))
    a, b = shades
    return a[0]/b[0], (a[1]-b[1], a[2]-b[2])


def check(root):
    bad = []
    for camera, label, real, model in PAIRS:
        with Image.open(PLATES / f"{camera}-real.webp") as photo, \
             Image.open(root / f"{camera}-model.webp") as plate:
            if photo.size != plate.size:
                raise ValueError(f"{camera} 叠合画幅不符")
            reference, tint = relative(photo.convert("RGB"), real)
            ratio, rendered = relative(plate.convert("RGB"), model)
        change = dist(tint, rendered)
        print(f"{label}  转角与相邻铺作亮度比  实拍 {reference:.2f}  模型 {ratio:.2f}  相对色偏差 {change:.3f}")
        # Allow differences in existing tilt, exposure and occlusion. Catch
        # conspicuous jumps without fitting a recorded shadow to the paint.
        if abs(log(ratio/reference)) > log(1.35) or change > .19:
            bad.append(label)
    if bad:
        raise SystemExit("复查副阶转角与邻间的材质过渡 " + "、".join(bad))


if __name__ == "__main__":
    check(Path(sys.argv[1]) if len(sys.argv) > 1 else PLATES)
