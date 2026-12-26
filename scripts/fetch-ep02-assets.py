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


def find_mixkit_mp4s(slug, limit=8):
    url = f"https://mixkit.co/free-stock-video/{slug}/"
    try:
        r = requests.get(url, headers=HEADERS, timeout=20)
        if r.status_code != 200:
            print(f"[mixkit] {slug} -> HTTP {r.status_code}")
            return []
        matches = re.findall(
            r"https://assets\.mixkit\.co/videos/(\d+)/\1-(?:1080|720)\.mp4",
            r.text,
        )
        # Reconstruct full unique URLs preferring 1080p when listed
        found = {}
        for m in re.finditer(
            r"https://assets\.mixkit\.co/videos/(\d+)/\1-(1080|720)\.mp4",
            r.text,
        ):
            vid_id, res = m.group(1), int(m.group(2))
            if vid_id not in found or res > found[vid_id][0]:
                found[vid_id] = (res, m.group(0))
        return [(vid_id, info[1]) for vid_id, info in list(found.items())[:limit]]
    except Exception as e:
        print(f"[mixkit] error on {slug}: {e}")
        return []


def download_and_normalize_16x9(url, out_mp4, max_dur=6.5):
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
    # Clean any old ep02_ clips only if needed; keep ep01/short assets untouched
    targets = [
        ("ep02_earth_space", ["earth", "space", "planet"]),
        ("ep02_coffee_office", ["coffee", "office"]),
        ("ep02_clock_time", ["clock", "time", "watch"]),
        ("ep02_office_work", ["office", "workspace"]),
        ("ep02_city_aerial", ["city", "skyline"]),
        ("ep02_highway_traffic", ["traffic", "highway", "car"]),
        ("ep02_car_driving", ["car", "road", "driving"]),
        ("ep02_airplane_clouds", ["airplane", "plane", "flight"]),
        ("ep02_airplane_wing", ["clouds", "sky", "airplane"]),
        ("ep02_ocean_waves", ["ocean", "waves", "sea"]),
        ("ep02_ocean_coast", ["beach", "coast", "wave"]),
        ("ep02_skyscrapers", ["skyscraper", "building", "architecture"]),
        ("ep02_construction_steel", ["architecture", "construction", "city"]),
        ("ep02_news_studio", ["studio", "television", "broadcast"]),
        ("ep02_smartphone_social", ["smartphone", "phone"]),
        ("ep02_science_lab", ["science", "laboratory", "physics"]),
        ("ep02_empty_street", ["street", "empty", "morning"]),
        ("ep02_crowd_walking", ["crowd", "people"]),
        ("ep02_metro_train", ["train", "subway", "metro"]),
        ("ep02_traffic_light", ["intersection", "city-night", "traffic"]),
        ("ep02_home_interior", ["apartment", "room", "interior"]),
        ("ep02_laptop_work", ["laptop", "desk", "typing"]),
        ("ep02_basketball_court", ["basketball", "sports"]),
        ("ep02_parkour_jump", ["jump", "running", "athlete", "fitness"]),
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
                slug_cache[slug] = find_mixkit_mp4s(slug, 10)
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
            download_and_normalize_16x9(url, out_path, max_dur=6.5)
            downloaded_broll[asset_id] = f"broll/{asset_id}.mp4"
        except Exception as e:
            print(f"[broll] Failed {asset_id}: {e}")

    print(f"[broll] Total ready: {len(downloaded_broll)}/{len(targets)}")

    # 2. Ensure clean pet reaction memes exist in public/memes/pets/
    pets_dir = ensure(os.path.join(ROOT, "public", "memes", "pets"))
    pet_sources = {
        "mirada_juzgadora": ("cat_judging.png", "https://i.imgflip.com/7zciay.png"),
        "confusion": ("dog_side_eye.jpg", "https://i.imgflip.com/6d5553.jpg"),
        "panico": ("dog_this_is_fine.jpg", "https://i.imgflip.com/wxica.jpg"),
        "indiferencia": ("cat_angry_stare.jpg", "https://i.imgflip.com/7g4tcj.jpg"),
        "orgullo": ("dog_buff_cheems.png", "https://i.imgflip.com/43a45p.png"),
    }
    downloaded_pets = {}
    for emotion, (fname, url) in pet_sources.items():
        dest = os.path.join(pets_dir, fname)
        if not os.path.exists(dest) or os.path.getsize(dest) < 4000:
            try:
                r = requests.get(url, headers=HEADERS, timeout=20)
                if r.status_code == 200 and len(r.content) > 4000:
                    with open(dest, "wb") as f:
                        f.write(r.content)
                    im = Image.open(dest)
                    w, h = im.size
                    im.crop((0, 0, w, int(h * 0.94))).save(dest)
            except Exception as e:
                print(f"[pets] Error {emotion}: {e}")
        if os.path.exists(dest) and os.path.getsize(dest) >= 4000:
            downloaded_pets[emotion] = f"memes/pets/{fname}"
            print(f"[pets] OK {emotion}: {fname}")

    # 3. Build 4 clean full-frame 16:9 meme cutaways with real audio (NEVER cropped destructively!)
    memes_dir = ensure(os.path.join(ROOT, "public", "memes"))
    meme_defs = [
        ("ep02_meme_seinfeld", "dog_side_eye.jpg", "Seinfeld Theme.mp3", 0.15, 2.2),
        ("ep02_meme_fine", "dog_this_is_fine.jpg", "Wise Mystical Tree (music).mp3", 1.0, 2.2),
        ("ep02_meme_violin", "cat_angry_stare.jpg", "Don cangrejo y El violin mas pequeño del mundo.mp3", 0.5, 2.2),
        ("ep02_meme_judge", "cat_judging.png", "Traditionnel musette.mp3", 0.5, 2.1),
    ]
    memes_manifest = {}
    for meme_id, img_name, audio_name, start_sec, dur_sec in meme_defs:
        img_path = os.path.join(pets_dir, img_name)
        audio_path = os.path.join(ROOT, "Recursos", "Canciones", audio_name)
        out_mp4 = os.path.join(memes_dir, f"{meme_id}.mp4")
        if os.path.exists(img_path) and os.path.exists(audio_path):
            # Render FULL image centered (pad, never crop!) inside 1280x720 dark canvas
            # (MemeCutaway also renders blurred dark background + contain in Remotion)
            vf = (
                "scale=1280:720:force_original_aspect_ratio=decrease,"
                "pad=1280:720:(ow-iw)/2:(oh-ih)/2:color=#0B0B0B,"
                "fps=30"
            )
            subprocess.run([
                "ffmpeg", "-y",
                "-loop", "1", "-t", str(dur_sec), "-i", img_path,
                "-ss", str(start_sec), "-t", str(dur_sec), "-i", audio_path,
                "-vf", vf,
                "-c:v", "libx264", "-preset", "veryfast", "-pix_fmt", "yuv420p",
                "-c:a", "aac", "-b:a", "192k", "-shortest",
                out_mp4,
            ], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
            memes_manifest[meme_id] = f"memes/{meme_id}.mp4"
            print(f"[memes] Built full-frame {meme_id}.mp4 ({dur_sec}s)")

    # 4. Generate 5 tactile 16:9 Boiling Paper textures (1920x1080)
    tex_dir = ensure(os.path.join(ROOT, "public", "textures"))
    textures_list = []
    rng = np.random.default_rng(2026)
    for i in range(1, 6):
        fname = f"paper_16x9_0{i}.jpg"
        dest = os.path.join(tex_dir, fname)
        if not os.path.exists(dest):
            low = rng.normal(240, 9, (68, 120)).clip(200, 255).astype(np.uint8)
            mid = rng.normal(0, 8, (270, 480))
            hi = rng.normal(0, 5, (540, 960))
            im_low = Image.fromarray(low, mode="L").resize((960, 540), Image.Resampling.BICUBIC)
            im_mid = Image.fromarray(np.clip(128 + mid, 0, 255).astype(np.uint8), mode="L").resize((960, 540), Image.Resampling.BILINEAR)
            arr = np.asarray(im_low, dtype=np.float32) + (np.asarray(im_mid, dtype=np.float32) - 128) * 0.68 + hi * 0.62
            r_ch = np.clip(arr * 1.00, 190, 252).astype(np.uint8)
            g_ch = np.clip(arr * 0.976, 182, 247).astype(np.uint8)
            b_ch = np.clip(arr * 0.938, 172, 238).astype(np.uint8)
            rgb = np.stack([r_ch, g_ch, b_ch], axis=-1)
            Image.fromarray(rgb, mode="RGB").resize((1920, 1080), Image.Resampling.BICUBIC).save(dest, "JPEG", quality=86)
        textures_list.append(f"textures/{fname}")
    print("[textures] Ready 5 16:9 boiling paper textures.")

    # 5. Copy 6 varied music tracks from Recursos/Canciones -> public/music/ep02/ + update out/credits.txt
    music_dir = ensure(os.path.join(ROOT, "public", "music", "ep02"))
    track_defs = [
        ("01_hook_chill.mp3", "Cheel - Blue Dream.mp3", "Cheel - Blue Dream (YouTube Audio Library)"),
        ("02_min1_quirky.mp3", "Undertale OST 015 - sans.mp3", "Toby Fox - sans. (Undertale OST)"),
        ("03_hour1_morning.mp3", "Edvard Grieg Peer Gynt - Morning Mood.mp3", "Edvard Grieg - Morning Mood (Dominio público)"),
        ("04_day1_days.mp3", "LAKEY INSPIRED - Better Days.mp3", "LAKEY INSPIRED - Better Days (CC / crédito requerido)"),
        ("05_week1_energy.mp3", "Electro-Light - Symbolism [NCS Release].mp3", "Electro-Light - Symbolism [NCS Release] (NCS / crédito requerido)"),
        ("06_outro_drama.mp3", "Mozart - Lacrimosa.mp3", "W. A. Mozart - Lacrimosa (Dominio público)"),
    ]
    music_manifest = []
    credits_lines = [
        "Créditos de audio — ep02-sin-gravedad-5s",
        "Canal: Experimentos Mentales (¿Qué pasaría si...?)",
        "---",
    ]
    for out_name, src_name, credit in track_defs:
        src_path = os.path.join(ROOT, "Recursos", "Canciones", src_name)
        dst_path = os.path.join(music_dir, out_name)
        if os.path.exists(src_path):
            shutil.copyfile(src_path, dst_path)
            music_manifest.append({
                "file": f"music/ep02/{out_name}",
                "mood": "experimentos_mentales",
                "credit": credit,
            })
            credits_lines.append(f"Música: {credit}")

    credits_lines.append("Memes puntuales: clips breves (≤2.2 s) con fines humorísticos/editorial.")
    out_dir = ensure(os.path.join(ROOT, "out"))
    with open(os.path.join(out_dir, "credits.txt"), "w", encoding="utf-8") as f:
        f.write("\n".join(credits_lines) + "\n")

    # 6. Merge cleanly into src/data/assets-manifest.json preserving voiceover
    manifest_path = os.path.join(ROOT, "src", "data", "assets-manifest.json")
    manifest = {}
    if os.path.exists(manifest_path):
        with open(manifest_path, "r", encoding="utf-8") as f:
            manifest = json.load(f)

    manifest["generatedAt"] = "2026-12-26T17:20:00Z"
    manifest["voiceover"] = manifest.get("voiceover") or "audio/voiceover.mp3"
    manifest["broll"] = downloaded_broll
    manifest["music"] = music_manifest
    manifest["memes"] = memes_manifest
    manifest["pets"] = downloaded_pets
    manifest["textures"] = textures_list

    with open(manifest_path, "w", encoding="utf-8") as f:
        json.dump(manifest, f, indent=2, ensure_ascii=False)
    print("[done] assets-manifest.json & out/credits.txt updated!")


if __name__ == "__main__":
    main()
