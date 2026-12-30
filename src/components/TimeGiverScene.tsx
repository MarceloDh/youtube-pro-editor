import React, { useId } from 'react';
import {
  AbsoluteFill,
  Audio,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { FONTS } from '../fonts';
import { renderTimeGiverSceneA, type TimeGiverSceneIdA } from './TimeGiverScenesA';
import { renderTimeGiverSceneB, type TimeGiverSceneIdB } from './TimeGiverScenesB';
import { renderTimeGiverSceneC, type TimeGiverSceneIdC } from './TimeGiverScenesC';

export type TimeGiverSceneId = TimeGiverSceneIdA | TimeGiverSceneIdB | TimeGiverSceneIdC;

interface TimeGiverSceneProps {
  sceneId: TimeGiverSceneId;
  cameraShot?: 'wide' | 'medium' | 'closeup';
  beatPhase?: 'start' | 'mid' | 'climax';
  accentText?: string;
  sfxTrigger?: string;
}

const DUST_MOTES = Array.from({ length: 20 }, (_, i) => ({
  x: (i * 173.7) % 100,
  y: 12 + ((i * 71.3) % 72),
  r: 1.8 + (i % 3) * 1.1,
  spd: 0.22 + (i % 4) * 0.1,
  phase: i * 1.7,
}));

const A_IDS = new Set<string>([
  'tg_pro_cobble_town',
  'tg_pro_pocket_watch_open',
  'tg_pro_twelve_glow',
  'tg_pro_walk_build_rest',
  'tg_pro_coin_handover',
  'tg_pro_smile_cracks',
  'tg_pro_silhouette_clocktower',
  'tg_ch1_martin_greet',
  'tg_ch1_baker_favor',
  'tg_ch1_martin_closed_shop',
  'tg_ch1_aurelio_knock',
  'tg_ch1_aurelio_smile_macro',
  'tg_ch1_martin_swallow_coin',
  'tg_ch1_childhood_rule',
  'tg_ch1_boundary_fear',
  'tg_ch1_disappear_chair',
  'tg_ch1_late_for_self',
  'tg_ch1_plaza_applause',
  'tg_ch1_guarded_watches',
  'tg_ch1_applause_vs_love',
]);

const B_IDS = new Set<string>([
  'tg_ch2_unlocked_door',
  'tg_ch2_queue_demands',
  'tg_ch2_watch_turning_grey',
  'tg_ch2_noon_three_hours',
  'tg_ch2_hunched_bags',
  'tg_ch2_dusty_workshop',
  'tg_ch2_shopwindow_stop',
  'tg_ch2_transparent_reflection',
  'tg_ch2_modern_midnight_msg',
  'tg_ch2_carrying_other_stones',
  'tg_ch2_mask_good_person',
  'tg_ch3_fifteen_min_macro',
  'tg_ch3_cross_cold_street',
  'tg_ch3_knock_aurelio_door',
  'tg_ch3_crack_in_door',
  'tg_ch3_door_slams_shut',
  'tg_ch3_plaza_walk_ghost',
  'tg_ch3_ghost_through_mist',
  'tg_ch3_wet_bench_alone',
  'tg_ch3_sofia_arrives',
]);

export const TimeGiverScene: React.FC<TimeGiverSceneProps> = ({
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

  const roughInkId = `tg-scene-ink-${uid}`;
  const grainId = `tg-scene-grain-${uid}`;

  const baseScale = cameraShot === 'closeup' ? 1.09 : cameraShot === 'wide' ? 1.0 : 1.04;
  const zoomDelta = sceneId === 'tg_ch4_three_sec_silence' ? 0.015 : beatPhase === 'climax' ? 0.05 : 0.035;
  let camX =
    sceneId === 'tg_ch4_three_sec_silence'
      ? 0
      : beatPhase === 'start'
        ? -12 + t * 24
        : beatPhase === 'climax'
          ? 10 - t * 20
          : 0;
  let camY = (t - 0.5) * -6;

  // Micro-shake físico en portazo y golpes secos
  if (sceneId === 'tg_ch3_door_slams_shut' && frame >= 8 && frame <= 22) {
    const d = frame - 8;
    const dec = Math.exp(-d / 4);
    camX += Math.sin(d * 4.2) * 10 * dec;
    camY += Math.cos(d * 4.8) * 7 * dec;
  }

  // Dirección sonora exacta:
  // - SILENCIO ABSOLUTO en #68 (tg_ch4_three_sec_silence): sin swoosh ni SFX
  // - SFX nítido "tic... tac" en #72 (tg_ch4_watch_ticks_color)
  // - Tres golpes secos en #61 (tg_ch4_three_knocks) y #15/#47
  // - Portazo en #49 (tg_ch3_door_slams_shut)
  // - Tintineo de moneda en entregas de horas
  const isPureSilence = sceneId === 'tg_ch4_three_sec_silence';
  const resolvedSfx: string | null = isPureSilence
    ? null
    : sfxTrigger ||
      (sceneId === 'tg_ch4_watch_ticks_color'
        ? 'sfx/clock_tictac.wav'
        : sceneId === 'tg_ch4_three_knocks' || sceneId === 'tg_ch1_aurelio_knock' || sceneId === 'tg_ch3_knock_aurelio_door'
          ? 'sfx/door_knock.wav'
          : sceneId === 'tg_ch3_door_slams_shut'
            ? 'sfx/door_close.wav'
            : sceneId === 'tg_pro_coin_handover' ||
                sceneId === 'tg_ch1_baker_favor' ||
                sceneId === 'tg_ch1_martin_swallow_coin'
              ? 'sfx/coin_clink.wav'
              : sceneId === 'tg_ch3_fifteen_min_macro' || sceneId === 'tg_ch4_hand_to_pocket'
                ? 'sfx/tick.wav'
                : 'sfx/swoosh_soft.wav');

  const sfxVol =
    resolvedSfx === 'sfx/clock_tictac.wav'
      ? 0.72
      : resolvedSfx === 'sfx/door_knock.wav' || resolvedSfx === 'sfx/door_close.wav'
        ? 0.56
        : 0.28;

  const textFade = spring({
    frame: Math.max(0, frame - 5),
    fps,
    config: { damping: 18, stiffness: 120 },
  });

  const renderInner = () => {
    if (A_IDS.has(sceneId)) {
      return renderTimeGiverSceneA(sceneId as TimeGiverSceneIdA, frame, fps, t);
    }
    if (B_IDS.has(sceneId)) {
      return renderTimeGiverSceneB(sceneId as TimeGiverSceneIdB, frame, fps, t);
    }
    return renderTimeGiverSceneC(sceneId as TimeGiverSceneIdC, frame, fps, t);
  };

  const isWarmScene = sceneId.startsWith('tg_epi_') || sceneId === 'tg_ch4_watch_ticks_color';

  return (
    <AbsoluteFill style={{ backgroundColor: '#080C14', overflow: 'hidden' }}>
      {resolvedSfx ? <Audio src={staticFile(resolvedSfx)} volume={sfxVol} /> : null}

      <AbsoluteFill
        style={{
          transform: `translate(${camX.toFixed(2)}px, ${camY.toFixed(2)}px) scale(${(baseScale + t * zoomDelta).toFixed(4)})`,
          transformOrigin: 'center center',
        }}
      >
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ display: 'block' }}>
          <defs>
            {/* Tinta orgánica granulada a 8 fps */}
            <filter id={roughInkId} x="-5%" y="-5%" width="110%" height="110%">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.056"
                numOctaves="3"
                seed={Math.floor(frame / 4)}
                result="roughNoise"
              />
              <feDisplacementMap
                in="SourceGraphic"
                in2="roughNoise"
                scale="2.5"
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>
            <filter id={grainId}>
              <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" stitchTiles="stitch" />
              <feColorMatrix type="saturate" values="0" />
            </filter>
          </defs>

          <g filter={`url(#${roughInkId})`}>{renderInner()}</g>

          {/* Motas sutiles flotando */}
          <g>
            {DUST_MOTES.map((d, i) => {
              const dx = (d.x * 19.2 + Math.sin(frame * 0.03 + d.phase) * 28) % 1920;
              const dy = (((d.y * 10.8 - frame * d.spd) % 920) + 920) % 920;
              const op = 0.18 + 0.34 * (0.5 + 0.5 * Math.sin(frame * 0.08 + d.phase));
              return (
                <circle
                  key={i}
                  cx={dx}
                  cy={dy}
                  r={d.r}
                  fill={isWarmScene ? '#FEF08A' : '#CBD5E1'}
                  opacity={op}
                />
              );
            })}
          </g>

          <rect x="0" y="0" width="1920" height="1080" filter={`url(#${grainId})`} opacity="0.055" />
        </svg>
      </AbsoluteFill>

      {/* Viñeta oscura cinematográfica */}
      <AbsoluteFill
        style={{
          pointerEvents: 'none',
          background:
            'radial-gradient(ellipse at center, rgba(0,0,0,0) 54%, rgba(5, 7, 12, 0.58) 100%)',
        }}
      />

      {/* Acento editorial limpio en Fraunces serif */}
      {accentText ? (
        <AbsoluteFill
          style={{
            justifyContent: 'flex-end',
            padding: '0 88px 54px',
            background: 'linear-gradient(180deg, rgba(0,0,0,0) 68%, rgba(5,7,12,0.78) 100%)',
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
              textShadow: '0 4px 16px rgba(0,0,0,0.85)',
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
