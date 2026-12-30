import json
from PIL import Image, ImageDraw

with open("src/data/storyboard.json", encoding="utf-8") as f:
    sb = json.load(f)["blocks"]

targets = [
    "df_ch1_coat_buckle",
    "df_ch1_soft_boots_leaves",
    "df_ch1_wind_owl_canopy",
    "silence_vs_trust_curve",
    "df_ch2_boots_staff_detail",
    "df_ch3_modern_dialogue_bar",
    "dark_forest_matrix",
    "armor_cost_split",
    "df_ch3_cold_trembling_hands",
    "df_ch3_hunter_hunched_fear",
    "df_ch4_hands_pocket_match",
    "df_match_spark_closeup",
    "df_ch4_lantern_wick_door",
    "df_ch4_staff_gently_touches",
    "df_hunter_hood_reveal",
    "df_ch5_hills_stream_lights",
]

picks = [
    next(b for b in sb if b.get("narrativeScene") == t or b.get("blueprintPreset") == t)
    for t in targets
]

W, H = 480, 270
sheet = Image.new("RGB", (W * 4, H * 4), (12, 14, 18))
dr = ImageDraw.Draw(sheet)

for i, b in enumerate(picks):
    im = Image.open(f"out/preview/scenes/{b['id']}.jpg").resize((W, H))
    x0, y0 = (i % 4) * W, (i // 4) * H
    sheet.paste(im, (x0, y0))
    lbl = f"{b['id']} {b['startSec']:.1f}s {b.get('narrativeScene') or b.get('blueprintPreset')}"
    dr.rectangle([x0 + 4, y0 + 4, x0 + 360, y0 + 28], fill=(0, 0, 0))
    dr.text((x0 + 10, y0 + 9), lbl, fill=(254, 240, 138))

sheet.save("out/qa_contact_sheet_pm02.png")
sheet.save(r"C:\Users\pinoc\.gemini\antigravity\brain\8b691b0c-7771-4686-a8a2-6d938752ddd3\qa_contact_sheet_pm02.png")
print("Saved 4x4 contact sheet OK")
