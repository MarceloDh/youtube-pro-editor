import math
import os
import re
import shutil
import struct
import subprocess
import wave
import requests
from PIL import Image, ImageDraw, ImageFont

ROOT = r"c:\Users\pinoc\Desktop\Vídeos YT"
BROLL_DIR = os.path.join(ROOT, "public", "broll")
MUSIC_DIR = os.path.join(ROOT, "public", "music", "pm02")
OUT_DIR = os.path.join(ROOT, "out")
HEADERS = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"}

# 1. Eliminar TODOS los clips diurnos, urbanos o de playa fuera de contexto
REMOVE_BROLL = [
    "pm02_alone_bench.mp4",
    "pm02_alone_bench_2.mp4",
    "pm02_footprints_walk.mp4",
    "pm02_footprints_walk_2.mp4",
    "pm02_rain_leaves.mp4",
    "pm02_rain_leaves_2.mp4",
    "pm02_mist_trees.mp4",
    "pm02_phone_night.mp4",
    "pm02_sunlight_trees.mp4",
    "pm02_sunlight_trees_2.mp4",
]
for fn in REMOVE_BROLL:
    p = os.path.join(BROLL_DIR, fn)
    if os.path.exists(p):
        os.remove(p)
        print(f"[clean] Deleted off-context clip: {fn}")

# 2. Descargar clips estrictamente NOCTURNOS / OSCUROS de Mixkit (bosque noche, estrellas, chispas, sombras)
MP4_RE = re.compile(r"https://assets\.mixkit\.co/videos/\d+/\d+-720\.mp4")
DARK_QUERIES = [
    ("pm02_dark_stars", "night-sky", 3),
    ("pm02_dark_sparks", "sparks", 3),
    ("pm02_dark_campfire", "campfire", 3),
    ("pm02_dark_forest_mist", "forest-night", 3),
    ("pm02_dark_smoke", "dark-smoke", 2),
    ("pm02_dark_shadow", "dark", 3),
]

used_urls = set()
for base_id, slug, want in DARK_QUERIES:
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
                print(f"[broll] Downloaded dark clip: {cid}.mp4 <- {slug}")
            except Exception as e:
                print(f"[broll] Fail {cid}: {e}")
            if got >= want:
                break
    except Exception as e:
        print(f"[mixkit] {slug} err: {e}")

# 3. Reemplazar 03_ch2_musette.mp3 (acordeón francés alegre) por música oscura ambiental 100% libre de Content ID
musette_path = os.path.join(MUSIC_DIR, "03_ch2_musette.mp3")
if os.path.exists(musette_path):
    os.remove(musette_path)
    print("[music] Removed French accordion 03_ch2_musette.mp3")

dark_mp3 = os.path.join(MUSIC_DIR, "03_ch2_dark_suspense.mp3")
# Sintetizar una pista oscura cinematográfica original (100% CC0 propia: cello drone en Re menor + notas espaciadas de piano grave + viento nocturno sutil, 130s)
sr = 44100
dur_s = 130.0
n_samples = int(sr * dur_s)
raw_wav = os.path.join(MUSIC_DIR, "03_ch2_dark_suspense.wav")

# Frecuencias en Re menor oscuro: D2=73.42, A2=110.0, D3=146.83, F3=174.61, E3=164.81, Bb2=116.54, C#3=138.59
piano_events = [
    (2.0, 146.83), (8.5, 174.61), (15.0, 164.81), (22.0, 116.54),
    (29.0, 110.00), (36.5, 146.83), (44.0, 138.59), (51.5, 146.83),
    (60.0, 174.61), (67.5, 164.81), (75.0, 116.54), (82.5, 110.00),
    (90.0, 146.83), (98.0, 138.59), (106.0, 116.54), (114.0, 110.00),
    (121.0, 146.83),
]

import numpy as np

t = np.linspace(0, dur_s, n_samples, endpoint=False, dtype=np.float32)
# Cello drone grave (D2 + A2 suave con respiración lenta)
lfo1 = 0.65 + 0.35 * np.sin(2 * np.pi * 0.055 * t)
lfo2 = 0.55 + 0.45 * np.sin(2 * np.pi * 0.037 * t + 1.1)
cello = (
    0.26 * np.sin(2 * np.pi * 73.42 * t) * lfo1
    + 0.14 * np.sin(2 * np.pi * 146.83 * t + 0.3) * lfo1
    + 0.08 * np.sin(2 * np.pi * 220.0 * t) * lfo2
    + 0.15 * np.sin(2 * np.pi * 110.0 * t) * lfo2
    + 0.09 * np.sin(2 * np.pi * 116.54 * t) * np.maximum(0, np.sin(2 * np.pi * 0.025 * t))
)

