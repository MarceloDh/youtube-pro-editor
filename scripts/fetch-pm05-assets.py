import math
import os
import re
import shutil
import subprocess
import wave
import numpy as np
import requests
from PIL import Image

ROOT = r"c:\Users\pinoc\Desktop\Vídeos YT"
BROLL_DIR = os.path.join(ROOT, "public", "broll")
MUSIC_DIR = os.path.join(ROOT, "public", "music", "pm05")
SFX_DIR = os.path.join(ROOT, "public", "sfx")
TMP_DIR = os.path.join(ROOT, "out", "_pm05_broll_tmp")
os.makedirs(BROLL_DIR, exist_ok=True)
os.makedirs(MUSIC_DIR, exist_ok=True)
os.makedirs(SFX_DIR, exist_ok=True)
os.makedirs(TMP_DIR, exist_ok=True)

HEADERS = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"}
MP4_RE = re.compile(r"https://assets\.mixkit\.co/videos/\d+/\d+-720\.mp4")

# 9 B-roll clips únicos para pm05 (7 nocturnos/oscuros + 2 amanecer dorado solo para el Epílogo)
SPECS = [
    ("pm05_broll_snow_night",    ["snow-night", "snowfall", "winter-night"], True,  "cold"),
    ("pm05_broll_warm_bokeh",    ["warm-lights", "city-lights", "bokeh"],    True,  "warm"),
    ("pm05_broll_winter_pass",   ["snowy-forest", "winter-trees", "snow"],   True,  "cold"),
    ("pm05_broll_rail_night",    ["train", "railway", "night-drive"],        True,  "cold"),
    ("pm05_broll_steam_dark",    ["smoke", "steam", "fog-night"],            True,  "cold"),
    ("pm05_broll_furnace_fire",  ["fire-sparks", "embers", "campfire"],      True,  "fire"),
    ("pm05_broll_dawn_cold",     ["blue-hour", "morning-mist", "dawn"],      False, "dawn_cold"),
    ("pm05_broll_golden_winter", ["winter-sunrise", "golden-hour", "sunlight"], False, "dawn_warm"),
    ("pm05_broll_sunrise_open",  ["sunrise-mountains", "sunrise", "morning-sky"], False, "dawn_warm"),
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
    if mode == "cold":
        return f"{base},colorbalance=rs=-0.05:gs=-0.06:bs=0.10:rm=-0.04:gm=-0.05:bm=0.09,eq=brightness=-0.16:contrast=1.16:saturation=0.58:gamma=0.76"
    if mode == "warm":
        return f"{base},eq=brightness=-0.15:contrast=1.12:saturation=0.86:gamma=0.78"
    if mode == "fire":
        return f"{base},eq=brightness=-0.12:contrast=1.18:saturation=1.08:gamma=0.80"
    if mode == "dawn_cold":
        return f"{base},eq=brightness=-0.08:contrast=1.08:saturation=0.85:gamma=0.88"
    return f"{base},eq=brightness=-0.06:contrast=1.08:saturation=0.95:gamma=0.90"

manifest_sources = {}

for out_id, slugs, must_be_dark, mode in SPECS:
    out_mp4 = os.path.join(BROLL_DIR, f"{out_id}.mp4")
    if os.path.exists(out_mp4) and os.path.getsize(out_mp4) > 50_000:
        print(f"[broll] Already exists: {out_id}.mp4")
        manifest_sources[out_id] = "Mixkit (CC0 / Free Stock)"
        continue

    cands = []
    for slug in slugs:
        try:
            r = requests.get(f"https://mixkit.co/free-stock-video/{slug}/", headers=HEADERS, timeout=15)
            if r.status_code != 200:
                continue
            for u in MP4_RE.findall(r.text):
                if u not in used_urls and u not in [x[1] for x in cands]:
                    cands.append((slug, u))
                if len(cands) >= 8:
                    break
        except Exception as e:
            print(f"[warn] {slug}: {e}")
        if len(cands) >= 8:
            break

    best = None
    for idx, (slug, u) in enumerate(cands[:6]):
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
                # Penalizar frames diurnos muy brillantes o verdes
                score = luma + max(0.0, green_ex) * 10.0 + (50.0 if luma > 130 else 0.0)
            else:
                # Amanecer: preferir luminosidad media-suave sin verde fuerte
                score = abs(luma - 95.0) + max(0.0, green_ex) * 8.0
            if best is None or score < best["score"]:
                best = {"score": score, "raw": raw, "url": u, "slug": slug, "luma": luma, "green_ex": green_ex}
            if must_be_dark and luma < 72 and green_ex <= 2.0:
                break
        except Exception as e:
            print(f"  fail {out_id}[{idx}]: {e}")

    if best:
        used_urls.add(best["url"])
        subprocess.run(
            [
                "ffmpeg", "-y", "-i", best["raw"], "-t", "5.5", "-an",
                "-vf", grade_filter(mode),
                "-c:v", "libx264", "-preset", "veryfast", "-crf", "22", "-pix_fmt", "yuv420p",
                out_mp4,
            ],
            check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
        )
        manifest_sources[out_id] = f"Mixkit ({best['slug']}) · {best['url']}"
        print(f"[broll] OK {out_id}.mp4 <- {best['slug']} (luma={best['luma']:.0f}, green={best['green_ex']:+.1f})")
    else:
        print(f"[broll] ERROR: no candidates found for {out_id}")

shutil.rmtree(TMP_DIR, ignore_errors=True)

# 2. Sintetizar 4 pistas musicales originales libres de Content ID (Expreso Nocturno Invernal)
SR = 44100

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

def add_piano(bl, br, sr, start_s, freq, dur_s=4.6, amp=0.2, pan=0.0):
    i0 = int(start_s * sr)
    n = int(min(dur_s * sr, len(bl) - i0))
    if n <= 0:
        return
    tt = np.arange(n, dtype=np.float32) / sr
    env = (1.0 - np.exp(-tt * 38.0)) * np.exp(-tt * 0.82)
    sig = (
        np.sin(2 * np.pi * freq * tt) * 0.72
        + np.sin(2 * np.pi * freq * 2.0 * tt) * 0.20 * np.exp(-tt * 1.4)
        + np.sin(2 * np.pi * freq * 3.0 * tt) * 0.06 * np.exp(-tt * 2.2)
    ) * env * amp
    bl[i0 : i0 + n] += sig * math.cos((pan + 1) * math.pi / 4)
    br[i0 : i0 + n] += sig * math.sin((pan + 1) * math.pi / 4)

def add_pad(bl, br, sr, start_s, freqs, dur_s, amp=0.06):
    i0 = int(start_s * sr)
    n = int(min(dur_s * sr, len(bl) - i0))
    if n <= 0:
        return
    tt = np.arange(n, dtype=np.float32) / sr
    env = np.clip(np.minimum(1.0, tt / 2.2) * np.minimum(1.0, (dur_s - tt) / 2.2), 0.0, 1.0)
    sl = np.zeros(n, dtype=np.float32)
    sr_b = np.zeros(n, dtype=np.float32)
    for k, f in enumerate(freqs):
        det = 1.0 + (k % 2 * 2 - 1) * 0.0018
        sl += np.sin(2 * np.pi * f * tt) + 0.16 * np.sin(2 * np.pi * f * 2 * tt)
        sr_b += np.sin(2 * np.pi * f * det * tt) + 0.16 * np.sin(2 * np.pi * f * det * 2 * tt)
    bl[i0 : i0 + n] += sl * env * (amp / max(1, len(freqs)))
    br[i0 : i0 + n] += sr_b * env * (amp / max(1, len(freqs)))

# Pista 1: Piano invernal nocturno con pulso sutil (Dm9 -> Bbmaj7 -> Gm9 -> A7sus, 130s)
d1 = 130.0
l1, r1 = np.zeros(int(SR * d1), dtype=np.float32), np.zeros(int(SR * d1), dtype=np.float32)
prog1 = [
    ([146.83, 220.00, 261.63, 329.63], [73.42, 146.83]),
    ([116.54, 174.61, 220.00, 293.66], [58.27, 116.54]),
    ([196.00, 233.08, 293.66, 349.23], [98.00, 146.83]),
    ([220.00, 261.63, 293.66, 329.63], [110.00, 164.81]),
]
tc, b = 0.5, 0
while tc < d1 - 6.0:
    ns, pd = prog1[b % len(prog1)]
    add_pad(l1, r1, SR, tc, pd, 8.6, amp=0.055)
    for k, f in enumerate(ns):
        add_piano(l1, r1, SR, tc + k * 1.9, f, dur_s=5.0, amp=0.19, pan=-0.2 + k * 0.13)
    tc += 8.0
    b += 1
write_mp3(l1, r1, SR, os.path.join(MUSIC_DIR, "01_pm05_winter_express_piano.mp3"))

# Pista 2: Pasillo apresurado (pulso de prisa creciente, Am -> F -> Dm -> E7, 155s)
d2 = 155.0
l2, r2 = np.zeros(int(SR * d2), dtype=np.float32), np.zeros(int(SR * d2), dtype=np.float32)
prog2 = [
    ([220.00, 261.63, 329.63, 392.00], [110.00, 164.81]),
    ([174.61, 220.00, 261.63, 329.63], [87.31, 130.81]),
    ([146.83, 174.61, 220.00, 261.63], [73.42, 110.00]),
    ([164.81, 196.00, 246.94, 293.66], [82.41, 123.47]),
]
tc, b = 0.4, 0
while tc < d2 - 6.0:
    ns, pd = prog2[b % len(prog2)]
    add_pad(l2, r2, SR, tc, pd, 7.6, amp=0.07)
    for k, f in enumerate(ns):
        add_piano(l2, r2, SR, tc + k * 1.55, f, dur_s=4.2, amp=0.18, pan=0.22 - k * 0.14)
    tc += 6.6
    b += 1
write_mp3(l2, r2, SR, os.path.join(MUSIC_DIR, "02_pm05_hurried_corridor.mp3"))

# Pista 3: Amanecer frío en la locomotora (minimalista, reflexivo, 75s)
d3 = 75.0
l3, r3 = np.zeros(int(SR * d3), dtype=np.float32), np.zeros(int(SR * d3), dtype=np.float32)
ns3 = [196.00, 220.00, 261.63, 293.66, 220.00, 174.61]
tc, b = 0.6, 0
while tc < d3 - 4.0:
    add_pad(l3, r3, SR, tc, [98.00, 146.83], 7.0, amp=0.048)
    add_piano(l3, r3, SR, tc, ns3[b % len(ns3)], dur_s=5.4, amp=0.17, pan=-0.12)
    add_piano(l3, r3, SR, tc + 3.2, ns3[(b + 2) % len(ns3)] * 2.0, dur_s=4.2, amp=0.10, pan=0.15)
    tc += 6.8
    b += 1
write_mp3(l3, r3, SR, os.path.join(MUSIC_DIR, "03_pm05_terminal_dawn.mp3"))

# Pista 4: Epílogo cálido + Outro Brrumario
ep_src = os.path.join(ROOT, "public", "music", "pm02", "06_epilogue_bluedream.mp3")
ep_dst = os.path.join(MUSIC_DIR, "04_pm05_warm_window.mp3")
if os.path.exists(ep_src):
    shutil.copyfile(ep_src, ep_dst)
    print(f"[music] Copied warm epilogue -> {ep_dst}")

# 3. SFX Ferroviarios originales (train_whistle.wav, ticket_punch.wav, iron_door.wav, train_brake.wav)
def save_wav(samples, sr, path):
    peak = max(float(np.max(np.abs(samples))), 1e-6)
    pcm = np.clip((samples / peak) * 0.88 * 32767.0, -32768, 32767).astype(np.int16)
    with wave.open(path, "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(sr)
        wf.writeframes(pcm.tobytes())
    print(f"[sfx] Generated {path}")

# A) train_whistle.wav (2.6s): silbato cálido lejano de vapor en acorde menor melancólico
tt = np.arange(int(SR * 2.6), dtype=np.float32) / SR
env_w = np.clip(tt / 0.25, 0, 1) * np.clip((2.6 - tt) / 0.8, 0, 1)
noise_w = np.random.default_rng(7).normal(0, 0.04, len(tt)).astype(np.float32)
whistle = (
    0.55 * np.sin(2 * np.pi * 311.13 * tt)
    + 0.42 * np.sin(2 * np.pi * 392.00 * tt)
    + 0.30 * np.sin(2 * np.pi * 466.16 * tt)
    + 0.14 * np.sin(2 * np.pi * 622.25 * tt)
    + noise_w
) * env_w
save_wav(whistle, SR, os.path.join(SFX_DIR, "train_whistle.wav"))

# B) ticket_punch.wav (0.55s): chasquido metálico seco de perforador de boletos
tt = np.arange(int(SR * 0.55), dtype=np.float32) / SR
punch = np.zeros_like(tt)
for t0, f0, g in [(0.05, 2900.0, 1.0), (0.085, 4200.0, 0.65)]:
    m = tt >= t0
    dt = tt[m] - t0
    punch[m] += (np.sin(2 * np.pi * f0 * dt) + 0.5 * np.sin(2 * np.pi * (f0 * 1.48) * dt)) * np.exp(-dt * 65.0) * g
save_wav(punch, SR, os.path.join(SFX_DIR, "ticket_punch.wav"))

# C) iron_door.wav (1.8s): compuerta pesada de hierro abriéndose con golpe grave
tt = np.arange(int(SR * 1.8), dtype=np.float32) / SR
rng = np.random.default_rng(19)
rumble = np.sin(2 * np.pi * (88.0 - 20.0 * tt / 1.8) * tt) * np.exp(-tt * 2.1) * 0.8
creak = np.sin(2 * np.pi * (340.0 + 45.0 * np.sin(tt * 9.0)) * tt) * np.exp(-((tt - 0.55) ** 2) / 0.12) * 0.25
clank = (np.sin(2 * np.pi * 190.0 * tt) + 0.4 * rng.normal(0, 0.3, len(tt))) * np.exp(-tt * 14.0) * 0.6
save_wav((rumble + creak + clank).astype(np.float32), SR, os.path.join(SFX_DIR, "iron_door.wav"))

# D) train_brake.wav (3.2s): chillido metálico cinematográfico de freno ferroviario + vapor
tt = np.arange(int(SR * 3.2), dtype=np.float32) / SR
rng = np.random.default_rng(42)
env_b = np.clip(tt / 0.18, 0, 1) * np.exp(-tt * 0.72)
screech = (
    0.42 * np.sin(2 * np.pi * (1680.0 - 180.0 * tt / 3.2) * tt)
    + 0.28 * np.sin(2 * np.pi * (2410.0 - 240.0 * tt / 3.2) * tt)
    + 0.18 * np.sin(2 * np.pi * 92.0 * tt)
    + 0.22 * rng.normal(0, 0.5, len(tt)) * np.exp(-tt * 0.9)
) * env_b
save_wav(screech.astype(np.float32), SR, os.path.join(SFX_DIR, "train_brake.wav"))

print("[pm05-assets] DONE!")
