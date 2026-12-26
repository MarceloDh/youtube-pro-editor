import React from 'react';
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from 'remotion';

interface CameraRigProps {
  mode?: 'breathe' | 'pan';
  zoomPunch?: boolean;
  microShake?: boolean;
  punchDelayFrames?: number;
  shakeDelayFrames?: number;
  children: React.ReactNode;
}

/**
 * Cámara viva global para Remotion:
 * - Respiración lenta continua (1.0 -> 1.04) o paneo suave para evitar planos congelados.
 * - `zoomPunch`: golpe rápido 1.0 -> 1.12 en 6 frames con spring.
 * - `microShake`: temblor ±4px durante ~0.25s (8 frames) en impactos, alertas o caídas.
 */
export const CameraRig: React.FC<CameraRigProps> = ({
  mode = 'breathe',
  zoomPunch = false,
  microShake = false,
  punchDelayFrames = 4,
  shakeDelayFrames = 2,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const t = Math.min(1, frame / Math.max(1, durationInFrames));
  const breatheScale = mode === 'breathe' ? 1 + Math.sin(t * Math.PI) * 0.032 : 1.03;
  const panX = mode === 'pan' ? (t - 0.5) * 28 : 0;

  // Zoom punch rápido (1.0 -> 1.12 -> settle ~1.04)
  let punchScale = 0;
  if (zoomPunch && frame >= punchDelayFrames) {
    const f = frame - punchDelayFrames;
    const punchIn = spring({
      frame: f,
      fps,
      config: { damping: 12, stiffness: 320, mass: 0.6 },
    });
    const decay = Math.exp(-f / 14);
    punchScale = punchIn * 0.11 * decay;
  }

  // Micro-shake (±4px durante ~0.25s)
  let shakeX = 0;
  let shakeY = 0;
  if (microShake && frame >= shakeDelayFrames && frame < shakeDelayFrames + 9) {
    const sf = frame - shakeDelayFrames;
    const amp = 4.5 * Math.exp(-sf / 3.5);
    shakeX = Math.sin(sf * 2.9) * amp;
    shakeY = Math.cos(sf * 3.7) * amp;
  }

  const finalScale = breatheScale + punchScale;

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <AbsoluteFill
        style={{
          transform: `translate(${(panX + shakeX).toFixed(2)}px, ${shakeY.toFixed(2)}px) scale(${finalScale.toFixed(4)})`,
          transformOrigin: 'center center',
        }}
      >
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
