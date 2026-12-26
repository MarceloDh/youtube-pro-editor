import React from 'react';
import {
  AbsoluteFill,
  Audio,
  OffthreadVideo,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { FONTS } from '../fonts';

export type BlueprintPreset =
  | 'gravity_drop'
  | 'earth_spin'
  | 'car_vs_plane'
  | 'countdown_1159'
  | 'ocean_wave'
  | 'civilization_timeline';

interface BlueprintPhysicsGraphicProps {
  preset: BlueprintPreset;
  accentColor: string;
  accentText?: string;
  /** B-roll real desenfocado detrás de datos/gráficos (reemplaza fondo blueprint) */
  brollBg?: string;
  /** Etapas personalizadas del timeline para que cada episodio tenga las suyas */
  timelineStages?: Array<{ label: string; desc: string; color: string }>;
}

const INK_LIGHT = '#FFFDF8';
const CYAN_SOFT = '#38BDF8';
const YELLOW_MARK = '#FACC15';

const BlurredBrollBackdrop: React.FC<{ src?: string }> = ({ src }) => (
  <AbsoluteFill style={{ backgroundColor: '#111318', overflow: 'hidden' }}>
    {src ? (
      <OffthreadVideo
        src={staticFile(src)}
        muted
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          filter: 'blur(20px) brightness(0.36) saturate(0.9)',
          transform: 'scale(1.12)',
        }}
      />
    ) : null}
    <AbsoluteFill style={{ backgroundColor: 'rgba(10, 12, 16, 0.35)' }} />
  </AbsoluteFill>
);

