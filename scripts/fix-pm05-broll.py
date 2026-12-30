import os, re, shutil, subprocess, requests, numpy as np
from PIL import Image

ROOT = r"c:\Users\pinoc\Desktop\Vídeos YT"
BROLL_DIR = os.path.join(ROOT, "public", "broll")
TMP = os.path.join(ROOT, "out", "_pm05_fix_broll")
os.makedirs(TMP, exist_ok=True)

HEADERS = {"User-Agent": "Mozilla/5.0"}
MP4_RE = re.compile(r"https://assets\.mixkit\.co/videos/\d+/\d+-720\.mp4")

def fetch_dark_unique(target_name, slugs, skip_urls, grade_vf):
    cands = []
    for slug in slugs:
        try:
            r = requests.get(f"https://mixkit.co/free-stock-video/{slug}/", headers=HEADERS, timeout=15)
            if r.status_code != 200:
                continue
            for u in MP4_RE.findall(r.text):
                if u not in skip_urls and u not in [x[1] for x in cands]:
                    cands.append((slug, u))
                if len(cands) >= 12:
                    break
        except Exception:
            pass
    best = None
    for idx, (slug, u) in enumerate(cands[:10]):
        raw = os.path.join(TMP, f"{target_name}_{idx}.mp4")
        jpg = os.path.join(TMP, f"{target_name}_{idx}.jpg")
        try:
            resp = requests.get(u, headers=HEADERS, timeout=30)
            resp.raise_for_status()
            with open(raw, "wb") as f:
                f.write(resp.content)
            subprocess.run(["ffmpeg", "-y", "-ss", "1.0", "-i", raw, "-vframes", "1", "-vf", "scale=480:270", jpg], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
            arr = np.asarray(Image.open(jpg).convert("RGB"), dtype=np.float32)
            mr, mg, mb = float(arr[:,:,0].mean()), float(arr[:,:,1].mean()), float(arr[:,:,2].mean())
            luma = 0.299*mr + 0.587*mg + 0.114*mb
            warm_ex = mr - mb  # penalize orange sunset clips!
            green_ex = mg - max(mr, mb)
            std = float(arr.mean(axis=2).std())
            if std < 10:
                continue
            score = luma + max(0.0, warm_ex) * 2.5 + max(0.0, green_ex) * 8.0 + (80.0 if luma > 105 else 0.0)
            print(f"  {target_name}[{idx}] {slug:14s} luma={luma:5.1f} R={mr:4.0f} G={mg:4.0f} B={mb:4.0f} score={score:5.1f}")
            if best is None or score < best["score"]:
                best = {"score": score, "raw": raw, "url": u, "slug": slug, "luma": luma}
            if luma < 65 and warm_ex < 8 and green_ex < 3:
                break
        except Exception as e:
            print(f"  fail {target_name}[{idx}]: {e}")
    if best:
        skip_urls.add(best["url"])
        out_mp4 = os.path.join(BROLL_DIR, f"{target_name}.mp4")
        subprocess.run(
            ["ffmpeg", "-y", "-i", best["raw"], "-t", "5.5", "-an", "-vf", grade_vf, "-c:v", "libx264", "-preset", "veryfast", "-crf", "22", "-pix_fmt", "yuv420p", out_mp4],
            check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
        )
        print(f"[fix] Replaced {target_name}.mp4 <- {best['slug']} {best['url']} (luma={best['luma']:.1f})")

used = {"https://assets.mixkit.co/videos/28844/28844-720.mp4"}

cold_night_vf = (
    "scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,fps=30,"
    "colorbalance=rs=-0.10:gs=-0.04:bs=0.14:rm=-0.08:gm=-0.03:bm=0.12,"
    "eq=brightness=-0.14:contrast=1.18:saturation=0.45:gamma=0.76"
)

fetch_dark_unique("pm05_broll_snow_night",  ["snow", "winter", "blizzard"], used, cold_night_vf)
fetch_dark_unique("pm05_broll_winter_pass", ["forest-night", "night-sky", "stars", "moon"], used, cold_night_vf)
fetch_dark_unique("pm05_broll_rail_night",  ["night-city", "night-road", "subway", "traffic-night"], used, cold_night_vf)

shutil.rmtree(TMP, ignore_errors=True)
print("[pm05-broll-fix] ALL 3 REPLACED!")
