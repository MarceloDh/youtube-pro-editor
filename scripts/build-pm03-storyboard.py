import json
import os
import re
import shutil

ROOT = r"c:\Users\pinoc\Desktop\Vídeos YT"
BROLL_DIR = os.path.join(ROOT, "public", "broll")
MANIFEST_PATH = os.path.join(ROOT, "src", "data", "assets-manifest.json")
TRANSCRIPT_PATH = os.path.join(ROOT, "src", "data", "transcript.json")
STORYBOARD_PATH = os.path.join(ROOT, "src", "data", "storyboard.json")
EP_CONFIG_PATH = os.path.join(ROOT, "src", "data", "episode-config.json")
CREDITS_PATH = os.path.join(ROOT, "out", "credits.txt")

# 1. Promover los 9 clips visualmente verificados a sus IDs canónicos y limpiar candidatos sobrantes
CHOSEN_BROLL_MAP = {
    "pm03_broll_pocket_watch": "pm03_cand_sparks_3.mp4",    # #04 polvo dorado del tiempo en oscuridad
    "pm03_broll_fog_street":   "pm03_cand_night.mp4",       # #18 noche cerrada con luna y niebla
    "pm03_broll_clock_gears":  "pm03_cand_moon.mp4",        # #31 luna pálida tras nubes grises
    "pm03_broll_rain_window":  "pm03_cand_rain_glass.mp4",  # #36 gotas de lluvia junto a ventana
    "pm03_broll_dark_lantern": "pm03_cand_gold.mp4",        # #45 llama solitaria en noche cerrada
    "pm03_broll_mist_night":   "pm03_cand_smoke.mp4",       # #52 niebla fantasmal en negro absoluto
    "pm03_broll_ticking_gold": "pm03_cand_sparks.mp4",      # #71 chispa cálida despertando en oscuridad
    # Amanecer / atardecer cálido — ESTRICTAMENTE SOLO EN EPÍLOGO (#77 y #81):
    "pm03_broll_warm_sunset":  "pm03_cand_sunrise_2.mp4",   # #77 cielo cálido de tarde/ocaso
    "pm03_broll_sunrise_town": "pm03_cand_sunrise.mp4",     # #81 amanecer dorado en horizonte
}

for target_id, cand_fn in CHOSEN_BROLL_MAP.items():
    dst = os.path.join(BROLL_DIR, f"{target_id}.mp4")
    src = os.path.join(BROLL_DIR, cand_fn)
    if os.path.exists(src):
        shutil.copyfile(src, dst)
        print(f"[broll] Promoted {cand_fn} -> {target_id}.mp4")
    assert os.path.exists(dst), f"Falta B-roll final: {dst}"

# Eliminar todos los pm03_cand_*.mp4 para que Tabla 3 no muestre archivos sin usar
for fn in list(os.listdir(BROLL_DIR)):
    if fn.startswith("pm03_cand_") and fn.endswith(".mp4"):
        os.remove(os.path.join(BROLL_DIR, fn))
        print(f"[clean] Removed candidate {fn}")

with open(TRANSCRIPT_PATH, "r", encoding="utf-8") as f:
    tr = json.load(f)
total_sec = float(tr["durationSec"])  # 352.45s
fps = 30

# =========================================================================
# EXACTAMENTE LOS 82 CORTES DE LA TABLA APROBADA — SINCRONIZADOS 1-A-1
# AL AUDIO REAL DE src/data/transcript.json (352.45s)
#   - 60 escenas SVG 100% únicas (0 repeticiones!)
#   - 9 clips B-roll 100% únicos (0 texto flotante, 2 cálidos SOLO en Epílogo)
#   - 2 Motion Graphics cinematográficos (#32 y #58)
#   - 6 placas de capítulo (#01, #11, #27, #43, #59, #73)
#   - 5 kinetic_type (#09, #21, #39, #67, #79)
#   TOTAL = 82 CORTES EXACTOS
# =========================================================================

