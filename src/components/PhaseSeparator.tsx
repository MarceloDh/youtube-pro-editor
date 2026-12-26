import React from 'react';
import { AbsoluteFill, Audio, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { FONTS } from '../fonts';

interface PhaseSeparatorProps {
  phaseTitle: string;
  phaseSubtitle?: string;
  phaseIndex: number; // 1..4
  totalPhases?: number;
  bgColor?: string;
  accentColor?: string;
}

/**
 * Separador de fase de 1.5s (reset de dopamina entre Minuto 1 → Hora 1 → Día 1 → Semana 1).
 * Dispara `bell_phase.wav` y `whoosh.wav` a volumen equilibrado.
 */
export const PhaseSeparator: React.FC<PhaseSeparatorProps> = ({
  phaseTitle,
  phaseSubtitle = 'SIGUIENTE FASE',
  phaseIndex,
  totalPhases = 4,
  bgColor = '#0F766E',
  accentColor = '#FACC15',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const slam = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 250, mass: 0.8 },
  });

  const barFill = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: { damping: 18, stiffness: 110 },
  });

  const pct = (phaseIndex / Math.max(1, totalPhases)) * 100 * barFill;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: bgColor,
        justifyContent: 'center',
        alignItems: 'center',
        padding: '0 120px',
        overflow: 'hidden',
      }}
    >
      <Audio src={staticFile('sfx/bell_phase.wav')} volume={0.22} />
      <Audio src={staticFile('sfx/whoosh.wav')} volume={0.18} />

      {/* Rayos cómic suaves giratorios */}
      <svg
        width="1920"
        height="1080"
        viewBox="0 0 1920 1080"
        style={{ position: 'absolute', inset: 0, opacity: 0.14 }}
      >
        <g transform={`translate(960 540) rotate(${frame * 0.9})`}>
          {Array.from({ length: 12 }, (_, i) => (
            <polygon
              key={i}
              points="0,0 -80,-1200 80,-1200"
              fill="#FFFDF8"
              transform={`rotate(${i * 30})`}
            />
          ))}
        </g>
      </svg>

      <div
        style={{
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          transform: `scale(${0.82 + slam * 0.18})`,
          opacity: slam,
        }}
      >
        <div
          style={{
            fontFamily: FONTS.handwritten,
            fontSize: 64,
            fontWeight: 700,
            color: accentColor,
            marginBottom: 14,
          }}
        >
          {phaseSubtitle} • {phaseIndex}/{totalPhases}
        </div>
        <div
          style={{
            fontFamily: FONTS.display,
            fontSize: 168,
            fontWeight: 800,
            color: '#FFFDF8',
            letterSpacing: '-0.03em',
            lineHeight: 0.98,
            textShadow: '10px 10px 0 #18181B',
          }}
        >
          {phaseTitle}
        </div>

        {/* Barra de progreso de nivel */}
        <div
          style={{
            marginTop: 54,
            width: 820,
            height: 26,
            backgroundColor: '#18181B',
            border: '5px solid #FFFDF8',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              width: `${pct}%`,
              height: '100%',
              backgroundColor: accentColor,
            }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};
