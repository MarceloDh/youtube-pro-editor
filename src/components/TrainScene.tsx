import React, { useId } from 'react';
import { AbsoluteFill, Audio, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { FONTS } from '../fonts';
import { renderTrainSceneA } from './TrainScenesA';
import { renderTrainSceneB } from './TrainScenesB';
import { renderTrainSceneC } from './TrainScenesC';

export type TrainSceneId =
  | 't_pro_express_viaduct'
  | 't_pro_loco_steam_side'
  | 't_pro_bruno_boards_12'
  | 't_pro_door_slides_shut'
  | 't_pro_corridor_whispers'
  | 't_pro_ticket_macro'
  | 't_pro_empty_window_seat'
  | 't_ch1_narrow_aisle_walk'
  | 't_ch1_car_numbers_pass'
  | 't_ch1_sliding_door_hand'
  | 't_ch1_enter_car4_warmth'
  | 't_ch1_clara_at_window'
  | 't_ch1_bridge_view_window'
  | 't_ch1_clara_invites'
  | 't_ch1_tea_kettle_macro'
  | 't_ch1_bruno_hesitates'
  | 't_ch1_hurried_rumor'
  | 't_ch1_bruno_apologizes'
  | 't_ch1_clara_nods_calm'
  | 't_ch1_car4_door_closes'
  | 't_ch2_infinite_aisle'
  | 't_ch2_car3_ignores_snow'
  | 't_ch2_boots_carpet_macro'
  | 't_ch2_car2_eyes_on_1'
  | 't_ch2_waiting_triptych'
  | 't_ch2_station_clock'
  | 't_ch2_inspector_appears'
  | 't_ch2_ticket_punch_macro'
  | 't_ch2_inspector_wisdom'
  | 't_ch2_push_car1_door'
  | 't_ch3_car1_silent_luxury'
  | 't_ch3_anxious_guests'
  | 't_ch3_iron_door_looms'
  | 't_ch3_nameless_plaque'
  | 't_ch3_bruno_walks_tables'
  | 't_ch3_memory_vignette'
  | 't_ch3_bruno_eyes_metal'
  | 't_ch3_deep_breath'
  | 't_ch3_hands_on_iron'
  | 't_ch3_iron_door_opens'
  | 't_ch4_locomotive_furnace'
  | 't_ch4_bruno_shock_doorway'
  | 't_ch4_fogonero_smiles'
  | 't_ch4_fogonero_question'
  | 't_ch4_bruno_front_window'
  | 't_ch4_tracks_pale_dawn'
  | 't_ch4_terminal_lights'
  | 't_ch4_braking_wheels_sparks'
  | 't_ch4_bruno_heartbroken'
  | 't_epi_express_slows_dawn'
  | 't_epi_walk_back_calm'
  | 't_epi_pass_windows_back'
  | 't_epi_return_car4_clara'
  | 't_epi_drop_satchel_floor'
  | 't_epi_bruno_sits_peace'
  | 't_epi_two_mugs_dawn'
  | 't_epi_window_outside_pair'
  | 't_epi_final_train_morning';

export interface TrainSceneProps {
  sceneId: TrainSceneId;
  cameraShot?: 'wide' | 'medium' | 'closeup';
  beatPhase?: 'start' | 'mid' | 'climax';
  accentText?: string;
  sfxTrigger?: string;
}

const SNOW_MOTES = Array.from({ length: 16 }, (_, i) => ({
  x: (i * 179.3) % 100,
  y: 12 + ((i * 67.1) % 72),
  r: 1.8 + (i % 3) * 1.0,
  spd: 0.24 + (i % 4) * 0.08,
  phase: i * 1.7,
}));

export const TrainScene: React.FC<TrainSceneProps> = ({
  sceneId,
  cameraShot = 'medium',
  beatPhase = 'mid',
  accentText,
  sfxTrigger,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const uid = useId().replace(/:/g, '');
  const t = Math.min(1, frame / Math.max(1, durationInFrames));

  const roughId = `t-ink-${uid}`;
  const grainId = `t-grain-${uid}`;

  const baseScale = cameraShot === 'closeup' ? 1.06 : cameraShot === 'wide' ? 1.0 : 1.03;
  const zoomDelta = sceneId === 't_ch3_hands_on_iron' ? 0.02 : beatPhase === 'climax' ? 0.045 : 0.03;
  let camX = beatPhase === 'start' ? -8 + t * 16 : beatPhase === 'climax' ? 7 - t * 14 : 0;
  let camY = (t - 0.5) * -4;

  // Micro-shake al abrir la compuerta de hierro o al frenar las ruedas con chispas
  if (
    (sceneId === 't_ch3_iron_door_opens' || sceneId === 't_ch4_braking_wheels_sparks') &&
    frame >= 4 &&
    frame <= 20
  ) {
    const d = frame - 4;
    const dec = Math.exp(-d / 5);
    camX += Math.sin(d * 4.2) * 8 * dec;
    camY += Math.cos(d * 4.6) * 5 * dec;
  }

  // Dirección sonora ferroviaria exacta:
  // - SILENCIO ABSOLUTO en t_ch3_hands_on_iron justo antes del clímax
  // - Compuerta de hierro grave en t_ch3_iron_door_opens
  // - Chillido metálico de freno en t_ch4_braking_wheels_sparks
  // - Perforador de boleto en t_ch2_ticket_punch_macro
  // - Silbato de vapor lejano en planos del tren en marcha
  const isSilentMoment = sceneId === 't_ch3_hands_on_iron';
  const resolvedSfx: string | null = isSilentMoment
    ? null
    : sfxTrigger ||
      (sceneId === 't_ch3_iron_door_opens'
        ? 'sfx/iron_door.wav'
        : sceneId === 't_ch4_braking_wheels_sparks'
          ? 'sfx/train_brake.wav'
          : sceneId === 't_ch2_ticket_punch_macro'
            ? 'sfx/ticket_punch.wav'
            : sceneId === 't_pro_express_viaduct' || sceneId === 't_epi_express_slows_dawn'
              ? 'sfx/train_whistle.wav'
              : sceneId === 't_pro_door_slides_shut' || sceneId === 't_ch1_car4_door_closes'
                ? 'sfx/door_close.wav'
                : 'sfx/swoosh_soft.wav');

  const sfxVol =
    resolvedSfx === 'sfx/iron_door.wav' || resolvedSfx === 'sfx/train_brake.wav'
      ? 0.78
      : resolvedSfx === 'sfx/train_whistle.wav' || resolvedSfx === 'sfx/ticket_punch.wav'
        ? 0.52
        : 0.25;

  const textFade = spring({
    frame: Math.max(0, frame - 5),
    fps,
    config: { damping: 18, stiffness: 120 },
  });

  const content =
    renderTrainSceneA(sceneId, frame, fps, t) ??
    renderTrainSceneB(sceneId, frame, fps, t) ??
    renderTrainSceneC(sceneId, frame, fps, t);

  const isWarm =
    sceneId.startsWith('t_epi_') ||
    sceneId === 't_ch1_enter_car4_warmth' ||
    sceneId === 't_ch1_clara_at_window' ||
    sceneId === 't_ch1_tea_kettle_macro';

  return (
    <AbsoluteFill style={{ backgroundColor: '#080D18', overflow: 'hidden' }}>
      {resolvedSfx ? <Audio src={staticFile(resolvedSfx)} volume={sfxVol} /> : null}

      <AbsoluteFill
        style={{
          transform: `translate(${camX.toFixed(2)}px, ${camY.toFixed(2)}px) scale(${(baseScale + t * zoomDelta).toFixed(4)})`,
          transformOrigin: 'center center',
        }}
      >
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ display: 'block' }}>
          <defs>
            <filter id={roughId} x="-5%" y="-5%" width="110%" height="110%">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.048"
                numOctaves="3"
                seed={Math.floor(frame / 4)}
                result="roughNoise"
              />
              <feDisplacementMap
                in="SourceGraphic"
                in2="roughNoise"
                scale="2.1"
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>
            <filter id={grainId}>
              <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" stitchTiles="stitch" />
              <feColorMatrix type="saturate" values="0" />
            </filter>
          </defs>

          <g filter={`url(#${roughId})`}>{content}</g>

          <g>
            {SNOW_MOTES.map((d, i) => {
              const dx = (d.x * 19.2 + Math.sin(frame * 0.03 + d.phase) * 24) % 1920;
              const dy = (((d.y * 10.8 - frame * d.spd) % 920) + 920) % 920;
              const op = 0.14 + 0.24 * (0.5 + 0.5 * Math.sin(frame * 0.08 + d.phase));
              return (
                <circle key={i} cx={dx} cy={dy} r={d.r} fill={isWarm ? '#FEF08A' : '#E2E8F0'} opacity={op} />
              );
            })}
          </g>

          <rect x="0" y="0" width="1920" height="1080" filter={`url(#${grainId})`} opacity="0.045" />
        </svg>
      </AbsoluteFill>

      <AbsoluteFill
        style={{
          pointerEvents: 'none',
          background: 'radial-gradient(ellipse at center, rgba(0,0,0,0) 56%, rgba(5, 8, 16, 0.55) 100%)',
        }}
      />

      {accentText ? (
        <AbsoluteFill
          style={{
            justifyContent: 'flex-end',
            padding: '0 88px 54px',
            background: 'linear-gradient(180deg, rgba(0,0,0,0) 68%, rgba(5,8,16,0.78) 100%)',
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              fontFamily: FONTS.serifDisplay,
              fontSize: 52,
              fontWeight: 700,
              color: '#FAF6EE',
              letterSpacing: '-0.02em',
              textShadow: '0 4px 16px rgba(0,0,0,0.88)',
              opacity: textFade,
              transform: `translateY(${(1 - textFade) * 14}px)`,
            }}
          >
            {accentText}
          </div>
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};
