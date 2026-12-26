import React from 'react';
import { AbsoluteFill, Audio, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { FONTS } from '../fonts';

export interface PhoneNotificationProps {
  appName: string;
  sender: string;
  message: string;
  accentColor: string;
  timestamp?: string;
}

/**
 * Prop de mundo real #1: Notificación push de celular cayendo desde arriba con sonido de alerta.
 */
export const PhoneNotificationProp: React.FC<PhoneNotificationProps> = ({
  appName,
  sender,
  message,
  accentColor,
  timestamp = 'AHORA',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const drop = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 210, mass: 0.9 },
  });
  const translateY = (1 - drop) * -280;

  return (
    <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', padding: '0 180px' }}>
      <Audio src={staticFile('sfx/notify.wav')} volume={0.18} />
      <div
        style={{
          width: '100%',
          maxWidth: 1120,
          backgroundColor: '#FAF6EE',
          border: '6px solid #18181B',
          boxShadow: '20px 20px 0 #18181B',
          padding: '44px 56px',
          transform: `translateY(${translateY}px) scale(${0.92 + drop * 0.08}) rotate(-1deg)`,
          opacity: Math.min(1, drop * 1.2),
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 24,
            borderBottom: '4px solid #18181B',
            paddingBottom: 16,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
            <div style={{ width: 40, height: 40, backgroundColor: accentColor, border: '4px solid #18181B' }} />
            <span style={{ fontFamily: FONTS.display, fontSize: 38, fontWeight: 800, color: '#18181B' }}>
              {appName.toUpperCase()}
            </span>
          </div>
          <span style={{ fontFamily: FONTS.subtitle, fontSize: 34, fontWeight: 800, color: accentColor }}>
            {timestamp}
          </span>
        </div>

        <div style={{ fontFamily: FONTS.display, fontSize: 54, fontWeight: 800, color: '#18181B', marginBottom: 14 }}>
          {sender}
        </div>
        <div style={{ fontFamily: FONTS.subtitle, fontSize: 48, fontWeight: 700, color: '#27272A', lineHeight: 1.22 }}>
          “{message}”
        </div>
      </div>
    </AbsoluteFill>
  );
};

export interface BreakingNewsProps {
  headline: string;
  kicker?: string;
  stampText?: string;
  accentColor: string;
}

/**
 * Prop de mundo real #2: Titular de periódico / Breaking News con crujido de papel y sello rojo animado.
 */
export const BreakingNewsProp: React.FC<BreakingNewsProps> = ({
  headline,
  kicker = 'ÚLTIMA HORA',
  stampText = 'EN VIVO',
  accentColor,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const slide = spring({ frame, fps, config: { damping: 13, stiffness: 200 } });
  const stampHit = spring({
    frame: Math.max(0, frame - 14),
    fps,
    config: { damping: 10, stiffness: 280 },
  });

  return (
    <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', padding: '0 160px' }}>
      <Audio src={staticFile('sfx/paper_rustle.wav')} volume={0.22} />
      <Audio src={staticFile('sfx/stamp.wav')} volume={0.18} startFrom={0} />
      <div
        style={{
          width: '100%',
          maxWidth: 1280,
          backgroundColor: '#F5EFE2',
          border: '7px solid #18181B',
          boxShadow: '22px 22px 0 #18181B',
          padding: '50px 68px',
          transform: `translateY(${(1 - slide) * 120}px) rotate(1.2deg)`,
          opacity: slide,
          position: 'relative',
        }}
      >
        <div
          style={{
            backgroundColor: '#B91C1C',
            color: '#FFFDF8',
            fontFamily: FONTS.display,
            fontSize: 40,
            fontWeight: 800,
            padding: '10px 28px',
            display: 'inline-block',
            marginBottom: 24,
            border: '4px solid #18181B',
          }}
        >
          {kicker}
        </div>
        <div
          style={{
            fontFamily: FONTS.display,
            fontSize: 84,
            fontWeight: 800,
            color: '#18181B',
            lineHeight: 1.03,
            letterSpacing: '-0.03em',
          }}
        >
          {headline}
        </div>
        <div style={{ marginTop: 32, display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ height: 12, width: '90%', backgroundColor: '#18181B26' }} />
          <div style={{ height: 12, width: '74%', backgroundColor: '#18181B26' }} />
        </div>
        <div
          style={{
            position: 'absolute',
            right: 48,
            bottom: 36,
            border: `7px solid ${accentColor}`,
            color: accentColor,
            fontFamily: FONTS.display,
            fontSize: 44,
            fontWeight: 800,
            padding: '10px 24px',
            transform: `scale(${1.65 - stampHit * 0.65}) rotate(-10deg)`,
            opacity: stampHit,
          }}
        >
          {stampText}
        </div>
      </div>
    </AbsoluteFill>
  );
};

export interface ViralSocialPostProps {
  handle: string;
  content: string;
  accentColor: string;
  baseLikes?: number;
}

/**
 * Prop de mundo real #3: Post viral / comentario de redes con contador dinámico y Micro-SFX.
 */
export const ViralSocialPostProp: React.FC<ViralSocialPostProps> = ({
  handle,
  content,
  accentColor,
  baseLikes = 42800,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({ frame, fps, config: { damping: 13, stiffness: 220 } });
  const likes = baseLikes + Math.floor(frame * 1840);
  const reposts = Math.floor(likes * 0.24);

  return (
    <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', padding: '0 200px' }}>
      <Audio src={staticFile('sfx/pop.wav')} volume={0.18} />
      <Audio src={staticFile('sfx/tick.wav')} volume={0.12} />
      <div
        style={{
          width: '100%',
          maxWidth: 1120,
          backgroundColor: '#FFFDF8',
          border: '6px solid #18181B',
          boxShadow: '20px 20px 0 #18181B',
          padding: '50px 64px',
          transform: `scale(${0.86 + enter * 0.14}) rotate(-1.2deg)`,
          opacity: enter,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 24, marginBottom: 28 }}>
          <div
            style={{
              width: 78,
              height: 78,
              borderRadius: '50%',
              backgroundColor: accentColor,
              border: '5px solid #18181B',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: FONTS.display,
              fontSize: 40,
              fontWeight: 800,
              color: '#FFFDF8',
            }}
          >
            {handle.replace('@', '')[0]?.toUpperCase() || 'A'}
          </div>
          <div>
            <div style={{ fontFamily: FONTS.display, fontSize: 44, fontWeight: 800, color: '#18181B' }}>
              {handle}
            </div>
            <div style={{ fontFamily: FONTS.subtitle, fontSize: 30, fontWeight: 700, color: '#52525B' }}>
              hace 2 min • tendencia mundial
            </div>
          </div>
        </div>

        <div
          style={{
            fontFamily: FONTS.display,
            fontSize: 58,
            fontWeight: 800,
            color: '#18181B',
            lineHeight: 1.15,
            marginBottom: 36,
          }}
        >
          “{content}”
        </div>

        <div
          style={{
            display: 'flex',
            gap: 56,
            borderTop: '4px solid #18181B',
            paddingTop: 22,
            fontFamily: FONTS.display,
            fontSize: 40,
            fontWeight: 800,
          }}
        >
          <span style={{ color: '#E11D48' }}>♥ {likes.toLocaleString('es-ES')}</span>
          <span style={{ color: '#0F766E' }}>↻ {reposts.toLocaleString('es-ES')}</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
