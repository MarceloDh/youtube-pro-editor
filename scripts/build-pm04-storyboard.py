import json
import os
import shutil

ROOT = r"c:\Users\pinoc\Desktop\Vídeos YT"
BROLL_DIR = os.path.join(ROOT, "public", "broll")
MANIFEST_PATH = os.path.join(ROOT, "src", "data", "assets-manifest.json")
TRANSCRIPT_PATH = os.path.join(ROOT, "src", "data", "transcript.json")
STORYBOARD_PATH = os.path.join(ROOT, "src", "data", "storyboard.json")
EP_CONFIG_PATH = os.path.join(ROOT, "src", "data", "episode-config.json")
CREDITS_PATH = os.path.join(ROOT, "out", "credits.txt")

# 1. Promover los 9 clips visualmente auditados y eliminar candidatos sobrantes
CHOSEN_BROLL = {
    "pm04_broll_rain":           "pm04_cand_rain2.mp4",    # lluvia nocturna en ventana
    "pm04_broll_fireplace":      "pm04_cand_fire.mp4",     # brasas cálidas de chimenea (101)
    "pm04_broll_hotel_corridor": "pm04_cand_hotel_2.mp4",  # viajero con maleta en pasillo oscuro de hotel!
    "pm04_broll_golden_bokeh":   "pm04_cand_lights_2.mp4", # luces doradas flotantes en oscuridad
    "pm04_broll_candle_lonely":  "pm04_cand_candle.mp4",   # vela solitaria a las 4:00 AM
    "pm04_broll_hearth_flames":  "pm04_cand_fire_3.mp4",   # llamas tibias del hogar (Elena en 101)
    "pm04_broll_many_lights":    "pm04_cand_candle_2.mp4", # múltiples luces cálidas (Epílogo)
    # Amanecer SOLO en Cap IV salida / Epílogo (>= 283.71s):
    "pm04_broll_dawn_clouds":    "pm04_cand_dawn_2.mp4",
    "pm04_broll_sunrise_horizon":"pm04_cand_dawn.mp4",
}

for cid, cand_fn in CHOSEN_BROLL.items():
    dst = os.path.join(BROLL_DIR, f"{cid}.mp4")
    src = os.path.join(BROLL_DIR, cand_fn)
    if os.path.exists(src):
        shutil.copyfile(src, dst)
        print(f"[broll] Promoted {cand_fn} -> {cid}.mp4")
    assert os.path.exists(dst), f"Falta B-roll: {dst}"

for fn in list(os.listdir(BROLL_DIR)):
    if fn.startswith("pm04_cand_") and fn.endswith(".mp4"):
        os.remove(os.path.join(BROLL_DIR, fn))
        print(f"[clean] Removed candidate {fn}")

with open(TRANSCRIPT_PATH, "r", encoding="utf-8") as f:
    tr = json.load(f)
total_sec = float(tr["durationSec"])  # 311.39s
fps = 30

# =========================================================================
# 80 CORTES HISTORIA + 1 OUTRO 7s = 81 CORTES EXACTOS (0 REPETICIONES!)
#   - 58 escenas SVG 100% únicas
#   - 9 clips B-roll 100% únicos (0 texto flotante, 2 amanecer SOLO >= 283.7s)
#   - 2 Motion Graphics cinematográficos (h_mg_options_vs_peace, h_mg_corridor_vs_room)
#   - 6 placas de capítulo Art-Deco
#   - 5 kinetic_type (<= 4 palabras)
#   - 1 Outro 7.0s Pantalla Final Brrumario
# =========================================================================

