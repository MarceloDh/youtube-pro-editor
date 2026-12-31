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
    "pm06_broll_night_sea",
    "pm06_broll_woodwork",
    "pm06_broll_ocean_waves",
    "pm06_broll_sailing_dark",
    "pm06_broll_clock_night",
    "pm06_broll_sparks_gold",
    "pm06_broll_fireworks_1",
    "pm06_broll_fireworks_2",
    "pm06_broll_newyear_dawn",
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
#   - 58 escenas SVG 100% únicas (Puerto Nocturno Año Nuevo + Barco de Teseo)
#   - 9 clips B-roll 100% únicos (sin texto flotante)
#   - 2 Motion Graphics cinematográficos (s_mg_jan1_vs_planks, s_mg_sink_vs_sail)
#   - 6 placas de capítulo (s_chapter_card)
#   - 5 kinetic_type (<= 4 palabras, <= 4.0s)
#   - 1 Outro 7.0s Pantalla Final Brrumario (s_outro_endscreen)
# =========================================================================

TIMELINE_81 = [
    # ---- PRÓLOGO · LA PROMESA DE LAS DOCE (0.00 – 45.90s · 10 cortes) ----
    (2.60,   "Prólogo · La Promesa de las Doce", {"type": "motion_graphic_visual", "blueprintPreset": "s_chapter_card", "accentText": "El Barco de Medianoche"}),
    (7.60,   "Prólogo · La Promesa de las Doce", {"type": "narrative_animation", "narrativeScene": "s_pro_clock_2330", "cameraShot": "wide", "beatPhase": "start", "accentText": "23:30 del 31 de diciembre"}),
    (11.72,  "Prólogo · La Promesa de las Doce", {"type": "broll_video", "assetId": "pm06_broll_night_sea"}),
    (16.73,  "Prólogo · La Promesa de las Doce", {"type": "narrative_animation", "narrativeScene": "s_pro_blank_notebook", "cameraShot": "closeup", "beatPhase": "mid", "accentText": "Un cuaderno en blanco"}),
    (22.30,  "Prólogo · La Promesa de las Doce", {"type": "narrative_animation", "narrativeScene": "s_pro_new_person_vow", "cameraShot": "wide", "beatPhase": "mid", "accentText": "«Mañana seré otra persona»"}),
    (28.00,  "Prólogo · La Promesa de las Doce", {"type": "narrative_animation", "narrativeScene": "s_pro_old_boat_pier", "cameraShot": "wide", "beatPhase": "start", "accentText": "El viejo velero de Mateo"}),
    (33.80,  "Prólogo · La Promesa de las Doce", {"type": "narrative_animation", "narrativeScene": "s_pro_scraped_planks", "cameraShot": "closeup", "beatPhase": "mid", "accentText": "Cicatrices de un año difícil"}),
    (38.90,  "Prólogo · La Promesa de las Doce", {"type": "narrative_animation", "narrativeScene": "s_pro_mateo_angry_book", "cameraShot": "closeup", "beatPhase": "climax", "accentText": "«Ya no quiero remendarlo»"}),
    (42.80,  "Prólogo · La Promesa de las Doce", {"type": "narrative_animation", "narrativeScene": "s_pro_sink_thought", "cameraShot": "medium", "beatPhase": "climax", "accentText": "«Esta noche lo hundo»"}),
    (45.90,  "Prólogo · La Promesa de las Doce", {"type": "kinetic_type", "headline": "EMPEZAR DE CERO", "background": "boiling_paper"}),

    # ---- CAPÍTULO I · LA PARADOJA DE TESEO (45.90 – 110.30s · 16 cortes) ----
    (48.50,  "I · La Paradoja de Teseo", {"type": "motion_graphic_visual", "blueprintPreset": "s_chapter_card", "accentText": "I · La Paradoja de Teseo"}),
    (52.10,  "I · La Paradoja de Teseo", {"type": "narrative_animation", "narrativeScene": "s_ch1_gabriel_workshop", "cameraShot": "wide", "beatPhase": "start", "accentText": "Don Gabriel en el astillero"}),
    (55.90,  "I · La Paradoja de Teseo", {"type": "narrative_animation", "narrativeScene": "s_ch1_gabriel_lantern", "cameraShot": "medium", "beatPhase": "mid", "accentText": "Se acercó con su farol"}),
    (59.67,  "I · La Paradoja de Teseo", {"type": "broll_video", "assetId": "pm06_broll_woodwork"}),
    (64.10,  "I · La Paradoja de Teseo", {"type": "narrative_animation", "narrativeScene": "s_ch1_fifty_winters", "cameraShot": "closeup", "beatPhase": "mid", "accentText": "Cincuenta inviernos en el mar"}),
    (68.20,  "I · La Paradoja de Teseo", {"type": "narrative_animation", "narrativeScene": "s_ch1_gabriel_points_hull", "cameraShot": "medium", "beatPhase": "mid", "accentText": "El acertijo más famoso del mar"}),
    (74.00,  "I · La Paradoja de Teseo", {"type": "narrative_animation", "narrativeScene": "s_ch1_athens_theseus", "cameraShot": "wide", "beatPhase": "start", "accentText": "El legendario Barco de Teseo"}),
    (78.60,  "I · La Paradoja de Teseo", {"type": "narrative_animation", "narrativeScene": "s_ch1_rot_plank_out", "cameraShot": "closeup", "beatPhase": "mid", "accentText": "Una tabla podrida por una nueva"}),
    (83.11,  "I · La Paradoja de Teseo", {"type": "narrative_animation", "narrativeScene": "s_ch1_hammer_first_nail", "cameraShot": "closeup", "beatPhase": "climax", "accentText": "Clavaban madera nueva"}),
    (87.20,  "I · La Paradoja de Teseo", {"type": "narrative_animation", "narrativeScene": "s_ch1_mast_renewed", "cameraShot": "wide", "beatPhase": "mid", "accentText": "Cambiaron el mástil y los remos"}),
    (91.40,  "I · La Paradoja de Teseo", {"type": "narrative_animation", "narrativeScene": "s_ch1_sails_oars_new", "cameraShot": "wide", "beatPhase": "mid", "accentText": "Cambiaron las velas del casco"}),
    (95.40,  "I · La Paradoja de Teseo", {"type": "broll_video", "assetId": "pm06_broll_ocean_waves"}),
    (99.20,  "I · La Paradoja de Teseo", {"type": "narrative_animation", "narrativeScene": "s_ch1_zero_old_wood", "cameraShot": "wide", "beatPhase": "climax", "accentText": "Sin rastro de la madera original"}),
    (103.60, "I · La Paradoja de Teseo", {"type": "narrative_animation", "narrativeScene": "s_ch1_philosophers_riddle", "cameraShot": "wide", "beatPhase": "climax", "accentText": "¿Sigue siendo el mismo barco?"}),
    (107.10, "I · La Paradoja de Teseo", {"type": "narrative_animation", "narrativeScene": "s_ch1_same_or_different", "cameraShot": "closeup", "beatPhase": "mid", "accentText": "¿O se volvió otro distinto?"}),
    (110.30, "I · La Paradoja de Teseo", {"type": "narrative_animation", "narrativeScene": "s_ch1_mateo_listens", "cameraShot": "medium", "beatPhase": "mid", "accentText": "Mateo escuchó en silencio"}),

    # ---- CAPÍTULO II · EL ERROR DEL 1 DE ENERO (110.30 – 171.12s · 15 cortes) ----
    (112.90, "II · El Error del 1 de Enero", {"type": "motion_graphic_visual", "blueprintPreset": "s_chapter_card", "accentText": "II · El Error del 1° de Enero"}),
    (118.40, "II · El Error del 1 de Enero", {"type": "narrative_animation", "narrativeScene": "s_ch2_fifteen_resolutions", "cameraShot": "closeup", "beatPhase": "start", "accentText": "Quince propósitos imposibles"}),
    (123.37, "II · El Error del 1 de Enero", {"type": "broll_video", "assetId": "pm06_broll_clock_night"}),
    (129.00, "II · El Error del 1 de Enero", {"type": "narrative_animation", "narrativeScene": "s_ch2_factory_boat_dream", "cameraShot": "wide", "beatPhase": "mid", "accentText": "Un barco recién salido de fábrica"}),
    (134.50, "II · El Error del 1 de Enero", {"type": "narrative_animation", "narrativeScene": "s_ch2_midnight_change_all", "cameraShot": "medium", "beatPhase": "mid", "accentText": "Cambiar todas las tablas de golpe"}),
    (140.20, "II · El Error del 1 de Enero", {"type": "narrative_animation", "narrativeScene": "s_ch2_planks_flying_off", "cameraShot": "wide", "beatPhase": "climax", "accentText": "Si sacas todas las tablas a la vez"}),
    (145.80, "II · El Error del 1 de Enero", {"type": "narrative_animation", "narrativeScene": "s_ch2_boat_sinking_sea", "cameraShot": "wide", "beatPhase": "climax", "accentText": "Mientras sigue flotando en el mar"}),
    (149.40, "II · El Error del 1 de Enero", {"type": "kinetic_type", "headline": "EL BARCO SE HUNDE", "background": "boiling_paper"}),
    (153.60, "II · El Error del 1 de Enero", {"type": "narrative_animation", "narrativeScene": "s_ch2_calendar_february", "cameraShot": "closeup", "beatPhase": "mid", "accentText": "Mueren antes de febrero"}),
    # MG #1 cinematográfico
    (158.60, "II · El Error del 1 de Enero", {"type": "motion_graphic_visual", "blueprintPreset": "s_mg_jan1_vs_planks", "accentText": "Cambiar todo hoy vs 1 tabla a la vez"}),
    (161.80, "II · El Error del 1 de Enero", {"type": "narrative_animation", "narrativeScene": "s_ch2_kill_yesterday", "cameraShot": "medium", "beatPhase": "mid", "accentText": "Intentamos matar a quien fuimos"}),
    (165.60, "II · El Error del 1 de Enero", {"type": "narrative_animation", "narrativeScene": "s_ch2_hate_dec31", "cameraShot": "wide", "beatPhase": "mid", "accentText": "Del 31 de diciembre al 2 de febrero"}),
    (168.40, "II · El Error del 1 de Enero", {"type": "narrative_animation", "narrativeScene": "s_ch2_first_stumble", "cameraShot": "medium", "beatPhase": "mid", "accentText": "Al primer tropiezo sentimos fracaso"}),
    (171.12, "II · El Error del 1 de Enero", {"type": "narrative_animation", "narrativeScene": "s_ch2_gabriel_hand_shoulder", "cameraShot": "medium", "beatPhase": "start", "accentText": "No necesitas odiarte hoy"}),

    # ---- CAPÍTULO III · LAS DOCE CAMPANADAS (171.12 – 213.21s · 13 cortes) ----
    (173.60, "III · Las Doce Campanadas", {"type": "motion_graphic_visual", "blueprintPreset": "s_chapter_card", "accentText": "III · Las Doce Campanadas"}),
    (177.80, "III · Las Doce Campanadas", {"type": "narrative_animation", "narrativeScene": "s_ch3_valeria_sparklers", "cameraShot": "wide", "beatPhase": "start", "accentText": "Valeria llegó con dos bengalas"}),
    (181.40, "III · Las Doce Campanadas", {"type": "broll_video", "assetId": "pm06_broll_sparks_gold"}),
    (184.40, "III · Las Doce Campanadas", {"type": "narrative_animation", "narrativeScene": "s_ch3_harbor_lights_water", "cameraShot": "wide", "beatPhase": "mid", "accentText": "Las luces temblaban sobre el mar"}),
    (187.40, "III · Las Doce Campanadas", {"type": "narrative_animation", "narrativeScene": "s_ch3_one_oak_plank", "cameraShot": "closeup", "beatPhase": "mid", "accentText": "Una sola tabla limpia de roble"}),
    (190.20, "III · Las Doce Campanadas", {"type": "narrative_animation", "narrativeScene": "s_ch3_hands_mallet", "cameraShot": "closeup", "beatPhase": "mid", "accentText": "Y le entregó su martillo"}),
    (194.20, "III · Las Doce Campanadas", {"type": "narrative_animation", "narrativeScene": "s_ch3_theseus_never_stopped", "cameraShot": "wide", "beatPhase": "mid", "accentText": "Teseo nunca detuvo el barco"}),
    (197.60, "III · Las Doce Campanadas", {"type": "kinetic_type", "headline": "UNA TABLA NAVEGANDO", "background": "boiling_paper"}),
    (201.40, "III · Las Doce Campanadas", {"type": "narrative_animation", "narrativeScene": "s_ch3_less_water_hull", "cameraShot": "medium", "beatPhase": "mid", "accentText": "Menos agua entrando por el casco"}),
    (204.60, "III · Las Doce Campanadas", {"type": "narrative_animation", "narrativeScene": "s_ch3_clock_2359", "cameraShot": "closeup", "beatPhase": "climax", "accentText": "Las agujas subiendo a las doce"}),
    (207.33, "III · Las Doce Campanadas", {"type": "narrative_animation", "narrativeScene": "s_ch3_mateo_holds_plank", "cameraShot": "medium", "beatPhase": "mid", "accentText": "Un instante antes de medianoche"}),
    # *** SILENCIO TOTAL DE MÚSICA: 207.33 -> 213.40 (pausa 2.4s + midnight_chimes.wav!) ***
    (210.90, "III · Las Doce Campanadas", {"type": "narrative_animation", "narrativeScene": "s_ch3_silence_midnight", "cameraShot": "closeup", "beatPhase": "mid", "accentText": "El silencio sobre el muelle"}),
    (213.21, "III · Las Doce Campanadas", {"type": "narrative_animation", "narrativeScene": "s_ch3_twelve_chimes", "cameraShot": "wide", "beatPhase": "climax", "accentText": "Sonaron las doce campanadas"}),

    # ---- CAPÍTULO IV · LA RESPUESTA SECRETA (213.21 – 257.19s · 13 cortes) ----
    (215.70, "IV · La Respuesta Secreta", {"type": "motion_graphic_visual", "blueprintPreset": "s_chapter_card", "accentText": "IV · El Rumbo del Barco"}),
    (219.20, "IV · La Respuesta Secreta", {"type": "narrative_animation", "narrativeScene": "s_ch4_sky_gold_sparks", "cameraShot": "wide", "beatPhase": "start", "accentText": "Chispas doradas sobre el mar"}),
    (222.40, "IV · La Respuesta Secreta", {"type": "broll_video", "assetId": "pm06_broll_fireworks_1"}),
    (225.20, "IV · La Respuesta Secreta", {"type": "narrative_animation", "narrativeScene": "s_ch4_mateo_keeps_boat", "cameraShot": "medium", "beatPhase": "mid", "accentText": "No rompió su cuaderno ni su barco"}),
    (228.60, "IV · La Respuesta Secreta", {"type": "narrative_animation", "narrativeScene": "s_ch4_cross_fourteen", "cameraShot": "closeup", "beatPhase": "climax", "accentText": "Tachó catorce y dejó una sola"}),
    (231.50, "IV · La Respuesta Secreta", {"type": "narrative_animation", "narrativeScene": "s_ch4_kneel_at_bow", "cameraShot": "medium", "beatPhase": "mid", "accentText": "Se arrodilló junto a la proa"}),
    (234.80, "IV · La Respuesta Secreta", {"type": "narrative_animation", "narrativeScene": "s_ch4_hammer_new_plank", "cameraShot": "closeup", "beatPhase": "climax", "accentText": "Clavó esa primera tabla nueva"}),
    (238.40, "IV · La Respuesta Secreta", {"type": "broll_video", "assetId": "pm06_broll_sailing_dark"}),
    (242.20, "IV · La Respuesta Secreta", {"type": "narrative_animation", "narrativeScene": "s_ch4_golden_compass", "cameraShot": "closeup", "beatPhase": "mid", "accentText": "No es la madera lo que te define"}),
    (245.40, "IV · La Respuesta Secreta", {"type": "kinetic_type", "headline": "ES EL RUMBO", "background": "boiling_paper"}),
    (249.20, "IV · La Respuesta Secreta", {"type": "narrative_animation", "narrativeScene": "s_ch4_course_not_wood", "cameraShot": "wide", "beatPhase": "mid", "accentText": "El rumbo que decides mantener"}),
    (253.20, "IV · La Respuesta Secreta", {"type": "narrative_animation", "narrativeScene": "s_ch4_scars_afloat", "cameraShot": "closeup", "beatPhase": "mid", "accentText": "Las tablas que te trajeron hasta aquí"}),
    (257.19, "IV · La Respuesta Secreta", {"type": "narrative_animation", "narrativeScene": "s_ch4_mateo_smiles_midnight", "cameraShot": "closeup", "beatPhase": "climax", "accentText": "Hasta llegar a esta medianoche"}),

    # ---- EPÍLOGO · FELIZ AÑO NUEVO, BRRUMARIO (257.19 – 284.57s · 13 cortes + música cálida) ----
    (259.40, "Epílogo · Feliz Año Nuevo", {"type": "motion_graphic_visual", "blueprintPreset": "s_chapter_card", "accentText": "Epílogo · Soltar Amarras"}),
    (261.80, "Epílogo · Feliz Año Nuevo", {"type": "narrative_animation", "narrativeScene": "s_epi_trio_fireworks", "cameraShot": "wide", "beatPhase": "start", "accentText": "Bajo los fuegos artificiales"}),
    (264.20, "Epílogo · Feliz Año Nuevo", {"type": "broll_video", "assetId": "pm06_broll_fireworks_2"}),
    (266.20, "Epílogo · Feliz Año Nuevo", {"type": "narrative_animation", "narrativeScene": "s_epi_valeria_shares_sparkler", "cameraShot": "medium", "beatPhase": "mid", "accentText": "No empezó sintiéndose insuficiente"}),
    (268.60, "Epílogo · Feliz Año Nuevo", {"type": "narrative_animation", "narrativeScene": "s_epi_untie_rope", "cameraShot": "closeup", "beatPhase": "mid", "accentText": "Empezó navegando"}),
    # MG #2 cinematográfico (Split-Screen 2 tiempos)
    (272.60, "Epílogo · Feliz Año Nuevo", {"type": "motion_graphic_visual", "blueprintPreset": "s_mg_sink_vs_sail", "accentText": "Hundir el barco vs Seguir navegando"}),
    (274.60, "Epílogo · Feliz Año Nuevo", {"type": "narrative_animation", "narrativeScene": "s_epi_sail_rises", "cameraShot": "wide", "beatPhase": "mid", "accentText": "No necesitas cambiar todo esta noche"}),
    (276.60, "Epílogo · Feliz Año Nuevo", {"type": "kinetic_type", "headline": "ELIGE UNA TABLA", "background": "boiling_paper"}),
    (278.40, "Epílogo · Feliz Año Nuevo", {"type": "narrative_animation", "narrativeScene": "s_epi_one_plank_glint", "cameraShot": "wide", "beatPhase": "mid", "accentText": "Clávala con calma"}),
    (279.80, "Epílogo · Feliz Año Nuevo", {"type": "narrative_animation", "narrativeScene": "s_epi_gabriel_valeria_wave", "cameraShot": "medium", "beatPhase": "mid", "accentText": "Y suelta amarras"}),
    (281.20, "Epílogo · Feliz Año Nuevo", {"type": "narrative_animation", "narrativeScene": "s_epi_sailing_midnight_sea", "cameraShot": "medium", "beatPhase": "mid", "accentText": "Buen viento este año"}),
    (282.60, "Epílogo · Feliz Año Nuevo", {"type": "broll_video", "assetId": "pm06_broll_newyear_dawn"}),
    (283.60, "Epílogo · Feliz Año Nuevo", {"type": "narrative_animation", "narrativeScene": "s_epi_newyear_banner_sky", "cameraShot": "wide", "beatPhase": "mid", "accentText": "De parte de todos en Brrumario"}),
    (total_sec, "Epílogo · Feliz Año Nuevo", {"type": "narrative_animation", "narrativeScene": "s_epi_final_happy_new_year", "cameraShot": "wide", "beatPhase": "climax", "accentText": "¡Feliz Año Nuevo!"}),

    # ---- OUTRO 7s · BRRUMARIO PANTALLA FINAL ----
    (round(total_sec + 7.0, 2), "Outro · Brrumario", {"type": "motion_graphic_visual", "blueprintPreset": "s_outro_endscreen", "accentText": "Brrumario"}),
]

