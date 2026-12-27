import React from 'react';
import { AbsoluteFill, Audio, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { FONTS } from '../fonts';

interface EditorialCutoutProps {
  headline: string;
  accentText?: string;
  inkColor: string;
  accentColor: string;
  variant?: 'forum' | 'report' | 'comment';
}

export const EditorialCutout: React.FC<EditorialCutoutProps> = ({
  headline,
  accentText,
  inkColor,
  accentColor,
  variant = 'forum',
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const isVertical = height > width;

  const slam = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 240 },
  });

  const markerSweep = spring({
    frame: Math.max(0, frame - 10),
    fps,
    config: { damping: 20, stiffness: 120 },
  });

  const stampHit = spring({
    frame: Math.max(0, frame - 18),
    fps,
    config: { damping: 11, stiffness: 260 },
  });

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        padding: isVertical ? '0 76px 200px' : '0 260px',
      }}
    >
      <Audio src={staticFile('sfx/paper_rustle.wav')} volume={0.38} />

      <div
        style={{
          width: '100%',
          maxWidth: isVertical ? '100%' : 1220,
          backgroundColor: '#FAF6EE',
          border: `5px solid ${inkColor}`,
          padding: isVertical ? '54px 48px' : '58px 72px',
          boxShadow: `18px 18px 0 ${inkColor}`,
          transform: `translateY(${(1 - slam) * 90}px) scale(${0.9 + slam * 0.1}) rotate(${
            variant === 'report' ? 1.5 : -1.5
          }deg)`,
          opacity: slam,
          position: 'relative',
        }}
      >
        <div
          style={{
            borderBottom: `3px solid ${inkColor}`,
            paddingBottom: 16,
            marginBottom: 28,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <span
            style={{
              fontFamily: FONTS.handwritten,
              fontSize: isVertical ? 42 : 48,
              fontWeight: 700,
              color: accentColor,
            }}
          >
            {accentText || 'ARCHIVO'}
          </span>
          <div style={{ width: 64, height: 10, backgroundColor: inkColor }} />
        </div>

        <div style={{ position: 'relative', display: 'inline-block', width: '100%' }}>
          <div
            style={{
              position: 'absolute',
              left: -8,
              right: -8,
              bottom: 6,
              height: isVertical ? 44 : 52,
              backgroundColor: variant === 'report' ? '#FFE156' : `${accentColor}44`,
              transformOrigin: 'left center',
              transform: `scaleX(${markerSweep}) rotate(-0.8deg)`,
            }}
          />
          <div
            style={{
              position: 'relative',
              fontFamily: FONTS.display,
              fontSize: isVertical ? 82 : 92,
              fontWeight: 800,
              lineHeight: 1.02,
              letterSpacing: '-0.03em',
              color: inkColor,
            }}
          >
            {headline}
          </div>
        </div>

        <div style={{ marginTop: 34, display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ height: 10, width: '92%', backgroundColor: `${inkColor}24` }} />
          <div style={{ height: 10, width: '78%', backgroundColor: `${inkColor}24` }} />
          <div style={{ height: 10, width: '64%', backgroundColor: `${inkColor}24` }} />
        </div>

        {variant === 'report' ? (
          <div
            style={{
              position: 'absolute',
              right: 36,
              bottom: 28,
              border: `6px solid ${accentColor}`,
              color: accentColor,
              fontFamily: FONTS.display,
              fontSize: 38,
              fontWeight: 800,
              padding: '8px 20px',
              transform: `scale(${1.6 - stampHit * 0.6}) rotate(-11deg)`,
              opacity: stampHit,
            }}
          >
            VERIFICADO
          </div>
        ) : null}

        {variant === 'comment' ? (
          <svg
            width="140"
            height="140"
            viewBox="0 0 140 140"
            style={{
              position: 'absolute',
              right: 48,
              bottom: -110,
              overflow: 'visible',
            }}
          >
            <path
              d="M 40 10 C 65 48, 82 80, 74 126"
              fill="none"
              stroke={accentColor}
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray="160"
              strokeDashoffset={160 * (1 - markerSweep)}
            />
            <path
              d="M 48 102 L 74 130 L 102 104"
              fill="none"
              stroke={accentColor}
              strokeWidth="10"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity={stampHit}
            />
          </svg>
        ) : null}
      </div>
    </AbsoluteFill>
  );
};