TIMELINE_81 = [
    # ---- PRÓLOGO · LAS DOS LLAVES (0.00 – 50.98s · 10 cortes) ----
    (3.10,   "Prólogo · Las Dos Llaves", {"type": "motion_graphic_visual", "blueprintPreset": "h_chapter_card", "accentText": "El Hotel de las Mil Puertas"}),
    (8.35,   "Prólogo · Las Dos Llaves", {"type": "narrative_animation", "narrativeScene": "h_pro_rain_exterior", "cameraShot": "wide", "beatPhase": "start", "accentText": "Cien pisos bajo la lluvia"}),
    (12.20,  "Prólogo · Las Dos Llaves", {"type": "broll_video", "assetId": "pm04_broll_rain"}),
    (16.21,  "Prólogo · Las Dos Llaves", {"type": "narrative_animation", "narrativeScene": "h_pro_lobby_two_keys", "cameraShot": "medium", "beatPhase": "mid", "accentText": "Dos llaves sobre la caoba"}),
    (22.20,  "Prólogo · Las Dos Llaves", {"type": "narrative_animation", "narrativeScene": "h_pro_room_101_keyhole", "cameraShot": "closeup", "beatPhase": "mid", "accentText": "Habitación 101 · Silencio"}),
    (28.00,  "Prólogo · Las Dos Llaves", {"type": "narrative_animation", "narrativeScene": "h_pro_master_key_macro", "cameraShot": "closeup", "beatPhase": "climax", "accentText": "La llave maestra de latón"}),
    (34.00,  "Prólogo · Las Dos Llaves", {"type": "narrative_animation", "narrativeScene": "h_pro_infinite_corridor", "cameraShot": "wide", "beatPhase": "mid", "accentText": "Mil puertas por revisar"}),
    (38.00,  "Prólogo · Las Dos Llaves", {"type": "narrative_animation", "narrativeScene": "h_pro_choice_julian", "cameraShot": "closeup", "beatPhase": "climax", "accentText": "¿Cuál tomas?"}),
    (41.80,  "Prólogo · Las Dos Llaves", {"type": "kinetic_type", "headline": "MÁS OPCIONES, MENOS PAZ", "background": "boiling_paper"}),
    (47.20,  "Prólogo · Las Dos Llaves", {"type": "narrative_animation", "narrativeScene": "h_pro_modern_overload", "cameraShot": "wide", "beatPhase": "climax", "accentText": "Más cansados que nunca"}),

    # ---- CAPÍTULO I · LA HABITACIÓN 101 (47.20 – 111.76s · 16 cortes) ----
    (50.98,  "I · La Habitación 101", {"type": "motion_graphic_visual", "blueprintPreset": "h_chapter_card", "accentText": "I · La Habitación 101"}),
    (55.12,  "I · La Habitación 101", {"type": "narrative_animation", "narrativeScene": "h_ch1_julian_enters", "cameraShot": "wide", "beatPhase": "start", "accentText": "Julián solo quería dormir"}),
    (59.00,  "I · La Habitación 101", {"type": "narrative_animation", "narrativeScene": "h_ch1_concierge_presents_101", "cameraShot": "medium", "beatPhase": "mid", "accentText": "La llave de la ciento uno"}),
    (62.20,  "I · La Habitación 101", {"type": "narrative_animation", "narrativeScene": "h_ch1_julian_relief", "cameraShot": "closeup", "beatPhase": "start", "accentText": "Un alivio inmediato"}),
    (66.40,  "I · La Habitación 101", {"type": "narrative_animation", "narrativeScene": "h_ch1_elena_fireplace", "cameraShot": "wide", "beatPhase": "mid", "accentText": "Elena frente al fuego"}),
    (70.00,  "I · La Habitación 101", {"type": "broll_video", "assetId": "pm04_broll_fireplace"}),
    (73.40,  "I · La Habitación 101", {"type": "narrative_animation", "narrativeScene": "h_ch1_elena_peace_closeup", "cameraShot": "closeup", "beatPhase": "mid", "accentText": "Ojos cerrados en calma"}),
    (78.00,  "I · La Habitación 101", {"type": "narrative_animation", "narrativeScene": "h_ch1_master_key_drop", "cameraShot": "closeup", "beatPhase": "climax", "accentText": "El brillo sobre la madera"}),
    (83.20,  "I · La Habitación 101", {"type": "narrative_animation", "narrativeScene": "h_ch1_concierge_whisper", "cameraShot": "closeup", "beatPhase": "mid", "accentText": "«Casi todos suben un poco»"}),
    (87.60,  "I · La Habitación 101", {"type": "narrative_animation", "narrativeScene": "h_ch1_question_in_mind", "cameraShot": "medium", "beatPhase": "climax", "accentText": "¿Me conformo muy rápido?"}),
    (91.43,  "I · La Habitación 101", {"type": "kinetic_type", "headline": "ELEGIR PRONTO ES PERDER", "background": "boiling_paper"}),
    (96.60,  "I · La Habitación 101", {"type": "narrative_animation", "narrativeScene": "h_ch1_world_teaches_more", "cameraShot": "wide", "beatPhase": "mid", "accentText": "Siempre en el piso siguiente"}),
    (101.20, "I · La Habitación 101", {"type": "narrative_animation", "narrativeScene": "h_ch1_brighter_job_city", "cameraShot": "wide", "beatPhase": "start", "accentText": "La promesa de algo mejor"}),
    (105.20, "I · La Habitación 101", {"type": "narrative_animation", "narrativeScene": "h_ch1_hand_returns_101", "cameraShot": "closeup", "beatPhase": "mid", "accentText": "Devolvió la llave 101"}),
    (108.60, "I · La Habitación 101", {"type": "narrative_animation", "narrativeScene": "h_ch1_hand_takes_master", "cameraShot": "closeup", "beatPhase": "climax", "accentText": "Tomó la llave maestra"}),
    (111.76, "I · La Habitación 101", {"type": "narrative_animation", "narrativeScene": "h_ch1_enter_cage_elevator", "cameraShot": "medium", "beatPhase": "start", "accentText": "Al ascensor de rejilla"}),

    # ---- CAPÍTULO II · EL VÉRTIGO DE SUBIR (111.76 – 181.91s · 18 cortes) ----
    (114.80, "II · El Vértigo de Subir", {"type": "motion_graphic_visual", "blueprintPreset": "h_chapter_card", "accentText": "II · El Vértigo de Subir"}),
    (118.40, "II · El Vértigo de Subir", {"type": "narrative_animation", "narrativeScene": "h_ch2_floor14_door", "cameraShot": "medium", "beatPhase": "start", "accentText": "Piso 14 · Puerta 402"}),
    (121.60, "II · El Vértigo de Subir", {"type": "narrative_animation", "narrativeScene": "h_ch2_floor14_balcony", "cameraShot": "wide", "beatPhase": "mid", "accentText": "Balcón y sábanas de lino"}),
    (124.80, "II · El Vértigo de Subir", {"type": "narrative_animation", "narrativeScene": "h_ch2_what_about_30", "cameraShot": "closeup", "beatPhase": "mid", "accentText": "¿Cómo será el piso 30?"}),
    (127.80, "II · El Vértigo de Subir", {"type": "narrative_animation", "narrativeScene": "h_ch2_press_up_button", "cameraShot": "closeup", "beatPhase": "climax", "accentText": "Volvió a apretar subir"}),
    (131.00, "II · El Vértigo de Subir", {"type": "narrative_animation", "narrativeScene": "h_ch2_elevator_to_48", "cameraShot": "medium", "beatPhase": "mid", "accentText": "Rumbo al piso 48"}),
    (134.80, "II · El Vértigo de Subir", {"type": "narrative_animation", "narrativeScene": "h_ch2_floor48_piano", "cameraShot": "wide", "beatPhase": "start", "accentText": "Ventanales y piano de cola"}),
    (138.40, "II · El Vértigo de Subir", {"type": "narrative_animation", "narrativeScene": "h_ch2_drop_and_lift_bag", "cameraShot": "medium", "beatPhase": "mid", "accentText": "Volvió a levantar el bolso"}),
    (141.60, "II · El Vértigo de Subir", {"type": "narrative_animation", "narrativeScene": "h_ch2_fifty_floors_left", "cameraShot": "closeup", "beatPhase": "climax", "accentText": "Aún quedan 50 pisos"}),
    (145.40, "II · El Vértigo de Subir", {"type": "broll_video", "assetId": "pm04_broll_hotel_corridor"}),
    # MG #1 cinematográfico
    (150.20, "II · El Vértigo de Subir", {"type": "motion_graphic_visual", "blueprintPreset": "h_mg_options_vs_peace", "accentText": "Opciones abiertas vs Paz real"}),
    (154.60, "II · El Vértigo de Subir", {"type": "narrative_animation", "narrativeScene": "h_ch2_escalation_triptych", "cameraShot": "wide", "beatPhase": "mid", "accentText": "Más lujo, menos alegría"}),
    (158.60, "II · El Vértigo de Subir", {"type": "narrative_animation", "narrativeScene": "h_ch2_floor70_curtains", "cameraShot": "medium", "beatPhase": "mid", "accentText": "Defectos en las cortinas"}),
    (162.25, "II · El Vértigo de Subir", {"type": "broll_video", "assetId": "pm04_broll_golden_bokeh"}),
    (167.40, "II · El Vértigo de Subir", {"type": "narrative_animation", "narrativeScene": "h_ch2_thirty_tabs_browser", "cameraShot": "medium", "beatPhase": "start", "accentText": "Treinta pestañas abiertas"}),
    (171.60, "II · El Vértigo de Subir", {"type": "narrative_animation", "narrativeScene": "h_ch2_postponed_desk", "cameraShot": "closeup", "beatPhase": "mid", "accentText": "Esperando la idea perfecta"}),
    (176.80, "II · El Vértigo de Subir", {"type": "narrative_animation", "narrativeScene": "h_ch2_one_foot_outside", "cameraShot": "wide", "beatPhase": "climax", "accentText": "Un pie fuera de la puerta"}),
    (180.40, "II · El Vértigo de Subir", {"type": "kinetic_type", "headline": "MIEDO A CERRAR PUERTAS", "background": "boiling_paper"}),

    # ---- CAPÍTULO III · EL PISO CIEN (180.40 – 240.44s · 14 cortes) ----
    (183.50, "III · El Piso Cien", {"type": "motion_graphic_visual", "blueprintPreset": "h_chapter_card", "accentText": "III · El Piso Cien"}),
    (187.96, "III · El Piso Cien", {"type": "narrative_animation", "narrativeScene": "h_ch3_4am_clock_hall", "cameraShot": "closeup", "beatPhase": "start", "accentText": "Cuatro de la madrugada"}),
    (193.36, "III · El Piso Cien", {"type": "narrative_animation", "narrativeScene": "h_ch3_floor89_lonely_steps", "cameraShot": "wide", "beatPhase": "mid", "accentText": "Pasos solos en el piso 89"}),
    (197.40, "III · El Piso Cien", {"type": "broll_video", "assetId": "pm04_broll_candle_lonely"}),
    (203.40, "III · El Piso Cien", {"type": "narrative_animation", "narrativeScene": "h_ch3_tired_travelers_pass", "cameraShot": "wide", "beatPhase": "mid", "accentText": "Todos con la misma llave"}),
    (207.20, "III · El Piso Cien", {"type": "kinetic_type", "headline": "NINGUNO HABÍA DORMIDO", "background": "boiling_paper"}),
    (210.67, "III · El Piso Cien", {"type": "narrative_animation", "narrativeScene": "h_ch3_comparing_doors", "cameraShot": "medium", "beatPhase": "mid", "accentText": "Sin cerrar por dentro"}),
    (215.19, "III · El Piso Cien", {"type": "narrative_animation", "narrativeScene": "h_ch3_elevator_hits_100", "cameraShot": "medium", "beatPhase": "climax", "accentText": "El indicador marcó 100"}),
    (218.80, "III · El Piso Cien", {"type": "narrative_animation", "narrativeScene": "h_ch3_trembling_key_100", "cameraShot": "closeup", "beatPhase": "climax", "accentText": "Con las manos temblando"}),
    (224.31, "III · El Piso Cien", {"type": "narrative_animation", "narrativeScene": "h_ch3_suite100_marble_gold", "cameraShot": "wide", "beatPhase": "start", "accentText": "Suite de mármol y oro"}),
    # *** SILENCIO TOTAL DE MÚSICA: 224.31 -> 228.27 (paso hacia la cama + pausa 2.2s) ***
    (228.27, "III · El Piso Cien", {"type": "narrative_animation", "narrativeScene": "h_ch3_step_toward_bed", "cameraShot": "medium", "beatPhase": "mid", "accentText": "Un paso hacia la cama"}),
    # *** CAMPANA DE BRONCE EN SECO (SFX: hotel_bell.wav, audio 228.27–232.12) ***
    (232.20, "III · El Piso Cien", {"type": "narrative_animation", "narrativeScene": "h_ch3_bronze_bell_rings", "cameraShot": "closeup", "beatPhase": "climax", "accentText": "La campana de bronce"}),
    (236.50, "III · El Piso Cien", {"type": "narrative_animation", "narrativeScene": "h_ch3_curtains_open_dawn", "cameraShot": "wide", "beatPhase": "mid", "accentText": "Luz fría del amanecer"}),
    (240.44, "III · El Piso Cien", {"type": "narrative_animation", "narrativeScene": "h_ch3_clock_7am_checkout", "cameraShot": "closeup", "beatPhase": "climax", "accentText": "Siete de la mañana"}),

    # ---- CAPÍTULO IV · LA CAMPANA DEL AMANECER (240.44 – 283.71s · 12 cortes) ----
    (243.40, "IV · La Campana del Amanecer", {"type": "motion_graphic_visual", "blueprintPreset": "h_chapter_card", "accentText": "IV · Hora de Salida"}),
    (248.00, "IV · La Campana del Amanecer", {"type": "narrative_animation", "narrativeScene": "h_ch4_concierge_threshold", "cameraShot": "medium", "beatPhase": "start", "accentText": "«La estadía termina al alba»"}),
    (252.20, "IV · La Campana del Amanecer", {"type": "narrative_animation", "narrativeScene": "h_ch4_elevator_down_empty", "cameraShot": "medium", "beatPhase": "mid", "accentText": "De vuelta al piso uno"}),
    (256.70, "IV · La Campana del Amanecer", {"type": "narrative_animation", "narrativeScene": "h_ch4_drag_suitcase_lobby", "cameraShot": "wide", "beatPhase": "mid", "accentText": "Más agotado que al llegar"}),
    (261.08, "IV · La Campana del Amanecer", {"type": "narrative_animation", "narrativeScene": "h_ch4_elena_exits_101", "cameraShot": "medium", "beatPhase": "start", "accentText": "Elena salió de la 101"}),
    (265.10, "IV · La Campana del Amanecer", {"type": "narrative_animation", "narrativeScene": "h_ch4_elena_rested_smile", "cameraShot": "closeup", "beatPhase": "mid", "accentText": "Descansada y en calma"}),
    (268.80, "IV · La Campana del Amanecer", {"type": "broll_video", "assetId": "pm04_broll_hearth_flames"}),
    (272.20, "IV · La Campana del Amanecer", {"type": "narrative_animation", "narrativeScene": "h_ch4_julian_returns_master", "cameraShot": "closeup", "beatPhase": "mid", "accentText": "Devolvió la llave maestra"}),
    (275.80, "IV · La Campana del Amanecer", {"type": "narrative_animation", "narrativeScene": "h_ch4_concierge_hangs_key", "cameraShot": "medium", "beatPhase": "mid", "accentText": "De vuelta al casillero"}),
    (279.60, "IV · La Campana del Amanecer", {"type": "narrative_animation", "narrativeScene": "h_ch4_robs_whole_night", "cameraShot": "wide", "beatPhase": "climax", "accentText": "Te roba la noche entera"}),
    # MG #2 cinematográfico (Split 2 tiempos)
    (283.71, "IV · La Campana del Amanecer", {"type": "motion_graphic_visual", "blueprintPreset": "h_mg_corridor_vs_room", "accentText": "Pasillo vs Habitación"}),

    # ---- EPÍLOGO · CERRAR PARA HABITAR (283.71 – 311.39s · 11 cortes — Música cálida + Amanecer B-roll SOLO AQUÍ) ----
    (286.60, "Epílogo · Cerrar para Habitar", {"type": "motion_graphic_visual", "blueprintPreset": "h_chapter_card", "accentText": "Epílogo · Habitar tu Puerta"}),
    (290.60, "Epílogo · Cerrar para Habitar", {"type": "narrative_animation", "narrativeScene": "h_epi_hotel_in_pocket", "cameraShot": "closeup", "beatPhase": "start", "accentText": "Puertas infinitas en el bolsillo"}),
    (294.40, "Epílogo · Cerrar para Habitar", {"type": "narrative_animation", "narrativeScene": "h_epi_standing_in_hall", "cameraShot": "wide", "beatPhase": "mid", "accentText": "Parado en el pasillo"}),
    (297.60, "Epílogo · Cerrar para Habitar", {"type": "broll_video", "assetId": "pm04_broll_many_lights"}),
    (300.60, "Epílogo · Cerrar para Habitar", {"type": "narrative_animation", "narrativeScene": "h_epi_close_door_inside", "cameraShot": "closeup", "beatPhase": "mid", "accentText": "Cierra la puerta por dentro"}),
    (303.20, "Epílogo · Cerrar para Habitar", {"type": "narrative_animation", "narrativeScene": "h_epi_drop_suitcase_home", "cameraShot": "medium", "beatPhase": "mid", "accentText": "Suelta la maleta y quédate"}),
    (305.50, "Epílogo · Cerrar para Habitar", {"type": "broll_video", "assetId": "pm04_broll_dawn_clouds"}),
    (307.40, "Epílogo · Cerrar para Habitar", {"type": "kinetic_type", "headline": "HABITA TU ELECCIÓN", "background": "boiling_paper"}),
    (308.90, "Epílogo · Cerrar para Habitar", {"type": "narrative_animation", "narrativeScene": "h_epi_imperfect_warm_room", "cameraShot": "closeup", "beatPhase": "climax", "accentText": "Una habitación imperfecta"}),
    (310.10, "Epílogo · Cerrar para Habitar", {"type": "broll_video", "assetId": "pm04_broll_sunrise_horizon"}),
    (round(total_sec, 2), "Epílogo · Cerrar para Habitar", {"type": "narrative_animation", "narrativeScene": "h_epi_dawn_hotel_peace", "cameraShot": "wide", "beatPhase": "climax", "accentText": "Permítete habitarla"}),

    # ---- OUTRO PANTALLA FINAL BRRUMARIO (7.0s) ----
    (round(total_sec + 7.0, 2), "Outro · Brrumario", {"type": "motion_graphic_visual", "blueprintPreset": "h_outro_endscreen", "accentText": "Más parábolas en Brrumario"}),
]

