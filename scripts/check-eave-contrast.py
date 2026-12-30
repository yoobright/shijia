"""Compare the brightness of projecting heads and timbers farther under the eaves.

Both numbers are log ratios within a photograph. Luma uses the stored display
codes, and Y removes only the standard sRGB transfer curve. Neither reconstructs
the original exposure, illuminant, or an unknown camera tone curve.
"""

from pathlib import Path
from statistics import mean, median
from math import log2
from sys import argv
from PIL import Image

PLATES = Path(__file__).resolve().parents[1] / "assets/plates"

# Full plate coordinates before CSS scaling. Each pair contains the two
# sample centres in the photo, then in the model. Square radius is in px.
PAIRS = {
    "north": (
        3,
        [
            ("上跳迎面 / 后枋", (460, 873), (510, 882), (459, 873), (506, 876)),
            ("下跳出头 / 同高深处", (463, 911), (510, 894), (461, 912), (507, 899)),
            ("檐下跳头 / 上层后口", (559, 880), (596, 883), (556, 880), (593, 876)),
        ],
    ),
    "side": (
        4,
        [
            ("南檐栱头 / 栱后", (619, 1259), (661, 1256), (620, 1256), (669, 1258)),
            ("西侧短栱 / 壁前", (532, 1268), (570, 1269), (529, 1262), (563, 1266)),
        ],
    ),
    "nw": (
        4,
        [
            ("右臂 / 横木背层", (1011, 738), (1066, 750), (1011, 735), (1069, 747)),
            ("中跳出头 / 背层枋", (988, 764), (1056, 769), (984, 760), (1060, 765)),
            ("上跳横栱 / 栱后", (961, 734), (921, 730), (965, 736), (927, 730)),
        ],
    ),
    "e3": (
        5,
        [
            ("斗上第一栱 / 后枋", (680, 667), (582, 657), (693, 659), (576, 665)),
            ("前栱腹 / 上层内枋", (651, 647), (604, 632), (648, 644), (602, 630)),
            ("斗口下 / 对应后枋", (699, 696), (617, 695), (701, 692), (610, 693)),
        ],
    ),
    "ea1": (
        5,
        [
            ("上跳横栱 / 栱后", (900, 259), (832, 269), (904, 259), (829, 268)),
            ("下跳横栱 / 栱后", (900, 306), (825, 289), (906, 304), (827, 288)),
            ("最上出头 / 横贯木", (939, 237), (813, 233), (937, 233), (820, 231)),
        ],
    ),
    "no1": (
        5,
        [
            ("上跳横栱 / 栱后", (1034, 265), (1196, 278), (1037, 265), (1197, 283)),
            ("右横栱 / 左后木", (1114, 261), (967, 245), (1119, 263), (968, 241)),
            ("下跳中心 / 后壁", (1073, 291), (1195, 296), (1084, 296), (1192, 295)),
        ],
    ),
    "we1": (
        5,
        [
            ("上跳横栱 / 栱后", (893, 243), (823, 253), (874, 231), (796, 254)),
            ("下跳横栱 / 里跳", (881, 287), (814, 269), (873, 278), (800, 267)),
            ("最左横栱 / 上层后枋", (733, 243), (812, 219), (714, 232), (791, 202)),
        ],
    ),
}


def linear(code):
    x = code / 255
    return x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4


LINEAR = list(map(linear, range(256)))


def patch(image, point, radius):
    x, y = point
    if not (radius <= x < image.width - radius and radius <= y < image.height - radius):
        raise ValueError(f"Sample at {point} outside plate")
    pixels = image.load()
    codes, values = [], []
    for j in range(y - radius, y + radius + 1):
        for i in range(x - radius, x + radius + 1):
            r, g, b = pixels[i, j]
            codes.append(0.2126 * r + 0.7152 * g + 0.0722 * b)
            values.append(0.2126 * LINEAR[r] + 0.7152 * LINEAR[g] + 0.0722 * LINEAR[b])
    return median(codes), median(values)


def ratios(image, fore, back, radius):
    return [log2(a / b) for a, b in zip(patch(image, fore, radius), patch(image, back, radius))]



# Left tip, hip block, right tip. Keep these samples separate from the
# original fore/back comparison. All 8 use the same 9 x 9 median and
# member positions irrespective of lighting or atlas variant.
CAPITAL = {
    "e3": ([(721, 362), (800, 333), (829, 364)], [(712, 360), (762, 333), (815, 364)]),
    "b3": ([(695, 158), (772, 132), (841, 157)], [(686, 159), (768, 130), (830, 155)]),
    "c2": ([(957, 108), (1026, 72), (1088, 109)], [(938, 99), (1005, 74), (1069, 101)]),
    "e4": ([(1264, 789), (1328, 768), (1376, 792)], [(1263, 781), (1306, 754), (1351, 784)]),
}
HEADS = {
    k: (4, [(name, p[j], p[1], q[j], q[1]) for j, name in [(0, "左枋头 / 角斗"), (2, "右枋头 / 角斗")]])
    for k, (p, q) in CAPITAL.items()
}