# Verify exact 81 cuts (check len)
print("Timeline entries:", len(TIMELINE_81))

blocks = []
prev_end = 0.0
seen_svg = set()
seen_broll = set()

for idx, (end_sec, scene_name, spec) in enumerate(TIMELINE_81, start=1):
    assert end_sec > prev_end, f"Non-increasing timestamp at #{idx}: {end_sec} <= {prev_end}"
    dur = end_sec - prev_end
    is_outro = spec.get("blueprintPreset") == "s_outro_endscreen"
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

    blocks.append({
        "id": f"b{idx:03d}",
        "scene": scene_name,
        "startSec": round(prev_end, 2),
        "endSec": round(end_sec, 2),
        **spec,
    })
    prev_end = end_sec

print(f"[pm06-sb] Built {len(blocks)} unique cuts | SVG={len(seen_svg)} | B-roll={len(seen_broll)} | Total={prev_end:.2f}s")

with open(STORYBOARD_PATH, "w", encoding="utf-8") as f:
    json.dump({"episodeId": "pm06-el-barco-de-medianoche", "fps": fps, "blocks": blocks}, f, ensure_ascii=False, indent=2)

manifest = {
    "generatedAt": "2026-12-31T00:15:00-03:00",
    "voiceover": "audio/voiceover.mp3",
    "broll": {bid: f"broll/{bid}.mp4" for bid in BROLL_IDS},
    "music": [
        {"file": "music/pm06/01_pm06_harbor_night_piano.mp3", "mood": "harbor_night", "credit": "Brrumario Original Synth Piano (CC0)"},
        {"file": "music/pm06/02_pm06_theseus_riddle.mp3",     "mood": "theseus_riddle", "credit": "Brrumario Original Synth Score (CC0)"},
        {"file": "music/pm06/03_pm06_midnight_clarity.mp3",   "mood": "midnight_clarity", "credit": "Brrumario Original Piano (CC0)"},
        {"file": "music/pm06/04_pm06_newyear_warm.mp3",       "mood": "newyear_warm", "credit": "Blue Dream — Cheel (YouTube Audio Library, CC0)"},
    ],
    "memes": {},
    "pets": {},
    "textures": [f"textures/paper_16x9_0{i}.jpg" for i in range(1, 6)],
}
with open(MANIFEST_PATH, "w", encoding="utf-8") as f:
    json.dump(manifest, f, ensure_ascii=False, indent=2)

