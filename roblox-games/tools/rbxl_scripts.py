#!/usr/bin/env python3
"""Split the scripts out of a binary Roblox place (.rbxl) and put them back.

  python3 rbxl_scripts.py extract <game-folder>
      reads  <game-folder>/place.rbxl
      writes <game-folder>/scripts/**.lua and <game-folder>/scripts.json

  python3 rbxl_scripts.py build <game-folder> [out.rbxl]
      reads  place.rbxl + scripts.json + the .lua files
      writes out.rbxl (default <game-folder>/build/game.rbxl) with the edited code

Only script Source is changed. Parts, terrain, UI and everything else come
from place.rbxl untouched. Needs: pip install lz4 zstandard
"""
import json, os, re, struct, sys

import lz4.block
try:
    import zstandard
except ImportError:  # only needed for zstd-compressed chunks
    zstandard = None

MAGIC = b"<roblox!\x89\xff\r\n\x1a\n"
SCRIPT_CLASSES = {"Script": ".server.lua", "LocalScript": ".client.lua", "ModuleScript": ".lua"}


# ---------- low level ----------
def read_chunks(data):
    if not data.startswith(MAGIC):
        sys.exit("Not a binary .rbxl place file")
    header, pos, chunks = data[:32], 32, []
    while pos < len(data):
        start = pos
        name = data[pos:pos + 4]
        clen, ulen, _ = struct.unpack_from("<III", data, pos + 4)
        pos += 16
        if clen == 0:
            body = data[pos:pos + ulen]; pos += ulen
        else:
            raw = data[pos:pos + clen]; pos += clen
            if raw[:4] == b"\x28\xb5\x2f\xfd":
                body = zstandard.ZstdDecompressor().decompress(raw, max_output_size=ulen)
            else:
                body = lz4.block.decompress(raw, uncompressed_size=ulen)
        chunks.append([name, body, data[start:pos]])
        if name == b"END\x00":
            break
    return header, chunks


def write_chunks(header, chunks):
    out = bytearray(header)
    for name, body, raw in chunks:
        if raw is not None:  # unchanged chunk: copy the original bytes
            out += raw
        elif name == b"END\x00":
            out += name + struct.pack("<III", 0, len(body), 0) + body
        else:
            comp = lz4.block.compress(bytes(body), store_size=False)
            out += name + struct.pack("<III", len(comp), len(body), 0) + comp
    return bytes(out)


def rd_str(b, p):
    n = struct.unpack_from("<I", b, p)[0]
    return b[p + 4:p + 4 + n], p + 4 + n


def rd_ints(b, p, n, accumulate):
    vals = []
    for i in range(n):
        u = (b[p + i] << 24) | (b[p + n + i] << 16) | (b[p + 2 * n + i] << 8) | b[p + 3 * n + i]
        vals.append((u >> 1) ^ -(u & 1))
    if accumulate:
        s = 0
        for i, v in enumerate(vals):
            s += v; vals[i] = s
    return vals, p + 4 * n


# ---------- model ----------
def load(path):
    header, chunks = read_chunks(open(path, "rb").read())
    classes, ref_class, names, parent, sources = {}, {}, {}, {}, {}
    for idx, (name, b, _) in enumerate(chunks):
        if name == b"INST":
            cid = struct.unpack_from("<I", b, 0)[0]
            cname, p = rd_str(b, 4)
            p += 1  # object format
            n = struct.unpack_from("<I", b, p)[0]; p += 4
            refs, _ = rd_ints(b, p, n, True)
            classes[cid] = (cname.decode(), refs)
            for r in refs:
                ref_class[r] = cname.decode()
    for idx, (name, b, _) in enumerate(chunks):
        if name == b"PROP":
            cid = struct.unpack_from("<I", b, 0)[0]
            pname, p = rd_str(b, 4)
            ptype = b[p]; p += 1
            cname, refs = classes[cid]
            if ptype == 0x01 and pname in (b"Name", b"Source"):
                vals = []
                for _ in refs:
                    v, p = rd_str(b, p); vals.append(v)
                if pname == b"Name":
                    for r, v in zip(refs, vals):
                        names[r] = v.decode("utf-8", "replace")
                elif cname in SCRIPT_CLASSES:
                    sources[cid] = {"chunk": idx, "refs": refs, "vals": vals}
        elif name == b"PRNT":
            n = struct.unpack_from("<I", b, 1)[0]
            kids, p = rd_ints(b, 5, n, True)
            pars, _ = rd_ints(b, p, n, True)
            parent.update(zip(kids, pars))
    return header, chunks, classes, ref_class, names, parent, sources


def safe(s):
    s = re.sub(r'[<>:"/\\|?*\x00-\x1f]', "_", s).strip(" .")
    return s or "_"


# ---------- commands ----------
def extract(folder):
    header, chunks, classes, ref_class, names, parent, sources = load(os.path.join(folder, "place.rbxl"))

    def path_of(r):
        parts = []
        while r is not None and r != -1:
            parts.append(safe(names.get(r, "?")))
            r = parent.get(r)
        return list(reversed(parts))

    manifest, used = {}, set()
    for cid, s in sources.items():
        cname = classes[cid][0]
        for r, v in zip(s["refs"], s["vals"]):
            parts = path_of(r)
            # a script inside another script: keep it in a folder named after its parent
            rel = os.path.join(*parts) + SCRIPT_CLASSES[cname]
            base, n = rel, 2
            while rel.lower() in used:
                rel = base[: -len(SCRIPT_CLASSES[cname])] + f" ({n})" + SCRIPT_CLASSES[cname]; n += 1
            used.add(rel.lower())
            manifest[str(r)] = {"class": cname, "file": rel.replace(os.sep, "/")}
            full = os.path.join(folder, "scripts", rel)
            os.makedirs(os.path.dirname(full), exist_ok=True)
            with open(full, "wb") as f:
                f.write(v)
    with open(os.path.join(folder, "scripts.json"), "w") as f:
        json.dump(dict(sorted(manifest.items(), key=lambda kv: kv[1]["file"])), f, indent=1, ensure_ascii=False)
    print(f"{folder}: {len(manifest)} scripts extracted")


def build(folder, out=None):
    header, chunks, classes, ref_class, names, parent, sources = load(os.path.join(folder, "place.rbxl"))
    manifest = json.load(open(os.path.join(folder, "scripts.json")))
    changed = 0
    for cid, s in sources.items():
        body = bytearray(struct.pack("<I", cid))
        body += struct.pack("<I", len(b"Source")) + b"Source" + b"\x01"
        for r, old in zip(s["refs"], s["vals"]):
            entry = manifest.get(str(r))
            new = old
            if entry:
                fp = os.path.join(folder, "scripts", entry["file"])
                if os.path.exists(fp):
                    new = open(fp, "rb").read()
            changed += new != old
            body += struct.pack("<I", len(new)) + new
        if bytes(body) != chunks[s["chunk"]][1]:
            chunks[s["chunk"]][1] = bytes(body)
            chunks[s["chunk"]][2] = None  # re-encode only this chunk
    out = out or os.path.join(folder, "build", "game.rbxl")
    os.makedirs(os.path.dirname(out), exist_ok=True)
    with open(out, "wb") as f:
        f.write(write_chunks(header, chunks))
    print(f"{folder}: built {out} ({changed} scripts changed from place.rbxl)")


if __name__ == "__main__":
    if len(sys.argv) < 3 or sys.argv[1] not in ("extract", "build"):
        sys.exit(__doc__)
    (extract if sys.argv[1] == "extract" else build)(*sys.argv[2:])
