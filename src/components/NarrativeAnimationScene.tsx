import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Img,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { FONTS } from '../fonts';

export type NarrativeSceneId =
  | 'desk_overload'
  | 'rain_walk_to_workshop'
  | 'door_open_workshop'
  | 'carpenter_planing'
  | 'grab_bottle_lift'
  | 'bottle_closeup_water'
  | 'arm_hold_steady'
  | 'arm_tremble_hour'
  | 'arm_collapse_day'
  | 'bottle_drop_table'
  | 'push_bottle_away'
  | 'dawn_walk_free';

interface NarrativeAnimationSceneProps {
  sceneId: NarrativeSceneId;
  cameraShot?: 'wide' | 'medium' | 'closeup';
  beatPhase?: 'start' | 'mid' | 'climax';
  accentText?: string;
  sfxTrigger?: string;
}

const DUST_SEEDS = Array.from({ length: 28 }, (_, i) => ({
  x: (i * 137.5) % 100,
  y: (i * 73.1) % 100,
  r: 2 + (i % 4) * 1.4,
  spd: 0.25 + (i % 5) * 0.14,
  phase: i * 1.7,
}));

const RAIN_SEEDS = Array.from({ length: 58 }, (_, i) => ({
  x: (i * 53.7) % 120,
  y: (i * 39.3) % 100,
  len: 36 + (i % 4) * 18,
  spd: 26 + (i % 5) * 10,
  op: i % 2 === 0 ? 0.42 : 0.22,
}));

/**
 * Escena narrativa cinematográfica 2.5D de alta calidad (Canal A: Parábolas Modernas):
 * - Ilustración 16:9 pintada a mano (tinta + gouache cálido) en `public/scenes/pm01/<sceneId>.png`
 * - Cámara viva por encuadre (`wide` / `medium` / `closeup`) y `beatPhase` (`start` / `mid` / `climax`)
 * - Capas FX animadas en tiempo real (lluvia diagonal multicapa, motas de aserrín en haces de luz,
 *   temblor físico de esfuerzo, ondas de impacto con spring, fuga de luz cálida dorada)
 * - Micro-SFX sincronizado al frame exacto de la acción
 */
