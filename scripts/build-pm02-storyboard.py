import json
import os
import re

ROOT = r"c:\Users\pinoc\Desktop\Vídeos YT"
BROLL_DIR = os.path.join(ROOT, "public", "broll")
MANIFEST_PATH = os.path.join(ROOT, "src", "data", "assets-manifest.json")
TRANSCRIPT_PATH = os.path.join(ROOT, "src", "data", "transcript.json")
STORYBOARD_PATH = os.path.join(ROOT, "src", "data", "storyboard.json")
EP_CONFIG_PATH = os.path.join(ROOT, "src", "data", "episode-config.json")
CREDITS_PATH = os.path.join(ROOT, "out", "credits.txt")

# 14 clips 100% verificados visualmente (10 nocturnos/fuego + 4 amanecer SOLO >= 09:18 / 558s)
VERIFIED_BROLL = [
    "pm02_night_woods",
    "pm02_moon_sky",
    "pm02_dark_stars",
    "pm02_dark_stars_2",
    "pm02_dark_shadow",
    "pm02_dark_sparks",
    "pm02_candle_dark",
    "pm02_match_flame",
    "pm02_dark_campfire_3",
    "pm02_candle_dark_2",
    # Amanecer dorado — ESTRICTAMENTE >= 558.0s (09:18+) en Epílogo:
    "pm02_sunrise_woods_2",
    "pm02_sunlight_trees_3",
    "pm02_sunrise_woods_3",
    "pm02_sunrise_woods",
]

for cid in VERIFIED_BROLL:
    p = os.path.join(BROLL_DIR, f"{cid}.mp4")
    assert os.path.exists(p), f"Falta clip verificado: {p}"

with open(TRANSCRIPT_PATH, "r", encoding="utf-8") as f:
    tr = json.load(f)
total_sec = float(tr["durationSec"])
fps = 30

# =========================================================================
# TIMELINE 1-A-1 ANCLADO A LOS TIMESTAMPS EXACTOS DE src/data/transcript.json
# - Cero sufijos numerados (· 11, · 26, etc.)
# - Máximo 2 usos por escena SVG en todo el video y NUNCA 2 veces en el mismo capítulo
# - Cero B-roll reciclado, cero texto/badge en B-roll, amanecer SOLO >= 558.0s
# - 3 Motion Graphics cinematográficos aprobados intactos:
#     * silence_vs_trust_curve (~01:26-01:30)
#     * dark_forest_matrix (~04:20-04:25)
#     * armor_cost_split (~04:51-04:57)
# =========================================================================

