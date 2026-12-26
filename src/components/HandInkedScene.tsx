import React from 'react';
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { HandInkedCharacter, type CharacterAction } from './HandInkedCharacter';
import { FONTS } from '../fonts';

export type PropPreset =
  | 'floating_coffee'
  | 'clock_1200'
  | 'seatbelt_chair'
  | 'basketball_zero_g'
  | 'megaphone_alert'
  | 'globe_spin'
  | 'falling_vase'
  | 'phone_scroll';

export type SceneFraming = 'full' | 'closeup' | 'object_only';

interface HandInkedSceneProps {
  action: CharacterAction;
  isTalking?: boolean;
  outfitColor?: string;
  flipX?: boolean;
  prop: PropPreset;
  framing?: SceneFraming;
  accentText?: string;
  inkColor: string;
  accentColor: string;
}

const INK = '#18181B';

const GroundEnvironment: React.FC<{ prop: PropPreset; inkColor: string }> = ({ prop, inkColor }) => {
  const stroke = {
    stroke: inkColor,
    strokeWidth: 4,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };

  return (
    <svg
      width="1920"
      height="1080"
      viewBox="0 0 1920 1080"
      style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
    >
      {/* Mobiliario mínimo de fondo según contexto */}
      {(prop === 'floating_coffee' || prop === 'seatbelt_chair') && (
        <g>
          {/* Ventana de oficina minimalista */}
          <rect x="140" y="130" width="380" height="310" fill="#DBEAFE" {...stroke} />
          <line x1="330" y1="130" x2="330" y2="440" {...stroke} />
          <line x1="140" y1="285" x2="520" y2="285" {...stroke} />
          {/* Escritorio de oficina en plano medio */}
          <rect x="1160" y="690" width="600" height="36" fill="#D6D3D1" {...stroke} />
          <rect x="1200" y="726" width="28" height="194" fill="#A8A29E" {...stroke} />
          <rect x="1690" y="726" width="28" height="194" fill="#A8A29E" {...stroke} />
        </g>
      )}

      {prop === 'basketball_zero_g' && (
        <g>
          {/* Cancha: piso de madera plano y arco de 3 puntos */}
          <rect x="0" y="880" width="1920" height="200" fill="#E7CFA8" />
          <line x1="0" y1="880" x2="1920" y2="880" {...stroke} strokeWidth={5} />
          <ellipse cx="1320" cy="960" rx="460" ry="70" fill="none" stroke="#EA580C" strokeWidth="7" opacity="0.7" />
        </g>
      )}

      {(prop === 'clock_1200' || prop === 'falling_vase' || prop === 'globe_spin') && (
        <g>
          {/* Zócalo de habitación + estante minimalista */}
          <rect x="0" y="885" width="1920" height="195" fill="#E8E1D4" />
          <rect x="130" y="390" width="310" height="22" fill="#A8A29E" {...stroke} />
          <rect x="170" y="325" width="38" height="65" fill="#E04F26" {...stroke} />
          <rect x="215" y="340" width="34" height="50" fill="#2563EB" {...stroke} />
        </g>
      )}

      {prop === 'megaphone_alert' && (
        <g>
          {/* Vereda / podio callejero */}
          <rect x="0" y="885" width="1920" height="195" fill="#DCD7CD" />
          <rect x="1180" y="760" width="360" height="125" fill="#C7C0B5" {...stroke} />
        </g>
      )}

      {/* Línea de suelo orgánica en todas las escenas */}
      <line x1="80" y1="885" x2="1840" y2="885" stroke={INK} strokeWidth={5} strokeLinecap="round" />
    </svg>
  );
};

