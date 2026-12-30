import json
import math
from PIL import Image, ImageDraw

with open("src/data/storyboard.json", encoding="utf-8") as f:
    blocks = json.load(f)["blocks"]

chunks = [
    ("pm04_all_scenes_1_of_3.png", blocks[0:28]),
    ("pm04_all_scenes_2_of_3.png", blocks[28:56]),
    ("pm04_all_scenes_3_of_3.png", blocks[56:81]),
]

W, H = 480, 270
cols = 4
art_dir = r"C:\Users\pinoc\.gemini\antigravity\brain\8b691b0c-7771-4686-a8a2-6d938752ddd3"

for fname, group in chunks:
    rows = math.ceil(len(group) / cols)
    sheet = Image.new("RGB", (W * cols, H * rows), (10, 13, 21))
    dr = ImageDraw.Draw(sheet)
    for i, b in enumerate(group):
        im = Image.open(f"out/preview/scenes/{b['id']}.jpg").resize((W, H))
        x0, y0 = (i % cols) * W, (i // cols) * H
        sheet.paste(im, (x0, y0))
        tag = b.get("narrativeScene") or b.get("blueprintPreset") or b.get("assetId") or b["type"]
        lbl = f"{b['id']} ({b['startSec']:.1f}s) {tag}"
        dr.rectangle([x0 + 4, y0 + 4, x0 + 390, y0 + 26], fill=(0, 0, 0))
        dr.text((x0 + 9, y0 + 8), lbl, fill=(254, 240, 138))
    sheet.save(f"out/{fname}")
    sheet.save(f"{art_dir}\\{fname}")
    print(f"Saved {fname} ({len(group)} scenes)")
