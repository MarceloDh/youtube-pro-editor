import json
import os
import shutil
from PIL import Image, ImageDraw, ImageFont

ROOT = r"c:\Users\pinoc\Desktop\Vídeos YT"
SCENES_DIR = os.path.join(ROOT, "out", "preview", "scenes")
OUT_DIR = os.path.join(ROOT, "out")
ART_DIR = r"C:\Users\pinoc\.gemini\antigravity\brain\8b691b0c-7771-4686-a8a2-6d938752ddd3"

sb = json.load(open(os.path.join(ROOT, "src", "data", "storyboard.json"), encoding="utf-8"))
blocks = sb["blocks"]

COLS = 3
ROWS = 9
PER_SHEET = COLS * ROWS
W, H = 480, 270
LBL_H = 34

try:
    font = ImageFont.truetype("C:/Windows/Fonts/segoeuib.ttf", 19)
except Exception:
    font = ImageFont.load_default()

def fmt(sec):
    m = int(sec // 60)
    s = int(sec % 60)
    return f"{m:02d}:{s:02d}"

for sheet_idx in range(3):
    chunk = blocks[sheet_idx * PER_SHEET : (sheet_idx + 1) * PER_SHEET]
    if not chunk:
        continue
    sheet = Image.new("RGB", (W * COLS, (H + LBL_H) * ROWS), (10, 14, 24))
    dr = ImageDraw.Draw(sheet)
    for i, b in enumerate(chunk):
        r, c = i // COLS, i % COLS
        x0, y0 = c * W, r * (H + LBL_H)
        img_path = None
        for ext in (".jpg", ".png"):
            cand = os.path.join(SCENES_DIR, f"{b['id']}{ext}")
            if os.path.exists(cand):
                img_path = cand
                break
        if img_path:
            im = Image.open(img_path).convert("RGB").resize((W, H))
            sheet.paste(im, (x0, y0 + LBL_H))
        dr.rectangle([x0, y0, x0 + W, y0 + LBL_H], fill=(16, 22, 36))
        tag = b.get("narrativeScene") or b.get("blueprintPreset") or b.get("assetId") or b.get("type")
        dr.text((x0 + 8, y0 + 6), f"{b['id']} {fmt(b['startSec'])} | {tag}"[:48], fill=(254, 240, 138), font=font)

    out_name = f"pm05_all_scenes_{sheet_idx + 1}_of_3.png"
    out_path = os.path.join(OUT_DIR, out_name)
    sheet.save(out_path)
    shutil.copyfile(out_path, os.path.join(ART_DIR, out_name))
    print(f"[sheets] Saved {out_name} ({len(chunk)} scenes)")
