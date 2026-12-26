import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';

interface FilmGrainProps {
  opacity?: number;
}

export const FilmGrain: React.FC<FilmGrainProps> = ({ opacity = 0.06 }) => {
  const frame = useCurrentFrame();
  // Step every 2 frames (~15 fps analog grain cadence)
  const seed = Math.floor(frame / 2) % 60;

  return (
    <AbsoluteFill
      style={{
        pointerEvents: 'none',
        opacity,
        mixBlendMode: 'overlay',
      }}
    >
      <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <filter id={`film-grain-${seed}`}>
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.82"
            numOctaves={3}
            seed={seed}
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#film-grain-${seed})`} />
      </svg>
    </AbsoluteFill>
  );
};
