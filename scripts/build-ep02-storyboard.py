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

    t_min1 = find_phrase_time(words, ["minuto", "uno"], total * 0.115)
    t_hr1 = find_phrase_time(words, ["hora", "uno"], total * 0.285)
    t_day1 = find_phrase_time(words, ["día", "uno"], total * 0.48)
    t_wk1 = find_phrase_time(words, ["semana", "uno"], total * 0.65)
    t_outro = find_phrase_time(words, ["al", "final"], total * 0.87)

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

    # Pool of distinct blurred B-roll backdrops for motion graphics (can differ from foreground shot)
    broll_bg_map = {
        "gravity_drop": "ep02_science_lab",
        "earth_spin": "ep02_earth_space",
        "ocean_wave": "ep02_ocean_waves",
        "civilization_timeline": "ep02_city_aerial",
    }

    # Every Hand-Inked character shot uses a unique (action, prop) pair + varied framing!
    used_char_combos = set()
    all_actions = ["idle", "talk", "explain", "surprise", "walk"]
    all_props = [
        "floating_coffee",
        "clock_1200",
        "seatbelt_chair",
        "basketball_zero_g",
        "megaphone_alert",
        "globe_spin",
        "falling_vase",
    ]
    framings = ["full", "closeup", "object_only"]
    framing_cursor = 0

    def next_unique_char_combo(pref_action=None, pref_prop=None):
        if pref_action and pref_prop and (pref_action, pref_prop) not in used_char_combos:
            used_char_combos.add((pref_action, pref_prop))
            return pref_action, pref_prop
        for a in all_actions:
            for p in all_props:
                if (a, p) not in used_char_combos:
                    used_char_combos.add((a, p))
                    return a, p
        return "explain", "globe_spin"

    act_specs = [
        (
            "Scene01_Hook",
            bounds[0],
            bounds[1],
            [
                ("broll_video", {"asset": ["ep02_earth_space"], "accentText": "5 SEGUNDOS", "sub": True}),
                ("kinetic_type", {"bg": "halftone", "headline": "NO ES APOCALIPSIS"}),
                ("vector_character_scene", {"bg": "boiling_paper", "action": "talk", "prop": "clock_1200", "framing": "closeup", "accentText": "12:00:00", "outfit": "#2563EB"}),
                ("motion_graphic_visual", {"bg": "blueprint", "preset": "gravity_drop", "sub": True}),
                ("broll_video", {"asset": ["ep02_city_aerial"], "accentText": "CADA DÍA"}),
                ("vector_character_scene", {"bg": "boiling_paper", "action": "surprise", "prop": "floating_coffee", "framing": "full", "accentText": "g = 0 m/s²", "outfit": "#E04F26", "pet": "mirada_juzgadora"}),
                ("kinetic_type", {"bg": "halftone", "headline": "FÍSICA REAL"}),
                ("motion_graphic_visual", {"bg": "blueprint", "preset": "civilization_timeline", "accentText": "MIN 1 → SEMANA 1", "sub": True}),
                ("editorial_cutout", {"bg": "boiling_paper", "headline": "EXPERIMENTO MENTAL", "accentText": "5 SEGUNDOS", "variant": "forum"}),
            ],
        ),
        (
            "Scene02_Minute1",
            bounds[1],
            bounds[2],
            [
                ("kinetic_type", {"bg": "halftone", "headline": "MINUTO 1"}),
                ("broll_video", {"asset": ["ep02_coffee_office"], "accentText": "11:59:59", "sub": True}),
                ("vector_character_scene", {"bg": "boiling_paper", "action": "idle", "prop": "floating_coffee", "framing": "object_only", "accentText": "CAFÉ FLOTANDO", "outfit": "#E04F26"}),
                ("broll_video", {"asset": ["ep02_office_work"], "accentText": "SIN PESO"}),
                ("vector_character_scene", {"bg": "boiling_paper", "action": "explain", "prop": "globe_spin", "framing": "full", "accentText": "DATO CLAVE", "outfit": "#2563EB", "sub": True}),
                ("motion_graphic_visual", {"bg": "blueprint", "preset": "earth_spin", "accentText": "inercia tangencial →", "sub": True}),
                ("kinetic_type", {"bg": "halftone", "headline": "1,670 KM/H"}),
                ("vector_character_scene", {"bg": "boiling_paper", "action": "walk", "prop": "floating_coffee", "framing": "full", "accentText": "FLOTAS UNOS CM", "outfit": "#0F766E"}),
                ("broll_video", {"asset": ["ep02_clock_time"], "accentText": "SEGUNDO 5"}),
                ("meme_cutaway", {"meme": "ep02_meme_seinfeld"}),
                ("editorial_cutout", {"bg": "boiling_paper", "headline": "ESTRUENDO CORAL", "accentText": "12:00:05", "variant": "report", "pet": "confusion"}),
                ("motion_graphic_visual", {"bg": "blueprint", "preset": "gravity_drop", "sub": True}),
            ],
        ),
        (
            "Scene03_Hour1Physics",
            bounds[2],
            bounds[3],
            [
                ("kinetic_type", {"bg": "halftone", "headline": "HORA 1"}),
                ("broll_video", {"asset": ["ep02_highway_traffic"], "accentText": "120 KM/H", "sub": True}),
                ("motion_graphic_visual", {"bg": "blueprint", "preset": "car_vs_plane", "sub": True}),
                ("broll_video", {"asset": ["ep02_car_driving"], "accentText": "CERO AGARRE"}),
                ("vector_character_scene", {"bg": "boiling_paper", "action": "explain", "prop": "clock_1200", "framing": "closeup", "accentText": "EN CURVA: RECTO", "outfit": "#0F766E"}),
                ("broll_video", {"asset": ["ep02_airplane_clouds"], "accentText": "AVIONES: OK", "sub": True}),
                ("broll_video", {"asset": ["ep02_airplane_wing"], "accentText": "SUSTENTACIÓN"}),
                ("vector_character_scene", {"bg": "boiling_paper", "action": "surprise", "prop": "falling_vase", "framing": "full", "accentText": "EL CARRITO", "outfit": "#D97706", "pet": "panico"}),
                ("broll_video", {"asset": ["ep02_ocean_waves"], "accentText": "OCÉANOS"}),
                ("motion_graphic_visual", {"bg": "blueprint", "preset": "ocean_wave", "accentText": "RESACA GLOBAL", "sub": True}),
                ("broll_video", {"asset": ["ep02_ocean_coast"], "accentText": "COSTA"}),
                ("broll_video", {"asset": ["ep02_skyscrapers"], "accentText": "ESTRUCTURA"}),
                ("broll_video", {"asset": ["ep02_construction_steel"], "accentText": "TENSIÓN"}),
                ("editorial_cutout", {"bg": "boiling_paper", "headline": "MARGEN DE SEGURIDAD", "accentText": "INGENIERÍA", "variant": "report", "sub": True}),
            ],
        ),
        (
            "Scene04_Day1Alarm",
            bounds[3],
            bounds[4],
            [
                ("kinetic_type", {"bg": "halftone", "headline": "DÍA 1"}),
                ("broll_video", {"asset": ["ep02_news_studio"], "accentText": "EN DIRECTO", "sub": True}),
                ("broll_video", {"asset": ["ep02_smartphone_social"], "accentText": "300 TEORÍAS"}),
                ("editorial_cutout", {"bg": "boiling_paper", "headline": "MERCURIO RETRÓGRADO", "accentText": "REDES SOCIALES", "variant": "forum", "pet": "indiferencia"}),
                ("meme_cutaway", {"meme": "ep02_meme_fine"}),
                ("broll_video", {"asset": ["ep02_science_lab"], "accentText": "BOTÓN PAUSA", "sub": True}),
                ("broll_video", {"asset": ["ep02_empty_street"], "accentText": "CALLES VACÍAS"}),
                ("vector_character_scene", {"bg": "boiling_paper", "action": "idle", "prop": "clock_1200", "framing": "full", "accentText": "SUJETANDO LA MESA", "outfit": "#B45309"}),
                ("motion_graphic_visual", {"bg": "blueprint", "preset": "countdown_1159", "sub": True}),
                ("kinetic_type", {"bg": "halftone", "headline": "OTRA VEZ"}),
                ("vector_character_scene", {"bg": "boiling_paper", "action": "talk", "prop": "megaphone_alert", "framing": "closeup", "accentText": "ALERTA 11:59:50", "outfit": "#B45309", "sub": True}),
                ("broll_video", {"asset": ["ep02_crowd_walking"], "accentText": "10 SEGUNDOS", "pet": "mirada_juzgadora"}),
            ],
        ),
        (
            "Scene05_Week1Society",
            bounds[4],
            bounds[5],
            [
                ("kinetic_type", {"bg": "halftone", "headline": "SEMANA 1"}),
                ("broll_video", {"asset": ["ep02_laptop_work"], "accentText": "TAPA SEGURA", "sub": True}),
                ("vector_character_scene", {"bg": "boiling_paper", "action": "explain", "prop": "seatbelt_chair", "framing": "full", "accentText": "CINTURÓN 3 PUNTOS", "outfit": "#1D4ED8", "sub": True}),
                ("broll_video", {"asset": ["ep02_metro_train"], "accentText": "11:58:30 STOP"}),
                ("broll_video", {"asset": ["ep02_traffic_light"], "accentText": "SINCRONIZADO"}),
                ("broll_video", {"asset": ["ep02_home_interior"], "accentText": "SIN LÁMPARAS"}),
                ("vector_character_scene", {"bg": "boiling_paper", "action": "idle", "prop": "falling_vase", "framing": "object_only", "accentText": "FLORERO EN CAMA", "outfit": "#1D4ED8", "pet": "confusion"}),
                ("editorial_cutout", {"bg": "boiling_paper", "headline": "CERTIFICADO 5 SEGUNDOS", "accentText": "NEGOCIO NUEVO", "variant": "report", "sub": True}),
                ("meme_cutaway", {"meme": "ep02_meme_violin"}),
                ("broll_video", {"asset": ["ep02_basketball_court"], "accentText": "LIGA ZERO-G", "sub": True}),
                ("vector_character_scene", {"bg": "boiling_paper", "action": "talk", "prop": "basketball_zero_g", "framing": "full", "accentText": "MATE 12:00", "outfit": "#BE123C"}),
                ("broll_video", {"asset": ["ep02_parkour_jump"], "accentText": "PARKOUR 5S"}),
                ("vector_character_scene", {"bg": "boiling_paper", "action": "walk", "prop": "megaphone_alert", "framing": "full", "accentText": "RECREO 12:00", "outfit": "#0F766E", "pet": "orgullo"}),
            ],
        ),
        (
            "Scene06_SportsAndEnding",
            bounds[5],
            bounds[6],
            [
                ("kinetic_type", {"bg": "halftone", "headline": "NUEVA RUTINA"}),
                ("motion_graphic_visual", {"bg": "blueprint", "preset": "civilization_timeline", "accentText": "7 DÍAS DE ADAPTACIÓN", "sub": True}),
                ("vector_character_scene", {"bg": "boiling_paper", "action": "surprise", "prop": "basketball_zero_g", "framing": "closeup", "accentText": "MEMES EN 4 DÍAS", "outfit": "#BE123C"}),
                ("meme_cutaway", {"meme": "ep02_meme_judge"}),
                ("vector_character_scene", {"bg": "boiling_paper", "action": "walk", "prop": "seatbelt_chair", "framing": "full", "accentText": "DÍA 7: NEGOCIO", "outfit": "#2563EB", "sub": True}),
                ("editorial_cutout", {"bg": "boiling_paper", "headline": "¿QUÉ HARÍAS TÚ?", "accentText": "COMENTA ABAJO", "variant": "comment", "sub": True, "pet": "mirada_juzgadora"}),
                ("kinetic_type", {"bg": "halftone", "headline": "TE LEO ABAJO"}),
            ],
        ),
    ]

    blocks = []
    bid = 1
    filler_idx = 0
    filler_presets = ["gravity_drop", "earth_spin", "ocean_wave", "civilization_timeline"]

    for scene_name, start_s, end_s, templates in act_specs:
        act_dur = end_s - start_s
        target_count = max(len(templates), int(round(act_dur / 4.1)))
        seq = list(templates)

        while len(seq) < target_count:
            # Interleave varied graphics and unique (action, prop) Hand-Inked shots
            if filler_idx % 2 == 0:
                a, p = next_unique_char_combo()
                fr = framings[framing_cursor % len(framings)]
                framing_cursor += 1
                item = (
                    "vector_character_scene",
                    {
                        "bg": "boiling_paper",
                        "action": a,
                        "prop": p,
                        "framing": fr,
                        "accentText": "5 SEGUNDOS" if fr != "object_only" else "EN PAUSA",
                        "outfit": ["#2563EB", "#E04F26", "#0F766E", "#B45309"][filler_idx % 4],
                    },
                )
            else:
                gp = filler_presets[(filler_idx // 2) % len(filler_presets)]
                item = ("motion_graphic_visual", {"bg": "blueprint", "preset": gp})
            filler_idx += 1
            insert_pos = max(1, len(seq) - 2)
            seq.insert(insert_pos, item)

        raw_durs = []
        for stype, cfg in seq:
            if stype == "meme_cutaway":
                raw_durs.append(2.15)
            elif stype == "kinetic_type":
                raw_durs.append(1.5)
            elif stype == "broll_video":
                raw_durs.append(4.6)
            elif stype == "motion_graphic_visual":
                raw_durs.append(3.9)
            else:
                raw_durs.append(3.6)

        meme_total = sum(d for (st, _), d in zip(seq, raw_durs) if st == "meme_cutaway")
        other_raw = sum(d for (st, _), d in zip(seq, raw_durs) if st != "meme_cutaway")
        scale = max(0.4, (act_dur - meme_total) / max(0.1, other_raw))

        cursor = start_s
        for idx, ((stype, cfg), rd) in enumerate(zip(seq, raw_durs)):
            dur = rd if stype == "meme_cutaway" else rd * scale
            b_end = end_s if idx == len(seq) - 1 else round(cursor + dur, 2)

            actual_type = stype
            b = {
                "id": f"b{bid:03d}",
                "scene": scene_name,
                "type": actual_type,
                "startSec": round(cursor, 2),
                "endSec": round(b_end, 2),
            }

            if "bg" in cfg:
                b["background"] = cfg["bg"]
            if "headline" in cfg:
                b["headline"] = cfg["headline"]
            if "accentText" in cfg:
                b["accentText"] = cfg["accentText"]
            if cfg.get("sub") and actual_type not in ("meme_cutaway", "kinetic_type"):
                b["showSubtitles"] = True

            if actual_type == "broll_video":
                aid = take_broll(cfg.get("asset", []))
                if aid:
                    b["assetId"] = aid
                else:
                    a, p = next_unique_char_combo()
                    b["type"] = "vector_character_scene"
                    b["background"] = "boiling_paper"
                    b["characterAction"] = a
                    b["propPreset"] = p
                    b["framing"] = framings[framing_cursor % len(framings)]
                    framing_cursor += 1
            elif actual_type == "vector_character_scene":
                a, p = next_unique_char_combo(cfg.get("action"), cfg.get("prop"))
                b["characterAction"] = a
                b["propPreset"] = p
                b["framing"] = cfg.get("framing", framings[framing_cursor % len(framings)])
                framing_cursor += 1
                b["outfitColor"] = cfg.get("outfit", "#2563EB")
            elif actual_type == "motion_graphic_visual":
                preset = cfg.get("preset", "gravity_drop")
                b["blueprintPreset"] = preset
                bg_id = broll_bg_map.get(preset)
                if bg_id and bg_id in manifest.get("broll", {}):
                    b["brollBgId"] = bg_id
            elif actual_type == "editorial_cutout":
                b["editorialVariant"] = cfg.get("variant", "forum")
            elif actual_type == "meme_cutaway":
                mid = cfg.get("meme")
                if mid in manifest.get("memes", {}):
                    b["memeId"] = mid

            if cfg.get("pet") and cfg["pet"] in manifest.get("pets", {}) and b["type"] not in ("meme_cutaway", "kinetic_type"):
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

    storyboard = {
        "episodeId": "ep02-sin-gravedad-5s",
        "fps": 30,
        "blocks": blocks,
    }
    with open(os.path.join(ROOT, "src", "data", "storyboard.json"), "w", encoding="utf-8") as f:
        json.dump(storyboard, f, indent=2, ensure_ascii=False)

    music_files = [m["file"] for m in manifest.get("music", [])]
    music_segments = []
    for i in range(6):
        if i < len(music_files):
            music_segments.append({
                "file": music_files[i],
                "startSec": round(bounds[i], 2),
                "endSec": round(bounds[i + 1], 2),
            })

    episode_cfg = {
        "episodeId": "ep02-sin-gravedad-5s",
        "durationSec": round(total, 2),
        "actTransitions": [round(x, 2) for x in bounds[1:-1]],
        "musicSegments": music_segments,
    }
    with open(os.path.join(ROOT, "src", "data", "episode-config.json"), "w", encoding="utf-8") as f:
        json.dump(episode_cfg, f, indent=2, ensure_ascii=False)

    print(f"[sb] Updated! {len(blocks)} blocks | Unique char combos: {len(used_char_combos)} | Unique B-roll: {len(used_broll)}")


if __name__ == "__main__":
    main()
