import React, { useId } from 'react';
import { AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { renderLighthouseSceneA, type LighthouseSceneIdA } from './LighthouseScenesA';
import { renderLighthouseSceneB, type LighthouseSceneIdB } from './LighthouseScenesB';
import { renderLighthouseSceneC, type LighthouseSceneIdC } from './LighthouseScenesC';
import { renderLighthouseSceneD, type LighthouseSceneIdD } from './LighthouseScenesD';

export type LighthouseSceneId =
  | LighthouseSceneIdA
  | LighthouseSceneIdB
  | LighthouseSceneIdC
  | LighthouseSceneIdD;

interface LighthouseSceneProps {
  sceneId: LighthouseSceneId;
  cameraShot?: 'wide' | 'medium' | 'closeup' | 'macro';
  beatPhase?: 'start' | 'mid' | 'climax';
  accentText?: string;
  sfxTrigger?: string;
}

/**
 * Mapa estricto de foley diegético realista (Regla 5 Brrumario):
 * - CERO pops, blops, pings ni whooshes metálicos de app/videojuego.
 * - Mezclado siempre sutil por debajo de la voz protagonista (-15 LUFS).
 */
const DIEGETIC_FOLEY_MAP: Record<string, { file: string; volume: number }> = {
  rain_glass:    { file: 'sfx/rain_glass.wav',    volume: 0.22 },
  coastal_wind:  { file: 'sfx/coastal_wind.wav',  volume: 0.20 },
  harbor_waves:  { file: 'sfx/harbor_waves.wav',  volume: 0.20 },
  iron_steps:    { file: 'sfx/iron_steps.wav',    volume: 0.24 },
  brass_lever:   { file: 'sfx/brass_lever.wav',   volume: 0.28 },
  foghorn_deep:  { file: 'sfx/foghorn_deep.wav',  volume: 0.34 },
  match_strike:  { file: 'sfx/match_strike.wav',  volume: 0.26 },
  ship_creak:    { file: 'sfx/ship_creak.wav',    volume: 0.24 },
  tea_mug_drop:  { file: 'sfx/tea_mug_drop.wav',  volume: 0.26 },
  door_knock:    { file: 'sfx/door_knock.wav',    volume: 0.25 },
  paper_rustle:  { file: 'sfx/paper_rustle.wav',  volume: 0.22 },
};

const SCENE_IDS_A = new Set<string>([
  'lh_pro_hand_on_lever_macro',
  'lh_pro_rain_curved_glass_cu',
  'lh_pro_climb_iron_stairs_med',
  'lh_pro_boots_steps_macro',
  'lh_pro_wipe_salty_glass_cu',
  'lh_pro_oil_can_pour_macro',
  'lh_pro_gears_brass_macro',
  'lh_pro_fresnel_spin_med',
  'lh_pro_beam_cuts_fog_wide',
  'lh_pro_sebastian_weary_cu',
  'lh_pro_empty_horizon_wide',
  'lh_pro_cold_stone_path_med',
  'lh_pro_eyes_behind_glass_macro',
  'lh_ch1_chalk_1460_macro',
  'lh_ch1_slate_wall_med',
  'lh_ch1_railing_distant_town_wide',
  'lh_ch1_tavern_applause_med',
  'lh_ch1_hands_clapping_macro',
  'lh_ch1_fisherman_praised_med',
  'lh_ch1_invisible_lighthouse_wide',
  'lh_ch1_quiet_family_table_med',
  'lh_ch1_calm_hands_fixing_macro',
  'lh_ch1_craft_bench_alone_med',
  'lh_ch1_heavy_shoulders_cu',
  'lh_ch1_whisper_doubt_macro',
  'lh_ch1_forehead_on_glass_cu',
  'lh_ch1_empty_sea_no_sail_wide',
  'lh_ch1_logbook_slam_macro',
  'lh_ch1_last_look_flame_cu',
  'lh_ch1_one_night_murmur_cu',
]);

const SCENE_IDS_B = new Set<string>([
  'lh_ch2_both_hands_pull_lever_macro',
  'lh_ch2_mechanism_clank_macro',
  'lh_ch2_wick_smoke_curl_macro',
  'lh_ch2_tower_swallowed_dark_wide',
  'lh_ch2_beam_vanishes_sea_wide',
  'lh_ch2_sebastian_walks_down_med',
  'lh_ch2_hand_cold_rail_macro',
  'lh_ch2_relief_face_dark_cu',
  'lh_ch2_dark_tower_silhouette_wide',
  'lh_ch2_two_miles_out_fog_wide',
  'lh_ch2_fishing_boat_mist_med',
  'lh_ch2_lucia_at_helm_cu',
  'lh_ch2_wet_parka_eyes_macro',
  'lh_ch2_compass_tremble_macro',
  'lh_ch2_twenty_meters_fog_wide',
  'lh_ch2_lucia_knows_curve_med',
  'lh_ch2_waiting_north_ridge_cu',
  'lh_ch2_count_one_to_four_macro',
  'lh_ch2_count_ten_anxiety_cu',
  'lh_ch2_count_twenty_alarm_macro',
  'lh_ch2_sleeve_wipes_glass_cu',
  'lh_ch2_pitch_black_waves_med',
  'lh_ch2_submerged_rocks_foam_macro',
  'lh_ch2_no_reference_wheel_med',
  'lh_ch2_sharp_basalt_reef_wide',
  'lh_ch2_lucia_grips_wheel_macro',
]);

const SCENE_IDS_C = new Set<string>([
  'lh_ch3_kitchen_stove_tea_med',
  'lh_ch3_tin_mug_steam_macro',
  'lh_ch3_rain_roof_window_cu',
  'lh_ch3_sebastian_freezes_cu',
  'lh_ch3_foghorn_waves_wide',
  'lh_ch3_foghorn_shock_macro',
  'lh_ch3_mug_drops_wood_macro',
  'lh_ch3_tea_spills_table_macro',
  'lh_ch3_sebastian_understands_cu',
  'lh_ch3_sprint_spiral_stairs_med',
  'lh_ch3_boots_racing_iron_macro',
  'lh_ch3_chest_burning_cu',
  'lh_ch3_push_lantern_hatch_med',
  'lh_ch3_trembling_matchbox_macro',
  'lh_ch3_first_match_snaps_macro',
  'lh_ch3_second_match_dies_macro',
  'lh_ch3_third_match_cupped_macro',
  'lh_ch3_spark_in_pupil_macro',
  'lh_ch3_flame_touches_wick_macro',
  'lh_ch3_raise_lever_force_cu',
  'lh_ch3_fresnel_blazes_med',
  'lh_ch3_gold_river_storm_wide',
  'lh_ch3_bow_near_white_foam_med',
  'lh_ch3_beam_reveals_rocks_wide',
  'lh_ch3_lucia_wrenches_helm_cu',
  'lh_ch3_hull_veers_spray_med',
  'lh_ch3_sebastian_glass_watches_cu',
  'lh_ch3_boat_safely_away_wide',
  'lh_ch3_waiting_horn_silence_cu',
  'lh_ch3_boat_never_stops_med',
  'lh_ch3_truth_dawns_eyes_macro',
]);

export const LighthouseScene: React.FC<LighthouseSceneProps> = ({ sceneId, sfxTrigger }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = Math.min(1, frame / Math.max(1, durationInFrames - 1));
  const uid = useId().replace(/:/g, '');
  const roughId = `lh-sc-${uid}`;
  const foley = sfxTrigger ? DIEGETIC_FOLEY_MAP[sfxTrigger] : undefined;

  let content: React.ReactNode = null;
  if (SCENE_IDS_A.has(sceneId)) {
    content = renderLighthouseSceneA(sceneId as LighthouseSceneIdA, frame, t);
  } else if (SCENE_IDS_B.has(sceneId)) {
    content = renderLighthouseSceneB(sceneId as LighthouseSceneIdB, frame, t);
  } else if (SCENE_IDS_C.has(sceneId)) {
    content = renderLighthouseSceneC(sceneId as LighthouseSceneIdC, frame, t);
  } else {
    content = renderLighthouseSceneD(sceneId as LighthouseSceneIdD, frame, t);
  }

  return (
    <AbsoluteFill style={{ backgroundColor: '#050A14' }}>
      {foley ? <Audio src={staticFile(foley.file)} volume={foley.volume} /> : null}
      <svg width="1920" height="1080" viewBox="0 0 1920 1080">
        <defs>
          <filter id={roughId} x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence type="fractalNoise" baseFrequency="0.044" numOctaves="2" seed={Math.floor(frame / 4)} result="n" />
            <feDisplacementMap in="SourceGraphic" in2="n" scale="1.65" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
        <g filter={`url(#${roughId})`}>{content}</g>
      </svg>
    </AbsoluteFill>
  );
};
