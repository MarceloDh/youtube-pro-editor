import json
import os

ROOT = r"c:\Users\pinoc\Desktop\Vídeos YT"


def find_phrase_time(words, needle_words, fallback_sec, min_sec=0.0):
    norm = [w["word"].lower().strip(".,?!;:…\"'¿¡()“”") for w in words]
    n = len(needle_words)
    for i in range(len(norm) - n + 1):
        if float(words[i]["start"]) >= min_sec and norm[i : i + n] == needle_words:
            return float(words[i]["start"])
    return float(fallback_sec)


def main():
    with open(os.path.join(ROOT, "src", "data", "transcript.json"), "r", encoding="utf-8") as f:
        tr = json.load(f)
    with open(os.path.join(ROOT, "src", "data", "assets-manifest.json"), "r", encoding="utf-8-sig") as f:
        manifest = json.load(f)

    total = float(tr["durationSec"])
    words = tr["words"]

    # Exact act boundaries from es-MX-DaliaNeural transcript
    t_min1 = find_phrase_time(words, ["minuto", "uno"], total * 0.14)
    t_hr1 = find_phrase_time(words, ["hora", "uno"], total * 0.30, min_sec=t_min1 + 15.0)
    t_day1 = find_phrase_time(words, ["día", "uno"], total * 0.50, min_sec=t_hr1 + 20.0)
    t_wk1 = find_phrase_time(words, ["semana", "uno"], total * 0.70, min_sec=t_day1 + 20.0)
    t_outro = find_phrase_time(words, ["al", "final"], total * 0.87, min_sec=t_wk1 + 20.0)

    # Scoped phrase anchors inside Hora 1 & Día 1
    t_pub = find_phrase_time(words, ["publicidad"], t_hr1 + 20.0, min_sec=t_hr1 + 5.0)
    t_juz = find_phrase_time(words, ["juzgados"], t_hr1 + 48.0, min_sec=t_pub + 8.0)
    t_bol = find_phrase_time(words, ["bolsa"], t_day1 + 18.0, min_sec=t_day1 + 4.0)
    t_och = find_phrase_time(words, ["ochenta"], t_day1 + 40.0, min_sec=t_bol + 6.0)

    bounds = [0.0, t_min1, t_hr1, t_day1, t_wk1, t_outro, total]
    for i in range(1, len(bounds)):
        if bounds[i] <= bounds[i - 1] + 15:
            bounds[i] = bounds[i - 1] + (total - bounds[i - 1]) / (len(bounds) - i)
    bounds[-1] = total

    # ONLY visually verified B-roll from out/broll_audit_ep03.png!
    # Rejected: ep03_billboard_city, ep03_dating_phone, ep03_psychologist,
    # ep03_restaurant_quiet, ep03_soda_drink, ep03_thinking_window
    used_broll = set()

    def take_broll(preferred):
        for p in preferred:
            if p in manifest.get("broll", {}) and p not in used_broll:
                used_broll.add(p)
                return p
        return None

    bg_cycle = ["mixed_media", "parallax_25d", "comic_burst"]
    bg_cursor = 0
    last_bg_variant = None

    def next_bg_variant(pref=None):
        nonlocal bg_cursor, last_bg_variant
        if pref and pref != last_bg_variant:
            last_bg_variant = pref
            return pref
        for _ in range(3):
            cand = bg_cycle[bg_cursor % 3]
            bg_cursor += 1
            if cand != last_bg_variant:
                last_bg_variant = cand
                return cand
        return "parallax_25d"

    comic_colors = ["#D97706", "#EA580C", "#0F766E"]
    phase_colors = {
        "Scene01_Hook": "#DBEAFE",
        "Scene02_Minute1": "#FEF3C7",
        "Scene03_Hour1Physics": "#CCFBF1",
        "Scene04_Day1Alarm": "#FEE2E2",
        "Scene05_Week1Society": "#E0E7FF",
        "Scene06_SportsAndEnding": "#DCFCE7",
    }

    blocks = []
    bid = 1

    def add_block(scene_name, stype, start_s, end_s, cfg):
        nonlocal bid
        b = {
            "id": f"b{bid:03d}",
            "scene": scene_name,
            "type": stype,
            "startSec": round(start_s, 2),
            "endSec": round(end_s, 2),
        }
        for k in (
            "background",
            "headline",
            "accentText",
            "appName",
            "sender",
            "message",
            "stampText",
            "handle",
            "timelineStages",
        ):
            if k in cfg:
                b[k] = cfg[k]
        if cfg.get("punch"):
            b["cameraPunch"] = True
        if cfg.get("shake"):
            b["cameraShake"] = True

        if stype == "broll_video":
            aid = take_broll(cfg.get("asset", []))
            assert aid is not None, f"Missing/duplicate verified B-roll for {cfg.get('asset')}"
            b["assetId"] = aid
        elif stype == "vector_character_scene":
            b["characterAction"] = cfg.get("action", "explain")
            b["propPreset"] = cfg.get("prop", "lie_detector")
            b["framing"] = cfg.get("framing", "full")
            bv = next_bg_variant(cfg.get("bgVar"))
            b["bgVariant"] = bv
            b["phaseColor"] = phase_colors.get(scene_name, "#E0E7FF")
            b["comicColor"] = cfg.get("comic", comic_colors[bid % 3])
            b["outfitColor"] = cfg.get("outfit", ["#2563EB", "#E04F26", "#0F766E", "#B45309"][bid % 4])
            if bv == "mixed_media":
                b["brollBgId"] = cfg.get("brollBg", "ep03_city_calm")
        elif stype == "motion_graphic_visual":
            b["blueprintPreset"] = cfg.get("preset", "civilization_timeline")
            if cfg.get("brollBg"):
                b["brollBgId"] = cfg["brollBg"]
        elif stype == "phase_separator":
            b["phaseIndex"] = cfg.get("phaseIndex", 1)
            b["phaseSubtitle"] = cfg.get("phaseSubtitle", "SIGUIENTE FASE")
            b["phaseColor"] = cfg.get("phaseColor", "#0F766E")
        elif stype == "editorial_cutout":
            b["editorialVariant"] = cfg.get("variant", "forum")
        elif stype == "meme_cutaway":
            if cfg.get("meme") in manifest.get("memes", {}):
                b["memeId"] = cfg["meme"]

        if (
            cfg.get("pet")
            and cfg["pet"] in manifest.get("pets", {})
            and b["type"] not in ("meme_cutaway", "kinetic_type", "phase_separator")
            and end_s <= total - 30.0
        ):
            b_dur = end_s - start_s
            if b_dur >= 2.2:
                b["petMemeOverlay"] = {
                    "enabled": True,
                    "delaySec": round(min(0.8, b_dur * 0.25), 2),
                    "durationSec": round(min(1.9, b_dur * 0.65), 2),
                    "emotion": cfg["pet"],
                }

        blocks.append(b)
        bid += 1

    def layout_act(scene_name, start_s, end_s, specs):
        raw_durs = []
        for stype, _ in specs:
            if stype == "phase_separator":
                raw_durs.append(1.5)
            elif stype == "meme_cutaway":
                raw_durs.append(2.15)
            elif stype == "kinetic_type":
                raw_durs.append(1.6)
            elif stype == "motion_graphic_visual":
                raw_durs.append(7.8)
            elif stype == "vector_character_scene":
                raw_durs.append(4.2)
            elif stype in ("phone_notification", "breaking_news", "viral_post", "editorial_cutout"):
                raw_durs.append(3.9)
            elif stype == "broll_video":
                raw_durs.append(3.5)
            else:
                raw_durs.append(4.0)
        fixed = sum(d for (st, _), d in zip(specs, raw_durs) if st in ("meme_cutaway", "phase_separator"))
        other = sum(d for (st, _), d in zip(specs, raw_durs) if st not in ("meme_cutaway", "phase_separator"))
        scale = max(0.35, (end_s - start_s - fixed) / max(0.1, other))
        cursor = start_s
        for idx, ((stype, cfg), rd) in enumerate(zip(specs, raw_durs)):
            dur = rd if stype in ("meme_cutaway", "phase_separator") else rd * scale
            b_end = end_s if idx == len(specs) - 1 else cursor + dur
            add_block(scene_name, stype, cursor, b_end, cfg)
            cursor = b_end

    # ACT 1: HOOK (1x timeline with ep03 stages, 1st truth_bubble)
    layout_act(
        "Scene01_Hook",
        bounds[0],
        bounds[1],
        [
            ("broll_video", {"asset": ["ep03_morning_wake"], "accentText": "9:00 AM", "punch": True}),
            ("kinetic_type", {"background": "halftone", "headline": "CERO MENTIRAS", "punch": True}),
            ("vector_character_scene", {"action": "surprise", "prop": "truth_bubble", "framing": "closeup", "bgVar": "comic_burst", "comic": "#EA580C", "accentText": "7 DÍAS", "outfit": "#2563EB", "shake": True}),
            ("phone_notification", {"appName": "WHATSAPP", "sender": "Mamá", "message": "Sí fui yo quien borró tus fotos.", "background": "boiling_paper", "punch": True}),
            ("broll_video", {"asset": ["ep03_couple_talk"], "accentText": "SIN EXCUSAS"}),
            ("motion_graphic_visual", {
                "preset": "civilization_timeline",
                "brollBg": "ep03_city_calm",
                "accentText": "MAPA DEL EXPERIMENTO: 7 DÍAS",
                "timelineStages": [
                    {"label": "MIN 1", "desc": "Juntas de 40s", "color": "#FACC15"},
                    {"label": "HORA 1", "desc": "Promesas caen", "color": "#38BDF8"},
                    {"label": "DÍA 1", "desc": "Silencio total", "color": "#FF6B4A"},
                    {"label": "SEMANA 1", "desc": "Honestidad real", "color": "#4ADE80"},
                ],
            }),
        ],
    )

    # ACT 2: MINUTO 1 (meeting_timer 00:40!)
    layout_act(
        "Scene02_Minute1",
        bounds[1],
        bounds[2],
        [
            ("phase_separator", {"headline": "MINUTO 1", "phaseSubtitle": "ARRANCA EL CAOS", "phaseIndex": 1, "phaseColor": "#D97706"}),
            ("broll_video", {"asset": ["ep03_office_meeting"], "accentText": "SILENCIO"}),
            ("vector_character_scene", {"action": "surprise", "prop": "mouth_tape", "framing": "full", "bgVar": "parallax_25d", "accentText": "¿ME QUEDA BIEN?", "outfit": "#E04F26", "shake": True}),
            ("broll_video", {"asset": ["ep03_phone_chat"], "accentText": "WHATSAPP"}),
            ("phone_notification", {"appName": "MENSAJES", "sender": "Tu amigo", "message": "Lo vi hace 3 horas, no tenía ganas.", "background": "halftone", "punch": True}),
            ("motion_graphic_visual", {"preset": "meeting_timer", "accentText": "DURACIÓN DE LA JUNTA SIN MENTIRAS", "punch": True}),
            ("broll_video", {"asset": ["ep03_boss_desk"], "accentText": "SIN EXCUSAS", "pet": "confusion"}),
            ("meme_cutaway", {"meme": "ep03_meme_sideeye"}),
            ("editorial_cutout", {"background": "boiling_paper", "headline": "BUSCO OTRO TRABAJO", "accentText": "DICHO EN VOZ ALTA", "variant": "forum"}),
        ],
    )

    # ACT 3: HORA 1 (ad_honesty_split + verified TV/money/court clips!)
    layout_act(
        "Scene03_Hour1Physics",
        bounds[2],
        t_pub,
        [
            ("phase_separator", {"headline": "HORA 1", "phaseSubtitle": "CAEN LAS PROMESAS", "phaseIndex": 2, "phaseColor": "#0F766E"}),
            ("broll_video", {"asset": ["ep03_news_broadcast"], "accentText": "EN DIRECTO"}),
            ("breaking_news", {"headline": "PRESENTADORES ADMITEN NO ENTENDER LA NOTICIA", "accentText": "ÚLTIMA HORA", "stampText": "EN VIVO", "background": "boiling_paper", "shake": True}),
            ("broll_video", {"asset": ["ep03_tv_interview"], "accentText": "POLÍTICOS EN VIVO"}),
        ],
    )
    layout_act(
        "Scene03_Hour1Physics",
        t_pub,
        t_juz,
        [
            ("motion_graphic_visual", {"preset": "ad_honesty_split", "accentText": "La verdad cruda en 1 segundo", "punch": True}),
            ("broll_video", {"asset": ["ep03_money_bank"], "accentText": "BANCOS"}),
            ("viral_post", {"handle": "@banco_honesto", "message": "Nos encanta tu dinero mientras no lo pidas de vuelta.", "background": "boiling_paper", "pet": "panico"}),
            ("vector_character_scene", {"action": "talk", "prop": "chat_phone", "framing": "closeup", "bgVar": "mixed_media", "brollBg": "ep03_office_meeting", "accentText": "APPS DE CITAS", "outfit": "#1D4ED8"}),
        ],
    )
    layout_act(
        "Scene03_Hour1Physics",
        t_juz,
        bounds[3],
        [
            ("vector_character_scene", {"action": "explain", "prop": "tv_mic", "framing": "full", "bgVar": "comic_burst", "comic": "#0F766E", "accentText": "JUZGADOS", "outfit": "#B45309"}),
            ("broll_video", {"asset": ["ep03_court_gavel"], "accentText": "3 CASOS PERDIDOS", "punch": True}),
        ],
    )

    # ACT 4: DÍA 1 (market_crash_chart + white_lies_pie!)
    layout_act(
        "Scene04_Day1Alarm",
        bounds[3],
        t_bol,
        [
            ("phase_separator", {"headline": "DÍA 1", "phaseSubtitle": "EL SILENCIO TOTAL", "phaseIndex": 3, "phaseColor": "#B91C1C"}),
            ("broll_video", {"asset": ["ep03_family_dinner"], "accentText": "CENAS CANCELADAS"}),
            ("vector_character_scene", {"action": "explain", "prop": "mouth_tape", "framing": "object_only", "bgVar": "parallax_25d", "accentText": "SILENCIO TOTAL", "outfit": "#B91C1C"}),
        ],
    )
    layout_act(
        "Scene04_Day1Alarm",
        t_bol,
        t_och,
        [
            ("broll_video", {"asset": ["ep03_stock_market"], "accentText": "BOLSA CAE", "shake": True}),
            ("motion_graphic_visual", {"preset": "market_crash_chart", "brollBg": "ep03_stock_market", "accentText": "BOLSA EN DIRECTO", "shake": True}),
            ("viral_post", {"handle": "@oficina_pro", "message": "Hoy vine con cinta en la boca por prevención laboral.", "background": "boiling_paper", "pet": "indiferencia"}),
            ("meme_cutaway", {"meme": "ep03_meme_fine"}),
        ],
    )
    layout_act(
        "Scene04_Day1Alarm",
        t_och,
        bounds[4],
        [
            ("motion_graphic_visual", {"preset": "white_lies_pie", "brollBg": "ep03_crowd_street", "accentText": "¿POR QUÉ MENTIMOS CADA DÍA?", "punch": True}),
            ("vector_character_scene", {"action": "explain", "prop": "lie_detector", "framing": "closeup", "bgVar": "comic_burst", "comic": "#EA580C", "accentText": "CASCO SOCIAL", "outfit": "#BE123C"}),
        ],
    )

    # ACT 5: SEMANA 1
    layout_act(
        "Scene05_Week1Society",
        bounds[4],
        bounds[5],
        [
            ("phase_separator", {"headline": "SEMANA 1", "phaseSubtitle": "NUEVA NORMALIDAD", "phaseIndex": 4, "phaseColor": "#1D4ED8"}),
            ("vector_character_scene", {"action": "walk", "prop": "clock_1200", "framing": "full", "bgVar": "parallax_25d", "accentText": "DESVÍO TÉCNICO", "outfit": "#1D4ED8"}),
            ("broll_video", {"asset": ["ep03_contract_sign"], "accentText": "1 PÁGINA"}),
            ("meme_cutaway", {"meme": "ep03_meme_violin"}),
            ("viral_post", {"handle": "@marketing_real", "message": "Nuestro producto es caro, pero al menos no te mentimos.", "background": "boiling_paper"}),
            ("editorial_cutout", {"background": "boiling_paper", "headline": "MARKETING HONESTO", "accentText": "DÍA 5", "variant": "report"}),
            ("broll_video", {"asset": ["ep03_friends_laugh"], "accentText": "AMISTAD REAL", "pet": "orgullo"}),
            ("vector_character_scene", {"action": "talk", "prop": "globe_spin", "framing": "closeup", "bgVar": "mixed_media", "brollBg": "ep03_sunrise_relief", "accentText": "DÍA 7 • 9:00 AM", "outfit": "#0F766E"}),
        ],
    )

    # ACT 6: CIERRE EMOTIVO (0 memes in last 30s, 2nd truth_bubble!)
    layout_act(
        "Scene06_SportsAndEnding",
        bounds[5],
        bounds[6],
        [
            ("broll_video", {"asset": ["ep03_city_calm"], "accentText": "DÍA 7"}),
            ("vector_character_scene", {"action": "explain", "prop": "truth_bubble", "framing": "full", "bgVar": "comic_burst", "comic": "#D97706", "accentText": "¿DE VERDAD?", "outfit": "#2563EB"}),
            ("editorial_cutout", {"background": "boiling_paper", "headline": "¿QUÉ PREGUNTARÍAS?", "accentText": "COMENTA ABAJO", "variant": "comment"}),
            ("kinetic_type", {"background": "halftone", "headline": "TE LEO ABAJO", "punch": True}),
        ],
    )

    # Strict QA assertions
    timelines = sum(1 for b in blocks if b.get("blueprintPreset") == "civilization_timeline")
    truth_bubbles = sum(1 for b in blocks if b.get("propPreset") == "truth_bubble")
    viral_msgs = [b.get("message") for b in blocks if b["type"] in ("viral_post", "phone_notification")]
    late_memes = [
        b["id"]
        for b in blocks
        if (b["type"] == "meme_cutaway" or b.get("petMemeOverlay", {}).get("enabled"))
        and b["endSec"] > total - 30.0
    ]
    max_consec_broll = 0
    cur_consec = 0
    prev_char_bg = None
    for i, b in enumerate(blocks):
        assert b["endSec"] > b["startSec"], f"Invalid block duration: {b}"
        if i > 0:
            assert b["startSec"] >= blocks[i - 1]["endSec"] - 0.02, f"Overlap at {blocks[i-1]['id']} -> {b['id']}"
        if b["type"] == "broll_video":
            cur_consec += 1
            max_consec_broll = max(max_consec_broll, cur_consec)
        else:
            cur_consec = 0
        if b["type"] == "vector_character_scene":
            assert b["bgVariant"] != prev_char_bg, f"Repeated Hand-Inked bgVariant at {b['id']}: {b['bgVariant']}"
            prev_char_bg = b["bgVariant"]

    assert timelines == 1, f"Expected 1 timeline, got {timelines}"
    assert truth_bubbles <= 2, f"Expected <=2 truth_bubble, got {truth_bubbles}"
    assert max_consec_broll <= 2, f"Too many consecutive broll_video: {max_consec_broll}"
    assert len(viral_msgs) == len(set(viral_msgs)), f"Duplicate messages: {viral_msgs}"
    assert not late_memes, f"Late memes in last 30s: {late_memes}"
    total_sb = sum(b["endSec"] - b["startSec"] for b in blocks)
    assert abs(total_sb - total) < 1.0, f"Storyboard sum {total_sb:.2f} != voice duration {total:.2f}"

    dur_mg = sum(b["endSec"] - b["startSec"] for b in blocks if b["type"] in ("motion_graphic_visual", "phase_separator", "kinetic_type"))
    dur_cp = sum(b["endSec"] - b["startSec"] for b in blocks if b["type"] in ("vector_character_scene", "phone_notification", "breaking_news", "viral_post", "editorial_cutout"))
    dur_br = sum(b["endSec"] - b["startSec"] for b in blocks if b["type"] == "broll_video")
    dur_mm = sum(b["endSec"] - b["startSec"] for b in blocks if b["type"] == "meme_cutaway")

    with open(os.path.join(ROOT, "src", "data", "storyboard.json"), "w", encoding="utf-8") as f:
        json.dump({"episodeId": "ep03-sin-mentiras-7d", "fps": 30, "blocks": blocks}, f, indent=2, ensure_ascii=False)

    music_files = [m["file"] for m in manifest.get("music", [])]
    music_segments = [
        {"file": music_files[i], "startSec": round(bounds[i], 2), "endSec": round(bounds[i + 1], 2)}
        for i in range(min(6, len(music_files)))
    ]
    with open(os.path.join(ROOT, "src", "data", "episode-config.json"), "w", encoding="utf-8") as f:
        json.dump(
            {
                "episodeId": "ep03-sin-mentiras-7d",
                "durationSec": round(total, 2),
                "actTransitions": [round(x, 2) for x in bounds[1:-1]],
                "musicSegments": music_segments,
            },
            f,
            indent=2,
            ensure_ascii=False,
        )

    print(
        f"[sb] ep03 v2 PASSED! {len(blocks)} blocks | dur={total:.2f}s | "
        f"MG={dur_mg/total*100:.1f}% | Char+Props={dur_cp/total*100:.1f}% | "
        f"B-roll={dur_br/total*100:.1f}% | Memes={dur_mm/total*100:.1f}% | "
        f"max_consec_broll={max_consec_broll} | unique_broll={len(used_broll)} | truth_bubble={truth_bubbles}"
    )
    print(f"[sb] Bounds: {[round(x, 2) for x in bounds]} | pub={t_pub:.2f} juz={t_juz:.2f} bol={t_bol:.2f} och={t_och:.2f}")


if __name__ == "__main__":
    main()
