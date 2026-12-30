import json
import os

ROOT = r"c:\Users\pinoc\Desktop\Vídeos YT"
BROLL_DIR = os.path.join(ROOT, "public", "broll")
MANIFEST_PATH = os.path.join(ROOT, "src", "data", "assets-manifest.json")
TRANSCRIPT_PATH = os.path.join(ROOT, "src", "data", "transcript.json")
STORYBOARD_PATH = os.path.join(ROOT, "src", "data", "storyboard.json")
EP_CONFIG_PATH = os.path.join(ROOT, "src", "data", "episode-config.json")
CREDITS_PATH = os.path.join(ROOT, "out", "credits.txt")

BROLL_IDS = [
    "pm05_broll_snow_night",
    "pm05_broll_warm_bokeh",
    "pm05_broll_winter_pass",
    "pm05_broll_rail_night",
    "pm05_broll_steam_dark",
    "pm05_broll_furnace_fire",
    "pm05_broll_dawn_cold",
    "pm05_broll_golden_winter",
    "pm05_broll_sunrise_open",
]

for bid in BROLL_IDS:
    p = os.path.join(BROLL_DIR, f"{bid}.mp4")
    assert os.path.exists(p), f"Falta B-roll: {p}"

with open(TRANSCRIPT_PATH, "r", encoding="utf-8") as f:
    tr = json.load(f)
total_sec = float(tr["durationSec"])
fps = 30

# =========================================================================
# 81 CORTES EXACTOS (0 REPETICIONES):
#   - 58 escenas SVG 100% únicas (Expreso Nocturno Invernal)
#   - 9 clips B-roll 100% únicos (sin texto flotante)
#   - 2 Motion Graphics cinematográficos (t_mg_expectation_vs_journey, t_mg_corridor_vs_seat)
#   - 6 placas de capítulo (t_chapter_card)
#   - 5 kinetic_type (<= 4 palabras, <= 4.0s)
#   - 1 Outro 7.0s Pantalla Final Brrumario (t_outro_endscreen)
# =========================================================================

