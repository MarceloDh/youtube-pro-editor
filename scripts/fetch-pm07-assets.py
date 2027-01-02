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
MUSIC_DIR = os.path.join(ROOT, "public", "music", "pm07")
SFX_DIR = os.path.join(ROOT, "public", "sfx")
TMP_DIR = os.path.join(ROOT, "out", "_pm07_broll_tmp")
os.makedirs(BROLL_DIR, exist_ok=True)
os.makedirs(MUSIC_DIR, exist_ok=True)
os.makedirs(SFX_DIR, exist_ok=True)
os.makedirs(TMP_DIR, exist_ok=True)

HEADERS = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"}
MP4_RE = re.compile(r"https://assets\.mixkit\.co/videos/\d+/\d+-720\.mp4")

# Solo 6 clips estrictamente costeros/nocturnos (si alguno falla auditoría visual, se reemplaza por animación SVG)
SPECS = [
    ("pm07_broll_rain_glass",   ["rain-on-window", "rain-window", "rain-night"],          True,  "night_sea"),
    ("pm07_broll_dark_waves",   ["dark-ocean", "stormy-ocean", "ocean-waves-night"],      True,  "night_sea"),
    ("pm07_broll_fog_sea",      ["foggy-ocean", "mist-sea", "sea-fog", "ocean-mist"],     True,  "night_sea"),
    ("pm07_broll_storm_surf",   ["storm-waves", "rough-sea", "ocean-storm"],              True,  "night_sea"),
    ("pm07_broll_flame_dark",   ["match-flame", "candle-flame-dark", "fire-dark"],        True,  "warm_dark"),
    ("pm07_broll_dawn_coast",   ["ocean-sunrise", "misty-morning-sea", "calm-ocean"],     False, "dawn_warm"),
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
        return f"{base},colorbalance=rs=-0.16:gs=-0.06:bs=0.22:rm=-0.12:gm=-0.04:bm=0.16,eq=brightness=-0.22:contrast=1.22:saturation=0.48:gamma=0.68"
    if mode == "warm_dark":
        return f"{base},eq=brightness=-0.20:contrast=1.20:saturation=0.84:gamma=0.72"
    return f"{base},colorbalance=rs=0.04:gs=0.02:bs=0.06,eq=brightness=-0.08:contrast=1.08:saturation=0.82:gamma=0.88"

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
                score = luma + max(0.0, green_ex) * 14.0 + (80.0 if luma > 120 else 0.0)
            else:
                score = abs(luma - 90.0) + max(0.0, green_ex) * 10.0
            if best is None or score < best["score"]:
                best = {"score": score, "raw": raw, "url": u, "slug": slug, "luma": luma, "green_ex": green_ex}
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
        print(f"[broll] OK {out_id}.mp4 <- {best['slug']} {best['url']} (luma={best['luma']:.0f}, green={best['green_ex']:+.1f})")
    else:
        print(f"[broll] ERROR: no candidates found for {out_id}")

# Generar hoja de revisión visual 2x3 de los 6 clips B-roll para auditoría estricta
sheet = Image.new("RGB", (1440, 620), (10, 14, 24))
draw = ImageDraw.Draw(sheet)
for idx, (out_id, _, _, _) in enumerate(SPECS):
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
print("[broll] Saved visual check sheet out/pm07_broll_check.png")
shutil.rmtree(TMP_DIR, ignore_errors=True)

# 2. Sintetizar 4 pistas musicales originales nocturnas minimalistas (100% libres de Content ID)
SR = 44100

def write_mp3(left, right, sr, mp3_path):
    wav_path = mp3_path + ".wav"
    peak = max(float(np.max(np.abs(left))), float(np.max(np.abs(right))), 1e-6)
    sc = 0.80 / peak
    stereo = np.stack([left * sc, right * sc], axis=1)
    pcm = np.clip(stereo * 32767.0, -32768, 32767).astype(np.int16)
    with wave.open(wav_path, "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(sr)
        wf.writeframes(pcm.tobytes())
    subprocess.run(["ffmpeg", "-y", "-i", wav_path, "-b:a", "160k", mp3_path], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    os.remove(wav_path)
    print(f"[music] Generated {os.path.basename(mp3_path)}")

def add_piano(bl, br, sr, start_s, freq, dur_s=5.2, amp=0.18, pan=0.0):
    i0 = int(start_s * sr)
    n = int(min(dur_s * sr, len(bl) - i0))
    if n <= 0:
        return
    tt = np.arange(n, dtype=np.float32) / sr
    env = (1.0 - np.exp(-tt * 34.0)) * np.exp(-tt * 0.72)
    sig = (
        np.sin(2 * np.pi * freq * tt) * 0.76
        + np.sin(2 * np.pi * freq * 2.0 * tt) * 0.18 * np.exp(-tt * 1.5)
        + np.sin(2 * np.pi * freq * 3.0 * tt) * 0.04 * np.exp(-tt * 2.3)
    ) * env * amp
    bl[i0 : i0 + n] += sig * math.cos((pan + 1) * math.pi / 4)
    br[i0 : i0 + n] += sig * math.sin((pan + 1) * math.pi / 4)

def add_pad(bl, br, sr, start_s, freqs, dur_s, amp=0.05):
    i0 = int(start_s * sr)
    n = int(min(dur_s * sr, len(bl) - i0))
    if n <= 0:
        return
    tt = np.arange(n, dtype=np.float32) / sr
    att = np.minimum(1.0, tt / 2.2)
    rel = np.minimum(1.0, (dur_s - tt) / 2.2)
    env = np.maximum(0.0, np.minimum(att, rel))
    sig = np.zeros(n, dtype=np.float32)
    for f in freqs:
        sig += np.sin(2 * np.pi * f * tt) + 0.14 * np.sin(2 * np.pi * (f * 2.0) * tt)
    sig = (sig / max(1, len(freqs))) * env * amp
    bl[i0 : i0 + n] += sig
    br[i0 : i0 + n] += sig

# Track 1: Piano nocturno costero minimalista (Dm - Bb - F - C)
dur = 64.0
bl, br = np.zeros(int(dur * SR), dtype=np.float32), np.zeros(int(dur * SR), dtype=np.float32)
chords1 = [
    ([146.83, 220.00, 293.66], [293.66, 349.23, 440.00, 329.63]),
    ([116.54, 174.61, 233.08], [233.08, 293.66, 349.23, 293.66]),
    ([174.61, 220.00, 261.63], [261.63, 349.23, 440.00, 349.23]),
    ([130.81, 196.00, 261.63], [261.63, 329.63, 392.00, 329.63]),
]
for bar in range(16):
    pad_f, arp = chords1[bar % 4]
    t0 = bar * 4.0
    add_pad(bl, br, SR, t0, pad_f, 4.4, amp=0.052)
    add_piano(bl, br, SR, t0, pad_f[0] * 0.5, dur_s=5.0, amp=0.19, pan=-0.2)
    for k, fn in enumerate(arp):
        add_piano(bl, br, SR, t0 + k * 0.95 + 0.15, fn, dur_s=3.8, amp=0.13, pan=(-0.25 if k % 2 == 0 else 0.25))
write_mp3(bl, br, SR, os.path.join(MUSIC_DIR, "01_pm07_cliff_night_piano.mp3"))

# Track 2: Tensión en la niebla (cuerdas graves + notas solitarias espaciadas)
bl, br = np.zeros(int(dur * SR), dtype=np.float32), np.zeros(int(dur * SR), dtype=np.float32)
chords2 = [
    ([110.00, 164.81, 220.00], [329.63, 293.66]),
    ([103.83, 155.56, 207.65], [311.13, 261.63]),
    ([98.00, 146.83, 196.00],  [293.66, 246.94]),
    ([110.00, 164.81, 220.00], [261.63, 220.00]),
]
for bar in range(16):
    pad_f, notes = chords2[bar % 4]
    t0 = bar * 4.0
    add_pad(bl, br, SR, t0, pad_f, 4.6, amp=0.068)
    add_piano(bl, br, SR, t0 + 0.3, notes[0], dur_s=4.2, amp=0.11, pan=-0.18)
    add_piano(bl, br, SR, t0 + 2.4, notes[1], dur_s=3.6, amp=0.10, pan=0.18)
write_mp3(bl, br, SR, os.path.join(MUSIC_DIR, "02_pm07_fog_tension.mp3"))

# Track 3: Rescate en tormenta y luz renaciendo
bl, br = np.zeros(int(dur * SR), dtype=np.float32), np.zeros(int(dur * SR), dtype=np.float32)
chords3 = [
    ([146.83, 220.00, 293.66], [293.66, 349.23, 440.00, 523.25, 440.00, 349.23]),
    ([130.81, 196.00, 261.63], [261.63, 329.63, 392.00, 523.25, 392.00, 329.63]),
    ([116.54, 174.61, 233.08], [233.08, 293.66, 349.23, 440.00, 349.23, 293.66]),
    ([174.61, 220.00, 261.63], [261.63, 349.23, 440.00, 523.25, 440.00, 349.23]),
]
for bar in range(16):
    pad_f, arp = chords3[bar % 4]
    t0 = bar * 4.0
    add_pad(bl, br, SR, t0, pad_f, 4.3, amp=0.062)
    add_piano(bl, br, SR, t0, pad_f[0] * 0.5, dur_s=4.5, amp=0.20, pan=0.0)
    for k, fn in enumerate(arp):
        add_piano(bl, br, SR, t0 + k * 0.64, fn, dur_s=2.6, amp=0.125, pan=(-0.22 if k % 2 == 0 else 0.22))
write_mp3(bl, br, SR, os.path.join(MUSIC_DIR, "03_pm07_storm_rescue.mp3"))

# Track 4: Amanecer y cartas del muelle (cálido, sereno, F mayor / Dm9)
bl, br = np.zeros(int(dur * SR), dtype=np.float32), np.zeros(int(dur * SR), dtype=np.float32)
chords4 = [
    ([174.61, 220.00, 261.63, 329.63], [349.23, 440.00, 523.25, 440.00]),
    ([130.81, 196.00, 261.63, 329.63], [329.63, 392.00, 523.25, 392.00]),
    ([146.83, 220.00, 261.63, 349.23], [293.66, 349.23, 440.00, 523.25]),
    ([116.54, 174.61, 233.08, 293.66], [293.66, 349.23, 440.00, 349.23]),
]
for bar in range(16):
    pad_f, arp = chords4[bar % 4]
    t0 = bar * 4.0
    add_pad(bl, br, SR, t0, pad_f, 4.5, amp=0.056)
    add_piano(bl, br, SR, t0, pad_f[0] * 0.5, dur_s=5.2, amp=0.18, pan=-0.12)
    for k, fn in enumerate(arp):
        add_piano(bl, br, SR, t0 + k * 0.96 + 0.1, fn, dur_s=4.2, amp=0.135, pan=(-0.2 if k % 2 == 0 else 0.2))
write_mp3(bl, br, SR, os.path.join(MUSIC_DIR, "04_pm07_dawn_letters_warm.mp3"))

# 3. Sintetizar 8 foley diegéticos realistas en public/sfx/ (CERO pops/pings/whooshes de app)
rng = np.random.default_rng(707)

def save_wav(path, sig):
    peak = max(float(np.max(np.abs(sig))), 1e-6)
    pcm = np.clip((sig / peak) * 0.85 * 32767.0, -32768, 32767).astype(np.int16)
    with wave.open(path, "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        wf.writeframes(pcm.tobytes())
    print(f"[foley] Generated {os.path.basename(path)}")

def lowpass(x, alpha=0.08):
    y = np.zeros_like(x)
    acc = 0.0
    for i in range(len(x)):
        acc += alpha * (x[i] - acc)
        y[i] = acc
    return y

# 1) rain_glass.wav (4.0s suave lluvia sobre cristal)
t = np.arange(int(4.0 * SR), dtype=np.float32) / SR
noise = rng.normal(0, 1, len(t)).astype(np.float32)
rain = lowpass(noise, 0.18) - lowpass(noise, 0.03)
for drop_t in rng.uniform(0.1, 3.8, 42):
    i0 = int(drop_t * SR)
    n = min(int(0.035 * SR), len(t) - i0)
    td = np.arange(n, dtype=np.float32) / SR
    rain[i0:i0+n] += np.sin(2 * np.pi * rng.uniform(1100, 2400) * td) * np.exp(-td * 95) * 0.32
env = np.minimum(1.0, t / 0.3) * np.minimum(1.0, (4.0 - t) / 0.4)
save_wav(os.path.join(SFX_DIR, "rain_glass.wav"), rain * env)

# 2) coastal_wind.wav (4.0s viento costero grave)
noise2 = rng.normal(0, 1, len(t)).astype(np.float32)
wind = lowpass(lowpass(noise2, 0.035), 0.025) * (0.65 + 0.35 * np.sin(2 * np.pi * 0.35 * t))
save_wav(os.path.join(SFX_DIR, "coastal_wind.wav"), wind * env)

# 3) iron_steps.wav (2.6s pasos de botas en escalera de hierro)
ts = np.arange(int(2.6 * SR), dtype=np.float32) / SR
steps = np.zeros_like(ts)
for st in [0.15, 0.62, 1.08, 1.56, 2.04]:
    i0 = int(st * SR)
    n = min(int(0.18 * SR), len(ts) - i0)
    td = np.arange(n, dtype=np.float32) / SR
    thud = np.sin(2 * np.pi * 115 * td) * np.exp(-td * 28) * 0.85
    clang = (np.sin(2 * np.pi * 410 * td) * 0.25 + np.sin(2 * np.pi * 760 * td) * 0.14) * np.exp(-td * 34)
    grit = rng.normal(0, 0.18, n).astype(np.float32) * np.exp(-td * 42)
    steps[i0:i0+n] += thud + clang + grit
save_wav(os.path.join(SFX_DIR, "iron_steps.wav"), steps)

# 4) brass_lever.wav (1.4s palanca metálica pesada de latón + seguro)
tl = np.arange(int(1.4 * SR), dtype=np.float32) / SR
lev = np.zeros_like(tl)
for ct, f0, f1 in [(0.12, 180, 520), (0.48, 110, 340)]:
    i0 = int(ct * SR)
    n = min(int(0.28 * SR), len(tl) - i0)
    td = np.arange(n, dtype=np.float32) / SR
    lev[i0:i0+n] += (np.sin(2 * np.pi * f0 * td) * 0.7 + np.sin(2 * np.pi * f1 * td) * 0.35 + rng.normal(0, 0.15, n).astype(np.float32)) * np.exp(-td * 24)
save_wav(os.path.join(SFX_DIR, "brass_lever.wav"), lev)

# 5) foghorn_deep.wav (3.4s sirena grave de barco resonando en la niebla)
tf = np.arange(int(3.4 * SR), dtype=np.float32) / SR
att = np.minimum(1.0, tf / 0.45)
rel = np.minimum(1.0, np.maximum(0.0, (3.2 - tf) / 0.85))
f_env = att * rel
# Frecuencia fundamental grave marítima (~92 Hz + armónicos cálidos con leve desafinación atmosférica)
horn = (
    np.sin(2 * np.pi * 92.5 * tf) * 0.72
    + np.sin(2 * np.pi * 185.0 * tf) * 0.40
    + np.sin(2 * np.pi * 277.5 * tf) * 0.22
    + np.sin(2 * np.pi * 370.0 * tf) * 0.10
    + np.sin(2 * np.pi * 93.2 * tf) * 0.24
) * f_env
save_wav(os.path.join(SFX_DIR, "foghorn_deep.wav"), horn)

# 6) match_strike.wav (1.5s raspado seco de fósforo + encendido de llama)
tm = np.arange(int(1.5 * SR), dtype=np.float32) / SR
nm = rng.normal(0, 1, len(tm)).astype(np.float32)
scrape_env = np.exp(-((tm - 0.16) ** 2) / (2 * 0.045 ** 2))
flame_env = np.where(tm > 0.22, np.exp(-(tm - 0.22) * 3.8), 0.0)
match_sig = (nm - lowpass(nm, 0.2)) * scrape_env * 0.75 + lowpass(nm, 0.12) * flame_env * 0.65
save_wav(os.path.join(SFX_DIR, "match_strike.wav"), match_sig)

# 7) ship_creak.wav (2.8s crujido de madera naval + espuma de mar)
tc = np.arange(int(2.8 * SR), dtype=np.float32) / SR
creak_f = 150 + 45 * np.sin(2 * np.pi * 0.7 * tc)
creak = np.sin(2 * np.pi * np.cumsum(creak_f) / SR) * np.exp(-((tc - 1.1) ** 2) / (2 * 0.45 ** 2)) * 0.35
spray = lowpass(rng.normal(0, 1, len(tc)).astype(np.float32), 0.10) * (0.4 + 0.4 * np.sin(np.pi * tc / 2.8)) * 0.55
save_wav(os.path.join(SFX_DIR, "ship_creak.wav"), creak + spray)

# 8) tea_mug_drop.wav (1.4s taza de lata golpeando mesa de madera y rodando)
td_arr = np.arange(int(1.4 * SR), dtype=np.float32) / SR
mug = np.zeros_like(td_arr)
for bt, amp in [(0.08, 0.9), (0.30, 0.48), (0.50, 0.25), (0.68, 0.12)]:
    i0 = int(bt * SR)
    n = min(int(0.22 * SR), len(td_arr) - i0)
    td = np.arange(n, dtype=np.float32) / SR
    mug[i0:i0+n] += (np.sin(2 * np.pi * 240 * td) * 0.5 + np.sin(2 * np.pi * 680 * td) * 0.45 + np.sin(2 * np.pi * 1120 * td) * 0.2) * np.exp(-td * 26) * amp
save_wav(os.path.join(SFX_DIR, "tea_mug_drop.wav"), mug)