export const NarrativeAnimationScene: React.FC<NarrativeAnimationSceneProps> = ({
  sceneId,
  cameraShot = 'medium',
  beatPhase = 'mid',
  accentText,
  sfxTrigger,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const t = Math.min(1, frame / Math.max(1, durationInFrames));

  const imgSrc = staticFile(`scenes/pm01/${sceneId}.jpg`);

  // Encuadre y movimiento de cámara cinematográfico (nunca quieto)
  const baseScale = cameraShot === 'closeup' ? 1.24 : cameraShot === 'medium' ? 1.12 : 1.03;
  const zoomDelta = beatPhase === 'climax' ? 0.08 : beatPhase === 'mid' ? 0.06 : 0.05;
  const dirX = beatPhase === 'start' ? -1 : beatPhase === 'climax' ? 1 : 0;
  let panX = dirX * (t - 0.5) * 34;
  let panY = cameraShot === 'closeup' ? -16 + (t - 0.5) * -14 : (t - 0.5) * -10;
  let extraScale = 0;

  // FX específicos por acción literal
  const isRain = sceneId === 'rain_walk_to_workshop';
  const isDustWarm =
    sceneId === 'door_open_workshop' ||
    sceneId === 'carpenter_planing' ||
    sceneId === 'grab_bottle_lift' ||
    sceneId === 'bottle_closeup_water' ||
    sceneId === 'arm_hold_steady';
  const isStrain = sceneId === 'arm_tremble_hour' || sceneId === 'arm_collapse_day';
  const isDrop = sceneId === 'bottle_drop_table';
  const isGoldenRelease = sceneId === 'push_bottle_away' || sceneId === 'dawn_walk_free';
  const isDesk = sceneId === 'desk_overload';

  if (isStrain) {
    const amp = sceneId === 'arm_collapse_day' ? 5.2 : 3.4;
    panX += Math.sin(frame * 1.35) * amp;
    panY += Math.cos(frame * 1.75) * (amp * 0.75);
  }

  let impactWave = 0;
  if (isDrop) {
    const hitStart = 12;
    if (frame >= hitStart) {
      const df = frame - hitStart;
      const slam = spring({ frame: df, fps, config: { damping: 10, stiffness: 320, mass: 0.7 } });
      const decay = Math.exp(-df / 9);
      extraScale = slam * 0.065 * decay;
      panX += Math.sin(df * 3.1) * 7.5 * decay;
      panY += Math.cos(df * 4.0) * 6.0 * decay;
      impactWave = Math.min(1, df / 22);
    }
  }

  // Destello suave de relámpago en la tormenta
  const lightning =
    isRain && (frame === 18 || frame === 21 || frame === 66) ? 0.22 : 0;

  // Pulso frío de pantalla en desk_overload
  const screenFlicker = isDesk ? 0.06 + Math.sin(frame * 0.42) * 0.04 : 0;

  // Pulso de tensión cálido/rojo en el brazo que tiembla
  const strainVignette = isStrain ? 0.28 + Math.sin(frame * 0.35) * 0.12 : 0;

  // SFX automático sincronizado
  const defaultSfx =
    sfxTrigger ||
    (isDrop
      ? 'sfx/impact.wav'
      : sceneId === 'push_bottle_away'
        ? 'sfx/swoosh_soft.wav'
        : isDesk
          ? 'sfx/notify.wav'
          : sceneId === 'door_open_workshop'
            ? 'sfx/bell_phase.wav'
            : sceneId === 'grab_bottle_lift'
              ? 'sfx/pop.wav'
              : isStrain
                ? 'sfx/tick.wav'
                : 'sfx/swoosh_soft.wav');

  const finalScale = baseScale + t * zoomDelta + extraScale;
  const textFade = spring({
    frame: Math.max(0, frame - 4),
    fps,
    config: { damping: 18, stiffness: 130 },
  });

  return (
    <AbsoluteFill style={{ backgroundColor: '#14110F', overflow: 'hidden' }}>
      <Audio src={staticFile(defaultSfx)} volume={0.34} />

      {/* Capa base: ilustración 16:9 pintada a mano con movimiento de cámara 2.5D */}
      <AbsoluteFill
        style={{
          transform: `translate(${panX.toFixed(2)}px, ${panY.toFixed(2)}px) scale(${finalScale.toFixed(4)})`,
          transformOrigin: 'center center',
        }}
      >
        <Img
          src={imgSrc}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: isStrain
              ? 'contrast(1.08) saturate(0.95)'
              : isGoldenRelease
                ? 'contrast(1.04) saturate(1.08) brightness(1.02)'
                : 'contrast(1.04) saturate(1.0)',
          }}
        />
      </AbsoluteFill>

      {/* FX: Lluvia diagonal en 2 profundidades */}
      {isRain ? (
        <svg
          width="1920"
          height="1080"
          viewBox="0 0 1920 1080"
          style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
        >
          {RAIN_SEEDS.map((r, i) => {
            const rx = ((r.x * 19.2 - frame * (r.spd * 0.36)) % 2200 + 2200) % 2200 - 140;
            const ry = ((r.y * 10.8 + frame * r.spd) % 1240) - 80;
            return (
              <line
                key={i}
                x1={rx}
                y1={ry}
                x2={rx - r.len * 0.32}
                y2={ry + r.len}
                stroke="#DBEAFE"
                strokeWidth={i % 2 === 0 ? 2.6 : 1.5}
                opacity={r.op}
                strokeLinecap="round"
              />
            );
          })}
        </svg>
      ) : null}

      {/* FX: Motas doradas de aserrín / polvo en haces de luz */}
      {(isDustWarm || isGoldenRelease || isDrop) ? (
        <svg
          width="1920"
          height="1080"
          viewBox="0 0 1920 1080"
          style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
        >
          {DUST_SEEDS.map((d, i) => {
            const dx = (d.x * 19.2 + Math.sin(frame * 0.03 + d.phase) * 32) % 1920;
            const dy = (((d.y * 10.8 - frame * d.spd * 1.4) % 1080) + 1080) % 1080;
            const op = 0.25 + 0.35 * (0.5 + 0.5 * Math.sin(frame * 0.08 + d.phase));
            return <circle key={i} cx={dx} cy={dy} r={d.r} fill="#FEF3C7" opacity={op} />;
          })}
        </svg>
      ) : null}

      {/* FX: Onda expansiva sutil al caer la botella */}
      {isDrop && impactWave > 0 && impactWave < 1 ? (
        <svg
          width="1920"
          height="1080"
          viewBox="0 0 1920 1080"
          style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
        >
          <ellipse
            cx="960"
            cy="680"
            rx={110 + impactWave * 420}
            ry={24 + impactWave * 64}
            fill="none"
            stroke="#FEF3C7"
            strokeWidth={6 * (1 - impactWave)}
            opacity={(1 - impactWave) * 0.72}
          />
        </svg>
      ) : null}

      {/* FX: Fuga de luz dorada deslizándose en momentos de alivio / amanecer */}
      {isGoldenRelease ? (
        <AbsoluteFill
          style={{
            pointerEvents: 'none',
            background: `radial-gradient(circle at ${22 + t * 56}% ${24 + t * 12}%, rgba(254, 240, 138, 0.22) 0%, rgba(251, 146, 60, 0.08) 38%, rgba(0,0,0,0) 72%)`,
          }}
        />
      ) : null}

      {/* FX: Pulso azul frío de laptop en escritorio nocturno */}
      {isDesk ? (
        <AbsoluteFill
          style={{
            pointerEvents: 'none',
            background: `radial-gradient(circle at 52% 66%, rgba(56, 189, 248, ${screenFlicker.toFixed(3)}) 0%, rgba(0,0,0,0) 56%)`,
          }}
        />
      ) : null}

      {/* FX: Relámpago lejano en tormenta */}
      {lightning > 0 ? (
        <AbsoluteFill style={{ pointerEvents: 'none', backgroundColor: `rgba(219, 234, 254, ${lightning})` }} />
      ) : null}

      {/* Viñeta cinematográfica suave (y pulso rojo sutil en escenas de esfuerzo) */}
      <AbsoluteFill
        style={{
          pointerEvents: 'none',
          background: isStrain
            ? `radial-gradient(ellipse at center, rgba(0,0,0,0) 48%, rgba(127, 29, 29, ${strainVignette.toFixed(3)}) 100%)`
            : 'radial-gradient(ellipse at center, rgba(0,0,0,0) 58%, rgba(12, 10, 9, 0.42) 100%)',
        }}
      />

      {/* Acento editorial sutil en Fraunces serif (solo si accentText está presente, sin caja rectangular) */}
      {accentText ? (
        <AbsoluteFill
          style={{
            justifyContent: 'flex-end',
            padding: '0 92px 62px',
            background:
              'linear-gradient(180deg, rgba(0,0,0,0) 64%, rgba(12,10,9,0.72) 100%)',
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              fontFamily: FONTS.serifDisplay,
              fontSize: 56,
              fontWeight: 700,
              color: '#FAF6EE',
              letterSpacing: '-0.02em',
              textShadow: '0 4px 18px rgba(0,0,0,0.78)',
              opacity: textFade,
              transform: `translateY(${(1 - textFade) * 16}px)`,
            }}
          >
            {accentText}
          </div>
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};
