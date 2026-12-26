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

interface PetMemePopupProps {
  /** Ruta relativa dentro de public/, ej: "memes/pets/cat_judging.png" */
  src: string;
  position?: 'bottom-right' | 'bottom-left' | 'center';
  maxWidth?: number;
}

/**
 * Sello de personalidad `pet_meme_popup`:
 * - Sombreado negro marcado alrededor de todo el perímetro (sin bordes neón ni marco SaaS)
 * - Entrada siempre hacia arriba con desliz suave (`translateY: 160px -> 0px`, `damping: 20, stiffness: 135, mass: 0.9`)
 * - Acompañado de un `pop` táctil sutil
 */
export const PetMemePopup: React.FC<PetMemePopupProps> = ({
  src,
  position = 'bottom-left',
  maxWidth,
}) => {
  const frame = useCurrentFrame();
  const { fps, height, width } = useVideoConfig();
  const isVertical = height > width;

  const progress = spring({
    frame,
    fps,
    config: { damping: 20, stiffness: 135, mass: 0.9 },
  });

  const translateY = (1 - progress) * 160;
  const opacity = Math.min(1, progress * 1.15);
  const resolvedWidth = maxWidth ?? (isVertical ? 430 : 360);

  const alignment: React.CSSProperties = isVertical
    ? position === 'bottom-right'
      ? { justifyContent: 'flex-end', alignItems: 'flex-end', padding: '0 130px 490px 0' }
      : position === 'center'
        ? { justifyContent: 'flex-end', alignItems: 'center', padding: '0 0 490px 0' }
        : { justifyContent: 'flex-end', alignItems: 'flex-start', padding: '0 0 490px 72px' }
    : position === 'bottom-left'
      ? { justifyContent: 'flex-end', alignItems: 'flex-start', padding: '0 0 140px 80px' }
      : position === 'center'
        ? { justifyContent: 'center', alignItems: 'center' }
        : { justifyContent: 'flex-end', alignItems: 'flex-end', padding: '0 80px 140px 0' };

  return (
    <AbsoluteFill style={{ pointerEvents: 'none', ...alignment }}>
      <Audio src={staticFile('sfx/pop.wav')} volume={0.38} />
      <div
        style={{
          transform: `translateY(${translateY}px)`,
          opacity,
          width: resolvedWidth,
          boxShadow: '0 14px 36px rgba(0, 0, 0, 0.82), 0 0 18px rgba(0, 0, 0, 0.60)',
          overflow: 'hidden',
          lineHeight: 0,
        }}
      >
        <Img
          src={staticFile(src)}
          style={{
            width: '100%',
            height: 'auto',
            display: 'block',
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
