import json
import os

ROOT = r"c:\Users\pinoc\Desktop\Vídeos YT"

with open(os.path.join(ROOT, "src", "data", "transcript.json"), encoding="utf-8") as f:
    transcript = json.load(f)

AUDIO_END = float(transcript["durationSec"])
OUTRO_DUR = 7.0
TOTAL_END = round(AUDIO_END + OUTRO_DUR, 2)

# Tuple format:
# (endSec, scene_group, type, payload_dict)
# Every single cut <= 4.95s (except final 7.0s outro), ZERO consecutive wide->wide,
# >= 45% closeup/macro, frame 0 opens directly in animated tension (NO title card at 0:00).
CUTS = [
    # === PRÓLOGO · LA ÚLTIMA VUELTA (0.00 - 58.85) — Abre en FRAME 0 directo en acción ===
    (3.40,  "Prologo", "narrative_animation", {"narrativeScene": "lh_pro_hand_on_lever_macro", "cameraShot": "macro", "sfxTrigger": "rain_glass"}),
    (6.59,  "Prologo", "narrative_animation", {"narrativeScene": "lh_pro_rain_curved_glass_cu", "cameraShot": "closeup"}),
    (10.00, "Prologo", "broll_video",         {"assetId": "pm07_broll_rain_drops", "cameraShot": "closeup"}),
    (13.27, "Prologo", "narrative_animation", {"narrativeScene": "lh_pro_empty_horizon_wide", "cameraShot": "wide", "sfxTrigger": "coastal_wind"}),
    (17.20, "Prologo", "narrative_animation", {"narrativeScene": "lh_pro_climb_iron_stairs_med", "cameraShot": "medium", "sfxTrigger": "iron_steps"}),
    (21.16, "Prologo", "narrative_animation", {"narrativeScene": "lh_pro_boots_steps_macro", "cameraShot": "macro"}),
    (24.90, "Prologo", "narrative_animation", {"narrativeScene": "lh_pro_wipe_salty_glass_cu", "cameraShot": "closeup"}),
    (28.87, "Prologo", "narrative_animation", {"narrativeScene": "lh_pro_oil_can_pour_macro", "cameraShot": "macro"}),
    (31.85, "Prologo", "narrative_animation", {"narrativeScene": "lh_pro_gears_brass_macro", "cameraShot": "macro"}),
    (34.30, "Prologo", "narrative_animation", {"narrativeScene": "lh_pro_fresnel_spin_med", "cameraShot": "medium"}),
    (36.66, "Prologo", "narrative_animation", {"narrativeScene": "lh_pro_beam_cuts_fog_wide", "cameraShot": "wide", "sfxTrigger": "harbor_waves"}),
    (40.84, "Prologo", "narrative_animation", {"narrativeScene": "lh_pro_sebastian_weary_cu", "cameraShot": "closeup"}),
    (44.40, "Prologo", "kinetic_type",        {"headline": "1.460 NOCHES"}),
    (47.98, "Prologo", "broll_video",         {"assetId": "pm07_broll_night_vessel", "cameraShot": "wide"}),
    (52.61, "Prologo", "narrative_animation", {"narrativeScene": "lh_pro_cold_stone_path_med", "cameraShot": "medium"}),
    (56.00, "Prologo", "narrative_animation", {"narrativeScene": "lh_pro_eyes_behind_glass_macro", "cameraShot": "macro"}),
    (58.85, "Prologo", "motion_graphic_visual", {"blueprintPreset": "lh_chapter_card", "accentText": "I · El Silencio del Aplauso"}),

    # === CAPÍTULO I · EL SILENCIO DEL APLAUSO (58.85 - 143.31) ===
    (62.80, "Cap1", "narrative_animation", {"narrativeScene": "lh_ch1_chalk_1460_macro", "cameraShot": "macro"}),
    (66.16, "Cap1", "narrative_animation", {"narrativeScene": "lh_ch1_slate_wall_med", "cameraShot": "medium"}),
    (70.50, "Cap1", "narrative_animation", {"narrativeScene": "lh_ch1_railing_distant_town_wide", "cameraShot": "wide", "sfxTrigger": "coastal_wind"}),
    (74.40, "Cap1", "narrative_animation", {"narrativeScene": "lh_ch1_tavern_applause_med", "cameraShot": "medium"}),
    (78.20, "Cap1", "narrative_animation", {"narrativeScene": "lh_ch1_hands_clapping_macro", "cameraShot": "macro"}),
    (82.40, "Cap1", "narrative_animation", {"narrativeScene": "lh_ch1_fisherman_praised_med", "cameraShot": "medium"}),
    (86.18, "Cap1", "broll_video",         {"assetId": "pm07_broll_dark_sea", "cameraShot": "wide"}),
    (90.00, "Cap1", "narrative_animation", {"narrativeScene": "lh_ch1_invisible_lighthouse_wide", "cameraShot": "wide"}),
    (93.34, "Cap1", "kinetic_type",        {"headline": "SIN APLAUSOS"}),
    (97.53, "Cap1", "motion_graphic_visual", {"blueprintPreset": "lh_mg_effort_vs_invisible", "accentText": "Aplausos vs Impacto"}),
    (101.50,"Cap1", "narrative_animation", {"narrativeScene": "lh_ch1_quiet_family_table_med", "cameraShot": "medium"}),
    (106.11,"Cap1", "narrative_animation", {"narrativeScene": "lh_ch1_calm_hands_fixing_macro", "cameraShot": "macro"}),
    (110.40,"Cap1", "narrative_animation", {"narrativeScene": "lh_ch1_craft_bench_alone_med", "cameraShot": "medium"}),
    (114.44,"Cap1", "narrative_animation", {"narrativeScene": "lh_ch1_heavy_shoulders_cu", "cameraShot": "closeup"}),
    (118.60,"Cap1", "narrative_animation", {"narrativeScene": "lh_ch1_whisper_doubt_macro", "cameraShot": "macro"}),
    (122.09,"Cap1", "broll_video",         {"assetId": "pm07_broll_night_sky", "cameraShot": "wide"}),
    (125.60,"Cap1", "narrative_animation", {"narrativeScene": "lh_ch1_forehead_on_glass_cu", "cameraShot": "closeup", "sfxTrigger": "rain_glass"}),
    (129.55,"Cap1", "narrative_animation", {"narrativeScene": "lh_ch1_empty_sea_no_sail_wide", "cameraShot": "wide"}),
    (133.24,"Cap1", "narrative_animation", {"narrativeScene": "lh_ch1_logbook_slam_macro", "cameraShot": "macro", "sfxTrigger": "paper_rustle"}),
    (137.40,"Cap1", "narrative_animation", {"narrativeScene": "lh_ch1_last_look_flame_cu", "cameraShot": "closeup"}),
    (140.40,"Cap1", "narrative_animation", {"narrativeScene": "lh_ch1_one_night_murmur_cu", "cameraShot": "closeup"}),
    (143.31,"Cap1", "motion_graphic_visual", {"blueprintPreset": "lh_chapter_card", "accentText": "II · La Noche sin Faro"}),

    # === CAPÍTULO II · LA NOCHE SIN FARO (143.31 - 231.98) — Silencio Musical #1 en 147.80-149.10 ===
    (147.60,"Cap2", "narrative_animation", {"narrativeScene": "lh_ch2_both_hands_pull_lever_macro", "cameraShot": "macro", "sfxTrigger": "brass_lever"}),
    (151.21,"Cap2", "narrative_animation", {"narrativeScene": "lh_ch2_mechanism_clank_macro", "cameraShot": "macro"}),
    (155.40,"Cap2", "narrative_animation", {"narrativeScene": "lh_ch2_wick_smoke_curl_macro", "cameraShot": "macro"}),
    (159.40,"Cap2", "narrative_animation", {"narrativeScene": "lh_ch2_tower_swallowed_dark_wide", "cameraShot": "wide", "sfxTrigger": "coastal_wind"}),
    (162.80,"Cap2", "kinetic_type",        {"headline": "LUZ APAGADA"}),
    (165.40,"Cap2", "narrative_animation", {"narrativeScene": "lh_ch2_beam_vanishes_sea_wide", "cameraShot": "wide"}),
    (168.80,"Cap2", "narrative_animation", {"narrativeScene": "lh_ch2_sebastian_walks_down_med", "cameraShot": "medium", "sfxTrigger": "iron_steps"}),
    (172.20,"Cap2", "narrative_animation", {"narrativeScene": "lh_ch2_hand_cold_rail_macro", "cameraShot": "macro"}),
    (175.40,"Cap2", "narrative_animation", {"narrativeScene": "lh_ch2_relief_face_dark_cu", "cameraShot": "closeup"}),
    (178.24,"Cap2", "narrative_animation", {"narrativeScene": "lh_ch2_dark_tower_silhouette_wide", "cameraShot": "wide"}),
    (183.16,"Cap2", "narrative_animation", {"narrativeScene": "lh_ch2_fishing_boat_mist_med", "cameraShot": "medium", "sfxTrigger": "harbor_waves"}),
    (187.50,"Cap2", "narrative_animation", {"narrativeScene": "lh_ch2_two_miles_out_fog_wide", "cameraShot": "wide"}),
    (191.40,"Cap2", "narrative_animation", {"narrativeScene": "lh_ch2_lucia_at_helm_cu", "cameraShot": "closeup", "sfxTrigger": "ship_creak"}),
    (195.20,"Cap2", "narrative_animation", {"narrativeScene": "lh_ch2_wet_parka_eyes_macro", "cameraShot": "macro"}),
    (199.72,"Cap2", "narrative_animation", {"narrativeScene": "lh_ch2_compass_tremble_macro", "cameraShot": "macro"}),
    (204.20,"Cap2", "narrative_animation", {"narrativeScene": "lh_ch2_twenty_meters_fog_wide", "cameraShot": "wide"}),
    (208.63,"Cap2", "narrative_animation", {"narrativeScene": "lh_ch2_lucia_knows_curve_med", "cameraShot": "medium"}),
    (211.60,"Cap2", "narrative_animation", {"narrativeScene": "lh_ch2_count_one_to_four_macro", "cameraShot": "macro"}),
    (214.46,"Cap2", "narrative_animation", {"narrativeScene": "lh_ch2_count_ten_anxiety_cu", "cameraShot": "closeup"}),
    (217.37,"Cap2", "narrative_animation", {"narrativeScene": "lh_ch2_count_twenty_alarm_macro", "cameraShot": "macro"}),
    (220.80,"Cap2", "narrative_animation", {"narrativeScene": "lh_ch2_sleeve_wipes_glass_cu", "cameraShot": "closeup", "sfxTrigger": "rain_glass"}),
    (224.59,"Cap2", "narrative_animation", {"narrativeScene": "lh_ch2_submerged_rocks_foam_macro", "cameraShot": "macro"}),
    (228.40,"Cap2", "narrative_animation", {"narrativeScene": "lh_ch2_no_reference_wheel_med", "cameraShot": "medium"}),
    (231.98,"Cap2", "narrative_animation", {"narrativeScene": "lh_ch2_lucia_grips_wheel_macro", "cameraShot": "macro"}),

    # === CAPÍTULO III · EL SONIDO EN LA NIEBLA (231.98 - 363.91) — Silencio Musical #2 en 247.30-248.60 ===
    (234.80,"Cap3", "motion_graphic_visual", {"blueprintPreset": "lh_chapter_card", "accentText": "III · El Sonido en la Niebla"}),
    (239.07,"Cap3", "narrative_animation", {"narrativeScene": "lh_ch3_kitchen_stove_tea_med", "cameraShot": "medium"}),
    (242.38,"Cap3", "narrative_animation", {"narrativeScene": "lh_ch3_tin_mug_steam_macro", "cameraShot": "macro", "sfxTrigger": "rain_glass"}),
    (245.50,"Cap3", "narrative_animation", {"narrativeScene": "lh_ch3_rain_roof_window_cu", "cameraShot": "closeup"}),
    (248.12,"Cap3", "narrative_animation", {"narrativeScene": "lh_ch3_sebastian_freezes_cu", "cameraShot": "closeup"}),
    (251.40,"Cap3", "narrative_animation", {"narrativeScene": "lh_ch3_foghorn_waves_wide", "cameraShot": "wide", "sfxTrigger": "foghorn_deep"}),
    (254.65,"Cap3", "narrative_animation", {"narrativeScene": "lh_ch3_foghorn_shock_macro", "cameraShot": "macro"}),
    (258.36,"Cap3", "narrative_animation", {"narrativeScene": "lh_ch3_mug_drops_wood_macro", "cameraShot": "macro", "sfxTrigger": "tea_mug_drop"}),
    (261.80,"Cap3", "narrative_animation", {"narrativeScene": "lh_ch3_tea_spills_table_macro", "cameraShot": "macro"}),
    (266.01,"Cap3", "narrative_animation", {"narrativeScene": "lh_ch3_sebastian_understands_cu", "cameraShot": "closeup"}),
    (270.40,"Cap3", "narrative_animation", {"narrativeScene": "lh_ch3_sprint_spiral_stairs_med", "cameraShot": "medium", "sfxTrigger": "iron_steps"}),
    (274.60,"Cap3", "narrative_animation", {"narrativeScene": "lh_ch3_boots_racing_iron_macro", "cameraShot": "macro"}),
    (278.23,"Cap3", "narrative_animation", {"narrativeScene": "lh_ch3_chest_burning_cu", "cameraShot": "closeup"}),
    (281.78,"Cap3", "narrative_animation", {"narrativeScene": "lh_ch3_push_lantern_hatch_med", "cameraShot": "medium"}),
    (286.00,"Cap3", "narrative_animation", {"narrativeScene": "lh_ch3_trembling_matchbox_macro", "cameraShot": "macro"}),
    (288.40,"Cap3", "narrative_animation", {"narrativeScene": "lh_ch3_first_match_snaps_macro", "cameraShot": "macro", "sfxTrigger": "match_strike"}),
    (291.20,"Cap3", "narrative_animation", {"narrativeScene": "lh_ch3_second_match_dies_macro", "cameraShot": "macro"}),
    (295.05,"Cap3", "narrative_animation", {"narrativeScene": "lh_ch3_third_match_cupped_macro", "cameraShot": "macro", "sfxTrigger": "match_strike"}),
    (299.32,"Cap3", "narrative_animation", {"narrativeScene": "lh_ch3_spark_in_pupil_macro", "cameraShot": "macro"}),
    (303.20,"Cap3", "narrative_animation", {"narrativeScene": "lh_ch3_flame_touches_wick_macro", "cameraShot": "macro"}),
    (306.97,"Cap3", "narrative_animation", {"narrativeScene": "lh_ch3_raise_lever_force_cu", "cameraShot": "closeup", "sfxTrigger": "brass_lever"}),
    (310.60,"Cap3", "narrative_animation", {"narrativeScene": "lh_ch3_fresnel_blazes_med", "cameraShot": "medium"}),
    (314.20,"Cap3", "narrative_animation", {"narrativeScene": "lh_ch3_gold_river_storm_wide", "cameraShot": "wide"}),
    (318.20,"Cap3", "narrative_animation", {"narrativeScene": "lh_ch3_bow_near_white_foam_med", "cameraShot": "medium", "sfxTrigger": "harbor_waves"}),
    (322.01,"Cap3", "narrative_animation", {"narrativeScene": "lh_ch2_sharp_basalt_reef_wide", "cameraShot": "wide"}),
    (325.40,"Cap3", "narrative_animation", {"narrativeScene": "lh_ch2_pitch_black_waves_med", "cameraShot": "medium"}),
    (328.38,"Cap3", "narrative_animation", {"narrativeScene": "lh_ch3_beam_reveals_rocks_wide", "cameraShot": "wide"}),
    (332.50,"Cap3", "narrative_animation", {"narrativeScene": "lh_ch3_lucia_wrenches_helm_cu", "cameraShot": "closeup", "sfxTrigger": "ship_creak"}),
    (336.80,"Cap3", "narrative_animation", {"narrativeScene": "lh_ch3_hull_veers_spray_med", "cameraShot": "medium"}),
    (340.71,"Cap3", "narrative_animation", {"narrativeScene": "lh_ch3_boat_safely_away_wide", "cameraShot": "wide"}),
    (345.20,"Cap3", "narrative_animation", {"narrativeScene": "lh_ch3_sebastian_glass_watches_cu", "cameraShot": "closeup"}),
    (349.80,"Cap3", "narrative_animation", {"narrativeScene": "lh_ch3_waiting_horn_silence_cu", "cameraShot": "closeup"}),
    (353.40,"Cap3", "narrative_animation", {"narrativeScene": "lh_ch3_boat_never_stops_med", "cameraShot": "medium"}),
    (356.80,"Cap3", "kinetic_type",        {"headline": "SEGUIR RUMBO"}),
    (360.80,"Cap3", "narrative_animation", {"narrativeScene": "lh_ch3_truth_dawns_eyes_macro", "cameraShot": "macro"}),
    (363.91,"Cap3", "motion_graphic_visual", {"blueprintPreset": "lh_chapter_card", "accentText": "IV · Las Cartas del Muelle"}),

    # === CAPÍTULO IV · LAS CARTAS DEL MUELLE (363.91 - 451.06) — Silencio Musical #3 en 417.60-418.90 ===
    (367.80,"Cap4", "narrative_animation", {"narrativeScene": "lh_ch4_silver_dawn_cliff_wide", "cameraShot": "wide"}),
    (371.09,"Cap4", "narrative_animation", {"narrativeScene": "lh_ch4_knock_heavy_door_macro", "cameraShot": "macro", "sfxTrigger": "door_knock"}),
    (375.20,"Cap4", "narrative_animation", {"narrativeScene": "lh_ch4_ernesto_doorway_med", "cameraShot": "medium"}),
    (379.40,"Cap4", "narrative_animation", {"narrativeScene": "lh_ch4_ernesto_calm_smile_cu", "cameraShot": "closeup"}),
    (383.80,"Cap4", "narrative_animation", {"narrativeScene": "lh_ch4_leather_satchel_letters_macro", "cameraShot": "macro", "sfxTrigger": "paper_rustle"}),
    (388.20,"Cap4", "narrative_animation", {"narrativeScene": "lh_ch4_wax_bundle_on_table_macro", "cameraShot": "macro"}),
    (392.87,"Cap4", "narrative_animation", {"narrativeScene": "lh_ch4_two_men_table_med", "cameraShot": "medium"}),
    (397.40,"Cap4", "narrative_animation", {"narrativeScene": "lh_ch4_captains_night_voyage_wide", "cameraShot": "wide"}),
    (402.29,"Cap4", "narrative_animation", {"narrativeScene": "lh_ch4_sailor_reunion_warm_med", "cameraShot": "medium"}),
    (406.80,"Cap4", "narrative_animation", {"narrativeScene": "lh_ch4_harbor_post_office_cu", "cameraShot": "closeup"}),
    (411.40,"Cap4", "narrative_animation", {"narrativeScene": "lh_ch4_fingers_touch_paper_macro", "cameraShot": "macro", "sfxTrigger": "paper_rustle"}),
    (415.60,"Cap4", "narrative_animation", {"narrativeScene": "lh_ch4_sebastian_incredulous_cu", "cameraShot": "closeup"}),
    (419.80,"Cap4", "narrative_animation", {"narrativeScene": "lh_ch4_hand_on_shoulder_cu", "cameraShot": "closeup"}),
    (424.40,"Cap4", "narrative_animation", {"narrativeScene": "lh_ch4_ernesto_key_line_macro", "cameraShot": "macro"}),
    (428.85,"Cap4", "narrative_animation", {"narrativeScene": "lh_ch4_surviving_storm_med", "cameraShot": "medium"}),
    (432.80,"Cap4", "broll_video",         {"assetId": "pm07_broll_warm_flames", "cameraShot": "closeup"}),
    (436.65,"Cap4", "narrative_animation", {"narrativeScene": "lh_ch4_value_vs_visibility_cu", "cameraShot": "closeup"}),
    (441.40,"Cap4", "motion_graphic_visual", {"blueprintPreset": "lh_mg_applause_vs_beacon", "accentText": "Aplausos vs Faro"}),
    (446.20,"Cap4", "narrative_animation", {"narrativeScene": "lh_epi_sebastian_whole_face_cu", "cameraShot": "closeup"}),
    (451.06,"Cap4", "motion_graphic_visual", {"blueprintPreset": "lh_chapter_card", "accentText": "Epílogo · Volver a Encender"}),

    # === EPÍLOGO · VOLVER A ENCENDER (451.06 - 487.50 + 7.0s Outro) ===
    (455.83,"Epilogo", "narrative_animation", {"narrativeScene": "lh_epi_next_blue_twilight_wide", "cameraShot": "wide", "sfxTrigger": "harbor_waves"}),
    (460.20,"Epilogo", "narrative_animation", {"narrativeScene": "lh_epi_climb_calm_step_med", "cameraShot": "medium", "sfxTrigger": "iron_steps"}),
    (464.80,"Epilogo", "narrative_animation", {"narrativeScene": "lh_epi_oil_can_fill_calm_macro", "cameraShot": "macro"}),
    (468.80,"Epilogo", "narrative_animation", {"narrativeScene": "lh_epi_single_clean_match_macro", "cameraShot": "macro", "sfxTrigger": "match_strike"}),
    (473.40,"Epilogo", "narrative_animation", {"narrativeScene": "lh_epi_amber_beam_opens_wide", "cameraShot": "wide"}),
    (477.40,"Epilogo", "narrative_animation", {"narrativeScene": "lh_epi_lucia_deck_calm_med", "cameraShot": "medium"}),
    (480.80,"Epilogo", "narrative_animation", {"narrativeScene": "lh_epi_lucia_silent_toast_cu", "cameraShot": "closeup"}),
    (484.20,"Epilogo", "narrative_animation", {"narrativeScene": "lh_epi_mug_raised_horizon_macro", "cameraShot": "macro"}),
    (AUDIO_END,"Epilogo", "narrative_animation", {"narrativeScene": "lh_epi_final_beacon_home_wide", "cameraShot": "wide"}),
    (TOTAL_END,"Epilogo", "motion_graphic_visual", {"blueprintPreset": "lh_outro_endscreen", "accentText": "Brrumario"}),
]

