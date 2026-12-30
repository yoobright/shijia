"""Compare corresponding faces on the registered eave plates (Pillow).

These are photo-space diagnostics, not measurements of wood reflectance.
Each pair is A/B, in left, top, width, height pixels. When the registration
or the framing changes, re-identify the physical faces before running again.
"""
from pathlib import Path
from statistics import mean, median
import sys

from PIL import Image

PLATES = Path(__file__).resolve().parents[1] / "assets" / "plates"

# Camera, observation, photo pair, model pair (if the projection differs).
SAMPLES = [
    ("e0", "左栱弧端 / 里侧", ((316,473,40,23),(395,473,45,23)), ((337,472,40,23),(405,472,45,23))),
    ("e0", "中轴出头 / 下层左栱", ((636,543,26,41),(484,577,77,27)), ((637,531,26,41),(484,568,77,27))),
    ("e1", "东面柱头 / 左侧短栱", ((1022,608,12,18),(983,586,20,8)), ((1023,608,12,18),(986,581,20,8))),
    ("e2", "昂嘴 / 下跳出头", ((728,391,31,38),(741,534,25,28)), ((731,391,31,38),(744,511,25,28))),
    ("e2", "上层横栱 / 栌斗", ((351,374,41,20),(702,659,58,20)), ((357,350,41,20),(702,652,58,20))),
    ("e3", "上跳左栱 / 下跳左栱", ((636,644,59,15),(713,740,41,13)), ((638,650,39,13),(740,735,17,13))),
    ("wing4", "右横栱梢 / 里侧", ((1147,598,43,27),(1033,606,43,27)), None),
    ("wing4b", "右横栱梢 / 里侧", ((820,258,32,22),(715,265,32,22)), None),
    ("wing4f", "右横栱梢 / 里侧", ((698,194,32,22),(611,204,32,22)), None),
    ("wing4s", "右横栱梢 / 里侧", ((625,268,21,13),(563,267,21,13)), None),
    ("wing4", "风铎下横栱 / 中段横栱", ((640,398,57,27),(393,598,57,27)), None),
    ("e5", "觉海左短栱 / 平座短栱", ((333,175,47,20),(299,775,43,13)), ((333,164,47,20),(311,786,36,13))),
    ("e5", "觉海左短栱 / 栌斗", ((333,175,47,20),(384,325,54,15)), ((333,164,47,20),(384,316,54,15))),
]


# Keep the original thirteen-pair baseline independent. The two
# photographs of the roll are the *same* corner at different angles.
# Measure the earthen return against its timber nose in each one.
JOINTS = [
    ("c3", "斜视竖面 / 卷头木口", ((733,403,15,19),(728,446,16,10)), ((751,423,17,14),(750,451,16,13))),
    ("e3", "正视竖面 / 卷头木口", ((848,551,9,17),(848,577,8,10)), ((838,554,10,11),(838,574,10,8))),
    ("wing4", "外斗 / 卷栱", ((616,313,88,29),(640,388,69,24)), ((615,306,88,21),(632,369,62,24))),
]


def median_tone(image, box):
    x, y, w, h = box
    if not (0 <= x < x + w <= image.width and 0 <= y < y + h <= image.height):
        raise ValueError(f"Outside plate: {box}")
    pixels = image.load()
    return round(median(
        .2126 * r + .7152 * g + .0722 * b
        for i in range(x, x + w) for j in range(y, y + h)
        for r, g, b in [pixels[i, j]]
    ), 1)


def ratio(path, boxes):
    with Image.open(path) as src:
        image = src.convert("RGB")
        a, b = (median_tone(image, box) for box in boxes)
    return round(a / b, 2)


def pairs(models, samples):
    errors = []
    print("机位    实拍  模型   对照木面")
    for camera, label, photo_roi, model_roi in samples:
        real = ratio(PLATES / f"{camera}-real.webp", photo_roi)
        render = ratio(models / f"{camera}-model.webp", model_roi or photo_roi)
        errors.append(abs(real - render))
        print(f"{camera:7} {real:4.2f}  {render:4.2f}  {label}")
    print(f"平均绝对差 {mean(errors):.3f}")
    return errors


def check(models):
    errors = pairs(models, SAMPLES)
    # Broad regression limits for relighting. Never fit to exact RGB values.
    if max(errors) > .4 or mean(errors) > .16:
        raise SystemExit("复查取样位置、栱梢受光和上下跳遮蔽。")

    joints = pairs(models, JOINTS)
    if max(joints) > .4 or mean(joints) > .22:
        raise SystemExit("复查三层角栱木口明暗和四层栱端散斗的积灰。")


if __name__ == "__main__":
    check(Path(sys.argv[1]) if len(sys.argv) > 1 else PLATES)
