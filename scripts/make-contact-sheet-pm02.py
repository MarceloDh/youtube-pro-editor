import json
import os
import shutil
from PIL import Image, ImageDraw, ImageFont

ROOT = r"c:\Users\pinoc\Desktop\Vídeos YT"
OUT = os.path.join(ROOT, "out")
SCENES = os.path.join(OUT, "preview", "scenes")
ART = r"C:\Users\pinoc\.gemini\antigravity\brain\8b691b0c-7771-4686-a8a2-6d938752ddd3"

with open(os.path.join(ROOT, "src", "data", "storyboard.json"), "r", encoding="utf-8") as f:
    blocks = json.load(f)["blocks"]

wanted = []


def pick(pred, tag):
    for b in blocks:
        if b["id"] not in [w[0]["id"] for w in wanted] and pred(b):
            wanted.append((b, tag))
            return


pick(lambda b: b.get("narrativeScene") == "df_night_forest_entry", "Entrada Bosque")
pick(lambda b: b.get("narrativeScene") == "df_branch_snap_freeze", "Crujido Rama")
pick(lambda b: b.get("narrativeScene") == "df_elders_rule_silhouettes", "Regla Ancianos")
pick(lambda b: b.get("narrativeScene") == "df_hiding_behind_trunk", "Tras el Tronco")
pick(lambda b: b.get("narrativeScene") == "df_parallel_footsteps", "Pasos Paralelos")
pick(lambda b: b.get("narrativeScene") == "df_hunter_silhouette_mist", "Cazador Niebla")
pick(lambda b: b.get("narrativeScene") == "df_paranoia_thoughts", "Paranoia R&M")
pick(lambda b: b.get("blueprintPreset") == "silence_vs_trust_curve", "MG: Curva")
pick(lambda b: b.get("narrativeScene") == "df_armor_wall_metaphor", "Muro Armadura")
pick(lambda b: b.get("blueprintPreset") == "armor_cost_split", "MG: Split")
pick(lambda b: b.get("narrativeScene") == "df_match_spark_closeup", "Chispa Fosforo")
pick(lambda b: b.get("narrativeScene") == "df_lantern_lift_glow", "Farol en Alto")
pick(lambda b: b.get("narrativeScene") == "df_hunter_hood_reveal", "Revela Rostro")
pick(lambda b: b.get("narrativeScene") == "df_clara_distant_light", "Luz de Clara")
pick(lambda b: b.get("type") == "broll_video" and b.get("assetId") == "pm02_night_woods", "B-roll Limpio")
pick(lambda b: b.get("narrativeScene") == "df_forest_dawn_together", "Amanecer Juntos")

cols, rows = 4, 4
tw, th = 640, 360
sheet = Image.new("RGB", (cols * tw, rows * th), (12, 12, 16))
draw = ImageDraw.Draw(sheet)
try:
    font = ImageFont.truetype("arial.ttf", 22)
except Exception:
    font = ImageFont.load_default()

for i, (b, label) in enumerate(wanted[:16]):
    p = os.path.join(SCENES, f"{b['id']}.jpg")
    im = Image.open(p).convert("RGB").resize((tw, th), Image.Resampling.LANCZOS)
    x0, y0 = (i % cols) * tw, (i // cols) * th
    sheet.paste(im, (x0, y0))
    sec = b["startSec"]
    tag = f"{int(sec//60):02d}:{int(sec%60):02d} {label} ({b['id']})"
    draw.rectangle([x0 + 8, y0 + 8, x0 + 8 + len(tag) * 12 + 16, y0 + 40], fill=(12, 12, 16))
    draw.text((x0 + 16, y0 + 12), tag, fill=(253, 224, 71), font=font)

out_png = os.path.join(OUT, "qa_contact_sheet_pm02.png")
sheet.save(out_png, "PNG")
shutil.copy2(out_png, os.path.join(ART, "qa_contact_sheet_pm02.png"))
print(f"Saved {out_png} ({len(wanted)} tiles)")
