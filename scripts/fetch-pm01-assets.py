import json
import os
import re
import shutil
import subprocess
import glob
import requests
from PIL import Image, ImageDraw, ImageFont

ROOT = r"c:\Users\pinoc\Desktop\Vídeos YT"
HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
        "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36"
    )
}


def ensure(path):
    os.makedirs(path, exist_ok=True)
    return path


def find_mixkit_mp4s(slug, limit=18):
    url = f"https://mixkit.co/free-stock-video/{slug}/"
    try:
        r = requests.get(url, headers=HEADERS, timeout=20)
        if r.status_code != 200:
            return []
        found = {}
        for m in re.finditer(
            r"https://assets\.mixkit\.co/videos/(\d+)/\1-(1080|720)\.mp4",
            r.text,
        ):
            vid_id, res = m.group(1), int(m.group(2))
            if vid_id not in found or res > found[vid_id][0]:
                found[vid_id] = (res, m.group(0))
        return [(vid_id, info[1]) for vid_id, info in list(found.items())[:limit]]
    except Exception:
        return []


def download_and_normalize_16x9(url, out_mp4, max_dur=5.5):
    raw = out_mp4 + ".raw.mp4"
    r = requests.get(url, headers=HEADERS, timeout=40)
    r.raise_for_status()
    with open(raw, "wb") as f:
        f.write(r.content)
    subprocess.run(
        [
            "ffmpeg", "-y", "-i", raw,
            "-t", str(max_dur),
            "-vf", "scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,fps=30",
            "-an", "-c:v", "libx264", "-preset", "veryfast", "-crf", "24", "-pix_fmt", "yuv420p",
            out_mp4,
        ],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    if os.path.exists(raw):
        os.remove(raw)


def find_local_mp3(keyword):
    pattern = os.path.join(ROOT, "Recursos", "Canciones", "**", "*.mp3")
    for p in glob.glob(pattern, recursive=True):
        if keyword.lower() in os.path.basename(p).lower():
            return p
    return None


def try_wikimedia_audio(query_title, out_mp3):
    # Fetch public domain classical piano recordings from Wikimedia Commons API
    api = "https://commons.wikimedia.org/w/api.php"
    try:
        r = requests.get(
            api,
            params={
                "action": "query",
                "format": "json",
                "list": "search",
                "srnamespace": 6,
                "srsearch": f"{query_title} filetype:audio",
                "srlimit": 6,
            },
            headers={"User-Agent": "YouTubeProEditor/1.0 (https://github.com/MarceloDh/youtube-pro-editor)"},
            timeout=20,
        )
        items = r.json().get("query", {}).get("search", [])
        for it in items:
            title = it["title"]
            if not title.lower().endswith((".ogg", ".oga", ".mp3", ".flac")):
                continue
            r2 = requests.get(
                api,
                params={
                    "action": "query",
                    "format": "json",
                    "titles": title,
                    "prop": "imageinfo",
                    "iiprop": "url|size",
                },
                headers={"User-Agent": "YouTubeProEditor/1.0 (https://github.com/MarceloDh/youtube-pro-editor)"},
                timeout=20,
            )
            pages = r2.json().get("query", {}).get("pages", {})
            for pg in pages.values():
                ii = (pg.get("imageinfo") or [{}])[0]
                dl_url = ii.get("url")
                if not dl_url or ii.get("size", 0) < 200_000:
                    continue
                raw = out_mp3 + ".raw"
                resp = requests.get(dl_url, headers={"User-Agent": "YouTubeProEditor/1.0"}, timeout=45)
                if resp.status_code != 200:
                    continue
                with open(raw, "wb") as f:
                    f.write(resp.content)
                subprocess.run(
                    ["ffmpeg", "-y", "-i", raw, "-t", "240", "-ar", "44100", "-ac", "2", "-b:a", "192k", out_mp3],
                    check=True,
                    stdout=subprocess.DEVNULL,
                    stderr=subprocess.DEVNULL,
                )
                os.remove(raw)
                return title
    except Exception as e:
        print(f"[music] Wikimedia skip ({query_title}): {e}")
    return None


def main():
    broll_dir = ensure(os.path.join(ROOT, "public", "broll"))
    music_dir = ensure(os.path.join(ROOT, "public", "music", "pm01"))
    out_dir = ensure(os.path.join(ROOT, "out"))

    targets = [
        ("pm01_night_desk", ["working-at-night", "laptop-night", "desk-lamp"]),
        ("pm01_tired_man", ["stressed", "tired", "exhausted"]),
        ("pm01_city_rush", ["city-traffic", "traffic-night", "timelapse-city"]),
        ("pm01_rain_window", ["rain-window", "rain-glass", "rain"]),
        ("pm01_rain_street", ["rain-street", "wet-street", "rain-night"]),
        ("pm01_wood_workshop", ["carpenter", "woodworking", "workshop"]),
        ("pm01_wood_hands", ["carpentry", "sawdust", "wood"]),
        ("pm01_elder_artisan", ["craftsman", "artisan", "pottery"]),
        ("pm01_water_pour", ["pouring-water", "water-glass", "drinking-water"]),
        ("pm01_water_bottle", ["water-bottle", "glass-water", "water-drops"]),
        ("pm01_clock_tick", ["clock", "wall-clock", "watch"]),
        ("pm01_hourglass_time", ["hourglass", "sand", "time"]),
        ("pm01_hands_rest", ["hands", "relax", "calm"]),
        ("pm01_tea_warm", ["tea", "hot-tea", "steam"]),
        ("pm01_notebook_pen", ["writing", "journal", "diary"]),
        ("pm01_window_light", ["sunlight-window", "morning-light", "curtain"]),
        ("pm01_dawn_sky", ["sunrise", "dawn", "golden-hour"]),
        ("pm01_walk_calm", ["walking-park", "nature-walk", "forest-walk"]),
        ("pm01_breathe_peace", ["meditation", "peaceful", "deep-breath"]),
        ("pm01_river_flow", ["river", "lake-calm", "water-calm"]),
        ("pm01_wood_table", ["wooden-table", "minimal-desk", "table"]),
        ("pm01_warm_lights", ["bokeh", "warm-lights", "evening"]),
    ]

    slug_cache = {}
    used_ids = set()
    downloaded_broll = {}

    for asset_id, slugs in targets:
        out_path = os.path.join(broll_dir, f"{asset_id}.mp4")
        if os.path.exists(out_path) and os.path.getsize(out_path) > 50_000:
            downloaded_broll[asset_id] = f"broll/{asset_id}.mp4"
            print(f"[broll] Cached {asset_id}")
            continue

        chosen = None
        for slug in slugs:
            if slug not in slug_cache:
                slug_cache[slug] = find_mixkit_mp4s(slug, 18)
                print(f"[mixkit] {slug}: {len(slug_cache[slug])} mp4s")
            for vid_id, url in slug_cache[slug]:
                if vid_id not in used_ids:
                    chosen = (vid_id, url)
                    break
            if chosen:
                break

        if not chosen:
            print(f"[broll] MISS: {asset_id}")
            continue

        vid_id, url = chosen
        used_ids.add(vid_id)
        try:
            download_and_normalize_16x9(url, out_path, 5.5)
            downloaded_broll[asset_id] = f"broll/{asset_id}.mp4"
            print(f"[broll] OK {asset_id} (mixkit {vid_id})")
        except Exception as e:
            print(f"[broll] FAIL {asset_id}: {e}")

    # 100% Content-ID-free music (ZERO game/movie OSTs!)
    music_list = []

    def add_local(dest_name, keyword, credit):
        src = find_local_mp3(keyword)
        dst = os.path.join(music_dir, dest_name)
        if src:
            shutil.copy2(src, dst)
            music_list.append({"file": f"music/pm01/{dest_name}", "mood": "parabolas_modernas", "credit": credit})
            print(f"[music] Local OK: {dest_name} <- {os.path.basename(src)}")
            return True
        print(f"[music] Local MISS: {keyword}")
        return False

    # 1. Hook - Cheel - Blue Dream (YT Audio Library)
    add_local("01_prologue_bluedream.mp3", "Blue Dream", "Cheel - Blue Dream (YouTube Audio Library)")

    # 2. Ch1 - Erik Satie Gymnopédie No. 1 (Public Domain) or fallback
    satie_out = os.path.join(music_dir, "02_ch1_gymnopedie.mp3")
    if os.path.exists(satie_out) and os.path.getsize(satie_out) > 100_000:
        music_list.append({"file": "music/pm01/02_ch1_gymnopedie.mp3", "mood": "parabolas_modernas", "credit": "Erik Satie - Gymnopédie No. 1 (Dominio público / Wikimedia Commons)"})
    else:
        wm = try_wikimedia_audio("Gymnopedie No 1 Satie piano", satie_out)
        if wm:
            music_list.append({"file": "music/pm01/02_ch1_gymnopedie.mp3", "mood": "parabolas_modernas", "credit": f"Erik Satie - Gymnopédie No. 1 ({wm}, Dominio público)"})
            print(f"[music] Wikimedia OK: {wm}")
        else:
            add_local("02_ch1_morning.mp3", "Morning Mood", "Edvard Grieg - Morning Mood (Dominio público)")

    # 3. Ch2 - Edvard Grieg Morning Mood (Public Domain)
    if not any("Morning Mood" in m["credit"] for m in music_list):
        add_local("03_ch2_morning.mp3", "Morning Mood", "Edvard Grieg - Morning Mood (Dominio público)")
    else:
        add_local("03_ch2_musette.mp3", "musette", "Traditionnel musette (Dominio público)")

    # 4. Ch3 - Mozart Lacrimosa (Public Domain — tension/weight!)
    add_local("04_ch3_lacrimosa.mp3", "Lacrimosa", "W. A. Mozart - Lacrimosa (Dominio público)")

    # 5. Ch4 - Chopin Nocturne Op. 9 No. 2 (Public Domain) or Better Days
    chopin_out = os.path.join(music_dir, "05_ch4_nocturne.mp3")
    if os.path.exists(chopin_out) and os.path.getsize(chopin_out) > 100_000:
        music_list.append({"file": "music/pm01/05_ch4_nocturne.mp3", "mood": "parabolas_modernas", "credit": "Frédéric Chopin - Nocturne Op. 9 No. 2 (Dominio público / Wikimedia Commons)"})
    else:
        wm2 = try_wikimedia_audio("Chopin Nocturne Op 9 No 2 piano", chopin_out)
        if wm2:
            music_list.append({"file": "music/pm01/05_ch4_nocturne.mp3", "mood": "parabolas_modernas", "credit": f"Frédéric Chopin - Nocturne Op. 9 No. 2 ({wm2}, Dominio público)"})
            print(f"[music] Wikimedia OK: {wm2}")
        else:
            add_local("05_ch4_betterdays.mp3", "Better Days", "LAKEY INSPIRED - Better Days (CC / crédito requerido)")

    # 6. Epilogue - LAKEY INSPIRED Better Days (CC)
    if not any("Better Days" in m["credit"] for m in music_list):
        add_local("06_epilogue_betterdays.mp3", "Better Days", "LAKEY INSPIRED - Better Days (CC / crédito requerido)")
    else:
        add_local("06_epilogue_bluedream.mp3", "Blue Dream", "Cheel - Blue Dream (YouTube Audio Library)")

    # Textures already in public/textures/
    textures = sorted(
        f"textures/{os.path.basename(p)}"
        for p in glob.glob(os.path.join(ROOT, "public", "textures", "paper_16x9_*.jpg"))
    )

    manifest = {
        "generatedAt": None,
        "voiceover": "audio/voiceover.mp3",
        "broll": downloaded_broll,
        "music": music_list,
        "memes": {},
        "pets": {},
        "textures": textures,
    }
    with open(os.path.join(ROOT, "src", "data", "assets-manifest.json"), "w", encoding="utf-8") as f:
        json.dump(manifest, f, indent=2, ensure_ascii=False)

    credits_lines = [
        "Créditos de audio — pm01-el-peso-de-la-botella",
        "Canal: Parábolas Modernas (100% libre de OST de videojuegos)",
        "---",
    ] + [f"- {m['file']}: {m['credit']}" for m in music_list]
    with open(os.path.join(out_dir, "credits.txt"), "w", encoding="utf-8") as f:
        f.write("\n".join(credits_lines) + "\n")

    # Build B-roll visual audit sheet right away!
    broll_files = sorted(glob.glob(os.path.join(broll_dir, "pm01_*.mp4")))
    cols = 4
    rows = max(1, (len(broll_files) + cols - 1) // cols)
    tw, th = 480, 270
    sheet = Image.new("RGB", (tw * cols, th * rows), (18, 18, 20))
    draw = ImageDraw.Draw(sheet)
    try:
        font = ImageFont.truetype("arial.ttf", 20)
    except Exception:
        font = ImageFont.load_default()
    tmp_jpg = os.path.join(out_dir, "_audit_tmp.jpg")
    for idx, mp4 in enumerate(broll_files):
        name = os.path.splitext(os.path.basename(mp4))[0]
        subprocess.run(
            ["ffmpeg", "-y", "-ss", "1.5", "-i", mp4, "-frames:v", "1", "-q:v", "3", tmp_jpg],
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
        )
        x0, y0 = (idx % cols) * tw, (idx // cols) * th
        if os.path.exists(tmp_jpg):
            im = Image.open(tmp_jpg).convert("RGB").resize((tw, th), Image.Resampling.LANCZOS)
            sheet.paste(im, (x0, y0))
            os.remove(tmp_jpg)
        draw.rectangle([x0 + 4, y0 + 4, x0 + tw - 4, y0 + 32], fill=(10, 10, 14))
        draw.text((x0 + 10, y0 + 8), f"{idx+1:02d} {name}", fill=(255, 225, 86), font=font)
    audit_path = os.path.join(out_dir, "broll_audit_pm01.png")
    sheet.save(audit_path, "PNG")
    print(f"[done] pm01 B-roll={len(downloaded_broll)} | music={len(music_list)} | audit={audit_path}")


if __name__ == "__main__":
    main()
