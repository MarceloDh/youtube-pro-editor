import json
import os

ROOT = r"c:\Users\pinoc\Desktop\Vídeos YT"


def find_phrase_time(words, needle_words, fallback_sec):
    norm = [w["word"].lower().strip(".,?!;:…\"'¿¡()“”") for w in words]
    n = len(needle_words)
    for i in range(len(norm) - n + 1):
        if norm[i : i + n] == needle_words:
            return float(words[i]["start"])
    return float(fallback_sec)


def main():
    with open(os.path.join(ROOT, "src", "data", "transcript.json"), "r", encoding="utf-8") as f:
        tr = json.load(f)
    with open(os.path.join(ROOT, "src", "data", "assets-manifest.json"), "r", encoding="utf-8") as f:
        manifest = json.load(f)

    total = float(tr["durationSec"])
    words = tr["words"]
    broll_avail = list((manifest.get("broll") or {}).keys())

    # Exact act boundaries from real audio transcript
    t_min1 = find_phrase_time(words, ["minuto", "uno"], total * 0.14)
    t_hr1 = find_phrase_time(words, ["hora", "uno"], total * 0.30)
    t_day1 = find_phrase_time(words, ["día", "uno"], total * 0.50)
    t_wk1 = find_phrase_time(words, ["semana", "uno"], total * 0.70)
    t_outro = find_phrase_time(words, ["al", "final"], total * 0.89)

    # Exact phrase anchors inside Hora 1 (02:05 - 03:00) so B-roll matches narration!
    t_pres = find_phrase_time(words, ["presentadores"], t_hr1 + 8.0)
    t_pub = find_phrase_time(words, ["publicidad"], t_hr1 + 20.0)
    t_ref = find_phrase_time(words, ["refresco"], t_hr1 + 26.0)
    t_ban = find_phrase_time(words, ["banco"], t_hr1 + 30.0)
    t_col = find_phrase_time(words, ["colchones"], t_hr1 + 35.0)
    t_cit = find_phrase_time(words, ["citas"], t_hr1 + 41.0)
    t_juz = find_phrase_time(words, ["juzgados"], t_hr1 + 50.0)
    t_abo = find_phrase_time(words, ["abogado"], t_hr1 + 55.0)
    print(f"[sb] Hora 1 anchors: pres={t_pres:.1f}, pub={t_pub:.1f}, ref={t_ref:.1f}, ban={t_ban:.1f}, col={t_col:.1f}, cit={t_cit:.1f}, juz={t_juz:.1f}, abo={t_abo:.1f}")

    bounds = [0.0, t_min1, t_hr1, t_day1, t_wk1, t_outro, total]
    for i in range(1, len(bounds)):
        if bounds[i] <= bounds[i - 1] + 15:
            bounds[i] = bounds[i - 1] + (total - bounds[i - 1]) / (len(bounds) - i)
    bounds[-1] = total

    used_broll = set()

    def take_broll(preferred):
        for p in preferred:
            if p in manifest.get("broll", {}) and p not in used_broll:
                used_broll.add(p)
                return p
        for k in broll_avail:
            if k not in used_broll:
                used_broll.add(k)
                return k
        return None

    # Strictly alternate mixed_media -> parallax_25d -> comic_burst (never 2 same in a row!)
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

    # Diverse props (truth_bubble ONLY allowed max 2 times!)
    used_combos = set()
    filler_props = [
        ("lie_detector", "DETECTOR ON"),
        ("contract_doc", "SIN EXCUSAS"),
        ("tv_mic", "EN DIRECTO"),
        ("chat_phone", "VISTO 09:01"),
        ("mouth_tape", "MEJOR CALLAR"),
        ("stock_chart", "CAÍDA LIBRE"),
        ("globe_spin", "TODO EL PLANETA"),
        ("clock_1200", "7 DÍAS"),
    ]
    all_actions = ["idle", "talk", "explain", "surprise", "walk"]
    framings = ["full", "closeup", "object_only"]
    fr_idx = 0
    fp_idx = 0

    def next_combo(pa=None, pp=None, default_label=None):
        nonlocal fp_idx
        if pa and pp and (pa, pp) not in used_combos:
            used_combos.add((pa, pp))
            return pa, pp, default_label or ""
        for _ in range(len(filler_props) * len(all_actions)):
            prop, lbl = filler_props[fp_idx % len(filler_props)]
            act = all_actions[(fp_idx // len(filler_props)) % len(all_actions)]
            fp_idx += 1
            if (act, prop) not in used_combos:
                used_combos.add((act, prop))
                return act, prop, lbl
        return "explain", "lie_detector", "VERDAD CRUDA"

    blocks = []
    bid = 1

    def add_block(scene_name, stype, start_s, end_s, cfg):
        nonlocal bid, fr_idx
        b = {
            "id": f"b{bid:03d}",
            "scene": scene_name,
            "type": stype,
            "startSec": round(start_s, 2),
            "endSec": round(end_s, 2),
        }
        if "bg" in cfg:
            b["background"] = cfg["bg"]
        if "headline" in cfg:
            b["headline"] = cfg["headline"]
        if "accentText" in cfg:
            b["accentText"] = cfg["accentText"]
        if "showSubtitles" in cfg:
            b["showSubtitles"] = cfg["showSubtitles"]
        if cfg.get("punch"):
            b["cameraPunch"] = True
        if cfg.get("shake"):
            b["cameraShake"] = True

        if stype == "broll_video":
            aid = take_broll(cfg.get("asset", []))
            if aid:
                b["assetId"] = aid
            else:
                b["type"] = "vector_character_scene"
                a, p, lbl = next_combo()
                b["characterAction"] = a
                b["propPreset"] = p
                b["accentText"] = cfg.get("accentText") or lbl
                b["framing"] = framings[fr_idx % len(framings)]
                fr_idx += 1
                bv = next_bg_variant()
                b["bgVariant"] = bv
                b["phaseColor"] = phase_colors.get(scene_name, "#E0E7FF")
                b["comicColor"] = comic_colors[bid % 3]
                if bv == "mixed_media" and broll_avail:
                    b["brollBgId"] = broll_avail[bid % len(broll_avail)]
        elif stype == "vector_character_scene":
            a, p, lbl = next_combo(cfg.get("action"), cfg.get("prop"), cfg.get("accentText"))
            b["characterAction"] = a
            b["propPreset"] = p
            b["accentText"] = cfg.get("accentText") or lbl
            b["framing"] = cfg.get("framing", framings[fr_idx % len(framings)])
            fr_idx += 1
            bv = next_bg_variant(cfg.get("bgVar"))
            b["bgVariant"] = bv
            b["phaseColor"] = phase_colors.get(scene_name, "#E0E7FF")
            b["comicColor"] = cfg.get("comic", comic_colors[bid % 3])
            b["outfitColor"] = cfg.get("outfit", ["#2563EB", "#E04F26", "#0F766E", "#B45309"][bid % 4])
            if bv == "mixed_media":
                b["brollBgId"] = cfg.get("brollBg") or (broll_avail[bid % len(broll_avail)] if broll_avail else None)
        elif stype == "motion_graphic_visual":
            b["blueprintPreset"] = cfg.get("preset", "civilization_timeline")
            if cfg.get("brollBg"):
                b["brollBgId"] = cfg["brollBg"]
        elif stype == "phase_separator":
            b["phaseIndex"] = cfg.get("phaseIndex", 1)
            b["phaseSubtitle"] = cfg.get("phaseSubtitle", "SIGUIENTE FASE")
            b["phaseColor"] = cfg.get("phaseColor", "#0F766E")
        elif stype == "phone_notification":
            b["appName"] = cfg.get("appName", "MENSAJES")
            b["sender"] = cfg.get("sender", "Contacto")
            b["message"] = cfg.get("message", "")
        elif stype == "breaking_news":
            b["stampText"] = cfg.get("stampText", "EN VIVO")
        elif stype == "viral_post":
            b["handle"] = cfg.get("handle", "@sin_filtro")
            b["message"] = cfg.get("message", "")
        elif stype == "editorial_cutout":
            b["editorialVariant"] = cfg.get("variant", "forum")
        elif stype == "meme_cutaway":
            if cfg.get("meme") in manifest.get("memes", {}):
                b["memeId"] = cfg["meme"]

        # NEVER put memes in the last 30 seconds!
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
        for stype, cfg in specs:
            if "dur" in cfg:
                raw_durs.append(cfg["dur"])
            elif stype == "phase_separator":
                raw_durs.append(1.5)
            elif stype == "meme_cutaway":
                raw_durs.append(2.15)
            elif stype == "kinetic_type":
                raw_durs.append(1.5)
            elif stype == "broll_video":
                raw_durs.append(4.8)
            else:
                raw_durs.append(4.2)
        fixed = sum(d for (st, _), d in zip(specs, raw_durs) if st in ("meme_cutaway", "phase_separator"))
        other = sum(d for (st, _), d in zip(specs, raw_durs) if st not in ("meme_cutaway", "phase_separator"))
        scale = max(0.35, (end_s - start_s - fixed) / max(0.1, other))
        cursor = start_s
        for idx, ((stype, cfg), rd) in enumerate(zip(specs, raw_durs)):
            dur = rd if stype in ("meme_cutaway", "phase_separator") else rd * scale
            b_end = end_s if idx == len(specs) - 1 else cursor + dur
            add_block(scene_name, stype, cursor, b_end, cfg)
            cursor = b_end

    # ACT 1: HOOK (only 1 truth_bubble here, ONLY 1 timeline in the entire video!)
    layout_act(
        "Scene01_Hook",
        bounds[0],
        bounds[1],
        [
            ("broll_video", {"asset": ["ep03_morning_wake"], "accentText": "9:00 AM", "punch": True}),
            ("kinetic_type", {"bg": "halftone", "headline": "CERO MENTIRAS"}),
            ("vector_character_scene", {"action": "surprise", "prop": "truth_bubble", "framing": "closeup", "bgVar": "comic_burst", "comic": "#EA580C", "accentText": "7 DÍAS", "outfit": "#2563EB", "shake": True}),
            ("phone_notification", {"appName": "WHATSAPP", "sender": "Mamá", "message": "Sí fui yo quien borró tus fotos.", "bg": "boiling_paper", "punch": True}),
            ("broll_video", {"asset": ["ep03_couple_talk"], "accentText": "SIN EXCUSAS"}),
            ("vector_character_scene", {"action": "talk", "prop": "lie_detector", "framing": "full", "bgVar": "mixed_media", "brollBg": "ep03_city_calm", "accentText": "LUBRICANTE SOCIAL", "outfit": "#0F766E", "pet": "mirada_juzgadora"}),
            ("motion_graphic_visual", {"preset": "civilization_timeline", "brollBg": "ep03_city_calm", "accentText": "MAPA DEL EXPERIMENTO"}),
            ("vector_character_scene", {"action": "explain", "prop": "clock_1200", "framing": "full", "bgVar": "parallax_25d", "accentText": "FASE A FASE", "outfit": "#B45309"}),
        ],
    )

    # ACT 2: MINUTO 1 (diverse props, NO duplicate tweets!)
    layout_act(
        "Scene02_Minute1",
        bounds[1],
        bounds[2],
        [
            ("phase_separator", {"headline": "MINUTO 1", "phaseSubtitle": "ARRANCA EL CAOS", "phaseIndex": 1, "phaseColor": "#D97706"}),
            ("broll_video", {"asset": ["ep03_office_meeting"], "accentText": "SILENCIO"}),
            ("vector_character_scene", {"action": "surprise", "prop": "mouth_tape", "framing": "full", "bgVar": "parallax_25d", "accentText": "¿ME QUEDA BIEN?", "outfit": "#E04F26", "shake": True}),
            ("broll_video", {"asset": ["ep03_phone_chat"], "accentText": "WHATSAPP"}),
            ("phone_notification", {"appName": "MENSAJES", "sender": "Tu amigo", "message": "Lo vi hace 3 horas, no tenía ganas.", "bg": "halftone", "punch": True}),
            ("vector_character_scene", {"action": "talk", "prop": "chat_phone", "framing": "closeup", "bgVar": "comic_burst", "comic": "#D97706", "accentText": "VISTO 09:01", "outfit": "#2563EB"}),
            ("broll_video", {"asset": ["ep03_boss_desk"], "accentText": "40 SEGUNDOS"}),
            ("meme_cutaway", {"meme": "ep03_meme_sideeye"}),
            ("vector_character_scene", {"action": "explain", "prop": "contract_doc", "framing": "closeup", "bgVar": "mixed_media", "brollBg": "ep03_office_meeting", "accentText": "REUNIÓN INÚTIL", "outfit": "#1D4ED8", "pet": "confusion"}),
            ("editorial_cutout", {"bg": "boiling_paper", "headline": "BUSCO OTRO TRABAJO", "accentText": "DICHO EN VOZ ALTA", "variant": "forum"}),
        ],
    )

    # ACT 3: HORA 1 — EXACT PHRASE-SYNCED TIMESTAMPS (fixes 02:16 & 02:29!)
    hr1_cuts = [
        (bounds[2], bounds[2] + 1.5, "phase_separator", {"headline": "HORA 1", "phaseSubtitle": "CAEN LAS PROMESAS", "phaseIndex": 2, "phaseColor": "#0F766E"}),
        (bounds[2] + 1.5, t_pres - 3.6, "broll_video", {"asset": ["ep03_news_broadcast"], "accentText": "EN DIRECTO"}),
        (t_pres - 3.6, t_pres, "breaking_news", {"headline": "PRESENTADORES ADMITEN NO ENTENDER LA NOTICIA", "accentText": "ÚLTIMA HORA", "stampText": "EN VIVO", "bg": "boiling_paper", "shake": True}),
        (t_pres, t_pub - 0.3, "broll_video", {"asset": ["ep03_tv_interview"], "accentText": "POLÍTICOS EN VIVO"}),
        (t_pub - 0.3, t_ref - 0.2, "broll_video", {"asset": ["ep03_billboard_city"], "accentText": "PUBLICIDAD GLOBAL"}),
        (t_ref - 0.2, t_ban - 0.2, "broll_video", {"asset": ["ep03_soda_drink"], "accentText": "AGUA Y AZÚCAR"}),
        (t_ban - 0.2, t_col - 0.2, "broll_video", {"asset": ["ep03_money_bank"], "accentText": "BANCOS"}),
        (t_col - 0.2, t_cit - 0.6, "viral_post", {"handle": "@banco_honesto", "message": "Nos encanta tu dinero mientras no lo pidas de vuelta.", "bg": "boiling_paper", "pet": "panico"}),
        (t_cit - 0.6, t_juz - 0.3, "broll_video", {"asset": ["ep03_dating_phone"], "accentText": "APPS DE CITAS"}),
        (t_juz - 0.3, t_abo - 0.2, "vector_character_scene", {"action": "explain", "prop": "tv_mic", "framing": "full", "bgVar": "comic_burst", "comic": "#0F766E", "accentText": "JUZGADOS", "outfit": "#B45309"}),
        (t_abo - 0.2, bounds[3], "broll_video", {"asset": ["ep03_court_gavel"], "accentText": "3 CASOS PERDIDOS", "punch": True}),
    ]
    for idx, (s, e, st, cfg) in enumerate(hr1_cuts):
        if e <= s + 0.4:
            continue
        # Ensure continuous coverage without tiny gaps
        if idx > 0 and s > blocks[-1]["endSec"]:
            s = blocks[-1]["endSec"]
        if idx == len(hr1_cuts) - 1:
            e = bounds[3]
        add_block("Scene03_Hour1Physics", st, s, e, cfg)

    # ACT 4: DÍA 1 (zero duplicate tweets, stock_chart + mouth_tape!)
    layout_act(
        "Scene04_Day1Alarm",
        bounds[3],
        bounds[4],
        [
            ("phase_separator", {"headline": "DÍA 1", "phaseSubtitle": "EL SILENCIO TOTAL", "phaseIndex": 3, "phaseColor": "#B91C1C"}),
            ("broll_video", {"asset": ["ep03_restaurant_quiet"], "accentText": "NADIE HABLA"}),
            ("broll_video", {"asset": ["ep03_family_dinner"], "accentText": "CENAS CANCELADAS"}),
            ("broll_video", {"asset": ["ep03_stock_market"], "accentText": "BOLSA CAE", "shake": True}),
            ("vector_character_scene", {"action": "surprise", "prop": "stock_chart", "framing": "full", "bgVar": "comic_burst", "comic": "#EA580C", "accentText": "-42% EN VIVO", "outfit": "#B91C1C", "shake": True}),
            ("breaking_news", {"headline": "DIRECTIVOS RESPONDEN CON LA VERDAD Y CAE LA BOLSA", "accentText": "MERCADOS", "stampText": "DESPLOME", "bg": "halftone"}),
            ("meme_cutaway", {"meme": "ep03_meme_fine"}),
            ("broll_video", {"asset": ["ep03_social_scroll"], "accentText": "TENDENCIAS"}),
            ("viral_post", {"handle": "@oficina_pro", "message": "Hoy vine con cinta en la boca por prevención laboral.", "bg": "boiling_paper", "pet": "indiferencia"}),
            ("broll_video", {"asset": ["ep03_psychologist"], "accentText": "80% EMPATÍA"}),
            ("vector_character_scene", {"action": "explain", "prop": "lie_detector", "framing": "closeup", "bgVar": "mixed_media", "brollBg": "ep03_crowd_street", "accentText": "CASCO SOCIAL", "outfit": "#BE123C"}),
            ("broll_video", {"asset": ["ep03_crowd_street"], "accentText": "FILTRO SOCIAL"}),
        ],
    )

    # ACT 5: SEMANA 1 (unique social post #3 + varied props)
    layout_act(
        "Scene05_Week1Society",
        bounds[4],
        bounds[5],
        [
            ("phase_separator", {"headline": "SEMANA 1", "phaseSubtitle": "NUEVA NORMALIDAD", "phaseIndex": 4, "phaseColor": "#1D4ED8"}),
            ("broll_video", {"asset": ["ep03_thinking_window"], "accentText": "DÍA 4"}),
            ("vector_character_scene", {"action": "walk", "prop": "clock_1200", "framing": "full", "bgVar": "parallax_25d", "accentText": "DESVÍO TÉCNICO", "outfit": "#1D4ED8"}),
            ("broll_video", {"asset": ["ep03_weather_sky"], "accentText": "EL CLIMA"}),
            ("broll_video", {"asset": ["ep03_contract_sign"], "accentText": "1 PÁGINA"}),
            ("meme_cutaway", {"meme": "ep03_meme_violin"}),
            ("viral_post", {"handle": "@marketing_real", "message": "Nuestro producto es caro, pero al menos no te mentimos.", "bg": "boiling_paper"}),
            ("editorial_cutout", {"bg": "boiling_paper", "headline": "MARKETING HONESTO", "accentText": "DÍA 5", "variant": "report"}),
            ("broll_video", {"asset": ["ep03_friends_laugh"], "accentText": "AMISTAD REAL", "pet": "orgullo"}),
            ("vector_character_scene", {"action": "talk", "prop": "globe_spin", "framing": "closeup", "bgVar": "comic_burst", "comic": "#D97706", "accentText": "DÍA 7 • 9:00 AM", "outfit": "#0F766E"}),
            ("broll_video", {"asset": ["ep03_sunrise_relief"], "accentText": "ALIVIO"}),
        ],
    )

    # ACT 6: CIERRE EMOTIVO A PIANO (ZERO memes in the last 30 seconds!)
    layout_act(
        "Scene06_SportsAndEnding",
        bounds[5],
        bounds[6],
        [
            ("broll_video", {"asset": ["ep03_city_calm"], "accentText": "DÍA 7"}),
            ("vector_character_scene", {"action": "explain", "prop": "truth_bubble", "framing": "full", "bgVar": "mixed_media", "brollBg": "ep03_sunrise_relief", "accentText": "¿DE VERDAD?", "outfit": "#2563EB"}),
            ("editorial_cutout", {"bg": "boiling_paper", "headline": "¿QUÉ PREGUNTARÍAS?", "accentText": "COMENTA ABAJO", "variant": "comment"}),
            ("kinetic_type", {"bg": "halftone", "headline": "TE LEO ABAJO", "punch": True}),
        ],
    )

    # Strict QA assertions so NONE of the 5 bugs can ever slip back in!
    timelines = sum(1 for b in blocks if b.get("blueprintPreset") == "civilization_timeline")
    truth_bubbles = sum(1 for b in blocks if b.get("propPreset") == "truth_bubble")
    viral_msgs = [b.get("message") for b in blocks if b["type"] == "viral_post"]
    late_memes = [
        b["id"] for b in blocks
        if (b["type"] == "meme_cutaway" or b.get("petMemeOverlay", {}).get("enabled"))
        and b["endSec"] > total - 30.0
    ]

    assert timelines == 1, f"Expected 1 timeline, got {timelines}"
    assert truth_bubbles <= 2, f"Expected <=2 truth_bubble, got {truth_bubbles}"
    assert len(viral_msgs) == len(set(viral_msgs)), f"Duplicate viral_post messages: {viral_msgs}"
    assert not late_memes, f"Memes found in last 30s: {late_memes}"

    with open(os.path.join(ROOT, "src", "data", "storyboard.json"), "w", encoding="utf-8") as f:
        json.dump({"episodeId": "ep03-sin-mentiras-7d", "fps": 30, "blocks": blocks}, f, indent=2, ensure_ascii=False)

    music_files = [m["file"] for m in manifest.get("music", [])]
    music_segments = [
        {"file": music_files[i], "startSec": round(bounds[i], 2), "endSec": round(bounds[i + 1], 2)}
        for i in range(min(6, len(music_files)))
    ]
    with open(os.path.join(ROOT, "src", "data", "episode-config.json"), "w", encoding="utf-8") as f:
        json.dump({
            "episodeId": "ep03-sin-mentiras-7d",
            "durationSec": round(total, 2),
            "actTransitions": [round(x, 2) for x in bounds[1:-1]],
            "musicSegments": music_segments,
        }, f, indent=2, ensure_ascii=False)

    print(f"[sb] ALL ASSERTIONS PASSED! {len(blocks)} blocks | timeline={timelines} | truth_bubble={truth_bubbles} | unique_viral={len(viral_msgs)} | late_memes={len(late_memes)} | unique_broll={len(used_broll)}")


if __name__ == "__main__":
    main()
