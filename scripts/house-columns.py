"""Rebuild the porch / first-storey outer post sockets, once, from the archive.

Usage: python scripts/house-columns.py previous.glb.gz fitted.glb.gz
Requires numpy, shapely >= 2.1 and manifold3d. Use the archive immediately before this
change. The splayed outer shafts and the individual lintels are different
meshes in the archive. Their packed versions need not be in the same chunk.
"""
import argparse
import gzip
import json
import struct
from pathlib import Path

import numpy as np
from manifold3d import Manifold, Mesh64

types = {5121: 'u1', 5123: '<u2', 5125: '<u4', 5126: '<f4'}
offset = 10000


def solid(faces, first=0):
    points, ids = np.unique(faces.reshape(-1, 3), axis=0, return_inverse=True)
    labels = np.arange(first, first + len(faces), dtype=np.uint64)
    if first:
        # Treat each single planar cutter face as a whole. The diagonal
        # of a rectangular end is not a second edge on the new cheek.
        a,b,c = faces.transpose(1,0,2)
        normal = np.cross(b-a,c-a)
        normal /= np.linalg.norm(normal,axis=1)[:,None]
        planes = np.column_stack([normal, (normal*a).sum(axis=1)])
        labels = first + np.unique(planes.round(5),axis=0,return_inverse=True)[1].ravel()
    surface = Mesh64(points, ids.reshape(-1, 3).astype(np.uint64),
                     face_id=labels.astype(np.uint64))
    s = Manifold(surface)
    assert s.status().name == 'NoError' and s.volume() > 0
    return s


def unit(v):
    return v / np.linalg.norm(v)


def panels(mesh):
    """Retriangulate the new flat cheeks around the actual cut boundary.

    The boolean can leave long, paper-thin internal triangles where
    the cutter crossed a smooth shoulder. Preserve all perimeter points
    but use a constrained triangulation in the cutter plane.
    """
    from collections import defaultdict
    from shapely import Polygon, constrained_delaunay_triangles

    pts = np.array(mesh.vert_properties)[:, :3]
    groups = defaultdict(list)
    for ids,fid in zip(mesh.tri_verts,mesh.face_id):
        if fid < offset:
            yield pts[ids], fid
        else:
            groups[fid].append(ids)
    for fid,faces in groups.items():
        edges = set()
        for i,j,k in faces:
            for a,b in [(i,j),(j,k),(k,i)]:
                if (b,a) in edges:
                    edges.remove((b,a))
                else:
                    edges.add((a,b))
        steps = dict(edges)
        assert len(edges)==len(steps)
        while steps:
            first = min(steps)
            loop = [first]
            while True:
                nxt = steps.pop(loop[-1])
                if nxt==first:
                    break
                loop.append(nxt)
            ring = pts[loop]
            centre = ring.mean(0)
            n = np.cross(ring-centre,np.roll(ring,-1,axis=0)-centre).sum(0)
            dropped = int(np.argmax(np.abs(n)))
            xy = np.delete(ring, dropped, axis=1)
            unproject = dict(zip(map(tuple,xy), ring))
            poly = Polygon(xy)
            assert poly.is_valid and len(unproject)==len(loop)
            sub = constrained_delaunay_triangles(poly)
            assert len(sub.geoms)==len(ring)-2
            for tri in sub.geoms:
                a,b,c = [unproject[q] for q in list(tri.exterior.coords)[:3]]
                if np.dot(np.cross(b-a,c-a),n)<0:
                    b,c=c,b
                yield np.array([a,b,c]),fid


