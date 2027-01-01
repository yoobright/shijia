"""Read-only measurements on the research attachment cited in docs/seal-layout.md.

Usage: python3 scripts/study-3dm-seals.py /path/to/YIngxian_Wooden_Pagoda.3dm
Requires rhino3dm 9.2 and numpy. Does not save model data, images or materials.
"""
from collections import Counter
from pathlib import Path
import sys

import numpy as np
import rhino3dm as rhino


def section(mesh):
    # The two principal directions with the largest variance span the disc.
    # Count only faces crossing its interior, away from the raised rim.
    p = np.array([(v.X, v.Y, v.Z) for v in mesh.Vertices], dtype=float)
    p -= p.mean(axis=0)
    _, axes = np.linalg.eigh(p.T @ p)
    q = p @ axes
    radial = np.linalg.norm(q[:, 1:], axis=1)
    idx = np.array([(f.A, f.B, f.C, f.D) for f in mesh.Faces], dtype=int)
    face = q[idx]
    central = np.linalg.norm(face[:, :, 1:].mean(axis=1), axis=1) < 5
    assert central.any()
    return radial.min()*10, np.ptp(face[central, :, 0], axis=1).max()*10


def measure(file):
    model = rhino.File3dm.Read(str(file))
    if not model or model.Settings.ModelUnitSystem != rhino.UnitSystem.Centimeters:
        raise ValueError('Expected the research attachment in centimetres')
    layers = {v.Index: v.FullPath for v in model.AllLayers}
    rows, topology, surfaces = Counter(), Counter(), Counter()
    radii, steps = [], []
    for obj in model.Objects:
        path = layers[obj.Attributes.LayerIndex]
        if path.split('::')[-1] not in ('瓦当', '筒瓦瓦当', '筒瓦装饰'):
            continue
        g = obj.Geometry
        assert isinstance(g, rhino.Mesh)
        rows[path[0]] += 1
        topology[len(g.Vertices), len(g.Faces)] += 1
        mat = model.Materials.FindIndex(obj.Attributes.MaterialIndex)
        bitmap = mat.GetBitmapTexture()
        bump = mat.GetBumpTexture()
        surfaces[(mat.Name, str(mat.DiffuseColor), bitmap.FileName if bitmap else None,
                  bump.FileName if bump else None, bool(bitmap and bitmap.Enabled),
                  bool(bump and bump.Enabled))] += 1
        r, step = section(g)
        radii.append(r)
        steps.append(step)
    print('eaves', [rows[k] for k in '附一二三四屋'])
    print('vertices, faces and count', topology.most_common())
    print('surface descriptions', len(surfaces), 'with bump filename',
          sum(n for key, n in surfaces.items() if key[3]))
    print('bitmap enabled', sum(n for key, n in surfaces.items() if key[4]),
          'bump slot enabled', sum(n for key, n in surfaces.items() if key[5]))
    print('minimum radius (mm)', round(min(radii), 3))
    print('maximum axial variation on one central face (mm)', round(max(steps), 3))


if __name__ == '__main__':
    measure(Path(sys.argv[1]))
