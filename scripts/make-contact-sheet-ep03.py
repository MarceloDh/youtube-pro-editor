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

    def block_at(sec):
        for b in blocks:
            if b["startSec"] <= sec <= b["endSec"]:
                return b
        return blocks[-1]

    picks = []
    seen = set()

    def pick_at(sec, label):
        b = block_at(sec)
        picks.append((b["id"], label, sec, int(round(sec * fps))))
        seen.add(b["id"])

    def pick_pred(pred, label):
        for b in blocks:
            if b["id"] not in seen and pred(b):
                mid = (b["startSec"] + b["endSec"]) / 2.0
                picks.append((b["id"], label, mid, int(round(mid * fps))))
                seen.add(b["id"])
                return

    pick_pred(lambda b: b.get("blueprintPreset") == "civilization_timeline", "Timeline Fixed (1x)")
    pick_pred(lambda b: b.get("propPreset") == "mouth_tape", "Mouth Tape Prop")
    pick_pred(lambda b: b.get("propPreset") == "chat_phone", "Chat Phone Prop")
    pick_at(136.0, "02:16 Sync Publicidad")
    pick_at(149.0, "02:29 Sync Refresco/Banco")
    pick_pred(lambda b: b.get("propPreset") == "stock_chart", "Stock Chart Prop")
    pick_pred(lambda b: b["type"] == "viral_post" and b.get("handle") == "@banco_honesto", "Viral Banco")
    pick_pred(lambda b: b["type"] == "viral_post" and b.get("handle") == "@marketing_real", "Viral Marketing")
    pick_pred(lambda b: b["type"] == "breaking_news", "Breaking News")
    pick_pred(lambda b: b["type"] == "phase_separator", "Phase Separator")
    pick_at(346.0, "05:46 No Cat Meme")
    pick_pred(lambda b: b["type"] == "broll_video" and b["startSec"] > 10, "Subtitles Spacing")

    rendered = []
    for bid, label, sec, frame in picks[:12]:
        out_png = os.path.join(OUT_DIR, f"qa_ep03_v2_{bid}_{frame}.png")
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

    out_sheet = os.path.join(OUT_DIR, "qa_contact_sheet_ep03_v2.png")
    sheet.save(out_sheet, "PNG")
    print(f"[qa] Saved ep03 v2 contact sheet -> {out_sheet}")


if __name__ == "__main__":
    main()
