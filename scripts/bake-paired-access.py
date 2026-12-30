"""Rebuild the local contact term for the paired-seats geometry.

Offline only. From shijia/ run python scripts/bake-paired-access.py
with NumPy and embreex. No photograph or light / camera vectors enter
the calculation. The result is four bits per vertex in the JS bundle.
"""
import argparse
import base64
import json
from math import cos, sin, sqrt
from pathlib import Path
import subprocess

from embreex import rtcore_scene
from embreex.mesh_construction import TriangleMesh
import numpy as np

ROOT = Path(__file__).resolve().parents[1]
# Include the wall, mural backing, room cross beams and overhead rails.
# Each LOD traces against its own geometry. Tracing a coarse profile
# against the fine one would put several samples inside the timber.
FIXTURES = """
import {prepareReturn} from './scripts/return-fixtures.mjs'
for(const close of [false,true]){
  const result=[]
  for(const sid of [216,233,234,237,240,292,343,344,345,375,383,384,712,713]){
    const {g,pairedStart:start,pairedEnd:end}=prepareReturn(sid,close)
    function xyz(attr){
      return Array.from({length:attr.count},(_,i)=>[attr.getX(i),attr.getY(i),attr.getZ(i)])
    }
    result.push([sid, start, end, xyz(g.attributes.position), start==null?[]:xyz(g.attributes.normal),
      Array.from(g.index.array)])
  }
  console.log(JSON.stringify(result))
}
"""


def access(scene, p, n, triangles):
    # Pull the origins into their own faces near a shared edge. A normal
    # offset alone frequently starts inside the neighbouring timber.
    centroid = p[triangles].mean(axis=1)
    inward = np.zeros_like(p)
    np.add.at(inward, triangles.ravel(), centroid.repeat(3, axis=0))
    uses = np.bincount(triangles.ravel(), minlength=len(p))
    assert np.all(uses), 'unreferenced corner in contact bake'
    inward /= uses[:, None]
    inward -= p
    distance = np.maximum(np.linalg.norm(inward, axis=1), 1e-6)
    origin = p + n * .004 + inward * np.minimum(.44, .016 / distance)[:, None]
    axis = np.cross(n, np.array([0, 1, 0], dtype='f'))
    axis[np.abs(n[:, 1]) > .9999] = [1, 0, 0]
    axis /= np.linalg.norm(axis, axis=1)[:, None]
    other = np.cross(n, axis)
    rays = 192
    reach = np.full(len(n), .80, 'f')
    value = np.zeros(len(n))
    for i in range(rays):
        u, angle = (i + .5) / rays, i * 2.399963229728653
        direction = (sqrt(u) * (cos(angle) * axis + sin(angle) * other) + sqrt(1 - u) * n).astype('f')
        d = np.clip(scene.run(origin, direction, reach.copy(), query='DISTANCE') / reach, 0, 1)
        value += d / (.18 + .82 * d)
    return value / rays


def bake(data):
    scene = rtcore_scene.EmbreeScene()
    meshes, parts = [], {}
    for key, start, end, pos, normals, idx in data:
        p = np.array(pos, dtype='f')
        t = np.array(idx, dtype='i').reshape(-1, 3)
        meshes.append(TriangleMesh(scene, p, t))
        if start is not None:
            include = (t >= start) & (t < end)
            assert np.all(include.all(axis=1) == include.any(axis=1)), 'misaligned contact range'
            parts[key] = p[start:end], np.array(normals, dtype='f')[start:end], t[include.all(axis=1)] - start
    result = {}
    for key, part in parts.items():
        v = access(scene, *part)
        q = np.rint(v * 15).astype('B')
        assert len(q) % 2 == 0
        result[str(key)] = base64.b64encode((q[::2] | (q[1::2] << 4)).tobytes()).decode()
        print(key, len(v), np.round(np.percentile(v, (10, 50, 90)), 3))
    return result


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', action='store_true', help='compare without writing')
    args = parser.parse_args()
    rows = subprocess.check_output(['node', '--input-type=module', '-e', FIXTURES], cwd=ROOT).splitlines()
    values = [bake(json.loads(row)) for row in rows]
    path = ROOT / 'src/paired-access.json'
    if args.check:
        if values != json.loads(path.read_text()):
            raise SystemExit('Paired-seat contact data differs from the assembled geometry')
        print('Paired-seat contact data OK')
    else:
        path.write_text(json.dumps(values, indent=2) + '\n')
