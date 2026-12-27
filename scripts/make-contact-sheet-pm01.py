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

    picks = []
    seen = set()

    def pick_pred(pred, label):
        for b in blocks:
            if b["id"] not in seen and pred(b):
                mid = (b["startSec"] + b["endSec"]) / 2.0
                picks.append((b["id"], label, mid, int(round(mid * fps))))
                seen.add(b["id"])
                return

    pick_pred(lambda b: b.get("narrativeScene") == "desk_overload", "Anim: Desk Overload")
    pick_pred(lambda b: b.get("narrativeScene") == "rain_walk_to_workshop", "Anim: Rain Walk")
    pick_pred(lambda b: b.get("narrativeScene") == "door_open_workshop", "Anim: Door Open")
    pick_pred(lambda b: b.get("narrativeScene") == "carpenter_planing", "Anim: Carpenter Plane")
    pick_pred(lambda b: b.get("narrativeScene") == "grab_bottle_lift", "Anim: Grab & Lift Bottle")
    pick_pred(lambda b: b.get("narrativeScene") == "bottle_closeup_water", "Anim: Bottle Closeup")
    pick_pred(lambda b: b.get("narrativeScene") == "arm_tremble_hour", "Anim: Arm Tremble 1h")
    pick_pred(lambda b: b.get("narrativeScene") == "bottle_drop_table", "Anim: Drop Bottle!")
    pick_pred(lambda b: b.get("narrativeScene") == "push_bottle_away", "Anim: Push Away")
    pick_pred(lambda b: b.get("blueprintPreset") == "bottle_weight_curve", "MG: Weight Curve")
    pick_pred(lambda b: b.get("blueprintPreset") == "time_vs_pain_split", "MG: Time vs Pain")
    pick_pred(lambda b: b.get("narrativeScene") == "dawn_walk_free", "Anim: Dawn Free")

    rendered = []
    for bid, label, sec, frame in picks[:12]:
        out_png = os.path.join(OUT_DIR, f"qa_pm01_{bid}.png")
        subprocess.run(
            ["npx.cmd", "remotion", "still", "src/index.ts", "MainVideo", out_png, f"--frame={frame}"],
            cwd=ROOT,
            check=True,
        )
        rendered.append((bid, label, sec, out_png))

    tw, th = 640, 360
    sheet = Image.new("RGB", (tw * 4, th * 3), (18, 18, 20))
    draw = ImageDraw.Draw(sheet)
    try:
        font = ImageFont.truetype("arial.ttf", 22)
    except Exception:
        font = ImageFont.load_default()

    for idx, (bid, label, sec, png_path) in enumerate(rendered):
        im = Image.open(png_path).convert("RGB").resize((tw, th), Image.Resampling.LANCZOS)
        x0, y0 = (idx % 4) * tw, (idx // 4) * th
        sheet.paste(im, (x0, y0))
        tag = f"{int(sec//60):02d}:{int(sec%60):02d}  {label} ({bid})"
        draw.rectangle([x0 + 8, y0 + 8, x0 + 8 + len(tag) * 12 + 16, y0 + 40], fill=(15, 15, 18))
        draw.text((x0 + 16, y0 + 13), tag, fill=(255, 225, 86), font=font)

    out_sheet = os.path.join(OUT_DIR, "qa_contact_sheet_pm01_code_v3.png")
    sheet.save(out_sheet, "PNG")
    print(f"[qa] Saved pm01 contact sheet -> {out_sheet}")


if __name__ == "__main__":
    main()