TIMELINE_81 = [
    # ---- PRÓLOGO · EL RUMOR DEL EXPRESO (0.00 – 41.48s · 10 cortes) ----
    (2.80,   "Prólogo · El Rumor del Expreso", {"type": "motion_graphic_visual", "blueprintPreset": "t_chapter_card", "accentText": "El Vagón de Adelante"}),
    (8.20,   "Prólogo · El Rumor del Expreso", {"type": "narrative_animation", "narrativeScene": "t_pro_express_viaduct", "cameraShot": "wide", "beatPhase": "start", "accentText": "Un expreso en la noche nevada"}),
    (12.34,  "Prólogo · El Rumor del Expreso", {"type": "broll_video", "assetId": "pm05_broll_snow_night"}),
    (16.00,  "Prólogo · El Rumor del Expreso", {"type": "narrative_animation", "narrativeScene": "t_pro_loco_steam_side", "cameraShot": "wide", "beatPhase": "mid", "accentText": "Todos subimos una sola vez"}),
    (21.13,  "Prólogo · El Rumor del Expreso", {"type": "narrative_animation", "narrativeScene": "t_pro_bruno_boards_12", "cameraShot": "medium", "beatPhase": "start", "accentText": "Bruno subió al vagón doce"}),
    (25.80,  "Prólogo · El Rumor del Expreso", {"type": "narrative_animation", "narrativeScene": "t_pro_door_slides_shut", "cameraShot": "medium", "beatPhase": "mid", "accentText": "La puerta se cerró detrás"}),
    (31.00,  "Prólogo · El Rumor del Expreso", {"type": "narrative_animation", "narrativeScene": "t_pro_corridor_whispers", "cameraShot": "medium", "beatPhase": "mid", "accentText": "El rumor del pasillo"}),
    (35.19,  "Prólogo · El Rumor del Expreso", {"type": "narrative_animation", "narrativeScene": "t_pro_ticket_macro", "cameraShot": "closeup", "beatPhase": "climax", "accentText": "Su boleto en la mano"}),
    (38.60,  "Prólogo · El Rumor del Expreso", {"type": "narrative_animation", "narrativeScene": "t_pro_empty_window_seat", "cameraShot": "wide", "beatPhase": "mid", "accentText": "Asiento libre junto a la ventana"}),
    (41.48,  "Prólogo · El Rumor del Expreso", {"type": "kinetic_type", "headline": "DECIDIÓ NO SENTARSE", "background": "boiling_paper"}),

    # ---- CAPÍTULO I · EL VAGÓN CUATRO (41.48 – 109.02s · 16 cortes) ----
    (44.10,  "I · El Vagón Cuatro", {"type": "motion_graphic_visual", "blueprintPreset": "t_chapter_card", "accentText": "I · El Vagón Cuatro"}),
    (47.40,  "I · El Vagón Cuatro", {"type": "narrative_animation", "narrativeScene": "t_ch1_narrow_aisle_walk", "cameraShot": "medium", "beatPhase": "start", "accentText": "Caminó mientras el tren se mecía"}),
    (50.62,  "I · El Vagón Cuatro", {"type": "narrative_animation", "narrativeScene": "t_ch1_car_numbers_pass", "cameraShot": "closeup", "beatPhase": "mid", "accentText": "Vagón once, diez, nueve"}),
    (54.22,  "I · El Vagón Cuatro", {"type": "narrative_animation", "narrativeScene": "t_ch1_sliding_door_hand", "cameraShot": "closeup", "beatPhase": "climax", "accentText": "Cada puerta sonaba a promesa"}),
    (58.07,  "I · El Vagón Cuatro", {"type": "broll_video", "assetId": "pm05_broll_warm_bokeh"}),
    (63.40,  "I · El Vagón Cuatro", {"type": "narrative_animation", "narrativeScene": "t_ch1_enter_car4_warmth", "cameraShot": "wide", "beatPhase": "start", "accentText": "Lámparas tibias y té de canela"}),
    (67.80,  "I · El Vagón Cuatro", {"type": "narrative_animation", "narrativeScene": "t_ch1_clara_at_window", "cameraShot": "medium", "beatPhase": "mid", "accentText": "Clara frente a la nieve"}),
    (71.80,  "I · El Vagón Cuatro", {"type": "narrative_animation", "narrativeScene": "t_ch1_bridge_view_window", "cameraShot": "wide", "beatPhase": "mid", "accentText": "El puente iluminado bajo el invierno"}),
    (75.80,  "I · El Vagón Cuatro", {"type": "narrative_animation", "narrativeScene": "t_ch1_clara_invites", "cameraShot": "medium", "beatPhase": "mid", "accentText": "«Siéntate un rato»"}),
    (79.20,  "I · El Vagón Cuatro", {"type": "narrative_animation", "narrativeScene": "t_ch1_tea_kettle_macro", "cameraShot": "closeup", "beatPhase": "mid", "accentText": "Todavía queda té caliente"}),
    (84.88,  "I · El Vagón Cuatro", {"type": "narrative_animation", "narrativeScene": "t_ch1_bruno_hesitates", "cameraShot": "closeup", "beatPhase": "climax", "accentText": "Bruno dudó un segundo"}),
    (90.20,  "I · El Vagón Cuatro", {"type": "narrative_animation", "narrativeScene": "t_ch1_hurried_rumor", "cameraShot": "wide", "beatPhase": "mid", "accentText": "«En el vagón uno hay música»"}),
    (94.60,  "I · El Vagón Cuatro", {"type": "broll_video", "assetId": "pm05_broll_winter_pass"}),
    (99.80,  "I · El Vagón Cuatro", {"type": "narrative_animation", "narrativeScene": "t_ch1_bruno_apologizes", "cameraShot": "medium", "beatPhase": "mid", "accentText": "«Primero quiero llegar adelante»"}),
    (104.83, "I · El Vagón Cuatro", {"type": "narrative_animation", "narrativeScene": "t_ch1_clara_nods_calm", "cameraShot": "medium", "beatPhase": "mid", "accentText": "«Cuando me acomode allá, vuelvo»"}),
    (109.02, "I · El Vagón Cuatro", {"type": "narrative_animation", "narrativeScene": "t_ch1_car4_door_closes", "cameraShot": "wide", "beatPhase": "climax", "accentText": "Y Bruno siguió caminando"}),

    # ---- CAPÍTULO II · LA TRAMPA DEL «CUANDO LLEGUE» (109.02 – 166.65s · 15 cortes) ----
    (111.75, "II · La Trampa del Cuando Llegue", {"type": "motion_graphic_visual", "blueprintPreset": "t_chapter_card", "accentText": "II · La Trampa de Esperar"}),
    (115.60, "II · La Trampa del Cuando Llegue", {"type": "narrative_animation", "narrativeScene": "t_ch2_infinite_aisle", "cameraShot": "wide", "beatPhase": "start", "accentText": "Caminar se volvió costumbre"}),
    (119.79, "II · La Trampa del Cuando Llegue", {"type": "narrative_animation", "narrativeScene": "t_ch2_car3_ignores_snow", "cameraShot": "wide", "beatPhase": "mid", "accentText": "En el vagón tres ni miró afuera"}),
    (123.60, "II · La Trampa del Cuando Llegue", {"type": "narrative_animation", "narrativeScene": "t_ch2_boots_carpet_macro", "cameraShot": "closeup", "beatPhase": "mid", "accentText": "Paso apurado hacia el frente"}),
    (128.40, "II · La Trampa del Cuando Llegue", {"type": "narrative_animation", "narrativeScene": "t_ch2_car2_eyes_on_1", "cameraShot": "medium", "beatPhase": "mid", "accentText": "Ojos fijos en la manilla del uno"}),
    (134.17, "II · La Trampa del Cuando Llegue", {"type": "narrative_animation", "narrativeScene": "t_ch2_waiting_triptych", "cameraShot": "wide", "beatPhase": "mid", "accentText": "Vivimos igual en el tren de los días"}),
    (138.17, "II · La Trampa del Cuando Llegue", {"type": "broll_video", "assetId": "pm05_broll_rail_night"}),
    (142.33, "II · La Trampa del Cuando Llegue", {"type": "narrative_animation", "narrativeScene": "t_ch2_station_clock", "cameraShot": "closeup", "beatPhase": "mid", "accentText": "Minutos que no vuelven"}),
    (145.60, "II · La Trampa del Cuando Llegue", {"type": "kinetic_type", "headline": "SALA DE ESPERA", "background": "boiling_paper"}),
    # MG #1 cinematográfico
    (150.95, "II · La Trampa del Cuando Llegue", {"type": "motion_graphic_visual", "blueprintPreset": "t_mg_expectation_vs_journey", "accentText": "Prisa por llegar vs Viaje vivido"}),
    (154.00, "II · La Trampa del Cuando Llegue", {"type": "narrative_animation", "narrativeScene": "t_ch2_inspector_appears", "cameraShot": "medium", "beatPhase": "start", "accentText": "El Revisor en el pasillo"}),
    (156.80, "II · La Trampa del Cuando Llegue", {"type": "narrative_animation", "narrativeScene": "t_ch2_ticket_punch_macro", "cameraShot": "closeup", "beatPhase": "climax", "accentText": "Le perforó el boleto con calma"}),
    (160.20, "II · La Trampa del Cuando Llegue", {"type": "narrative_animation", "narrativeScene": "t_ch2_inspector_wisdom", "cameraShot": "closeup", "beatPhase": "climax", "accentText": "«Todos los vagones llegan igual»"}),
    (163.00, "II · La Trampa del Cuando Llegue", {"type": "kinetic_type", "headline": "MISMA HORA DE LLEGADA", "background": "boiling_paper"}),
    (166.65, "II · La Trampa del Cuando Llegue", {"type": "narrative_animation", "narrativeScene": "t_ch2_push_car1_door", "cameraShot": "closeup", "beatPhase": "climax", "accentText": "Empujó la puerta del vagón uno"}),

    # ---- CAPÍTULO III · LA ÚLTIMA PUERTA DE HIERRO (166.65 – 221.25s · 12 cortes) ----
    (169.40, "III · La Última Puerta de Hierro", {"type": "motion_graphic_visual", "blueprintPreset": "t_chapter_card", "accentText": "III · La Puerta de Hierro"}),
    (174.80, "III · La Última Puerta de Hierro", {"type": "narrative_animation", "narrativeScene": "t_ch3_car1_silent_luxury", "cameraShot": "wide", "beatPhase": "start", "accentText": "Elegante, pero casi en silencio"}),
    (180.40, "III · La Última Puerta de Hierro", {"type": "narrative_animation", "narrativeScene": "t_ch3_anxious_guests", "cameraShot": "wide", "beatPhase": "mid", "accentText": "Nadie estaba celebrando"}),
    (185.60, "III · La Última Puerta de Hierro", {"type": "narrative_animation", "narrativeScene": "t_ch3_iron_door_looms", "cameraShot": "wide", "beatPhase": "climax", "accentText": "Una puerta de hierro negro al fondo"}),
    (191.36, "III · La Última Puerta de Hierro", {"type": "narrative_animation", "narrativeScene": "t_ch3_nameless_plaque", "cameraShot": "closeup", "beatPhase": "mid", "accentText": "No decía «Primera Clase»"}),
    (195.80, "III · La Última Puerta de Hierro", {"type": "broll_video", "assetId": "pm05_broll_steam_dark"}),
    (201.40, "III · La Última Puerta de Hierro", {"type": "narrative_animation", "narrativeScene": "t_ch3_bruno_walks_tables", "cameraShot": "medium", "beatPhase": "mid", "accentText": "Pensó que ahí estaba el secreto"}),
    (206.80, "III · La Última Puerta de Hierro", {"type": "narrative_animation", "narrativeScene": "t_ch3_memory_vignette", "cameraShot": "wide", "beatPhase": "mid", "accentText": "Las risas dejadas en el vagón cuatro"}),
    (211.60, "III · La Última Puerta de Hierro", {"type": "narrative_animation", "narrativeScene": "t_ch3_bruno_eyes_metal", "cameraShot": "closeup", "beatPhase": "climax", "accentText": "Cada descanso postergado"}),
    (214.20, "III · La Última Puerta de Hierro", {"type": "narrative_animation", "narrativeScene": "t_ch3_deep_breath", "cameraShot": "medium", "beatPhase": "start", "accentText": "Respiró hondo"}),
    # *** SILENCIO TOTAL DE MÚSICA: 214.20 -> 221.25 (manos sobre hierro + pausa 2.4s + iron_door.wav) ***
    (217.90, "III · La Última Puerta de Hierro", {"type": "narrative_animation", "narrativeScene": "t_ch3_hands_on_iron", "cameraShot": "closeup", "beatPhase": "mid", "accentText": "Manos frías sobre el hierro tibio"}),
    (221.25, "III · La Última Puerta de Hierro", {"type": "narrative_animation", "narrativeScene": "t_ch3_iron_door_opens", "cameraShot": "wide", "beatPhase": "climax", "accentText": "Y empujó la puerta"}),

    # ---- CAPÍTULO IV · SOLO CARBÓN Y EL FINAL DE LA VÍA (221.25 – 276.59s · 13 cortes) ----
    (224.00, "IV · Solo Carbón y el Final de la Vía", {"type": "motion_graphic_visual", "blueprintPreset": "t_chapter_card", "accentText": "IV · El Final de la Vía"}),
    (229.00, "IV · Solo Carbón y el Final de la Vía", {"type": "narrative_animation", "narrativeScene": "t_ch4_bruno_shock_doorway", "cameraShot": "medium", "beatPhase": "start", "accentText": "No había ningún banquete secreto"}),
    (233.60, "IV · Solo Carbón y el Final de la Vía", {"type": "narrative_animation", "narrativeScene": "t_ch4_locomotive_furnace", "cameraShot": "wide", "beatPhase": "mid", "accentText": "Solo una caldera rugiendo y carbón"}),
    (237.40, "IV · Solo Carbón y el Final de la Vía", {"type": "broll_video", "assetId": "pm05_broll_furnace_fire"}),
    (241.60, "IV · Solo Carbón y el Final de la Vía", {"type": "narrative_animation", "narrativeScene": "t_ch4_fogonero_smiles", "cameraShot": "closeup", "beatPhase": "mid", "accentText": "El Fogonero levantó la mirada"}),
    (246.20, "IV · Solo Carbón y el Final de la Vía", {"type": "narrative_animation", "narrativeScene": "t_ch4_fogonero_question", "cameraShot": "medium", "beatPhase": "climax", "accentText": "«¿Tú también buscabas la fiesta?»"}),
    (250.58, "IV · Solo Carbón y el Final de la Vía", {"type": "narrative_animation", "narrativeScene": "t_ch4_bruno_front_window", "cameraShot": "medium", "beatPhase": "mid", "accentText": "Miró por la ventanilla frontal"}),
    (254.60, "IV · Solo Carbón y el Final de la Vía", {"type": "narrative_animation", "narrativeScene": "t_ch4_tracks_pale_dawn", "cameraShot": "wide", "beatPhase": "mid", "accentText": "El cielo ya se teñía de azul pálido"}),
    (259.56, "IV · Solo Carbón y el Final de la Vía", {"type": "narrative_animation", "narrativeScene": "t_ch4_terminal_lights", "cameraShot": "wide", "beatPhase": "climax", "accentText": "Las luces de la estación terminal"}),
    (263.40, "IV · Solo Carbón y el Final de la Vía", {"type": "narrative_animation", "narrativeScene": "t_ch4_braking_wheels_sparks", "cameraShot": "closeup", "beatPhase": "climax", "accentText": "El freno metálico chilló"}),
    (268.60, "IV · Solo Carbón y el Final de la Vía", {"type": "narrative_animation", "narrativeScene": "t_ch4_bruno_heartbroken", "cameraShot": "closeup", "beatPhase": "mid", "accentText": "Cruzó todo el invierno mirando puertas"}),
    (272.80, "IV · Solo Carbón y el Final de la Vía", {"type": "broll_video", "assetId": "pm05_broll_dawn_cold"}),
    (276.59, "IV · Solo Carbón y el Final de la Vía", {"type": "kinetic_type", "headline": "SIN SENTARSE JAMÁS", "background": "boiling_paper"}),

    # ---- EPÍLOGO · VOLVER AL ASIENTO (276.59 – 319.72s · 14 cortes + música cálida) ----
    (279.10, "Epílogo · Volver al Asiento", {"type": "motion_graphic_visual", "blueprintPreset": "t_chapter_card", "accentText": "Epílogo · Volver al Asiento"}),
    (282.60, "Epílogo · Volver al Asiento", {"type": "narrative_animation", "narrativeScene": "t_epi_express_slows_dawn", "cameraShot": "wide", "beatPhase": "start", "accentText": "El tren redujo la marcha"}),
    (286.20, "Epílogo · Volver al Asiento", {"type": "narrative_animation", "narrativeScene": "t_epi_walk_back_calm", "cameraShot": "medium", "beatPhase": "mid", "accentText": "Empezó a caminar hacia atrás"}),
    (289.40, "Epílogo · Volver al Asiento", {"type": "narrative_animation", "narrativeScene": "t_epi_pass_windows_back", "cameraShot": "wide", "beatPhase": "mid", "accentText": "Sin apuro, mirando las ventanas"}),
    (292.85, "Epílogo · Volver al Asiento", {"type": "broll_video", "assetId": "pm05_broll_golden_winter"}),
    (296.05, "Epílogo · Volver al Asiento", {"type": "narrative_animation", "narrativeScene": "t_epi_return_car4_clara", "cameraShot": "wide", "beatPhase": "start", "accentText": "Clara seguía junto a la ventana"}),
    (298.80, "Epílogo · Volver al Asiento", {"type": "narrative_animation", "narrativeScene": "t_epi_drop_satchel_floor", "cameraShot": "closeup", "beatPhase": "mid", "accentText": "Dejó su maletín en el suelo"}),
    (301.80, "Epílogo · Volver al Asiento", {"type": "narrative_animation", "narrativeScene": "t_epi_bruno_sits_peace", "cameraShot": "medium", "beatPhase": "mid", "accentText": "Y por fin se sentó"}),
    # MG #2 cinematográfico (Split-Screen 2 tiempos)
    (306.80, "Epílogo · Volver al Asiento", {"type": "motion_graphic_visual", "blueprintPreset": "t_mg_corridor_vs_seat", "accentText": "En el pasillo vs En tu asiento"}),
    (309.60, "Epílogo · Volver al Asiento", {"type": "kinetic_type", "headline": "HABITA TU VIAJE", "background": "boiling_paper"}),
    (312.40, "Epílogo · Volver al Asiento", {"type": "narrative_animation", "narrativeScene": "t_epi_two_mugs_dawn", "cameraShot": "closeup", "beatPhase": "mid", "accentText": "Dos tazas tibias al amanecer"}),
    (314.80, "Epílogo · Volver al Asiento", {"type": "broll_video", "assetId": "pm05_broll_sunrise_open"}),
    (317.20, "Epílogo · Volver al Asiento", {"type": "narrative_animation", "narrativeScene": "t_epi_window_outside_pair", "cameraShot": "medium", "beatPhase": "mid", "accentText": "El paisaje que pasa ahora mismo"}),
    (total_sec, "Epílogo · Volver al Asiento", {"type": "narrative_animation", "narrativeScene": "t_epi_final_train_morning", "cameraShot": "wide", "beatPhase": "climax", "accentText": "Mientras tienes el boleto en la mano"}),

    # ---- OUTRO 7s · BRRUMARIO PANTALLA FINAL ----
    (round(total_sec + 7.0, 2), "Outro · Brrumario", {"type": "motion_graphic_visual", "blueprintPreset": "t_outro_endscreen", "accentText": "Brrumario"}),
]

