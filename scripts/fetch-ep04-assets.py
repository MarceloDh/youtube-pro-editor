import json
import os
import re
import shutil
import subprocess
import requests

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


def find_mixkit_mp4s(slug, limit=12):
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


def download_and_normalize_16x9(url, out_mp4, max_dur=6.0):
    raw = out_mp4 + ".raw.mp4"
    r = requests.get(url, headers=HEADERS, timeout=35)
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


def main():
    broll_dir = ensure(os.path.join(ROOT, "public", "broll"))
    targets = [
        ("ep04_network_cables", ["technology", "computer", "code"]),
        ("ep04_earth_night", ["earth", "space", "night"]),
        ("ep04_city_blackout", ["city-night", "city", "urban"]),
        ("ep04_wifi_room", ["laptop", "desk", "home"]),
        ("ep04_phone_offline", ["smartphone", "phone", "texting"]),
        ("ep04_neighbor_window", ["window", "apartment", "building"]),
        ("ep04_supermarket", ["shopping", "store", "market"]),
        ("ep04_credit_card", ["payment", "money", "finance"]),
        ("ep04_gas_station", ["car", "road", "night"]),
        ("ep04_delivery_street", ["bicycle", "street", "city"]),
        ("ep04_traffic_jam", ["traffic", "highway", "cars"]),
        ("ep04_office_idle", ["office", "working", "meeting"]),
        ("ep04_bank_atm", ["cash", "bank", "money"]),
        ("ep04_solar_sky", ["sun", "sky", "clouds"]),
        ("ep04_radio_vintage", ["music", "studio", "microphone"]),
        ("ep04_newspaper_read", ["newspaper", "reading", "paper"]),
        ("ep04_notebook_waiter", ["writing", "notebook", "cafe"]),
        ("ep04_local_market", ["people", "crowd", "market"]),
        ("ep04_park_friends", ["friends", "park", "happy"]),
        ("ep04_book_reading", ["book", "reading", "library"]),
        ("ep04_calm_sunset", ["sunset", "nature", "peace"]),
        ("ep04_coffee_morning", ["coffee", "morning", "cafe"]),
        ("ep04_evening_lights", ["city", "aerial", "sunset"]),
        ("ep04_sunrise_new", ["sunrise", "morning", "sky"]),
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
                slug_cache[slug] = find_mixkit_mp4s(slug, 14)
                print(f"[mixkit] {slug}: found {len(slug_cache[slug])} hd mp4s")
            for vid_id, url in slug_cache[slug]:
                if vid_id not in used_ids:
                    chosen = (vid_id, url)
                    break
            if chosen:
                break

        if not chosen:
            print(f"[broll] WARNING: No unique clip found for {asset_id}")
            continue

        vid_id, url = chosen
        used_ids.add(vid_id)
        try:
            print(f"[broll] Downloading {asset_id} (id={vid_id})...")
            download_and_normalize_16x9(url, out_path, max_dur=6.0)
            downloaded_broll[asset_id] = f"broll/{asset_id}.mp4"
        except Exception as e:
            print(f"[broll] Failed {asset_id}: {e}")

    print(f"[broll] Total ep04 ready: {len(downloaded_broll)}/{len(targets)}")

    pets_dir = ensure(os.path.join(ROOT, "public", "memes", "pets"))
    pet_files = {
        "mirada_juzgadora": "memes/pets/cat_judging.png",
        "confusion": "memes/pets/dog_side_eye.jpg",
        "panico": "memes/pets/dog_this_is_fine.jpg",
        "indiferencia": "memes/pets/cat_angry_stare.jpg",
        "orgullo": "memes/pets/dog_buff_cheems.png",
    }
    downloaded_pets = {k: v for k, v in pet_files.items() if os.path.exists(os.path.join(ROOT, "public", v))}

    # 3 blur-filled memes (zero black bars!)
    memes_dir = ensure(os.path.join(ROOT, "public", "memes"))
    songs_dir = os.path.join(ROOT, "Recursos", "Canciones")
    meme_defs = [
        ("ep04_meme_router", "dog_side_eye.jpg", "Seinfeld Theme.mp3", 0.15, 2.2),
        ("ep04_meme_offline", "dog_this_is_fine.jpg", "Wise Mystical Tree (music).mp3", 1.0, 2.2),
        ("ep04_meme_cash", "cat_angry_stare.jpg", "Don cangrejo y El violin mas pequeño del mundo.mp3", 0.5, 2.2),
    ]
    memes_manifest = {}
    for meme_id, img_name, audio_name, start_sec, dur_sec in meme_defs:
        img_path = os.path.join(pets_dir, img_name)
        audio_path = os.path.join(songs_dir, audio_name)
        out_mp4 = os.path.join(memes_dir, f"{meme_id}.mp4")
        if os.path.exists(img_path) and os.path.exists(audio_path):
            fc = (
                "[0:v]split=2[bg][fg];"
                "[bg]scale=1280:720:force_original_aspect_ratio=increase,crop=1280:720,boxblur=24:4[bgb];"
                "[fg]scale=1280:720:force_original_aspect_ratio=decrease[fgs];"
                "[bgb][fgs]overlay=(W-w)/2:(H-h)/2,fps=30[v]"
            )
            subprocess.run(
                [
                    "ffmpeg", "-y",
                    "-loop", "1", "-t", str(dur_sec), "-i", img_path,
                    "-ss", str(start_sec), "-t", str(dur_sec), "-i", audio_path,
                    "-filter_complex", fc, "-map", "[v]", "-map", "1:a",
                    "-c:v", "libx264", "-preset", "veryfast", "-pix_fmt", "yuv420p",
                    "-c:a", "aac", "-b:a", "192k", "-shortest",
                    out_mp4,
                ],
                check=True,
                stdout=subprocess.DEVNULL,
                stderr=subprocess.DEVNULL,
            )
            memes_manifest[meme_id] = f"memes/{meme_id}.mp4"
            print(f"[memes] Built blur-filled {meme_id}.mp4")

    # 6 music tracks -> public/music/ep04/
    music_dir = ensure(os.path.join(ROOT, "public", "music", "ep04"))
    track_defs = [
        ("01_hook.mp3", "Poppy Playtime - Main Menu Music.mp3", "Poppy Playtime OST (misterio/apertura)"),
        ("02_min1.mp3", "Undertale OST 015 - sans.mp3", "Toby Fox - sans. (Undertale OST)"),
        ("03_hour1.mp3", "Cheel - Blue Dream.mp3", "Cheel - Blue Dream (YouTube Audio Library)"),
        ("04_day1.mp3", "LAKEY INSPIRED - Better Days.mp3", "LAKEY INSPIRED - Better Days (CC / crédito requerido)"),
        ("05_week1.mp3", "Edvard Grieg Peer Gynt - Morning Mood.mp3", "Edvard Grieg - Morning Mood (Dominio público)"),
        ("06_outro.mp3", "Sweden.mp3", "C418 - Sweden (Minecraft OST)"),
    ]
    music_manifest = []
    credits_lines = [
        "Créditos de audio — ep04-sin-internet-7d",
        "Canal: Experimentos Mentales (¿Qué pasaría si...?)",
        "---",
    ]
    for out_name, src_name, credit in track_defs:
        src_path = os.path.join(songs_dir, src_name)
        dst_path = os.path.join(music_dir, out_name)
        if os.path.exists(src_path):
            shutil.copyfile(src_path, dst_path)
            music_manifest.append({"file": f"music/ep04/{out_name}", "mood": "experimentos_mentales", "credit": credit})
            credits_lines.append(f"Música: {credit}")

    out_dir = ensure(os.path.join(ROOT, "out"))
    with open(os.path.join(out_dir, "credits.txt"), "w", encoding="utf-8") as f:
        f.write("\n".join(credits_lines) + "\n")

    textures_list = [f"textures/paper_16x9_0{i}.jpg" for i in range(1, 6)]
    manifest_path = os.path.join(ROOT, "src", "data", "assets-manifest.json")
    manifest = {
        "generatedAt": "2026-12-26T18:50:00Z",
        "voiceover": "audio/voiceover.mp3",
        "broll": downloaded_broll,
        "music": music_manifest,
        "memes": memes_manifest,
        "pets": downloaded_pets,
        "textures": textures_list,
    }
    with open(manifest_path, "w", encoding="utf-8") as f:
        json.dump(manifest, f, indent=2, ensure_ascii=False)
    print("[done] ep04 assets-manifest.json updated!")


if __name__ == "__main__":
    main()