assert len(TIMELINE_81) == 81, f"Se requieren 81 cortes, hay {len(TIMELINE_81)}"

blocks = []
cursor = 0.0
for idx, (end_s, ch, payload) in enumerate(TIMELINE_81, start=1):
    dur = end_s - cursor
    max_lim = 7.5 if payload.get("blueprintPreset") == "h_outro_endscreen" else 6.05
    assert dur >= 1.0, f"Duración muy corta en b{idx:03d}: {dur:.2f}s"
    assert dur <= max_lim, f"Duración > {max_lim}s en b{idx:03d}: {dur:.2f}s"
    blk = {
        "id": f"b{idx:03d}",
        "scene": ch,
        "type": payload["type"],
        "startSec": round(cursor, 2),
        "endSec": round(end_s, 2),
    }
    for k, v in payload.items():
        if k != "type":
            blk[k] = v
    blocks.append(blk)
    cursor = end_s

svgs = [b for b in blocks if b["type"] == "narrative_animation"]
brolls = [b for b in blocks if b["type"] == "broll_video"]
cards = [b for b in blocks if b.get("blueprintPreset") == "h_chapter_card"]
outros = [b for b in blocks if b.get("blueprintPreset") == "h_outro_endscreen"]
mgs = [b for b in blocks if b["type"] == "motion_graphic_visual" and b.get("blueprintPreset") not in ("h_chapter_card", "h_outro_endscreen")]
kins = [b for b in blocks if b["type"] == "kinetic_type"]

