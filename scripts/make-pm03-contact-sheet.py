import json
from PIL import Image, ImageDraw

with open("src/data/storyboard.json", encoding="utf-8") as f:
    sb = json.load(f)["blocks"]

targets = [
    "b001", # Chapter card
    "b003", # Macro pocket watch open
    "b008", # Smile cracks internal NO
    "b015", # Aurelio knocking Sunday
    "b028", # Unlocked door hands
    "b032", # MG #1 curve hours drain
    "b038", # Transparent reflection in window
    "b040", # Modern midnight message
    "b044", # 15 minutes macro
    "b048", # Aurelio crack in door
    "b054", # Sofia arrives
    "b058", # MG #2 Split YES fear vs NO peace
    "b061", # Three knocks
    "b065", # Deep breath empty hand
    "b072", # Watch ticks color (tic... tac)
    "b082", # Walk dawn peace
]

by_id = {b["id"]: b for b in sb}
W, H = 480, 270
sheet = Image.new("RGB", (W * 4, H * 4), (12, 14, 18))
dr = ImageDraw.Draw(sheet)

for i, bid in enumerate(targets):
    b = by_id[bid]
    im = Image.open(f"out/preview/scenes/{bid}.jpg").resize((W, H))
    x0, y0 = (i % 4) * W, (i // 4) * H
    sheet.paste(im, (x0, y0))
    tag = b.get("narrativeScene") or b.get("blueprintPreset") or b.get("assetId") or b["type"]
    lbl = f"{bid} {b['startSec']:.1f}s {tag}"
    dr.rectangle([x0 + 4, y0 + 4, x0 + 365, y0 + 28], fill=(0, 0, 0))
    dr.text((x0 + 10, y0 + 9), lbl, fill=(254, 240, 138))

sheet.save("out/qa_contact_sheet_pm03.png")
sheet.save(r"C:\Users\pinoc\.gemini\antigravity\brain\8b691b0c-7771-4686-a8a2-6d938752ddd3\qa_contact_sheet_pm03.png")
print("Saved pm03 4x4 contact sheet OK")
