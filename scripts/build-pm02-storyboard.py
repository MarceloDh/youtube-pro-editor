import json
import os

ROOT = r"c:\Users\pinoc\Desktop\Vídeos YT"
BROLL_DIR = os.path.join(ROOT, "public", "broll")
MANIFEST_PATH = os.path.join(ROOT, "src", "data", "assets-manifest.json")
TRANSCRIPT_PATH = os.path.join(ROOT, "src", "data", "transcript.json")
STORYBOARD_PATH = os.path.join(ROOT, "src", "data", "storyboard.json")
EP_CONFIG_PATH = os.path.join(ROOT, "src", "data", "episode-config.json")

# 1. Eliminar los 5 clips rechazados en auditoría visual
REJECTED = [
    "pm02_owl_bird",
    "pm02_owl_bird_2",
    "pm02_moon_sky_2",
    "pm02_match_flame_2",
    "pm02_footprints_walk_3",
]
for cid in REJECTED:
    p = os.path.join(BROLL_DIR, f"{cid}.mp4")
    if os.path.exists(p):
        os.remove(p)
        print(f"[clean] Removed rejected clip: {cid}.mp4")

# 19 clips visualmente verificados (cada uno se usará EXACTAMENTE 1 vez)
VERIFIED_BROLL = [
    "pm02_night_woods",       # 01: bosque oscuro con luna y niebla (Prólogo)
    "pm02_moon_sky",          # 02: luna entre nubes nocturnas (Prólogo)
    "pm02_alone_bench",       # 03: soledad silenciosa al anochecer (Prólogo)
    "pm02_footprints_walk",   # 04: viajero caminando por sendero (Acto I)
    "pm02_rain_leaves",       # 05: hojas húmedas en el bosque (Acto I)
    "pm02_mist_trees",        # 06: niebla espesa nocturna (Acto II)
    "pm02_footprints_walk_2", # 07: pasos en sendero solitario (Acto II)
    "pm02_rain_leaves_2",     # 08: follaje con niebla/lluvia (Acto II)
    "pm02_phone_night",       # 09: conectados pero solos / pantalla (Acto III)
    "pm02_alone_bench_2",     # 10: persona sola al atardecer (Acto III)
    "pm02_candle_dark",       # 11: una sola llama en la oscuridad (Acto IV)
    "pm02_match_flame",       # 12: fuego vivo contra fondo negro (Acto IV)
    "pm02_candle_dark_2",     # 13: múltiples luces cálidas encendiéndose (Acto V)
    "pm02_sunlight_trees",    # 14: mano abierta hacia la luz dorada (Acto V)
    "pm02_sunlight_trees_2",  # 15: rayos de sol atravesando nubes oscuras (Acto V)
    "pm02_sunlight_trees_3",  # 16: luz matinal sobre valle boscoso (Epílogo)
    "pm02_sunrise_woods",     # 17: amanecer dorado sobre el horizonte (Epílogo)
    "pm02_sunrise_woods_2",   # 18: cielo cálido de amanecer (Epílogo)
    "pm02_sunrise_woods_3",   # 19: sol naciente disipando la noche (Epílogo)
]

# Actualizar manifest limpio (solo los 19 clips verificados + objetos music con credit)
with open(MANIFEST_PATH, "r", encoding="utf-8") as f:
    manifest = json.load(f)

manifest["broll"] = {cid: f"broll/{cid}.mp4" for cid in VERIFIED_BROLL if os.path.exists(os.path.join(BROLL_DIR, f"{cid}.mp4"))}
manifest["music"] = [
    {"file": "music/pm02/01_prologue_bluedream.mp3", "mood": "prologue_mystery", "credit": "Cheel - Blue Dream (YouTube Audio Library)"},
    {"file": "music/pm02/02_ch1_morning.mp3", "mood": "forest_journey", "credit": "Edvard Grieg - Morning Mood (Public Domain)"},
    {"file": "music/pm02/03_ch2_musette.mp3", "mood": "night_tension", "credit": "Traditionnel Musette (Public Domain)"},
    {"file": "music/pm02/04_ch3_lacrimosa.mp3", "mood": "inner_conflict", "credit": "W.A. Mozart - Lacrimosa (Public Domain)"},
    {"file": "music/pm02/05_ch4_betterdays.mp3", "mood": "lantern_hope", "credit": "LAKEY INSPIRED - Better Days (CC)"},
    {"file": "music/pm02/06_epilogue_bluedream.mp3", "mood": "dawn_peace", "credit": "Cheel - Blue Dream (YouTube Audio Library)"},
]
with open(MANIFEST_PATH, "w", encoding="utf-8") as f:
    json.dump(manifest, f, indent=2, ensure_ascii=False)

