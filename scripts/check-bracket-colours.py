"""Compare registered eave photographs with renders in an optional plate directory.

Report CIE76 distances between median sRGB colours. Exposure, cast shadows
and the camera white balance affect these observations of the finished image.
"""
from itertools import groupby
from math import dist
from pathlib import Path
from runpy import run_path
from statistics import mean, median
import sys

from PIL import Image

_tones = run_path(str(Path(__file__).with_name("check-bracket-tones.py")))
PLATES = _tones["PLATES"]


def _faces():
    # The same cheek can be a reference in several A/B comparisons.
    seen = set()
    for camera, label, real, model in _tones["SAMPLES"]:
        a, b = label.split(" / ")
        for face, photo_box, render_box in zip((a, b), real, model or real):
            key = camera, photo_box, render_box
            if key not in seen:
                seen.add(key)
                yield camera, face, photo_box, render_box


# Camera, face, photograph and render (left, top, width, height in pixels).
# Project each porch box centre and opposite inset corners back onto
# its member in the old view. Use the median displacement in the new
# view to follow the same wood, preserving box dimensions.
samples = [
    *_faces(),
    ("porch", "上横栱", (107,226,36,18), (114,222,36,18)),
    ("porch", "上跳出头", (164,270,19,32), (174,270,19,32)),
    ("porch", "中跳左栱", (95,314,51,12), (104,306,51,13)),
    ("porch", "下跳出头", (164,347,18,23), (174,346,18,23)),
    ("porch", "栌斗", (151,398,42,15), (160,397,42,15)),
    ("porch", "下横栱", (102,379,33,10), (113,372,30,10)),
    ("porch", "背后残红", (16,232,55,10), (24,246,55,10)),
    ("porch", "柱上枋", (51,455,76,16), (60,455,76,16)),
    # At the upper edge of b3, above the third-storey roof.
    ("b3", "四层平座中跳右栱前脸", (427,56,25,15), (427,63,23,12)),
    ("b3", "四层平座右栱后方阴处", (448,91,18,15), (434,93,16,13)),
    ("b3", "四层平座下道红漆带", (560,145,40,10), (560,146,40,10)),
    ("b3", "四层平座漆带上方横木", (560,114,40,13), (560,114,40,13)),
]


def _lab(rgb):
    def linear(c):
        c /= 255
        return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4

    def f(t):
        return t ** (1 / 3) if t > (6 / 29) ** 3 else t * (29 / 6) ** 2 / 3 + 4 / 29

    # Linear sRGB to XYZ, relative to the D65 reference white.
    r, g, b = map(linear, rgb)
    x = f((0.4124564*r + 0.3575761*g + 0.1804375*b) / 0.95047)
    y = f(0.2126729*r + 0.7151522*g + 0.0721750*b)
    z = f((0.0193339*r + 0.1191920*g + 0.9503041*b) / 1.08883)
    return 116*y - 16, 500*(x - y), 200*(y - z)


def _rgb(image, box, path):
    x, y, w, h = box
    if not (0 <= x < x + w <= image.width and 0 <= y < y + h <= image.height):
        raise ValueError(f"{path} 取样越界 {box}，原图尺寸 {image.size}")
    px = image.load()
    colours = [px[i, j] for i in range(x, x + w) for j in range(y, y + h)]
    return tuple(int(median(c[k] for c in colours) + 0.5) for k in range(3))


def measure(root):
    """Return (camera, face, photo RGB, model RGB, CIE76 distance) rows."""
    rows = []
    for camera, group in groupby(samples, key=lambda item: item[0]):
        photo = PLATES / f"{camera}-real.webp"
        render = Path(root) / f"{camera}-model.webp"
        with Image.open(photo) as src, Image.open(render) as dst:
            real, model = src.convert("RGB"), dst.convert("RGB")
            for _, label, real_box, model_box in group:
                a = _rgb(real, real_box, photo)
                b = _rgb(model, model_box, render)
                rows.append((camera, label, a, b, dist(_lab(a), _lab(b))))
    return rows


def chroma_error(a, b):
    """Distance in the a*, b* plane only, insensitive to a change in L* alone."""
    return dist(_lab(a)[1:], _lab(b)[1:])


def spread(image, box):
    """10th to 90th percentile width of the visible grain in sRGB luma units."""
    x, y, w, h = box
    px = image.load()
    light = sorted(
        .2126*r + .7152*g + .0722*b
        for i in range(x, x+w) for j in range(y, y+h)
        for r, g, b in [px[i, j]]
    )
    return light[round(.90*(len(light)-1))] - light[round(.10*(len(light)-1))]


def porch_spreads(root):
    # The projecting ends are mottled. The flanking arms have large
    # regions of continuous finish. Test them separately. Never average
    # a change in the colour of a face with the contrast inside it.
    with Image.open(PLATES / "porch-real.webp") as src, Image.open(
        Path(root) / "porch-model.webp"
    ) as dst:
        real, model = src.convert("RGB"), dst.convert("RGB")
        return [
            (label, spread(real, a), spread(model, b))
            for camera, label, a, b in samples if camera == "porch"
        ]


if __name__ == "__main__":
    try:
        root = Path(sys.argv[1]) if len(sys.argv) > 1 else PLATES
        results = measure(root)
    except (OSError, ValueError) as exc:
        raise SystemExit(f"无法检查斗栱颜色，{exc}") from exc
    print("机位      实拍 sRGB        模型 sRGB       ΔE76   对照木面")
    for name, face, a, b, de in results:
        print(f"{name:7} {str(a):16} {str(b):16} {de:5.2f}  {face}")
    porch = [row[-1] for row in results if row[0] == "porch"]
    print(f"全部 {len(results)} 处平均 ΔE76 {mean(r[-1] for r in results):.2f}")
    print(f"副阶 porch {len(porch)} 处平均 ΔE76 {mean(porch):.2f}")

    ab = mean(chroma_error(a, b) for _, _, a, b, _ in results)
    print(f"仅比较 a*、b* 两轴的平均距离 {ab:.2f}")
    widths = porch_spreads(root)
    for name, photo, model in widths:
        print(f"副阶 P90−P10  实拍 {photo:5.1f}  模型 {model:5.1f}  {name}")
    # Loose tolerances for these particular exposures. A uniform coat or
    # noisy black mottling can pass a median colour check on its own.
    if mean(row[-1] for row in results) > 8 or ab > 5 or mean(porch) > 6:
        raise SystemExit("复查各机位的曝光、暗红漆与露木的色相。")
    for label, photo, model in widths:
        if label in ("上横栱", "上跳出头", "下跳出头", "栌斗"):
            if not .65 * photo <= model <= 1.6 * photo:
                raise SystemExit(f"复查副阶{label}的斑驳范围。")