const DrawnProp: React.FC<{ prop: PropPreset; accentColor: string; frame: number; fps: number; big?: boolean }> = ({
  prop,
  accentColor,
  frame,
  fps,
  big = false,
}) => {
  const floatY = Math.sin(frame * 0.14) * 18;
  const enter = spring({ frame, fps, config: { damping: 14, stiffness: 170 } });
  const scaleFactor = big ? 1.32 : 1;
  const stroke = {
    stroke: INK,
    strokeWidth: 4,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };

  if (prop === 'floating_coffee') {
    return (
      <svg width={460 * scaleFactor} height={440 * scaleFactor} viewBox="0 0 460 440">
        <g transform={`translate(230 ${145 + floatY}) scale(${enter})`}>
          <circle cx="0" cy="0" r="68" fill="#6F4E37" {...stroke} />
          <path d="M -64 -10 A 68 68 0 0 0 36 58 Q -22 36 -42 -26 Z" fill="#4E342E" />
          <ellipse cx="-24" cy="-24" rx="18" ry="12" fill="#A1887F" opacity="0.7" />
        </g>
        <circle cx="120" cy={105 - floatY} r="14" fill="#6F4E37" {...stroke} />
        <circle cx="335" cy={170 + floatY * 0.8} r="18" fill="#6F4E37" {...stroke} />
        <g transform={`translate(220 ${305 - floatY * 0.6}) rotate(-18)`}>
          <path d="M -68 -50 L 68 -50 L 58 62 L -58 62 Z" fill="#FAF6EE" {...stroke} />
          <path d="M -66 -48 L -22 -48 L -18 60 L -56 60 Z" fill="#E6DFD2" />
          <path d="M 64 -32 C 112 -32, 112 34, 60 34" fill="none" stroke={INK} strokeWidth="10" />
        </g>
      </svg>
    );
  }

  if (prop === 'clock_1200') {
    const tickRot = (frame * 12) % 360;
    return (
      <svg width={460 * scaleFactor} height={440 * scaleFactor} viewBox="0 0 460 440" style={{ transform: `scale(${0.85 + enter * 0.15})` }}>
        <circle cx="230" cy="220" r="158" fill="#FAF6EE" {...stroke} strokeWidth={8} />
        <path d="M 230 62 A 158 158 0 0 0 112 325 Q 158 232 230 62 Z" fill="#E6DFD2" />
        {[0, 90, 180, 270].map((deg) => (
          <line key={deg} x1="230" y1="82" x2="230" y2="108" stroke={INK} strokeWidth="10" transform={`rotate(${deg} 230 220)`} />
        ))}
        <line x1="230" y1="220" x2="230" y2="122" stroke={INK} strokeWidth="14" strokeLinecap="round" />
        <line x1="230" y1="220" x2="230" y2="100" stroke={accentColor} strokeWidth="8" strokeLinecap="round" transform={`rotate(${tickRot} 230 220)`} />
        <circle cx="230" cy="220" r="14" fill={accentColor} {...stroke} />
      </svg>
    );
  }

  if (prop === 'seatbelt_chair') {
    return (
      <svg width={460 * scaleFactor} height={440 * scaleFactor} viewBox="0 0 460 440" style={{ transform: `translateY(${floatY * 0.4}px)` }}>
        <rect x="145" y="65" width="170" height="190" fill="#2563EB" {...stroke} strokeWidth={6} />
        <rect x="148" y="68" width="54" height="184" fill="#1D4ED8" />
        <line x1="150" y1="78" x2="310" y2="245" stroke="#FFE156" strokeWidth="20" strokeLinecap="round" />
        <line x1="310" y1="78" x2="150" y2="245" stroke="#FFE156" strokeWidth="20" strokeLinecap="round" />
        <rect x="206" y="138" width="48" height="44" fill="#18181B" {...stroke} />
        <rect x="125" y="255" width="210" height="40" fill="#2563EB" {...stroke} strokeWidth={6} />
        <rect x="218" y="295" width="24" height="82" fill="#52525B" {...stroke} />
        <line x1="145" y1="380" x2="315" y2="380" stroke={INK} strokeWidth="14" strokeLinecap="round" />
      </svg>
    );
  }

  if (prop === 'basketball_zero_g') {
    const ballY = 250 + Math.sin(frame * 0.16) * 85;
    return (
      <svg width={460 * scaleFactor} height={440 * scaleFactor} viewBox="0 0 460 440">
        <rect x="115" y="45" width="230" height="145" fill="#FAF6EE" {...stroke} strokeWidth={7} />
        <rect x="180" y="100" width="100" height="72" fill="none" stroke={accentColor} strokeWidth="8" />
        <ellipse cx="230" cy="190" rx="58" ry="14" fill="none" stroke={accentColor} strokeWidth="10" />
        <g transform={`translate(230 ${ballY}) rotate(${frame * 3})`}>
          <circle cx="0" cy="0" r="56" fill="#EA580C" {...stroke} strokeWidth={6} />
          <path d="M -52 0 H 52 M 0 -52 V 52" stroke={INK} strokeWidth="5" />
          <path d="M -36 -38 Q -10 0 -36 38 M 36 -38 Q 10 0 36 38" fill="none" stroke={INK} strokeWidth="4" />
        </g>
      </svg>
    );
  }

  if (prop === 'megaphone_alert') {
    const wave = 0.75 + ((frame % 18) / 18) * 0.45;
    return (
      <svg width={460 * scaleFactor} height={440 * scaleFactor} viewBox="0 0 460 440">
        <g transform={`translate(210 220) rotate(${Math.sin(frame * 0.3) * 6})`}>
          <path d="M -95 -36 L 75 -118 L 75 118 L -95 36 Z" fill={accentColor} {...stroke} strokeWidth={6} />
          <path d="M -95 8 L 75 44 L 75 118 L -95 36 Z" fill="#B91C1C" />
          <rect x="-125" y="34" width="44" height="92" fill={INK} {...stroke} />
          <path d="M 110 -58 Q 148 0 110 58" fill="none" stroke={INK} strokeWidth="8" strokeLinecap="round" transform={`scale(${wave})`} />
          <path d="M 142 -92 Q 192 0 142 92" fill="none" stroke={accentColor} strokeWidth="8" strokeLinecap="round" transform={`scale(${wave})`} />
        </g>
      </svg>
    );
  }

  if (prop === 'falling_vase') {
    const dropY = 120 + floatY;
    return (
      <svg width={460 * scaleFactor} height={440 * scaleFactor} viewBox="0 0 460 440">
        <g transform={`translate(230 ${dropY}) rotate(${14 + Math.sin(frame * 0.12) * 8})`}>
          <path d="M -32 -78 H 32 L 24 -36 C 68 -8, 68 78, 32 96 H -32 C -68 78, -68 -8, -24 -36 Z" fill="#F59E0B" {...stroke} strokeWidth={6} />
          <path d="M -22 -36 C -58 -6, -58 76, -26 94 H -8 C -30 60, -28 0, -10 -36 Z" fill="#D97706" />
          <line x1="0" y1="-78" x2="-12" y2="-132" stroke="#16A34A" strokeWidth="8" strokeLinecap="round" />
          <circle cx="-16" cy="-140" r="18" fill="#E11D48" {...stroke} />
        </g>
        <text x="230" y="385" textAnchor="middle" fill={accentColor} fontSize="50" fontWeight="800" fontFamily={FONTS.display}>
          ¡CUIDADO!
        </text>
      </svg>
    );
  }

  return (
    <svg width={460 * scaleFactor} height={440 * scaleFactor} viewBox="0 0 460 440">
      <g transform={`translate(230 ${220 + floatY * 0.4}) rotate(${frame * 1.1})`}>
        <circle cx="0" cy="0" r="142" fill="#2563EB" {...stroke} strokeWidth={7} />
        <path d="M -76 -40 Q -20 -95 45 -58 Q 85 -12 30 35 Q -25 72 -85 18 Z" fill="#22C55E" {...stroke} />
        <path d="M 38 56 Q 92 42 104 92 Q 72 122 26 98 Z" fill="#22C55E" {...stroke} />
      </g>
      <circle cx="230" cy="220" r="180" fill="none" stroke={accentColor} strokeWidth="6" strokeDasharray="22 14" />
    </svg>
  );
};