# Notas de piano grave con ataque suave y caída larga
piano = np.zeros(n_samples, dtype=np.float32)
for start_t, freq in piano_events:
    i0 = int(start_t * sr)
    i1 = min(n_samples, i0 + int(6.5 * sr))
    lt = np.linspace(0, (i1 - i0) / sr, i1 - i0, endpoint=False, dtype=np.float32)
    env = (1.0 - np.exp(-lt / 0.045)) * np.exp(-lt / 2.2)
    tone = (
        0.55 * np.sin(2 * np.pi * freq * lt)
        + 0.25 * np.sin(2 * np.pi * (freq * 2.0) * lt) * np.exp(-lt / 1.1)
        + 0.10 * np.sin(2 * np.pi * (freq * 3.0) * lt) * np.exp(-lt / 0.6)
    )
    piano[i0:i1] += 0.24 * env * tone

# Pulso grave sutil de tensión (sub-latido lejano cada 2.4s)
pulse = 0.08 * np.sin(2 * np.pi * 55.0 * t) * np.exp(-((t % 2.4) / 0.35))

mix_l = cello + piano * 0.95 + pulse
mix_r = cello * 0.96 + np.roll(piano, int(0.018 * sr)) * 0.95 + pulse
# Fade in/out suave
fade = int(3.0 * sr)
mix_l[:fade] *= np.linspace(0, 1, fade, dtype=np.float32)
mix_r[:fade] *= np.linspace(0, 1, fade, dtype=np.float32)
mix_l[-fade:] *= np.linspace(1, 0, fade, dtype=np.float32)
mix_r[-fade:] *= np.linspace(1, 0, fade, dtype=np.float32)

peak = max(float(np.max(np.abs(mix_l))), float(np.max(np.abs(mix_r))), 1e-6)
mix_l = (mix_l / peak * 0.85 * 32767).astype(np.int16)
mix_r = (mix_r / peak * 0.85 * 32767).astype(np.int16)
stereo = np.empty(n_samples * 2, dtype=np.int16)
stereo[0::2] = mix_l
stereo[1::2] = mix_r

with wave.open(raw_wav, "wb") as wf:
    wf.setnchannels(2)
    wf.setsampwidth(2)
    wf.setframerate(sr)
    wf.writeframes(stereo.tobytes())

subprocess.run(
    [
        "ffmpeg", "-y", "-i", raw_wav,
        "-af", "lowpass=f=2400,aecho=0.8:0.75:120|240:0.25|0.18,loudnorm=I=-16:TP=-1.5:LRA=11",
        "-ar", "44100", "-b:a", "192k", dark_mp3,
    ],
    check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
)
os.remove(raw_wav)
print(f"[music] Created original dark cello/piano suspense track -> {dark_mp3}")

# 4. Generar hoja de auditoría visual de todos los clips pm02_*.mp4 actuales
clips = sorted([fn for fn in os.listdir(BROLL_DIR) if fn.startswith("pm02_") and fn.endswith(".mp4")])
tmp_dir = os.path.join(OUT_DIR, "pm02_audit_v2_tmp")
os.makedirs(tmp_dir, exist_ok=True)
thumbs = []
for fn in clips:
    cid = fn[:-4]
    jpg = os.path.join(tmp_dir, f"{cid}.jpg")
    subprocess.run(
        ["ffmpeg", "-y", "-ss", "1.0", "-i", os.path.join(BROLL_DIR, fn), "-vframes", "1", "-q:v", "4", jpg],
        check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
    )
    thumbs.append((cid, jpg))

cols = 4
rows = max(1, (len(thumbs) + cols - 1) // cols)
tw, th = 420, 236
sheet = Image.new("RGB", (cols * tw, rows * th), (12, 12, 16))
draw = ImageDraw.Draw(sheet)
try:
    font = ImageFont.truetype("arial.ttf", 18)
except Exception:
    font = ImageFont.load_default()

for idx, (cid, jpg) in enumerate(thumbs):
    im = Image.open(jpg).convert("RGB").resize((tw, th), Image.Resampling.LANCZOS)
    x0, y0 = (idx % cols) * tw, (idx // cols) * th
    sheet.paste(im, (x0, y0))
    draw.rectangle([x0, y0, x0 + tw, y0 + 28], fill=(12, 12, 16))
    draw.text((x0 + 8, y0 + 4), f"{idx+1:02d} {cid}", fill=(253, 224, 71), font=font)

out_audit = os.path.join(OUT_DIR, "broll_audit_pm02_v2.png")
sheet.save(out_audit, "PNG")
shutil.rmtree(tmp_dir, ignore_errors=True)
print(f"[audit] Saved {len(thumbs)} clips -> {out_audit}")
