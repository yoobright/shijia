"""Bake local contact on the installed gallery joints. See carve-corner.py
for requirements. No runtime rays, textures or material permutations.
"""
import argparse
import base64
import json
import runpy
import subprocess
from pathlib import Path
import numpy as np

def bake():
    common = runpy.run_path(str(root / 'scripts/carve-corner.py'))
    covers = runpy.run_path(str(root / 'scripts/bake-return-access.py'))['covers']
    data = json.loads(subprocess.check_output(['node', str(root / 'scripts/check-gallery-caps.mjs'), '--light']))
    result = {}
    for i, layer in enumerate(data):
        pts = np.array(layer['geometry'], dtype='f').reshape(-1,3)
        scene = common['rtcore_scene'].EmbreeScene()
        mesh = common['TriangleMesh'](scene, pts, np.arange(len(pts),dtype='i').reshape(-1,3))
        refs = [np.array(src, dtype='d')*1000 for src in [layer['geometry'], *layer['others']]]
        # A single spatial index per fixture. Never omit partially buried
        # faces or contacts which disappear at a different mesh density.
        queries = list(layer['query'].values())
        index = [np.array(q[2]).reshape(-1,3) for q in queries]
        tris = np.vstack([np.array(q[0]).reshape(-1,3)[t] for q,t in zip(queries,index)])*1000
        common_mask = np.logical_and.reduce([covers(tris, ref) for ref in refs])
        masks = np.split(common_mask, np.cumsum([len(t) for t in index])[:-1])
        for (key, (pos, normal, faces)), mask in zip(layer['query'].items(),masks):
            n = np.array(normal, dtype='f').reshape(-1,3)
            start = common['origin'](np.array(pos,dtype='f').reshape(-1,3), n, np.array(faces).reshape(-1,3))
            assert np.isfinite(start).all()
            values = common['ambient'](scene, start, n, rays=256)
            levels = np.rint(np.clip(values,0,1)*15).astype('uint8')
            if len(levels)%2:
                levels = np.append(levels, np.uint8(0))
            bits=levels[::2] | (levels[1::2] << 4)
            hidden = np.packbits(mask, bitorder='little')
            result[f'{i}-{key}'] = [base64.b64encode(bits).decode(),
                                    base64.b64encode(hidden).decode() if mask.any() else '']
        del mesh
    return result

if __name__ == '__main__':
    root = Path(__file__).resolve().parents[1]
    flags = argparse.ArgumentParser()
    flags.add_argument('--check',action='store_true')
    path = root / 'src/gallery-access.json'
    text = json.dumps(bake(),separators=(',',':'))+'\n'
    if flags.parse_args().check:
        assert text == path.read_text()
        print('gallery contact data OK')
    else:
        path.write_text(text)