export const BlueprintPhysicsGraphic: React.FC<BlueprintPhysicsGraphicProps> = ({
  preset,
  accentColor,
  accentText,
  brollBg,
  timelineStages,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const draw = spring({ frame, fps, config: { damping: 18, stiffness: 88 } });
  const pop = spring({
    frame: Math.max(0, frame - 10),
    fps,
    config: { damping: 12, stiffness: 240 },
  });

  if (preset === 'gravity_drop') {
    const val = frame < 18 ? 9.8 : frame < 68 ? Math.max(0, 9.8 * (1 - (frame - 18) / 10)) : 9.8;
    return (
      <AbsoluteFill>
        <BlurredBrollBackdrop src={brollBg} />
        <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', padding: '56px 110px 140px' }}>
          <Audio src={staticFile('sfx/impact.wav')} volume={0.28} />
          <div
            style={{
              fontFamily: FONTS.display,
              fontSize: 118,
              fontWeight: 800,
              color: val < 1 ? '#FF5A36' : INK_LIGHT,
              marginBottom: 16,
              letterSpacing: '-0.03em',
            }}
          >
            g = {val.toFixed(1)} m/s²
          </div>
          <svg width="1440" height="540" viewBox="0 0 1440 540">
            <line x1="110" y1="440" x2="1330" y2="440" stroke={INK_LIGHT} strokeWidth="6" />
            <line x1="110" y1="440" x2="110" y2="55" stroke={INK_LIGHT} strokeWidth="6" />
            <path
              d="M 135 120 L 420 120 L 455 415 L 965 415 L 1000 120 L 1305 120"
              fill="none"
              stroke={accentColor}
              strokeWidth="16"
              strokeLinejoin="round"
              strokeLinecap="round"
              strokeDasharray="1900"
              strokeDashoffset={1900 * (1 - draw)}
            />
            <text x="710" y="370" textAnchor="middle" fill={YELLOW_MARK} fontSize="50" fontWeight="800" fontFamily={FONTS.display} opacity={pop}>
              5 SEGUNDOS SIN GRAVEDAD
            </text>
            <text x="140" y="505" fill={INK_LIGHT} fontSize="38" fontWeight="700" fontFamily={FONTS.subtitle}>
              11:59:58
            </text>
            <text x="710" y="505" textAnchor="middle" fill="#FF6B4A" fontSize="40" fontWeight="800" fontFamily={FONTS.subtitle}>
              12:00:00 → 12:00:05
            </text>
            <text x="1300" y="505" textAnchor="end" fill={INK_LIGHT} fontSize="38" fontWeight="700" fontFamily={FONTS.subtitle}>
              12:00:07
            </text>
          </svg>
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }

  if (preset === 'earth_spin') {
    const spin = frame * 1.4;
    const tangent = Math.min(1, frame / 35);
    return (
      <AbsoluteFill>
        <BlurredBrollBackdrop src={brollBg} />
        <AbsoluteFill style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around', padding: '0 130px 90px' }}>
          <svg width="720" height="720" viewBox="0 0 720 720">
            <circle cx="360" cy="360" r="290" fill="none" stroke={INK_LIGHT} strokeWidth="4" strokeDasharray="16 14" opacity="0.55" />
            <g transform={`translate(360 360) rotate(${spin})`}>
              <circle cx="0" cy="0" r="220" fill="#1E4E79" stroke={INK_LIGHT} strokeWidth="7" />
              <path d="M-120 -60 Q-40 -140 60 -90 Q120 -30 40 40 Q-40 90 -130 10 Z" fill="#22C55E" stroke="#18181B" strokeWidth="5" />
              <path d="M55 75 Q140 50 155 125 Q110 175 45 140 Z" fill="#22C55E" stroke="#18181B" strokeWidth="5" />
            </g>
            <line
              x1="580"
              y1="360"
              x2={580 + 115 * tangent}
              y2={360 - 190 * tangent}
              stroke={accentColor}
              strokeWidth="14"
              strokeLinecap="round"
            />
            <circle cx="580" cy="360" r={18 * pop} fill={YELLOW_MARK} stroke="#18181B" strokeWidth="5" />
          </svg>

          <div style={{ maxWidth: 680 }}>
            <div style={{ fontFamily: FONTS.display, fontSize: 138, fontWeight: 800, color: YELLOW_MARK, lineHeight: 0.96, letterSpacing: '-0.03em' }}>
              1,670
            </div>
            <div style={{ fontFamily: FONTS.display, fontSize: 66, fontWeight: 800, color: INK_LIGHT, marginBottom: 22 }}>
              km/h en el ecuador
            </div>
            <div style={{ fontFamily: FONTS.handwritten, fontSize: 60, fontWeight: 700, color: '#FF6B4A' }}>
              {accentText || 'inercia en línea recta →'}
            </div>
          </div>
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }

  // Split-Screen a color sólido (sin blueprint ni ruido)
  if (preset === 'car_vs_plane') {
    const carDrift = Math.min(1, frame / 50);
    const planeLift = Math.sin(frame * 0.16) * 14 - Math.min(34, frame * 0.7);
    return (
      <AbsoluteFill style={{ flexDirection: 'row' }}>
        {/* Mitad izquierda sólida: terracota oscuro */}
        <div
          style={{
            flex: 1,
            backgroundColor: '#7C2D12',
            padding: '84px 72px 156px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            borderRight: '8px solid #18181B',
          }}
        >
          <div style={{ fontFamily: FONTS.display, fontSize: 62, fontWeight: 800, color: YELLOW_MARK }}>
            AUTO • 120 km/h
          </div>
          <svg width="740" height="400" viewBox="0 0 740 400" style={{ width: '100%' }}>
            <path d="M 40 320 Q 380 315, 700 180" fill="none" stroke="#FFFDF8" strokeWidth="14" strokeDasharray="24 14" opacity="0.45" />
            <line x1="120" y1="295" x2={120 + 520 * carDrift} y2={295 - 10 * carDrift} stroke={YELLOW_MARK} strokeWidth="10" strokeDasharray="16 10" />
            <g transform={`translate(${120 + 420 * carDrift} ${230 - 30 * Math.sin(carDrift * Math.PI)}) rotate(${-5 * carDrift})`}>
              <rect x="-74" y="-24" width="148" height="52" fill="#E04F26" stroke="#18181B" strokeWidth="6" />
              <path d="M-44 -24 L-22 -56 L34 -56 L54 -24 Z" fill="#FFFDF8" stroke="#18181B" strokeWidth="6" />
              <circle cx="-42" cy="32" r="20" fill="#18181B" stroke="#FFFDF8" strokeWidth="5" />
              <circle cx="42" cy="32" r="20" fill="#18181B" stroke="#FFFDF8" strokeWidth="5" />
            </g>
          </svg>
          <div style={{ fontFamily: FONTS.subtitle, fontSize: 44, fontWeight: 800, color: INK_LIGHT }}>
            Sin peso → cero agarre en curva
          </div>
        </div>

        {/* Mitad derecha sólida: azul cielo intenso limpio */}
        <div
          style={{
            flex: 1,
            backgroundColor: '#0369A1',
            padding: '84px 72px 156px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ fontFamily: FONTS.display, fontSize: 62, fontWeight: 800, color: INK_LIGHT }}>
            AVIÓN • CRUCERO
          </div>
          <svg width="740" height="400" viewBox="0 0 740 400" style={{ width: '100%' }}>
            {[80, 145, 210, 275].map((y, idx) => (
              <line
                key={idx}
                x1={(frame * 16 + idx * 140) % 720}
                y1={y}
                x2={((frame * 16 + idx * 140) % 720) + 120}
                y2={y}
                stroke={INK_LIGHT}
                strokeWidth="6"
                opacity="0.55"
              />
            ))}
            <g transform={`translate(370 ${215 + planeLift}) rotate(-4)`}>
              <path d="M-155 12 L135 12 L172 -6 L118 -24 L-112 -24 L-160 -72 L-182 -72 L-155 12 Z" fill={INK_LIGHT} stroke="#18181B" strokeWidth="6" />
              <path d="M-20 10 L54 64 L18 64 L-68 10 Z" fill={CYAN_SOFT} stroke="#18181B" strokeWidth="6" />
              <line x1="0" y1="-36" x2="0" y2="-118" stroke={YELLOW_MARK} strokeWidth="11" strokeLinecap="round" />
              <path d="M-20 -96 L0 -124 L20 -96" fill="none" stroke={YELLOW_MARK} strokeWidth="11" strokeLinecap="round" />
            </g>
          </svg>
          <div style={{ fontFamily: FONTS.subtitle, fontSize: 44, fontWeight: 800, color: INK_LIGHT }}>
            Las alas mantienen sustentación
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  // Alerta a gran escala estilo pantalla de celular de emergencia
  if (preset === 'countdown_1159') {
    const secs = Math.max(0, 10 - Math.floor(frame / 11));
    const display = secs > 0 ? `11:59:${String(60 - secs).padStart(2, '0')}` : '12:00:00';
    const isZero = secs === 0;
    const pulse = 1 + Math.sin(frame * 0.45) * 0.025;

    return (
      <AbsoluteFill
        style={{
          backgroundColor: isZero ? '#B91C1C' : '#18181B',
          justifyContent: 'center',
          alignItems: 'center',
          padding: '48px 90px 135px',
        }}
      >
        <Audio src={staticFile('sfx/glitch.wav')} volume={0.25} />
        <div
          style={{
            width: '100%',
            maxWidth: 1520,
            transform: `scale(${pulse})`,
            border: `10px solid ${isZero ? YELLOW_MARK : accentColor}`,
            backgroundColor: isZero ? '#991B1B' : '#09090B',
            padding: '54px 86px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          <div
            style={{
              width: '100%',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 24,
              borderBottom: `4px solid ${isZero ? YELLOW_MARK : accentColor}`,
              paddingBottom: 18,
            }}
          >
            <span style={{ fontFamily: FONTS.display, fontSize: 46, fontWeight: 800, color: YELLOW_MARK }}>
              ⚠ ALERTA GLOBAL DIARIA
            </span>
            <span style={{ fontFamily: FONTS.subtitle, fontSize: 38, fontWeight: 800, color: INK_LIGHT }}>
              SUJÉTATE AHORA
            </span>
          </div>

          <div
            style={{
              fontFamily: FONTS.display,
              fontSize: 256,
              fontWeight: 800,
              color: INK_LIGHT,
              letterSpacing: '0.02em',
              lineHeight: 0.98,
            }}
          >
            {display}
          </div>

          <div
            style={{
              marginTop: 24,
              fontFamily: FONTS.subtitle,
              fontSize: 44,
              fontWeight: 800,
              color: isZero ? YELLOW_MARK : '#FF6B4A',
            }}
          >
            {isZero ? 'GRAVEDAD DESACTIVADA • 5 SEGUNDOS' : 'APAGADO DE GRAVEDAD INMINENTE'}
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  if (preset === 'ocean_wave') {
    const phase = frame * 0.14;
    const points = Array.from({ length: 18 }, (_, i) => {
      const x = i * 92;
      const y = 260 + Math.sin(phase + i * 0.55) * 44 - Math.sin(Math.min(1, draw) * Math.PI) * 55;
      return `${x},${y.toFixed(1)}`;
    }).join(' ');

    return (
      <AbsoluteFill>
        <BlurredBrollBackdrop src={brollBg} />
        <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', padding: '70px 100px 140px' }}>
          <div style={{ fontFamily: FONTS.display, fontSize: 90, fontWeight: 800, color: CYAN_SOFT, marginBottom: 30 }}>
            {accentText || 'DESCOMPRESIÓN OCEÁNICA'}
          </div>
          <svg width="1560" height="460" viewBox="0 0 1560 460">
            <polyline points={`0,440 ${points} 1560,440`} fill="#0284C7" opacity="0.82" />
            <polyline points={points} fill="none" stroke={INK_LIGHT} strokeWidth="10" strokeLinecap="round" />
            <line x1="0" y1="260" x2="1560" y2="260" stroke={YELLOW_MARK} strokeWidth="6" strokeDasharray="18 12" />
          </svg>
          <div style={{ fontFamily: FONTS.handwritten, fontSize: 64, color: INK_LIGHT, marginTop: 18 }}>
            nivel normal vs ola simultánea de regreso
          </div>
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }

  // civilization_timeline (etapas dinámicas por episodio + B-roll desenfocado detrás)
  const stages = timelineStages && timelineStages.length > 0
    ? timelineStages
    : [
        { label: 'MIN 1', desc: 'Caos en chats', color: YELLOW_MARK },
        { label: 'HORA 1', desc: 'Anuncios caen', color: CYAN_SOFT },
        { label: 'DÍA 1', desc: 'Silencio total', color: '#FF6B4A' },
        { label: 'SEMANA 1', desc: 'Nueva honestidad', color: '#4ADE80' },
      ];

  return (
    <AbsoluteFill>
      <BlurredBrollBackdrop src={brollBg} />
      <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', padding: '0 120px 120px' }}>
        <div style={{ fontFamily: FONTS.display, fontSize: 88, fontWeight: 800, color: INK_LIGHT, marginBottom: 88 }}>
          {accentText || 'EVOLUCIÓN DE LA ADAPTACIÓN'}
        </div>
        <div style={{ position: 'relative', width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div style={{ position: 'absolute', top: 42, left: 90, right: 90, height: 10, backgroundColor: `${INK_LIGHT}38` }} />
          <div style={{ position: 'absolute', top: 42, left: 90, width: `${Math.min(1, draw) * 86}%`, height: 10, backgroundColor: accentColor }} />
          {stages.map((s, idx) => {
            const hit = spring({
              frame: Math.max(0, frame - idx * 10),
              fps,
              config: { damping: 12, stiffness: 220 },
            });
            return (
              <div key={s.label} style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', width: 320, transform: `scale(${0.7 + hit * 0.3})`, opacity: hit }}>
                <div style={{ width: 88, height: 88, borderRadius: '50%', backgroundColor: s.color, border: '6px solid #18181B', marginBottom: 28 }} />
                <div style={{ fontFamily: FONTS.display, fontSize: 54, fontWeight: 800, color: s.color }}>{s.label}</div>
                <div style={{ fontFamily: FONTS.subtitle, fontSize: 38, fontWeight: 800, color: INK_LIGHT, marginTop: 10 }}>{s.desc}</div>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
