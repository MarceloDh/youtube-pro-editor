import json
import os
import re
import shutil
import subprocess
import numpy as np
import requests
from PIL import Image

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


def find_mixkit_mp4s(slug, limit=10):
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
    cmd = [
        "ffmpeg", "-y", "-i", raw,
        "-t", str(max_dur),
        "-vf", "scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,fps=30",
        "-an", "-c:v", "libx264", "-preset", "veryfast", "-crf", "24", "-pix_fmt", "yuv420p",
        out_mp4,
    ]
    subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    if os.path.exists(raw):
        os.remove(raw)


def main():
    broll_dir = ensure(os.path.join(ROOT, "public", "broll"))
    targets = [
        ("ep03_morning_wake", ["morning", "bedroom", "sunrise"]),
        ("ep03_couple_talk", ["couple", "talking", "conversation"]),
        ("ep03_office_meeting", ["meeting", "business", "office"]),
        ("ep03_phone_chat", ["texting", "smartphone", "phone"]),
        ("ep03_boss_desk", ["working", "laptop", "office"]),
        ("ep03_tv_interview", ["interview", "microphone", "podcast"]),
        ("ep03_news_broadcast", ["studio", "television", "broadcast"]),
        ("ep03_billboard_city", ["city-night", "neon", "city"]),
        ("ep03_soda_drink", ["drink", "coffee", "bar"]),
        ("ep03_money_bank", ["money", "finance", "business"]),
        ("ep03_dating_phone", ["woman", "smartphone", "cafe"]),
        ("ep03_court_gavel", ["law", "document", "writing"]),
        ("ep03_restaurant_quiet", ["restaurant", "dinner", "cafe"]),
        ("ep03_family_dinner", ["dinner", "food", "table"]),
        ("ep03_stock_market", ["chart", "technology", "finance"]),
        ("ep03_crowd_street", ["crowd", "street", "walking"]),
        ("ep03_social_scroll", ["typing", "laptop", "computer"]),
        ("ep03_psychologist", ["talking", "notebook", "study"]),
        ("ep03_thinking_window", ["window", "thinking", "sunset"]),
        ("ep03_contract_sign", ["writing", "paper", "desk"]),
        ("ep03_weather_sky", ["sky", "clouds", "nature"]),
        ("ep03_friends_laugh", ["friends", "smiling", "happy"]),
        ("ep03_sunrise_relief", ["sunrise", "nature", "morning"]),
        ("ep03_city_calm", ["city", "aerial", "sunset"]),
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
                slug_cache[slug] = find_mixkit_mp4s(slug, 12)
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

    print(f"[broll] Total ep03 ready: {len(downloaded_broll)}/{len(targets)}")

    # Ensure pet memes
    pets_dir = ensure(os.path.join(ROOT, "public", "memes", "pets"))
    pet_files = {
        "mirada_juzgadora": "memes/pets/cat_judging.png",
        "confusion": "memes/pets/dog_side_eye.jpg",
        "panico": "memes/pets/dog_this_is_fine.jpg",
        "indiferencia": "memes/pets/cat_angry_stare.jpg",
        "orgullo": "memes/pets/dog_buff_cheems.png",
    }
    downloaded_pets = {k: v for k, v in pet_files.items() if os.path.exists(os.path.join(ROOT, "public", v))}

    # 4 blur-filled 16:9 memes (ZERO black bars!)
    memes_dir = ensure(os.path.join(ROOT, "public", "memes"))
    songs_dir = os.path.join(ROOT, "Recursos", "Canciones")
    meme_defs = [
        ("ep03_meme_sideeye", "dog_side_eye.jpg", "Seinfeld Theme.mp3", 0.15, 2.2),
        ("ep03_meme_fine", "dog_this_is_fine.jpg", "Wise Mystical Tree (music).mp3", 1.0, 2.2),
        ("ep03_meme_violin", "cat_angry_stare.jpg", "Don cangrejo y El violin mas pequeño del mundo.mp3", 0.5, 2.2),
        ("ep03_meme_judge", "cat_judging.png", "Traditionnel musette.mp3", 0.5, 2.1),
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
            subprocess.run([
                "ffmpeg", "-y",
                "-loop", "1", "-t", str(dur_sec), "-i", img_path,
                "-ss", str(start_sec), "-t", str(dur_sec), "-i", audio_path,
                "-filter_complex", fc, "-map", "[v]", "-map", "1:a",
                "-c:v", "libx264", "-preset", "veryfast", "-pix_fmt", "yuv420p",
                "-c:a", "aac", "-b:a", "192k", "-shortest",
                out_mp4,
            ], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
            memes_manifest[meme_id] = f"memes/{meme_id}.mp4"
            print(f"[memes] Built blur-filled {meme_id}.mp4")

    # 6 music tracks into public/music/ep03/
    music_dir = ensure(os.path.join(ROOT, "public", "music", "ep03"))
    track_defs = [
        ("01_hook_mystery.mp3", "Cheel - Blue Dream.mp3", "Cheel - Blue Dream (YouTube Audio Library)"),
        ("02_min1_quirky.mp3", "Undertale OST 015 - sans.mp3", "Toby Fox - sans. (Undertale OST)"),
        ("03_hour1_morning.mp3", "Edvard Grieg Peer Gynt - Morning Mood.mp3", "Edvard Grieg - Morning Mood (Dominio público)"),
        ("04_day1_chill.mp3", "LAKEY INSPIRED - Better Days.mp3", "LAKEY INSPIRED - Better Days (CC / crédito requerido)"),
        ("05_week1_energy.mp3", "Electro-Light - Symbolism [NCS Release].mp3", "Electro-Light - Symbolism [NCS Release] (NCS / crédito requerido)"),
        ("06_outro_reflect.mp3", "Sweden.mp3", "C418 - Sweden (Minecraft OST)"),
    ]
    music_manifest = []
    credits_lines = [
        "Créditos de audio — ep03-sin-mentiras-7d",
        "Canal: Experimentos Mentales (¿Qué pasaría si...?)",
        "---",
    ]
    for out_name, src_name, credit in track_defs:
        src_path = os.path.join(songs_dir, src_name)
        dst_path = os.path.join(music_dir, out_name)
        if os.path.exists(src_path):
            shutil.copyfile(src_path, dst_path)
            music_manifest.append({"file": f"music/ep03/{out_name}", "mood": "experimentos_mentales", "credit": credit})
            credits_lines.append(f"Música: {credit}")

    out_dir = ensure(os.path.join(ROOT, "out"))
    with open(os.path.join(out_dir, "credits.txt"), "w", encoding="utf-8") as f:
        f.write("\n".join(credits_lines) + "\n")

    textures_list = [f"textures/paper_16x9_0{i}.jpg" for i in range(1, 6)]
    manifest_path = os.path.join(ROOT, "src", "data", "assets-manifest.json")
    manifest = {}
    if os.path.exists(manifest_path):
        with open(manifest_path, "r", encoding="utf-8") as f:
            manifest = json.load(f)
    manifest["generatedAt"] = "2026-12-26T17:52:00Z"
    manifest["voiceover"] = "audio/voiceover.mp3"
    manifest["broll"] = downloaded_broll
    manifest["music"] = music_manifest
    manifest["memes"] = memes_manifest
    manifest["pets"] = downloaded_pets
    manifest["textures"] = textures_list
    with open(manifest_path, "w", encoding="utf-8") as f:
        json.dump(manifest, f, indent=2, ensure_ascii=False)
    print("[done] ep03 assets-manifest.json updated!")


if __name__ == "__main__":
    main()
