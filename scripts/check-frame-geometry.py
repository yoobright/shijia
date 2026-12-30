"""Full solid checks for the installed columns, lintels and eave plates.

Run python scripts/check-frame-geometry.py from a checkout with Node modules,
NumPy, manifold3d and Shapely. Coordinates are in millimetres after import.
The upper gallery ties are tested for entry into a shaft, not for an
unobserved tenon. The two lower storeys have explicit seating surfaces.
"""
import json
import subprocess
from pathlib import Path

import numpy as np
from manifold3d import Manifold, Mesh64
from shapely.geometry import Polygon
from shapely.ops import unary_union

root = Path(__file__).resolve().parents[1]


def solid(faces):
    xyz, ids = np.unique(faces.reshape(-1, 3), axis=0, return_inverse=True)
    mesh = Mesh64(xyz, ids.reshape(-1, 3).astype(np.uint64))
    result = Manifold(mesh)
    assert result.status().name == 'NoError' and result.volume() > 0
    return result


def horizontal(item, y, up):
    mesh = item.to_mesh64()
    f = np.asarray(mesh.vert_properties)[np.asarray(mesh.tri_verts), :3]
    f = f[(np.abs(f[:, :, 1]-y) < .01).all(1)]
    return unary_union([Polygon(t[:, [0, 2]]) for t in f
                        if (np.cross(t[1]-t[0], t[2]-t[0])[1] > 0) == up])


def inspect(data):
    def pieces(k, mode):
        s = data['rows'][str(k)][mode]
        raw = np.array(s['points'])[s['index']].reshape(-1, 3, 3)*1000
        solids = solid(raw).decompose()
        return sorted(solids, key=lambda v: (v.bounding_box()[1], v.bounding_box()[0]))

    # Each hole is a tunnel through the sloping band. The ring itself
    # has genus one, the two independent bores bring the total to three.
    coping = solid(np.array(data['coping'])*1000)
    assert len(coping.decompose()) == 1 and coping.genus() == 3
    seats, contacts = [], []
    frames = [(115, 116, 117), (153, 153, 117), (203, 203, 204),
              (308, 308, 309), (432, 432, 433), (552, 552, 553)]
    for level, (post, tie, cap) in enumerate(frames):
        for mode in [0, 1]:
            shafts = pieces(post, mode)[:3]
            plate = pieces(cap, mode)[int(level == 1)]
            adjacent = plate.rotate((0, 45, 0))
            bottom = plate.bounding_box()[1]
            assert abs(plate.bounding_box()[4]-bottom-170) < .005
            # The joint is one timber, with a complementary half-lap
            # at each end. Float32 error along 370 mm edges yields a
            # few cubic mm. Even 0.001 mm over the bed would fail.
            total = abs((plate ^ adjacent).volume())
            mid = bottom+85
            a, b = horizontal(plate, mid, False), horizontal(adjacent, mid, True)
            bed = a.intersection(b).area
            assert abs(bed-(162039 if level == 1 else 193606)) < 4
            assert total < .0005*bed, (level, total)
            for shaft in shafts:
                assert abs(shaft.bounding_box()[4]-bottom) < .006
                support = horizontal(shaft, bottom, True)
                actual = horizontal(plate, bottom, False).union(horizontal(adjacent, bottom, False))
                fraction = support.intersection(actual).area/support.area
                assert fraction > .9999, (level, fraction)
            # Some opening stages have a streamed post and a resident
            # lintel or vice versa. Exercise every permitted combination.
            for replacement in ([0, 1] if post != tie else [mode]):
                ties = pieces(tie, replacement)[-3:]
                ties.append(ties[0].rotate((0, 45, 0)))
                for i, shaft in enumerate(shafts):
                    for beam in ties[i:i+2]:
                        v = abs((shaft ^ beam).volume())
                        assert v < .1, (level, mode, replacement, i, v)
                        contacts.append(v)
                        if level >= 2:
                            continue
                        y = beam.bounding_box()[1]
                        a, b = horizontal(shaft, y, True), horizontal(beam, y, False)
                        area = a.intersection(b).area
                        assert area > (25000, 29000)[level], (level, area)
                        seats.append(area)
            print('Level', level, ['overview', 'detail'][mode],
                  'lap mm²', round(bed), 'overlap mm³', round(total, 2))
    assert len(contacts) == 84 and len(seats) == 36
    print('Maximum column intersection mm³', max(contacts),
          'minimum lower bearing mm²', round(min(seats)))


if __name__ == '__main__':
    raw = subprocess.check_output(['node', 'scripts/check-frame-geometry.mjs', '--export'], cwd=root)
    inspect(json.loads(raw))
