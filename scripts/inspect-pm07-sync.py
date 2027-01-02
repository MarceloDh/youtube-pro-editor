import json

with open("src/data/transcript.json", encoding="utf-8") as f:
    d = json.load(f)

ws = d["words"]
cur = []
idx = 0
for w in ws:
    cur.append(w)
    txt = w["word"]
    if txt.endswith((".", "?", "!", "»", "…")) or len(cur) >= 20:
        idx += 1
        s0 = cur[0]["start"]
        s1 = cur[-1]["end"]
        line = " ".join(x["word"] for x in cur)
        print(f"{idx:03d} | {s0:6.2f}-{s1:6.2f} ({s1-s0:4.2f}s) | {line}")
        cur = []
if cur:
    idx += 1
    s0 = cur[0]["start"]
    s1 = cur[-1]["end"]
    line = " ".join(x["word"] for x in cur)
    print(f"{idx:03d} | {s0:6.2f}-{s1:6.2f} ({s1-s0:4.2f}s) | {line}")
print(f"TOTAL DURATION: {d['durationSec']}s | WORDS: {len(ws)}")
