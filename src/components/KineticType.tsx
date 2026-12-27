import React from 'react';
import { AbsoluteFill, Audio, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { FONTS } from '../fonts';

interface KineticTypeProps {
  /** Máximo 1–4 palabras de alto impacto */
  headline: string;
  inkColor: string;
  accentColor: string;
}

export const KineticType: React.FC<KineticTypeProps> = ({
  headline,
  inkColor,
  accentColor,
}) => {
  const frame = useCurrentFrame();
  const { fps, height, width } = useVideoConfig();
  const isVertical = height > width;
  const tokens = headline.trim().split(/\s+/).slice(0, 4);

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        padding: isVertical ? '0 76px 180px' : 96,
      }}
    >
      <Audio src={staticFile('sfx/whoosh.wav')} volume={0.38} />
      <div
        style={{
          display: 'flex',
          flexDirection: isVertical && tokens.length >= 2 ? 'column' : 'row',
          flexWrap: 'wrap',
          justifyContent: 'center',
          alignItems: 'center',
          gap: isVertical ? '12px 20px' : '16px 28px',
        }}
      >
        {tokens.map((word, index) => {
          const hit = spring({
            frame: Math.max(0, frame - index * 4),
            fps,
            config: { damping: 12, stiffness: 240 },
          });
          const isAccent = index === tokens.length - 1 || word === '>';
          return (
            <span
              key={`${word}-${index}`}
              style={{
                fontFamily: FONTS.display,
                fontSize: isVertical ? (tokens.length === 1 ? 148 : 134) : 138,
                fontWeight: 800,
                lineHeight: 0.96,
                letterSpacing: '-0.035em',
                textAlign: 'center',
                color: isAccent ? accentColor : inkColor,
                transform: `translateY(${(1 - hit) * 56}px) scale(${0.84 + hit * 0.16}) rotate(${
                  index % 2 === 0 ? -1.5 : 1.2
                }deg)`,
                opacity: hit,
                display: 'inline-block',
              }}
            >
              {word}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