assert len(TIMELINE_81) == 81, f"Expected 81 cuts, got {len(TIMELINE_81)}"

blocks = []
prev_end = 0.0
seen_svg = set()
seen_broll = set()

for idx, (end_sec, scene_name, spec) in enumerate(TIMELINE_81, start=1):
    assert end_sec > prev_end, f"Non-increasing timestamp at #{idx}: {end_sec} <= {prev_end}"
    dur = end_sec - prev_end
    is_outro = spec.get("blueprintPreset") == "t_outro_endscreen"
    if not is_outro:
        assert dur <= 6.0, f"Cut #{idx} ({spec}) exceeds 6.0s: {dur:.2f}s"
    if spec["type"] == "broll_video":
        assert dur <= 5.0, f"B-roll #{idx} exceeds 5.0s: {dur:.2f}s"
        assert spec["assetId"] not in seen_broll, f"Duplicate B-roll: {spec['assetId']}"
        seen_broll.add(spec["assetId"])
    if spec["type"] == "narrative_animation":
        assert spec["narrativeScene"] not in seen_svg, f"Duplicate SVG: {spec['narrativeScene']}"
        seen_svg.add(spec["narrativeScene"])
    if spec["type"] == "kinetic_type":
        assert dur <= 4.0, f"Kinetic #{idx} exceeds 4.0s: {dur:.2f}s"
        assert len(spec["headline"].split()) <= 4, f"Kinetic > 4 words: {spec['headline']}"

    block = {
        "id": f"b{idx:03d}",
        "scene": scene_name,
        "startSec": round(prev_end, 2),
        "endSec": round(end_sec, 2),
        **spec,
    }
    blocks.append(block)
    prev_end = end_sec