# Formato de cada entrada: (end_sec, chapter, payload_dict)
# El start_sec de cada bloque es el end_sec del bloque anterior (empezando en 0.00)
RAW_TIMELINE = [
    # ------------------------------------------------------------------
    # PRÓLOGO · EL BOSQUE OSCURO (0.00 – 56.94s)
    # ------------------------------------------------------------------
    (3.30,  "Prólogo · El Bosque Oscuro", {"type": "motion_graphic_visual", "blueprintPreset": "dark_forest_chapter_card", "accentText": "La Parábola del Bosque Oscuro"}),
    (6.58,  "Prólogo · El Bosque Oscuro", {"type": "narrative_animation", "narrativeScene": "df_pro_dark_hands", "cameraShot": "closeup", "beatPhase": "start", "accentText": "Ni tu propia mano"}),
    (11.05, "Prólogo · El Bosque Oscuro", {"type": "narrative_animation", "narrativeScene": "df_pro_pocket_lantern", "cameraShot": "medium", "beatPhase": "mid", "accentText": "Un farol apagado"}),
    (15.54, "Prólogo · El Bosque Oscuro", {"type": "broll_video", "assetId": "pm02_night_woods"}),
    (19.05, "Prólogo · El Bosque Oscuro", {"type": "narrative_animation", "narrativeScene": "df_branch_snap_freeze", "cameraShot": "closeup", "beatPhase": "climax", "accentText": "Un crujido seco"}),
    (23.82, "Prólogo · El Bosque Oscuro", {"type": "narrative_animation", "narrativeScene": "df_pro_someone_there", "cameraShot": "wide", "beatPhase": "mid", "accentText": "Alguien más está ahí"}),
    (28.95, "Prólogo · El Bosque Oscuro", {"type": "narrative_animation", "narrativeScene": "df_pro_two_choices", "cameraShot": "medium", "beatPhase": "start", "accentText": "Dos opciones"}),
    (33.43, "Prólogo · El Bosque Oscuro", {"type": "narrative_animation", "narrativeScene": "df_pro_hold_breath", "cameraShot": "closeup", "beatPhase": "mid", "accentText": "Contener la respiración"}),
    (36.97, "Prólogo · El Bosque Oscuro", {"type": "kinetic_type", "headline": "¿LUZ O SILENCIO?", "background": "boiling_paper"}),
    (41.40, "Prólogo · El Bosque Oscuro", {"type": "broll_video", "assetId": "pm02_moon_sky"}),
    (46.20, "Prólogo · El Bosque Oscuro", {"type": "narrative_animation", "narrativeScene": "df_pro_crowd_alone", "cameraShot": "wide", "beatPhase": "mid", "accentText": "Rodeados pero solos"}),
    (50.80, "Prólogo · El Bosque Oscuro", {"type": "narrative_animation", "narrativeScene": "df_night_forest_entry", "cameraShot": "wide", "beatPhase": "start", "accentText": "Soledad silenciosa"}),
    (53.71, "Prólogo · El Bosque Oscuro", {"type": "kinetic_type", "headline": "EL BOSQUE OSCURO", "background": "boiling_paper"}),
    (56.94, "Prólogo · El Bosque Oscuro", {"type": "narrative_animation", "narrativeScene": "df_pro_title_moon", "cameraShot": "wide", "beatPhase": "climax", "accentText": "Cruzar antes del alba"}),

    # ------------------------------------------------------------------
    # CAPÍTULO I · LA REGLA DEL BOSQUE (56.94 – 146.82s)
    # ------------------------------------------------------------------
    (60.20,  "I · La Regla del Bosque", {"type": "motion_graphic_visual", "blueprintPreset": "dark_forest_chapter_card", "accentText": "I · La Regla del Bosque"}),
    (64.80,  "I · La Regla del Bosque", {"type": "narrative_animation", "narrativeScene": "df_night_forest_entry", "cameraShot": "medium", "beatPhase": "mid", "accentText": "Elías inicia el viaje"}),
    (69.80,  "I · La Regla del Bosque", {"type": "narrative_animation", "narrativeScene": "df_elders_rule_silhouettes", "cameraShot": "wide", "beatPhase": "start", "accentText": "La advertencia anciana"}),
    (73.20,  "I · La Regla del Bosque", {"type": "kinetic_type", "headline": "EL QUE HABLA PIERDE", "background": "boiling_paper"}),
    (77.80,  "I · La Regla del Bosque", {"type": "narrative_animation", "narrativeScene": "df_ch1_light_exposes", "cameraShot": "wide", "beatPhase": "mid", "accentText": "La luz te delata"}),
    (82.00,  "I · La Regla del Bosque", {"type": "broll_video", "assetId": "pm02_dark_stars"}),
    (85.70,  "I · La Regla del Bosque", {"type": "narrative_animation", "narrativeScene": "df_ch1_voice_echo", "cameraShot": "medium", "beatPhase": "climax", "accentText": "Revelar tu posición"}),
    # 01:26 - 01:30 -> MG APROBADO #1: Curva "Silencio vs Soledad" (INTACTO)
    (90.30,  "I · La Regla del Bosque", {"type": "motion_graphic_visual", "blueprintPreset": "silence_vs_trust_curve", "accentText": "Silencio vs Soledad"}),
    (93.80,  "I · La Regla del Bosque", {"type": "kinetic_type", "headline": "SIN DEJAR HUELLA", "background": "boiling_paper"}),
    # 01:33 - 01:44 -> Abrigo verde musgo hasta el cuello, hebilla de mochila y farol apagado en la cadera
    (99.20,  "I · La Regla del Bosque", {"type": "narrative_animation", "narrativeScene": "df_ch1_coat_buckle", "cameraShot": "closeup", "beatPhase": "start", "accentText": "Abrigo y hebilla firmes"}),
    (104.66, "I · La Regla del Bosque", {"type": "narrative_animation", "narrativeScene": "df_ch1_hip_lantern", "cameraShot": "closeup", "beatPhase": "mid", "accentText": "Farol apagado en la cadera"}),
    (108.40, "I · La Regla del Bosque", {"type": "narrative_animation", "narrativeScene": "df_ch1_soft_boots_leaves", "cameraShot": "closeup", "beatPhase": "start", "accentText": "Pisar sin hacer ruido"}),
    # 01:48 - 01:55 -> Viento movía una copa o un búho cruzaba el cielo; Elías pegado a un tronco
    (113.00, "I · La Regla del Bosque", {"type": "narrative_animation", "narrativeScene": "df_ch1_wind_owl_canopy", "cameraShot": "wide", "beatPhase": "mid", "accentText": "Búho entre las copas"}),
    (117.60, "I · La Regla del Bosque", {"type": "narrative_animation", "narrativeScene": "df_hiding_behind_trunk", "cameraShot": "medium", "beatPhase": "mid", "accentText": "Pegado al tronco"}),
    (121.24, "I · La Regla del Bosque", {"type": "kinetic_type", "headline": "NADIE LO HERÍA", "background": "boiling_paper"}),
    (126.53, "I · La Regla del Bosque", {"type": "narrative_animation", "narrativeScene": "df_pro_hold_breath", "cameraShot": "medium", "beatPhase": "climax", "accentText": "Falsa seguridad"}),
    (130.80, "I · La Regla del Bosque", {"type": "broll_video", "assetId": "pm02_dark_stars_2"}),
    (135.40, "I · La Regla del Bosque", {"type": "narrative_animation", "narrativeScene": "df_ch1_alert_senses", "cameraShot": "closeup", "beatPhase": "mid", "accentText": "Sentidos en alerta"}),
    (139.60, "I · La Regla del Bosque", {"type": "narrative_animation", "narrativeScene": "df_ch1_long_night_fog", "cameraShot": "wide", "beatPhase": "start", "accentText": "Niebla entre los pinos"}),
    (143.60, "I · La Regla del Bosque", {"type": "narrative_animation", "narrativeScene": "df_pro_someone_there", "cameraShot": "closeup", "beatPhase": "climax", "accentText": "Noche sin luna"}),
    (146.82, "I · La Regla del Bosque", {"type": "narrative_animation", "narrativeScene": "df_ch2_chill_spine", "cameraShot": "closeup", "beatPhase": "climax", "accentText": "Algo heló su espalda"}),

    # ------------------------------------------------------------------
    # CAPÍTULO II · PASOS EN LA NIEBLA (146.82 – 228.07s)
    # ------------------------------------------------------------------
    (149.60, "II · Pasos en la Niebla", {"type": "kinetic_type", "headline": "ERAN PASOS", "background": "boiling_paper"}),
    (154.21, "II · Pasos en la Niebla", {"type": "narrative_animation", "narrativeScene": "df_parallel_footsteps", "cameraShot": "wide", "beatPhase": "start", "accentText": "Al mismo ritmo"}),
    (158.26, "II · Pasos en la Niebla", {"type": "narrative_animation", "narrativeScene": "df_ch2_boots_staff_detail", "cameraShot": "closeup", "beatPhase": "mid", "accentText": "Botas y bastón en la bruma"}),
    (161.65, "II · Pasos en la Niebla", {"type": "narrative_animation", "narrativeScene": "df_ch2_fallen_tree_stop", "cameraShot": "medium", "beatPhase": "start", "accentText": "Junto al árbol caído"}),
    (166.12, "II · Pasos en la Niebla", {"type": "narrative_animation", "narrativeScene": "df_ch1_soft_boots_leaves", "cameraShot": "medium", "beatPhase": "climax", "accentText": "Otra pisada en las hojas"}),
    (171.40, "II · Pasos en la Niebla", {"type": "narrative_animation", "narrativeScene": "df_hunter_silhouette_mist", "cameraShot": "wide", "beatPhase": "start", "accentText": "Silueta con capucha"}),
    (176.38, "II · Pasos en la Niebla", {"type": "narrative_animation", "narrativeScene": "df_ch2_staff_closeup", "cameraShot": "closeup", "beatPhase": "mid", "accentText": "Bastón de madera nudosa"}),
    (180.60, "II · Pasos en la Niebla", {"type": "narrative_animation", "narrativeScene": "df_ch2_hood_eyes_macro", "cameraShot": "closeup", "beatPhase": "climax", "accentText": "Dos ojos en la sombra"}),
    (184.40, "II · Pasos en la Niebla", {"type": "broll_video", "assetId": "pm02_dark_shadow"}),
    (188.60, "II · Pasos en la Niebla", {"type": "narrative_animation", "narrativeScene": "df_ch2_heartbeat_chest", "cameraShot": "closeup", "beatPhase": "climax", "accentText": "El pulso acelerado"}),
    (193.60, "II · Pasos en la Niebla", {"type": "narrative_animation", "narrativeScene": "df_paranoia_thoughts", "cameraShot": "medium", "beatPhase": "mid", "accentText": "Historias a toda velocidad"}),
    (198.20, "II · Pasos en la Niebla", {"type": "narrative_animation", "narrativeScene": "df_ch1_alert_senses", "cameraShot": "medium", "beatPhase": "climax", "accentText": "¿Me está siguiendo?"}),
    (201.86, "II · Pasos en la Niebla", {"type": "kinetic_type", "headline": "TU MIEDO DECIDE", "background": "boiling_paper"}),
    (206.50, "II · Pasos en la Niebla", {"type": "narrative_animation", "narrativeScene": "df_ch1_long_night_fog", "cameraShot": "medium", "beatPhase": "mid", "accentText": "El silencio no es neutro"}),
    (210.21, "II · Pasos en la Niebla", {"type": "narrative_animation", "narrativeScene": "df_ch2_chill_spine", "cameraShot": "medium", "beatPhase": "mid", "accentText": "El guion del miedo"}),
    (214.20, "II · Pasos en la Niebla", {"type": "narrative_animation", "narrativeScene": "df_ch2_grip_unlit_lantern", "cameraShot": "closeup", "beatPhase": "start", "accentText": "Apretó el farol apagado"}),
    (218.80, "II · Pasos en la Niebla", {"type": "narrative_animation", "narrativeScene": "df_ch2_retreat_bushes", "cameraShot": "wide", "beatPhase": "mid", "accentText": "Perderse en los matorrales"}),
    (223.60, "II · Pasos en la Niebla", {"type": "narrative_animation", "narrativeScene": "df_hiding_behind_trunk", "cameraShot": "closeup", "beatPhase": "climax", "accentText": "Esperar toda la noche"}),
    (228.07, "II · Pasos en la Niebla", {"type": "narrative_animation", "narrativeScene": "df_pro_two_choices", "cameraShot": "closeup", "beatPhase": "climax", "accentText": "Una pregunta incómoda"}),

    # ------------------------------------------------------------------
    # CAPÍTULO III · EL COSTO DE LA ARMADURA (228.07 – 330.59s)
    # ------------------------------------------------------------------
    (231.50, "III · El Costo de la Armadura", {"type": "motion_graphic_visual", "blueprintPreset": "dark_forest_chapter_card", "accentText": "III · El Costo de la Armadura"}),
    (235.60, "III · El Costo de la Armadura", {"type": "narrative_animation", "narrativeScene": "df_pro_crowd_alone", "cameraShot": "medium", "beatPhase": "start", "accentText": "Lo hacemos sin notarlo"}),
    (241.01, "III · El Costo de la Armadura", {"type": "narrative_animation", "narrativeScene": "df_ch3_modern_dialogue_bar", "cameraShot": "wide", "beatPhase": "mid", "accentText": "Conversar con farol apagado"}),
    (246.40, "III · El Costo de la Armadura", {"type": "narrative_animation", "narrativeScene": "df_ch3_unsaid_words", "cameraShot": "medium", "beatPhase": "mid", "accentText": "Esperando al otro"}),
    (251.37, "III · El Costo de la Armadura", {"type": "narrative_animation", "narrativeScene": "df_ch3_irony_mask", "cameraShot": "closeup", "beatPhase": "start", "accentText": "Armadura de ironía"}),
    (255.64, "III · El Costo de la Armadura", {"type": "narrative_animation", "narrativeScene": "df_ch3_distance_bridge", "cameraShot": "wide", "beatPhase": "mid", "accentText": "Falsa indiferencia"}),
    # MG APROBADO #2: Matriz 2x2 "El dilema del bosque oscuro" (INTACTO)
    (261.15, "III · El Costo de la Armadura", {"type": "motion_graphic_visual", "blueprintPreset": "dark_forest_matrix", "accentText": "El dilema del silencio"}),
    (266.20, "III · El Costo de la Armadura", {"type": "narrative_animation", "narrativeScene": "df_ch3_survival_shield", "cameraShot": "medium", "beatPhase": "start", "accentText": "Nadie puede decepcionarte"}),
    (271.49, "III · El Costo de la Armadura", {"type": "narrative_animation", "narrativeScene": "df_elders_rule_silhouettes", "cameraShot": "medium", "beatPhase": "climax", "accentText": "Teoría de supervivencia"}),
    (276.54, "III · El Costo de la Armadura", {"type": "narrative_animation", "narrativeScene": "df_paranoia_thoughts", "cameraShot": "closeup", "beatPhase": "start", "accentText": "Lo que nadie advierte"}),
    (282.61, "III · El Costo de la Armadura", {"type": "narrative_animation", "narrativeScene": "df_armor_wall_metaphor", "cameraShot": "wide", "beatPhase": "mid", "accentText": "Impide el golpe y el calor"}),
    (287.60, "III · El Costo de la Armadura", {"type": "narrative_animation", "narrativeScene": "df_ch3_empty_dawn_ghost", "cameraShot": "wide", "beatPhase": "mid", "accentText": "Llegar al alba intacto"}),
    # ~04:48 - 04:54 -> MG APROBADO #3: Split Screen "Intacto, pero vacío / Visible, pero libre" (INTACTO)
    (293.20, "III · El Costo de la Armadura", {"type": "motion_graphic_visual", "blueprintPreset": "armor_cost_split", "accentText": "Intacto vs Visible"}),
    (297.00, "III · El Costo de la Armadura", {"type": "kinetic_type", "headline": "INTACTO PERO VACÍO", "background": "boiling_paper"}),
    (303.15, "III · El Costo de la Armadura", {"type": "narrative_animation", "narrativeScene": "df_ch3_slow_loss_shadow", "cameraShot": "wide", "beatPhase": "climax", "accentText": "Perder en cámara lenta"}),
    # 05:03 - 05:30 -> Manos temblando de frío + silueta inmóvil con hombros encogidos igual que él
    (308.60, "III · El Costo de la Armadura", {"type": "narrative_animation", "narrativeScene": "df_ch3_cold_trembling_hands", "cameraShot": "closeup", "beatPhase": "start", "accentText": "Manos temblando de frío"}),
    (314.04, "III · El Costo de la Armadura", {"type": "narrative_animation", "narrativeScene": "df_hunter_silhouette_mist", "cameraShot": "medium", "beatPhase": "mid", "accentText": "Seguía inmóvil"}),
    (319.75, "III · El Costo de la Armadura", {"type": "narrative_animation", "narrativeScene": "df_hunter_still_observation", "cameraShot": "wide", "beatPhase": "start", "accentText": "La sombra no avanzaba"}),
    (324.73, "III · El Costo de la Armadura", {"type": "narrative_animation", "narrativeScene": "df_ch2_boots_staff_detail", "cameraShot": "medium", "beatPhase": "start", "accentText": "El bastón quieto"}),
    (330.59, "III · El Costo de la Armadura", {"type": "narrative_animation", "narrativeScene": "df_ch3_hunter_hunched_fear", "cameraShot": "closeup", "beatPhase": "climax", "accentText": "Hombros igual de encogidos"}),

    # ------------------------------------------------------------------
    # CAPÍTULO IV · LA PRIMERA CHISPA (330.59 – 446.74s)
    # ------------------------------------------------------------------
    (334.00, "IV · La Primera Chispa", {"type": "motion_graphic_visual", "blueprintPreset": "dark_forest_chapter_card", "accentText": "IV · La Primera Chispa"}),
    (339.40, "IV · La Primera Chispa", {"type": "narrative_animation", "narrativeScene": "df_ch4_question_mirror", "cameraShot": "wide", "beatPhase": "start", "accentText": "Romper el hechizo"}),
    (344.10, "IV · La Primera Chispa", {"type": "narrative_animation", "narrativeScene": "df_ch3_hunter_hunched_fear", "cameraShot": "medium", "beatPhase": "mid", "accentText": "¿Y si también teme?"}),
    (347.80, "IV · La Primera Chispa", {"type": "kinetic_type", "headline": "RIESGO REAL", "background": "boiling_paper"}),
    (352.40, "IV · La Primera Chispa", {"type": "narrative_animation", "narrativeScene": "df_ch4_vertigo_pines", "cameraShot": "wide", "beatPhase": "mid", "accentText": "La idea daba vértigo"}),
    (357.80, "IV · La Primera Chispa", {"type": "narrative_animation", "narrativeScene": "df_ch1_light_exposes", "cameraShot": "closeup", "beatPhase": "climax", "accentText": "Quedar expuesto"}),
    # *** CLÍMAX FÓSFORO & FAROL — SINCRONIZADO AL DÉCIMO DE SEGUNDO ***
    # 358.64: "Elías respiró hondo."
    (360.30, "IV · La Primera Chispa", {"type": "narrative_animation", "narrativeScene": "df_ch4_deep_breath", "cameraShot": "closeup", "beatPhase": "start", "accentText": "Respiró hondo"}),
    # 360.33-367.45: "Sacó el fósforo del bolsillo. Sus dedos apenas respondían por el frío, pero raspó..."
    (365.40, "IV · La Primera Chispa", {"type": "narrative_animation", "narrativeScene": "df_ch4_hands_pocket_match", "cameraShot": "closeup", "beatPhase": "mid", "accentText": "Sacó el fósforo del bolsillo"}),
    (367.45, "IV · La Primera Chispa", {"type": "broll_video", "assetId": "pm02_dark_sparks"}),
    # 367.45 -> frame 16 = 367.98s = ¡EXACTO en "Chispa." (368.00s)! "Una pequeña llama dorada nació entre sus palmas."
    (372.84, "IV · La Primera Chispa", {"type": "narrative_animation", "narrativeScene": "df_match_spark_closeup", "cameraShot": "closeup", "beatPhase": "climax", "accentText": "Una chispa dorada"}),
    # 372.84-378.40: "Acercó el fuego a la mecha del farol de latón, cerró la puertecita de vidrio..."
    (378.40, "IV · La Primera Chispa", {"type": "narrative_animation", "narrativeScene": "df_ch4_lantern_wick_door", "cameraShot": "closeup", "beatPhase": "mid", "accentText": "Fuego en la mecha"}),
    # 378.40-383.37: "...y, con el pulso acelerado, levantó el brazo por encima de la niebla."
    (383.37, "IV · La Primera Chispa", {"type": "narrative_animation", "narrativeScene": "df_lantern_lift_glow", "cameraShot": "medium", "beatPhase": "climax", "accentText": "Por encima de la niebla"}),
    # 383.37-388.06: "Durante tres segundos interminables no pasó absolutamente nada."
    (388.06, "IV · La Primera Chispa", {"type": "narrative_animation", "narrativeScene": "df_ch4_three_eternal_secs", "cameraShot": "wide", "beatPhase": "mid", "accentText": "Tres segundos eternos"}),
    # 388.06-392.94: "La luz cálida iluminó su rostro, su bufanda, sus manos desarmadas."
    (392.94, "IV · La Primera Chispa", {"type": "broll_video", "assetId": "pm02_candle_dark"}),
    (396.30, "IV · La Primera Chispa", {"type": "kinetic_type", "headline": "COMPLETAMENTE VISIBLE", "background": "boiling_paper"}),
    # 397.74-403.81: "La silueta oscura dio un paso al frente. Elías no retrocedió. Otro paso."
    (401.60, "IV · La Primera Chispa", {"type": "narrative_animation", "narrativeScene": "df_ch4_shadow_steps_forward", "cameraShot": "wide", "beatPhase": "start", "accentText": "Un paso hacia la luz"}),
    (403.81, "IV · La Primera Chispa", {"type": "kinetic_type", "headline": "NO RETROCEDIÓ", "background": "boiling_paper"}),
    # *** REVEAL DEL DESCONOCIDO — SINCRONIZADO AL DÉCIMO DE SEGUNDO ***
    # 403.81-410.25: "El bastón tocó el suelo suavemente, apoyándose apenas como un báculo de caminante cansado."
    (409.60, "IV · La Primera Chispa", {"type": "narrative_animation", "narrativeScene": "df_ch4_staff_gently_touches", "cameraShot": "closeup", "beatPhase": "mid", "accentText": "Un báculo cansado"}),
    (413.40, "IV · La Primera Chispa", {"type": "broll_video", "assetId": "pm02_match_flame"}),
    # 413.40 -> frame 24 = 414.20s = ¡EXACTO en "el desconocido levantó lentamente una mano y se bajó la capucha" (414.52s)!
    (419.10, "IV · La Primera Chispa", {"type": "narrative_animation", "narrativeScene": "df_hunter_hood_reveal", "cameraShot": "medium", "beatPhase": "climax", "accentText": "Se bajó la capucha"}),
    (422.40, "IV · La Primera Chispa", {"type": "kinetic_type", "headline": "NO ERA UN MONSTRUO", "background": "boiling_paper"}),
    # 422.40-437.80: "Era un hombre agotado, con ojeras profundas... Llevaba tres días caminando sin encender fuego..."
    (428.00, "IV · La Primera Chispa", {"type": "narrative_animation", "narrativeScene": "df_ch4_hunter_three_days", "cameraShot": "closeup", "beatPhase": "start", "accentText": "Tres días sin fuego"}),
    (432.60, "IV · La Primera Chispa", {"type": "broll_video", "assetId": "pm02_dark_campfire_3"}),
    (437.80, "IV · La Primera Chispa", {"type": "narrative_animation", "narrativeScene": "df_hunter_still_observation", "cameraShot": "closeup", "beatPhase": "mid", "accentText": "El mismo cansancio"}),
    # 437.80-446.18: "Ese bastón nudoso no era un arma: era lo único que sostenía sus rodillas cansadas..."
    (442.80, "IV · La Primera Chispa", {"type": "narrative_animation", "narrativeScene": "df_ch2_staff_closeup", "cameraShot": "medium", "beatPhase": "climax", "accentText": "No era un arma"}),
    (446.74, "IV · La Primera Chispa", {"type": "kinetic_type", "headline": "SOLO UN CAMINANTE", "background": "boiling_paper"}),

    # ------------------------------------------------------------------
    # CAPÍTULO V · LA OTRA LUZ (446.74 – 519.05s)
    # ------------------------------------------------------------------
    (450.20, "V · La Otra Luz", {"type": "motion_graphic_visual", "blueprintPreset": "dark_forest_chapter_card", "accentText": "V · La Otra Luz"}),
    (455.60, "V · La Otra Luz", {"type": "narrative_animation", "narrativeScene": "df_ch5_exhale_relief", "cameraShot": "medium", "beatPhase": "start", "accentText": "Soltar el aire retenido"}),
    (460.20, "V · La Otra Luz", {"type": "narrative_animation", "narrativeScene": "df_hunter_hood_reveal", "cameraShot": "wide", "beatPhase": "mid", "accentText": "La tensión se disuelve"}),
    (464.01, "V · La Otra Luz", {"type": "kinetic_type", "headline": "ALGO A LO LEJOS", "background": "boiling_paper"}),
    # *** CLARA Y LUCES EN LA COLINA — SINCRONIZADO AL DÉCIMO DE SEGUNDO ***
    # 464.01-470.15: "Al otro lado del claro, entre dos pinos altos, se encendió otra chispa cálida."
    (469.80, "V · La Otra Luz", {"type": "narrative_animation", "narrativeScene": "df_ch5_distant_spark_pines", "cameraShot": "wide", "beatPhase": "start", "accentText": "Otra chispa entre pinos"}),
    # 470.15-479.85: "Era Clara, una viajera de poncho terracota..."
    (475.40, "V · La Otra Luz", {"type": "narrative_animation", "narrativeScene": "df_clara_distant_light", "cameraShot": "medium", "beatPhase": "mid", "accentText": "Clara levanta su farol"}),
    (479.90, "V · La Otra Luz", {"type": "broll_video", "assetId": "pm02_candle_dark_2"}),
    # 479.90-488.52: "Al ver el farol de Elías en la distancia, se atrevió a levantar el suyo bien en alto..."
    (484.80, "V · La Otra Luz", {"type": "narrative_animation", "narrativeScene": "df_lantern_lift_glow", "cameraShot": "wide", "beatPhase": "start", "accentText": "Responder la señal"}),
    (488.52, "V · La Otra Luz", {"type": "kinetic_type", "headline": "RESPONDER LA SEÑAL", "background": "boiling_paper"}),
    # 488.52-495.90: "Un minuto después, otra luz se encendió más arriba en la colina. Luego otra cerca del arroyo."
    (494.30, "V · La Otra Luz", {"type": "narrative_animation", "narrativeScene": "df_ch5_hills_stream_lights", "cameraShot": "wide", "beatPhase": "climax", "accentText": "Colina y arroyo encendidos"}),
    # 495.90-518.49: "...un camino difícil, sí, pero lleno de personas comunes, asustadas y cansadas..."
    (499.80, "V · La Otra Luz", {"type": "narrative_animation", "narrativeScene": "df_ch5_ordinary_travelers", "cameraShot": "wide", "beatPhase": "mid", "accentText": "Personas comunes"}),
    (505.20, "V · La Otra Luz", {"type": "narrative_animation", "narrativeScene": "df_ch4_hunter_three_days", "cameraShot": "medium", "beatPhase": "mid", "accentText": "Asustadas y cansadas"}),
    (510.40, "V · La Otra Luz", {"type": "narrative_animation", "narrativeScene": "df_ch4_lantern_wick_door", "cameraShot": "medium", "beatPhase": "start", "accentText": "Esperando una chispa"}),
    (514.20, "V · La Otra Luz", {"type": "kinetic_type", "headline": "LA PRIMERA LUZ", "background": "boiling_paper"}),
    (519.05, "V · La Otra Luz", {"type": "narrative_animation", "narrativeScene": "df_match_spark_closeup", "cameraShot": "medium", "beatPhase": "start", "accentText": "El valor de empezar"}),

    # ------------------------------------------------------------------
    # EPÍLOGO · EL AMANECER (519.05 – 599.34s) — B-roll amanecer SOLO >= 558.0s (09:18+)
    # ------------------------------------------------------------------
    (522.40, "Epílogo · El Amanecer", {"type": "motion_graphic_visual", "blueprintPreset": "dark_forest_chapter_card", "accentText": "Epílogo · El Amanecer"}),
    (528.00, "Epílogo · El Amanecer", {"type": "narrative_animation", "narrativeScene": "df_forest_dawn_together", "cameraShot": "wide", "beatPhase": "start", "accentText": "La niebla se disipa"}),
    (533.00, "Epílogo · El Amanecer", {"type": "narrative_animation", "narrativeScene": "df_pro_title_moon", "cameraShot": "medium", "beatPhase": "mid", "accentText": "La prudencia importa"}),
    (538.50, "Epílogo · El Amanecer", {"type": "narrative_animation", "narrativeScene": "df_epi_prudence_vs_fortress", "cameraShot": "wide", "beatPhase": "mid", "accentText": "Prudencia o fortaleza"}),
    (543.50, "Epílogo · El Amanecer", {"type": "narrative_animation", "narrativeScene": "df_armor_wall_metaphor", "cameraShot": "medium", "beatPhase": "climax", "accentText": "Fortaleza de sospecha"}),
    (547.30, "Epílogo · El Amanecer", {"type": "kinetic_type", "headline": "PRUDENCIA SIN ENCIERRO", "background": "boiling_paper"}),
    (552.80, "Epílogo · El Amanecer", {"type": "narrative_animation", "narrativeScene": "df_ch3_modern_dialogue_bar", "cameraShot": "medium", "beatPhase": "climax", "accentText": "Nadie baja la guardia"}),
    (558.20, "Epílogo · El Amanecer", {"type": "narrative_animation", "narrativeScene": "df_epi_unspoken_call", "cameraShot": "closeup", "beatPhase": "mid", "accentText": "Te extraño · Ayúdame"}),
    # *** B-ROLL AMANECER #1 (>= 558.0s / 09:18+) ***
    (562.80, "Epílogo · El Amanecer", {"type": "broll_video", "assetId": "pm02_sunrise_woods_2"}),
    (566.60, "Epílogo · El Amanecer", {"type": "kinetic_type", "headline": "LA NOCHE EN SILENCIO", "background": "boiling_paper"}),
    (572.20, "Epílogo · El Amanecer", {"type": "narrative_animation", "narrativeScene": "df_epi_small_lantern_night", "cameraShot": "medium", "beatPhase": "start", "accentText": "No apagues tu farol"}),
    # *** B-ROLL AMANECER #2 (>= 558.0s) ***
    (576.80, "Epílogo · El Amanecer", {"type": "broll_video", "assetId": "pm02_sunlight_trees_3"}),
    (581.80, "Epílogo · El Amanecer", {"type": "narrative_animation", "narrativeScene": "df_ch5_hills_stream_lights", "cameraShot": "medium", "beatPhase": "mid", "accentText": "Acuérdate del bosque"}),
    # *** B-ROLL AMANECER #3 (>= 558.0s) ***
    (586.40, "Epílogo · El Amanecer", {"type": "broll_video", "assetId": "pm02_sunrise_woods_3"}),
    (590.20, "Epílogo · El Amanecer", {"type": "kinetic_type", "headline": "BASTA UNA SOLA LUZ", "background": "boiling_paper"}),
    # *** B-ROLL AMANECER #4 (>= 558.0s) ***
    (594.80, "Epílogo · El Amanecer", {"type": "broll_video", "assetId": "pm02_sunrise_woods"}),
    (round(total_sec, 2), "Epílogo · El Amanecer", {"type": "narrative_animation", "narrativeScene": "df_epi_horizon_peace", "cameraShot": "wide", "beatPhase": "climax", "accentText": "Esperando el amanecer"}),
]

