import React from 'react';
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from 'remotion';
import type { BackgroundTheme } from '../types';

interface CreativeBackgroundProps {
  theme: BackgroundTheme;
  baseColor: string;
  inkColor: string;
  accentColor: string;
  paperTextures?: string[];
}

export const CreativeBackground: React.FC<CreativeBackgroundProps> = ({
  theme,
  baseColor,
  inkColor,
  accentColor,
  paperTextures = [],
}) => {
  const frame = useCurrentFrame();
  // Boiling stop-motion cadence: 10 fps (every 3 frames at 30 fps)
  const boilStep = Math.floor(frame / 3);

  // Clean flat dark slate (replaces old blue grainy blueprint grid!)
  if (theme === 'blueprint') {
    return (
      <AbsoluteFill
        style={{
          backgroundColor: '#14171D',
        }}
      />
    );
  }

  if (theme === 'halftone') {
    const parallaxX = (frame * 0.4) % 28;
    const parallaxY = (frame * 0.25) % 28;
    return (
      <AbsoluteFill
        style={{
          backgroundColor: baseColor,
          backgroundImage: `radial-gradient(${inkColor}1F 2px, transparent 2px), radial-gradient(${accentColor}1A 1.6px, transparent 1.6px)`,
          backgroundSize: '28px 28px, 28px 28px',
          backgroundPosition: `${parallaxX}px ${parallaxY}px, ${parallaxX + 14}px ${parallaxY + 14}px`,
        }}
      />
    );
  }

  // Default: boiling_paper (clean warm cream)
  const activeTexture =
    paperTextures.length > 0 ? paperTextures[boilStep % paperTextures.length] : null;
  const jitterX = ((boilStep * 17) % 11) - 5;
  const jitterY = ((boilStep * 29) % 11) - 5;

  return (
    <AbsoluteFill style={{ backgroundColor: baseColor, overflow: 'hidden' }}>
      {activeTexture ? (
        <Img
          src={staticFile(activeTexture)}
          style={{
            width: '104%',
            height: '104%',
            objectFit: 'cover',
            transform: `translate(${jitterX}px, ${jitterY}px)`,
            mixBlendMode: 'multiply',
            opacity: 0.36,
          }}
        />
      ) : null}
    </AbsoluteFill>
  );
};
