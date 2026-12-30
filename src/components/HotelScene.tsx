import React, { useId } from 'react';
import { AbsoluteFill, Audio, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { FONTS } from '../fonts';
import { renderHotelSceneA, type HotelSceneIdA } from './HotelScenesA';
import { renderHotelSceneB, type HotelSceneIdB } from './HotelScenesB';
import { renderHotelSceneC, type HotelSceneIdC } from './HotelScenesC';

export type HotelSceneId = HotelSceneIdA | HotelSceneIdB | HotelSceneIdC;

interface HotelSceneProps {
  sceneId: HotelSceneId;
  cameraShot?: 'wide' | 'medium' | 'closeup';
  beatPhase?: 'start' | 'mid' | 'climax';
  accentText?: string;
  sfxTrigger?: string;
}

const MOTES = Array.from({ length: 18 }, (_, i) => ({
  x: (i * 179.3) % 100,
  y: 12 + ((i * 67.1) % 72),
  r: 1.8 + (i % 3) * 1.1,
  spd: 0.22 + (i % 4) * 0.09,
  phase: i * 1.8,
}));

const A_SET = new Set<string>([
  'h_pro_rain_exterior', 'h_pro_lobby_two_keys', 'h_pro_room_101_keyhole', 'h_pro_master_key_macro',
  'h_pro_infinite_corridor', 'h_pro_choice_julian', 'h_pro_modern_overload', 'h_ch1_julian_enters',
  'h_ch1_concierge_presents_101', 'h_ch1_julian_relief', 'h_ch1_elena_fireplace', 'h_ch1_elena_peace_closeup',
  'h_ch1_master_key_drop', 'h_ch1_concierge_whisper', 'h_ch1_question_in_mind', 'h_ch1_world_teaches_more',
  'h_ch1_brighter_job_city', 'h_ch1_hand_returns_101', 'h_ch1_hand_takes_master', 'h_ch1_enter_cage_elevator',
]);

const B_SET = new Set<string>([
  'h_ch2_floor14_door', 'h_ch2_floor14_balcony', 'h_ch2_what_about_30', 'h_ch2_press_up_button',
  'h_ch2_elevator_to_48', 'h_ch2_floor48_piano', 'h_ch2_drop_and_lift_bag', 'h_ch2_fifty_floors_left',
  'h_ch2_escalation_triptych', 'h_ch2_floor70_curtains', 'h_ch2_thirty_tabs_browser', 'h_ch2_postponed_desk',
  'h_ch2_one_foot_outside', 'h_ch3_4am_clock_hall', 'h_ch3_floor89_lonely_steps', 'h_ch3_tired_travelers_pass',
  'h_ch3_comparing_doors', 'h_ch3_elevator_hits_100', 'h_ch3_trembling_key_100', 'h_ch3_suite100_marble_gold',
]);

export const HotelScene: React.FC<HotelSceneProps> = ({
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

  const roughId = `h-ink-${uid}`;
  const grainId = `h-grain-${uid}`;

  const baseScale = cameraShot === 'closeup' ? 1.07 : cameraShot === 'wide' ? 1.0 : 1.035;
  const zoomDelta = sceneId === 'h_ch3_step_toward_bed' ? 0.02 : beatPhase === 'climax' ? 0.048 : 0.032;
  let camX = beatPhase === 'start' ? -10 + t * 20 : beatPhase === 'climax' ? 8 - t * 16 : 0;
  let camY = (t - 0.5) * -5;

  // Micro-shake físico en el campanazo del check-out
  if (sceneId === 'h_ch3_bronze_bell_rings' && frame >= 4 && frame <= 18) {
    const d = frame - 4;
    const dec = Math.exp(-d / 4);
    camX += Math.sin(d * 4.5) * 8 * dec;
    camY += Math.cos(d * 4.8) * 6 * dec;
  }

  // Dirección sonora exacta:
  // - SILENCIO ABSOLUTO en h_ch3_step_toward_bed justo antes del campanazo
  // - Campana de bronce resonante en h_ch3_bronze_bell_rings
  // - Timbre de ascensor en escenas de ascensor
  // - Tintineo de llaves en escenas de la llave maestra
  const isSilentMoment = sceneId === 'h_ch3_step_toward_bed';
  const resolvedSfx: string | null = isSilentMoment
    ? null
    : sfxTrigger ||
      (sceneId === 'h_ch3_bronze_bell_rings'
        ? 'sfx/hotel_bell.wav'
        : sceneId === 'h_ch1_enter_cage_elevator' ||
            sceneId === 'h_ch2_elevator_to_48' ||
            sceneId === 'h_ch3_elevator_hits_100' ||
            sceneId === 'h_ch4_elevator_down_empty'
          ? 'sfx/elevator_ding.wav'
          : sceneId === 'h_pro_master_key_macro' ||
              sceneId === 'h_ch1_master_key_drop' ||
              sceneId === 'h_ch1_hand_takes_master' ||
              sceneId === 'h_ch3_trembling_key_100' ||
              sceneId === 'h_ch4_julian_returns_master'
            ? 'sfx/key_jingle.wav'
            : sceneId === 'h_ch2_press_up_button'
              ? 'sfx/pop.wav'
              : sceneId === 'h_epi_close_door_inside'
                ? 'sfx/door_close.wav'
                : 'sfx/swoosh_soft.wav');

  const sfxVol =
    resolvedSfx === 'sfx/hotel_bell.wav'
      ? 0.78
      : resolvedSfx === 'sfx/elevator_ding.wav' || resolvedSfx === 'sfx/key_jingle.wav'
        ? 0.45
        : 0.26;

  const textFade = spring({
    frame: Math.max(0, frame - 5),
    fps,
    config: { damping: 18, stiffness: 120 },
  });

  const renderInner = () => {
    if (A_SET.has(sceneId)) return renderHotelSceneA(sceneId as HotelSceneIdA, frame, fps, t);
    if (B_SET.has(sceneId)) return renderHotelSceneB(sceneId as HotelSceneIdB, frame, fps, t);
    return renderHotelSceneC(sceneId as HotelSceneIdC, frame, fps, t);
  };

  const isWarm = sceneId.startsWith('h_epi_') || sceneId === 'h_ch1_elena_fireplace' || sceneId === 'h_ch1_elena_peace_closeup';

  return (
    <AbsoluteFill style={{ backgroundColor: '#080B14', overflow: 'hidden' }}>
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
                baseFrequency="0.052"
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

          <g filter={`url(#${roughId})`}>{renderInner()}</g>

          <g>
            {MOTES.map((d, i) => {
              const dx = (d.x * 19.2 + Math.sin(frame * 0.03 + d.phase) * 26) % 1920;
              const dy = (((d.y * 10.8 - frame * d.spd) % 920) + 920) % 920;
              const op = 0.16 + 0.3 * (0.5 + 0.5 * Math.sin(frame * 0.08 + d.phase));
              return (
                <circle key={i} cx={dx} cy={dy} r={d.r} fill={isWarm ? '#FEF08A' : '#FDE68A'} opacity={op} />
              );
            })}
          </g>

          <rect x="0" y="0" width="1920" height="1080" filter={`url(#${grainId})`} opacity="0.05" />
        </svg>
      </AbsoluteFill>

      {/* Viñeta Art-Deco */}
      <AbsoluteFill
        style={{
          pointerEvents: 'none',
          background: 'radial-gradient(ellipse at center, rgba(0,0,0,0) 56%, rgba(5, 7, 12, 0.56) 100%)',
        }}
      />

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