TIMELINE_82 = [
    # ---- PRÓLOGO (0.00 – 39.27s · 10 cortes: #01..#10) ----
    (3.10,   "Prólogo · El Pueblo de los Relojes", {"type": "motion_graphic_visual", "blueprintPreset": "tg_chapter_card", "accentText": "El Hombre que Regalaba sus Horas"}),
    (7.30,   "Prólogo · El Pueblo de los Relojes", {"type": "narrative_animation", "narrativeScene": "tg_pro_cobble_town", "cameraShot": "wide", "beatPhase": "start", "accentText": "El pueblo de los relojes"}),
    (11.30,  "Prólogo · El Pueblo de los Relojes", {"type": "narrative_animation", "narrativeScene": "tg_pro_pocket_watch_open", "cameraShot": "closeup", "beatPhase": "mid", "accentText": "Reloj de bolsillo de latón"}),
    (14.80,  "Prólogo · El Pueblo de los Relojes", {"type": "broll_video", "assetId": "pm03_broll_pocket_watch"}),
    (18.60,  "Prólogo · El Pueblo de los Relojes", {"type": "narrative_animation", "narrativeScene": "tg_pro_twelve_glow", "cameraShot": "closeup", "beatPhase": "climax", "accentText": "Doce horas brillantes"}),
    (22.40,  "Prólogo · El Pueblo de los Relojes", {"type": "narrative_animation", "narrativeScene": "tg_pro_walk_build_rest", "cameraShot": "wide", "beatPhase": "mid", "accentText": "Caminar, descansar, construir"}),
    (27.50,  "Prólogo · El Pueblo de los Relojes", {"type": "narrative_animation", "narrativeScene": "tg_pro_coin_handover", "cameraShot": "closeup", "beatPhase": "mid", "accentText": "Regalar una moneda dorada"}),
    (32.10,  "Prólogo · El Pueblo de los Relojes", {"type": "narrative_animation", "narrativeScene": "tg_pro_smile_cracks", "cameraShot": "closeup", "beatPhase": "climax", "accentText": "Gritando «no» por dentro"}),
    (35.40,  "Prólogo · El Pueblo de los Relojes", {"type": "kinetic_type", "headline": "DECIR SÍ POR MIEDO", "background": "boiling_paper"}),
    (39.27,  "Prólogo · El Pueblo de los Relojes", {"type": "narrative_animation", "narrativeScene": "tg_pro_silhouette_clocktower", "cameraShot": "wide", "beatPhase": "climax", "accentText": "El hombre que regalaba sus horas"}),

    # ---- CAPÍTULO I · EL MÁS BUENO DEL PUEBLO (39.27 – 99.71s · 16 cortes: #11..#26) ----
    (42.20,  "I · El Más Bueno del Pueblo", {"type": "motion_graphic_visual", "blueprintPreset": "tg_chapter_card", "accentText": "I · El Más Bueno del Pueblo"}),
    (45.60,  "I · El Más Bueno del Pueblo", {"type": "narrative_animation", "narrativeScene": "tg_ch1_martin_greet", "cameraShot": "medium", "beatPhase": "start", "accentText": "Todos querían a Martín"}),
    (49.35,  "I · El Más Bueno del Pueblo", {"type": "narrative_animation", "narrativeScene": "tg_ch1_baker_favor", "cameraShot": "medium", "beatPhase": "mid", "accentText": "Dos horas para el panadero"}),
    (52.80,  "I · El Más Bueno del Pueblo", {"type": "narrative_animation", "narrativeScene": "tg_ch1_martin_closed_shop", "cameraShot": "wide", "beatPhase": "mid", "accentText": "Su propio taller cerrado"}),
    (56.50,  "I · El Más Bueno del Pueblo", {"type": "narrative_animation", "narrativeScene": "tg_ch1_aurelio_knock", "cameraShot": "medium", "beatPhase": "start", "accentText": "Don Aurelio un domingo"}),
    (60.40,  "I · El Más Bueno del Pueblo", {"type": "narrative_animation", "narrativeScene": "tg_ch1_aurelio_smile_macro", "cameraShot": "closeup", "beatPhase": "mid", "accentText": "«Solo un favorcito rápido»"}),
    (65.27,  "I · El Más Bueno del Pueblo", {"type": "narrative_animation", "narrativeScene": "tg_ch1_martin_swallow_coin", "cameraShot": "medium", "beatPhase": "climax", "accentText": "Sonreír por compromiso"}),
    (68.60,  "I · El Más Bueno del Pueblo", {"type": "broll_video", "assetId": "pm03_broll_fog_street"}),
    (72.30,  "I · El Más Bueno del Pueblo", {"type": "narrative_animation", "narrativeScene": "tg_ch1_childhood_rule", "cameraShot": "wide", "beatPhase": "start", "accentText": "La regla silenciosa"}),
    (75.60,  "I · El Más Bueno del Pueblo", {"type": "narrative_animation", "narrativeScene": "tg_ch1_boundary_fear", "cameraShot": "wide", "beatPhase": "mid", "accentText": "El miedo a poner un límite"}),
    (78.60,  "I · El Más Bueno del Pueblo", {"type": "kinetic_type", "headline": "NO SEAS EGOÍSTA", "background": "boiling_paper"}),
    (82.40,  "I · El Más Bueno del Pueblo", {"type": "narrative_animation", "narrativeScene": "tg_ch1_disappear_chair", "cameraShot": "medium", "beatPhase": "mid", "accentText": "Desaparecer para no incomodar"}),
    (86.81,  "I · El Más Bueno del Pueblo", {"type": "narrative_animation", "narrativeScene": "tg_ch1_late_for_self", "cameraShot": "wide", "beatPhase": "mid", "accentText": "Siempre tarde para sí mismo"}),
    (91.00,  "I · El Más Bueno del Pueblo", {"type": "narrative_animation", "narrativeScene": "tg_ch1_plaza_applause", "cameraShot": "wide", "beatPhase": "start", "accentText": "«Qué buen hombre es Martín»"}),
    (95.41,  "I · El Más Bueno del Pueblo", {"type": "narrative_animation", "narrativeScene": "tg_ch1_guarded_watches", "cameraShot": "closeup", "beatPhase": "mid", "accentText": "Sus propias horas intactas"}),
    (99.71,  "I · El Más Bueno del Pueblo", {"type": "narrative_animation", "narrativeScene": "tg_ch1_applause_vs_love", "cameraShot": "medium", "beatPhase": "climax", "accentText": "Confundir aplauso con cariño"}),

    # ---- CAPÍTULO II · LA CAJA VACÍA (99.71 – 170.90s · 16 cortes: #27..#42) ----
    (102.90, "II · La Caja Vacía", {"type": "motion_graphic_visual", "blueprintPreset": "tg_chapter_card", "accentText": "II · La Caja Vacía"}),
    (107.60, "II · La Caja Vacía", {"type": "narrative_animation", "narrativeScene": "tg_ch2_unlocked_door", "cameraShot": "closeup", "beatPhase": "start", "accentText": "Una puerta sin cerrojo"}),
    (112.47, "II · La Caja Vacía", {"type": "narrative_animation", "narrativeScene": "tg_ch2_queue_demands", "cameraShot": "wide", "beatPhase": "mid", "accentText": "Asumir que siempre debes"}),
    (116.80, "II · La Caja Vacía", {"type": "narrative_animation", "narrativeScene": "tg_ch2_watch_turning_grey", "cameraShot": "closeup", "beatPhase": "mid", "accentText": "El brillo se volvió gris"}),
    (120.24, "II · La Caja Vacía", {"type": "broll_video", "assetId": "pm03_broll_clock_gears"}),
    # MG #1 cinematográfico
    (124.80, "II · La Caja Vacía", {"type": "motion_graphic_visual", "blueprintPreset": "tg_mg_hours_drain_curve", "accentText": "Tus horas vs Aprobación ajena"}),
    (128.80, "II · La Caja Vacía", {"type": "narrative_animation", "narrativeScene": "tg_ch2_noon_three_hours", "cameraShot": "medium", "beatPhase": "start", "accentText": "A mediodía, apenas tres horas"}),
    (132.80, "II · La Caja Vacía", {"type": "narrative_animation", "narrativeScene": "tg_ch2_hunched_bags", "cameraShot": "medium", "beatPhase": "mid", "accentText": "Cargando pendientes ajenos"}),
    (137.40, "II · La Caja Vacía", {"type": "narrative_animation", "narrativeScene": "tg_ch2_dusty_workshop", "cameraShot": "wide", "beatPhase": "mid", "accentText": "Polvo y telarañas"}),
    (141.60, "II · La Caja Vacía", {"type": "broll_video", "assetId": "pm03_broll_rain_window"}),
    (146.20, "II · La Caja Vacía", {"type": "narrative_animation", "narrativeScene": "tg_ch2_shopwindow_stop", "cameraShot": "medium", "beatPhase": "start", "accentText": "Frente al escaparate"}),
    (150.60, "II · La Caja Vacía", {"type": "narrative_animation", "narrativeScene": "tg_ch2_transparent_reflection", "cameraShot": "closeup", "beatPhase": "climax", "accentText": "Reflejo casi transparente"}),
    (154.00, "II · La Caja Vacía", {"type": "kinetic_type", "headline": "TE VAS BORRANDO", "background": "boiling_paper"}),
    (159.80, "II · La Caja Vacía", {"type": "narrative_animation", "narrativeScene": "tg_ch2_modern_midnight_msg", "cameraShot": "medium", "beatPhase": "mid", "accentText": "Mensajes a medianoche"}),
    (165.40, "II · La Caja Vacía", {"type": "narrative_animation", "narrativeScene": "tg_ch2_carrying_other_stones", "cameraShot": "wide", "beatPhase": "mid", "accentText": "Evitar cinco segundos incómodos"}),
    (170.90, "II · La Caja Vacía", {"type": "narrative_animation", "narrativeScene": "tg_ch2_mask_good_person", "cameraShot": "closeup", "beatPhase": "climax", "accentText": "Miedo a decepcionar"}),

    # ---- CAPÍTULO III · QUINCE MINUTOS (170.90 – 242.15s · 16 cortes: #43..#58) ----
    (174.10, "III · Quince Minutos", {"type": "motion_graphic_visual", "blueprintPreset": "tg_chapter_card", "accentText": "III · Quince Minutos"}),
    (179.06, "III · Quince Minutos", {"type": "narrative_animation", "narrativeScene": "tg_ch3_fifteen_min_macro", "cameraShot": "closeup", "beatPhase": "climax", "accentText": "La aguja temblaba"}),
    (182.99, "III · Quince Minutos", {"type": "broll_video", "assetId": "pm03_broll_dark_lantern"}),
    (187.49, "III · Quince Minutos", {"type": "narrative_animation", "narrativeScene": "tg_ch3_cross_cold_street", "cameraShot": "wide", "beatPhase": "start", "accentText": "Cruzó la calle helada"}),
    (191.40, "III · Quince Minutos", {"type": "narrative_animation", "narrativeScene": "tg_ch3_knock_aurelio_door", "cameraShot": "closeup", "beatPhase": "mid", "accentText": "Pedir ayuda por primera vez"}),
    (196.87, "III · Quince Minutos", {"type": "narrative_animation", "narrativeScene": "tg_ch3_crack_in_door", "cameraShot": "medium", "beatPhase": "mid", "accentText": "«Hoy estoy ocupadísimo»"}),
    (200.60, "III · Quince Minutos", {"type": "narrative_animation", "narrativeScene": "tg_ch3_door_slams_shut", "cameraShot": "medium", "beatPhase": "climax", "accentText": "Y cerró la puerta"}),
    (206.31, "III · Quince Minutos", {"type": "narrative_animation", "narrativeScene": "tg_ch3_plaza_walk_ghost", "cameraShot": "wide", "beatPhase": "start", "accentText": "Nadie se detuvo"}),
    (211.80, "III · Quince Minutos", {"type": "narrative_animation", "narrativeScene": "tg_ch3_ghost_through_mist", "cameraShot": "medium", "beatPhase": "mid", "accentText": "Una sombra más en la niebla"}),
    (215.64, "III · Quince Minutos", {"type": "broll_video", "assetId": "pm03_broll_mist_night"}),
    (220.34, "III · Quince Minutos", {"type": "narrative_animation", "narrativeScene": "tg_ch3_wet_bench_alone", "cameraShot": "wide", "beatPhase": "mid", "accentText": "En un banco húmedo"}),
    (225.20, "III · Quince Minutos", {"type": "narrative_animation", "narrativeScene": "tg_ch3_sofia_arrives", "cameraShot": "wide", "beatPhase": "start", "accentText": "Sofía caminaba sin apuro"}),
    (229.80, "III · Quince Minutos", {"type": "narrative_animation", "narrativeScene": "tg_ch3_two_warm_mugs", "cameraShot": "closeup", "beatPhase": "mid", "accentText": "Ella no le pidió nada"}),
    (234.20, "III · Quince Minutos", {"type": "narrative_animation", "narrativeScene": "tg_ch3_sofia_looks_watch", "cameraShot": "medium", "beatPhase": "mid", "accentText": "Miró su reloj apagado"}),
    (237.90, "III · Quince Minutos", {"type": "narrative_animation", "narrativeScene": "tg_ch3_sofia_truth_closeup", "cameraShot": "closeup", "beatPhase": "climax", "accentText": "«Tú te abandonaste hace meses»"}),
    # MG #2 cinematográfico (split 2 tiempos)
    (242.15, "III · Quince Minutos", {"type": "motion_graphic_visual", "blueprintPreset": "tg_mg_yes_fear_vs_no_peace", "accentText": "Sí por culpa vs No tranquilo"}),

    # ---- CAPÍTULO IV · EL PRIMER «NO» (242.15 – 309.80s · 14 cortes: #59..#72) ----
    (245.30, "IV · El Primer «No»", {"type": "motion_graphic_visual", "blueprintPreset": "tg_chapter_card", "accentText": "IV · El Primer «No»"}),
    (248.40, "IV · El Primer «No»", {"type": "narrative_animation", "narrativeScene": "tg_ch4_morning_four_hours", "cameraShot": "medium", "beatPhase": "start", "accentText": "Apenas cuatro horas"}),
    # #61 — Tres golpes secos en su puerta (audio: 247.58–251.82)
    (252.60, "IV · El Primer «No»", {"type": "narrative_animation", "narrativeScene": "tg_ch4_three_knocks", "cameraShot": "closeup", "beatPhase": "climax", "accentText": "Tres golpes secos"}),
    (258.60, "IV · El Primer «No»", {"type": "narrative_animation", "narrativeScene": "tg_ch4_aurelio_papers", "cameraShot": "medium", "beatPhase": "mid", "accentText": "«Tú siempre puedes»"}),
    (264.60, "IV · El Primer «No»", {"type": "narrative_animation", "narrativeScene": "tg_ch4_hand_to_pocket", "cameraShot": "closeup", "beatPhase": "start", "accentText": "La mano fue al bolsillo"}),
    (270.60, "IV · El Primer «No»", {"type": "narrative_animation", "narrativeScene": "tg_ch4_fear_whispers", "cameraShot": "closeup", "beatPhase": "mid", "accentText": "El susurro del miedo"}),
    (276.60, "IV · El Primer «No»", {"type": "narrative_animation", "narrativeScene": "tg_ch4_deep_breath_empty_hand", "cameraShot": "closeup", "beatPhase": "mid", "accentText": "Sacó la mano vacía"}),
    (282.58, "IV · El Primer «No»", {"type": "narrative_animation", "narrativeScene": "tg_ch4_eye_to_eye_firm", "cameraShot": "medium", "beatPhase": "climax", "accentText": "Sin diez excusas inventadas"}),
    # #67 — «Hoy no puedo, Aurelio» (audio: 282.58–286.78)
    (286.40, "IV · El Primer «No»", {"type": "kinetic_type", "headline": "HOY NO PUEDO", "background": "boiling_paper"}),
    # #68 — CORTE TOTAL DE MÚSICA: Silencio incómodo de 3 segundos (audio: 286.78–290.49)
    (290.80, "IV · El Primer «No»", {"type": "narrative_animation", "narrativeScene": "tg_ch4_three_sec_silence", "cameraShot": "wide", "beatPhase": "mid", "accentText": "Tres segundos de silencio"}),
    (295.45, "IV · El Primer «No»", {"type": "narrative_animation", "narrativeScene": "tg_ch4_aurelio_walks_away", "cameraShot": "wide", "beatPhase": "start", "accentText": "Se dio media vuelta"}),
    (299.60, "IV · El Primer «No»", {"type": "narrative_animation", "narrativeScene": "tg_ch4_house_still_standing", "cameraShot": "wide", "beatPhase": "mid", "accentText": "La casa no se derrumbó"}),
    (303.80, "IV · El Primer «No»", {"type": "broll_video", "assetId": "pm03_broll_ticking_gold"}),
    # #72 — SFX NÍTIDO DE "tic... tac" en silencio absoluto (audio "tic... tac": 304.37–305.55)
    (309.80, "IV · El Primer «No»", {"type": "narrative_animation", "narrativeScene": "tg_ch4_watch_ticks_color", "cameraShot": "closeup", "beatPhase": "climax", "accentText": "Tic... tac"}),

    # ---- EPÍLOGO · UN «SÍ» VERDADERO (309.80 – 352.45s · 10 cortes: #73..#82 — Música cálida + B-roll cálido SOLO AQUÍ) ----
    (313.04, "Epílogo · Un «Sí» Verdadero", {"type": "motion_graphic_visual", "blueprintPreset": "tg_chapter_card", "accentText": "Epílogo · Un «Sí» Verdadero"}),
    (317.80, "Epílogo · Un «Sí» Verdadero", {"type": "narrative_animation", "narrativeScene": "tg_epi_sofia_window", "cameraShot": "medium", "beatPhase": "start", "accentText": "Una tarde distinta"}),
    (322.20, "Epílogo · Un «Sí» Verdadero", {"type": "narrative_animation", "narrativeScene": "tg_epi_martin_checks_watch", "cameraShot": "closeup", "beatPhase": "mid", "accentText": "Tiempo y ganas de sobra"}),
    (326.80, "Epílogo · Un «Sí» Verdadero", {"type": "narrative_animation", "narrativeScene": "tg_epi_fixing_together", "cameraShot": "wide", "beatPhase": "mid", "accentText": "Un «sí» verdadero"}),
    (330.60, "Epílogo · Un «Sí» Verdadero", {"type": "broll_video", "assetId": "pm03_broll_warm_sunset"}),
    (334.80, "Epílogo · Un «Sí» Verdadero", {"type": "narrative_animation", "narrativeScene": "tg_epi_scale_yes_no", "cameraShot": "wide", "beatPhase": "climax", "accentText": "Libre de decir «no»"}),
    (338.20, "Epílogo · Un «Sí» Verdadero", {"type": "kinetic_type", "headline": "TU TIEMPO IMPORTA", "background": "boiling_paper"}),
    (342.80, "Epílogo · Un «Sí» Verdadero", {"type": "narrative_animation", "narrativeScene": "tg_epi_martin_solid_reflection", "cameraShot": "medium", "beatPhase": "mid", "accentText": "Recuerda el reloj de Martín"}),
    (347.20, "Epílogo · Un «Sí» Verdadero", {"type": "broll_video", "assetId": "pm03_broll_sunrise_town"}),
    (round(total_sec, 2), "Epílogo · Un «Sí» Verdadero", {"type": "narrative_animation", "narrativeScene": "tg_epi_walk_dawn_peace", "cameraShot": "wide", "beatPhase": "climax", "accentText": "Empezando por ti"}),
    # ---- OUTRO PANTALLA FINAL BRRUMARIO (~7.0s para tarjetas de otros videos) ----
    (round(total_sec + 7.0, 2), "Outro · Brrumario", {"type": "motion_graphic_visual", "blueprintPreset": "tg_outro_endscreen", "accentText": "Más parábolas en Brrumario"}),
]

