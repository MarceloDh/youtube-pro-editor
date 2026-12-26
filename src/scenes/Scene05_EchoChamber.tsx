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
import { KineticType } from '../components/KineticType';
import { PetMemePopup } from '../components/PetMemePopup';
import { FONTS } from '../fonts';
import type { SceneProps } from './Scene01_Hook';

/** b22: Fotocopia de una fotocopia degradándose Gen 1 -> Gen 2 -> Gen 3 con escáner animado */
const PhotocopyDecayScene: React.FC<{ inkColor: string; accentColor: string }> = ({
  inkColor,
  accentColor,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const p1 = spring({ frame, fps, config: { damping: 16, stiffness: 170 } });
  const p2 = spring({ frame: Math.max(0, frame - 26), fps, config: { damping: 16, stiffness: 170 } });
  const p3 = spring({ frame: Math.max(0, frame - 56), fps, config: { damping: 14, stiffness: 180 } });
  const scanY = ((frame * 14) % 920) + 120;

  const sheets = [
    { label: 'WEB ORIGINAL', sub: 'Humano', y: 150, rot: -2, p: p1, quality: 1 },
    { label: 'IA GEN 2', sub: 'Copia', y: 450, rot: 2.5, p: p2, quality: 0.6 },
    { label: 'IA GEN 10', sub: 'Ruido', y: 750, rot: -4, p: p3, quality: 0.25 },
  ];

  return (
    <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', paddingBottom: 280 }}>
      <svg width="920" height="1140" viewBox="0 0 920 1140">
        {sheets.map((s, idx) => (
          <g
            key={idx}
            transform={`translate(460 ${s.y + (1 - s.p) * 80}) rotate(${s.rot}) scale(${0.86 + s.p * 0.14})`}
            opacity={s.p}
          >
            {/* Sombra dura */}
            <rect x="-320" y="-92" width="660" height="218" fill={inkColor} transform="translate(14 14)" />
            {/* Hoja degradándose progresivamente */}
            <rect
              x="-320"
              y="-92"
              width="660"
              height="218"
              fill={idx === 0 ? '#FFFDF8' : idx === 1 ? '#E6DFD2' : '#CEC4B4'}
              stroke={inkColor}
              strokeWidth="6"
            />
            <text
              x="-275"
              y="-22"
              fill={idx === 2 ? accentColor : inkColor}
              fontSize="50"
              fontWeight="800"
              fontFamily={FONTS.display}
              opacity={idx === 2 ? 0.85 : 1}
            >
              {s.label}
            </text>
            <text
              x="295"
              y="-24"
              textAnchor="end"
              fill={accentColor}
              fontSize="40"
              fontWeight="700"
              fontFamily={FONTS.handwritten}
            >
              {s.sub}
            </text>
            {/* Barras de contenido que se fragmentan en cada generación */}
            <rect x="-275" y="16" width={480 * s.quality + 60} height="18" fill={inkColor} opacity={s.quality} />
            <rect
              x={idx === 2 ? -220 : -275}
              y="54"
              width={360 * s.quality + 90}
              height="18"
              fill={idx === 2 ? accentColor : inkColor}
              opacity={s.quality + 0.15}
            />
            {idx === 2 ? (
              <path
                d="M-275 88 L-120 74 L20 96 L180 68 L280 92"
                fill="none"
                stroke={accentColor}
                strokeWidth="7"
              />
            ) : null}
          </g>
        ))}

        {/* Haz de escáner barriendo las copias */}
        <rect x="70" y={scanY} width="780" height="12" fill={accentColor} opacity="0.72" />
      </svg>
    </AbsoluteFill>
  );
};

export const Scene05_EchoChamber: React.FC<SceneProps> = ({ brief, blocks, manifest }) => {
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

            {block.id === 'b22' ? (
              <PhotocopyDecayScene
                inkColor={brief.palette.ink}
                accentColor={brief.palette.accent}
              />
            ) : null}

            {block.type === 'broll_video' ? (
              <BrollShot
                src={brollSrc}
                accentText={block.accentText}
                accentColor={brief.palette.accent}
                durationInFrames={durationInFrames}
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