def check(models, pairs=PAIRS):
    errors, stops = [], []
    for sid, (radius, rows) in pairs.items():
        with Image.open(PLATES / f"{sid}-real.webp") as a, Image.open(models / f"{sid}-model.webp") as b:
            photo, model = a.convert("RGB"), b.convert("RGB")
            if photo.size != model.size:
                raise ValueError(f"Plate size mismatch {sid}")
            for label, p, q, u, v in rows:
                lr, yr = ratios(photo, p, q, radius)
                lm, ym = ratios(model, u, v, radius)
                errors.append(abs(lr - lm))
                stops.append(abs(yr - ym))
                print(f"{sid:6}  Y′ {lr:+5.2f} → {lm:+5.2f}  Y {yr:+5.2f} → {ym:+5.2f}  {label}")
    for title, vals in (("Y′", errors), ("Y", stops)):
        print(
            f"{title}  n={len(vals)}  median={median(vals):.3f}  MAE={mean(vals):.3f}  max={max(vals):.3f}"
        )
    if median(errors) > 0.45 or mean(errors) > 0.50 or mean(stops) > 1:
        raise SystemExit("复查檐下前后层次、光向和取样位置。")


# Each entry has a projecting face and its own recessed member. The
# matching photograph and model crops are registered separately. The
# tight "corner" crop is part of e2 and must not count as another view.
RETURNS = {
    "e2": [
        ((604, 469, 661, 482), (636, 526, 710, 539), (606, 460, 660, 475), (639, 507, 696, 522)),
        ((816, 466, 889, 480), (788, 521, 833, 535), (822, 460, 876, 474), (782, 507, 847, 522)),
        ((640, 335, 705, 349), (544, 325, 582, 339), (648, 329, 695, 341), (548, 315, 584, 323)),
    ],
    "b2": [((1143, 399, 1181, 412), (1076, 357, 1112, 382), (1146, 388, 1172, 401), (1067, 361, 1101, 384))],
    "e4": [((723, 750, 761, 762), (791, 764, 819, 778), (730, 747, 752, 758), (805, 771, 835, 782))],
}


def check_recess(models):
    def values(patch):
        pixels = patch.get_flattened_data() if hasattr(patch, "get_flattened_data") else patch.getdata()
        return sorted(.2126 * r + .7152 * g + .0722 * b for r, g, b in pixels)

    def relative(im, front, back):
        return median(values(im.crop(back))) / max(1, median(values(im.crop(front))))

    def bay(im):
        # On the straight facade compare the area darker than the local
        # rafter shadows. Leave out both outer returns and the plaque.
        w, h = im.size
        w, h = 390, round(h * 390 / w)
        im = im.resize((w, h), Image.Resampling.LANCZOS)

        def strip(top, bottom):
            return values(im.crop((round(.25*w), round(top*h), round(.75*w), round(bottom*h))))

        reference = strip(.59, .68)
        threshold = reference[round(.10 * (len(reference) - 1))]
        arm = strip(.702, .823)
        return sum(y < threshold for y in arm) / len(arm)

    def images(key):
        for directory, kind in ((PLATES, "real"), (models, "model")):
            with Image.open(directory / f"{key}-{kind}.webp") as image:
                yield image.convert("RGB")

    errors = []
    for key, samples in RETURNS.items():
        photo, model = images(key)
        if photo.size != model.size:
            raise ValueError(f"Plate size mismatch {key}")
        for a, b, c, d in samples:
            x, y = relative(photo, a, b), relative(model, c, d)
            print(f"{key} 后腔 / 前材  {x:.3f} → {y:.3f}")
            errors.append(abs(x - y))
    dark = []
    for key in ("ea2", "ne2", "se2", "no2", "we2", "sw2"):
        x, y = map(bay, images(key))
        print(f"{key} 正身暗部面积占比  {x:.1%} → {y:.1%}")
        dark.append(abs(x - y))
    print(f"后腔比值误差中位 {median(errors):.3f}，正身暗部占比误差中位 {median(dark):.1%}")
    if median(errors) > .08 or max(errors) > .16 or median(dark) > .12:
        raise SystemExit("复查翼角侧方遮挡是否缺失，或遮蔽是否蔓延至整排正身。")


if __name__ == "__main__":
    models = Path(argv[1]) if len(argv) > 1 else PLATES
    if "--capital" not in argv:
        check(models)
        check_recess(models)
    check(models, HEADS)