assert len(svgs) == 58 and len({b["narrativeScene"] for b in svgs}) == 58, f"SVG={len(svgs)} únicos={len({b['narrativeScene'] for b in svgs})}"
assert len(brolls) == 9 and len({b["assetId"] for b in brolls}) == 9, f"B-roll={len(brolls)}"
assert len(mgs) == 2 and len(cards) == 6 and len(kins) == 5 and len(outros) == 1

with open(STORYBOARD_PATH, "w", encoding="utf-8") as f:
    json.dump({"episodeId": "pm04-el-hotel-de-las-mil-puertas", "fps": fps, "blocks": blocks}, f, indent=2, ensure_ascii=False)

with open(MANIFEST_PATH, "r", encoding="utf-8") as f:
    manifest = json.load(f)
manifest["broll"] = {cid: f"broll/{cid}.mp4" for cid in CHOSEN_BROLL.keys()}
manifest["music"] = [
    {"file": "music/pm04/01_pm04_rainy_lobby_piano.mp3",  "mood": "art_deco_noir_piano", "credit": "Original Art-Deco Noir Piano (CC0 / Sintetizado local)"},
    {"file": "music/pm04/02_pm04_infinite_corridor.mp3",  "mood": "corridor_suspense",   "credit": "Original Minimalist Minor Piano & Strings (CC0 / Sintetizado local)"},
    {"file": "music/pm04/03_pm04_dawn_aftermath.mp3",     "mood": "dawn_aftermath",      "credit": "Original Reflective Dawn Piano (CC0 / Sintetizado local)"},
    {"file": "music/pm04/04_pm04_epilogue_warm.mp3",      "mood": "warm_epilogue",       "credit": "Cheel - Blue Dream (YouTube Audio Library)"},
]
with open(MANIFEST_PATH, "w", encoding="utf-8") as f:
    json.dump(manifest, f, indent=2, ensure_ascii=False)

