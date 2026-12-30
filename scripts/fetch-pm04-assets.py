import math
import os
import re
import shutil
import subprocess
import wave
import numpy as np
import requests
from PIL import Image, ImageDraw

ROOT = r"c:\Users\pinoc\Desktop\Vídeos YT"
BROLL_DIR = os.path.join(ROOT, "public", "broll")
MUSIC_DIR = os.path.join(ROOT, "public", "music", "pm04")
SFX_DIR = os.path.join(ROOT, "public", "sfx")
OUT_DIR = os.path.join(ROOT, "out")
os.makedirs(BROLL_DIR, exist_ok=True)
os.makedirs(MUSIC_DIR, exist_ok=True)
os.makedirs(SFX_DIR, exist_ok=True)
os.makedirs(OUT_DIR, exist_ok=True)

HEADERS = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"}
MP4_RE = re.compile(r"https://assets\.mixkit\.co/videos/\d+/\d+-720\.mp4")

# 1. Descargar candidatos B-roll coherentes con Hotel Art-Deco Noir (lluvia, hotel/pasillo, fuego/chimenea, ciudad noche, amanecer)
QUERIES = [
    ("pm04_cand_rain", "rain-night", 3),
    ("pm04_cand_rain2", "raindrops", 3),
    ("pm04_cand_fire", "fireplace", 3),
    ("pm04_cand_hotel", "hotel", 3),
    ("pm04_cand_city", "city-night", 3),
    ("pm04_cand_lights", "bokeh", 3),
    ("pm04_cand_candle", "candle", 2),
    ("pm04_cand_dawn", "sunrise", 3),
]

used_urls = set()
for base_id, slug, want in QUERIES:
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

# Generar hoja de auditoría visual
cands = sorted(f for f in os.listdir(BROLL_DIR) if f.startswith("pm04_cand_") and f.endswith(".mp4"))
if cands:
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
    audit_path = os.path.join(OUT_DIR, "broll_audit_pm04.png")
    sheet.save(audit_path)
    print(f"[audit] Saved {audit_path} ({len(cands)} candidates)")


