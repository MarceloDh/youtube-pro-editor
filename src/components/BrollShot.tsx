import React from 'react';
import {
  AbsoluteFill,
  OffthreadVideo,
  staticFile,
  useCurrentFrame,
} from 'remotion';

interface BrollShotProps {
  src?: string;
  /** Mantenido solo por compatibilidad de props; PROHIBIDO mostrar textos/badges flotantes sobre B-roll */
  accentText?: string;
  accentColor: string;
  durationInFrames: number;
}

/**
 * Plano de B-roll real 100% limpio (sin textos ni badges flotantes en esquinas).
 */
export const BrollShot: React.FC<BrollShotProps> = ({
  src,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();

  // Micro-zoom lento y suave (1.00 -> 1.07)
  const t = Math.min(1, frame / Math.max(1, durationInFrames));
  const eased = 1 - Math.pow(1 - t, 2.2);
  const scale = 1 + eased * 0.07;

  return (
    <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: '#100F0E' }}>
      {src ? (
        <OffthreadVideo
          src={staticFile(src)}
          muted
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: `scale(${scale})`,
            filter: 'contrast(1.06) saturate(0.92)',
          }}
        />
      ) : null}

      {/* Viñeta cinematográfica sutil para unificar color entre clips */}
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(10,10,10,0) 56%, rgba(10,10,10,0.42) 100%)',
          pointerEvents: 'none',
        }}
      />
    </AbsoluteFill>
  );
};