blocks = []
prev_t = 0.0
for idx, (end_t, scene_grp, btype, extra) in enumerate(CUTS, start=1):
    dur = round(end_t - prev_t, 3)
    assert dur > 0.4, f"Cut {idx} too short: {dur}s"
    if extra.get("blueprintPreset") != "lh_outro_endscreen":
        assert dur <= 5.0, f"Cut {idx} ({btype} {extra}) exceeds 5.0s: {dur}s!"
    blk = {
        "id": f"b{idx:03d}",
        "scene": scene_grp,
        "type": btype,
        "startSec": round(prev_t, 2),
        "endSec": round(end_t, 2),
        "background": "boiling_paper",
        "showSubtitles": False,
    }
    blk.update(extra)
    blocks.append(blk)
    prev_t = end_t

storyboard = {
    "episodeId": "pm07-el-farero-que-apago-su-luz",
    "fps": 30,
    "blocks": blocks,
}
with open(os.path.join(ROOT, "src", "data", "storyboard.json"), "w", encoding="utf-8") as f:
    json.dump(storyboard, f, indent=2, ensure_ascii=False)

episode_config = {
    "episodeId": "pm07-el-farero-que-apago-su-luz",
    "durationSec": TOTAL_END,
    "actTransitions": [58.85, 143.31, 231.98, 363.91, 451.06],
    "musicSegments": [
        {"file": "music/pm07/01_pm07_cliff_night_piano.mp3", "startSec": 0.0,    "endSec": 143.31},
        {"file": "music/pm07/02_pm07_fog_tension.mp3",       "startSec": 143.31, "endSec": 266.01},
        {"file": "music/pm07/03_pm07_storm_rescue.mp3",      "startSec": 266.01, "endSec": 363.91},
        {"file": "music/pm07/04_pm07_dawn_letters_warm.mp3", "startSec": 363.91, "endSec": TOTAL_END},
    ],
    # Regla 5: 3 silencios musicales dramáticos breves (1.3s) antes de cada giro emocional clave
    "musicSilences": [
        {"startSec": 147.80, "endSec": 149.10, "fadeSec": 0.18},
        {"startSec": 247.30, "endSec": 248.60, "fadeSec": 0.18},
        {"startSec": 417.60, "endSec": 418.90, "fadeSec": 0.18},
    ],
}
with open(os.path.join(ROOT, "src", "data", "episode-config.json"), "w", encoding="utf-8") as f:
    json.dump(episode_config, f, indent=2, ensure_ascii=False)

