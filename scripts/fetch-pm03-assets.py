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
MUSIC_DIR = os.path.join(ROOT, "public", "music", "pm03")
SFX_DIR = os.path.join(ROOT, "public", "sfx")
OUT_DIR = os.path.join(ROOT, "out")
os.makedirs(BROLL_DIR, exist_ok=True)
os.makedirs(MUSIC_DIR, exist_ok=True)
os.makedirs(SFX_DIR, exist_ok=True)
os.makedirs(OUT_DIR, exist_ok=True)

HEADERS = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"}
MP4_RE = re.compile(r"https://assets\.mixkit\.co/videos/\d+/\d+-720\.mp4")

# 1. Descargar candidatos B-roll temáticos (reloj, lluvia, calle nocturna, niebla, farol, atardecer/amanecer)
QUERIES = [
    ("pm03_cand_clock", "clock", 4),
    ("pm03_cand_watch", "watch", 3),
    ("pm03_cand_rain", "rain", 3),
    ("pm03_cand_street", "night-city", 3),
    ("pm03_cand_fog", "fog", 3),
    ("pm03_cand_lantern", "lantern", 3),
    ("pm03_cand_gold", "candle", 2),
    ("pm03_cand_sunset", "sunset", 3),
    ("pm03_cand_sunrise", "sunrise", 3),
]

used_urls = set()
downloaded = []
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
                downloaded.append(cid)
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
                downloaded.append(cid)
                got += 1
                print(f"[broll] Downloaded: {cid}.mp4 <- {slug}")
            except Exception as e:
                print(f"[broll] Fail {cid}: {e}")
            if got >= want:
                break
    except Exception as e:
        print(f"[mixkit] {slug} err: {e}")

# Generar hoja de auditoría visual de todos los candidatos pm03_cand_*.mp4
cands = sorted(f for f in os.listdir(BROLL_DIR) if f.startswith("pm03_cand_") and f.endswith(".mp4"))
if cands:
    cols = 4
    rows = math.ceil(len(cands) / cols)
    W, H = 400, 225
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
            dr.rectangle([x0 + 4, y0 + 4, x0 + 280, y0 + 26], fill=(0, 0, 0))
            dr.text((x0 + 8, y0 + 8), f"{i+1:02d} {cid}", fill=(254, 240, 138))
            os.remove(jpg)
    audit_path = os.path.join(OUT_DIR, "broll_audit_pm03.png")
    sheet.save(audit_path)
    print(f"[audit] Saved {audit_path} ({len(cands)} candidates)")


