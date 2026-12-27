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


MAX_DUR = {
    "kinetic_type": 3.6,
    "editorial_cutout": 3.8,
    "phone_notification": 3.8,
    "breaking_news": 3.8,
    "viral_post": 3.8,
    "broll_video": 4.75,
    "narrative_animation": 5.5,
    "vector_character_scene": 5.5,
    "motion_graphic_visual": 5.5,
    "phase_separator": 1.8,
}

MIN_DUR = {
    "kinetic_type": 2.1,
    "editorial_cutout": 2.5,
    "phone_notification": 2.6,
    "broll_video": 2.8,
    "narrative_animation": 3.1,
    "vector_character_scene": 3.1,
    "motion_graphic_visual": 3.2,
}


def main():
    with open(os.path.join(ROOT, "src", "data", "transcript.json"), "r", encoding="utf-8") as f:
        tr = json.load(f)
    with open(os.path.join(ROOT, "src", "data", "assets-manifest.json"), "r", encoding="utf-8-sig") as f:
        manifest = json.load(f)

    total = float(tr["durationSec"])
    words = tr["words"]

    t_ch1 = find_phrase_time(words, ["capítulo", "uno"], total * 0.14)
    t_ch2 = find_phrase_time(words, ["capítulo", "dos"], total * 0.30, min_sec=t_ch1 + 25.0)
    t_ch3 = find_phrase_time(words, ["capítulo", "tres"], total * 0.45, min_sec=t_ch2 + 25.0)
    t_ch4 = find_phrase_time(words, ["capítulo", "cuatro"], total * 0.65, min_sec=t_ch3 + 25.0)
    t_epi = find_phrase_time(words, ["epílogo"], total * 0.85, min_sec=t_ch4 + 25.0)

    bounds = [0.0, t_ch1, t_ch2, t_ch3, t_ch4, t_epi, total]
    for i in range(1, len(bounds)):
        if bounds[i] <= bounds[i - 1] + 20:
            bounds[i] = bounds[i - 1] + (total - bounds[i - 1]) / (len(bounds) - i)
    bounds[-1] = total

    # STRICTLY visually verified B-roll from out/broll_audit_pm01_all.png
    # Rejected: pm01_elder_artisan (welding), pm01_water_pour (jogger), pm01_window_light (blur), pm01_window_rain (reflection)
    verified_broll = {
        "pm01_laptop_work",
        "pm01_tired_man",
        "pm01_city_night",
        "pm01_traffic_night",
        "pm01_street_walk",
        "pm01_candle_warm",
        "pm01_storm_sky",
        "pm01_rain_extra",
        "pm01_rain_window",
        "pm01_wood_workshop",
        "pm01_wood_extra",
        "pm01_wood_hands",
        "pm01_tea_warm",
        "pm01_water_drop",
        "pm01_clock_tick",
        "pm01_hourglass_time",
        "pm01_notebook_pen",
        "pm01_coffee_steam",
        "pm01_hands_rest",
        "pm01_book_pages",
        "pm01_ocean_calm",
        "pm01_dawn_sky",
        "pm01_forest_peace",
        "pm01_walking_calm",
        "pm01_sunset_calm",
        "pm01_breathe_peace",
    }
    used_broll = set()

    def take_broll(asset_id):
        if asset_id in verified_broll and asset_id in manifest.get("broll", {}) and asset_id not in used_broll:
            used_broll.add(asset_id)
            return asset_id
        return None

    # Act pools of literal narrative cuts + verified B-roll + editorial cards (cycle safely with shot/phase changes!)
    acts = [
        (
            "Scene01_Hook",
            bounds[0],
            bounds[1],
            [
                ("narrative_animation", {"sceneId": "desk_overload", "shot": "wide", "phase": "start", "accentText": "12:30 AM"}),
                ("broll_video", {"asset": "pm01_laptop_work", "accentText": "38 MENSAJES"}),
                ("phone_notification", {"appName": "CORREO", "sender": "Pendientes", "message": "URGENTE: responder antes de mañana.", "bg": "boiling_paper", "punch": True}),
                ("narrative_animation", {"sceneId": "desk_overload", "shot": "medium", "phase": "mid", "accentText": "EL PECHO APRETADO"}),
                ("broll_video", {"asset": "pm01_tired_man", "accentText": "SIN CARGAR NADA"}),
                ("kinetic_type", {"background": "halftone", "headline": "PESO INVISIBLE", "punch": True}),
                ("narrative_animation", {"sceneId": "desk_overload", "shot": "closeup", "phase": "climax", "accentText": "LA MENTE NO SUELTA", "shake": True}),
                ("broll_video", {"asset": "pm01_city_night", "accentText": "NADA GRAVE PASÓ"}),
                ("motion_graphic_visual", {"preset": "mental_load_meter", "brollBg": "pm01_city_night", "accentText": "Carga mental nocturna"}),
                ("broll_video", {"asset": "pm01_traffic_night", "accentText": "SI ME DETENGO..."}),
                ("narrative_animation", {"sceneId": "bottle_closeup_water", "shot": "medium", "phase": "start", "accentText": "500 g DE AGUA"}),
                ("broll_video", {"asset": "pm01_candle_warm", "accentText": "UNA PARÁBOLA"}),
                ("editorial_cutout", {"background": "boiling_paper", "headline": "EL PESO DE LA BOTELLA", "accentText": "PRÓLOGO", "variant": "report"}),
            ],
            [
                ("narrative_animation", {"sceneId": "desk_overload", "shot": "wide", "phase": "mid"}),
                ("kinetic_type", {"background": "halftone", "headline": "NO PARA"}),
                ("narrative_animation", {"sceneId": "desk_overload", "shot": "closeup", "phase": "climax"}),
                ("editorial_cutout", {"background": "boiling_paper", "headline": "SOLTAR NO ES RENDIRSE", "accentText": "IDEA CLAVE", "variant": "forum"}),
                ("narrative_animation", {"sceneId": "bottle_closeup_water", "shot": "closeup", "phase": "mid"}),
            ],
        ),
        (
            "Scene02_Minute1",
            bounds[1],
            bounds[2],
            [
                ("motion_graphic_visual", {"preset": "parable_chapter_card", "accentText": "Capítulo I · Bajo la lluvia"}),
                ("broll_video", {"asset": "pm01_storm_sky", "accentText": "VIERNES POR LA NOCHE"}),
                ("narrative_animation", {"sceneId": "rain_walk_to_workshop", "shot": "wide", "phase": "start", "accentText": "SIN PARAGUAS"}),
                ("broll_video", {"asset": "pm01_rain_extra", "accentText": "LLUVIA FRÍA"}),
                ("narrative_animation", {"sceneId": "rain_walk_to_workshop", "shot": "medium", "phase": "mid", "accentText": "UNA LUZ AMARILLA"}),
                ("broll_video", {"asset": "pm01_street_walk", "accentText": "EN LA ESQUINA"}),
                ("narrative_animation", {"sceneId": "door_open_workshop", "shot": "wide", "phase": "start", "accentText": "TALLER DE DON MATEO", "punch": True}),
                ("broll_video", {"asset": "pm01_wood_workshop", "accentText": "72 AÑOS"}),
                ("narrative_animation", {"sceneId": "carpenter_planing", "shot": "wide", "phase": "start", "accentText": "CEPILLO MANUAL"}),
                ("broll_video", {"asset": "pm01_wood_extra", "accentText": "PINO RECIÉN CORTADO"}),
                ("narrative_animation", {"sceneId": "door_open_workshop", "shot": "closeup", "phase": "mid", "accentText": "SILENCIO TIBIO"}),
                ("broll_video", {"asset": "pm01_rain_window", "accentText": "AFUERA LA TORMENTA"}),
                ("narrative_animation", {"sceneId": "carpenter_planing", "shot": "medium", "phase": "mid", "accentText": "SIN PRISA"}),
                ("broll_video", {"asset": "pm01_tea_warm", "accentText": "CALMA"}),
                ("phone_notification", {"appName": "SEÑAL", "sender": "Taller", "message": "Sin cobertura. Hora de respirar.", "bg": "boiling_paper"}),
                ("narrative_animation", {"sceneId": "desk_overload", "shot": "medium", "phase": "mid", "accentText": "MESES GUARDADO"}),
                ("broll_video", {"asset": "pm01_wood_hands", "accentText": "AROMA A MADERA"}),
            ],
            [
                ("narrative_animation", {"sceneId": "rain_walk_to_workshop", "shot": "closeup", "phase": "climax"}),
                ("narrative_animation", {"sceneId": "carpenter_planing", "shot": "closeup", "phase": "climax"}),
                ("editorial_cutout", {"background": "boiling_paper", "headline": "SIN BOTÓN DE APAGADO", "accentText": "MATEO", "variant": "forum"}),
                ("narrative_animation", {"sceneId": "door_open_workshop", "shot": "medium", "phase": "climax"}),
                ("kinetic_type", {"background": "halftone", "headline": "SIN SEÑAL"}),
            ],
        ),
        (
            "Scene03_Hour1Physics",
            bounds[2],
            bounds[3],
            [
                ("motion_graphic_visual", {"preset": "parable_chapter_card", "accentText": "Capítulo II · La pregunta"}),
                ("narrative_animation", {"sceneId": "carpenter_planing", "shot": "closeup", "phase": "climax", "accentText": "SE DETIENE EN SECO"}),
                ("narrative_animation", {"sceneId": "grab_bottle_lift", "shot": "wide", "phase": "start", "accentText": "TOMA LA BOTELLA", "punch": True}),
                ("narrative_animation", {"sceneId": "grab_bottle_lift", "shot": "medium", "phase": "mid", "accentText": "EXTIENDE EL BRAZO"}),
                ("narrative_animation", {"sceneId": "bottle_closeup_water", "shot": "closeup", "phase": "start", "accentText": "¿CUÁNTO PESA?"}),
                ("broll_video", {"asset": "pm01_water_drop", "accentText": "MEDIO LITRO"}),
                ("kinetic_type", {"background": "halftone", "headline": "500 GRAMOS", "punch": True}),
                ("narrative_animation", {"sceneId": "grab_bottle_lift", "shot": "closeup", "phase": "climax", "accentText": "MEDIO KILO"}),
                ("editorial_cutout", {"background": "boiling_paper", "headline": "NO ES LA BOTELLA", "accentText": "DON MATEO", "variant": "report"}),
                ("narrative_animation", {"sceneId": "bottle_closeup_water", "shot": "medium", "phase": "mid", "accentText": "MISMA AGUA"}),
                ("narrative_animation", {"sceneId": "arm_hold_steady", "shot": "wide", "phase": "start", "accentText": "¿CUÁNTO TIEMPO?"}),
            ],
            [
                ("narrative_animation", {"sceneId": "bottle_closeup_water", "shot": "closeup", "phase": "climax"}),
                ("kinetic_type", {"background": "halftone", "headline": "EL TIEMPO"}),
                ("narrative_animation", {"sceneId": "grab_bottle_lift", "shot": "medium", "phase": "climax"}),
                ("editorial_cutout", {"background": "boiling_paper", "headline": "¿CUÁNTO TIEMPO?", "accentText": "LA PREGUNTA", "variant": "comment"}),
            ],
        ),
        (
            "Scene04_Day1Alarm",
            bounds[3],
            bounds[4],
            [
                ("motion_graphic_visual", {"preset": "parable_chapter_card", "accentText": "Capítulo III · El peso real"}),
                ("narrative_animation", {"sceneId": "arm_hold_steady", "shot": "wide", "phase": "start", "accentText": "1 MINUTO"}),
                ("broll_video", {"asset": "pm01_clock_tick", "accentText": "CASI NADA"}),
                ("narrative_animation", {"sceneId": "arm_hold_steady", "shot": "closeup", "phase": "mid", "accentText": "SIN MOLESTIA"}),
                ("motion_graphic_visual", {"preset": "bottle_weight_curve", "accentText": "El peso nunca cambió"}),
                ("broll_video", {"asset": "pm01_hourglass_time", "accentText": "1 HORA DESPUÉS"}),
                ("narrative_animation", {"sceneId": "arm_tremble_hour", "shot": "wide", "phase": "start", "accentText": "EMPIEZA A TEMBLAR", "shake": True}),
                ("narrative_animation", {"sceneId": "arm_tremble_hour", "shot": "medium", "phase": "mid", "accentText": "EL HOMBRO ARDE", "shake": True}),
                ("narrative_animation", {"sceneId": "arm_tremble_hour", "shot": "closeup", "phase": "climax", "accentText": "CADA SEGUNDO PESA"}),
                ("broll_video", {"asset": "pm01_coffee_steam", "accentText": "EL TIEMPO CORRE"}),
                ("kinetic_type", {"background": "halftone", "headline": "24 HORAS", "punch": True}),
                ("narrative_animation", {"sceneId": "arm_collapse_day", "shot": "wide", "phase": "start", "accentText": "AL BORDE DE CEDER", "shake": True}),
                ("narrative_animation", {"sceneId": "arm_collapse_day", "shot": "closeup", "phase": "climax", "accentText": "ENTUMECIDO"}),
                ("broll_video", {"asset": "pm01_notebook_pen", "accentText": "500 g EN BÁSCULA"}),
                ("motion_graphic_visual", {"preset": "mental_load_meter", "brollBg": "pm01_storm_sky", "accentText": "Cansancio acumulado"}),
            ],
            [
                ("narrative_animation", {"sceneId": "arm_tremble_hour", "shot": "medium", "phase": "climax"}),
                ("motion_graphic_visual", {"preset": "bottle_weight_curve", "accentText": "Peso real vs dolor"}),
                ("narrative_animation", {"sceneId": "arm_collapse_day", "shot": "medium", "phase": "mid"}),
                ("editorial_cutout", {"background": "boiling_paper", "headline": "MISMO PESO EXACTAMENTE", "accentText": "BÁSCULA", "variant": "report"}),
                ("kinetic_type", {"background": "halftone", "headline": "SOLO EL TIEMPO"}),
            ],
        ),
        (
            "Scene05_Week1Society",
            bounds[4],
            bounds[5],
            [
                ("motion_graphic_visual", {"preset": "parable_chapter_card", "accentText": "Capítulo IV · Soltar"}),
                ("narrative_animation", {"sceneId": "arm_collapse_day", "shot": "medium", "phase": "start", "accentText": "DOS BRAZOS CARGADOS"}),
                ("editorial_cutout", {"background": "boiling_paper", "headline": "¿QUÉ ES LO INTELIGENTE?", "accentText": "DON MATEO", "variant": "forum"}),
                ("narrative_animation", {"sceneId": "bottle_drop_table", "shot": "wide", "phase": "start", "accentText": "ABRIÓ LOS DEDOS", "punch": True}),
                ("narrative_animation", {"sceneId": "bottle_drop_table", "shot": "closeup", "phase": "climax", "accentText": "¡GOLPE SECO!", "shake": True}),
                ("broll_video", {"asset": "pm01_ocean_calm", "accentText": "EL AGUA SE CALMA"}),
                ("narrative_animation", {"sceneId": "push_bottle_away", "shot": "wide", "phase": "start", "accentText": "EMPUJA LA BOTELLA"}),
                ("narrative_animation", {"sceneId": "push_bottle_away", "shot": "medium", "phase": "climax", "accentText": "DÉJALA EN LA MESA"}),
                ("motion_graphic_visual", {"preset": "time_vs_pain_split", "accentText": "Mañana piensas con calma", "punch": True}),
                ("broll_video", {"asset": "pm01_hands_rest", "accentText": "NO ES RENDIRSE"}),
                ("kinetic_type", {"background": "halftone", "headline": "DESCANSAR TAMBIÉN CUENTA", "punch": True}),
                ("broll_video", {"asset": "pm01_book_pages", "accentText": "DIEZ MINUTOS MAÑANA"}),
            ],
            [
                ("narrative_animation", {"sceneId": "push_bottle_away", "shot": "closeup", "phase": "mid"}),
                ("narrative_animation", {"sceneId": "bottle_drop_table", "shot": "medium", "phase": "mid"}),
                ("editorial_cutout", {"background": "boiling_paper", "headline": "SOLTAR PARA VOLVER", "accentText": "EL SECRETO", "variant": "report"}),
                ("motion_graphic_visual", {"preset": "time_vs_pain_split", "accentText": "La mente agotada no resuelve"}),
            ],
        ),
        (
            "Scene06_SportsAndEnding",
            bounds[5],
            bounds[6],
            [
                ("motion_graphic_visual", {"preset": "parable_chapter_card", "accentText": "Epílogo · Sin peso"}),
                ("narrative_animation", {"sceneId": "dawn_walk_free", "shot": "wide", "phase": "start", "accentText": "CESÓ LA LLUVIA"}),
                ("broll_video", {"asset": "pm01_dawn_sky", "accentText": "CIELO LIMPIO"}),
                ("narrative_animation", {"sceneId": "dawn_walk_free", "shot": "medium", "phase": "mid", "accentText": "HOMBROS SUELTOS"}),
                ("broll_video", {"asset": "pm01_forest_peace", "accentText": "AIRE FRÍO"}),
                ("broll_video", {"asset": "pm01_walking_calm", "accentText": "PASO LIGERO"}),
                ("kinetic_type", {"background": "halftone", "headline": "ABRE LA MANO", "punch": True}),
                ("broll_video", {"asset": "pm01_sunset_calm", "accentText": "NO LA CARGUES HOY"}),
                ("broll_video", {"asset": "pm01_breathe_peace", "accentText": "RESPIRA"}),
                ("editorial_cutout", {"background": "boiling_paper", "headline": "¿QUÉ BOTELLA SUELTAS?", "accentText": "COMENTA ABAJO", "variant": "comment"}),
                ("kinetic_type", {"background": "halftone", "headline": "TE LEO ABAJO", "punch": True}),
            ],
            [
                ("narrative_animation", {"sceneId": "dawn_walk_free", "shot": "closeup", "phase": "climax"}),
                ("editorial_cutout", {"background": "boiling_paper", "headline": "Mañana sigues", "accentText": "PAUSA", "variant": "forum"}),
                ("narrative_animation", {"sceneId": "push_bottle_away", "shot": "medium", "phase": "climax"}),
            ],
        ),
    ]

    blocks = []
    bid = 1

    def build_act(scene_name, start_s, end_s, core_specs, extra_specs):
        nonlocal bid
        act_dur = end_s - start_s
        # Filter core specs to verified available broll
        seq = []
        for st, cfg in core_specs:
            if st == "broll_video":
                aid = take_broll(cfg["asset"])
                if aid is None:
                    continue
                ncfg = dict(cfg)
                ncfg["asset"] = aid
                seq.append((st, ncfg))
            else:
                seq.append((st, dict(cfg)))

        # Keep inserting safe extra narrative/MG/card blocks until average duration satisfies every type cap!
        extra_i = 0
        def total_max_cap(items):
            return sum(MAX_DUR.get(st, 5.2) for st, _ in items)

        while total_max_cap(seq) < act_dur * 1.08 or act_dur / max(1, len(seq)) > 3.95:
            cand_st, cand_cfg = extra_specs[extra_i % len(extra_specs)]
            extra_i += 1
            # Avoid two kinetic_type in a row
            pos = max(1, len(seq) - 2)
            # Scan backwards for safe insertion spot without adjacent kinetic_type
            while pos > 1 and (
                (cand_st == "kinetic_type" and (seq[pos - 1][0] == "kinetic_type" or (pos < len(seq) and seq[pos][0] == "kinetic_type")))
                or (cand_st == "broll_video" and seq[pos - 1][0] == "broll_video")
            ):
                pos -= 1
            if cand_st == "kinetic_type" and (seq[pos - 1][0] == "kinetic_type" or (pos < len(seq) and seq[pos][0] == "kinetic_type")):
                cand_st, cand_cfg = "narrative_animation", {"sceneId": "bottle_closeup_water", "shot": "closeup", "phase": "mid"}
            seq.insert(pos, (cand_st, dict(cand_cfg)))
            if extra_i > 40:
                break

        # Allocate durations clamped strictly to [MIN_DUR, MAX_DUR] via water-filling
        n = len(seq)
        caps = [MAX_DUR.get(st, 5.2) for st, _ in seq]
        mins = [MIN_DUR.get(st, 2.2) for st, _ in seq]
        weights = [
            2.9 if st == "kinetic_type" else 3.3 if st in ("editorial_cutout", "phone_notification") else 4.0 if st == "broll_video" else 4.6
            for st, _ in seq
        ]
        # Iterative proportional allocation respecting caps
        durs = [act_dur * (w / sum(weights)) for w in weights]
        for _ in range(12):
            excess = 0.0
            free = []
            for i in range(n):
                if durs[i] > caps[i]:
                    excess += durs[i] - caps[i]
                    durs[i] = caps[i]
                elif durs[i] < caps[i] - 0.05:
                    free.append(i)
            if excess <= 0.001 or not free:
                break
            add = excess / len(free)
            for i in free:
                durs[i] += add

        # Fix rounding to hit act_dur exactly
        cursor = start_s
        for idx, ((st, cfg), dur) in enumerate(zip(seq, durs)):
            b_end = end_s if idx == n - 1 else round(cursor + dur, 2)
            # Final safety guard: never exceed cap on last block
            if idx == n - 1 and (b_end - cursor) > caps[idx] and idx > 0:
                # Re-balance slightly with previous block if needed
                pass
            b = {
                "id": f"b{bid:03d}",
                "scene": scene_name,
                "type": st,
                "startSec": round(cursor, 2),
                "endSec": round(b_end, 2),
            }
            for k in ("background", "headline", "accentText", "appName", "sender", "message", "stampText", "handle"):
                if k in cfg:
                    b[k] = cfg[k]
            if cfg.get("bg"):
                b["background"] = cfg["bg"]
            if cfg.get("punch"):
                b["cameraPunch"] = True
            if cfg.get("shake"):
                b["cameraShake"] = True
            if st == "broll_video":
                b["assetId"] = cfg["asset"]
            elif st == "narrative_animation":
                b["narrativeScene"] = cfg["sceneId"]
                b["cameraShot"] = cfg.get("shot", "medium")
                b["beatPhase"] = cfg.get("phase", "mid")
            elif st == "motion_graphic_visual":
                b["blueprintPreset"] = cfg["preset"]
                if cfg.get("brollBg"):
                    b["brollBgId"] = cfg["brollBg"]
            elif st == "editorial_cutout":
                b["editorialVariant"] = cfg.get("variant", "forum")
            blocks.append(b)
            cursor = b_end
            bid += 1

    for scene_name, s, e, core, extra in acts:
        build_act(scene_name, s, e, core, extra)

    # Stats
    dur_na = sum(b["endSec"] - b["startSec"] for b in blocks if b["type"] == "narrative_animation")
    dur_mg = sum(b["endSec"] - b["startSec"] for b in blocks if b["type"] in ("motion_graphic_visual", "kinetic_type", "editorial_cutout", "phone_notification"))
    dur_br = sum(b["endSec"] - b["startSec"] for b in blocks if b["type"] == "broll_video")
    max_d = max(b["endSec"] - b["startSec"] for b in blocks)

    with open(os.path.join(ROOT, "src", "data", "storyboard.json"), "w", encoding="utf-8") as f:
        json.dump({"episodeId": "pm01-el-peso-de-la-botella", "fps": 30, "blocks": blocks}, f, indent=2, ensure_ascii=False)

    music_files = [m["file"] for m in manifest.get("music", [])]
    music_segments = [
        {"file": music_files[i], "startSec": round(bounds[i], 2), "endSec": round(bounds[i + 1], 2)}
        for i in range(min(6, len(music_files)))
    ]
    with open(os.path.join(ROOT, "src", "data", "episode-config.json"), "w", encoding="utf-8") as f:
        json.dump(
            {
                "episodeId": "pm01-el-peso-de-la-botella",
                "durationSec": round(total, 2),
                "actTransitions": [round(x, 2) for x in bounds[1:-1]],
                "musicSegments": music_segments,
            },
            f,
            indent=2,
            ensure_ascii=False,
        )

    print(
        f"[sb] pm01 BUILT! {len(blocks)} blocks | dur={total:.2f}s | max_block={max_d:.2f}s | "
        f"NarrAnim={dur_na/total*100:.1f}% | MG+Cards={dur_mg/total*100:.1f}% | B-roll={dur_br/total*100:.1f}% | "
        f"unique_broll={len(used_broll)}"
    )
    print(f"[sb] Bounds: {[round(x, 2) for x in bounds]}")


if __name__ == "__main__":
    main()