assert len(TIMELINE_82) == 83, f"Se requieren exactamente 83 cortes (82 historia + 1 outro 7s), hay {len(TIMELINE_82)}"

blocks = []
cursor = 0.0
for idx, (end_s, ch, payload) in enumerate(TIMELINE_82, start=1):
    dur = end_s - cursor
    max_lim = 7.5 if payload.get("blueprintPreset") == "tg_outro_endscreen" else 6.05
    assert dur > 1.0, f"Duración demasiado corta en b{idx:03d}: {dur:.2f}s"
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

# Verificar recuentos exactos: 60 SVG, 9 B-roll, 2 MG, 6 placas de capítulo, 5 kinetic + 1 outro 7s
svg_blocks = [b for b in blocks if b["type"] == "narrative_animation"]
broll_blocks = [b for b in blocks if b["type"] == "broll_video"]
card_blocks = [b for b in blocks if b["type"] == "motion_graphic_visual" and b.get("blueprintPreset") == "tg_chapter_card"]
outro_blocks = [b for b in blocks if b.get("blueprintPreset") == "tg_outro_endscreen"]
mg_blocks = [b for b in blocks if b["type"] == "motion_graphic_visual" and b.get("blueprintPreset") not in ("tg_chapter_card", "tg_outro_endscreen")]
kin_blocks = [b for b in blocks if b["type"] == "kinetic_type"]