# 2. Sintetizar música nocturna minimalista y melancólica (piano felt suave + cuerdas tenues, CERO alegría)
def write_mp3_from_stereo(left, right, sr, mp3_path):
    wav_path = mp3_path + ".wav"
    peak = max(float(np.max(np.abs(left))), float(np.max(np.abs(right))), 1e-6)
    scale = 0.82 / peak
    stereo = np.stack([left * scale, right * scale], axis=1)
    pcm = np.clip(stereo * 32767.0, -32768, 32767).astype(np.int16)
    with wave.open(wav_path, "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(sr)
        wf.writeframes(pcm.tobytes())
    subprocess.run(
        ["ffmpeg", "-y", "-i", wav_path, "-b:a", "160k", mp3_path],
        check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
    )
    os.remove(wav_path)
    print(f"[music] Generated {mp3_path}")


def add_felt_piano_note(buf_l, buf_r, sr, start_s, freq, dur_s=4.5, amp=0.22, pan=0.0):
    i0 = int(start_s * sr)
    n = int(min(dur_s * sr, len(buf_l) - i0))
    if n <= 0:
        return
    tt = np.arange(n, dtype=np.float32) / sr
    # Piano felt cálido: fundamental fuerte + 2º armónico suave + leve 3º, ataque blando
    env = (1.0 - np.exp(-tt * 42.0)) * np.exp(-tt * 0.85)
    sig = (
        np.sin(2 * np.pi * freq * tt) * 0.72
        + np.sin(2 * np.pi * freq * 2.0 * tt) * 0.20 * np.exp(-tt * 1.4)
        + np.sin(2 * np.pi * freq * 3.0 * tt) * 0.06 * np.exp(-tt * 2.5)
    ) * env * amp
    gl = math.cos((pan + 1) * math.pi / 4)
    gr = math.sin((pan + 1) * math.pi / 4)
    buf_l[i0 : i0 + n] += sig * gl
    buf_r[i0 : i0 + n] += sig * gr


def add_soft_strings(buf_l, buf_r, sr, start_s, freqs, dur_s, amp=0.06):
    i0 = int(start_s * sr)
    n = int(min(dur_s * sr, len(buf_l) - i0))
    if n <= 0:
        return
    tt = np.arange(n, dtype=np.float32) / sr
    atk = np.minimum(1.0, tt / 2.2)
    rel = np.minimum(1.0, (dur_s - tt) / 2.5)
    env = np.clip(atk * rel, 0.0, 1.0)
    vib = 1.0 + 0.0025 * np.sin(2 * np.pi * 4.5 * tt)
    sig_l = np.zeros(n, dtype=np.float32)
    sig_r = np.zeros(n, dtype=np.float32)
    for idx, f in enumerate(freqs):
        det = 1.0 + (idx % 2 * 2 - 1) * 0.0018
        w1 = np.sin(2 * np.pi * f * vib * tt) + 0.22 * np.sin(2 * np.pi * f * 2 * tt)
        w2 = np.sin(2 * np.pi * f * det * vib * tt) + 0.20 * np.sin(2 * np.pi * f * det * 2 * tt)
        sig_l += w1
        sig_r += w2
    buf_l[i0 : i0 + n] += sig_l * env * (amp / max(1, len(freqs)))
    buf_r[i0 : i0 + n] += sig_r * env * (amp / max(1, len(freqs)))


SR = 44100

# Pista 1: Piano nocturno minimalista (Prólogo + Cap I, 130s, Re menor)
dur1 = 130.0
l1 = np.zeros(int(SR * dur1), dtype=np.float32)
r1 = np.zeros(int(SR * dur1), dtype=np.float32)
# Progresión melancólica lenta: Dm -> Bbmaj7 -> Gm7 -> A7sus4
prog1 = [
    ([146.83, 220.00, 293.66, 349.23], [73.42, 146.83]),
    ([116.54, 174.61, 220.00, 293.66], [58.27, 116.54]),
    ([196.00, 233.08, 293.66, 349.23], [98.00, 146.83]),
    ([110.00, 164.81, 220.00, 261.63], [55.00, 110.00]),
]
tcur = 0.8
bar = 0
while tcur < dur1 - 6.0:
    notes, pad = prog1[bar % len(prog1)]
    add_soft_strings(l1, r1, SR, tcur, pad, 8.8, amp=0.055)
    for k, nf in enumerate(notes):
        add_felt_piano_note(l1, r1, SR, tcur + k * 1.95, nf, dur_s=5.2, amp=0.20, pan=(-0.25 + k * 0.16))
    tcur += 8.2
    bar += 1
write_mp3_from_stereo(l1, r1, SR, os.path.join(MUSIC_DIR, "01_pm03_night_piano.mp3"))

# Pista 2: Cuerdas melancólicas y piano lejano (Cap II + Cap III, 160s, La menor)
dur2 = 160.0
l2 = np.zeros(int(SR * dur2), dtype=np.float32)
r2 = np.zeros(int(SR * dur2), dtype=np.float32)
prog2 = [
    ([220.00, 261.63, 329.63, 196.00], [55.00, 110.00, 164.81]),
    ([174.61, 220.00, 261.63, 329.63], [87.31, 130.81, 174.61]),
    ([146.83, 174.61, 220.00, 261.63], [73.42, 110.00, 146.83]),
    ([164.81, 196.00, 246.94, 329.63], [82.41, 123.47, 164.81]),
]
tcur = 0.6
bar = 0
while tcur < dur2 - 6.0:
    notes, pad = prog2[bar % len(prog2)]
    add_soft_strings(l2, r2, SR, tcur, pad, 9.6, amp=0.075)
    for k, nf in enumerate(notes):
        add_felt_piano_note(l2, r2, SR, tcur + k * 2.2, nf, dur_s=5.5, amp=0.16, pan=(0.25 - k * 0.16))
    tcur += 9.2
    bar += 1
write_mp3_from_stereo(l2, r2, SR, os.path.join(MUSIC_DIR, "02_pm03_melancholy_strings.mp3"))

# Pista 3: Piano tenso minimalista hasta el corte total antes del "Hoy no puedo" (90s)
dur3 = 90.0
l3 = np.zeros(int(SR * dur3), dtype=np.float32)
r3 = np.zeros(int(SR * dur3), dtype=np.float32)
tcur = 0.4
bar = 0
notes3 = [146.83, 174.61, 164.81, 130.81, 110.00, 146.83]
while tcur < dur3 - 4.0:
    add_soft_strings(l3, r3, SR, tcur, [73.42, 110.00], 6.4, amp=0.05)
    add_felt_piano_note(l3, r3, SR, tcur, notes3[bar % len(notes3)], dur_s=4.5, amp=0.19, pan=-0.1)
    add_felt_piano_note(l3, r3, SR, tcur + 2.8, notes3[(bar + 2) % len(notes3)] * 2.0, dur_s=3.8, amp=0.12, pan=0.15)
    tcur += 6.0
    bar += 1
write_mp3_from_stereo(l3, r3, SR, os.path.join(MUSIC_DIR, "03_pm03_tense_morning_piano.mp3"))

# Pista 4: Música cálida SOLO para el Epílogo (Cheel - Blue Dream, YouTube Audio Library verificada)
epilogue_src = os.path.join(ROOT, "public", "music", "pm02", "06_epilogue_bluedream.mp3")
epilogue_dst = os.path.join(MUSIC_DIR, "04_pm03_epilogue_warm.mp3")
if os.path.exists(epilogue_src):
    shutil.copyfile(epilogue_src, epilogue_dst)
    print(f"[music] Copied warm epilogue track -> {epilogue_dst}")


# 3. Sintetizar SFX nítidos (clock_tictac.wav, door_knock.wav, door_close.wav, coin_clink.wav)
def save_mono_wav(samples, sr, path):
    peak = max(float(np.max(np.abs(samples))), 1e-6)
    pcm = np.clip((samples / peak) * 0.88 * 32767.0, -32768, 32767).astype(np.int16)
    with wave.open(path, "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(sr)
        wf.writeframes(pcm.tobytes())
    print(f"[sfx] Generated {path}")


# A) clock_tictac.wav (4.2s): nítido "tic... tac... tic... tac" de reloj de bolsillo de latón
tt_dur = 4.2
buf = np.zeros(int(SR * tt_dur), dtype=np.float32)
ticks = [(0.35, 3400.0, 1.0), (1.10, 2550.0, 0.86), (1.85, 3400.0, 0.96), (2.60, 2550.0, 0.84), (3.35, 3400.0, 0.92)]
for t0, f0, gain in ticks:
    i0 = int(t0 * SR)
    n = int(0.09 * SR)
    tt = np.arange(n, dtype=np.float32) / SR
    click = (
        np.sin(2 * np.pi * f0 * tt) * np.exp(-tt * 95.0)
        + 0.45 * np.sin(2 * np.pi * (f0 * 1.48) * tt) * np.exp(-tt * 130.0)
        + 0.25 * np.sin(2 * np.pi * 880.0 * tt) * np.exp(-tt * 55.0)
    ) * gain
    buf[i0 : i0 + n] += click
save_mono_wav(buf, SR, os.path.join(SFX_DIR, "clock_tictac.wav"))

# B) door_knock.wav (2.0s): tres golpes secos de madera (tok - tok - tok)
buf = np.zeros(int(SR * 2.0), dtype=np.float32)
for t0, g in [(0.22, 0.95), (0.64, 1.0), (1.06, 0.92)]:
    i0 = int(t0 * SR)
    n = int(0.16 * SR)
    tt = np.arange(n, dtype=np.float32) / SR
    rng = np.random.default_rng(int(t0 * 1000))
    noise = rng.normal(0, 0.2, n).astype(np.float32) * np.exp(-tt * 90.0)
    wood = (
        np.sin(2 * np.pi * 165.0 * tt) * np.exp(-tt * 28.0)
        + 0.55 * np.sin(2 * np.pi * 310.0 * tt) * np.exp(-tt * 42.0)
        + noise
    ) * g
    buf[i0 : i0 + n] += wood
save_mono_wav(buf, SR, os.path.join(SFX_DIR, "door_knock.wav"))

# C) door_close.wav (1.2s): portazo seco / cierre de puerta de madera
buf = np.zeros(int(SR * 1.2), dtype=np.float32)
i0 = int(0.18 * SR)
n = int(0.32 * SR)
tt = np.arange(n, dtype=np.float32) / SR
rng = np.random.default_rng(77)
slam = (
    np.sin(2 * np.pi * 92.0 * tt) * np.exp(-tt * 16.0)
    + 0.45 * np.sin(2 * np.pi * 188.0 * tt) * np.exp(-tt * 24.0)
    + rng.normal(0, 0.25, n).astype(np.float32) * np.exp(-tt * 38.0)
)
buf[i0 : i0 + n] += slam
save_mono_wav(buf, SR, os.path.join(SFX_DIR, "door_close.wav"))

# D) coin_clink.wav (1.0s): tintineo metálico suave de moneda dorada
buf = np.zeros(int(SR * 1.0), dtype=np.float32)
i0 = int(0.12 * SR)
n = int(0.45 * SR)
tt = np.arange(n, dtype=np.float32) / SR
clink = (
    np.sin(2 * np.pi * 4120.0 * tt) * np.exp(-tt * 14.0)
    + 0.6 * np.sin(2 * np.pi * 6240.0 * tt) * np.exp(-tt * 20.0)
    + 0.35 * np.sin(2 * np.pi * 8350.0 * tt) * np.exp(-tt * 28.0)
)
buf[i0 : i0 + n] += clink
save_mono_wav(buf, SR, os.path.join(SFX_DIR, "coin_clink.wav"))
print("[pm03-assets] DONE!")