# 2. Sintetizar música Art-Deco Noir minimalista (piano nocturno en Cm/Gm + cuerdas suaves)
def write_mp3(left, right, sr, mp3_path):
    wav_path = mp3_path + ".wav"
    peak = max(float(np.max(np.abs(left))), float(np.max(np.abs(right))), 1e-6)
    sc = 0.82 / peak
    stereo = np.stack([left * sc, right * sc], axis=1)
    pcm = np.clip(stereo * 32767.0, -32768, 32767).astype(np.int16)
    with wave.open(wav_path, "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(sr)
        wf.writeframes(pcm.tobytes())
    subprocess.run(["ffmpeg", "-y", "-i", wav_path, "-b:a", "160k", mp3_path], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    os.remove(wav_path)
    print(f"[music] Generated {mp3_path}")


def add_noir_piano(bl, br, sr, start_s, freq, dur_s=4.8, amp=0.2, pan=0.0):
    i0 = int(start_s * sr)
    n = int(min(dur_s * sr, len(bl) - i0))
    if n <= 0:
        return
    tt = np.arange(n, dtype=np.float32) / sr
    env = (1.0 - np.exp(-tt * 38.0)) * np.exp(-tt * 0.78)
    sig = (
        np.sin(2 * np.pi * freq * tt) * 0.74
        + np.sin(2 * np.pi * freq * 2.0 * tt) * 0.18 * np.exp(-tt * 1.5)
        + np.sin(2 * np.pi * freq * 3.0 * tt) * 0.05 * np.exp(-tt * 2.4)
    ) * env * amp
    bl[i0 : i0 + n] += sig * math.cos((pan + 1) * math.pi / 4)
    br[i0 : i0 + n] += sig * math.sin((pan + 1) * math.pi / 4)


def add_noir_pad(bl, br, sr, start_s, freqs, dur_s, amp=0.06):
    i0 = int(start_s * sr)
    n = int(min(dur_s * sr, len(bl) - i0))
    if n <= 0:
        return
    tt = np.arange(n, dtype=np.float32) / sr
    env = np.clip(np.minimum(1.0, tt / 2.2) * np.minimum(1.0, (dur_s - tt) / 2.4), 0.0, 1.0)
    sl = np.zeros(n, dtype=np.float32)
    sr_b = np.zeros(n, dtype=np.float32)
    for k, f in enumerate(freqs):
        det = 1.0 + (k % 2 * 2 - 1) * 0.0016
        sl += np.sin(2 * np.pi * f * tt) + 0.18 * np.sin(2 * np.pi * f * 2 * tt)
        sr_b += np.sin(2 * np.pi * f * det * tt) + 0.18 * np.sin(2 * np.pi * f * det * 2 * tt)
    bl[i0 : i0 + n] += sl * env * (amp / max(1, len(freqs)))
    br[i0 : i0 + n] += sr_b * env * (amp / max(1, len(freqs)))


SR = 44100

# Pista 1: Lobby lluvioso Art-Deco Noir (Cm9 -> Abmaj7 -> Fm9 -> G7b9, 125s)
d1 = 125.0
l1, r1 = np.zeros(int(SR * d1), dtype=np.float32), np.zeros(int(SR * d1), dtype=np.float32)
prog1 = [
    ([130.81, 196.00, 233.08, 293.66], [65.41, 130.81]),
    ([103.83, 155.56, 207.65, 246.94], [51.91, 103.83]),
    ([174.61, 207.65, 261.63, 311.13], [87.31, 130.81]),
    ([196.00, 246.94, 293.66, 311.13], [98.00, 146.83]),
]
tc, b = 0.6, 0
while tc < d1 - 6.0:
    ns, pd = prog1[b % len(prog1)]
    add_noir_pad(l1, r1, SR, tc, pd, 8.8, amp=0.055)
    for k, f in enumerate(ns):
        add_noir_piano(l1, r1, SR, tc + k * 2.0, f, dur_s=5.4, amp=0.19, pan=-0.22 + k * 0.14)
    tc += 8.4
    b += 1
write_mp3(l1, r1, SR, os.path.join(MUSIC_DIR, "01_pm04_rainy_lobby_piano.mp3"))

# Pista 2: Pasillo infinito hipnótico (Gm -> Eb -> Cm -> D7sus, 165s)
d2 = 165.0
l2, r2 = np.zeros(int(SR * d2), dtype=np.float32), np.zeros(int(SR * d2), dtype=np.float32)
prog2 = [
    ([196.00, 233.08, 293.66, 349.23], [98.00, 146.83, 196.00]),
    ([155.56, 196.00, 233.08, 293.66], [77.78, 116.54, 155.56]),
    ([130.81, 155.56, 196.00, 233.08], [65.41, 130.81, 155.56]),
    ([146.83, 196.00, 220.00, 261.63], [73.42, 110.00, 146.83]),
]
tc, b = 0.5, 0
while tc < d2 - 6.0:
    ns, pd = prog2[b % len(prog2)]
    add_noir_pad(l2, r2, SR, tc, pd, 9.2, amp=0.072)
    for k, f in enumerate(ns):
        add_noir_piano(l2, r2, SR, tc + k * 1.9, f, dur_s=5.0, amp=0.17, pan=0.22 - k * 0.14)
    tc += 8.6
    b += 1
write_mp3(l2, r2, SR, os.path.join(MUSIC_DIR, "02_pm04_infinite_corridor.mp3"))

# Pista 3: Amanecer frío tras la campana (piano sereno solitario, 75s)
d3 = 75.0
l3, r3 = np.zeros(int(SR * d3), dtype=np.float32), np.zeros(int(SR * d3), dtype=np.float32)
ns3 = [174.61, 220.00, 261.63, 293.66, 220.00, 196.00]
tc, b = 0.6, 0
while tc < d3 - 4.0:
    add_noir_pad(l3, r3, SR, tc, [87.31, 130.81], 7.0, amp=0.048)
    add_noir_piano(l3, r3, SR, tc, ns3[b % len(ns3)], dur_s=5.4, amp=0.18, pan=-0.1)
    add_noir_piano(l3, r3, SR, tc + 3.1, ns3[(b + 2) % len(ns3)] * 2.0, dur_s=4.2, amp=0.11, pan=0.15)
    tc += 6.6
    b += 1
write_mp3(l3, r3, SR, os.path.join(MUSIC_DIR, "03_pm04_dawn_aftermath.mp3"))

# Pista 4: Epílogo cálido + Outro Brrumario
ep_src = os.path.join(ROOT, "public", "music", "pm02", "06_epilogue_bluedream.mp3")
ep_dst = os.path.join(MUSIC_DIR, "04_pm04_epilogue_warm.mp3")
if os.path.exists(ep_src):
    shutil.copyfile(ep_src, ep_dst)
    print(f"[music] Copied warm epilogue -> {ep_dst}")


# 3. SFX nítidos de Hotel Art-Deco (hotel_bell.wav, elevator_ding.wav, key_jingle.wav)
def save_wav(samples, sr, path):
    peak = max(float(np.max(np.abs(samples))), 1e-6)
    pcm = np.clip((samples / peak) * 0.9 * 32767.0, -32768, 32767).astype(np.int16)
    with wave.open(path, "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(sr)
        wf.writeframes(pcm.tobytes())
    print(f"[sfx] Generated {path}")


# A) hotel_bell.wav (3.6s): campana de bronce resonante del check-out
tt = np.arange(int(SR * 3.6), dtype=np.float32) / SR
bell = np.zeros_like(tt)
for hit_t, gain in [(0.18, 1.0), (1.35, 0.72)]:
    mask = tt >= hit_t
    dt = tt[mask] - hit_t
    # Armónicos inarmónicos metálicos de campana de bronce real
    ring = (
        1.00 * np.sin(2 * np.pi * 1180.0 * dt) * np.exp(-dt * 1.45)
        + 0.62 * np.sin(2 * np.pi * 2385.0 * dt) * np.exp(-dt * 2.2)
        + 0.42 * np.sin(2 * np.pi * 3510.0 * dt) * np.exp(-dt * 3.1)
        + 0.28 * np.sin(2 * np.pi * 4920.0 * dt) * np.exp(-dt * 4.5)
        + 0.20 * np.sin(2 * np.pi * 590.0 * dt) * np.exp(-dt * 1.2)
    ) * (1.0 - np.exp(-dt * 450.0)) * gain
    bell[mask] += ring
save_wav(bell, SR, os.path.join(SFX_DIR, "hotel_bell.wav"))

# B) elevator_ding.wav (1.8s): timbre suave de ascensor vintage
tt = np.arange(int(SR * 1.8), dtype=np.float32) / SR
ding = (
    np.sin(2 * np.pi * 1568.0 * tt) * np.exp(-tt * 2.8)
    + 0.45 * np.sin(2 * np.pi * 3136.0 * tt) * np.exp(-tt * 4.5)
) * (1.0 - np.exp(-tt * 380.0))
save_wav(ding, SR, os.path.join(SFX_DIR, "elevator_ding.wav"))

# C) key_jingle.wav (1.2s): tintineo metálico de llave maestra de latón
tt = np.arange(int(SR * 1.2), dtype=np.float32) / SR
keys = np.zeros_like(tt)
for kt, f0, g in [(0.08, 3900.0, 0.8), (0.19, 5150.0, 1.0), (0.31, 4420.0, 0.72), (0.48, 3600.0, 0.55)]:
    m = tt >= kt
    dt = tt[m] - kt
    keys[m] += (np.sin(2 * np.pi * f0 * dt) + 0.5 * np.sin(2 * np.pi * (f0 * 1.37) * dt)) * np.exp(-dt * 26.0) * g
save_wav(keys, SR, os.path.join(SFX_DIR, "key_jingle.wav"))
print("[pm04-assets] DONE!")
