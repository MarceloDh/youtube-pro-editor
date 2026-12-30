import glob
import json
import os
import tarfile

ROOT = r"c:\Users\pinoc\Desktop\Vídeos YT"
PUB = os.path.join(ROOT, "public")
OUT_TAR = os.path.join(ROOT, "out", "pm03_stage", "assets.tar.gz")
os.makedirs(os.path.dirname(OUT_TAR), exist_ok=True)

with open(os.path.join(ROOT, "src", "data", "assets-manifest.json"), encoding="utf-8") as f:
    manifest = json.load(f)

files = [os.path.join(PUB, "audio", "voiceover.mp3")]
for m in manifest.get("music", []):
    p = os.path.join(PUB, m["file"].replace("/", os.sep))
    assert os.path.exists(p), f"Missing music: {p}"
    files.append(p)
for p in sorted(glob.glob(os.path.join(PUB, "sfx", "*.wav"))):
    files.append(p)
for rel in manifest.get("broll", {}).values():
    p = os.path.join(PUB, rel.replace("/", os.sep))
    assert os.path.exists(p), f"Missing broll: {p}"
    files.append(p)
for rel in manifest.get("textures", []):
    p = os.path.join(PUB, rel.replace("/", os.sep))
    if os.path.exists(p):
        files.append(p)

seen = set()
uniq = []
for fpath in files:
    if fpath not in seen:
        seen.add(fpath)
        uniq.append(fpath)

with tarfile.open(OUT_TAR, "w:gz") as tar:
    for fpath in uniq:
        arcname = os.path.relpath(fpath, PUB).replace(os.sep, "/")
        assert not arcname.startswith("public/"), f"Bad arcname: {arcname}"
        tar.add(fpath, arcname=arcname)

print(f"[pack] Created {OUT_TAR} ({os.path.getsize(OUT_TAR)/(1024*1024):.2f} MB, {len(uniq)} files)")
