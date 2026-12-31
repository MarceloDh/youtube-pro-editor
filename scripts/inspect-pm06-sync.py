import json, os, re, subprocess, requests, numpy as np
from PIL import Image

ROOT = r"c:\Users\pinoc\Desktop\Vídeos YT"
BROLL_DIR = os.path.join(ROOT, "public", "broll")
out_mp4 = os.path.join(BROLL_DIR, "pm06_broll_fireworks_2.mp4")

if not os.path.exists(out_mp4) or os.path.getsize(out_mp4) < 50_000:
    HEADERS = {"User-Agent": "Mozilla/5.0"}
    MP4_RE = re.compile(r"https://assets\.mixkit\.co/videos/\d+/\d+-720\.mp4")
    skip = {"https://assets.mixkit.co/videos/18045/18045-720.mp4", "https://assets.mixkit.co/videos/22799/22799-720.mp4"}
    cands = []
    for slug in ["new-year", "party", "sparkler", "bokeh", "night-sky"]:
        try:
            r = requests.get(f"https://mixkit.co/free-stock-video/{slug}/", headers=HEADERS, timeout=15)
            if r.status_code != 200:
                continue
            for u in MP4_RE.findall(r.text):
                if u not in skip and u not in cands:
                    cands.append(u)
                if len(cands) >= 10:
                    break
        except Exception:
            pass
    tmp_raw = os.path.join(ROOT, "out", "_fw2_raw.mp4")
    tmp_jpg = os.path.join(ROOT, "out", "_fw2_raw.jpg")
    best = None
    for u in cands[:8]:
        try:
            resp = requests.get(u, headers=HEADERS, timeout=30)
            resp.raise_for_status()
            with open(tmp_raw, "wb") as f:
                f.write(resp.content)
            subprocess.run(["ffmpeg", "-y", "-ss", "1.0", "-i", tmp_raw, "-vframes", "1", "-vf", "scale=480:270", tmp_jpg], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
            arr = np.asarray(Image.open(tmp_jpg).convert("RGB"), dtype=np.float32)
            luma = float((0.299*arr[:,:,0] + 0.587*arr[:,:,1] + 0.114*arr[:,:,2]).mean())
            green = float(arr[:,:,1].mean() - max(arr[:,:,0].mean(), arr[:,:,2].mean()))
            score = luma + max(0.0, green) * 10.0
            if best is None or score < best[0]:
                best = (score, u, luma)
            if luma < 75 and green <= 2.0:
                break
        except Exception:
            pass
    if best:
        resp = requests.get(best[1], headers=HEADERS, timeout=30)
        with open(tmp_raw, "wb") as f:
            f.write(resp.content)
        vf = "scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,fps=30,eq=brightness=-0.10:contrast=1.15:saturation=1.08:gamma=0.84"
        subprocess.run(["ffmpeg", "-y", "-i", tmp_raw, "-t", "5.5", "-an", "-vf", vf, "-c:v", "libx264", "-preset", "veryfast", "-crf", "22", "-pix_fmt", "yuv420p", out_mp4], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        print(f"[fw2] Saved {out_mp4} <- {best[1]} (luma={best[2]:.0f})")
    for f in (tmp_raw, tmp_jpg):
        if os.path.exists(f):
            os.remove(f)

d = json.load(open(os.path.join(ROOT, "src", "data", "transcript.json"), encoding="utf-8"))
ws = d["words"]
print(f"\n=== TRANSCRIPT: {d['durationSec']:.2f}s | {len(ws)} words ===")
buf = []
s0 = None
for i, w in enumerate(ws):
    if s0 is None:
        s0 = w["start"]
    buf.append(w["word"])
    if w["word"].endswith((".", "?", "!", "»", "...")) or len(buf) >= 16 or i == len(ws) - 1:
        print(f"[{s0:6.2f} - {w['end']:6.2f}] ({len(buf):2d}w) {' '.join(buf)}")
        buf = []
        s0 = None
