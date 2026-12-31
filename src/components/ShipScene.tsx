import React, { useId } from 'react';
import { AbsoluteFill, Audio, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { FONTS } from '../fonts';
import { renderShipSceneA } from './ShipScenesA';
import { renderShipSceneB } from './ShipScenesB';
import { renderShipSceneC } from './ShipScenesC';

export type ShipSceneId =
  | 's_pro_clock_2330'
  | 's_pro_blank_notebook'
  | 's_pro_new_person_vow'
  | 's_pro_old_boat_pier'
  | 's_pro_scraped_planks'
  | 's_pro_mateo_angry_book'
  | 's_pro_sink_thought'
  | 's_ch1_gabriel_workshop'
  | 's_ch1_gabriel_lantern'
  | 's_ch1_fifty_winters'
  | 's_ch1_athens_theseus'
  | 's_ch1_rot_plank_out'
  | 's_ch1_hammer_first_nail'
  | 's_ch1_mast_renewed'
  | 's_ch1_sails_oars_new'
  | 's_ch1_zero_old_wood'
  | 's_ch1_philosophers_riddle'
  | 's_ch1_same_or_different'
  | 's_ch1_gabriel_points_hull'
  | 's_ch1_mateo_listens'
  | 's_ch2_fifteen_resolutions'
  | 's_ch2_factory_boat_dream'
  | 's_ch2_midnight_change_all'
  | 's_ch2_planks_flying_off'
  | 's_ch2_boat_sinking_sea'
  | 's_ch2_calendar_february'
  | 's_ch2_kill_yesterday'
  | 's_ch2_hate_dec31'
  | 's_ch2_first_stumble'
  | 's_ch2_gabriel_hand_shoulder'
  | 's_ch3_valeria_sparklers'
  | 's_ch3_harbor_lights_water'
  | 's_ch3_one_oak_plank'
  | 's_ch3_hands_mallet'
  | 's_ch3_theseus_never_stopped'
  | 's_ch3_less_water_hull'
  | 's_ch3_clock_2359'
  | 's_ch3_mateo_holds_plank'
  | 's_ch3_silence_midnight'
  | 's_ch3_twelve_chimes'
  | 's_ch4_sky_gold_sparks'
  | 's_ch4_mateo_keeps_boat'
  | 's_ch4_cross_fourteen'
  | 's_ch4_kneel_at_bow'
  | 's_ch4_hammer_new_plank'
  | 's_ch4_golden_compass'
  | 's_ch4_course_not_wood'
  | 's_ch4_scars_afloat'
  | 's_ch4_mateo_smiles_midnight'
  | 's_epi_trio_fireworks'
  | 's_epi_valeria_shares_sparkler'
  | 's_epi_untie_rope'
  | 's_epi_sail_rises'
  | 's_epi_one_plank_glint'
  | 's_epi_gabriel_valeria_wave'
  | 's_epi_sailing_midnight_sea'
  | 's_epi_newyear_banner_sky'
  | 's_epi_final_happy_new_year';

export interface ShipSceneProps {
  sceneId: ShipSceneId;
  cameraShot?: 'wide' | 'medium' | 'closeup';
  beatPhase?: 'start' | 'mid' | 'climax';
  accentText?: string;
  sfxTrigger?: string;
}

const SPARKS = Array.from({ length: 16 }, (_, i) => ({
  x: (i * 179.3) % 100,
  y: 12 + ((i * 67.1) % 72),
  r: 1.8 + (i % 3) * 1.0,
  spd: 0.24 + (i % 4) * 0.08,
  phase: i * 1.7,
}));

export const ShipScene: React.FC<ShipSceneProps> = ({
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

  const roughId = `s-ink-${uid}`;
  const grainId = `s-grain-${uid}`;

  const baseScale = cameraShot === 'closeup' ? 1.06 : cameraShot === 'wide' ? 1.0 : 1.03;
  const zoomDelta = sceneId === 's_ch3_silence_midnight' ? 0.02 : beatPhase === 'climax' ? 0.045 : 0.03;
  let camX = beatPhase === 'start' ? -8 + t * 16 : beatPhase === 'climax' ? 7 - t * 14 : 0;
  let camY = (t - 0.5) * -4;

  // Micro-shake en las 12 campanadas o cuando el barco se hunde
  if ((sceneId === 's_ch3_twelve_chimes' || sceneId === 's_ch2_boat_sinking_sea') && frame >= 4 && frame <= 20) {
    const d = frame - 4;
    const dec = Math.exp(-d / 5);
    camX += Math.sin(d * 4.2) * 8 * dec;
    camY += Math.cos(d * 4.6) * 5 * dec;
  }

  const isSilentMoment = sceneId === 's_ch3_silence_midnight';
  const resolvedSfx: string | null = isSilentMoment
    ? null
    : sfxTrigger ||
      (sceneId === 's_ch3_twelve_chimes'
        ? 'sfx/midnight_chimes.wav'
        : sceneId === 's_ch1_hammer_first_nail' || sceneId === 's_ch4_hammer_new_plank'
          ? 'sfx/hammer_nail.wav'
          : sceneId === 's_ch4_sky_gold_sparks' || sceneId === 's_epi_trio_fireworks'
            ? 'sfx/fireworks_distant.wav'
            : sceneId === 's_pro_old_boat_pier' || sceneId === 's_ch1_athens_theseus' || sceneId === 's_epi_sail_rises'
              ? 'sfx/harbor_waves.wav'
              : 'sfx/swoosh_soft.wav');

  const sfxVol =
    resolvedSfx === 'sfx/midnight_chimes.wav'
      ? 0.82
      : resolvedSfx === 'sfx/hammer_nail.wav' || resolvedSfx === 'sfx/fireworks_distant.wav'
        ? 0.58
        : resolvedSfx === 'sfx/harbor_waves.wav'
          ? 0.36
          : 0.24;

  const textFade = spring({
    frame: Math.max(0, frame - 5),
    fps,
    config: { damping: 18, stiffness: 120 },
  });

  const content =
    renderShipSceneA(sceneId, frame, fps, t) ??
    renderShipSceneB(sceneId, frame, fps, t) ??
    renderShipSceneC(sceneId, frame, fps, t);

  const isWarm = sceneId.startsWith('s_epi_') || sceneId === 's_ch3_twelve_chimes' || sceneId === 's_ch4_sky_gold_sparks';

  return (
    <AbsoluteFill style={{ backgroundColor: '#050914', overflow: 'hidden' }}>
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
            {SPARKS.map((d, i) => {
              const dx = (d.x * 19.2 + Math.sin(frame * 0.03 + d.phase) * 24) % 1920;
              const dy = (((d.y * 10.8 - frame * d.spd) % 920) + 920) % 920;
              const op = 0.14 + 0.28 * (0.5 + 0.5 * Math.sin(frame * 0.08 + d.phase));
              return (
                <circle key={i} cx={dx} cy={dy} r={d.r} fill={isWarm ? '#FEF08A' : '#FDE68A'} opacity={op} />
              );
            })}
          </g>

          <rect x="0" y="0" width="1920" height="1080" filter={`url(#${grainId})`} opacity="0.045" />
        </svg>
      </AbsoluteFill>

      <AbsoluteFill
        style={{
          pointerEvents: 'none',
          background: 'radial-gradient(ellipse at center, rgba(0,0,0,0) 56%, rgba(4, 7, 14, 0.56) 100%)',
        }}
      />

      {accentText ? (
        <AbsoluteFill
          style={{
            justifyContent: 'flex-end',
            padding: '0 88px 54px',
            background: 'linear-gradient(180deg, rgba(0,0,0,0) 68%, rgba(4,7,14,0.8) 100%)',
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
