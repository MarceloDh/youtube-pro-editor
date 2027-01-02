import React from 'react';
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export type CameraMode = 'zoom_in' | 'zoom_out' | 'pan_left' | 'pan_right' | 'breathe' | 'pan';

interface CameraRigProps {
  mode?: CameraMode;
  /** Amplitud del zoom lento continuo (default 0.048 = 4.8%, dentro del rango 3%–6%) */
  zoomAmount?: number;
  zoomPunch?: boolean;
  microShake?: boolean;
  punchDelayFrames?: number;
  shakeDelayFrames?: number;
  children: React.ReactNode;
}

/**
 * Cámara viva global para Remotion (Brrumario 16:9 / 9:16 y Canal B):
 * - Cero planos congelados: todo plano tiene movimiento sutil continuo de 3%–6%
 *   (`zoom_in`, `zoom_out`, `pan_left`, `pan_right` o `breathe`).
 * - `zoomPunch`: golpe rápido 1.0 -> 1.12 en 6 frames con spring (solo cuando se solicita).
 * - `microShake`: temblor ±4px durante ~0.25s (8 frames) en impactos.
 */
export const CameraRig: React.FC<CameraRigProps> = ({
  mode = 'zoom_in',
  zoomAmount = 0.048,
  zoomPunch = false,
  microShake = false,
  punchDelayFrames = 4,
  shakeDelayFrames = 2,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const safeZoom = Math.min(0.06, Math.max(0.03, zoomAmount));
  const t = Math.min(1, frame / Math.max(1, durationInFrames - 1));
  const smoothT = interpolate(t, [0, 1], [0, 1], {
    easing: Easing.inOut(Easing.quad),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  let baseScale = 1 + safeZoom * smoothT;
  let panX = 0;

  switch (mode) {
    case 'zoom_in':
      baseScale = 1 + safeZoom * smoothT;
      break;
    case 'zoom_out':
      baseScale = 1 + safeZoom * (1 - smoothT);
      break;
    case 'pan_left':
      baseScale = 1 + Math.max(0.045, safeZoom);
      panX = (0.5 - smoothT) * 44;
      break;
    case 'pan_right':
      baseScale = 1 + Math.max(0.045, safeZoom);
      panX = (smoothT - 0.5) * 44;
      break;
    case 'pan':
      baseScale = 1 + Math.max(0.04, safeZoom * 0.85);
      panX = (smoothT - 0.5) * 36;
      break;
    case 'breathe':
    default:
      baseScale = 1 + Math.sin(t * Math.PI) * Math.min(0.042, safeZoom);
      break;
  }

  // Zoom punch rápido (1.0 -> 1.12 -> settle)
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

  const finalScale = baseScale + punchScale;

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
