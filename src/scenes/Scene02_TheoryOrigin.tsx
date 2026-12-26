import React from 'react';
import {
  AbsoluteFill,
  Sequence,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { BrollShot } from '../components/BrollShot';
import { CreativeBackground } from '../components/CreativeBackground';
import { EditorialCutout } from '../components/EditorialCutout';
import { KineticType } from '../components/KineticType';
import { PetMemePopup } from '../components/PetMemePopup';
import { FONTS } from '../fonts';
import type { SceneProps } from './Scene01_Hook';

/** b07: Línea temporal Blueprint 2016 -> HOY: señal humana cae mientras señal bot sube */
const TimelineBlueprintGraph: React.FC<{ accentColor: string }> = ({ accentColor }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const drawHuman = spring({ frame, fps, config: { damping: 20, stiffness: 85 } });
  const drawBots = spring({
    frame: Math.max(0, frame - 16),
    fps,
    config: { damping: 18, stiffness: 90 },
  });
  const nodePop = spring({
    frame: Math.max(0, frame - 26),
    fps,
    config: { damping: 12, stiffness: 220 },
  });

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        padding: '120px 64px 340px',
      }}
    >
      <div
        style={{
          fontFamily: FONTS.display,
          fontSize: 78,
          fontWeight: 800,
          color: '#FFFDF8',
          marginBottom: 24,
          letterSpacing: '-0.02em',
        }}
      >
        2016 → HOY
      </div>

      <svg width="920" height="760" viewBox="0 0 920 760">
        {/* Ejes */}
        <line x1="80" y1="640" x2="860" y2="640" stroke="#F2ECE1" strokeWidth="5" />
        <line x1="80" y1="640" x2="80" y2="80" stroke="#F2ECE1" strokeWidth="5" />

        {/* Línea humana cayendo */}
        <path
          d="M 100 170 C 260 180, 390 360, 560 470 C 680 545, 760 570, 840 580"
          fill="none"
          stroke="#5CE1E6"
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray="980"
          strokeDashoffset={980 * (1 - drawHuman)}
        />

        {/* Línea bot disparándose */}
        <path
          d="M 100 570 C 260 545, 420 420, 560 250 C 690 140, 770 115, 840 96"
          fill="none"
          stroke={accentColor}
          strokeWidth="15"
          strokeLinecap="round"
          strokeDasharray="1020"
          strokeDashoffset={1020 * (1 - drawBots)}
        />

        {/* Punto de cruce destacado */}
        <circle cx="485" cy="365" r={22 * nodePop} fill="#FFE156" stroke="#13263A" strokeWidth="6" />

        {/* Etiquetas breves */}
        <text x="115" y="135" fill="#5CE1E6" fontSize="38" fontWeight="800" fontFamily={FONTS.display}>
          HUMANOS
        </text>
        <text x="650" y="72" fill={accentColor} fontSize="42" fontWeight="800" fontFamily={FONTS.display}>
          BOTS
        </text>
        <text x="90" y="705" fill="#F2ECE1" fontSize="34" fontWeight="700" fontFamily={FONTS.subtitle}>
          2016
        </text>
        <text x="445" y="705" fill="#FFE156" fontSize="34" fontWeight="700" fontFamily={FONTS.subtitle}>
          2021
        </text>
        <text x="770" y="705" fill="#F2ECE1" fontSize="34" fontWeight="700" fontFamily={FONTS.subtitle}>
          HOY
        </text>
      </svg>
    </AbsoluteFill>
  );
};

