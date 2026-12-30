import glob
import json
import os
import re
import shutil
import subprocess
import requests
from PIL import Image, ImageDraw, ImageFont

ROOT = r"c:\Users\pinoc\Desktop\Vídeos YT"
BROLL_DIR = os.path.join(ROOT, "public", "broll")
MUSIC_DIR = os.path.join(ROOT, "public", "music", "pm02")
OUT_DIR = os.path.join(ROOT, "out")
os.makedirs(BROLL_DIR, exist_ok=True)
os.makedirs(MUSIC_DIR, exist_ok=True)
os.makedirs(OUT_DIR, exist_ok=True)

HEADERS = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"}

# Slugs de Mixkit temáticos para "El Bosque Oscuro" (noche, bosque, niebla, linterna, pasos, fogata, soledad, amanecer)
QUERIES = [
    ("pm02_dark_forest", "dark-forest", 3),
    ("pm02_mist_trees", "fog", 3),
    ("pm02_night_woods", "night", 3),
    ("pm02_lantern_fire", "lantern", 2),
    ("pm02_match_flame", "fire", 3),
    ("pm02_footprints_walk", "hiking", 3),
    ("pm02_moon_sky", "moon", 2),
    ("pm02_rain_leaves", "rain", 2),
    ("pm02_alone_bench", "lonely", 2),
    ("pm02_phone_night", "phone", 2),
    ("pm02_candle_dark", "candle", 2),
    ("pm02_sunrise_woods", "sunrise", 3),
    ("pm02_sunlight_trees", "sunlight", 3),
    ("pm02_owl_bird", "bird", 2),
]

MP4_RE = re.compile(r"https://assets\.mixkit\.co/videos/\d+/\d+-720\.mp4")


def fetch_mixkit_urls(slug, want=3):
    url = f"https://mixkit.co/free-stock-video/{slug}/"
    try:
        r = requests.get(url, headers=HEADERS, timeout=15)
        if r.status_code != 200:
            return []
        found = []
        for m in MP4_RE.findall(r.text):
            if m not in found:
                found.append(m)
            if len(found) >= want + 3:
                break
        return found
    except Exception as e:
        print(f"[mixkit] {slug} error: {e}")
        return []


