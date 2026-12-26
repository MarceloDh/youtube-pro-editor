import json
import os

ROOT = r"c:\Users\pinoc\Desktop\Vídeos YT"


def find_phrase_time(words, needle_words, fallback_sec):
    norm = [w["word"].lower().strip(".,?!;:…\"'¿¡()") for w in words]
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

    t_min1 = find_phrase_time(words, ["minuto", "uno"], total * 0.14)
    t_hr1 = find_phrase_time(words, ["hora", "uno"], total * 0.30)
    t_day1 = find_phrase_time(words, ["día", "uno"], total * 0.50)
    t_wk1 = find_phrase_time(words, ["semana", "uno"], total * 0.70)
    t_outro = find_phrase_time(words, ["al", "final"], total * 0.89)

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

    # Rotation rules: STRICTLY alternate mixed_media -> parallax_25d -> comic_burst (NEVER two same in a row!)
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
    used_combos = set()
    all_actions = ["idle", "talk", "explain", "surprise", "walk"]
    all_props = ["truth_bubble", "lie_detector", "contract_doc", "tv_mic", "globe_spin", "clock_1200"]
    framings = ["full", "closeup", "object_only"]
    fr_idx = 0

    def next_combo(pa=None, pp=None):
        if pa and pp and (pa, pp) not in used_combos:
            used_combos.add((pa, pp))
            return pa, pp
        for a in all_actions:
            for p in all_props:
                if (a, p) not in used_combos:
                    used_combos.add((a, p))
                    return a, p
        return "explain", "truth_bubble"

    act_specs = [
        (
            "Scene01_Hook",
            bounds[0],
            bounds[1],
            [
                ("broll_video", {"asset": ["ep03_morning_wake"], "accentText": "9:00 AM", "sub": True, "punch": True}),
                ("kinetic_type", {"bg": "halftone", "headline": "CERO MENTIRAS"}),
                ("vector_character_scene", {"action": "surprise", "prop": "truth_bubble", "framing": "closeup", "bgVar": "comic_burst", "comic": "#EA580C", "accentText": "7 DÍAS", "outfit": "#2563EB", "shake": True}),
                ("phone_notification", {"appName": "WHATSAPP", "sender": "Mamá", "message": "Sí fui yo quien borró tus fotos.", "bg": "boiling_paper", "punch": True}),
                ("broll_video", {"asset": ["ep03_couple_talk"], "accentText": "SIN FILTRO", "sub": True}),
                ("vector_character_scene", {"action": "talk", "prop": "lie_detector", "framing": "full", "bgVar": "mixed_media", "brollBg": "ep03_city_calm", "accentText": "LUBRICANTE SOCIAL", "outfit": "#0F766E", "pet": "mirada_juzgadora"}),
                ("motion_graphic_visual", {"preset": "civilization_timeline", "brollBg": "ep03_city_calm", "accentText": "MIN 1 → SEMANA 1", "sub": True}),
            ],
        ),
        (
            "Scene02_Minute1",
            bounds[1],
            bounds[2],
            [
                ("phase_separator", {"headline": "MINUTO 1", "phaseSubtitle": "ARRANCA EL CAOS", "phaseIndex": 1, "phaseColor": "#D97706"}),
                ("broll_video", {"asset": ["ep03_office_meeting"], "accentText": "SILENCIO", "sub": True}),
                ("vector_character_scene", {"action": "surprise", "prop": "truth_bubble", "framing": "full", "bgVar": "parallax_25d", "accentText": "¿ME QUEDA BIEN?", "outfit": "#E04F26", "shake": True}),
                ("broll_video", {"asset": ["ep03_phone_chat"], "accentText": "WHATSAPP"}),
                ("phone_notification", {"appName": "MENSAJES", "sender": "Tu amigo", "message": "Lo vi hace 3 horas, no tenía ganas.", "bg": "halftone", "sub": False, "punch": True}),
                ("broll_video", {"asset": ["ep03_boss_desk"], "accentText": "40 SEGUNDOS", "sub": True}),
                ("meme_cutaway", {"meme": "ep03_meme_sideeye"}),
                ("vector_character_scene", {"action": "talk", "prop": "contract_doc", "framing": "closeup", "bgVar": "mixed_media", "brollBg": "ep03_office_meeting", "accentText": "REUNIÓN INÚTIL", "outfit": "#1D4ED8", "pet": "confusion"}),
            ],
        ),
        (
            "Scene03_Hour1Physics",
            bounds[2],
            bounds[3],
            [
                ("phase_separator", {"headline": "HORA 1", "phaseSubtitle": "CAEN LAS PROMESAS", "phaseIndex": 2, "phaseColor": "#0F766E"}),
                ("broll_video", {"asset": ["ep03_news_broadcast"], "accentText": "EN DIRECTO", "sub": True}),
                ("breaking_news", {"headline": "PRESENTADORES ADMITEN NO ENTENDER LA NOTICIA", "accentText": "ÚLTIMA HORA", "stampText": "SIN FILTRO", "bg": "boiling_paper", "shake": True}),
                ("broll_video", {"asset": ["ep03_tv_interview"], "accentText": "EN VIVO"}),
                ("broll_video", {"asset": ["ep03_billboard_city"], "accentText": "PUBLICIDAD"}),
                ("broll_video", {"asset": ["ep03_soda_drink"], "accentText": "AGUA Y AZÚCAR", "sub": True}),
                ("broll_video", {"asset": ["ep03_money_bank"], "accentText": "BANCOS"}),
                ("viral_post", {"handle": "@banco_honesto", "message": "Nos encanta tu dinero mientras no lo pidas de vuelta.", "bg": "boiling_paper", "pet": "panico"}),
                ("broll_video", {"asset": ["ep03_dating_phone"], "accentText": "APPS DE CITAS", "sub": True}),
                ("vector_character_scene", {"action": "explain", "prop": "tv_mic", "framing": "full", "bgVar": "comic_burst", "comic": "#0F766E", "accentText": "JUZGADOS", "outfit": "#B45309"}),
                ("broll_video", {"asset": ["ep03_court_gavel"], "accentText": "3 CASOS", "punch": True}),
                ("vector_character_scene", {"action": "idle", "prop": "contract_doc", "framing": "object_only", "bgVar": "parallax_25d", "accentText": "ANULADO", "outfit": "#2563EB"}),
            ],
        ),
        (
            "Scene04_Day1Alarm",
            bounds[3],
            bounds[4],
            [
                ("phase_separator", {"headline": "DÍA 1", "phaseSubtitle": "EL SILENCIO TOTAL", "phaseIndex": 3, "phaseColor": "#B91C1C"}),
                ("broll_video", {"asset": ["ep03_restaurant_quiet"], "accentText": "NADIE HABLA", "sub": True}),
                ("broll_video", {"asset": ["ep03_family_dinner"], "accentText": "CANCELADO"}),
                ("broll_video", {"asset": ["ep03_stock_market"], "accentText": "BOLSA CAE", "shake": True}),
                ("breaking_news", {"headline": "DIRECTIVOS RESPONDEN CON LA VERDAD Y CAE LA BOLSA", "accentText": "MERCADOS", "stampText": "DESPLOME", "bg": "halftone"}),
                ("meme_cutaway", {"meme": "ep03_meme_fine"}),
                ("broll_video", {"asset": ["ep03_social_scroll"], "accentText": "TENDENCIAS"}),
                ("viral_post", {"handle": "@oficina_pro", "message": "Hoy vine con cinta en la boca por prevención laboral.", "bg": "boiling_paper", "pet": "indiferencia"}),
                ("broll_video", {"asset": ["ep03_psychologist"], "accentText": "80% EMPATÍA", "sub": True}),
                ("vector_character_scene", {"action": "explain", "prop": "lie_detector", "framing": "closeup", "bgVar": "mixed_media", "brollBg": "ep03_crowd_street", "accentText": "CASCO SOCIAL", "outfit": "#BE123C"}),
                ("broll_video", {"asset": ["ep03_crowd_street"], "accentText": "FILTRO SOCIAL"}),
            ],
        ),
        (
            "Scene05_Week1Society",
            bounds[4],
            bounds[5],
            [
                ("phase_separator", {"headline": "SEMANA 1", "phaseSubtitle": "NUEVA NORMALIDAD", "phaseIndex": 4, "phaseColor": "#1D4ED8"}),
                ("broll_video", {"asset": ["ep03_thinking_window"], "accentText": "DÍA 4", "sub": True}),
                ("vector_character_scene", {"action": "walk", "prop": "truth_bubble", "framing": "full", "bgVar": "parallax_25d", "accentText": "DESVÍO TÉCNICO", "outfit": "#1D4ED8"}),
                ("broll_video", {"asset": ["ep03_weather_sky"], "accentText": "EL CLIMA"}),
                ("broll_video", {"asset": ["ep03_contract_sign"], "accentText": "1 PÁGINA", "sub": True}),
                ("meme_cutaway", {"meme": "ep03_meme_violin"}),
                ("editorial_cutout", {"bg": "boiling_paper", "headline": "MARKETING HONESTO", "accentText": "DÍA 5", "variant": "report"}),
                ("broll_video", {"asset": ["ep03_friends_laugh"], "accentText": "AMISTAD REAL", "sub": True, "pet": "orgullo"}),
                ("vector_character_scene", {"action": "talk", "prop": "globe_spin", "framing": "closeup", "bgVar": "comic_burst", "comic": "#D97706", "accentText": "DÍA 7 • 9:00 AM", "outfit": "#0F766E"}),
                ("broll_video", {"asset": ["ep03_sunrise_relief"], "accentText": "ALIVIO"}),
            ],
        ),
        (
            "Scene06_SportsAndEnding",
            bounds[5],
            bounds[6],
            [
                ("broll_video", {"asset": ["ep03_city_calm"], "accentText": "REFLEXIÓN", "sub": True}),
                ("meme_cutaway", {"meme": "ep03_meme_judge"}),
                ("vector_character_scene", {"action": "explain", "prop": "truth_bubble", "framing": "full", "bgVar": "mixed_media", "brollBg": "ep03_sunrise_relief", "accentText": "¿HONESTIDAD REAL?", "outfit": "#2563EB", "sub": True}),
                ("editorial_cutout", {"bg": "boiling_paper", "headline": "¿QUÉ PREGUNTARÍAS?", "accentText": "COMENTA ABAJO", "variant": "comment", "sub": True, "pet": "mirada_juzgadora"}),
                ("kinetic_type", {"bg": "halftone", "headline": "TE LEO ABAJO", "punch": True}),
            ],
        ),
    ]

    blocks = []
    bid = 1
    filler_idx = 0

    for scene_name, start_s, end_s, templates in act_specs:
        act_dur = end_s - start_s
        target_count = max(len(templates), int(round(act_dur / 4.2)))
        seq = list(templates)
        while len(seq) < target_count:
            a, p = next_combo()
            fr = framings[fr_idx % len(framings)]
            fr_idx += 1
            if filler_idx % 3 == 0:
                seq.insert(max(2, len(seq) - 2), ("vector_character_scene", {
                    "action": a, "prop": p, "framing": fr,
                    "accentText": "SIN FILTRO", "outfit": ["#2563EB", "#E04F26", "#0F766E", "#B45309"][filler_idx % 4],
                }))
            elif filler_idx % 3 == 1:
                seq.insert(max(2, len(seq) - 2), ("viral_post", {
                    "handle": ["@sincero_ok", "@cero_filtro", "@mente_abierta"][filler_idx % 3],
                    "message": [
                        "Admito que nunca leo los términos y condiciones.",
                        "No era tráfico: recién salí de la cama.",
                        "Esa reunión pudo ser un mensaje de voz de 10s.",
                    ][filler_idx % 3],
                    "bg": "boiling_paper",
                }))
            else:
                seq.insert(max(2, len(seq) - 2), ("motion_graphic_visual", {
                    "preset": "civilization_timeline",
                    "brollBg": broll_avail[filler_idx % len(broll_avail)] if broll_avail else None,
                    "accentText": "PROGRESO DEL EXPERIMENTO",
                }))
            filler_idx += 1

        raw_durs = []
        for stype, _ in seq:
            if stype == "phase_separator":
                raw_durs.append(1.5)
            elif stype == "meme_cutaway":
                raw_durs.append(2.15)
            elif stype == "kinetic_type":
                raw_durs.append(1.5)
            elif stype == "broll_video":
                raw_durs.append(4.6)
            else:
                raw_durs.append(3.9)

        fixed_total = sum(d for (st, _), d in zip(seq, raw_durs) if st in ("meme_cutaway", "phase_separator"))
        other_raw = sum(d for (st, _), d in zip(seq, raw_durs) if st not in ("meme_cutaway", "phase_separator"))
        scale = max(0.4, (act_dur - fixed_total) / max(0.1, other_raw))

        cursor = start_s
        for idx, ((stype, cfg), rd) in enumerate(zip(seq, raw_durs)):
            dur = rd if stype in ("meme_cutaway", "phase_separator") else rd * scale
            b_end = end_s if idx == len(seq) - 1 else round(cursor + dur, 2)

            b = {
                "id": f"b{bid:03d}",
                "scene": scene_name,
                "type": stype,
                "startSec": round(cursor, 2),
                "endSec": round(b_end, 2),
            }
            if "bg" in cfg:
                b["background"] = cfg["bg"]
            if "headline" in cfg:
                b["headline"] = cfg["headline"]
            if "accentText" in cfg:
                b["accentText"] = cfg["accentText"]
            if cfg.get("sub") and stype not in ("meme_cutaway", "kinetic_type", "phase_separator"):
                b["showSubtitles"] = True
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
                    a, p = next_combo()
                    b["characterAction"] = a
                    b["propPreset"] = p
                    b["bgVariant"] = next_bg_variant()
                    b["phaseColor"] = phase_colors.get(scene_name, "#E0E7FF")
                    b["comicColor"] = comic_colors[bid % 3]
                    if broll_avail:
                        b["brollBgId"] = broll_avail[bid % len(broll_avail)]
            elif stype == "vector_character_scene":
                a, p = next_combo(cfg.get("action"), cfg.get("prop"))
                b["characterAction"] = a
                b["propPreset"] = p
                b["framing"] = cfg.get("framing", framings[fr_idx % len(framings)])
                fr_idx += 1
                bv = next_bg_variant(cfg.get("bgVar"))
                b["bgVariant"] = bv
                b["phaseColor"] = phase_colors.get(scene_name, "#E0E7FF")
                b["comicColor"] = cfg.get("comic", comic_colors[bid % 3])
                b["outfitColor"] = cfg.get("outfit", "#2563EB")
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

            if cfg.get("pet") and cfg["pet"] in manifest.get("pets", {}) and b["type"] not in ("meme_cutaway", "kinetic_type", "phase_separator"):
                b_dur = b["endSec"] - b["startSec"]
                if b_dur >= 2.2:
                    b["petMemeOverlay"] = {
                        "enabled": True,
                        "delaySec": round(min(0.8, b_dur * 0.25), 2),
                        "durationSec": round(min(1.9, b_dur * 0.65), 2),
                        "emotion": cfg["pet"],
                    }

            blocks.append(b)
            cursor = b_end
            bid += 1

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

    print(f"[sb] ep03 ready! {len(blocks)} blocks | Unique B-roll: {len(used_broll)} | Unique char combos: {len(used_combos)}")


if __name__ == "__main__":
    main()