with open(TRANSCRIPT_PATH, "r", encoding="utf-8") as f:
    tr = json.load(f)
total_sec = float(tr["durationSec"])
fps = 30

# Construir ~154 bloques narrativos literales (CERO reciclaje de B-roll, CERO badges en B-roll,
# CERO repetición de combinaciones sceneId+cameraShot+beatPhase+accentText, CERO bloques > 5.2s)
# Distribución narrativa por actos a lo largo de 599.34s:
#   Prólogo (0 - 68s): Gancho en el bosque oscuro, rama que cruje, la pregunta
#   Acto I  (68 - 172s): La Regla del Bosque, Elías entra con farol apagado
#   Acto II (172 - 282s): Pasos paralelos, el Cazador encapuchado, paranoia
#   Acto III(282 - 388s): Reflexión moderna, la armadura que bloquea el calor
#   Acto IV (388 - 492s): El fósforo, el farol en alto, el Cazador baja la capucha
#   Acto V  (492 - 556s): Clara enciende la otra luz, más luces en la colina
#   Epílogo (556 - 599.34s): El amanecer y la reflexión final

ACT_SPECS = [
    # (start_ratio, end_ratio, chapter_title, scenes_pool, brolls, mgs, kinetics)
    (
        0.00, 0.115,
        "Prólogo · El Bosque Oscuro",
        [
            ("df_night_forest_entry", "wide", "start", "Noche cerrada"),
            ("df_branch_snap_freeze", "closeup", "climax", "Un crujido seco"),
            ("df_night_forest_entry", "medium", "mid", "Farol apagado"),
            ("df_branch_snap_freeze", "medium", "start", "¿Enciendes o callas?"),
            ("df_hiding_behind_trunk", "medium", "mid", "Sin hacer ruido"),
            ("df_night_forest_entry", "closeup", "climax", "Soledad acompañada"),
        ],
        ["pm02_night_woods", "pm02_moon_sky", "pm02_alone_bench"],
        [("dark_forest_chapter_card", "La Parábola del Bosque Oscuro"), ("dark_forest_matrix", "Dos opciones en la oscuridad")],
        ["¿LUZ O SILENCIO?", "NUNCA ESTÁS SOLO"],
    ),
    (
        0.115, 0.285,
        "I · La Regla del Bosque",
        [
            ("df_elders_rule_silhouettes", "wide", "start", "El que hace ruido pierde"),
            ("df_night_forest_entry", "wide", "mid", "Elías cruza el bosque"),
            ("df_elders_rule_silhouettes", "medium", "mid", "No reveles tu posición"),
            ("df_hiding_behind_trunk", "wide", "start", "Sin dejar huella"),
            ("df_night_forest_entry", "medium", "start", "Abrigo hasta el cuello"),
            ("df_hiding_behind_trunk", "closeup", "mid", "Silencio por seguridad"),
            ("df_elders_rule_silhouettes", "closeup", "climax", "La ley heredada"),
            ("df_hiding_behind_trunk", "medium", "climax", "Nadie sabe que estás ahí"),
            ("df_night_forest_entry", "wide", "climax", "Las primeras horas"),
            ("df_hiding_behind_trunk", "wide", "mid", "Búho en la copa"),
            ("df_elders_rule_silhouettes", "medium", "start", "Confiar da miedo"),
        ],
        ["pm02_footprints_walk", "pm02_rain_leaves"],
        [("dark_forest_chapter_card", "I · La Regla del Bosque"), ("silence_vs_trust_curve", "Silencio vs Soledad")],
        ["QUIEN HABLA PIERDE", "FALSO REFUGIO", "CAMINAR SIN HUELLA"],
    ),
    (
        0.285, 0.470,
        "II · Pasos en la Niebla",
        [
            ("df_parallel_footsteps", "wide", "start", "No era el viento"),
            ("df_branch_snap_freeze", "wide", "mid", "Pasos al mismo ritmo"),
            ("df_parallel_footsteps", "medium", "mid", "Detente y escucha"),
            ("df_hunter_silhouette_mist", "wide", "start", "Una silueta en la niebla"),
            ("df_hunter_silhouette_mist", "medium", "mid", "Bastón de madera nudosa"),
            ("df_hunter_silhouette_mist", "closeup", "climax", "Dos ojos en la sombra"),
            ("df_paranoia_thoughts", "medium", "start", "El miedo escribe el guion"),
            ("df_paranoia_thoughts", "closeup", "mid", "¿Por qué lleva capucha?"),
            ("df_paranoia_thoughts", "wide", "climax", "El silencio nunca es neutro"),
            ("df_hiding_behind_trunk", "closeup", "start", "Pulso acelerado"),
            ("df_parallel_footsteps", "closeup", "climax", "Hojas húmedas"),
            ("df_hunter_silhouette_mist", "wide", "climax", "Inmóviles en la bruma"),
        ],
        ["pm02_mist_trees", "pm02_footprints_walk_2", "pm02_rain_leaves_2"],
        [("dark_forest_chapter_card", "II · La Sombra entre los Árboles")],
        ["ERAN PASOS", "TU MIEDO DECIDE", "BAJO LA CAPUCHA"],
    ),
    (
        0.470, 0.650,
        "III · El Costo de la Armadura",
        [
            ("df_armor_wall_metaphor", "wide", "start", "Armadura invisible"),
            ("df_armor_wall_metaphor", "medium", "mid", "Bloquea el golpe y el calor"),
            ("df_paranoia_thoughts", "medium", "mid", "Medir cada palabra"),
            ("df_armor_wall_metaphor", "closeup", "climax", "Intacto, pero vacío"),
            ("df_hiding_behind_trunk", "closeup", "climax", "Perder en cámara lenta"),
            ("df_armor_wall_metaphor", "wide", "mid", "Distancia por costumbre"),
            ("df_paranoia_thoughts", "wide", "start", "Esperar al otro"),
            ("df_armor_wall_metaphor", "medium", "start", "Falsa indiferencia"),
            ("df_night_forest_entry", "closeup", "start", "Sobrevivir no es vivir"),
            ("df_armor_wall_metaphor", "wide", "climax", "Muro contra el frío"),
        ],
        ["pm02_phone_night", "pm02_alone_bench_2"],
        [
            ("dark_forest_chapter_card", "III · El Costo de Esconderse"),
            ("armor_cost_split", "Armadura vs Calor"),
            ("dark_forest_matrix", "El dilema del silencio"),
        ],
        ["INTACTO PERO VACÍO", "LA ARMADURA PESA", "NUNCA BAJAS LA GUARDIA"],
    ),
    (
        0.650, 0.820,
        "IV · La Primera Chispa",
        [
            ("df_hunter_still_observation", "wide", "start", "La sombra no avanza"),
            ("df_hunter_still_observation", "medium", "mid", "Hombros encogidos"),
            ("df_hunter_still_observation", "closeup", "climax", "¿Y si también teme?"),
            ("df_match_spark_closeup", "closeup", "start", "Manos heladas"),
            ("df_match_spark_closeup", "medium", "climax", "Una chispa dorada"),
            ("df_lantern_lift_glow", "medium", "start", "Encender el farol"),
            ("df_lantern_lift_glow", "wide", "mid", "Tres segundos eternos"),
            ("df_lantern_lift_glow", "closeup", "climax", "Completamente visible"),
            ("df_hunter_hood_reveal", "wide", "start", "Un paso hacia la luz"),
            ("df_hunter_hood_reveal", "medium", "mid", "Baja la capucha"),
            ("df_hunter_hood_reveal", "closeup", "climax", "No había ningún monstruo"),
            ("df_hunter_hood_reveal", "wide", "mid", "El mismo cansancio"),
        ],
        ["pm02_candle_dark", "pm02_match_flame"],
        [("dark_forest_chapter_card", "IV · El Gesto Imposible")],
        ["CHISPA", "TRES SEGUNDOS", "NO ERA UN MONSTRUO"],
    ),
    (
        0.820, 0.930,
        "V · La Otra Luz",
        [
            ("df_clara_distant_light", "wide", "start", "Al otro lado del claro"),
            ("df_clara_distant_light", "medium", "mid", "Clara levanta su farol"),
            ("df_clara_distant_light", "closeup", "climax", "Respondiendo la señal"),
            ("df_clara_distant_light", "wide", "climax", "Luces en la colina"),
            ("df_lantern_lift_glow", "wide", "start", "El hechizo se rompe"),
            ("df_hunter_hood_reveal", "medium", "climax", "Soltar el aire"),
        ],
        ["pm02_candle_dark_2", "pm02_sunlight_trees", "pm02_sunlight_trees_2"],
        [("dark_forest_chapter_card", "V · La Otra Luz")],
        ["OTRA CHISPA", "NUNCA FUERON ENEMIGOS"],
    ),
    (
        0.930, 1.000,
        "Epílogo · El Amanecer",
        [
            ("df_forest_dawn_together", "wide", "start", "La niebla se disipa"),
            ("df_forest_dawn_together", "medium", "mid", "Prudencia sin encierro"),
            ("df_forest_dawn_together", "closeup", "climax", "Una sola luz pequeña"),
            ("df_forest_dawn_together", "wide", "climax", "Esperando el amanecer"),
        ],
        ["pm02_sunlight_trees_3", "pm02_sunrise_woods", "pm02_sunrise_woods_2", "pm02_sunrise_woods_3"],
        [("dark_forest_chapter_card", "Epílogo · Enciende Tu Luz"), ("armor_cost_split", "Elegir la luz")],
        ["BASTA UNA LUZ"],
    ),
]