# Construir bloques asegurando también >= 142 bloques (densidad <= 4.2s promedio)
# Revisemos cuántos hay ahora:
blocks = []
cursor = 0.0
for idx, (end_s, ch, payload) in enumerate(RAW_TIMELINE, start=1):
    assert end_s > cursor + 0.5, f"Timestamp inválido en idx {idx}: {cursor} -> {end_s}"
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

# Verificar densidad mínima (Math.floor(total_sec / 4.2) = 142)
min_blocks = int(total_sec // 4.2)
if len(blocks) < min_blocks:
    # Subdividir bloques largos (>= 5.2s) insertando planos SVG únicos no usados en ese capítulo
    # Pool de escenas extra de apoyo usadas 0 o 1 vez:
    EXTRA_POOL = [
        ("df_ch1_coat_buckle", "medium", "mid", "Paso silencioso"),
        ("df_ch1_hip_lantern", "medium", "start", "Metal frío"),
        ("df_ch1_wind_owl_canopy", "medium", "climax", "Susurro en las ramas"),
        ("df_ch2_fallen_tree_stop", "wide", "mid", "Quietud absoluta"),
        ("df_ch2_hood_eyes_macro", "medium", "start", "Mirada fija"),
        ("df_ch2_heartbeat_chest", "medium", "mid", "Latido en la niebla"),
        ("df_ch2_grip_unlit_lantern", "medium", "climax", "Mano tensa"),
        ("df_ch2_retreat_bushes", "medium", "start", "Instinto de huir"),
        ("df_ch3_unsaid_words", "closeup", "climax", "Palabras retenidas"),
        ("df_ch3_irony_mask", "medium", "mid", "Escudo emocional"),
        ("df_ch3_distance_bridge", "medium", "climax", "Orillas separadas"),
        ("df_ch3_survival_shield", "closeup", "mid", "Blindaje frío"),
        ("df_ch3_empty_dawn_ghost", "medium", "climax", "Sin heridas ni calor"),
        ("df_ch3_slow_loss_shadow", "medium", "mid", "Silencio acumulado"),
        ("df_ch3_cold_trembling_hands", "medium", "mid", "Frío nocturno"),
        ("df_ch4_question_mirror", "medium", "climax", "Dos miedos frente a frente"),
        ("df_ch4_vertigo_pines", "medium", "climax", "Dar el primer paso"),
        ("df_ch4_deep_breath", "medium", "mid", "Tomar valor"),
        ("df_ch4_three_eternal_secs", "medium", "climax", "Suspenso en el claro"),
        ("df_ch4_shadow_steps_forward", "medium", "mid", "Acercándose al brillo"),
        ("df_ch4_staff_gently_touches", "medium", "start", "Apoyo humilde"),
        ("df_ch5_exhale_relief", "closeup", "climax", "Respirar al fin"),
        ("df_ch5_distant_spark_pines", "medium", "climax", "Brillo lejano"),
        ("df_ch5_ordinary_travelers", "medium", "climax", "Viajeros en la noche"),
        ("df_epi_prudence_vs_fortress", "medium", "start", "Cuidarse sin aislarse"),
        ("df_epi_unspoken_call", "medium", "climax", "Decirlo a tiempo"),
        ("df_epi_small_lantern_night", "closeup", "climax", "Luz honesta"),
        ("df_epi_horizon_peace", "medium", "mid", "Nuevo comienzo"),
        ("df_pro_dark_hands", "medium", "mid", "Oscuridad cerrada"),
        ("df_pro_pocket_lantern", "closeup", "climax", "Fósforo seco"),
        ("df_ch1_voice_echo", "wide", "start", "Eco entre árboles"),
        ("df_branch_snap_freeze", "wide", "start", "Alerta instantánea"),
        ("df_parallel_footsteps", "medium", "climax", "Sombra paralela"),
        ("df_clara_distant_light", "wide", "climax", "Señal respondida"),
        ("df_forest_dawn_together", "medium", "climax", "Caminar acompañados"),
    ]
    # No dividir nunca los 3 MGs aprobados ni los bloques críticos del clímax/reveal/Clara
    PROTECTED_SCENES = {
        "df_ch4_hands_pocket_match",
        "df_match_spark_closeup",
        "df_ch4_lantern_wick_door",
        "df_lantern_lift_glow",
        "df_hunter_hood_reveal",
        "df_clara_distant_light",
        "df_ch5_hills_stream_lights",
    }

    def counts():
        tot = {}
        by_ch = {}
        for b in blocks:
            sc = b.get("narrativeScene")
            if sc:
                tot[sc] = tot.get(sc, 0) + 1
                by_ch.setdefault(b["scene"], set()).add(sc)
        return tot, by_ch

    pool_i = 0
    while len(blocks) < min_blocks:
        tot, by_ch = counts()
        # Buscar bloque narrative_animation más largo (> 4.6s) no protegido
        cand_idx = None
        best_dur = 0.0
        for i, b in enumerate(blocks):
            if b["type"] != "narrative_animation":
                continue
            if b.get("narrativeScene") in PROTECTED_SCENES:
                continue
            d = b["endSec"] - b["startSec"]
            if d > best_dur and d >= 4.4:
                best_dur = d
                cand_idx = i
        assert cand_idx is not None, f"No hay bloque divisible para alcanzar {min_blocks} (actual: {len(blocks)})"
        b = blocks[cand_idx]
        # Elegir escena de EXTRA_POOL que tenga tot < 2 y NO esté en b["scene"]
        picked = None
        for offset in range(len(EXTRA_POOL)):
            sc, shot, phase, acc = EXTRA_POOL[(pool_i + offset) % len(EXTRA_POOL)]
            if tot.get(sc, 0) < 2 and sc not in by_ch.get(b["scene"], set()):
                picked = (sc, shot, phase, acc)
                pool_i = (pool_i + offset + 1) % len(EXTRA_POOL)
                break
        assert picked is not None, f"Sin escena disponible para capítulo {b['scene']}"
        sc, shot, phase, acc = picked
        mid = round((b["startSec"] + b["endSec"]) / 2.0, 2)
        orig_end = b["endSec"]
        b["endSec"] = mid
        new_blk = {
            "id": "tmp",
            "scene": b["scene"],
            "type": "narrative_animation",
            "startSec": mid,
            "endSec": orig_end,
            "narrativeScene": sc,
            "cameraShot": shot,
            "beatPhase": phase,
            "accentText": acc,
        }
        blocks.insert(cand_idx + 1, new_blk)

# Renumerar IDs b001..bNNN
for i, b in enumerate(blocks, start=1):
    b["id"] = f"b{i:03d}"

# =========================================================================
# CHEQUEOS INTERNOS INMEDIATOS
# =========================================================================
tot_sc = {}
ch_sc = {}
used_brolls = set()
for b in blocks:
    for field in ("accentText", "headline"):
        val = str(b.get(field) or "")
        assert not re.search(r"·\s*\d+\s*$", val), f"Sufijo numerado prohibido en {b['id']}: {val}"
    if b["type"] == "narrative_animation":
        sc = b["narrativeScene"]
        tot_sc[sc] = tot_sc.get(sc, 0) + 1
        assert tot_sc[sc] <= 2, f"Escena SVG repetida >2 veces: {sc}"
        s_ch = ch_sc.setdefault(b["scene"], set())
        assert sc not in s_ch, f"Escena SVG repetida dentro del mismo capítulo ({b['scene']}): {sc}"
        s_ch.add(sc)
    if b["type"] == "broll_video":
        cid = b["assetId"]
        assert cid not in used_brolls, f"B-roll repetido: {cid}"
        used_brolls.add(cid)
        assert not b.get("accentText") and not b.get("headline"), f"Texto sobre B-roll: {b['id']}"
        if "sunrise" in cid or "sunlight" in cid:
            assert b["startSec"] >= 558.0, f"B-roll de amanecer antes de 09:18 (558s): {cid} en {b['startSec']}s"

unused_brolls = [c for c in VERIFIED_BROLL if c not in used_brolls]
assert not unused_brolls, f"B-rolls sin usar: {unused_brolls}"

# Guardar storyboard.json
sb = {"episodeId": "pm02-el-bosque-oscuro", "fps": fps, "blocks": blocks}
with open(STORYBOARD_PATH, "w", encoding="utf-8") as f:
    json.dump(sb, f, indent=2, ensure_ascii=False)

# Actualizar assets-manifest.json (14 clips verificados + nueva pista oscura 03_ch2_dark_suspense.mp3)
with open(MANIFEST_PATH, "r", encoding="utf-8") as f:
    manifest = json.load(f)

manifest["broll"] = {cid: f"broll/{cid}.mp4" for cid in VERIFIED_BROLL}
manifest["music"] = [
    {"file": "music/pm02/01_prologue_bluedream.mp3", "mood": "prologue_mystery", "credit": "Cheel - Blue Dream (YouTube Audio Library)"},
    {"file": "music/pm02/02_ch1_morning.mp3", "mood": "forest_journey", "credit": "Edvard Grieg - Morning Mood (Public Domain)"},
    {"file": "music/pm02/03_ch2_dark_suspense.mp3", "mood": "night_tension", "credit": "Original Dark Cello & Low Piano Suspense (CC0 / Sintetizado local)"},
    {"file": "music/pm02/04_ch3_lacrimosa.mp3", "mood": "inner_conflict", "credit": "W.A. Mozart - Lacrimosa (Public Domain)"},
    {"file": "music/pm02/05_ch4_betterdays.mp3", "mood": "lantern_hope", "credit": "LAKEY INSPIRED - Better Days (CC)"},
    {"file": "music/pm02/06_epilogue_bluedream.mp3", "mood": "dawn_peace", "credit": "Cheel - Blue Dream (YouTube Audio Library)"},
]
with open(MANIFEST_PATH, "w", encoding="utf-8") as f:
    json.dump(manifest, f, indent=2, ensure_ascii=False)

# Actualizar episode-config.json alineando la música EXACTAMENTE a los capítulos
# Nota: 03_ch2_dark_suspense.mp3 dura 130s -> 146.82 a 271.49 = 124.67s (100% cubierto sin cortes)
music_segments = [
    {"file": "music/pm02/01_prologue_bluedream.mp3", "startSec": 0.0,    "endSec": 56.94,  "volume": 0.12},
    {"file": "music/pm02/02_ch1_morning.mp3",        "startSec": 56.94,  "endSec": 146.82, "volume": 0.11},
    {"file": "music/pm02/03_ch2_dark_suspense.mp3",  "startSec": 146.82, "endSec": 271.49, "volume": 0.15},
    {"file": "music/pm02/04_ch3_lacrimosa.mp3",      "startSec": 271.49, "endSec": 378.40, "volume": 0.12},
    {"file": "music/pm02/05_ch4_betterdays.mp3",     "startSec": 378.40, "endSec": 519.05, "volume": 0.12},
    {"file": "music/pm02/06_epilogue_bluedream.mp3", "startSec": 519.05, "endSec": round(total_sec, 2), "volume": 0.12},
]
act_transitions = [56.94, 146.82, 228.07, 330.59, 446.74, 519.05]
ep_cfg = {
    "episodeId": "pm02-el-bosque-oscuro",
    "channel": "parabolas_modernas",
    "durationSec": round(total_sec, 2),
    "defaultOutfitColor": "#233F3D",
    "actTransitions": act_transitions,
    "musicSegments": music_segments,
}
with open(EP_CONFIG_PATH, "w", encoding="utf-8") as f:
    json.dump(ep_cfg, f, indent=2, ensure_ascii=False)

# Actualizar out/credits.txt
os.makedirs(os.path.dirname(CREDITS_PATH), exist_ok=True)
credits_lines = [
    "Créditos de Recursos Libres de Derechos — pm02-el-bosque-oscuro",
    "================================================================",
    "",
    "Música (100% libre de Content ID):",
    *[f"  - {m['file']}: {m['credit']}" for m in manifest["music"]],
    "",
    "B-roll nocturno y amanecer (Mixkit / Pexels / Pixabay — Licencia libre / CC0):",
    *[f"  - public/broll/{cid}.mp4" for cid in VERIFIED_BROLL],
    "",
    "Personajes y animaciones 2D:",
    "  - 100% código SVG original generado en Remotion (cero imágenes IA).",
    "",
    "Voz en off:",
    "  - Gemini 3.8 Flash Lite TTS (voz masculina Charon, estilo narrador chileno).",
    "",
]
with open(CREDITS_PATH, "w", encoding="utf-8") as f:
    f.write("\n".join(credits_lines))

max_dur = max(b["endSec"] - b["startSec"] for b in blocks)
broll_cnt = sum(1 for b in blocks if b["type"] == "broll_video")
anim_cnt = sum(1 for b in blocks if b["type"] == "narrative_animation")
mg_cnt = sum(1 for b in blocks if b["type"] == "motion_graphic_visual")
kin_cnt = sum(1 for b in blocks if b["type"] == "kinetic_type")
print(
    f"[storyboard] pm02-el-bosque-oscuro v2 OK: {len(blocks)} bloques (mín {min_blocks}) | dur={total_sec:.2f}s | "
    f"max_block={max_dur:.2f}s | Anim={anim_cnt} ({len(tot_sc)} escenas SVG distintas, max_uso={max(tot_sc.values())}) | "
    f"B-roll={broll_cnt} ({len(used_brolls)} únicos) | MG={mg_cnt} | Kin={kin_cnt}"
)