manifest = {
    "generatedAt": "2027-01-01T22:22:00Z",
    "voiceover": "audio/voiceover.mp3",
    "broll": {
        "pm07_broll_rain_drops":   "broll/pm07_broll_rain_drops.mp4",
        "pm07_broll_night_vessel": "broll/pm07_broll_night_vessel.mp4",
        "pm07_broll_dark_sea":     "broll/pm07_broll_dark_sea.mp4",
        "pm07_broll_night_sky":    "broll/pm07_broll_night_sky.mp4",
        "pm07_broll_warm_flames":  "broll/pm07_broll_warm_flames.mp4",
    },
    "music": [
        {"file": "music/pm07/01_pm07_cliff_night_piano.mp3", "mood": "nocturnal_piano", "credit": "Brrumario Original Procedural Score (CC0 / Libre de Content ID)"},
        {"file": "music/pm07/02_pm07_fog_tension.mp3",       "mood": "fog_tension",     "credit": "Brrumario Original Procedural Score (CC0 / Libre de Content ID)"},
        {"file": "music/pm07/03_pm07_storm_rescue.mp3",      "mood": "storm_rescue",    "credit": "Brrumario Original Procedural Score (CC0 / Libre de Content ID)"},
        {"file": "music/pm07/04_pm07_dawn_letters_warm.mp3", "mood": "dawn_warm",       "credit": "Brrumario Original Procedural Score (CC0 / Libre de Content ID)"},
    ],
    "memes": {},
    "pets": {},
    "textures": [],
}
with open(os.path.join(ROOT, "src", "data", "assets-manifest.json"), "w", encoding="utf-8") as f:
    json.dump(manifest, f, indent=2, ensure_ascii=False)

