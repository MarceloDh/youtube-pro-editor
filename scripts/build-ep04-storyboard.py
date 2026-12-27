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
    with open(os.path.join(ROOT, "src", "data", "assets-manifest.json"), "r", encoding="utf-8") as f:
        manifest = json.load(f)

    total = float(tr["durationSec"])
    words = tr["words"]
    broll_avail = list((manifest.get("broll") or {}).keys())

    # Exact phase boundaries from es-MX voice timestamps
    t_min1 = find_phrase_time(words, ["minuto", "uno"], total * 0.14)
    t_hr1 = find_phrase_time(words, ["hora", "uno"], total * 0.29)
    t_day1 = find_phrase_time(words, ["día", "uno"], total * 0.51)
    t_wk1 = find_phrase_time(words, ["semana", "uno"], total * 0.71)
    t_outro = find_phrase_time(words, ["ahora", "imagina"], total * 0.90)

    # Exact narrative anchors for Hora 1 & Día 1 (strictly scoped after phase start!)
    t_gas = find_phrase_time(words, ["gasolineras"], t_hr1 + 22.0, min_sec=t_hr1 + 5.0)
    t_ofi = find_phrase_time(words, ["oficinas"], t_gas + 10.0, min_sec=t_gas + 4.0)
    t_rad = find_phrase_time(words, ["radio"], t_day1 + 22.0, min_sec=t_day1 + 5.0)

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

    # Strict rotating Hand-Inked backgrounds (never 2 identical in a row)
    bg_cycle = ["mixed_media", "parallax_25d", "comic_burst"]
    bg_cursor = 0
    last_bg = None

    def next_bg(pref=None):
        nonlocal bg_cursor, last_bg
        if pref and pref != last_bg:
            last_bg = pref
            return pref
        for _ in range(3):
            c = bg_cycle[bg_cursor % 3]
            bg_cursor += 1
            if c != last_bg:
                last_bg = c
                return c
        return "parallax_25d"

    phase_colors = {
        "Scene01_Hook": "#DBEAFE",
        "Scene02_Minute1": "#FEF3C7",
        "Scene03_Hour1Physics": "#CCFBF1",
        "Scene04_Day1Alarm": "#FEE2E2",
        "Scene05_Week1Society": "#E0E7FF",
        "Scene06_SportsAndEnding": "#DCFCE7",
    }
    comic_colors = ["#D97706", "#EA580C", "#0F766E"]
    used_combos = set()
    framings = ["full", "closeup", "object_only"]
    fr_idx = 0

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
        for k in (
            "background",
            "headline",
            "accentText",
            "showSubtitles",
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
            if aid:
                b["assetId"] = aid
        elif stype == "vector_character_scene":
            pa = cfg.get("action", "explain")
            pp = cfg.get("prop", "broken_router")
            used_combos.add((pa, pp))
            b["characterAction"] = pa
            b["propPreset"] = pp
            b["framing"] = cfg.get("framing", framings[fr_idx % 3])
            fr_idx += 1
            bv = next_bg(cfg.get("bgVar"))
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
                raw_durs.append(6.8)
            elif stype == "vector_character_scene":
                raw_durs.append(4.8)
            elif stype in ("phone_notification", "breaking_news", "viral_post", "editorial_cutout"):
                raw_durs.append(4.4)
            elif stype == "broll_video":
                raw_durs.append(3.4)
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

    # ACT 1: HOOK (30/30/30 balanced, network_collapse + 1x timeline)
    layout_act(
        "Scene01_Hook",
        bounds[0],
        bounds[1],
        [
            ("broll_video", {"asset": ["ep04_network_cables"], "accentText": "SIN RED", "punch": True}),
            ("motion_graphic_visual", {"preset": "network_collapse", "brollBg": "ep04_earth_night", "accentText": "APAGÓN GLOBAL DE RED", "shake": True}),
            ("kinetic_type", {"background": "halftone", "headline": "NO ES TU WI-FI", "punch": True}),
            ("vector_character_scene", {"action": "surprise", "prop": "broken_router", "framing": "closeup", "bgVar": "comic_burst", "comic": "#EA580C", "accentText": "TODO OFF", "outfit": "#2563EB", "shake": True}),
            ("broll_video", {"asset": ["ep04_city_blackout"], "accentText": "SILENCIO TOTAL"}),
            ("motion_graphic_visual", {
                "preset": "civilization_timeline",
                "brollBg": "ep04_city_blackout",
                "accentText": "APAGÓN GLOBAL: 7 DÍAS",
                "timelineStages": [
                    {"label": "MIN 1", "desc": "Reinician módem", "color": "#FACC15"},
                    {"label": "HORA 1", "desc": "Pagos caídos", "color": "#38BDF8"},
                    {"label": "DÍA 1", "desc": "Regresa el papel", "color": "#FF6B4A"},
                    {"label": "SEMANA 1", "desc": "Vida offline", "color": "#4ADE80"},
                ],
            }),
        ],
    )

    # ACT 2: MINUTO 1 (router_reboot_counter + mixed props)
    layout_act(
        "Scene02_Minute1",
        bounds[1],
        bounds[2],
        [
            ("phase_separator", {"headline": "MINUTO 1", "phaseSubtitle": "REINICIAR EL MÓDEM", "phaseIndex": 1, "phaseColor": "#D97706"}),
            ("motion_graphic_visual", {"preset": "router_reboot_counter", "accentText": "MISMO GESTO AL UNÍSONO", "punch": True}),
            ("broll_video", {"asset": ["ep04_wifi_room"], "accentText": "800 MILLONES"}),
            ("vector_character_scene", {"action": "explain", "prop": "broken_router", "framing": "full", "bgVar": "parallax_25d", "accentText": "CONTAR HASTA 10", "outfit": "#E04F26"}),
            ("broll_video", {"asset": ["ep04_phone_offline"], "accentText": "SIN 4G / 5G"}),
            ("phone_notification", {"appName": "WHATSAPP", "sender": "Estado de red", "message": "Esperando conexión… mensaje no enviado.", "background": "boiling_paper", "punch": True}),
            ("meme_cutaway", {"meme": "ep04_meme_router"}),
            ("broll_video", {"asset": ["ep04_neighbor_window"], "accentText": "¿A TI TAMBIÉN?", "pet": "mirada_juzgadora"}),
        ],
    )

    # ACT 3: HORA 1 (payment_cascade + cloud_vs_local, strict anchor sync!)
    layout_act(
        "Scene03_Hour1Physics",
        bounds[2],
        t_gas,
        [
            ("phase_separator", {"headline": "HORA 1", "phaseSubtitle": "EL CAOS DIARIO", "phaseIndex": 2, "phaseColor": "#0F766E"}),
            ("broll_video", {"asset": ["ep04_supermarket"], "accentText": "CAJA BLOQUEADA"}),
            ("vector_character_scene", {"action": "surprise", "prop": "card_declined", "framing": "closeup", "bgVar": "comic_burst", "comic": "#0F766E", "accentText": "OFFLINE", "outfit": "#0F766E", "shake": True}),
            ("motion_graphic_visual", {"preset": "payment_cascade", "brollBg": "ep04_credit_card", "accentText": "ASÍ SE CONGELAN LOS PAGOS", "punch": True}),
        ],
    )
    layout_act(
        "Scene03_Hour1Physics",
        t_gas,
        t_ofi,
        [
            ("broll_video", {"asset": ["ep04_gas_station"], "accentText": "GASOLINERAS"}),
            ("editorial_cutout", {"background": "boiling_paper", "headline": "SIN GPS EN EL CELULAR", "accentText": "REPORTE VIAL", "variant": "report", "punch": True}),
            ("broll_video", {"asset": ["ep04_traffic_jam"], "accentText": "SIN MAPAS", "pet": "confusion"}),
        ],
    )
    layout_act(
        "Scene03_Hour1Physics",
        t_ofi,
        bounds[3],
        [
            ("broll_video", {"asset": ["ep04_office_idle"], "accentText": "TODO EN LA NUBE"}),
            ("motion_graphic_visual", {"preset": "cloud_vs_local", "accentText": "Correos, archivos y proyectos inaccesibles", "shake": True}),
            ("vector_character_scene", {"action": "talk", "prop": "stock_chart", "framing": "full", "bgVar": "mixed_media", "brollBg": "ep04_office_idle", "accentText": "CERO ARCHIVOS", "outfit": "#1D4ED8"}),
            ("meme_cutaway", {"meme": "ep04_meme_offline"}),
        ],
    )

    # ACT 4: DÍA 1 (info_revival + breaking_news + viral_post)
    layout_act(
        "Scene04_Day1Alarm",
        bounds[3],
        t_rad,
        [
            ("phase_separator", {"headline": "DÍA 1", "phaseSubtitle": "VUELVEN LAS RELIQUIAS", "phaseIndex": 3, "phaseColor": "#B91C1C"}),
            ("broll_video", {"asset": ["ep04_bank_atm"], "accentText": "FILAS EN CAJEROS"}),
            ("breaking_news", {"headline": "REGRESAN EL EFECTIVO, LA RADIO FM Y EL PAPEL", "accentText": "ÚLTIMA HORA", "stampText": "OFFLINE", "background": "boiling_paper", "shake": True}),
            ("motion_graphic_visual", {"preset": "info_revival", "brollBg": "ep04_newspaper_read", "accentText": "LO ANALÓGICO VUELVE A GANAR", "punch": True}),
        ],
    )
    layout_act(
        "Scene04_Day1Alarm",
        t_rad,
        bounds[4],
        [
            ("broll_video", {"asset": ["ep04_radio_vintage"], "accentText": "RADIO FM"}),
            ("viral_post", {"handle": "@barrio_offline", "message": "Último papel en cartelera: el café hoy se apunta en libreta.", "background": "halftone", "pet": "panico", "punch": True}),
            ("broll_video", {"asset": ["ep04_notebook_waiter"], "accentText": "LIBRETA Y PLUMA"}),
            ("vector_character_scene", {"action": "explain", "prop": "megaphone_alert", "framing": "object_only", "bgVar": "parallax_25d", "accentText": "RUMORES EN LA COLONIA", "outfit": "#B45309"}),
            ("meme_cutaway", {"meme": "ep04_meme_cash"}),
        ],
    )

    # ACT 5: SEMANA 1 (brain_detox + calm adaptation)
    layout_act(
        "Scene05_Week1Society",
        bounds[4],
        bounds[5],
        [
            ("phase_separator", {"headline": "SEMANA 1", "phaseSubtitle": "ADAPTACIÓN TOTAL", "phaseIndex": 4, "phaseColor": "#1D4ED8"}),
            ("broll_video", {"asset": ["ep04_local_market"], "accentText": "MERCADO LOCAL"}),
            ("vector_character_scene", {"action": "explain", "prop": "paper_map", "framing": "full", "bgVar": "comic_burst", "comic": "#D97706", "accentText": "MAPA DE PAPEL", "outfit": "#1D4ED8"}),
            ("motion_graphic_visual", {"preset": "brain_detox", "accentText": "SILENCIO DIGITAL", "punch": True}),
            ("broll_video", {"asset": ["ep04_park_friends"], "accentText": "CARA A CARA"}),
            ("vector_character_scene", {"action": "idle", "prop": "clock_1200", "framing": "closeup", "bgVar": "mixed_media", "brollBg": "ep04_calm_sunset", "accentText": "OTRA VELOCIDAD", "outfit": "#0F766E"}),
        ],
    )

    # ACT 6: CIERRE EMOTIVO (0 memes in last 30s!)
    layout_act(
        "Scene06_SportsAndEnding",
        bounds[5],
        bounds[6],
        [
            ("broll_video", {"asset": ["ep04_coffee_morning"], "accentText": "DÍA 8"}),
            ("vector_character_scene", {"action": "talk", "prop": "globe_spin", "framing": "full", "bgVar": "parallax_25d", "accentText": "¿Y SI VUELVE?", "outfit": "#0F766E"}),
            ("editorial_cutout", {"background": "boiling_paper", "headline": "¿QUÉ DEJARÍAS APAGADO?", "accentText": "COMENTA ABAJO", "variant": "comment"}),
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

    assert max_consec_broll <= 2, f"Too many consecutive broll_video clips: {max_consec_broll}"
    assert timelines == 1, f"Expected 1 timeline, got {timelines}"
    assert len(viral_msgs) == len(set(viral_msgs)), f"Duplicate messages: {viral_msgs}"
    assert not late_memes, f"Late memes found: {late_memes}"
    total_sb = sum(b["endSec"] - b["startSec"] for b in blocks)
    assert abs(total_sb - total) < 1.0, f"Storyboard sum {total_sb:.2f} != voice duration {total:.2f}"

    # Mix summary by duration
    dur_mg = sum(b["endSec"] - b["startSec"] for b in blocks if b["type"] in ("motion_graphic_visual", "phase_separator", "kinetic_type"))
    dur_char_props = sum(b["endSec"] - b["startSec"] for b in blocks if b["type"] in ("vector_character_scene", "phone_notification", "breaking_news", "viral_post", "editorial_cutout"))
    dur_broll = sum(b["endSec"] - b["startSec"] for b in blocks if b["type"] == "broll_video")
    dur_memes = sum(b["endSec"] - b["startSec"] for b in blocks if b["type"] == "meme_cutaway")

    with open(os.path.join(ROOT, "src", "data", "storyboard.json"), "w", encoding="utf-8") as f:
        json.dump({"episodeId": "ep04-sin-internet-7d", "fps": 30, "blocks": blocks}, f, indent=2, ensure_ascii=False)

    music_files = [m["file"] for m in manifest.get("music", [])]
    music_segments = [
        {"file": music_files[i], "startSec": round(bounds[i], 2), "endSec": round(bounds[i + 1], 2)}
        for i in range(min(6, len(music_files)))
    ]
    with open(os.path.join(ROOT, "src", "data", "episode-config.json"), "w", encoding="utf-8") as f:
        json.dump(
            {
                "episodeId": "ep04-sin-internet-7d",
                "durationSec": round(total, 2),
                "actTransitions": [round(x, 2) for x in bounds[1:-1]],
                "musicSegments": music_segments,
            },
            f,
            indent=2,
            ensure_ascii=False,
        )

    print(
        f"[sb] ep04 v2 PASSED! {len(blocks)} blocks | dur={total:.2f}s | "
        f"MG={dur_mg/total*100:.1f}% | Char+Props={dur_char_props/total*100:.1f}% | "
        f"B-roll={dur_broll/total*100:.1f}% | Memes={dur_memes/total*100:.1f}% | "
        f"max_consec_broll={max_consec_broll} | unique_broll={len(used_broll)}"
    )
    print(f"[sb] Bounds: {[round(x, 2) for x in bounds]} | gas={t_gas:.2f} ofi={t_ofi:.2f} rad={t_rad:.2f}")


if __name__ == "__main__":
    main()
