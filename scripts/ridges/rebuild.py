"""One-time hip rebuild from the survey master at commit 51c9ce8.
Usage: python rebuild.py old.glb[.gz] new.glb (NumPy).
"""

import gzip
import json
import struct
import sys
from copy import deepcopy
from pathlib import Path

import numpy as np
from chain import chain
from figures import beasts
from profiles import courses, rakes, ridge, round_end


def rebuild(source, output):
    data = Path(source).read_bytes()
    if data[:2] == b"\x1f\x8b":
        data = gzip.decompress(data)
    n = struct.unpack_from("<I", data, 12)[0]
    g = json.loads(data[20 : 20 + n])
    raw = memoryview(data)[28 + n :]
    meshes, views, access, nodes = g["meshes"], g["bufferViews"], g["accessors"], g["nodes"]
    assert len(meshes) == 334 and "高颈" in meshes[186]["name"] and "铁链" in meshes[233]["name"]
    # Leave the self-contained first-storey statue at the end of the GLB.
    tail_mesh, tail_access, tail_view = meshes[-3:], access[-15:], views[-19:]
    del meshes[-3:], access[-15:], views[-19:]
    changes = {}

    def arrays(p):
        out = {}
        for key, i in dict(p["attributes"], indices=p["indices"]).items():
            a = access[i]
            v = views[a["bufferView"]]
            assert not a.get("byteOffset") and not v.get("byteStride")
            out[key] = np.frombuffer(
                raw,
                dtype={5126: "f", 5123: "H", 5121: "B"}[a["componentType"]],
                offset=v["byteOffset"],
                count=a["count"] * {"VEC3": 3, "VEC4": 4, "VEC2": 2, "SCALAR": 1}[a["type"]],
            ).reshape(a["count"], -1)
        return out

    def write(index, parts):
        assert len(parts) == len(meshes[index]["primitives"])
        for p, at in zip(meshes[index]["primitives"], parts):
            assert at["indices"].max() < len(at["POSITION"])
            assert np.allclose(np.linalg.norm(at["NORMAL"], axis=1), 1, atol=0.002)
            for key, i in dict(p["attributes"], indices=p["indices"]).items():
                a = access[i]
                buf = at[key]
                assert a["bufferView"] not in changes and np.isfinite(buf).all()
                a["count"] = len(buf)
                if "min" in a:
                    a.update(min=buf.min(0).tolist(), max=buf.max(0).tolist())
                changes[a["bufferView"]] = buf.tobytes()
        print(index, meshes[index]["name"], sum(len(p["indices"]) // 3 for p in parts))

    for level, i in enumerate([41, 63, 100, 144, 182, 220]):
        sheet = next(m for m in reversed(meshes[:i]) if m["name"].endswith("·瓦面与望板"))
        pan = next(p for p in sheet["primitives"] if p["material"] == 34)
        write(i, ridge(level, arrays(meshes[i]["primitives"][0]), arrays(pan)))
        meshes[i]["extras"] = {"hip": level, "courses": courses[level], "rake": rakes[level]}
    # The round course at the foot of the hip is fired clay.
    trim, ceramic = g["materials"][46:48]
    for name in ["baseColorTexture", "metallicRoughnessTexture"]:
        trim["pbrMetallicRoughness"][name] = ceramic["pbrMetallicRoughness"][name]
    trim["normalTexture"] = ceramic["normalTexture"]
    trim["extras"].update(surface="ceramic", nominalRepeatMetres=[0.78, 0.78])
    write(221, round_end([arrays(p) for p in meshes[221]["primitives"]]))
    write(233, [chain(arrays(meshes[233]["primitives"][0]))])
    variants = beasts(
        {i: [arrays(p) for p in meshes[i]["primitives"]] for i in [43, 65, 102, 146, 184, 185, 186, 222]}
    )
    short = len(meshes)
    meshes.append(deepcopy(meshes[184]))
    for p in meshes[short]["primitives"]:
        for owner, key in [(p, "indices")] + [(p["attributes"], attr) for attr in p["attributes"]]:
            a = deepcopy(access[owner[key]])
            owner[key] = len(access)
            access.append(a)
            views.append(deepcopy(views[a["bufferView"]]))
            a["bufferView"] = len(views) - 1
    # Keep the four beam-end variants separate from the upright figures.
    for i, parts in variants.items():
        write(short if i == "short" else i, parts)
    names = {
        184: "L4_四层·角梁套兽",
        185: "L4_四层·卷尾脊兽",
        186: "L5_五层·青釉套兽",
        222: "L5_五层·灰陶套兽",
        short: "L4_四层·短吻套兽",
    }
    for i, name in names.items():
        meshes[i]["name"] = name
    for node in nodes[:-4]:
        i = node.get("mesh")
        if i not in names:
            continue
        _, y, _, w = node["rotation"]
        sector = round(np.arctan2(y, w) * 8 / np.pi) % 8
        if i == 186:
            i = 185
        elif i == 222 and sector in (1, 6):
            i = 186
        elif i == 184 and sector == 1:
            i = short
        node["mesh"] = i
        node["name"] = (
            names[i]
            + "·"
            + ("南偏东", "东偏南", "东偏北", "北偏东", "北偏西", "西偏北", "西偏南", "南偏西")[sector]
        )
    for node in nodes[-4:]:
        if "mesh" in node:
            node["mesh"] += 1
    for m in tail_mesh:
        for p in m["primitives"]:
            p["indices"] += 24
            for k in p["attributes"]:
                p["attributes"][k] += 24
    for a in tail_access + g["images"][-4:]:
        a["bufferView"] += 24
    meshes.extend(tail_mesh)
    access.extend(tail_access)
    views.extend(tail_view)
    block = bytearray()
    for i, v in enumerate(views):
        start = v.get("byteOffset", 0)
        part = changes.get(i, raw[start : start + v["byteLength"]])
        v.update(byteOffset=len(block), byteLength=len(part))
        block.extend(part)
        block.extend(bytes(-len(block) % 4))
    g["buffers"][0]["byteLength"] = len(block)
    txt = json.dumps(g, ensure_ascii=False, separators=(",", ":")).encode()
    txt += b" " * (-len(txt) % 4)
    with Path(output).open("wb") as f:
        f.write(struct.pack("<4sIII4s", b"glTF", 2, 28 + len(txt) + len(block), len(txt), b"JSON"))
        f.write(txt)
        f.write(struct.pack("<I4s", len(block), b"BIN\0"))
        f.write(block)


if __name__ == "__main__":
    rebuild(*sys.argv[1:])
