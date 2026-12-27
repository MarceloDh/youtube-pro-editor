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
    t_min1 = find_phrase_time(words, ["minuto", "uno"], total * 0.115)
    t_hr1 = find_phrase_time(words, ["hora", "uno"], total * 0.285, min_sec=t_min1 + 20.0)
    t_day1 = find_phrase_time(words, ["día", "uno"], total * 0.49, min_sec=t_hr1 + 25.0)
    t_wk1 = find_phrase_time(words, ["semana", "uno"], total * 0.67, min_sec=t_day1 + 25.0)
    t_outro = find_phrase_time(words, ["al", "final"], total * 0.88, min_sec=t_wk1 + 25.0)

    # Scoped phrase anchors inside Hora 1, Día 1, Semana 1
    t_avi = find_phrase_time(words, ["avión"], t_hr1 + 35.0, min_sec=t_hr1 + 10.0)
    t_oce = find_phrase_time(words, ["océanos"], t_hr1 + 65.0, min_sec=t_avi + 10.0)
    t_ras = find_phrase_time(words, ["rascacielos"], t_hr1 + 80.0, min_sec=t_oce + 6.0)
    t_ala = find_phrase_time(words, ["alarma"], t_day1 + 52.0, min_sec=t_day1 + 15.0)
    t_bal = find_phrase_time(words, ["baloncesto"], t_wk1 + 60.0, min_sec=t_wk1 + 18.0)

    bounds = [0.0, t_min1, t_hr1, t_day1, t_wk1, t_outro, total]
    for i in range(1, len(bounds)):
        if bounds[i] <= bounds[i - 1] + 15:
            bounds[i] = bounds[i - 1] + (total - bounds[i - 1]) / (len(bounds) - i)
    bounds[-1] = total

    # ONLY visually verified B-roll from out/broll_audit_ep02.png!
    # Rejected: ep02_airplane_wing, ep02_empty_street, ep02_traffic_light, ep02_crowd_walking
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
            b["propPreset"] = cfg.get("prop", "floating_coffee")
            b["framing"] = cfg.get("framing", "full")
            bv = next_bg_variant(cfg.get("bgVar"))
            b["bgVariant"] = bv
            b["phaseColor"] = phase_colors.get(scene_name, "#E0E7FF")
            b["comicColor"] = cfg.get("comic", comic_colors[bid % 3])
            b["outfitColor"] = cfg.get("outfit", ["#2563EB", "#E04F26", "#0F766E", "#B45309"][bid % 4])
            if bv == "mixed_media":
                b["brollBgId"] = cfg.get("brollBg", "ep02_city_aerial")
        elif stype == "motion_graphic_visual":
            b["blueprintPreset"] = cfg.get("preset", "gravity_drop")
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
                raw_durs.append(8.2)
            elif stype == "vector_character_scene":
                raw_durs.append(4.2)
            elif stype in ("phone_notification", "breaking_news", "viral_post", "editorial_cutout"):
                raw_durs.append(3.9)
            elif stype == "broll_video":
                raw_durs.append(3.2)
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

    # ACT 1: HOOK (1x timeline with ep02 stages + gravity_drop)
    layout_act(
        "Scene01_Hook",
        bounds[0],
        bounds[1],
        [
            ("broll_video", {"asset": ["ep02_earth_space"], "accentText": "5 SEGUNDOS", "punch": True}),
            ("kinetic_type", {"background": "halftone", "headline": "NO ES APOCALIPSIS", "punch": True}),
            ("vector_character_scene", {"action": "talk", "prop": "clock_1200", "framing": "closeup", "bgVar": "comic_burst", "comic": "#EA580C", "accentText": "12:00:00", "outfit": "#2563EB"}),
            ("motion_graphic_visual", {"preset": "gravity_drop", "brollBg": "ep02_science_lab", "shake": True}),
            ("broll_video", {"asset": ["ep02_city_aerial"], "accentText": "CADA DÍA"}),
            ("motion_graphic_visual", {
                "preset": "civilization_timeline",
                "brollBg": "ep02_city_aerial",
                "accentText": "MIN 1 → SEMANA 1",
                "timelineStages": [
                    {"label": "MIN 1", "desc": "Café flotando", "color": "#FACC15"},
                    {"label": "HORA 1", "desc": "Autos y olas", "color": "#38BDF8"},
                    {"label": "DÍA 1", "desc": "Alerta 11:59", "color": "#FF6B4A"},
                    {"label": "SEMANA 1", "desc": "Liga Zero-G", "color": "#4ADE80"},
                ],
            }),
        ],
    )

    # ACT 2: MINUTO 1 (earth_spin + zero_g_impact!)
    layout_act(
        "Scene02_Minute1",
        bounds[1],
        bounds[2],
        [
            ("phase_separator", {"headline": "MINUTO 1", "phaseSubtitle": "PRIMER MEDIODÍA", "phaseIndex": 1, "phaseColor": "#D97706"}),
            ("broll_video", {"asset": ["ep02_coffee_office"], "accentText": "11:59:59"}),
            ("vector_character_scene", {"action": "surprise", "prop": "floating_coffee", "framing": "full", "bgVar": "parallax_25d", "accentText": "CAFÉ FLOTANDO", "outfit": "#E04F26", "shake": True}),
            ("broll_video", {"asset": ["ep02_office_work"], "accentText": "SIN PESO"}),
            ("motion_graphic_visual", {"preset": "earth_spin", "brollBg": "ep02_earth_space", "accentText": "inercia tangencial →", "punch": True}),
            ("vector_character_scene", {"action": "explain", "prop": "globe_spin", "framing": "closeup", "bgVar": "mixed_media", "brollBg": "ep02_earth_space", "accentText": "1,670 KM/H", "outfit": "#2563EB"}),
            ("broll_video", {"asset": ["ep02_clock_time"], "accentText": "SEGUNDO 5"}),
            ("motion_graphic_visual", {"preset": "zero_g_impact", "brollBg": "ep02_city_aerial", "accentText": "ASÍ GOLPEA EL SEGUNDO 5", "shake": True}),
            ("meme_cutaway", {"meme": "ep02_meme_seinfeld"}),
            ("editorial_cutout", {"background": "boiling_paper", "headline": "ESTRUENDO CORAL", "accentText": "12:00:05", "variant": "report", "pet": "confusion"}),
        ],
    )

    # ACT 3: HORA 1 (car_vs_plane + ocean_wave + verified highway/airplane/ocean/steel clips!)
    layout_act(
        "Scene03_Hour1Physics",
        bounds[2],
        t_avi,
        [
            ("phase_separator", {"headline": "HORA 1", "phaseSubtitle": "FÍSICA REAL", "phaseIndex": 2, "phaseColor": "#0F766E"}),
            ("broll_video", {"asset": ["ep02_highway_traffic"], "accentText": "120 KM/H"}),
            ("motion_graphic_visual", {"preset": "car_vs_plane", "punch": True}),
            ("broll_video", {"asset": ["ep02_car_driving"], "accentText": "CERO AGARRE"}),
            ("vector_character_scene", {"action": "explain", "prop": "clock_1200", "framing": "object_only", "bgVar": "comic_burst", "comic": "#0F766E", "accentText": "EN CURVA: RECTO", "outfit": "#0F766E"}),
        ],
    )
    layout_act(
        "Scene03_Hour1Physics",
        t_avi,
        t_oce,
        [
            ("broll_video", {"asset": ["ep02_airplane_clouds"], "accentText": "AVIONES: OK"}),
            ("vector_character_scene", {"action": "surprise", "prop": "falling_vase", "framing": "full", "bgVar": "parallax_25d", "accentText": "EL CARRITO", "outfit": "#D97706", "pet": "panico", "shake": True}),
            ("kinetic_type", {"background": "halftone", "headline": "SUSTENTACIÓN OK"}),
        ],
    )
    layout_act(
        "Scene03_Hour1Physics",
        t_oce,
        t_ras,
        [
            ("broll_video", {"asset": ["ep02_ocean_waves"], "accentText": "OCÉANOS"}),
            ("motion_graphic_visual", {"preset": "ocean_wave", "brollBg": "ep02_ocean_waves", "accentText": "RESACA GLOBAL"}),
        ],
    )
    layout_act(
        "Scene03_Hour1Physics",
        t_ras,
        bounds[3],
        [
            ("broll_video", {"asset": ["ep02_construction_steel"], "accentText": "ESTRUCTURA"}),
            ("editorial_cutout", {"background": "boiling_paper", "headline": "MARGEN DE SEGURIDAD", "accentText": "INGENIERÍA", "variant": "report", "punch": True}),
        ],
    )

    # ACT 4: DÍA 1 (countdown_1159 + breaking_news + viral_post + phone_notification!)
    layout_act(
        "Scene04_Day1Alarm",
        bounds[3],
        t_ala,
        [
            ("phase_separator", {"headline": "DÍA 1", "phaseSubtitle": "ALERTA MUNDIAL", "phaseIndex": 3, "phaseColor": "#B91C1C"}),
            ("broll_video", {"asset": ["ep02_news_studio"], "accentText": "EN DIRECTO"}),
            ("breaking_news", {"headline": "LAS LEYES DE LA FÍSICA USAN BOTÓN DE PAUSA", "accentText": "ÚLTIMA HORA", "stampText": "SIN PESO", "background": "boiling_paper", "shake": True}),
            ("viral_post", {"handle": "@astro_real", "message": "Confirmado: NO fue Mercurio retrógrado. Abróchense todo mañana.", "background": "halftone", "pet": "indiferencia"}),
            ("broll_video", {"asset": ["ep02_science_lab"], "accentText": "BOTÓN PAUSA"}),
            ("meme_cutaway", {"meme": "ep02_meme_fine"}),
            ("vector_character_scene", {"action": "idle", "prop": "falling_vase", "framing": "closeup", "bgVar": "comic_burst", "comic": "#EA580C", "accentText": "SUJETANDO LA MESA", "outfit": "#B45309"}),
        ],
    )
    layout_act(
        "Scene04_Day1Alarm",
        t_ala,
        bounds[4],
        [
            ("motion_graphic_visual", {"preset": "countdown_1159", "shake": True}),
            ("phone_notification", {"appName": "ALERTA GLOBAL", "sender": "Sistema Nacional", "message": "11:59:50 — Siéntate, sujétate y guarda el celular.", "background": "boiling_paper", "punch": True}),
            ("vector_character_scene", {"action": "talk", "prop": "megaphone_alert", "framing": "full", "bgVar": "mixed_media", "brollBg": "ep02_smartphone_social", "accentText": "10 SEGUNDOS", "outfit": "#B45309", "pet": "mirada_juzgadora"}),
            ("broll_video", {"asset": ["ep02_smartphone_social"], "accentText": "TODO EL PLANETA"}),
        ],
    )

    # ACT 5: SEMANA 1 (seatbelt_chair + basketball_zero_g + verified metro/home/basketball/parkour!)
    layout_act(
        "Scene05_Week1Society",
        bounds[4],
        t_bal,
        [
            ("phase_separator", {"headline": "SEMANA 1", "phaseSubtitle": "NUEVA NORMALIDAD", "phaseIndex": 4, "phaseColor": "#1D4ED8"}),
            ("vector_character_scene", {"action": "explain", "prop": "seatbelt_chair", "framing": "full", "bgVar": "parallax_25d", "accentText": "CINTURÓN 3 PUNTOS", "outfit": "#1D4ED8"}),
            ("broll_video", {"asset": ["ep02_metro_train"], "accentText": "11:58:30 STOP"}),
            ("broll_video", {"asset": ["ep02_home_interior"], "accentText": "SIN LÁMPARAS"}),
            ("vector_character_scene", {"action": "idle", "prop": "falling_vase", "framing": "object_only", "bgVar": "comic_burst", "comic": "#D97706", "accentText": "FLORERO EN CAMA", "outfit": "#1D4ED8", "pet": "confusion"}),
            ("editorial_cutout", {"background": "boiling_paper", "headline": "CERTIFICADO 5 SEGUNDOS", "accentText": "NEGOCIO NUEVO", "variant": "report", "punch": True}),
            ("meme_cutaway", {"meme": "ep02_meme_violin"}),
        ],
    )
    layout_act(
        "Scene05_Week1Society",
        t_bal,
        bounds[5],
        [
            ("broll_video", {"asset": ["ep02_basketball_court"], "accentText": "LIGA ZERO-G"}),
            ("vector_character_scene", {"action": "talk", "prop": "basketball_zero_g", "framing": "full", "bgVar": "mixed_media", "brollBg": "ep02_basketball_court", "accentText": "CLAVADA 12:00", "outfit": "#BE123C"}),
            ("broll_video", {"asset": ["ep02_parkour_jump"], "accentText": "PARKOUR 5S"}),
            ("vector_character_scene", {"action": "walk", "prop": "megaphone_alert", "framing": "closeup", "bgVar": "parallax_25d", "accentText": "RECREO 12:00", "outfit": "#0F766E", "pet": "orgullo"}),
        ],
    )

    # ACT 6: CIERRE (0 memes in last 30s!)
    layout_act(
        "Scene06_SportsAndEnding",
        bounds[5],
        bounds[6],
        [
            ("broll_video", {"asset": ["ep02_skyscrapers"], "accentText": "DÍA 7"}),
            ("vector_character_scene", {"action": "surprise", "prop": "seatbelt_chair", "framing": "full", "bgVar": "comic_burst", "comic": "#EA580C", "accentText": "MEMES EN 4 DÍAS", "outfit": "#2563EB"}),
            ("editorial_cutout", {"background": "boiling_paper", "headline": "¿QUÉ HARÍAS TÚ?", "accentText": "COMENTA ABAJO", "variant": "comment"}),
            ("kinetic_type", {"background": "halftone", "headline": "TE LEO ABAJO", "punch": True}),
        ],
    )

    # Strict QA assertions
    timelines = sum(1 for b in blocks if b.get("blueprintPreset") == "civilization_timeline")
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
        json.dump({"episodeId": "ep02-sin-gravedad-5s", "fps": 30, "blocks": blocks}, f, indent=2, ensure_ascii=False)

    music_files = [m["file"] for m in manifest.get("music", [])]
    music_segments = [
        {"file": music_files[i], "startSec": round(bounds[i], 2), "endSec": round(bounds[i + 1], 2)}
        for i in range(min(6, len(music_files)))
    ]
    with open(os.path.join(ROOT, "src", "data", "episode-config.json"), "w", encoding="utf-8") as f:
        json.dump(
            {
                "episodeId": "ep02-sin-gravedad-5s",
                "durationSec": round(total, 2),
                "actTransitions": [round(x, 2) for x in bounds[1:-1]],
                "musicSegments": music_segments,
            },
            f,
            indent=2,
            ensure_ascii=False,
        )

    print(
        f"[sb] ep02 v2 PASSED! {len(blocks)} blocks | dur={total:.2f}s | "
        f"MG={dur_mg/total*100:.1f}% | Char+Props={dur_cp/total*100:.1f}% | "
        f"B-roll={dur_br/total*100:.1f}% | Memes={dur_mm/total*100:.1f}% | "
        f"max_consec_broll={max_consec_broll} | unique_broll={len(used_broll)}"
    )
    print(f"[sb] Bounds: {[round(x, 2) for x in bounds]} | avi={t_avi:.2f} oce={t_oce:.2f} ras={t_ras:.2f} ala={t_ala:.2f} bal={t_bal:.2f}")


if __name__ == "__main__":
    main()
