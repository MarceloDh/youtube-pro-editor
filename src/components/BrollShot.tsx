import React from 'react';
import {
  AbsoluteFill,
  OffthreadVideo,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { FONTS } from '../fonts';

interface BrollShotProps {
  src?: string;
  accentText?: string;
  accentColor: string;
  durationInFrames: number;
}

export const BrollShot: React.FC<BrollShotProps> = ({
  src,
  accentText,
  accentColor,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps, height, width } = useVideoConfig();
  const isVertical = height > width;

  // Micro-zoom lento y suave (1.00 -> 1.07)
  const t = Math.min(1, frame / Math.max(1, durationInFrames));
  const eased = 1 - Math.pow(1 - t, 2.2);
  const scale = 1 + eased * 0.07;

  const badgeSpring = spring({
    frame: Math.max(0, frame - 5),
    fps,
    config: { damping: 12, stiffness: 240 },
  });

  const circleDraw = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 18, stiffness: 110 },
  });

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

      {/* Viñeta oscura cinematográfica ligera para legibilidad de subtítulos sin caja */}
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(10,10,10,0.48) 0%, rgba(10,10,10,0.08) 38%, rgba(10,10,10,0.18) 68%, rgba(10,10,10,0.72) 100%)',
          pointerEvents: 'none',
        }}
      />

      {accentText ? (
        <AbsoluteFill
          style={{
            justifyContent: 'flex-start',
            alignItems: isVertical ? 'center' : 'flex-end',
            padding: isVertical ? '210px 72px 0' : '72px 84px',
            pointerEvents: 'none',
          }}
        >
          <div style={{ position: 'relative', display: 'inline-block' }}>
            <div
              style={{
                fontFamily: FONTS.display,
                fontSize: isVertical ? 104 : 96,
                fontWeight: 800,
                color: '#FFFDF8',
                textAlign: 'center',
                letterSpacing: '-0.03em',
                transform: `scale(${0.82 + badgeSpring * 0.18}) rotate(-2deg)`,
                opacity: badgeSpring,
                textShadow: `6px 6px 0 ${accentColor}, 0 12px 30px rgba(0,0,0,0.75)`,
              }}
            >
              {accentText}
            </div>
            {/* Subrayado editorial dibujado a mano */}
            <svg
              width="360"
              height="26"
              viewBox="0 0 360 26"
              style={{
                display: 'block',
                margin: '-4px auto 0',
                overflow: 'visible',
              }}
            >
              <path
                d="M 10 16 Q 180 4, 350 15"
                fill="none"
                stroke={accentColor}
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray="360"
                strokeDashoffset={360 * (1 - circleDraw)}
              />
            </svg>
          </div>
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};