def house(post, tie):
    # All coordinates of the boolean are in mm. Cut the actual chamfer as
    # well as the flat contact. The neighbouring face supplies the sixth
    # end entering this octant's shared corner shaft.
    raw = post['POSITION'].astype(float)[post['tri']] * 1000
    beams = tie['POSITION'].astype(float)[tie['tri']] * 1000
    assert len(raw) == 1524 and len(beams) == 60
    stock = solid(raw)
    # Allow 4 microns at the blind end and cheeks for float32 positions
    # after rotation. Do not move either flat bearing vertically.
    bed = beams.copy()
    for bay in bed.reshape(3,20,3,3):
        for axis in (0,2):
            u = bay[:,:,axis]
            u += np.sign(u - .5*(u.min()+u.max())) * .004
    cutter = solid(bed, offset)
    other = cutter.rotate((0, 45, 0))
    part = stock - cutter - other
    assert len(part.decompose()) == 3 and part.status().name == 'NoError'
    assert max(abs((part ^ cut).volume()) for cut in [cutter, other]) < .01
    assert abs(part.volume() - stock.volume() +
               (stock ^ cutter).volume() + (stock ^ other).volume()) < 1
    mesh = part.to_mesh64()
    out = {key: [] for key in post}
    cache = {}

    # Map untouched and shortened facets back to the old texture charts.
    # Do not smooth across the saw cuts or across the cylinder's UV seam.
    for face, fid in panels(mesh):
        rec = []
        n = np.cross(face[1]-face[0], face[2]-face[0])
        assert np.linalg.norm(n) > .00001,(n,face,fid)
        normal = unit(n)
        cut = fid >= offset
        if not cut:
            a,b,c = raw[fid]
            uvw = np.linalg.lstsq(np.array([b-a, c-a]).T, (face-a).T, rcond=None)[0].T
            weights = np.column_stack([1-uvw.sum(axis=1),uvw])
            assert weights.min() > -.001 and np.abs(weights @ raw[fid] - face).max() < .001
            indices = post['tri'][fid]
        else:
            # A cheek follows the upright fibres. The horizontal bed cuts
            # across them and shows end grain in a section.
            vertical = abs(normal[1]) < .99
            tangent = unit(np.cross([0,1,0],normal)) if vertical else np.array([1.,0,0])
            along = np.cross(normal,tangent)
        for j,pt in enumerate(face):
            if cut:
                uv = np.array([pt @ tangent / 1290, pt @ along / 2580])
                colour = [96, 96, 96, 255]
                n = normal
                t = np.append(tangent, 1.)
            else:
                def sample(name):
                    return weights[j] @ post[name][indices]
                uv = sample('TEXCOORD_0')
                colour = np.rint(sample('COLOR_0')).clip(0,255)
                n = unit(sample('NORMAL'))
                chart = sample('TANGENT')
                d = chart[:3]
                t = np.append(unit(d - (d @ n)*n), np.sign(chart[3]))
            vertex = [pt/1000, n, uv, colour, t]
            tags = ('POSITION','NORMAL','TEXCOORD_0','COLOR_0','TANGENT')
            key = tuple(np.asarray(x,dtype=post[k].dtype).tobytes() for x,k in zip(vertex,tags))
            if key not in cache:
                cache[key] = len(cache)
                for x,k in zip(vertex,tags):
                    out[k].append(x)
            rec.append(cache[key])
        out['tri'].append(rec)
    result = {k:np.array(rows,dtype=post[k].dtype) for k,rows in out.items()}
    closed = solid(result['POSITION'].astype(float)[result['tri']] * 1000)
    assert len(closed.decompose()) == 3
    timber = solid(beams,offset)
    for cut in (timber,timber.rotate((0,45,0))):
        assert abs((closed ^ cut).volume()) < 1
    print('Faces',len(raw),'to',len(result['tri']),'heads',len(closed.decompose()),
          'removed cm³',round((stock.volume()-closed.volume()) / 1000, 1))
    return result


def rebuild(data):
    size = struct.unpack_from('<I',data,12)[0]
    doc = json.loads(data[20:20+size])
    block = memoryview(data)[28+size:]
    edits = {}

    def prim(name):
        m = next(m for m in doc['meshes'] if m['name']==name)
        p = m['primitives'][0]
        return dict(tri=p['indices'],**p['attributes'])

    def read(desc):
        attrs = {}
        for k,i in desc.items():
            a = doc['accessors'][i]
            v = doc['bufferViews'][a['bufferView']]
            assert not a.get('byteOffset') and not v.get('byteStride')
            raw = block[v['byteOffset']:v['byteOffset']+v['byteLength']]
            attrs[k] = np.frombuffer(raw,dtype=types[a['componentType']]).reshape(
                (-1,3) if k=='tri' else (a['count'],-1))
        return attrs

    for course in ('副阶','明层'):
        name = 'L1_'+course+'·外'
        post, tie = prim(name+'柱'),prim(name+'槽阑额与普拍枋')
        print(name)
        result = house(read(post),read(tie))
        for k,i in post.items():
            a = doc['accessors'][i]
            assert a['bufferView'] not in edits
            a['count'] = result[k].size if k=='tri' else len(result[k])
            if k=='POSITION':
                a.update(min=result[k].min(0).tolist(),max=result[k].max(0).tolist())
            edits[a['bufferView']] = result[k].tobytes()

    new = bytearray()
    for i,view in enumerate(doc['bufferViews']):
        x = view.get('byteOffset',0)
        chunk = edits.get(i,block[x:x+view['byteLength']])
        view.update(byteOffset=len(new),byteLength=len(chunk))
        new.extend(chunk)
        new.extend(bytes(-len(new)%4))
    doc['buffers'][0]['byteLength'] = len(new)
    meta = json.dumps(doc,ensure_ascii=False,separators=(',',':')).encode()
    meta += b' '*(-len(meta)%4)
    return (struct.pack('<4sIII4s',b'glTF',2,28+len(meta)+len(new),len(meta),b'JSON')+
            meta+struct.pack('<I4s',len(new),b'BIN\0')+new)


if __name__=='__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('source',type=Path)
    parser.add_argument('output',type=Path)
    args = parser.parse_args()
    assert args.output.resolve()!=args.source.resolve()
    src = args.source.read_bytes()
    data = rebuild(gzip.decompress(src) if src[:2]==b'\x1f\x8b' else src)
    if args.output.suffix=='.gz':
        data = gzip.compress(data,compresslevel=9,mtime=0)
    args.output.write_bytes(data)
