import os
import re
import shutil
import subprocess
import numpy as np
import requests
from PIL import Image, ImageDraw

ROOT = r"c:\Users\pinoc\Desktop\Vídeos YT"
BROLL_DIR = os.path.join(ROOT, "public", "broll")
TMP_DIR = os.path.join(ROOT, "out", "_pm07_broll_tmp")
os.makedirs(BROLL_DIR, exist_ok=True)
os.makedirs(TMP_DIR, exist_ok=True)

# Load .env for PEXELS_API_KEY
env_path = os.path.join(ROOT, ".env")
env_map = {}
if os.path.exists(env_path):
    with open(env_path, "r", encoding="utf-8") as f:
        for line in f:
            line = line.strip()
            if "=" in line and not line.startswith("#"):
                k, v = line.split("=", 1)
                env_map[k.strip()] = v.strip().strip('"').strip("'")

PEXELS_KEY = env_map.get("PEXELS_API_KEY", "").strip()
HEADERS = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"}
MP4_RE = re.compile(r"https://assets\.mixkit\.co/videos/\d+/\d+-720\.mp4")

SPECS = [
    ("pm07_broll_rain_glass",  "rain window night dark",       ["rain", "rain-on-glass"],         True,  "night_sea"),
    ("pm07_broll_dark_waves",  "dark ocean waves night sea",   ["ocean", "sea-waves", "waves"],   True,  "night_sea"),
    ("pm07_broll_fog_sea",     "foggy coast sea mist dark",    ["fog", "mist", "sea"],            True,  "night_sea"),
    ("pm07_broll_storm_surf",  "stormy ocean waves rocks",     ["storm", "ocean-waves"],          True,  "night_sea"),
    ("pm07_broll_flame_dark",  "match flame fire dark closeup",["fire", "flame", "candle"],       True,  "warm_dark"),
    ("pm07_broll_dawn_coast",  "calm ocean dawn sunrise mist", ["sunrise", "ocean-sunrise"],      False, "dawn_warm"),
]

used_urls = set()

def analyze_frame(mp4_path, tmp_jpg):
    subprocess.run(
        ["ffmpeg", "-y", "-ss", "1.0", "-i", mp4_path, "-vframes", "1", "-vf", "scale=480:270", tmp_jpg],
        check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
    )
    arr = np.asarray(Image.open(tmp_jpg).convert("RGB"), dtype=np.float32)
    mr, mg, mb = float(arr[:, :, 0].mean()), float(arr[:, :, 1].mean()), float(arr[:, :, 2].mean())
    luma = 0.299 * mr + 0.587 * mg + 0.114 * mb
    green_ex = mg - max(mr, mb)
    std = float(arr.mean(axis=2).std())
    return luma, green_ex, std

def grade_filter(mode):
    base = "scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,fps=30"
    if mode == "night_sea":
        return f"{base},colorbalance=rs=-0.16:gs=-0.06:bs=0.22:rm=-0.12:gm=-0.04:bm=0.16,eq=brightness=-0.22:contrast=1.22:saturation=0.46:gamma=0.68"
    if mode == "warm_dark":
        return f"{base},eq=brightness=-0.20:contrast=1.20:saturation=0.84:gamma=0.72"
    return f"{base},colorbalance=rs=0.04:gs=0.02:bs=0.06,eq=brightness=-0.08:contrast=1.08:saturation=0.82:gamma=0.88"

def search_pexels(query):
    if not PEXELS_KEY:
        return []
    try:
        r = requests.get(
            "https://api.pexels.com/videos/search",
            headers={"Authorization": PEXELS_KEY, "User-Agent": HEADERS["User-Agent"]},
            params={"query": query, "orientation": "landscape", "per_page": 10},
            timeout=15,
        )
        if r.status_code != 200:
            print(f"[pexels] HTTP {r.status_code} for '{query}'")
            return []
        out = []
        for v in r.json().get("videos", []):
            files = [f for f in v.get("video_files", []) if f.get("width", 0) >= 960 and f.get("link")]
            files.sort(key=lambda f: abs((f.get("width") or 1280) - 1280))
            if files:
                out.append(("pexels:" + query, files[0]["link"]))
        return out
    except Exception as e:
        print(f"[pexels] warn: {e}")
        return []