print(f"[pm05-sb] Built {len(blocks)} unique cuts | SVG={len(seen_svg)} | B-roll={len(seen_broll)} | Total={prev_end:.2f}s")

with open(STORYBOARD_PATH, "w", encoding="utf-8") as f:
    json.dump({"episodeId": "pm05-el-vagon-de-adelante", "fps": fps, "blocks": blocks}, f, ensure_ascii=False, indent=2)

# Manifest
manifest = {
    "generatedAt": "2026-12-30T15:15:00-03:00",
    "voiceover": "audio/voiceover.mp3",
    "broll": {bid: f"broll/{bid}.mp4" for bid in BROLL_IDS},
    "music": [
        {"file": "music/pm05/01_pm05_winter_express_piano.mp3", "mood": "winter_express", "credit": "Brrumario Original Synth Piano (CC0)"},
        {"file": "music/pm05/02_pm05_hurried_corridor.mp3", "mood": "hurried_corridor", "credit": "Brrumario Original Synth Strings (CC0)"},
        {"file": "music/pm05/03_pm05_terminal_dawn.mp3", "mood": "terminal_dawn", "credit": "Brrumario Original Minimal Piano (CC0)"},
        {"file": "music/pm05/04_pm05_warm_window.mp3", "mood": "warm_epilogue", "credit": "Blue Dream — Cheel (YouTube Audio Library, CC0)"},
    ],
    "memes": {},
    "pets": {},
    "textures": [f"textures/paper_16x9_0{i}.jpg" for i in range(1, 6)],
}
with open(MANIFEST_PATH, "w", encoding="utf-8") as f:
    json.dump(manifest, f, ensure_ascii=False, indent=2)

