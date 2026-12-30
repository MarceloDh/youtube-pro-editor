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
import { DarkForestLantern } from './DarkForestCharacters';

export type BlueprintPreset =
  | 'gravity_drop'
  | 'earth_spin'
  | 'car_vs_plane'
  | 'countdown_1159'
  | 'ocean_wave'
  | 'civilization_timeline'
  | 'network_collapse'
  | 'router_reboot_counter'
  | 'payment_cascade'
  | 'cloud_vs_local'
  | 'info_revival'
  | 'brain_detox'
  | 'white_lies_pie'
  | 'meeting_timer'
  | 'ad_honesty_split'
  | 'market_crash_chart'
  | 'zero_g_impact'
  | 'bottle_weight_curve'
  | 'mental_load_meter'
  | 'time_vs_pain_split'
  | 'parable_chapter_card'
  | 'dark_forest_matrix'
  | 'silence_vs_trust_curve'
  | 'armor_cost_split'
  | 'dark_forest_chapter_card';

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

  if (preset === 'network_collapse') {
    const nodes = [
      { label: 'BGP', x: 300, y: 200 },
      { label: 'CABLES', x: 640, y: 120 },
      { label: 'GPS', x: 1000, y: 165 },
      { label: 'NUBE', x: 360, y: 400 },
      { label: 'BANCOS', x: 740, y: 410 },
      { label: '5G', x: 1080, y: 385 },
    ];
    const links = [
      [0, 1], [1, 2], [0, 3], [1, 4], [2, 5], [3, 4], [4, 5], [0, 4], [1, 3],
    ];
    const users = Math.round(5400 * Math.max(0, 1 - Math.max(0, (frame - 16) / 110)));
    return (
      <AbsoluteFill>
        <BlurredBrollBackdrop src={brollBg} />
        <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', padding: '52px 110px 72px' }}>
          <Audio src={staticFile('sfx/glitch.wav')} volume={0.34} />
          <Audio src={staticFile('sfx/power_down.wav')} volume={0.42} />
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 28, marginBottom: 14 }}>
            <span style={{ fontFamily: FONTS.display, fontSize: 52, fontWeight: 800, color: '#FF6B4A' }}>
              {accentText || 'APAGÓN GLOBAL DE RED'}
            </span>
            <span style={{ fontFamily: FONTS.display, fontSize: 82, fontWeight: 800, color: users === 0 ? '#EF4444' : YELLOW_MARK }}>
              {users.toLocaleString('es-MX')}M → 0
            </span>
          </div>
          <svg width="1380" height="530" viewBox="0 0 1380 530">
            {links.map(([a, b], idx) => {
              const dead = frame > 20 + idx * 10;
              return (
                <line
                  key={idx}
                  x1={nodes[a].x}
                  y1={nodes[a].y}
                  x2={nodes[b].x}
                  y2={nodes[b].y}
                  stroke={dead ? '#EF4444' : '#38BDF8'}
                  strokeWidth={dead ? '5' : '8'}
                  strokeDasharray={dead ? '14 14' : undefined}
                  opacity={dead ? 0.35 : 0.9}
                />
              );
            })}
            {nodes.map((node, idx) => {
              const offAt = 24 + idx * 14;
              const isOff = frame >= offAt;
              const hit = spring({ frame: Math.max(0, frame - idx * 3), fps, config: { damping: 12, stiffness: 220 } });
              return (
                <g key={node.label} transform={`translate(${node.x} ${node.y}) scale(${0.7 + hit * 0.3})`}>
                  <rect
                    x="-118"
                    y="-50"
                    width="236"
                    height="100"
                    fill={isOff ? '#271416' : '#0F766E'}
                    stroke={isOff ? '#EF4444' : INK_LIGHT}
                    strokeWidth="7"
                  />
                  <text
                    x="0"
                    y="13"
                    textAnchor="middle"
                    fill={isOff ? '#FCA5A5' : INK_LIGHT}
                    fontSize="38"
                    fontWeight="800"
                    fontFamily={FONTS.display}
                  >
                    {node.label}
                  </text>
                  <circle cx="96" cy="-28" r="10" fill={isOff ? '#EF4444' : '#4ADE80'} />
                </g>
              );
            })}
          </svg>
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }

  if (preset === 'router_reboot_counter') {
    const progress = Math.min(1, Math.max(0, (frame - 4) / 52));
    const eased = 1 - (1 - progress) ** 3;
    const count = Math.round(800_000_000 * eased);
    const barsOn = frame < 16 ? 4 : frame < 28 ? 3 : frame < 40 ? 2 : frame < 52 ? 1 : 0;
    return (
      <AbsoluteFill style={{ backgroundColor: '#18181B', justifyContent: 'center', alignItems: 'center', padding: '56px 110px 80px' }}>
        <Audio src={staticFile('sfx/tick.wav')} volume={0.34} />
        <Audio src={staticFile('sfx/ding_counter.wav')} volume={0.38} />
        <div style={{ fontFamily: FONTS.handwritten, fontSize: 64, fontWeight: 700, color: YELLOW_MARK, marginBottom: 8 }}>
          {accentText || 'MISMO GESTO AL MISMO TIEMPO'}
        </div>
        <div style={{ fontFamily: FONTS.display, fontSize: 158, fontWeight: 800, color: INK_LIGHT, lineHeight: 0.98, letterSpacing: '-0.03em' }}>
          {count.toLocaleString('es-MX')}
        </div>
        <div style={{ fontFamily: FONTS.subtitle, fontSize: 44, fontWeight: 800, color: '#FF6B4A', marginTop: 14, marginBottom: 24 }}>
          ROUTERS REINICIADOS EN EL MINUTO 1
        </div>
        <div
          style={{
            height: 60,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: FONTS.display,
            fontSize: 52,
            fontWeight: 800,
            color: barsOn === 0 ? '#EF4444' : '#4ADE80',
            marginBottom: 14,
          }}
        >
          {barsOn === 0 ? 'SIN SEÑAL' : `SEÑAL: ${barsOn}/4`}
        </div>
        <svg width="460" height="190" viewBox="0 0 460 190">
          {[0, 1, 2, 3].map((b) => {
            const active = b < barsOn;
            const h = 44 + b * 36;
            return (
              <rect
                key={b}
                x={60 + b * 95}
                y={178 - h}
                width="64"
                height={h}
                fill={active ? '#22C55E' : '#27272A'}
                stroke={active ? INK_LIGHT : '#52525B'}
                strokeWidth="6"
              />
            );
          })}
        </svg>
      </AbsoluteFill>
    );
  }

  if (preset === 'payment_cascade') {
    const digProgress = Math.min(1, draw);
    const strike = spring({ frame: Math.max(0, frame - 18), fps, config: { damping: 12, stiffness: 260 } });
    const cashPop = spring({ frame: Math.max(0, frame - 24), fps, config: { damping: 13, stiffness: 210 } });
    return (
      <AbsoluteFill>
        <BlurredBrollBackdrop src={brollBg} />
        <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', padding: '64px 130px 80px' }}>
          <Audio src={staticFile('sfx/stamp.wav')} volume={0.4} />
          <Audio src={staticFile('sfx/pop.wav')} volume={0.34} />
          <Audio src={staticFile('sfx/ding_counter.wav')} volume={0.34} />
          <div style={{ fontFamily: FONTS.display, fontSize: 78, fontWeight: 800, color: INK_LIGHT, marginBottom: 54 }}>
            {accentText || 'ASÍ SE CONGELAN LOS PAGOS'}
          </div>
          <div style={{ width: '100%', maxWidth: 1480, display: 'flex', flexDirection: 'column', gap: 50 }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 14 }}>
                <span style={{ fontFamily: FONTS.display, fontSize: 54, fontWeight: 800, color: '#EF4444', textDecoration: strike > 0.5 ? 'line-through' : 'none' }}>
                  82% PAGOS DIGITALES
                </span>
                <span style={{ fontFamily: FONTS.subtitle, fontSize: 40, fontWeight: 800, color: YELLOW_MARK }}>
                  CAÍDOS
                </span>
              </div>
              <div style={{ position: 'relative', width: '100%', height: 74, backgroundColor: '#18181B', border: '6px solid #FFFDF8' }}>
                <div style={{ width: `${82 * digProgress}%`, height: '100%', backgroundColor: '#DC2626' }} />
                <div
                  style={{
                    position: 'absolute',
                    left: 20,
                    top: '50%',
                    width: `${94 * strike}%`,
                    height: 10,
                    backgroundColor: YELLOW_MARK,
                    transform: 'translateY(-50%) rotate(-1deg)',
                  }}
                />
              </div>
            </div>
            <div style={{ transform: `scale(${0.92 + cashPop * 0.08})`, opacity: cashPop }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 14 }}>
                <span style={{ fontFamily: FONTS.display, fontSize: 54, fontWeight: 800, color: '#4ADE80' }}>
                  18% EFECTIVO FÍSICO
                </span>
                <span style={{ fontFamily: FONTS.subtitle, fontSize: 40, fontWeight: 800, color: INK_LIGHT }}>
                  ÚNICA OPCIÓN
                </span>
              </div>
              <div style={{ width: '100%', height: 74, backgroundColor: '#18181B', border: '6px solid #FFFDF8' }}>
                <div style={{ width: `${18 * cashPop}%`, height: '100%', backgroundColor: '#16A34A' }} />
              </div>
            </div>
          </div>
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }

  if (preset === 'cloud_vs_local') {
    const cloudIn = spring({ frame, fps, config: { damping: 14, stiffness: 190 } });
    const localIn = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14, stiffness: 190 } });
    return (
      <AbsoluteFill style={{ flexDirection: 'row' }}>
        <Audio src={staticFile('sfx/whoosh.wav')} volume={0.34} />
        <Audio src={staticFile('sfx/glitch.wav')} volume={0.32} />
        <div
          style={{
            flex: 1,
            backgroundColor: '#1E293B',
            padding: '104px 72px 104px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            borderRight: '8px solid #18181B',
          }}
        >
          <div style={{ fontFamily: FONTS.display, fontSize: 64, fontWeight: 800, color: '#38BDF8', opacity: cloudIn }}>
            LA NUBE
          </div>
          <div style={{ fontFamily: FONTS.display, fontSize: 152, fontWeight: 800, color: '#EF4444', lineHeight: 0.96, transform: `scale(${0.8 + cloudIn * 0.2})` }}>
            0%
          </div>
          <div style={{ fontFamily: FONTS.subtitle, fontSize: 44, fontWeight: 800, color: INK_LIGHT }}>
            {accentText || 'Correos, archivos y proyectos inaccesibles'}
          </div>
        </div>
        <div
          style={{
            flex: 1,
            backgroundColor: '#7C2D12',
            padding: '104px 72px 104px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ fontFamily: FONTS.display, fontSize: 64, fontWeight: 800, color: YELLOW_MARK, opacity: localIn }}>
            DISCO LOCAL
          </div>
          <div style={{ fontFamily: FONTS.display, fontSize: 132, fontWeight: 800, color: INK_LIGHT, lineHeight: 0.96, transform: `scale(${0.8 + localIn * 0.2})` }}>
            VACÍO
          </div>
          <div style={{ fontFamily: FONTS.subtitle, fontSize: 44, fontWeight: 800, color: INK_LIGHT }}>
            Solo tu fondo de pantalla intacto
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  if (preset === 'info_revival') {
    const items = [
      { label: 'RADIO FM', pct: '+940%', width: 94, color: '#FACC15' },
      { label: 'MAPAS DE PAPEL', pct: '+880%', width: 88, color: '#38BDF8' },
      { label: 'PRENSA IMPRESA', pct: '+610%', width: 61, color: '#4ADE80' },
    ];
    return (
      <AbsoluteFill>
        <BlurredBrollBackdrop src={brollBg} />
        <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', padding: '56px 130px 76px' }}>
          <Audio src={staticFile('sfx/tick.wav')} volume={0.34} />
          <Audio src={staticFile('sfx/ding_counter.wav')} volume={0.36} />
          <div style={{ fontFamily: FONTS.display, fontSize: 78, fontWeight: 800, color: INK_LIGHT, marginBottom: 56 }}>
            {accentText || 'LO ANALÓGICO VUELVE A GANAR'}
          </div>
          <div style={{ width: '100%', maxWidth: 1480, display: 'flex', flexDirection: 'column', gap: 44 }}>
            {items.map((it, idx) => {
              const bar = spring({ frame: Math.max(0, frame - idx * 10), fps, config: { damping: 14, stiffness: 150 } });
              return (
                <div key={it.label}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
                    <span style={{ fontFamily: FONTS.display, fontSize: 48, fontWeight: 800, color: INK_LIGHT }}>
                      {it.label}
                    </span>
                    <span style={{ fontFamily: FONTS.display, fontSize: 52, fontWeight: 800, color: it.color }}>
                      {it.pct}
                    </span>
                  </div>
                  <div style={{ width: '100%', height: 64, backgroundColor: '#18181B', border: '6px solid #FFFDF8' }}>
                    <div style={{ width: `${it.width * bar}%`, height: '100%', backgroundColor: it.color }} />
                  </div>
                </div>
              );
            })}
          </div>
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }

  if (preset === 'brain_detox') {
    const calmMix = Math.min(1, frame / 55);
    const wavePoints = Array.from({ length: 48 }, (_, i) => {
      const x = i * 32;
      const frac = i / 47;
      const chaos = frac < 0.5 ? (1 - frac * 2) * 1.0 : 0;
      const amp = 18 + chaos * 110 * (1 - calmMix * 0.35);
      const freq = 0.25 + chaos * 0.85;
      const y = 210 + Math.sin(i * freq + frame * 0.22) * amp;
      return `${x},${y.toFixed(1)}`;
    }).join(' ');

    return (
      <AbsoluteFill style={{ backgroundColor: '#0F172A', justifyContent: 'center', alignItems: 'center', padding: '56px 110px 76px' }}>
        <Audio src={staticFile('sfx/whoosh.wav')} volume={0.32} />
        <Audio src={staticFile('sfx/bell_phase.wav')} volume={0.34} />
        <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', maxWidth: 1500, marginBottom: 24 }}>
          <span style={{ fontFamily: FONTS.display, fontSize: 48, fontWeight: 800, color: '#EF4444' }}>
            NOTIFICACIONES 24/7
          </span>
          <span style={{ fontFamily: FONTS.display, fontSize: 48, fontWeight: 800, color: '#4ADE80' }}>
            {accentText || 'SILENCIO DIGITAL'}
          </span>
        </div>
        <svg width="1504" height="420" viewBox="0 0 1504 420">
          <line x1="0" y1="210" x2="1504" y2="210" stroke="#334155" strokeWidth="4" strokeDasharray="16 12" />
          <polyline
            points={wavePoints}
            fill="none"
            stroke={calmMix > 0.55 ? '#4ADE80' : '#EF4444'}
            strokeWidth="11"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <div style={{ fontFamily: FONTS.handwritten, fontSize: 64, fontWeight: 700, color: YELLOW_MARK, marginTop: 18 }}>
          día 7: tu mente baja una marcha que llevaba años acelerada
        </div>
      </AbsoluteFill>
    );
  }

  if (preset === 'white_lies_pie') {
    const empathyBar = spring({ frame: Math.max(0, frame - 6), fps, config: { damping: 14, stiffness: 150 } });
    const egoBar = spring({ frame: Math.max(0, frame - 16), fps, config: { damping: 14, stiffness: 150 } });
    const pct = Math.round(80 * Math.min(1, empathyBar));
    return (
      <AbsoluteFill>
        <BlurredBrollBackdrop src={brollBg} />
        <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', padding: '56px 130px 76px' }}>
          <Audio src={staticFile('sfx/tick.wav')} volume={0.34} />
          <Audio src={staticFile('sfx/ding_counter.wav')} volume={0.38} />
          <div style={{ fontFamily: FONTS.display, fontSize: 78, fontWeight: 800, color: INK_LIGHT, marginBottom: 48 }}>
            {accentText || '¿POR QUÉ MENTIMOS CADA DÍA?'}
          </div>
          <div style={{ width: '100%', maxWidth: 1480, display: 'flex', flexDirection: 'column', gap: 46 }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 14 }}>
                <span style={{ fontFamily: FONTS.display, fontSize: 54, fontWeight: 800, color: '#4ADE80' }}>
                  EMPATÍA / PROTEGER A OTROS
                </span>
                <span style={{ fontFamily: FONTS.display, fontSize: 60, fontWeight: 800, color: YELLOW_MARK }}>
                  {pct}%
                </span>
              </div>
              <div style={{ width: '100%', height: 78, backgroundColor: '#18181B', border: '6px solid #FFFDF8' }}>
                <div style={{ width: `${80 * empathyBar}%`, height: '100%', backgroundColor: '#16A34A' }} />
              </div>
            </div>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 14 }}>
                <span style={{ fontFamily: FONTS.display, fontSize: 54, fontWeight: 800, color: '#FCA5A5' }}>
                  EGOÍSMO / VENTAJA PROPIA
                </span>
                <span style={{ fontFamily: FONTS.display, fontSize: 60, fontWeight: 800, color: '#EF4444' }}>
                  {Math.round(20 * Math.min(1, egoBar))}%
                </span>
              </div>
              <div style={{ width: '100%', height: 78, backgroundColor: '#18181B', border: '6px solid #FFFDF8' }}>
                <div style={{ width: `${20 * egoBar}%`, height: '100%', backgroundColor: '#DC2626' }} />
              </div>
            </div>
          </div>
          <div style={{ fontFamily: FONTS.handwritten, fontSize: 62, fontWeight: 700, color: YELLOW_MARK, marginTop: 40 }}>
            el filtro social era el casco que evitaba choques diarios
          </div>
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }

  if (preset === 'meeting_timer') {
    const secs = Math.min(40, Math.floor((frame / 42) * 40));
    const stopped = secs >= 40;
    const stampHit = spring({ frame: Math.max(0, frame - 42), fps, config: { damping: 10, stiffness: 280 } });
    return (
      <AbsoluteFill style={{ backgroundColor: '#18181B', justifyContent: 'center', alignItems: 'center', padding: '56px 120px 80px' }}>
        <Audio src={staticFile('sfx/tick.wav')} volume={0.34} />
        <Audio src={staticFile('sfx/stamp.wav')} volume={0.42} />
        <div style={{ fontFamily: FONTS.handwritten, fontSize: 66, fontWeight: 700, color: YELLOW_MARK, marginBottom: 12 }}>
          {accentText || 'DURACIÓN DE LA JUNTA SIN MENTIRAS'}
        </div>
        <div
          style={{
            fontFamily: FONTS.display,
            fontSize: 232,
            fontWeight: 800,
            color: stopped ? '#EF4444' : INK_LIGHT,
            lineHeight: 0.96,
            letterSpacing: '0.02em',
          }}
        >
          00:{String(secs).padStart(2, '0')}
        </div>
        <div
          style={{
            marginTop: 42,
            border: '8px solid #FACC15',
            backgroundColor: '#991B1B',
            color: '#FFFDF8',
            fontFamily: FONTS.display,
            fontSize: 56,
            fontWeight: 800,
            padding: '18px 46px',
            transform: `scale(${1.5 - stampHit * 0.5}) rotate(-3deg)`,
            opacity: stopped ? Math.max(0.2, stampHit) : 0,
          }}
        >
          PUDO SER UN CORREO
        </div>
      </AbsoluteFill>
    );
  }

  if (preset === 'ad_honesty_split') {
    const leftIn = spring({ frame, fps, config: { damping: 14, stiffness: 190 } });
    const rightIn = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14, stiffness: 190 } });
    return (
      <AbsoluteFill style={{ flexDirection: 'row' }}>
        <Audio src={staticFile('sfx/whoosh.wav')} volume={0.36} />
        <Audio src={staticFile('sfx/pop.wav')} volume={0.34} />
        <div
          style={{
            flex: 1,
            backgroundColor: '#7C2D12',
            padding: '104px 72px 104px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            borderRight: '8px solid #18181B',
          }}
        >
          <div style={{ fontFamily: FONTS.display, fontSize: 56, fontWeight: 800, color: YELLOW_MARK, opacity: leftIn }}>
            PUBLICIDAD NORMAL
          </div>
          <div style={{ fontFamily: FONTS.display, fontSize: 94, fontWeight: 800, color: INK_LIGHT, lineHeight: 1.04, transform: `scale(${0.86 + leftIn * 0.14})` }}>
            “Felicidad embotellada”
          </div>
          <div style={{ fontFamily: FONTS.subtitle, fontSize: 42, fontWeight: 800, color: '#FDE68A' }}>
            Eslogan con filtro
          </div>
        </div>
        <div
          style={{
            flex: 1,
            backgroundColor: '#0F766E',
            padding: '104px 72px 104px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ fontFamily: FONTS.display, fontSize: 56, fontWeight: 800, color: INK_LIGHT, opacity: rightIn }}>
            SIN MENTIRAS
          </div>
          <div style={{ fontFamily: FONTS.display, fontSize: 88, fontWeight: 800, color: YELLOW_MARK, lineHeight: 1.04, transform: `scale(${0.86 + rightIn * 0.14})` }}>
            “Agua con azúcar y colorante”
          </div>
          <div style={{ fontFamily: FONTS.subtitle, fontSize: 42, fontWeight: 800, color: INK_LIGHT }}>
            {accentText || 'La verdad cruda en 1 segundo'}
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  if (preset === 'market_crash_chart') {
    const progress = Math.min(1, Math.max(0, (frame - 4) / 60));
    const dropPct = Math.round(-42 * (1 - (1 - progress) ** 2));
    const pts = '90,120 260,115 410,165 560,130 740,260 920,235 1120,380 1280,430';
    return (
      <AbsoluteFill>
        <BlurredBrollBackdrop src={brollBg} />
        <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', padding: '52px 110px 72px' }}>
          <Audio src={staticFile('sfx/impact.wav')} volume={0.40} />
          <Audio src={staticFile('sfx/glitch.wav')} volume={0.34} />
          <div style={{ width: '100%', maxWidth: 1420, display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 18 }}>
            <span style={{ fontFamily: FONTS.display, fontSize: 64, fontWeight: 800, color: INK_LIGHT }}>
              {accentText || 'BOLSA EN DIRECTO'}
            </span>
            <span style={{ fontFamily: FONTS.display, fontSize: 108, fontWeight: 800, color: '#EF4444' }}>
              {dropPct}%
            </span>
          </div>
          <svg width="1380" height="490" viewBox="0 0 1380 490">
            <line x1="70" y1="450" x2="1320" y2="450" stroke={INK_LIGHT} strokeWidth="6" />
            <line x1="70" y1="50" x2="70" y2="450" stroke={INK_LIGHT} strokeWidth="6" />
            <line x1="70" y1="120" x2="1320" y2="120" stroke={YELLOW_MARK} strokeWidth="4" strokeDasharray="16 12" opacity="0.5" />
            <polyline
              points={pts}
              fill="none"
              stroke="#EF4444"
              strokeWidth="16"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="1600"
              strokeDashoffset={1600 * (1 - progress)}
            />
            <circle cx="1280" cy="430" r="18" fill={YELLOW_MARK} stroke="#18181B" strokeWidth="6" opacity={progress > 0.9 ? 1 : 0} />
          </svg>
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }

  if (preset === 'zero_g_impact') {
    const floatPhase = Math.min(1, frame / 32);
    const slamBack = frame >= 62;
    const hit = spring({ frame: Math.max(0, frame - 62), fps, config: { damping: 10, stiffness: 300 } });
    const liftY = slamBack ? 0 : -floatPhase * 86;
    const cards = [
      { label: '0–5 SEG', value: 'g = 0', color: '#38BDF8', sub: 'Todo pierde peso' },
      { label: 'ELEVACIÓN', value: '+15 cm', color: YELLOW_MARK, sub: 'Inercia orbital' },
      { label: '12:00:05', value: 'IMPACTO', color: '#EF4444', sub: 'Regreso simultáneo' },
    ];
    return (
      <AbsoluteFill>
        <BlurredBrollBackdrop src={brollBg} />
        <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', padding: '56px 110px 76px' }}>
          <Audio src={staticFile('sfx/tick.wav')} volume={0.34} />
          <Audio src={staticFile('sfx/impact.wav')} volume={0.42} />
          <div style={{ fontFamily: FONTS.display, fontSize: 74, fontWeight: 800, color: INK_LIGHT, marginBottom: 44 }}>
            {accentText || 'ASÍ GOLPEA EL SEGUNDO 5'}
          </div>
          <div style={{ display: 'flex', gap: 40, width: '100%', maxWidth: 1500, justifyContent: 'center' }}>
            {cards.map((c, idx) => {
              const cardIn = spring({ frame: Math.max(0, frame - idx * 8), fps, config: { damping: 12, stiffness: 220 } });
              return (
                <div
                  key={c.label}
                  style={{
                    flex: 1,
                    backgroundColor: '#18181B',
                    border: `7px solid ${c.color}`,
                    padding: '38px 32px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    transform: `translateY(${idx === 1 ? liftY * 0.35 : 0}px) scale(${0.82 + cardIn * 0.18 + (slamBack && idx === 2 ? (1 - hit) * 0.2 : 0)})`,
                    opacity: cardIn,
                  }}
                >
                  <div style={{ fontFamily: FONTS.subtitle, fontSize: 36, fontWeight: 800, color: c.color, marginBottom: 14 }}>
                    {c.label}
                  </div>
                  <div style={{ fontFamily: FONTS.display, fontSize: 82, fontWeight: 800, color: INK_LIGHT, lineHeight: 1.0, marginBottom: 14 }}>
                    {c.value}
                  </div>
                  <div style={{ fontFamily: FONTS.subtitle, fontSize: 34, fontWeight: 700, color: '#E4E4E7', textAlign: 'center' }}>
                    {c.sub}
                  </div>
                </div>
              );
            })}
          </div>
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }

  if (preset === 'bottle_weight_curve') {
    const curveDraw = spring({ frame, fps, config: { damping: 18, stiffness: 80 } });
    return (
      <AbsoluteFill style={{ backgroundColor: '#F5EFE4', justifyContent: 'center', alignItems: 'center', padding: '56px 120px 76px' }}>
        <Audio src={staticFile('sfx/tick.wav')} volume={0.32} />
        <div style={{ fontFamily: FONTS.serifDisplay, fontSize: 68, fontWeight: 800, color: '#1C1917', marginBottom: 14 }}>
          {accentText || 'La botella sigue pesando 500 g'}
        </div>
        <div style={{ fontFamily: FONTS.serifBody, fontSize: 38, fontWeight: 500, color: '#78350F', marginBottom: 24 }}>
          Lo que se dispara no es el peso físico: es el tiempo que no la sueltas
        </div>
        <svg width="1420" height="470" viewBox="0 0 1420 470">
          <line x1="110" y1="390" x2="1320" y2="390" stroke="#1C1917" strokeWidth="6" />
          <line x1="110" y1="40" x2="110" y2="390" stroke="#1C1917" strokeWidth="6" />
          {/* Línea plana: peso real */}
          <line x1="110" y1="315" x2="1300" y2="315" stroke="#0F766E" strokeWidth="8" strokeDasharray="18 12" />
          <text x="1300" y="295" textAnchor="end" fill="#0F766E" fontSize="34" fontWeight="700" fontFamily={FONTS.display}>
            PESO REAL: 500 g
          </text>
          {/* Curva exponencial: dolor percibido */}
          <path
            d="M 110 315 Q 580 305, 860 225 T 1300 58"
            fill="none"
            stroke="#B91C1C"
            strokeWidth="14"
            strokeLinecap="round"
            strokeDasharray="1500"
            strokeDashoffset={1500 * (1 - curveDraw)}
          />
          <text x="170" y="445" fill="#1C1917" fontSize="34" fontWeight="700" fontFamily={FONTS.subtitle}>1 min</text>
          <text x="690" y="445" textAnchor="middle" fill="#D97706" fontSize="36" fontWeight="800" fontFamily={FONTS.subtitle}>1 hora</text>
          <text x="1280" y="445" textAnchor="end" fill="#B91C1C" fontSize="36" fontWeight="800" fontFamily={FONTS.subtitle}>1 día</text>
        </svg>
      </AbsoluteFill>
    );
  }

  if (preset === 'mental_load_meter') {
    const fill = spring({ frame: Math.max(0, frame - 4), fps, config: { damping: 14, stiffness: 120 } });
    const pct = Math.min(96, Math.round(96 * fill));
    return (
      <AbsoluteFill>
        <BlurredBrollBackdrop src={brollBg} />
        <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', padding: '56px 130px 76px' }}>
          <Audio src={staticFile('sfx/tick.wav')} volume={0.34} />
          <div style={{ fontFamily: FONTS.serifDisplay, fontSize: 72, fontWeight: 800, color: INK_LIGHT, marginBottom: 42 }}>
            {accentText || 'Carga mental acumulada'}
          </div>
          <div style={{ fontFamily: FONTS.display, fontSize: 132, fontWeight: 800, color: pct > 75 ? '#EF4444' : YELLOW_MARK, marginBottom: 26 }}>
            {pct}%
          </div>
          <div style={{ width: '100%', maxWidth: 1340, height: 82, backgroundColor: '#18181B', border: '7px solid #FFFDF8' }}>
            <div style={{ width: `${pct}%`, height: '100%', backgroundColor: pct > 75 ? '#DC2626' : '#D97706' }} />
          </div>
          <div style={{ fontFamily: FONTS.serifBody, fontSize: 40, color: '#FDE68A', marginTop: 30 }}>
            no te agota el problema: te agota cargarlo todo el día
          </div>
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }

  if (preset === 'time_vs_pain_split') {
    const lIn = spring({ frame, fps, config: { damping: 14, stiffness: 180 } });
    const rIn = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14, stiffness: 180 } });
    return (
      <AbsoluteFill style={{ flexDirection: 'row' }}>
        <Audio src={staticFile('sfx/whoosh.wav')} volume={0.34} />
        <div
          style={{
            flex: 1,
            backgroundColor: '#7C2D12',
            padding: '104px 72px 104px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            borderRight: '8px solid #18181B',
          }}
        >
          <div style={{ fontFamily: FONTS.serifDisplay, fontSize: 58, fontWeight: 800, color: YELLOW_MARK, opacity: lIn }}>
            Si la sostienes hoy
          </div>
          <div style={{ fontFamily: FONTS.display, fontSize: 108, fontWeight: 800, color: INK_LIGHT, lineHeight: 1.0, transform: `scale(${0.86 + lIn * 0.14})` }}>
            Te paraliza
          </div>
          <div style={{ fontFamily: FONTS.serifBody, fontSize: 42, color: '#FDE68A' }}>
            El brazo arde y la mente no descansa
          </div>
        </div>
        <div
          style={{
            flex: 1,
            backgroundColor: '#0F766E',
            padding: '104px 72px 104px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ fontFamily: FONTS.serifDisplay, fontSize: 58, fontWeight: 800, color: INK_LIGHT, opacity: rIn }}>
            Si la dejas en la mesa
          </div>
          <div style={{ fontFamily: FONTS.display, fontSize: 108, fontWeight: 800, color: YELLOW_MARK, lineHeight: 1.0, transform: `scale(${0.86 + rIn * 0.14})` }}>
            Respiras
          </div>
          <div style={{ fontFamily: FONTS.serifBody, fontSize: 42, color: INK_LIGHT }}>
            {accentText || 'Mañana la resuelves con calma'}
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  if (preset === 'parable_chapter_card') {
    const enter = spring({ frame, fps, config: { damping: 16, stiffness: 130 } });
    return (
      <AbsoluteFill style={{ backgroundColor: '#1C1917', justifyContent: 'center', alignItems: 'center', padding: '0 140px' }}>
        <Audio src={staticFile('sfx/bell_phase.wav')} volume={0.34} />
        <div style={{ width: 120, height: 6, backgroundColor: '#D97706', marginBottom: 34, transform: `scaleX(${enter})` }} />
        <div
          style={{
            fontFamily: FONTS.serifDisplay,
            fontSize: 104,
            fontWeight: 800,
            color: '#FAF6EE',
            textAlign: 'center',
            lineHeight: 1.04,
            letterSpacing: '-0.02em',
            opacity: enter,
            transform: `translateY(${(1 - enter) * 28}px)`,
          }}
        >
          {accentText || 'Capítulo I'}
        </div>
        <div style={{ width: 120, height: 6, backgroundColor: '#D97706', marginTop: 34, transform: `scaleX(${enter})` }} />
      </AbsoluteFill>
    );
  }

  // ===== PRESETS CINEMATOGRÁFICOS CANAL A: EL BOSQUE OSCURO (pm02) =====
  const DarkForestBlurredBg = ({ warmRight = 0 }: { warmRight?: number }) => (
    <svg
      width="1920"
      height="1080"
      viewBox="0 0 1920 1080"
      style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
    >
      <defs>
        <filter id="df-mg-blur" x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation="11" />
        </filter>
        <radialGradient id="df-mg-vig" cx="50%" cy="50%" r="68%">
          <stop offset="40%" stopColor="#05080F" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#030509" stopOpacity="0.88" />
        </radialGradient>
      </defs>
      <g filter="url(#df-mg-blur)">
        <rect x="-40" y="-40" width="2000" height="1160" fill="#070C15" />
        <rect x="-40" y="420" width="2000" height="700" fill="#0E1726" />
        <circle cx="1520" cy="180" r="95" fill="#FEF3C7" opacity="0.14" />
        {[90, 290, 520, 790, 1140, 1410, 1680, 1860].map((tx, i) => (
          <path
            key={i}
            d={`M ${tx} 1120 Q ${tx + (i % 2 ? 14 : -14)} 520, ${tx + 6} -40 L ${tx + 54 + (i % 3) * 18} -40 Q ${tx + 62} 520, ${tx + 72} 1120 Z`}
            fill="#04070D"
            opacity={i % 2 === 0 ? 0.85 : 0.55}
          />
        ))}
        <ellipse cx="520" cy="820" rx="680" ry="120" fill="#94A3B8" opacity="0.12" />
        <ellipse cx="1420" cy="840" rx="680" ry="120" fill="#94A3B8" opacity="0.1" />
        {warmRight > 0 ? (
          <circle cx="1440" cy="540" r={460} fill="#F59E0B" opacity={0.28 * warmRight} />
        ) : null}
      </g>
      <rect x="0" y="0" width="1920" height="1080" fill="url(#df-mg-vig)" />
    </svg>
  );

  if (preset === 'dark_forest_matrix') {
    const cells = [
      { title: 'SILENCIO + SILENCIO', res: 'Soledad eterna', lit: false, glow: 'rgba(15,23,42,0.72)', border: 'rgba(148,163,184,0.28)', text: '#CBD5E1' },
      { title: 'SILENCIO + LUZ', res: 'Ves sin arriesgar', lit: false, glow: 'rgba(15,23,42,0.72)', border: 'rgba(148,163,184,0.28)', text: '#94A3B8' },
      { title: 'LUZ + MIEDO', res: 'Vulnerabilidad real', lit: true, glow: 'rgba(124,45,18,0.52)', border: 'rgba(251,146,60,0.45)', text: '#FED7AA' },
      { title: 'LUZ + RESPUESTA', res: 'Fin del bosque oscuro', lit: true, glow: 'rgba(180,83,9,0.58)', border: 'rgba(253,230,138,0.75)', text: '#FEF3C7' },
    ];
    return (
      <AbsoluteFill style={{ backgroundColor: '#070B13', justifyContent: 'center', alignItems: 'center', padding: '96px 120px' }}>
        <DarkForestBlurredBg warmRight={0.65} />
        <Audio src={staticFile('sfx/pop.wav')} volume={0.3} />
        <div
          style={{
            position: 'relative',
            fontFamily: FONTS.serifDisplay,
            fontSize: 64,
            fontWeight: 700,
            color: '#FAF6EE',
            marginBottom: 42,
            textShadow: '0 6px 24px rgba(0,0,0,0.85)',
          }}
        >
          {accentText || 'La paradoja del Bosque Oscuro'}
        </div>
        <div style={{ position: 'relative', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28, width: '100%', maxWidth: 1480 }}>
          {cells.map((c, i) => {
            const p = spring({ frame: Math.max(0, frame - i * 8), fps, config: { damping: 14, stiffness: 170 } });
            return (
              <div
                key={i}
                style={{
                  backgroundColor: c.glow,
                  border: `2px solid ${c.border}`,
                  padding: '34px 40px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  transform: `scale(${0.9 + p * 0.1})`,
                  opacity: p,
                }}
              >
                <div>
                  <div style={{ fontFamily: FONTS.subtitle, fontSize: 28, fontWeight: 700, letterSpacing: '0.1em', color: '#FDE68A' }}>
                    {c.title}
                  </div>
                  <div style={{ fontFamily: FONTS.serifDisplay, fontSize: 48, fontWeight: 700, color: c.text, marginTop: 12 }}>
                    {c.res}
                  </div>
                </div>
                <svg width="74" height="92" viewBox="-40 -10 80 86" style={{ flexShrink: 0, opacity: 0.9, overflow: 'visible' }}>
                  <DarkForestLantern lit={c.lit} frame={frame} scale={1.05} />
                </svg>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    );
  }

  if (preset === 'silence_vs_trust_curve') {
    // Trazado vivo de la curva cúbica en tiempo real (0 -> 1 en ~55 frames)
    const rawT = Math.min(1, frame / 54);
    const u = 1 - Math.pow(1 - rawT, 2.2);
    // Puntos de la curva cúbica M 160 440 C 520 434, 880 338, 1340 132
    const p0 = { x: 160, y: 440 };
    const p1 = { x: 520, y: 434 };
    const p2 = { x: 880, y: 338 };
    const p3 = { x: 1340, y: 132 };
    const inv = 1 - u;
    const tipX = inv * inv * inv * p0.x + 3 * inv * inv * u * p1.x + 3 * inv * u * u * p2.x + u * u * u * p3.x;
    const tipY = inv * inv * inv * p0.y + 3 * inv * inv * u * p1.y + 3 * inv * u * u * p2.y + u * u * u * p3.y;
    const labelFade = spring({ frame: Math.max(0, frame - 34), fps, config: { damping: 16, stiffness: 120 } });

    return (
      <AbsoluteFill style={{ backgroundColor: '#070B13', justifyContent: 'center', alignItems: 'center', padding: '92px 110px' }}>
        <DarkForestBlurredBg warmRight={0.4 * u} />
        <Audio src={staticFile('sfx/swoosh_soft.wav')} volume={0.28} />
        <div
          style={{
            position: 'relative',
            fontFamily: FONTS.serifDisplay,
            fontSize: 64,
            fontWeight: 700,
            color: '#FAF6EE',
            marginBottom: 24,
            textShadow: '0 6px 26px rgba(0,0,0,0.85)',
          }}
        >
          {accentText || 'Silencio vs Soledad'}
        </div>
        <svg width="1540" height="590" viewBox="0 0 1540 590" style={{ position: 'relative', overflow: 'visible' }}>
          <defs>
            <linearGradient id="df-amber-area" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.0" />
            </linearGradient>
            <clipPath id="df-curve-reveal">
              <rect x="160" y="0" width={Math.max(0, tipX - 160)} height="500" />
            </clipPath>
          </defs>

          {/* Ejes limpios */}
          <line x1="160" y1="490" x2="1380" y2="490" stroke="#64748B" strokeWidth="4" opacity="0.7" />
          <line x1="160" y1="68" x2="160" y2="490" stroke="#64748B" strokeWidth="4" opacity="0.7" />

          {/* Relleno degradado ámbar suave bajo la curva revelándose con la punta */}
          <path
            d="M 160 440 C 520 434, 880 338, 1340 132 L 1340 490 L 160 490 Z"
            fill="url(#df-amber-area)"
            clipPath="url(#df-curve-reveal)"
          />

          {/* Línea de Seguridad aparente (plana, sin colisión con texto) */}
          <path
            d="M 160 378 L 1340 378"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="4.5"
            strokeDasharray="14 12"
            opacity="0.78"
          />
          <text
            x="1336"
            y="422"
            textAnchor="end"
            fontFamily={FONTS.subtitle}
            fontSize="30"
            fontWeight="700"
            fill="#7DD3FC"
          >
            SEGURIDAD APARENTE
          </text>

          {/* Curva dorada viva (stroke-dashoffset) */}
          <path
            d="M 160 440 C 520 434, 880 338, 1340 132"
            fill="none"
            stroke="#F59E0B"
            strokeWidth="9"
            strokeLinecap="round"
            pathLength="1000"
            strokeDasharray="1000"
            strokeDashoffset={(1000 * (1 - u)).toFixed(1)}
          />

          {/* Punto focal / chispa luminosa en la punta activa */}
          <circle cx={tipX.toFixed(1)} cy={tipY.toFixed(1)} r="30" fill="#F59E0B" opacity="0.28" />
          <circle cx={tipX.toFixed(1)} cy={tipY.toFixed(1)} r="15" fill="#FBBF24" opacity="0.65" />
          <circle cx={tipX.toFixed(1)} cy={tipY.toFixed(1)} r="7.5" fill="#FEF9C3" />

          {/* Etiqueta Soledad acumulada con margen limpio POR ENCIMA del punto final (CERO colisión) */}
          <text
            x="1340"
            y="84"
            textAnchor="end"
            fontFamily={FONTS.serifDisplay}
            fontSize="38"
            fontWeight="700"
            fill="#FDE68A"
            opacity={labelFade}
          >
            Soledad acumulada
          </text>

          {/* 3 hitos legibles en móvil (>= 32px) */}
          <text x="190" y="546" fontFamily={FONTS.subtitle} fontSize="34" fontWeight="700" fill="#CBD5E1">
            Hora 1
          </text>
          <text x="740" y="546" textAnchor="middle" fontFamily={FONTS.subtitle} fontSize="34" fontWeight="700" fill="#FDE68A">
            Meses
          </text>
          <text x="1330" y="546" textAnchor="end" fontFamily={FONTS.subtitle} fontSize="34" fontWeight="700" fill="#FB923C">
            Años
          </text>
        </svg>
      </AbsoluteFill>
    );
  }

  if (preset === 'armor_cost_split') {
    // Reveal cinematográfico en 2 tiempos:
    // Tiempo 1 (frame 0+): mitad izquierda ("FAROL APAGADO" / "Intacto, pero vacío")
    // Tiempo 2 (frame 40+ ~1.35s): se desliza/revela la mitad derecha ("FAROL ENCENDIDO" / "Visible, pero libre")
    const leftIn = spring({ frame, fps, config: { damping: 16, stiffness: 120 } });
    const rightIn = spring({ frame: Math.max(0, frame - 40), fps, config: { damping: 16, stiffness: 115 } });
    const bob = Math.sin(frame * 0.08) * 8;

    return (
      <AbsoluteFill style={{ backgroundColor: '#060A12', overflow: 'hidden' }}>
        <DarkForestBlurredBg warmRight={rightIn} />
        <Audio src={staticFile('sfx/whoosh.wav')} volume={0.28} />

        {/* MITAD IZQUIERDA: FAROL APAGADO (azul noche profundo + farol apagado ilustrado) */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            bottom: 0,
            width: '50%',
            padding: '108px 84px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            background:
              'linear-gradient(180deg, rgba(8,14,26,0.72) 0%, rgba(10,18,34,0.48) 50%, rgba(6,10,18,0.82) 100%)',
            opacity: leftIn,
            transform: `translateY(${(1 - leftIn) * 20}px)`,
          }}
        >
          <div
            style={{
              fontFamily: FONTS.subtitle,
              fontSize: 28,
              fontWeight: 800,
              letterSpacing: '0.18em',
              color: '#94A3B8',
            }}
          >
            FAROL APAGADO
          </div>

          {/* Elemento visual dominante (regla 75/25): farol apagado frío en grande */}
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', margin: '-12px 0' }}>
            <svg width="260" height="270" viewBox="-70 -20 140 130" style={{ transform: `translateY(${bob.toFixed(1)}px)` }}>
              <circle cx="0" cy="38" r="56" fill="#1E293B" opacity="0.35" />
              <DarkForestLantern lit={false} frame={frame} scale={1.75} />
            </svg>
          </div>

          <div
            style={{
              fontFamily: FONTS.serifDisplay,
              fontSize: 72,
              fontWeight: 800,
              color: '#E2E8F0',
              lineHeight: 1.04,
              letterSpacing: '-0.02em',
              textShadow: '0 6px 26px rgba(0,0,0,0.85)',
            }}
          >
            Intacto,<br />pero vacío
          </div>
        </div>

        {/* MITAD DERECHA: FAROL ENCENDIDO (entra en 2do tiempo con resplandor ámbar real del bosque) */}
        <div
          style={{
            position: 'absolute',
            right: 0,
            top: 0,
            bottom: 0,
            width: '50%',
            padding: '108px 84px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            background:
              'radial-gradient(circle at 50% 48%, rgba(245,158,11,0.34) 0%, rgba(120,53,15,0.42) 48%, rgba(12,10,14,0.84) 100%)',
            opacity: rightIn,
            transform: `translateX(${(1 - rightIn) * 64}px)`,
          }}
        >
          <div
            style={{
              fontFamily: FONTS.subtitle,
              fontSize: 28,
              fontWeight: 800,
              letterSpacing: '0.18em',
              color: '#FDE68A',
            }}
          >
            FAROL ENCENDIDO
          </div>

          {/* Elemento visual dominante: farol encendido irradiando calor */}
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', margin: '-12px 0' }}>
            <svg width="320" height="290" viewBox="-110 -25 220 155" style={{ transform: `translateY(${(-bob).toFixed(1)}px)`, overflow: 'visible' }}>
              <DarkForestLantern lit={true} frame={frame} scale={1.75} />
            </svg>
          </div>

          <div
            style={{
              fontFamily: FONTS.serifDisplay,
              fontSize: 72,
              fontWeight: 800,
              color: '#FEF3C7',
              lineHeight: 1.04,
              letterSpacing: '-0.02em',
              textShadow: '0 6px 26px rgba(0,0,0,0.85)',
            }}
          >
            Visible,<br />pero libre
          </div>
        </div>

        {/* Línea divisoria luminosa sutil que nace con la segunda mitad */}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: 96,
            bottom: 96,
            width: 3,
            backgroundColor: '#FDE68A',
            boxShadow: '0 0 22px rgba(251,191,36,0.75)',
            opacity: rightIn * 0.85,
            transform: `scaleY(${rightIn})`,
            transformOrigin: 'center center',
          }}
        />
      </AbsoluteFill>
    );
  }

  if (preset === 'dark_forest_chapter_card') {
    const enter = spring({ frame, fps, config: { damping: 16, stiffness: 120 } });
    return (
      <AbsoluteFill style={{ backgroundColor: '#070B13', justifyContent: 'center', alignItems: 'center', padding: '100px 140px' }}>
        <DarkForestBlurredBg warmRight={0.25} />
        <Audio src={staticFile('sfx/bell_phase.wav')} volume={0.32} />
        <svg width="90" height="106" viewBox="-45 -12 90 96" style={{ position: 'relative', marginBottom: 18, opacity: enter }}>
          <DarkForestLantern lit={true} frame={frame} scale={1.1} />
        </svg>
        <div
          style={{
            position: 'relative',
            fontFamily: FONTS.serifDisplay,
            fontSize: 88,
            fontWeight: 700,
            color: '#FAF6EE',
            textAlign: 'center',
            lineHeight: 1.06,
            letterSpacing: '-0.02em',
            textShadow: '0 6px 28px rgba(0,0,0,0.85)',
            opacity: enter,
            transform: `translateY(${(1 - enter) * 24}px)`,
          }}
        >
          {accentText || 'La Regla del Bosque'}
        </div>
        <div style={{ position: 'relative', width: 130, height: 4, backgroundColor: '#F59E0B', marginTop: 32, transform: `scaleX(${enter})` }} />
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