def search_mixkit(slugs):
    out = []
    for slug in slugs:
        try:
            r = requests.get(f"https://mixkit.co/free-stock-video/{slug}/", headers=HEADERS, timeout=15)
            if r.status_code != 200:
                continue
            for u in MP4_RE.findall(r.text):
                if u not in used_urls and u not in [x[1] for x in out]:
                    out.append(("mixkit:" + slug, u))
                if len(out) >= 8:
                    break
        except Exception as e:
            print(f"[mixkit] warn {slug}: {e}")
    return out

for out_id, pexels_q, mixkit_slugs, must_be_dark, mode in SPECS:
    out_mp4 = os.path.join(BROLL_DIR, f"{out_id}.mp4")
    if os.path.exists(out_mp4) and os.path.getsize(out_mp4) > 50_000:
        print(f"[broll] Exists: {out_id}.mp4")
        continue

    cands = search_pexels(pexels_q)
    if len(cands) < 4:
        cands.extend(search_mixkit(mixkit_slugs))
    cands = [c for c in cands if c[1] not in used_urls]

    best = None
    for idx, (src_label, u) in enumerate(cands[:8]):
        raw = os.path.join(TMP_DIR, f"{out_id}_{idx}.mp4")
        jpg = os.path.join(TMP_DIR, f"{out_id}_{idx}.jpg")
        try:
            resp = requests.get(u, headers=HEADERS, timeout=30)
            resp.raise_for_status()
            with open(raw, "wb") as f:
                f.write(resp.content)
            luma, green_ex, std = analyze_frame(raw, jpg)
            if std < 8.0:
                continue
            if must_be_dark:
                score = luma + max(0.0, green_ex) * 14.0 + (80.0 if luma > 125 else 0.0)
            else:
                score = abs(luma - 90.0) + max(0.0, green_ex) * 10.0
            if best is None or score < best["score"]:
                best = {"score": score, "raw": raw, "url": u, "src": src_label, "luma": luma, "green_ex": green_ex}
            if must_be_dark and luma < 65 and green_ex <= 1.5:
                break
        except Exception as e:
            print(f"  fail {out_id}[{idx}]: {e}")

    if best:
        used_urls.add(best["url"])
        subprocess.run(
            [
                "ffmpeg", "-y", "-i", best["raw"], "-t", "5.2", "-an",
                "-vf", grade_filter(mode),
                "-c:v", "libx264", "-preset", "veryfast", "-crf", "22", "-pix_fmt", "yuv420p",
                out_mp4,
            ],
            check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
        )
        print(f"[broll] OK {out_id}.mp4 <- {best['src']} (luma={best['luma']:.0f}, green={best['green_ex']:+.1f})")
    else:
        print(f"[broll] MISSING {out_id}")

sheet = Image.new("RGB", (1440, 620), (10, 14, 24))
draw = ImageDraw.Draw(sheet)
for idx, (out_id, _, _, _, _) in enumerate(SPECS):
    mp4 = os.path.join(BROLL_DIR, f"{out_id}.mp4")
    if not os.path.exists(mp4):
        continue
    thumb = os.path.join(TMP_DIR, f"chk_{out_id}.jpg")
    subprocess.run(
        ["ffmpeg", "-y", "-ss", "1.5", "-i", mp4, "-vframes", "1", "-vf", "scale=460:258", thumb],
        check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
    )
    im = Image.open(thumb).convert("RGB")
    col = idx % 3
    row = idx // 3
    x0 = 16 + col * 474
    y0 = 18 + row * 300
    sheet.paste(im, (x0, y0))
    draw.rectangle([x0, y0 + 258, x0 + 460, y0 + 286], fill=(18, 24, 38))
    draw.text((x0 + 10, y0 + 265), out_id, fill=(245, 235, 215))

sheet.save(os.path.join(ROOT, "out", "pm07_broll_check.png"))
shutil.rmtree(TMP_DIR, ignore_errors=True)
print("[broll] Done. Visual sheet: out/pm07_broll_check.png")