assert len(svg_blocks) == 60, f"SVG={len(svg_blocks)} != 60"
assert len(broll_blocks) == 9, f"B-roll={len(broll_blocks)} != 9"
assert len(mg_blocks) == 2, f"MG={len(mg_blocks)} != 2"
assert len(card_blocks) == 6, f"Cards={len(card_blocks)} != 6"
assert len(kin_blocks) == 5, f"Kin={len(kin_blocks)} != 5"
assert len(outro_blocks) == 1, f"Outro={len(outro_blocks)} != 1"
assert len({b["narrativeScene"] for b in svg_blocks}) == 60, "Hay escenas SVG repetidas!"
assert len({b["assetId"] for b in broll_blocks}) == 9, "Hay B-roll repetidos!"

# Guardar storyboard.json
with open(STORYBOARD_PATH, "w", encoding="utf-8") as f:
    json.dump({"episodeId": "pm03-el-hombre-que-regalaba-sus-horas", "fps": fps, "blocks": blocks}, f, indent=2, ensure_ascii=False)

# Actualizar assets-manifest.json
with open(MANIFEST_PATH, "r", encoding="utf-8") as f:
    manifest = json.load(f)

manifest["broll"] = {cid: f"broll/{cid}.mp4" for cid in CHOSEN_BROLL_MAP.keys()}
manifest["music"] = [
    {"file": "music/pm03/01_pm03_night_piano.mp3",        "mood": "nocturnal_piano",     "credit": "Original Minimalist Nocturnal Piano (CC0 / Sintetizado local)"},
    {"file": "music/pm03/02_pm03_melancholy_strings.mp3", "mood": "melancholy_strings",  "credit": "Original Melancholic Strings & Sparse Piano (CC0 / Sintetizado local)"},
    {"file": "music/pm03/03_pm03_tense_morning_piano.mp3","mood": "tense_minimal_piano", "credit": "Original Hushed Minimal Piano (CC0 / Sintetizado local)"},
    {"file": "music/pm03/04_pm03_epilogue_warm.mp3",      "mood": "warm_epilogue",       "credit": "Cheel - Blue Dream (YouTube Audio Library)"},
]
with open(MANIFEST_PATH, "w", encoding="utf-8") as f:
    json.dump(manifest, f, indent=2, ensure_ascii=False)