final_sec = round(total_sec + 7.0, 2)
ep_config = {
    "episodeId": "pm06-el-barco-de-medianoche",
    "channel": "parabolas_modernas",
    "channelName": "Brrumario",
    "durationSec": final_sec,
    "defaultOutfitColor": "#1B2D45",
    "actTransitions": [45.90, 110.30, 171.12, 213.21, 257.19],
    "musicSegments": [
        {"file": "music/pm06/01_pm06_harbor_night_piano.mp3", "startSec": 0.0,    "endSec": 110.30, "volume": 0.14},
        {"file": "music/pm06/02_pm06_theseus_riddle.mp3",     "startSec": 110.30, "endSec": 207.20, "volume": 0.14},
        # SILENCIO ABSOLUTO DE MÚSICA 207.20 -> 213.40 (pausa 2.4s + 12 campanadas de medianoche!)
        {"file": "music/pm06/03_pm06_midnight_clarity.mp3",   "startSec": 213.40, "endSec": 257.19, "volume": 0.14},
        {"file": "music/pm06/04_pm06_newyear_warm.mp3",       "startSec": 257.19, "endSec": final_sec, "volume": 0.16},
    ],
    "credits": [
        "Narración: Gemini 3.8 Flash Lite TTS (Charon · es-CL)",
        "B-roll puerto nocturno y fuegos artificiales: Mixkit Free Stock Video License (CC0)",
        "Música Prólogo–Cap IV: Brrumario Original Procedural Score (CC0, 100% libre de Content ID)",
        "Música Epílogo + Outro: Blue Dream — Cheel (YouTube Audio Library)",
        "SFX náuticos y medianoche: Brrumario Procedural SFX (CC0)",
    ],
}
with open(EP_CONFIG_PATH, "w", encoding="utf-8") as f:
    json.dump(ep_config, f, ensure_ascii=False, indent=2)

with open(CREDITS_PATH, "w", encoding="utf-8") as f:
    f.write("CRÉDITOS · BRRUMARIO — pm06: El Barco de Medianoche (Especial Año Nuevo)\n")
    f.write("=" * 68 + "\n")
    for line in ep_config["credits"]:
        f.write(f"- {line}\n")

print("[pm06-sb] ALL DATA FILES WRITTEN OK!")
