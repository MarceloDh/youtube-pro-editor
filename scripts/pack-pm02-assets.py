import glob
import json
import os
import tarfile

ROOT = r"c:\Users\pinoc\Desktop\Vídeos YT"
PUB = os.path.join(ROOT, "public")
OUT_TAR = os.path.join(ROOT, "out", "pm02_stage", "assets.tar.gz")
os.makedirs(os.path.dirname(OUT_TAR), exist_ok=True)

with open(os.path.join(ROOT, "src", "data", "assets-manifest.json"), encoding="utf-8") as f:
    manifest = json.load(f)

files = []
# 1. Voiceover
files.append(os.path.join(PUB, "audio", "voiceover.mp3"))
# 2. Music tracks from manifest
for m in manifest.get("music", []):
    p = os.path.join(PUB, m["file"].replace("/", os.sep))
    assert os.path.exists(p), f"Missing music: {p}"
    assert "musette" not in p.lower(), f"Forbidden musette in pack: {p}"
    files.append(p)
# 3. SFX
for p in sorted(glob.glob(os.path.join(PUB, "sfx", "*.wav"))):
    files.append(p)
# 4. Verified B-roll from manifest
for rel in manifest.get("broll", {}).values():
    p = os.path.join(PUB, rel.replace("/", os.sep))
    assert os.path.exists(p), f"Missing broll: {p}"
    files.append(p)
# 5. Textures
for rel in manifest.get("textures", []):
    p = os.path.join(PUB, rel.replace("/", os.sep))
    if os.path.exists(p):
        files.append(p)

# Deduplicate preserving order
seen = set()
unique_files = []
for fpath in files:
    if fpath not in seen:
        seen.add(fpath)
        unique_files.append(fpath)

with tarfile.open(OUT_TAR, "w:gz") as tar:
    for fpath in unique_files:
        arcname = os.path.relpath(fpath, PUB).replace(os.sep, "/")
        assert not arcname.startswith("public/"), f"Bad arcname: {arcname}"
        tar.add(fpath, arcname=arcname)

size_mb = os.path.getsize(OUT_TAR) / (1024 * 1024)
print(f"[pack] Created {OUT_TAR} ({size_mb:.2f} MB, {len(unique_files)} files)")
with tarfile.open(OUT_TAR, "r:gz") as tar:
    for m in tar.getmembers():
        print(f"  - {m.name} ({m.size/1024:.0f} KB)")