def download_and_trim(mp4_url, out_path):
    tmp = out_path + ".raw.mp4"
    r = requests.get(mp4_url, headers=HEADERS, timeout=40)
    r.raise_for_status()
    with open(tmp, "wb") as f:
        f.write(r.content)
    # Normalizar a 1080p 30fps, máx 5.5s, sin audio
    subprocess.run(
        [
            "ffmpeg", "-y", "-i", tmp, "-t", "5.5", "-an",
            "-vf", "scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,fps=30",
            "-c:v", "libx264", "-preset", "veryfast", "-crf", "23", "-pix_fmt", "yuv420p",
            out_path,
        ],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    os.remove(tmp)


def main():
    used_urls = set()
    broll_map = {}

    for base_id, slug, count in QUERIES:
        urls = fetch_mixkit_urls(slug, count)
        got = 0
        for u in urls:
            if u in used_urls:
                continue
            cid = base_id if got == 0 else f"{base_id}_{got + 1}"
            out_mp4 = os.path.join(BROLL_DIR, f"{cid}.mp4")
            if os.path.exists(out_mp4) and os.path.getsize(out_mp4) > 50_000:
                used_urls.add(u)
                broll_map[cid] = f"broll/{cid}.mp4"
                got += 1
                if got >= count:
                    break
                continue
            try:
                download_and_trim(u, out_mp4)
                used_urls.add(u)
                broll_map[cid] = f"broll/{cid}.mp4"
                got += 1
                print(f"[broll] OK {cid} <- {slug}")
            except Exception as e:
                print(f"[broll] FAIL {cid}: {e}")
            if got >= count:
                break

    # Copiar música 100% libre de Content ID (YouTube Audio Library / Dominio Público / CC)
    src_music_dir = os.path.join(ROOT, "public", "music", "pm01")
    tracks_meta = [
        ("01_prologue_bluedream.mp3", "Cheel - Blue Dream", "YouTube Audio Library (libre de Content ID)"),
        ("02_ch1_morning.mp3", "Edvard Grieg - Morning Mood", "Dominio Público"),
        ("03_ch2_musette.mp3", "Traditionnel Musette", "Dominio Público"),
        ("04_ch3_lacrimosa.mp3", "W.A. Mozart - Lacrimosa", "Dominio Público"),
        ("05_ch4_betterdays.mp3", "LAKEY INSPIRED - Better Days", "CC / Royalty-Free"),
        ("06_epilogue_bluedream.mp3", "Cheel - Blue Dream (Reprise)", "YouTube Audio Library (libre de Content ID)"),
    ]
    music_list = []
    credit_lines = [
        "=== CRÉDITOS DE MÚSICA Y RECURSOS — pm02-el-bosque-oscuro ===",
        "Narración: Gemini 3.8 TTS (Free Tier)",
        "Animaciones 2D: 100% código SVG original (DarkForestCharacters.tsx + DarkForestScene.tsx)",
        "B-roll: Mixkit Free Stock Video License (mixkit.co)",
        "",
        "Música 100% libre de Content ID:",
    ]
    for fn, title, lic in tracks_meta:
        src = os.path.join(src_music_dir, fn)
        dst = os.path.join(MUSIC_DIR, fn)
        if os.path.exists(src):
            shutil.copy2(src, dst)
            music_list.append(f"music/pm02/{fn}")
            credit_lines.append(f"- {title} ({lic})")

    with open(os.path.join(OUT_DIR, "credits.txt"), "w", encoding="utf-8") as f:
        f.write("\n".join(credit_lines) + "\n")

    # Actualizar assets-manifest.json
    manifest_path = os.path.join(ROOT, "src", "data", "assets-manifest.json")
    with open(manifest_path, "r", encoding="utf-8") as f:
        manifest = json.load(f)
    manifest["broll"] = broll_map
    manifest["music"] = music_list
    manifest["textures"] = [
        f"textures/{os.path.basename(p)}"
        for p in sorted(glob.glob(os.path.join(ROOT, "public", "textures", "paper_16x9_*.jpg")))
    ]
    with open(manifest_path, "w", encoding="utf-8") as f:
        json.dump(manifest, f, indent=2, ensure_ascii=False)

    # Generar hoja de auditoría visual de todos los clips pm02_*.mp4
    ids = sorted(broll_map.keys())
    thumbs = []
    tmp_dir = os.path.join(OUT_DIR, "pm02_audit_tmp")
    os.makedirs(tmp_dir, exist_ok=True)
    for cid in ids:
        jpg = os.path.join(tmp_dir, f"{cid}.jpg")
        subprocess.run(
            ["ffmpeg", "-y", "-ss", "1.0", "-i", os.path.join(BROLL_DIR, f"{cid}.mp4"), "-vframes", "1", "-q:v", "4", jpg],
            check=True,
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
        )
        thumbs.append((cid, jpg))

    cols = 4
    rows = (len(thumbs) + cols - 1) // cols
    tw, th = 420, 236
    sheet = Image.new("RGB", (cols * tw, rows * th), (15, 15, 18))
    draw = ImageDraw.Draw(sheet)
    try:
        font = ImageFont.truetype("arial.ttf", 18)
    except Exception:
        font = ImageFont.load_default()

    for idx, (cid, jpg) in enumerate(thumbs):
        im = Image.open(jpg).convert("RGB").resize((tw, th), Image.Resampling.LANCZOS)
        x0, y0 = (idx % cols) * tw, (idx // cols) * th
        sheet.paste(im, (x0, y0))
        draw.rectangle([x0, y0, x0 + tw, y0 + 28], fill=(12, 12, 15))
        draw.text((x0 + 8, y0 + 4), f"{idx+1:02d} {cid}", fill=(253, 224, 71), font=font)

    out_audit = os.path.join(OUT_DIR, "broll_audit_pm02.png")
    sheet.save(out_audit, "PNG")
    shutil.rmtree(tmp_dir, ignore_errors=True)
    print(f"[audit] Saved {len(thumbs)} clips audit -> {out_audit}")


if __name__ == "__main__":
    main()