final_video_sec = round(total_sec + 7.0, 2)
# Dirección sonora EXACTA en episode-config.json:
ep_cfg = {
    "episodeId": "pm03-el-hombre-que-regalaba-sus-horas",
    "channel": "parabolas_modernas",
    "channelName": "Brrumario",
    "durationSec": final_video_sec,
    "defaultOutfitColor": "#2E3642",
    "actTransitions": [39.27, 99.71, 170.90, 242.15, 309.80],
    "musicSegments": [
        {"file": "music/pm03/01_pm03_night_piano.mp3",         "startSec": 0.0,    "endSec": 99.71,  "volume": 0.13},
        {"file": "music/pm03/02_pm03_melancholy_strings.mp3",  "startSec": 99.71,  "endSec": 242.15, "volume": 0.13},
        {"file": "music/pm03/03_pm03_tense_morning_piano.mp3", "startSec": 242.15, "endSec": 286.40, "volume": 0.12},
        # SILENCIO MUSICAL TOTAL: 286.40s -> 309.80s (#68 silencio 3s .. #72 SFX tic-tac)
        {"file": "music/pm03/04_pm03_epilogue_warm.mp3",       "startSec": 309.80, "endSec": final_video_sec, "volume": 0.14},
    ],
}
with open(EP_CONFIG_PATH, "w", encoding="utf-8") as f:
    json.dump(ep_cfg, f, indent=2, ensure_ascii=False)

