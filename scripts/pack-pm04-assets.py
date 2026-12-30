import os
import tarfile

ROOT = r"c:\Users\pinoc\Desktop\Vídeos YT"
PUB = os.path.join(ROOT, "public")
STAGE = os.path.join(ROOT, "out", "pm04_stage")
os.makedirs(STAGE, exist_ok=True)
OUT_TAR = os.path.join(STAGE, "assets.tar.gz")

PATHS = [
    os.path.join(PUB, "audio", "voiceover.mp3"),
]

# Música pm04
music_dir = os.path.join(PUB, "music", "pm04")
if os.path.isdir(music_dir):
    for f in sorted(os.listdir(music_dir)):
        if f.endswith(".mp3"):
            PATHS.append(os.path.join(music_dir, f))

# SFX
sfx_dir = os.path.join(PUB, "sfx")
if os.path.isdir(sfx_dir):
    for f in sorted(os.listdir(sfx_dir)):
        if f.endswith(".wav") or f.endswith(".mp3"):
            PATHS.append(os.path.join(sfx_dir, f))

# B-roll pm04 (los 9 clips)
broll_dir = os.path.join(PUB, "broll")
if os.path.isdir(broll_dir):
    for f in sorted(os.listdir(broll_dir)):
        if f.startswith("pm04_broll_") and f.endswith(".mp4"):
            PATHS.append(os.path.join(broll_dir, f))

# Texturas de papel / grano
tex_dir = os.path.join(PUB, "textures")
if os.path.isdir(tex_dir):
    for f in sorted(os.listdir(tex_dir)):
        if f.endswith(".jpg") or f.endswith(".png"):
            PATHS.append(os.path.join(tex_dir, f))

with tarfile.open(OUT_TAR, "w:gz") as tf:
    for p in PATHS:
        if not os.path.exists(p):
            print(f"[pack] WARN missing: {p}")
            continue
        arcname = os.path.relpath(p, PUB).replace(os.sep, "/")
        tf.add(p, arcname=arcname)
        print(f"  + {arcname} ({os.path.getsize(p):,} bytes)")

sz_mb = os.path.getsize(OUT_TAR) / (1024 * 1024)
print(f"[pack] Created {OUT_TAR} ({sz_mb:.2f} MB, {len(PATHS)} entries)")