# Episode config con CORTE TOTAL DE MÚSICA en [214.00s .. 221.40s] y música cálida SOLO en Epílogo + Outro!
final_sec = round(total_sec + 7.0, 2)
ep_config = {
    "episodeId": "pm05-el-vagon-de-adelante",
    "channel": "parabolas_modernas",
    "channelName": "Brrumario",
    "durationSec": final_sec,
    "defaultOutfitColor": "#1E3A34",
    "actTransitions": [41.48, 109.02, 166.65, 221.25, 276.59],
    "musicSegments": [
        {"file": "music/pm05/01_pm05_winter_express_piano.mp3", "startSec": 0.0,    "endSec": 109.02, "volume": 0.14},
        {"file": "music/pm05/02_pm05_hurried_corridor.mp3",     "startSec": 109.02, "endSec": 214.00, "volume": 0.14},
        # SILENCIO ABSOLUTO DE MÚSICA 214.00 -> 221.40 (manos sobre hierro + pausa 2.4s + iron_door.wav)
        {"file": "music/pm05/03_pm05_terminal_dawn.mp3",        "startSec": 221.40, "endSec": 276.59, "volume": 0.13},
        {"file": "music/pm05/04_pm05_warm_window.mp3",          "startSec": 276.59, "endSec": final_sec, "volume": 0.15},
    ],
    "credits": [
        "Narración: Gemini 3.8 Flash Lite TTS (Charon · es-CL)",
        "B-roll invernal/nocturno: Mixkit Free Stock Video License (CC0)",
        "Música Prólogo–Cap IV: Brrumario Original Procedural Score (CC0, 100% libre de Content ID)",
        "Música Epílogo + Outro: Blue Dream — Cheel (YouTube Audio Library)",
        "SFX ferroviarios: Brrumario Procedural SFX (CC0)",
    ],
}
with open(EP_CONFIG_PATH, "w", encoding="utf-8") as f:
    json.dump(ep_config, f, ensure_ascii=False, indent=2)

with open(CREDITS_PATH, "w", encoding="utf-8") as f:
    f.write("CRÉDITOS · BRRUMARIO — pm05: La Parábola del Vagón de Adelante\n")
    f.write("=" * 64 + "\n")
    for line in ep_config["credits"]:
        f.write(f"- {line}\n")

print("[pm05-sb] Wrote storyboard.json, assets-manifest.json, episode-config.json, out/credits.txt!")