# Créditos para Brrumario
os.makedirs(os.path.dirname(CREDITS_PATH), exist_ok=True)
credits = [
    "Créditos de Recursos Libres de Derechos — Brrumario (pm03-el-hombre-que-regalaba-sus-horas)",
    "==========================================================================================",
    "",
    "Música (100% libre de Content ID — dirección nocturna minimalista a cálida en Epílogo):",
    *[f"  - {m['file']}: {m['credit']}" for m in manifest["music"]],
    "",
    "Efectos de sonido (CC0 / Sintetizado local 44.1 kHz):",
    "  - public/sfx/clock_tictac.wav (tic-tac mecánico de reloj de bolsillo en corte #72)",
    "  - public/sfx/door_knock.wav (tres golpes secos en puerta de madera)",
    "  - public/sfx/door_close.wav (cierre de puerta)",
    "  - public/sfx/coin_clink.wav (moneda dorada de tiempo)",
    "",
    "B-roll atmosférico (Mixkit — Licencia libre / CC0, 9 clips únicos):",
    *[f"  - public/broll/{cid}.mp4" for cid in CHOSEN_BROLL_MAP.keys()],
    "",
    "Personajes y 60 animaciones 2D:",
    "  - 100% código SVG original generado en Remotion (cero imágenes IA).",
    "",
    "Voz en off:",
    "  - Gemini 3.8 Flash TTS (voz masculina Charon, estilo narrador chileno).",
    "",
]
with open(CREDITS_PATH, "w", encoding="utf-8") as f:
    f.write("\n".join(credits))

max_dur = max(b["endSec"] - b["startSec"] for b in blocks)
print(
    f"[storyboard] pm03 Brrumario OK: {len(blocks)} cortes EXACTOS | dur={total_sec:.2f}s | max={max_dur:.2f}s | "
    f"SVG=60 únicos | B-roll=9 únicos | MG=2 | Cards=6 | Kin=5 | Silencio musical=[286.40s..309.80s]"
)
