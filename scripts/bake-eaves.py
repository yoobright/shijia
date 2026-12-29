"""Diffuse visibility and conservative contact culling for the fitted hip joints."""

import base64, json, runpy, subprocess, sys
from eave_stock import ROOT, data, mesh, Y, rot, np


def bake():
    common = runpy.run_path(ROOT / "scripts/carve-corner.py")
    covers = runpy.run_path(ROOT / "scripts/bake-return-access.py")["covers"]
    source = """
    import {hipStock} from './src/eave-joints.js'
    import {roofStock} from './src/roof-frame.js'
    const out={}
    for(const [sid,g] of Object.entries({...hipStock(),...roofStock()})){
      out[sid]=[...['position','normal'].map(k=>Array.from(g.attributes[k].array)),Array.from(g.index.array)]
    }
    console.log(JSON.stringify(out))
    """
    q = json.loads(
        subprocess.check_output(["node", "--input-type=module", "-"], input=source.encode(), cwd=ROOT)
    )
    high, low = data(True, True), data(False, True)

    from sill_frame import soffits

    caps = soffits()

    def sectors(d, l, attic):
        parts = []
        for sid, geo in d.items():
            if geo["l"] != l and not (l == 1 and sid == 118):
                continue
            g = mesh(geo)
            sill = 1 <= l <= 4 and sid in (
                (210, 315, 439, 559)[l - 1] - 1,
                (210, 315, 439, 559)[l - 1],
                (210, 315, 439, 559)[l - 1] + 1,
            )
            top = Y[l] + (5300 if 1 <= l <= 4 else 3000)
            mask = (g[:, :, 2].max(1) > Y[l] - 650) & (g[:, :, 2].min(1) < top)
            if attic:
                mask = g[:, :, 2].max(1) > 47100
            if not mask.any():
                continue
            for k in (range(8) if attic else (-1, 0, 1)):
                if k % 8 not in geo["rotations"]:
                    continue
                m = rot(g[mask], k * np.pi / 4)
                if attic:
                    parts.append(m[:, :, [0, 2, 1]])
                    continue
                parts.append(
                    m[(m[:, :, 1].max(1) > (4400 if sill else 6800)) & (abs(m[:, :, 0]).min(1) < 8200)][
                        :, :, [0, 2, 1]
                    ]
                )
        if 1 <= l <= 4:
            # Only use faces common to the two central-bay variants.
            # In a section the unculled geometry remains selectable.
            parts.extend(caps[l - 1][name][:, :, [0, 2, 1]] for name in ("throat", "crest"))
        return np.concatenate(parts)

    out = {}
    tables = json.loads((ROOT / "src/eave-stock.json").read_text())[1:]
    tables.append({"attic": {"level": 5}, "mast": {"level": 5}})
    roof = (
        np.vstack(
            [
                np.asarray(p).reshape(-1, 3)[np.asarray(ix).reshape(-1, 3)]
                for p, _, ix in (q["attic"], q["mast"])
            ]
        )
        * 1000
    )
    for layer in tables:
        level = next(iter(layer.values()))["level"]
        attic = "attic" in layer
        side = {k: q[k] for k in layer if k in q}
        t = [np.array(m, dtype="i").reshape(-1, 3) for p, n, m in side.values()]
        tris = np.vstack([np.array(p).reshape(-1, 3)[u] for (p, n, m), u in zip(side.values(), t)])
        ref = sectors(high, level, attic)
        ref2 = sectors(low, level, attic)
        if level == 0:
            ref = np.vstack([ref, sectors(high, 1, False)])
            ref2 = np.vstack([ref2, sectors(low, 1, False)])
        if attic:
            ref = np.vstack([ref, roof])
            ref2 = np.vstack([ref2, roof])
        mask = covers(tris * 1000, ref) & covers(tris * 1000, ref2)
        masks = np.split(mask, np.cumsum([len(v) for v in t])[:-1])
        scene = common["rtcore_scene"].EmbreeScene()
        # The high frame is not radial. Use it for shading the
        # installed hip but never remove faces unique to one side.
        if not attic and level == 5:
            ref = np.vstack([ref, roof])
        pts = np.array(ref * 0.001, dtype="f").reshape(-1, 3)
        full = common["TriangleMesh"](scene, pts, np.arange(len(pts), dtype="i").reshape(-1, 3))
        for (name, (pos, normal, _)), indices, bits in zip(side.items(), t, masks):
            p = np.array(pos, dtype="f").reshape(-1, 3)
            n = np.array(normal, dtype="f").reshape(-1, 3)
            assert np.allclose(np.linalg.norm(n, axis=1), 1, atol=0.001), name
            start = common["origin"](p, n, indices)
            a = common["ambient"](scene, start, n, 256)
            values = np.rint(np.clip(a, 0, 1) * 15).astype("u1")
            if len(values) & 1:
                values = np.append(values, np.uint8(0))
            samples = values[::2] | values[1::2] << 4
            out[name] = [
                base64.b64encode(samples).decode(),
                base64.b64encode(np.packbits(bits, bitorder="little")).decode(),
            ]
            print(level, name, len(p), a.mean().round(2), int(bits.sum()), "/", len(bits), flush=True)
        del full, scene
    return out


if __name__ == "__main__":
    dest = ROOT / "src/eave-access.json"
    s = json.dumps(bake(), separators=(",", ":")) + "\n"
    if "--check" in sys.argv:
        assert dest.read_text() == s
    else:
        a = dest.with_suffix(".new")
        a.write_text(s)
        a.replace(dest)
