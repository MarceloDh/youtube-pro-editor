import React from 'react';
import { AbsoluteFill, Audio, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';

interface TornPaperTransitionProps {
  paperColor?: string;
  inkColor?: string;
}

/**
 * Transición táctil de papel rasgado entre actos (14 frames) con sonido paper_tear.
 * Se adapta automáticamente a 16:9 (1920x1080) y 9:16 (1080x1920).
 */
export const TornPaperTransition: React.FC<TornPaperTransitionProps> = ({
  paperColor = '#F4EFE6',
  inkColor = '#18181B',
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  const progress = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 210 },
  });

  const translateX = -120 + progress * 240;
  const svgW = Math.round(width * 1.15);

  return (
    <AbsoluteFill style={{ pointerEvents: 'none', overflow: 'hidden' }}>
      <Audio src={staticFile('sfx/paper_tear.wav')} volume={0.34} />
      <svg
        width={svgW}
        height={height}
        viewBox="0 0 1400 1080"
        preserveAspectRatio="none"
        style={{
          position: 'absolute',
          left: `${translateX}%`,
          top: 0,
          filter: 'drop-shadow(18px 0 22px rgba(0,0,0,0.45))',
        }}
      >
        <path
          d="M 0 0 L 1220 0 L 1185 95 L 1245 190 L 1190 295 L 1255 410 L 1180 520 L 1240 640 L 1195 755 L 1250 865 L 1185 975 L 1220 1080 L 0 1080 Z"
          fill={paperColor}
          stroke={inkColor}
          strokeWidth="6"
        />
      </svg>
    </AbsoluteFill>
  );
};
