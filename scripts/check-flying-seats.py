"""Check closed timber at each flying-rafter root, in both renderer paths.

Work on the installed triangles. An extra 0.1 mm of vertical translation
separates a bearing from a detached or tangent corner. This does not infer
a load rating, or turn the public photogrammetry into a surveyed joint.
"""
from pathlib import Path
import runpy

from eave_stock import mm, comps, np

bake = runpy.run_path(Path(__file__).with_name("bake-flying-seats.py"))
triangles = bake["triangles"]


def body(q):
    solid, status = mm(q[:, :, [0, 2, 1]])
    assert status in ("ok", "exact"), (status, len(q))
    return solid


def verify(frames, data, near):
    rounds, cedar, rail, ends = map(triangles, data)
    # The end-grain primitive joins several rows. A square head has
    # exactly two cap triangles, a round one ten. Connectivity across the
    # material seam identifies both without relying on triangle order.
    all_faces = np.concatenate([rounds, cedar, ends])
    end = len(rounds) + len(cedar)
    round_heads, flights = [], []
    for ix, q in comps(all_faces):
        caps = sum(ix >= end)
        if not caps or ix.min() >= end:
            continue
        if caps == 10 and ix.min() < len(rounds):
            round_heads.append(q)
        if caps == 2 and ix.min() >= len(rounds):
            flights.append(q)
    assert len(round_heads) == len(flights) == len(frames), (len(round_heads), len(flights))
    bar = body(rail)
    assert len(bar.decompose()) == 1
    low = bar.translate([0, 0, -.1])
    high = bar.translate([0, 0, .1])
    results = []

    def head_x(q):
        return q[:, :, 0][q[:, :, 2] > q[:, :, 2].max() - 80].mean()

    round_heads.sort(key=head_x)
    flights.sort(key=head_x)
    previous = None
    for i, (circle, square) in enumerate(zip(round_heads, flights)):
        a, b = body(circle), body(square)
        if previous:
            assert (previous ^ b).volume() < .1, i
        previous = b
        upper = (bar ^ b).volume()
        lower = (bar ^ a).volume()
        bypass = (b ^ a).volume()
        assert upper < 4 and lower < 15 and bypass < 1, (i, upper, lower, bypass)
        du = (high ^ b).volume() - upper
        dl = (low ^ a).volume() - lower
        assert 590 < du < 620 and dl > (300 if near else 155), (i, du, dl)
        results.append([upper, lower, bypass, du, dl])
    return np.asarray(results)


if __name__ == "__main__":
    for level, (n, row) in enumerate(zip(bake["COUNTS"], bake["installed"](), strict=True)):
        assert len(row[0]) == n
        for tag, data in zip(("near", "overview"), row[1:], strict=True):
            scores = verify(row[0], data, tag == "near")
            print(level, tag, n, "max overlap mm³", scores.max(0)[:3].round(3),
                  "min increment mm³", scores.min(0)[3:].round(2))
