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
MUSIC_DIR = os.path.join(ROOT, "public", "music", "pm06")
SFX_DIR = os.path.join(ROOT, "public", "sfx")
TMP_DIR = os.path.join(ROOT, "out", "_pm06_broll_tmp")
os.makedirs(BROLL_DIR, exist_ok=True)
os.makedirs(MUSIC_DIR, exist_ok=True)
os.makedirs(SFX_DIR, exist_ok=True)
os.makedirs(TMP_DIR, exist_ok=True)

HEADERS = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"}
MP4_RE = re.compile(r"https://assets\.mixkit\.co/videos/\d+/\d+-720\.mp4")

SPECS = [
    ("pm06_broll_night_sea",    ["night-ocean", "sea-waves", "ocean-night", "waves"],   True,  "night_sea"),
    ("pm06_broll_woodwork",     ["carpentry", "woodworking", "wood", "workshop"],       True,  "warm_dark"),
    ("pm06_broll_ocean_waves",  ["dark-ocean", "water-night", "sea", "ocean"],          True,  "night_sea"),
    ("pm06_broll_sailing_dark", ["sailboat", "sailing", "boat", "harbor"],              True,  "night_sea"),
    ("pm06_broll_clock_night",  ["clock", "watch", "time", "pendulum"],                 True,  "warm_dark"),
    ("pm06_broll_sparks_gold",  ["sparkler", "sparks", "glitter", "fire-sparks"],       True,  "fireworks"),
    ("pm06_broll_fireworks_1",  ["fireworks", "new-year", "celebration"],               True,  "fireworks"),
    ("pm06_broll_fireworks_2",  ["fireworks-night", "fireworks", "night-lights"],       True,  "fireworks"),
    ("pm06_broll_newyear_dawn", ["ocean-sunrise", "sunrise-sea", "golden-sunrise", "sunrise"], False, "dawn_warm"),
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
        return f"{base},colorbalance=rs=-0.16:gs=-0.06:bs=0.20:rm=-0.12:gm=-0.05:bm=0.16,eq=brightness=-0.22:contrast=1.20:saturation=0.52:gamma=0.68"
    if mode == "warm_dark":
        return f"{base},eq=brightness=-0.18:contrast=1.18:saturation=0.78:gamma=0.74"
    if mode == "fireworks":
        return f"{base},eq=brightness=-0.08:contrast=1.14:saturation=1.08:gamma=0.86"
    return f"{base},eq=brightness=-0.06:contrast=1.08:saturation=0.95:gamma=0.90"

for out_id, slugs, must_be_dark, mode in SPECS:
    out_mp4 = os.path.join(BROLL_DIR, f"{out_id}.mp4")
    if os.path.exists(out_mp4) and os.path.getsize(out_mp4) > 50_000:
        print(f"[broll] Exists: {out_id}.mp4")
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
                if len(cands) >= 10:
                    break
        except Exception as e:
            print(f"[warn] {slug}: {e}")
        if len(cands) >= 10:
            break

    best = None
    for idx, (slug, u) in enumerate(cands[:8]):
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
                score = luma + max(0.0, green_ex) * 10.0 + (70.0 if luma > 125 else 0.0)
            else:
                score = abs(luma - 95.0) + max(0.0, green_ex) * 8.0
            if best is None or score < best["score"]:
                best = {"score": score, "raw": raw, "url": u, "slug": slug, "luma": luma, "green_ex": green_ex}
            if must_be_dark and luma < 68 and green_ex <= 2.0:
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
        print(f"[broll] OK {out_id}.mp4 <- {best['slug']} {best['url']} (luma={best['luma']:.0f}, green={best['green_ex']:+.1f})")
    else:
        print(f"[broll] ERROR: no candidates found for {out_id}")

shutil.rmtree(TMP_DIR, ignore_errors=True)

# 2. Sintetizar 4 pistas musicales originales libres de Content ID (Puerto Nocturno de Año Nuevo)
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

def add_piano(bl, br, sr, start_s, freq, dur_s=4.8, amp=0.2, pan=0.0):
    i0 = int(start_s * sr)
    n = int(min(dur_s * sr, len(bl) - i0))
    if n <= 0:
        return
    tt = np.arange(n, dtype=np.float32) / sr
    env = (1.0 - np.exp(-tt * 38.0)) * np.exp(-tt * 0.78)
    sig = (
        np.sin(2 * np.pi * freq * tt) * 0.74
        + np.sin(2 * np.pi * freq * 2.0 * tt) * 0.19 * np.exp(-tt * 1.4)
        + np.sin(2 * np.pi * freq * 3.0 * tt) * 0.05 * np.exp(-tt * 2.2)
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
        det = 1.0 + (k % 2 * 2 - 1) * 0.0017
        sl += np.sin(2 * np.pi * f * tt) + 0.16 * np.sin(2 * np.pi * f * 2 * tt)
        sr_b += np.sin(2 * np.pi * f * det * tt) + 0.16 * np.sin(2 * np.pi * f * det * 2 * tt)
    bl[i0 : i0 + n] += sl * env * (amp / max(1, len(freqs)))
    br[i0 : i0 + n] += sr_b * env * (amp / max(1, len(freqs)))

# Pista 1: Puerto nocturno de 31 de dic (Em9 -> Cmaj7 -> Am9 -> B7sus, 130s)
d1 = 130.0
l1, r1 = np.zeros(int(SR * d1), dtype=np.float32), np.zeros(int(SR * d1), dtype=np.float32)
prog1 = [
    ([164.81, 246.94, 293.66, 369.99], [82.41, 164.81]),
    ([130.81, 196.00, 246.94, 329.63], [65.41, 130.81]),
    ([220.00, 261.63, 329.63, 392.00], [110.00, 164.81]),
    ([123.47, 185.00, 246.94, 293.66], [61.74, 123.47]),
]
tc, b = 0.5, 0
while tc < d1 - 6.0:
    ns, pd = prog1[b % len(prog1)]
    add_pad(l1, r1, SR, tc, pd, 8.6, amp=0.055)
    for k, f in enumerate(ns):
        add_piano(l1, r1, SR, tc + k * 1.9, f, dur_s=5.1, amp=0.19, pan=-0.22 + k * 0.14)
    tc += 8.2
    b += 1
write_mp3(l1, r1, SR, os.path.join(MUSIC_DIR, "01_pm06_harbor_night_piano.mp3"))

# Pista 2: El acertijo de Teseo y la tensión del 1 de enero (Dm -> Bb -> Gm -> A7, 145s)
d2 = 145.0
l2, r2 = np.zeros(int(SR * d2), dtype=np.float32), np.zeros(int(SR * d2), dtype=np.float32)
prog2 = [
    ([146.83, 220.00, 261.63, 349.23], [73.42, 146.83]),
    ([116.54, 174.61, 220.00, 293.66], [58.27, 116.54]),
    ([196.00, 233.08, 293.66, 349.23], [98.00, 146.83]),
    ([220.00, 277.18, 329.63, 392.00], [110.00, 164.81]),
]
tc, b = 0.4, 0
while tc < d2 - 6.0:
    ns, pd = prog2[b % len(prog2)]
    add_pad(l2, r2, SR, tc, pd, 7.8, amp=0.068)
    for k, f in enumerate(ns):
        add_piano(l2, r2, SR, tc + k * 1.65, f, dur_s=4.4, amp=0.18, pan=0.22 - k * 0.14)
    tc += 7.0
    b += 1
write_mp3(l2, r2, SR, os.path.join(MUSIC_DIR, "02_pm06_theseus_riddle.mp3"))

# Pista 3: Claridad tras la medianoche (piano luminoso y emotivo en Gmaj7/Em9, 85s)
d3 = 85.0
l3, r3 = np.zeros(int(SR * d3), dtype=np.float32), np.zeros(int(SR * d3), dtype=np.float32)
prog3 = [
    ([196.00, 246.94, 293.66, 369.99], [98.00, 146.83]),
    ([164.81, 246.94, 293.66, 392.00], [82.41, 164.81]),
    ([130.81, 196.00, 246.94, 329.63], [65.41, 130.81]),
    ([146.83, 220.00, 293.66, 369.99], [73.42, 146.83]),
]
tc, b = 0.5, 0
while tc < d3 - 5.0:
    ns, pd = prog3[b % len(prog3)]
    add_pad(l3, r3, SR, tc, pd, 7.2, amp=0.052)
    for k, f in enumerate(ns):
        add_piano(l3, r3, SR, tc + k * 1.5, f, dur_s=4.8, amp=0.18, pan=-0.16 + k * 0.11)
    tc += 6.5
    b += 1
write_mp3(l3, r3, SR, os.path.join(MUSIC_DIR, "03_pm06_midnight_clarity.mp3"))

# Pista 4: Epílogo cálido Feliz Año Nuevo + Outro Brrumario
ep_src = os.path.join(ROOT, "public", "music", "pm02", "06_epilogue_bluedream.mp3")
ep_dst = os.path.join(MUSIC_DIR, "04_pm06_newyear_warm.mp3")
if os.path.exists(ep_src):
    shutil.copyfile(ep_src, ep_dst)
    print(f"[music] Copied warm epilogue -> {ep_dst}")

# 3. SFX Náuticos y de Medianoche de Año Nuevo (CC0 / 44.1 kHz)
def save_wav(samples, sr, path):
    peak = max(float(np.max(np.abs(samples))), 1e-6)
    pcm = np.clip((samples / peak) * 0.88 * 32767.0, -32768, 32767).astype(np.int16)
    with wave.open(path, "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(sr)
        wf.writeframes(pcm.tobytes())
    print(f"[sfx] Generated {path}")

# A) midnight_chimes.wav (4.0s): campanadas solemnes de bronce de torre del puerto a las 00:00
tt = np.arange(int(SR * 4.0), dtype=np.float32) / SR
chimes = np.zeros_like(tt)
for hit_t, gain in [(0.12, 1.0), (1.32, 0.92), (2.52, 0.85)]:
    m = tt >= hit_t
    dt = tt[m] - hit_t
    ring = (
        1.00 * np.sin(2 * np.pi * 440.0 * dt) * np.exp(-dt * 1.15)
        + 0.65 * np.sin(2 * np.pi * 882.0 * dt) * np.exp(-dt * 1.75)
        + 0.42 * np.sin(2 * np.pi * 1318.0 * dt) * np.exp(-dt * 2.4)
        + 0.28 * np.sin(2 * np.pi * 220.0 * dt) * np.exp(-dt * 0.95)
    ) * (1.0 - np.exp(-dt * 320.0)) * gain
    chimes[m] += ring
save_wav(chimes, SR, os.path.join(SFX_DIR, "midnight_chimes.wav"))

# B) hammer_nail.wav (1.4s): 2 golpes firmes de martillo sobre madera de roble
tt = np.arange(int(SR * 1.4), dtype=np.float32) / SR
rng = np.random.default_rng(13)
ham = np.zeros_like(tt)
for hit_t, g in [(0.16, 1.0), (0.68, 0.9)]:
    m = tt >= hit_t
    dt = tt[m] - hit_t
    thud = (
        0.75 * np.sin(2 * np.pi * 185.0 * dt) * np.exp(-dt * 32.0)
        + 0.50 * np.sin(2 * np.pi * 920.0 * dt) * np.exp(-dt * 55.0)
        + 0.35 * rng.normal(0, 0.6, len(dt)) * np.exp(-dt * 75.0)
    ) * g
    ham[m] += thud
save_wav(ham.astype(np.float32), SR, os.path.join(SFX_DIR, "hammer_nail.wav"))

# C) fireworks_distant.wav (3.2s): estallido elegante lejano con chisporroteo
tt = np.arange(int(SR * 3.2), dtype=np.float32) / SR
rng = np.random.default_rng(31)
fw = np.zeros_like(tt)
for hit_t, g in [(0.25, 1.0), (1.35, 0.78)]:
    m = tt >= hit_t
    dt = tt[m] - hit_t
    boom = np.sin(2 * np.pi * (76.0 - 25.0 * np.minimum(1.0, dt)) * dt) * np.exp(-dt * 5.2) * 0.85
    crackle = rng.normal(0, 0.35, len(dt)) * np.exp(-dt * 2.4) * (0.5 + 0.5 * np.sin(dt * 85.0))
    fw[m] += (boom + crackle) * g
save_wav(fw.astype(np.float32), SR, os.path.join(SFX_DIR, "fireworks_distant.wav"))

# D) harbor_waves.wav (3.4s): oleaje nocturno suave contra el muelle
tt = np.arange(int(SR * 3.4), dtype=np.float32) / SR
rng = np.random.default_rng(55)
raw_n = rng.normal(0, 1.0, len(tt)).astype(np.float32)
# Suavizado simple tipo filtro pasa-bajos para textura de ola
kernel = np.ones(180, dtype=np.float32) / 180.0
waves = np.convolve(raw_n, kernel, mode="same") * (0.45 + 0.55 * np.sin(np.pi * tt / 3.4))
save_wav(waves.astype(np.float32), SR, os.path.join(SFX_DIR, "harbor_waves.wav"))

print("[pm06-assets] DONE!")
