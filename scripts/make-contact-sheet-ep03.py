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

    pick_pred(lambda b: b.get("blueprintPreset") == "civilization_timeline", "MG: ep03 Timeline (1x)")
    pick_pred(lambda b: b.get("blueprintPreset") == "meeting_timer", "MG: Meeting Timer 00:40")
    pick_pred(lambda b: b.get("blueprintPreset") == "ad_honesty_split", "MG: Ad Honesty Split")
    pick_pred(lambda b: b.get("blueprintPreset") == "market_crash_chart", "MG: Market Crash -42%")
    pick_pred(lambda b: b.get("blueprintPreset") == "white_lies_pie", "MG: White Lies 80/20")
    pick_pred(lambda b: b["type"] == "phase_separator", "Phase Separator")
    pick_pred(lambda b: b.get("propPreset") == "mouth_tape" and b.get("framing") == "full", "Hand-Inked MouthTape")
    pick_pred(lambda b: b.get("propPreset") == "lie_detector", "Hand-Inked Detector")
    pick_pred(lambda b: b["type"] == "breaking_news", "Breaking News")
    pick_pred(lambda b: b["type"] == "viral_post", "Viral Post Unique")
    pick_pred(lambda b: b["type"] == "phone_notification", "Phone Notification")
    pick_pred(lambda b: b["scene"] == "Scene06_SportsAndEnding" and b["type"] == "broll_video", "Clean Outro NoSubs")

    rendered = []
    for bid, label, sec, frame in picks[:12]:
        out_png = os.path.join(OUT_DIR, f"qa_ep03_v2_{bid}.png")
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