export const HandInkedScene: React.FC<HandInkedSceneProps> = ({
  action,
  isTalking,
  outfitColor = '#2563EB',
  flipX = false,
  prop,
  framing = 'full',
  accentText,
  inkColor,
  accentColor,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const badgePop = spring({ frame: Math.max(0, frame - 6), fps, config: { damping: 12, stiffness: 230 } });

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <GroundEnvironment prop={prop} inkColor={inkColor} />

      <AbsoluteFill
        style={{
          flexDirection: 'row',
          alignItems: framing === 'closeup' ? 'flex-end' : 'center',
          justifyContent: 'center',
          gap: framing === 'object_only' ? 0 : 110,
          padding: framing === 'closeup' ? '0 120px 0' : '0 120px 40px',
        }}
      >
        {framing !== 'object_only' ? (
          <div
            style={{
              transform:
                framing === 'closeup'
                  ? 'translateY(190px) scale(2.05)'
                  : 'translateY(75px) scale(1.45)',
              transformOrigin: 'center bottom',
            }}
          >
            <HandInkedCharacter
              action={action}
              isTalking={isTalking}
              flipX={flipX}
              outfitColor={outfitColor}
            />
          </div>
        ) : null}

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', maxWidth: framing === 'object_only' ? 980 : 680 }}>
          {accentText ? (
            <div
              style={{
                fontFamily: FONTS.display,
                fontSize: framing === 'object_only' ? 98 : 80,
                fontWeight: 800,
                color: inkColor,
                textAlign: 'center',
                lineHeight: 1.0,
                letterSpacing: '-0.03em',
                marginBottom: 16,
                transform: `scale(${0.86 + badgePop * 0.14}) rotate(-1.5deg)`,
                opacity: badgePop,
              }}
            >
              {accentText}
            </div>
          ) : null}
          <DrawnProp
            prop={prop}
            accentColor={accentColor}
            frame={frame}
            fps={fps}
            big={framing === 'object_only'}
          />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
