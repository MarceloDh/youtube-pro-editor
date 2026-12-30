import os
import re
import shutil
import subprocess
import numpy as np
import requests
from PIL import Image

ROOT = r"c:\Users\pinoc\Desktop\Vídeos YT"
BROLL_DIR = os.path.join(ROOT, "public", "broll")
OUT_PREV = os.path.join(ROOT, "out", "preview")
os.makedirs(OUT_PREV, exist_ok=True)

HEADERS = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"}
MP4_RE = re.compile(r"https://assets\.mixkit\.co/videos/\d+/\d+-720\.mp4")

# 1) Buscar clips reales de lluvia nocturna oscura (cero verde diurno)
SLUGS = ["rain-at-night", "night-rain", "rain-window", "storm", "heavy-rain", "rain"]
cand_urls = []
for slug in SLUGS:
    try:
        r = requests.get(f"https://mixkit.co/free-stock-video/{slug}/", headers=HEADERS, timeout=15)
        if r.status_code != 200:
            continue
        for u in MP4_RE.findall(r.text):
            if u not in cand_urls:
                cand_urls.append((slug, u))
            if len(cand_urls) >= 18:
                break
    except Exception as e:
        print(f"[warn] {slug}: {e}")
    if len(cand_urls) >= 18:
        break

print(f"[rain] Found {len(cand_urls)} Mixkit rain candidates")

best = None
tmp_dir = os.path.join(ROOT, "out", "_rain_cands")
os.makedirs(tmp_dir, exist_ok=True)

for idx, (slug, url) in enumerate(cand_urls[:14]):
    raw_mp4 = os.path.join(tmp_dir, f"c{idx:02d}.mp4")
    jpg = os.path.join(tmp_dir, f"c{idx:02d}.jpg")
    try:
        resp = requests.get(url, headers=HEADERS, timeout=30)
        resp.raise_for_status()
        with open(raw_mp4, "wb") as f:
            f.write(resp.content)
        subprocess.run(
            ["ffmpeg", "-y", "-ss", "1.0", "-i", raw_mp4, "-vframes", "1", "-vf", "scale=480:270", jpg],
            check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
        )
        arr = np.asarray(Image.open(jpg).convert("RGB"), dtype=np.float32)
        mean_r = float(arr[:, :, 0].mean())
        mean_g = float(arr[:, :, 1].mean())
        mean_b = float(arr[:, :, 2].mean())
        luma = 0.299 * mean_r + 0.587 * mean_g + 0.114 * mean_b
        green_excess = mean_g - max(mean_r, mean_b)
        std_luma = float(arr.mean(axis=2).std())
        print(f"  [{idx:02d}] {slug:14s} luma={luma:5.1f} RGB=({mean_r:4.0f},{mean_g:4.0f},{mean_b:4.0f}) green_ex={green_excess:+5.1f} std={std_luma:4.1f} {url}")
        # Preferir genuinamente oscuro (luma < 85), sin exceso verde (green_excess <= 2) y con contraste visible (std > 14)
        score = luma + max(0.0, green_excess) * 8.0 + (40.0 if std_luma < 12 else 0.0)
        if best is None or score < best["score"]:
            best = {"score": score, "raw": raw_mp4, "url": url, "slug": slug, "luma": luma, "green_ex": green_excess}
        if luma < 52 and green_excess <= 1.5 and std_luma > 16:
            print(f"  -> Ideal dark night rain found early at idx {idx:02d}!")
            break
    except Exception as e:
        print(f"  [{idx:02d}] fail: {e}")

rain_out = os.path.join(BROLL_DIR, "pm04_broll_rain.mp4")
if best:
    print(f"[rain] Selected {best['url']} (luma={best['luma']:.1f}, green_ex={best['green_ex']:+.1f})")
    # Normalizar a 1920x1080 30fps con gradación nocturna profunda Art-Deco Noir (sin tintes verdes)
    vf = (
        "scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,fps=30,"
        "colorbalance=rs=-0.04:gs=-0.08:bs=0.10:rm=-0.03:gm=-0.06:bm=0.08,"
        "eq=brightness=-0.10:contrast=1.18:saturation=0.55:gamma=0.82"
    )
    subprocess.run(
        [
            "ffmpeg", "-y", "-i", best["raw"], "-t", "5.5", "-an",
            "-vf", vf,
            "-c:v", "libx264", "-preset", "veryfast", "-crf", "22", "-pix_fmt", "yuv420p",
            rain_out,
        ],
        check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
    )
    subprocess.run(
        ["ffmpeg", "-y", "-ss", "1.5", "-i", rain_out, "-vframes", "1", os.path.join(OUT_PREV, "fix_b003_rain.jpg")],
        check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
    )
    print(f"[rain] Updated {rain_out}")
shutil.rmtree(tmp_dir, ignore_errors=True)

# 2) Oscurecer b073 (pm04_broll_many_lights.mp4) en ~25% para evitar destello brusco
lights_path = os.path.join(BROLL_DIR, "pm04_broll_many_lights.mp4")
lights_tmp = lights_path + ".dark.mp4"
subprocess.run(
    [
        "ffmpeg", "-y", "-i", lights_path, "-an",
        "-vf", "eq=brightness=-0.16:gamma=0.75:contrast=1.06:saturation=0.88",
        "-c:v", "libx264", "-preset", "veryfast", "-crf", "22", "-pix_fmt", "yuv420p",
        lights_tmp,
    ],
    check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
)
os.replace(lights_tmp, lights_path)
subprocess.run(
    ["ffmpeg", "-y", "-ss", "1.5", "-i", lights_path, "-vframes", "1", os.path.join(OUT_PREV, "fix_b073_lights.jpg")],
    check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
)
print(f"[lights] Darkened {lights_path} by ~25%")
