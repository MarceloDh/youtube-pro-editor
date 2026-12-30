import math
import os
import re
import subprocess
import requests
from PIL import Image, ImageDraw

ROOT = r"c:\Users\pinoc\Desktop\Vídeos YT"
BROLL_DIR = os.path.join(ROOT, "public", "broll")
OUT_DIR = os.path.join(ROOT, "out")
HEADERS = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"}
MP4_RE = re.compile(r"https://assets\.mixkit\.co/videos/\d+/\d+-720\.mp4")

# Borrar candidatos diurnos/autopista rechazados en auditoría visual
for bad in ("pm03_cand_fog.mp4", "pm03_cand_rain.mp4", "pm03_cand_rain_2.mp4", "pm03_cand_watch.mp4"):
    p = os.path.join(BROLL_DIR, bad)
    if os.path.exists(p):
        os.remove(p)
        print(f"[clean] Removed rejected: {bad}")

# Buscar clips oscuros/nocturnos reales en Mixkit (noche, lluvia nocturna, luna, fuego, reloj/tiempo, sombras, calle)
DARK_SLUGS = [
    ("pm03_cand_night", "night", 4),
    ("pm03_cand_moon", "moon", 3),
    ("pm03_cand_dark", "dark", 4),
    ("pm03_cand_sparks", "sparks", 3),
    ("pm03_cand_smoke", "smoke", 3),
    ("pm03_cand_storm", "storm", 3),
    ("pm03_cand_vintage", "vintage", 3),
    ("pm03_cand_rain_glass", "raindrops", 3),
]

used_urls = set()
for base_id, slug, want in DARK_SLUGS:
    url = f"https://mixkit.co/free-stock-video/{slug}/"
    try:
        r = requests.get(url, headers=HEADERS, timeout=15)
        if r.status_code != 200:
            continue
        urls = []
        for u in MP4_RE.findall(r.text):
            if u not in urls and u not in used_urls:
                urls.append(u)
            if len(urls) >= want + 2:
                break
        got = 0
        for u in urls:
            cid = base_id if got == 0 else f"{base_id}_{got + 1}"
            out_mp4 = os.path.join(BROLL_DIR, f"{cid}.mp4")
            if os.path.exists(out_mp4) and os.path.getsize(out_mp4) > 40_000:
                used_urls.add(u)
                got += 1
                if got >= want:
                    break
                continue
            try:
                tmp = out_mp4 + ".raw.mp4"
                resp = requests.get(u, headers=HEADERS, timeout=40)
                resp.raise_for_status()
                with open(tmp, "wb") as f:
                    f.write(resp.content)
                subprocess.run(
                    [
                        "ffmpeg", "-y", "-i", tmp, "-t", "5.5", "-an",
                        "-vf", "scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,fps=30",
                        "-c:v", "libx264", "-preset", "veryfast", "-crf", "23", "-pix_fmt", "yuv420p",
                        out_mp4,
                    ],
                    check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
                )
                os.remove(tmp)
                used_urls.add(u)
                got += 1
                print(f"[broll] Downloaded: {cid}.mp4 <- {slug}")
            except Exception as e:
                print(f"[broll] Fail {cid}: {e}")
            if got >= want:
                break
    except Exception as e:
        print(f"[mixkit] {slug} err: {e}")

# Generar contact sheet v2 de todos los pm03_cand_*.mp4
cands = sorted(f for f in os.listdir(BROLL_DIR) if f.startswith("pm03_cand_") and f.endswith(".mp4"))
cols = 4
rows = math.ceil(len(cands) / cols)
W, H = 380, 214
sheet = Image.new("RGB", (W * cols, H * rows), (12, 14, 18))
dr = ImageDraw.Draw(sheet)
for i, fn in enumerate(cands):
    cid = fn[:-4]
    mp4 = os.path.join(BROLL_DIR, fn)
    jpg = os.path.join(OUT_DIR, f"_tmp_{cid}.jpg")
    subprocess.run(
        ["ffmpeg", "-y", "-ss", "1.0", "-i", mp4, "-vframes", "1", "-vf", f"scale={W}:{H}", jpg],
        stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
    )
    if os.path.exists(jpg):
        im = Image.open(jpg).resize((W, H))
        x0, y0 = (i % cols) * W, (i // cols) * H
        sheet.paste(im, (x0, y0))
        dr.rectangle([x0 + 4, y0 + 4, x0 + 270, y0 + 25], fill=(0, 0, 0))
        dr.text((x0 + 8, y0 + 7), f"{i+1:02d} {cid}", fill=(254, 240, 138))
        os.remove(jpg)
out_img = os.path.join(OUT_DIR, "broll_audit_pm03_v2.png")
sheet.save(out_img)
print(f"[audit] Saved {out_img} ({len(cands)} clips)")
