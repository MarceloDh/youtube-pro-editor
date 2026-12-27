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

    pick_pred(lambda b: b.get("blueprintPreset") == "network_collapse", "MG: Network Collapse")
    pick_pred(lambda b: b.get("blueprintPreset") == "router_reboot_counter", "MG: Router Counter")
    pick_pred(lambda b: b.get("blueprintPreset") == "payment_cascade", "MG: Payment Cascade")
    pick_pred(lambda b: b.get("blueprintPreset") == "cloud_vs_local", "MG: Cloud vs Local")
    pick_pred(lambda b: b.get("blueprintPreset") == "info_revival", "MG: Info Revival")
    pick_pred(lambda b: b.get("blueprintPreset") == "brain_detox", "MG: Brain Detox")
    pick_pred(lambda b: b.get("blueprintPreset") == "civilization_timeline", "MG: Timeline (1x)")
    pick_pred(lambda b: b["type"] == "phase_separator", "Phase Separator")
    pick_pred(lambda b: b.get("propPreset") == "card_declined", "Hand-Inked Card")
    pick_pred(lambda b: b.get("propPreset") == "megaphone_alert", "Hand-Inked Object")
    pick_pred(lambda b: b["type"] == "breaking_news", "Breaking News")
    pick_pred(lambda b: b["scene"] == "Scene06_SportsAndEnding" and b["type"] == "broll_video", "Clean Outro NoSubs")

    rendered = []
    for bid, label, sec, frame in picks[:12]:
        out_png = os.path.join(OUT_DIR, f"qa_ep04_v2_{bid}.png")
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

    out_sheet = os.path.join(OUT_DIR, "qa_contact_sheet_ep04_v2.png")
    sheet.save(out_sheet, "PNG")
    print(f"[qa] Saved ep04 v2 contact sheet -> {out_sheet}")


if __name__ == "__main__":
    main()
