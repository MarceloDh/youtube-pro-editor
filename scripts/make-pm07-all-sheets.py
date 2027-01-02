import json
import math
import os
import shutil
from PIL import Image, ImageDraw

ROOT = r"c:\Users\pinoc\Desktop\Vídeos YT"
ART_DIR = r"C:\Users\pinoc\.gemini\antigravity\brain\8b691b0c-7771-4686-a8a2-6d938752ddd3"
SCENES_DIR = os.path.join(ROOT, "out", "preview", "scenes")

with open(os.path.join(ROOT, "src", "data", "storyboard.json"), encoding="utf-8") as f:
    sb = json.load(f)

blocks = sb["blocks"]
PER_SHEET = 36  # 6 cols x 6 rows
COLS = 6
TW, TH = 360, 202
PAD = 12
HDR = 24
NUM_SHEETS = math.ceil(len(blocks) / PER_SHEET)

for s_idx in range(NUM_SHEETS):
    chunk = blocks[s_idx * PER_SHEET : (s_idx + 1) * PER_SHEET]
    rows = math.ceil(len(chunk) / COLS)
    W = PAD + COLS * (TW + PAD)
    H = 44 + rows * (TH + HDR + PAD) + PAD
    canvas = Image.new("RGB", (W, H), (8, 12, 22))
    draw = ImageDraw.Draw(canvas)
    draw.text(
        (PAD, 12),
        f"BRRUMARIO PM07 — El Farero que Apagó su Luz · Hoja {s_idx+1}/{NUM_SHEETS} ({chunk[0]['id']}..{chunk[-1]['id']})",
        fill=(245, 200, 110),
    )

    for i, b in enumerate(chunk):
        r = i // COLS
        c = i % COLS
        x0 = PAD + c * (TW + PAD)
        y0 = 44 + r * (TH + HDR + PAD)
        jpg = os.path.join(SCENES_DIR, f"{b['id']}.jpg")
        if os.path.exists(jpg):
            im = Image.open(jpg).convert("RGB").resize((TW, TH), Image.Resampling.LANCZOS)
            canvas.paste(im, (x0, y0))
        draw.rectangle([x0, y0 + TH, x0 + TW, y0 + TH + HDR], fill=(16, 23, 38))
        tag = b.get("narrativeScene") or b.get("blueprintPreset") or b.get("assetId") or b.get("headline") or b["type"]
        shot = b.get("cameraShot", "")
        dur = b["endSec"] - b["startSec"]
        label = f"{b['id']} ({dur:.1f}s {shot}) {str(tag)[:28]}"
        draw.text((x0 + 6, y0 + TH + 5), label, fill=(235, 240, 248))

    out_local = os.path.join(ROOT, "out", f"pm07_all_scenes_{s_idx+1}_of_{NUM_SHEETS}.png")
    out_art = os.path.join(ART_DIR, f"pm07_all_scenes_{s_idx+1}_of_{NUM_SHEETS}.png")
    canvas.save(out_local)
    shutil.copy2(out_local, out_art)
    print(f"[sheet] Saved {os.path.basename(out_local)} ({len(chunk)} scenes)")