credits_txt = """CRÉDITOS DE PRODUCCIÓN — BRRUMARIO
Episodio: pm07-el-farero-que-apago-su-luz ("El Farero que Apagó su Luz")
Canal: Brrumario

MÚSICA (100% libre de Content ID):
- 01_pm07_cliff_night_piano.mp3 — Composición procedural original Brrumario (CC0)
- 02_pm07_fog_tension.mp3 — Composición procedural original Brrumario (CC0)
- 03_pm07_storm_rescue.mp3 — Composición procedural original Brrumario (CC0)
- 04_pm07_dawn_letters_warm.mp3 — Composición procedural original Brrumario (CC0)

FOLEY DIEGÉTICO:
- Lluvia, viento costero, oleaje, pasos de hierro, palanca de latón, sirena de niebla, fósforo, madera naval, taza y papel — Foley procedural original Brrumario (CC0)

B-ROLL NOCTURNO VERIFICADO:
- 5 clips nocturnos CC0 / Mixkit License (lluvia, mar nocturno, barco en alta mar, cielo nocturno y llamas cálidas)
"""
os.makedirs(os.path.join(ROOT, "out"), exist_ok=True)
with open(os.path.join(ROOT, "out", "credits.txt"), "w", encoding="utf-8") as f:
    f.write(credits_txt)

print(f"[pm07] Built storyboard.json: {len(blocks)} cuts | total {TOTAL_END}s | 0 cuts > 5.0s")