final_sec = round(total_sec + 7.0, 2)
ep_cfg = {
    "episodeId": "pm04-el-hotel-de-las-mil-puertas",
    "channel": "parabolas_modernas",
    "channelName": "Brrumario",
    "durationSec": final_sec,
    "defaultOutfitColor": "#233142",
    "actTransitions": [47.20, 111.76, 180.40, 240.44, 283.71],
    "musicSegments": [
        {"file": "music/pm04/01_pm04_rainy_lobby_piano.mp3", "startSec": 0.0,    "endSec": 111.76, "volume": 0.13},
        {"file": "music/pm04/02_pm04_infinite_corridor.mp3", "startSec": 111.76, "endSec": 224.31, "volume": 0.13},
        # CORTE TOTAL DE MÚSICA: 224.31s -> 232.20s (paso a la cama + pausa 2.2s + campanazo de bronce en seco!)
        {"file": "music/pm04/03_pm04_dawn_aftermath.mp3",    "startSec": 232.20, "endSec": 283.71, "volume": 0.12},
        {"file": "music/pm04/04_pm04_epilogue_warm.mp3",     "startSec": 283.71, "endSec": final_sec, "volume": 0.14},
    ],
}
with open(EP_CONFIG_PATH, "w", encoding="utf-8") as f:
    json.dump(ep_cfg, f, indent=2, ensure_ascii=False)

os.makedirs(os.path.dirname(CREDITS_PATH), exist_ok=True)
with open(CREDITS_PATH, "w", encoding="utf-8") as f:
    f.write("\n".join([
        "Créditos — Brrumario (pm04-el-hotel-de-las-mil-puertas)",
        "========================================================",
        "",
        "Música (100% libre de Content ID):",
        *[f"  - {m['file']}: {m['credit']}" for m in manifest["music"]],
        "",
        "SFX originales (CC0 / 44.1 kHz): hotel_bell.wav, elevator_ding.wav, key_jingle.wav",
        "",
        "B-roll (Mixkit — 9 clips únicos):",
        *[f"  - public/broll/{cid}.mp4" for cid in CHOSEN_BROLL.keys()],
        "",
        "Animación 2D Art-Deco Noir: 58 escenas 100% código SVG original (0 imágenes IA).",
    ]))

print(
    f"[storyboard] pm04 Brrumario OK: {len(blocks)} cortes (80 historia + 1 outro 7s) | dur={final_sec:.2f}s | "
    f"SVG=58 únicos | B-roll=9 únicos | MG=2 | Cards=6 | Kin=5 | Silencio musical=[224.31s..232.20s]"
)
