"""Rear bearings of the outer ring. Millimetres, one south face, height last.

Assembled contact planes constrain the setting out. The concealed shoulder
cuts are reconstructions, not dimensions from the measured elevations.
"""

from eave_stock import R, T, Y, mf, np

M = mf.Manifold
# The fifth-storey luohan fang is shared with the axial roof frame. The
# continuous lower half of the qi and upper half of the arm meet here.
FIFTH_LINE = 8959.4
FIFTH_DEPTH = 155.4
FIFTH_LAP = 47730.0


def to_hip(item, level):
    return item.translate((-R[level] * T, -R[level], -Y[level])).rotate([0, 0, 22.5])


def from_hip(item, level):
    return item.rotate([0, 0, -22.5]).translate((R[level] * T, R[level], Y[level]))


def box(x0, x1, z0, z1, base, top):
    return M.cube([x1 - x0, z1 - z0, top - base]).translate((x0, z0, base))


def seat(x, z, base, bed, head, foot, slot, ear, *, centre=None, bevel=None):
    # One solid. Each cheek is continuous with the wide part of the foot.
    w, d = head
    mid = z if centre is None else centre
    neck = base + (bevel if bevel is not None else bed - base - 30)
    assert base < neck < bed and abs(mid - z) + slot / 2 < d / 2
    sides = M.hull_points(
        [
            (x + a * u / 2, z + b * v / 2, h)
            for h, (u, v) in ((base, foot), (neck, head))
            for a in (-1, 1)
            for b in (-1, 1)
        ]
    )
    head = box(x - w / 2, x + w / 2, z - d / 2, z + d / 2, neck, bed + ear)
    # Clear the two 0.01 mm quantised edges. Do not lower the bearing plane.
    half = slot / 2 + 0.025
    return (sides + head) - box(x - w, x + w, mid - half, mid + half, bed, bed + ear + 1)


def beam(z, heights, lower, inner, outer):
    """Stepped underside and two independently scribed ends of a 168 mm rail."""
    low, shoulder, high = heights
    bottom = box(*lower, z - 84, z + 84, low, shoulder)
    cap = M.hull_points(
        [
            (x, t, h)
            for t, a, b in ((z - 84, inner[0], outer[0]), (z + 84, inner[1], outer[1]))
            for x in (a, b)
            for h in (shoulder, high)
        ]
    )
    return bottom + cap


def first_rear():
    # Three seats on the central linggong. The four others start higher.
    z = 10687.5
    heights = (14138.36, 14205.36, 14316.36)
    for x in (-2875, -1376, -412, 0, 412, 1376, 2875):
        h = 14014 if abs(x) < 1000 else 14042.36
        yield seat(
            x, z, h, heights[0], (307.16, 307.16), (200, 158), 168, 67, bevel=0.62 * (heights[0] - h)
        )
    yield beam(z, heights, (-1967.85, 1967.85), (-2028.56, -2026.21), (2028.56, 2026.21))
    side = beam(z, heights, (2283.91, 4243.03), (2225.55, 2223.20), (4285.52, 4355.11))
    yield side
    yield side.mirror((1, 0, 0))


def second_rear():
    # The five existing centre blocks and their short beam stay in place.
    # Only a single arm at each post. No extra tier of mangong here.
    z = 10162
    heights = (22802.46, 22869.49, 22980.46)
    for x in (2096.02 - 491.55, 2096.02 + 491.55):
        yield seat(x, z, 22706.46, heights[0], (290, 263), (196.9, 165), 168, 67)
    yield beam(z, heights, (1039.01, 1937.99), (1039.01, 1039.01), (1998.96, 1996.08))
    yield beam(z, heights, (2254.05, 4030.15), (2195.96, 2193.08), (4067.85, 4137.44))


def fifth_rear(j, section):
    # Li, Li & Liu (2022), tables 13–15. Keep the old breast-beam notches
    # exactly where they were. Only re-station the two outside rolls.
    post = 1824.5
    extension = (1039.8 - 896) / 2
    for sign, key in ((-1, "583:428"), (1, "583:660")):

        def ends(v):
            q = np.array(v)
            offset = q[:, 0] - sign * post
            q[:, 0] += np.sign(offset) * np.clip((abs(offset) - 130) / 146, 0, 1) * extension
            return q

        fitted = from_hip(j.take(key), 5).warp_batch(ends)
        j.put(key, to_hip(fitted, 5), 1)

    z, width = FIFTH_LINE, FIFTH_DEPTH
    bed, cap = 47542.30, 47780.30

    def block(x, middle, foot, top):
        return seat(
            x,
            middle,
            foot,
            top,
            (297.9, 272.7),
            (206.7, 191.1),
            width,
            foot + 183.3 - top,
            centre=z,
            bevel=75.6,
        )

    # 46 fen between the two bearing axes. The corner arm starts lower.
    spread = 46 * 0.06 * 306 / 2
    for x in (post - spread, post + spread):
        yield block(x, 8965.7, 47446.30, bed)
    yield block(3362, 8960.29, 47440, bed)

    # A single continuous timber with a double roll between the plain
    # post and the hip. The mitre follows the bisector, not a square end.
    mid = (1845.2 + z * T) / 2
    profile = [(1038 + x, bed + y) for x, y in ((0, 182), (28, 110), (78, 54), (140, 17), (192, 0))]
    roll = [(284, 0), (197, 9), (125, 35), (63, 74), (22, 118)]
    profile.extend((mid - x, bed + y) for x, y in roll)
    profile.append((mid, bed + 149))
    profile.extend((mid + x, bed + y) for x, y in reversed(roll))
    profile.extend(((3860, bed), (3860, cap), (1038, cap)))
    arm = section(profile, z, width - 0.04)
    arm = arm.trim_by_plane((-1, T, 0), 0)

    # Mate the actual breast beams and the half laps made in carve-attic.
    for key in ("589:516", "589:612"):
        arm -= from_hip(j.stock[key][1], 5)

    def axis(d):
        return post + (9638 - d) * (1949 - post) / (9638 - 5591.69845)

    arm -= M.hull_points(
        [
            (axis(d) + a, d, y)
            for d in (8700, 9200)
            for a in (-82.03, 82.03)
            for y in (47691, FIFTH_LAP)
        ]
    )
    arm -= box(-82.03, 82.03, 9300, 10100, 47685, FIFTH_LAP).rotate((0, 0, -22.5))
    yield arm
    for x in (1160, 2520, 3362):
        yield block(x, z, cap, 47872.50)


def fit(j, section):
    level = j.level
    if level not in (1, 2, 5):
        return
    sid = {1: 157, 2: 234, 5: 583}[level]
    members = {1: first_rear, 2: second_rear, 5: lambda: fifth_rear(j, section)}[level]
    for i, part in enumerate(members()):
        j.put(f"{sid}:{31000 + i}", to_hip(part, level), 1)
        if level != 1:
            j.put(f"{sid}:{31010 + i}", to_hip(part.mirror((1, 0, 0)), level), 1)
