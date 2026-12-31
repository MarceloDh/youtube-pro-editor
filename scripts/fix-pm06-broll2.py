import os, re, shutil, subprocess, requests, numpy as np
from PIL import Image

ROOT = r"c:\Users\pinoc\Desktop\Vídeos YT"
BROLL_DIR = os.path.join(ROOT, "public", "broll")
TMP = os.path.join(ROOT, "out", "_pm06_fix2")
os.makedirs(TMP, exist_ok=True)
HEADERS = {"User-Agent": "Mozilla/5.0"}
MP4_RE = re.compile(r"https://assets\.mixkit\.co/videos/\d+/\d+-720\.mp4")

def pick(target_name, slugs, skip, vf):
    cands = []
    for slug in slugs:
        try:
            r = requests.get(f"https://mixkit.co/free-stock-video/{slug}/", headers=HEADERS, timeout=15)
            if r.status_code != 200:
                continue
            for u in MP4_RE.findall(r.text):
                if u not in skip and u not in [x[1] for x in cands]:
                    cands.append((slug, u))
                if len(cands) >= 10:
                    break
        except Exception:
            pass
    best = None
    for idx, (slug, u) in enumerate(cands[:8]):
        raw = os.path.join(TMP, f"{target_name}_{idx}.mp4")
        jpg = os.path.join(TMP, f"{target_name}_{idx}.jpg")
        try:
            resp = requests.get(u, headers=HEADERS, timeout=30)
            resp.raise_for_status()
            with open(raw, "wb") as f:
                f.write(resp.content)
            subprocess.run(["ffmpeg", "-y", "-ss", "1.5", "-i", raw, "-vframes", "1", "-vf", "scale=480:270", jpg], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
            arr = np.asarray(Image.open(jpg).convert("RGB"), dtype=np.float32)
            mr, mg, mb = float(arr[:,:,0].mean()), float(arr[:,:,1].mean()), float(arr[:,:,2].mean())
            luma = 0.299*mr + 0.587*mg + 0.114*mb
            std = float(arr.mean(axis=2).std())
            if std < 12:
                continue
            score = luma + max(0.0, mg - max(mr, mb)) * 8.0 + (60.0 if luma > 110 else 0.0)
            if best is None or score < best["score"]:
                best = {"score": score, "raw": raw, "url": u, "slug": slug, "luma": luma}
            if luma < 65:
                break
        except Exception:
            pass
    if best:
        skip.add(best["url"])
        out_mp4 = os.path.join(BROLL_DIR, f"{target_name}.mp4")
        subprocess.run(["ffmpeg", "-y", "-i", best["raw"], "-t", "5.5", "-an", "-vf", vf, "-c:v", "libx264", "-preset", "veryfast", "-crf", "22", "-pix_fmt", "yuv420p", out_mp4], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        print(f"[fix] {target_name}.mp4 <- {best['slug']} {best['url']} (luma={best['luma']:.1f})")

used = {
    "https://assets.mixkit.co/videos/47291/47291-720.mp4",
    "https://assets.mixkit.co/videos/18045/18045-720.mp4",
    "https://assets.mixkit.co/videos/14116/14116-720.mp4",
    "https://assets.mixkit.co/videos/22799/22799-720.mp4",
}

pick(
    "pm06_broll_woodwork",
    ["wood", "craftsman", "lantern", "candle"],
    used,
    "scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,fps=30,eq=brightness=-0.16:contrast=1.18:saturation=0.82:gamma=0.76",
)
pick(
    "pm06_broll_fireworks_1",
    ["firework", "celebration", "festival", "lights-night"],
    used,
    "scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,fps=30,eq=brightness=-0.08:contrast=1.16:saturation=1.1:gamma=0.86",
)
shutil.rmtree(TMP, ignore_errors=True)
