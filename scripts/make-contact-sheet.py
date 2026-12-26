import json
import os
import subprocess
from PIL import Image, ImageDraw, ImageFont

ROOT = r"c:\Users\pinoc\Desktop\Vídeos YT"
OUT_DIR = os.path.join(ROOT, "out")
os.makedirs(OUT_DIR, exist_ok=True)


def main():
    with open(os.path.join(ROOT, "src", "data", "storyboard.json"), "r", encoding="utf-8") as f:
        sb = json.load(f)
    fps = sb.get("fps", 30)
    blocks = sb["blocks"]

    # Pick 12 representative frames covering every shot type & every act
    picks = []
    seen_ids = set()

    def pick_first(pred, label):
        for b in blocks:
            if b["id"] in seen_ids:
                continue
            if pred(b):
                mid = (b["startSec"] + b["endSec"]) / 2.0
                # Offset slightly into pet meme popup when checking one
                if b.get("petMemeOverlay", {}).get("enabled"):
                    mid = b["startSec"] + b["petMemeOverlay"]["delaySec"] + 0.8
                picks.append((b["id"], label, mid, int(round(mid * fps))))
                seen_ids.add(b["id"])
                return

    pick_first(lambda b: b["scene"] == "Scene01_Hook" and b["type"] == "broll_video", "Hook B-roll")
    pick_first(lambda b: b["scene"] == "Scene01_Hook" and b["type"] == "vector_character_scene", "HandInked Hook")
    pick_first(lambda b: b["type"] == "motion_graphic_visual" and b.get("blueprintPreset") == "gravity_drop", "Blueprint g=0")
    pick_first(lambda b: b["scene"] == "Scene02_Minute1" and b["type"] == "vector_character_scene" and b.get("propPreset") == "floating_coffee", "Min1 Coffee")
    pick_first(lambda b: b.get("blueprintPreset") == "earth_spin", "Earth 1670km/h")
    pick_first(lambda b: b.get("petMemeOverlay", {}).get("enabled"), "PetMeme Popup")
    pick_first(lambda b: b.get("blueprintPreset") == "car_vs_plane", "Car vs Plane")
    pick_first(lambda b: b["type"] == "meme_cutaway", "Meme FullFrame")
    pick_first(lambda b: b.get("blueprintPreset") == "countdown_1159", "Alert 11:59")
    pick_first(lambda b: b["scene"] == "Scene05_Week1Society" and b["type"] == "editorial_cutout", "Week1 Cutout")
    pick_first(lambda b: b["scene"] == "Scene06_SportsAndEnding" and b["type"] == "vector_character_scene" and b.get("propPreset") == "basketball_zero_g", "ZeroG Basket")
    pick_first(lambda b: b.get("showSubtitles") is True and b["scene"] == "Scene06_SportsAndEnding", "Outro Subtitles")

    # Fill remaining slots up to 12 if needed
    for b in blocks:
        if len(picks) >= 12:
            break
        if b["id"] not in seen_ids and b["type"] != "kinetic_type":
            mid = (b["startSec"] + b["endSec"]) / 2.0
            picks.append((b["id"], b["type"], mid, int(round(mid * fps))))
            seen_ids.add(b["id"])

    print(f"[qa] Rendering {len(picks)} keyframes for contact sheet...")
    rendered = []
    for bid, label, sec, frame in picks[:12]:
        out_png = os.path.join(OUT_DIR, f"qa_ep02_{bid}.png")
        cmd = [
            "npx.cmd" if os.name == "nt" else "npx",
            "remotion", "still", "src/index.ts", "MainVideo",
            out_png, f"--frame={frame}",
        ]
        subprocess.run(cmd, cwd=ROOT, check=True)
        rendered.append((bid, label, sec, frame, out_png))

    # Compose 4x3 contact sheet (each tile 640x360 -> canvas 2560x1080)
    tile_w, tile_h = 640, 360
    cols, rows = 4, 3
    sheet = Image.new("RGB", (tile_w * cols, tile_h * rows), (18, 18, 20))
    draw = ImageDraw.Draw(sheet)

    try:
        font = ImageFont.truetype("arial.ttf", 22)
    except Exception:
        font = ImageFont.load_default()

    for idx, (bid, label, sec, frame, png_path) in enumerate(rendered):
        r = idx // cols
        c = idx % cols
        im = Image.open(png_path).convert("RGB").resize((tile_w, tile_h), Image.Resampling.LANCZOS)
        x0, y0 = c * tile_w, r * tile_h
        sheet.paste(im, (x0, y0))
        mins = int(sec // 60)
        secs = int(sec % 60)
        tag = f"{mins:02d}:{secs:02d}  {label} ({bid})"
        draw.rectangle([x0 + 8, y0 + 8, x0 + 8 + len(tag) * 12 + 16, y0 + 40], fill=(15, 15, 18))
        draw.text((x0 + 16, y0 + 13), tag, fill=(255, 225, 86), font=font)

    out_sheet = os.path.join(OUT_DIR, "qa_contact_sheet.png")
    sheet.save(out_sheet, "PNG")
    print(f"[qa] Saved contact sheet -> {out_sheet}")


if __name__ == "__main__":
    main()
