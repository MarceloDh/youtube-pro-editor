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

/** b26: Split vertical 2D — arriba humano furioso tecleando, abajo servidor frío parpadeando en silencio */
const HumanVsServerSplit: React.FC<{ inkColor: string; accentColor: string }> = ({
  inkColor,
  accentColor,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const splitIn = spring({ frame, fps, config: { damping: 15, stiffness: 180 } });
  const shakeX = Math.sin(frame * 1.4) * 5;
  const handBounce = Math.abs(Math.sin(frame * 0.9)) * 22;

  return (
    <AbsoluteFill style={{ flexDirection: 'column' }}>
      {/* Mitad superior: Humano enojado discutiendo */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          paddingTop: 120,
          borderBottom: `8px solid ${inkColor}`,
          transform: `translateY(${(1 - splitIn) * -80}px)`,
        }}
      >
        <div
          style={{
            fontFamily: FONTS.display,
            fontSize: 58,
            fontWeight: 800,
            color: accentColor,
            marginBottom: 12,
          }}
        >
          TÚ DISCUTIENDO
        </div>
        <svg width="680" height="440" viewBox="0 0 680 440">
          <g transform={`translate(${340 + shakeX} 240)`}>
            {/* Torso */}
            <path d="M-110 170 L-88 20 Q0 -12 88 20 L110 170 Z" fill={inkColor} />
            {/* Cabeza furiosa */}
            <circle cx="0" cy="-76" r="76" fill="#F1C39B" stroke={inkColor} strokeWidth="7" />
            {/* Cejas enojadas */}
            <line x1="-42" y1="-98" x2="-10" y2="-82" stroke={inkColor} strokeWidth="8" strokeLinecap="round" />
            <line x1="42" y1="-98" x2="10" y2="-82" stroke={inkColor} strokeWidth="8" strokeLinecap="round" />
            <circle cx="-24" cy="-72" r="8" fill={inkColor} />
            <circle cx="24" cy="-72" r="8" fill={inkColor} />
            <path d="M-24 -36 Q0 -52 24 -36" stroke={inkColor} strokeWidth="7" fill="none" />
            {/* Vapor de enojo */}
            <path d="M92 -118 Q112 -140 94 -160" stroke={accentColor} strokeWidth="8" fill="none" strokeLinecap="round" />
            <path d="M-92 -118 Q-112 -140 -94 -160" stroke={accentColor} strokeWidth="8" fill="none" strokeLinecap="round" />
            {/* Manos golpeando teclado */}
            <circle cx="-75" cy={110 - handBounce} r="22" fill="#F1C39B" stroke={inkColor} strokeWidth="6" />
            <circle cx="75" cy={110 - (22 - handBounce)} r="22" fill="#F1C39B" stroke={inkColor} strokeWidth="6" />
            <rect x="-150" y="132" width="300" height="30" fill="#555" stroke={inkColor} strokeWidth="6" />
          </g>
        </svg>
      </div>

      {/* Mitad inferior: Servidor silencioso parpadeando */}
      <div
        style={{
          flex: 1.15,
          backgroundColor: '#131416',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-start',
          alignItems: 'center',
          paddingTop: 90,
          paddingBottom: 320,
          transform: `translateY(${(1 - splitIn) * 80}px)`,
        }}
      >
        <div
          style={{
            fontFamily: FONTS.display,
            fontSize: 56,
            fontWeight: 800,
            color: '#5CE1E6',
            marginBottom: 24,
          }}
        >
          EL SERVIDOR EN SILENCIO
        </div>
        <svg width="620" height="390" viewBox="0 0 620 390">
          <rect x="110" y="20" width="400" height="340" fill="#1D2126" stroke="#5CE1E6" strokeWidth="6" />
          {[70, 155, 240].map((y, idx) => {
            const blinkOn = Math.floor((frame + idx * 9) / 10) % 2 === 0;
            return (
              <g key={idx}>
                <rect x="145" y={y} width="330" height="58" fill="#111316" stroke="#36414D" strokeWidth="4" />
                <circle cx="182" cy={y + 29} r="10" fill={blinkOn ? '#5CE1E6' : '#263845'} />
                <circle cx="216" cy={y + 29} r="10" fill={idx === 1 && !blinkOn ? accentColor : '#263845'} />
                <rect x="275" y={y + 21} width="165" height="16" fill="#2A343E" />
              </g>
            );
          })}
        </svg>
      </div>
    </AbsoluteFill>
  );
};

/** b27: Radar Blueprint escaneando comentario oscilando entre HUMANO y BOT */
const IdentityScannerGraphic: React.FC<{ accentColor: string }> = ({ accentColor }) => {
  const frame = useCurrentFrame();
  const sweepAngle = (frame * 6) % 360;
  const isBotGuess = Math.floor(frame / 10) % 2 === 0;

  return (
    <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', paddingBottom: 300 }}>
      <svg width="680" height="680" viewBox="0 0 680 680">
        <circle cx="340" cy="340" r="280" fill="none" stroke="#F2ECE1" strokeWidth="4" opacity="0.35" />
        <circle cx="340" cy="340" r="190" fill="none" stroke="#F2ECE1" strokeWidth="4" opacity="0.28" />
        <circle cx="340" cy="340" r="95" fill="none" stroke="#F2ECE1" strokeWidth="4" opacity="0.25" />
        <line x1="60" y1="340" x2="620" y2="340" stroke="#F2ECE1" strokeWidth="3" opacity="0.25" />
        <line x1="340" y1="60" x2="340" y2="620" stroke="#F2ECE1" strokeWidth="3" opacity="0.25" />

        {/* Haz del radar girando */}
        <g transform={`translate(340 340) rotate(${sweepAngle})`}>
          <path d="M 0 0 L 0 -280 A 280 280 0 0 1 160 -230 Z" fill={isBotGuess ? accentColor : '#5CE1E6'} opacity="0.34" />
          <line x1="0" y1="0" x2="0" y2="-280" stroke={isBotGuess ? accentColor : '#5CE1E6'} strokeWidth="8" />
        </g>

        <circle cx="340" cy="340" r="22" fill="#FFFDF8" />
      </svg>

      <div
        style={{
          marginTop: 28,
          fontFamily: FONTS.display,
          fontSize: 96,
          fontWeight: 800,
          color: isBotGuess ? accentColor : '#5CE1E6',
          letterSpacing: '-0.02em',
        }}
      >
        {isBotGuess ? '¿BOT?' : '¿HUMANO?'}
      </div>
    </AbsoluteFill>
  );
};

export const Scene06_PlotTwistEnding: React.FC<SceneProps> = ({ brief, blocks, manifest }) => {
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

            {block.type === 'broll_video' ? (
              <BrollShot
                src={brollSrc}
                accentText={block.accentText}
                accentColor={brief.palette.accent}
                durationInFrames={durationInFrames}
              />
            ) : null}

            {block.id === 'b26' ? (
              <HumanVsServerSplit
                inkColor={brief.palette.ink}
                accentColor={brief.palette.accent}
              />
            ) : null}

            {block.id === 'b27' ? (
              <IdentityScannerGraphic accentColor={brief.palette.accent} />
            ) : null}

            {block.type === 'editorial_cutout' && block.headline ? (
              <EditorialCutout
                headline={block.headline}
                accentText={block.accentText}
                inkColor={brief.palette.ink}
                accentColor={brief.palette.accent}
                variant="comment"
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