blocks = []
bid_num = 0
used_scene_combos = set()
used_brolls = set()
used_kinetics = set()


def next_id():
    global bid_num
    bid_num += 1
    return f"b{bid_num:03d}"


def build_act_sequence(act_idx, start_s, end_s, ch_title, scenes_pool, brolls, mgs, kinetics):
    """Intercala capítulo, animaciones SVG, B-roll limpio, motion graphics y kinetic_type sin repetición."""
    seq = []
    # 1. Separador de acto inicial
    mg_idx = 0
    if mgs:
        preset, title = mgs[0]
        seq.append({"type": "motion_graphic_visual", "blueprintPreset": preset, "accentText": title, "dur": 3.2})
        mg_idx = 1

    s_i = 0
    b_i = 0
    k_i = 0
    # Ciclo equilibrado: Anim -> Anim -> B-roll (limpio!) -> Anim -> MG/Kinetic
    step = 0
    est_dur = 3.2
    target_dur = end_s - start_s

    while est_dur < target_dur - 2.0:
        slot = step % 5
        if slot == 2 and b_i < len(brolls):
            cid = brolls[b_i]
            b_i += 1
            if cid not in used_brolls:
                used_brolls.add(cid)
                # CERO accentText/headline sobre B-roll (regla limpia!)
                seq.append({"type": "broll_video", "assetId": cid, "dur": 4.2})
                est_dur += 4.2
                step += 1
                continue

        if slot == 4 and mg_idx < len(mgs):
            preset, title = mgs[mg_idx]
            mg_idx += 1
            seq.append({"type": "motion_graphic_visual", "blueprintPreset": preset, "accentText": title, "dur": 4.4})
            est_dur += 4.4
            step += 1
            continue

        if slot == 4 and k_i < len(kinetics):
            hl = kinetics[k_i]
            k_i += 1
            if hl not in used_kinetics and (not seq or seq[-1]["type"] != "kinetic_type"):
                used_kinetics.add(hl)
                seq.append({"type": "kinetic_type", "headline": hl, "background": "boiling_paper", "dur": 3.0})
                est_dur += 3.0
                step += 1
                continue

        # Animación narrativa SVG única
        if s_i < len(scenes_pool):
            sc_id, shot, phase, acc = scenes_pool[s_i]
            s_i += 1
        else:
            # Si se requieren más cortes en el acto, variar encuadre y acento único para cero repetición
            base_sc, _, _, base_acc = scenes_pool[step % len(scenes_pool)]
            shots = ["wide", "medium", "closeup"]
            phases = ["start", "mid", "climax"]
            sc_id = base_sc
            shot = shots[(step + act_idx) % 3]
            phase = phases[(step // 2) % 3]
            acc = f"{base_acc} · {step + 1}"

        combo = f"{sc_id}::{shot}::{phase}::{acc}"
        suffix = 2
        while combo in used_scene_combos:
            acc = f"{acc} ({suffix})"
            combo = f"{sc_id}::{shot}::{phase}::{acc}"
            suffix += 1
        used_scene_combos.add(combo)

        seq.append({
            "type": "narrative_animation",
            "narrativeScene": sc_id,
            "cameraShot": shot,
            "beatPhase": phase,
            "accentText": acc,
            "dur": 4.2,
        })
        est_dur += 4.2
        step += 1

    # Asegurar que TODOS los B-rolls del acto queden insertados SIN juntar 2+ B-rolls seguidos
    while b_i < len(brolls):
        cid = brolls[b_i]
        b_i += 1
        if cid not in used_brolls:
            used_brolls.add(cid)
            insert_pos = None
            for pos in range(1, len(seq)):
                if seq[pos - 1]["type"] != "broll_video" and seq[pos]["type"] != "broll_video":
                    insert_pos = pos
                    break
            if insert_pos is None:
                insert_pos = len(seq)
            seq.insert(insert_pos, {"type": "broll_video", "assetId": cid, "dur": 4.0})

    # Escalar duraciones exactamente al rango [start_s, end_s] respetando límites duros (<=4.0 cards, <=5.0 broll, <=5.8 anim)
    raw_total = sum(item["dur"] for item in seq)
    scale = target_dur / max(0.1, raw_total)

    # Si al escalar algún bloque supera 4.8s, subdividir añadiendo más animaciones únicas
    while any(item["dur"] * scale > (3.85 if item["type"] == "kinetic_type" else 4.85) for item in seq):
        base_sc, _, _, base_acc = scenes_pool[len(seq) % len(scenes_pool)]
        shot = ["wide", "medium", "closeup"][len(seq) % 3]
        phase = ["start", "mid", "climax"][(len(seq) // 3) % 3]
        acc = f"{base_acc} ·"
        combo = f"{base_sc}::{shot}::{phase}::{acc}"
        n = 2
        while combo in used_scene_combos:
            acc = f"{base_acc} ({n})"
            combo = f"{base_sc}::{shot}::{phase}::{acc}"
            n += 1
        used_scene_combos.add(combo)
        seq.append({
            "type": "narrative_animation",
            "narrativeScene": base_sc,
            "cameraShot": shot,
            "beatPhase": phase,
            "accentText": acc,
            "dur": 4.0,
        })
        raw_total = sum(item["dur"] for item in seq)
        scale = target_dur / max(0.1, raw_total)

    cursor = start_s
    for idx, item in enumerate(seq):
        d = item["dur"] * scale
        end_cur = end_s if idx == len(seq) - 1 else round(cursor + d, 2)
        if end_cur <= cursor + 0.5:
            end_cur = round(cursor + 0.5, 2)
        blk = {
            "id": next_id(),
            "scene": ch_title,
            "type": item["type"],
            "startSec": round(cursor, 2),
            "endSec": round(end_cur, 2),
        }
        for k, v in item.items():
            if k not in ("type", "dur"):
                blk[k] = v
        blocks.append(blk)
        cursor = end_cur


for idx, (r0, r1, ch, scs, brs, mgs, kins) in enumerate(ACT_SPECS):
    build_act_sequence(idx, round(r0 * total_sec, 2), round(r1 * total_sec, 2), ch, scs, brs, mgs, kins)

# Ajustar último endSec exacto
blocks[-1]["endSec"] = round(total_sec, 2)

# Verificar 0 clips B-roll sin usar
unused = [c for c in VERIFIED_BROLL if c not in used_brolls]
assert not unused, f"Unused B-roll clips: {unused}"

sb = {
    "episodeId": "pm02-el-bosque-oscuro",
    "fps": fps,
    "blocks": blocks,
}
with open(STORYBOARD_PATH, "w", encoding="utf-8") as f:
    json.dump(sb, f, indent=2, ensure_ascii=False)

# Generar episode-config.json con el esquema exacto EpisodeConfig
seg_dur = total_sec / 6.0
music_segments = [
    {"file": m["file"], "startSec": round(i * seg_dur, 2), "endSec": round((i + 1) * seg_dur, 2), "volume": 0.12}
    for i, m in enumerate(manifest["music"])
]
act_transitions = [
    round(r0 * total_sec, 2)
    for (r0, _, _, _, _, _, _) in ACT_SPECS[1:]
]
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

max_dur = max(b["endSec"] - b["startSec"] for b in blocks)
broll_cnt = sum(1 for b in blocks if b["type"] == "broll_video")
anim_cnt = sum(1 for b in blocks if b["type"] == "narrative_animation")
mg_cnt = sum(1 for b in blocks if b["type"] == "motion_graphic_visual")
kin_cnt = sum(1 for b in blocks if b["type"] == "kinetic_type")
print(
    f"[storyboard] pm02-el-bosque-oscuro OK: {len(blocks)} bloques | dur={total_sec:.2f}s | "
    f"max_block={max_dur:.2f}s | Anim={anim_cnt} | B-roll={broll_cnt} (19 únicos) | MG={mg_cnt} | Kin={kin_cnt}"
)
