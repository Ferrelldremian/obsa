# lists small, freely licensed models made for phones
import json, urllib.request as u
def get(p): return json.load(u.urlopen("https://huggingface.co/api/" + p, timeout=60))
for m in get("models?author=litert-community&limit=500&full=true"):
    if m.get("gated"): continue
    lic = [t for t in m.get("tags", []) if t.startswith("license:")]
    try: fs = [f for f in get(f"models/{m['id']}/tree/main") if f["path"].endswith(".litertlm") and 5e7 < f["size"] < 1.3e9]
    except Exception: continue
    if fs and not any(x in m["id"].lower() for x in ("asr", "embed", "tts", "ocr", "vl", "whisper")): print(m["id"], lic, [(f["path"], f["size"] // 1000000) for f in fs if not any(x in f["path"] for x in ("mt6", "sm8", "qualcomm", "mediatek"))])