/** b09: Escena 2D articulada de granja de clics con brazos mecánicos fabricando likes */
const ClickFarmRiggedScene: React.FC<{ inkColor: string; accentColor: string }> = ({
  inkColor,
  accentColor,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({ frame, fps, config: { damping: 15, stiffness: 180 } });
  const leverAngle = Math.sin(frame / 6) * 28;
  const tap1 = Math.abs(Math.sin(frame / 4)) * 28;
  const tap2 = Math.abs(Math.sin((frame + 6) / 4)) * 28;
  const tap3 = Math.abs(Math.sin((frame + 12) / 4)) * 28;

  const hearts = [0, 1, 2, 3, 4].map((i) => {
    const cycle = (frame + i * 16) % 52;
    return {
      x: 240 + i * 115,
      y: 660 - cycle * 9,
      opacity: Math.max(0, 1 - cycle / 52),
      scale: 0.7 + (cycle / 52) * 0.6,
    };
  });

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        paddingBottom: 280,
      }}
    >
      <svg
        width="960"
        height="1120"
        viewBox="0 0 960 1120"
        style={{ transform: `translateY(${(1 - enter) * 110}px)`, opacity: enter }}
      >
        {/* Corazones flotando fabricados artificialmente */}
        {hearts.map((h, i) => (
          <g key={i} transform={`translate(${h.x} ${h.y}) scale(${h.scale})`} opacity={h.opacity}>
            <path
              d="M0 18 C-26 -2, -26 -28, 0 -14 C26 -28, 26 -2, 0 18 Z"
              fill={accentColor}
              stroke={inkColor}
              strokeWidth="4"
            />
          </g>
        ))}

        {/* Consola de granja de bots */}
        <rect x="110" y="690" width="740" height="250" fill="#1D1C1A" stroke={inkColor} strokeWidth="8" />
        {/* 3 Pantallas recibiendo clics */}
        {[200, 420, 640].map((x, idx) => (
          <g key={idx}>
            <rect x={x} y="730" width="120" height="165" fill="#F2ECE1" stroke={inkColor} strokeWidth="6" />
            <circle
              cx={x + 60}
              cy="812"
              r={idx === 0 ? 18 + tap1 * 0.25 : idx === 1 ? 18 + tap2 * 0.25 : 18 + tap3 * 0.25}
              fill={accentColor}
            />
          </g>
        ))}

        {/* 3 Brazos mecánicos articulados golpeando las pantallas */}
        {[
          { x: 260, tap: tap1 },
          { x: 480, tap: tap2 },
          { x: 700, tap: tap3 },
        ].map((arm, idx) => (
          <g key={idx} transform={`translate(${arm.x} ${420 + arm.tap})`}>
            <rect x="-18" y="0" width="36" height="260" fill="#8C867B" stroke={inkColor} strokeWidth="7" />
            <circle cx="0" cy="0" r="26" fill={accentColor} stroke={inkColor} strokeWidth="7" />
            <circle cx="0" cy="268" r="24" fill="#FFE156" stroke={inkColor} strokeWidth="7" />
          </g>
        ))}

        {/* Viga superior + palanca motriz oscilando */}
        <rect x="90" y="380" width="780" height="44" fill={inkColor} />
        <g transform={`translate(830 402) rotate(${leverAngle})`}>
          <line x1="0" y1="0" x2="90" y2="-110" stroke={inkColor} strokeWidth="14" strokeLinecap="round" />
          <circle cx="90" cy="-110" r="26" fill={accentColor} stroke={inkColor} strokeWidth="7" />
        </g>

        {/* Etiqueta manuscrita editorial */}
        <text
          x="480"
          y="230"
          textAnchor="middle"
          fill={inkColor}
          fontSize="74"
          fontWeight="700"
          fontFamily={FONTS.handwritten}
        >
          fábrica de clics 24/7
        </text>
      </svg>
    </AbsoluteFill>
  );
};

export const Scene02_TheoryOrigin: React.FC<SceneProps> = ({ brief, blocks, manifest }) => {
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill>
      {blocks.map((block) => {
        const from = Math.round(block.startSec * fps);
        const durationInFrames = Math.max(1, Math.round((block.endSec - block.startSec) * fps));
        const bgTheme = block.background ?? 'boiling_paper';
        const brollSrc = block.assetId ? manifest.broll[block.assetId] : undefined;
        const petFile = block.petMemeOverlay
          ? manifest.pets[block.petMemeOverlay.emotion]
          : undefined;

        return (
          <Sequence key={block.id} from={from} durationInFrames={durationInFrames}>
            {block.type !== 'broll_video' ? (
              <CreativeBackground
                theme={bgTheme}
                baseColor={brief.palette.bg}
                inkColor={brief.palette.ink}
                accentColor={brief.palette.accent}
                paperTextures={manifest.textures}
              />
            ) : null}

            {block.type === 'editorial_cutout' && block.headline ? (
              <EditorialCutout
                headline={block.headline}
                accentText={block.accentText}
                inkColor={brief.palette.ink}
                accentColor={brief.palette.accent}
                variant="forum"
              />
            ) : null}

            {block.id === 'b07' ? (
              <TimelineBlueprintGraph accentColor={brief.palette.accent} />
            ) : null}

            {block.type === 'broll_video' ? (
              <BrollShot
                src={brollSrc}
                accentText={block.accentText}
                accentColor={brief.palette.accent}
                durationInFrames={durationInFrames}
              />
            ) : null}

            {block.id === 'b09' ? (
              <ClickFarmRiggedScene
                inkColor={brief.palette.ink}
                accentColor={brief.palette.accent}
              />
            ) : null}

            {block.type === 'kinetic_type' && block.headline ? (
              <KineticType
                headline={block.headline}
                inkColor={brief.palette.ink}
                accentColor={brief.palette.accent}
              />
            ) : null}

            {brief.allowMemes && block.petMemeOverlay?.enabled && petFile ? (
              <Sequence
                from={Math.round(block.petMemeOverlay.delaySec * fps)}
                durationInFrames={Math.max(1, Math.round(block.petMemeOverlay.durationSec * fps))}
              >
                <PetMemePopup src={petFile} position="bottom-left" />
              </Sequence>
            ) : null}
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
