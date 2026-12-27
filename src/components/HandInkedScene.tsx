import React from 'react';
import {
  AbsoluteFill,
  OffthreadVideo,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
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
  | 'phone_scroll'
  | 'truth_bubble'
  | 'lie_detector'
  | 'contract_doc'
  | 'tv_mic'
  | 'chat_phone'
  | 'mouth_tape'
  | 'stock_chart'
  | 'broken_router'
  | 'card_declined'
  | 'paper_map';

export type SceneFraming = 'full' | 'closeup' | 'object_only';

export type HandInkedBgVariant = 'mixed_media' | 'parallax_25d' | 'comic_burst';

interface HandInkedSceneProps {
  action: CharacterAction;
  isTalking?: boolean;
  outfitColor?: string;
  flipX?: boolean;
  prop: PropPreset;
  framing?: SceneFraming;
  bgVariant?: HandInkedBgVariant;
  brollBg?: string;
  phaseColor?: string;
  comicColor?: string;
  accentText?: string;
  inkColor: string;
  accentColor: string;
}

const INK = '#18181B';

const STICKER_FILTER =
  'drop-shadow(4px 0 0 #FFFFFF) drop-shadow(-4px 0 0 #FFFFFF) drop-shadow(0 4px 0 #FFFFFF) drop-shadow(0 -4px 0 #FFFFFF) drop-shadow(0 14px 26px rgba(0,0,0,0.48))';

const DrawnProp: React.FC<{ prop: PropPreset; accentColor: string; frame: number; fps: number; big?: boolean }> = ({
  prop,
  accentColor,
  frame,
  fps,
  big = false,
}) => {
  const floatY = Math.sin(frame * 0.14) * 14;
  const enter = spring({ frame, fps, config: { damping: 14, stiffness: 170 } });
  const scaleFactor = big ? 1.28 : 1;
  const stroke = {
    stroke: INK,
    strokeWidth: 4,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };

  if (prop === 'broken_router') {
    const blink = Math.floor(frame / 9) % 2 === 0;
    return (
      <svg width={480 * scaleFactor} height={420 * scaleFactor} viewBox="0 0 480 420" style={{ transform: `translateY(${floatY * 0.3}px)` }}>
        {/* Antenas */}
        <line x1="130" y1="240" x2="105" y2="115" stroke={INK} strokeWidth="14" strokeLinecap="round" />
        <line x1="350" y1="240" x2="375" y2="115" stroke={INK} strokeWidth="14" strokeLinecap="round" />
        {/* Señal Wi-Fi tachada */}
        <g transform="translate(240 135)">
          <path d="M -70 -10 Q 0 -75 70 -10" fill="none" stroke="#52525B" strokeWidth="12" strokeLinecap="round" />
          <path d="M -42 18 Q 0 -22 42 18" fill="none" stroke="#52525B" strokeWidth="12" strokeLinecap="round" />
          <circle cx="0" cy="40" r="10" fill="#52525B" />
          <line x1="-64" y1="-48" x2="64" y2="54" stroke="#DC2626" strokeWidth="14" strokeLinecap="round" />
        </g>
        {/* Cuerpo del router */}
        <rect x="65" y="240" width="350" height="105" rx="14" fill="#18181B" transform="translate(10 10)" />
        <rect x="65" y="240" width="350" height="105" rx="14" fill="#27272A" {...stroke} strokeWidth={7} />
        <rect x="69" y="295" width="342" height="46" rx="10" fill="#18181B" />
        <circle cx="120" cy="292" r="12" fill={blink ? '#EF4444' : '#7F1D1D'} />
        <circle cx="160" cy="292" r="12" fill="#3F3F46" />
        <circle cx="200" cy="292" r="12" fill="#3F3F46" />
        <text x="380" y="302" textAnchor="end" fill="#FACC15" fontSize="26" fontWeight="800" fontFamily={FONTS.display}>
          SIN SEÑAL
        </text>
      </svg>
    );
  }

  if (prop === 'card_declined') {
    const shake = Math.sin(frame * 0.6) * 3;
    return (
      <svg width={460 * scaleFactor} height={440 * scaleFactor} viewBox="0 0 460 440" style={{ transform: `translateX(${shake}px)` }}>
        {/* Datáfono / terminal */}
        <rect x="125" y="55" width="210" height="330" rx="22" fill="#18181B" transform="translate(12 12)" />
        <rect x="125" y="55" width="210" height="330" rx="22" fill="#3F3F46" {...stroke} strokeWidth={7} />
        {/* Pantalla roja de error */}
        <rect x="150" y="85" width="160" height="130" rx="10" fill="#991B1B" {...stroke} strokeWidth={5} />
        <text x="230" y="138" textAnchor="middle" fill="#FACC15" fontSize="26" fontWeight="800" fontFamily={FONTS.display}>
          OFFLINE
        </text>
        <text x="230" y="178" textAnchor="middle" fill="#FFFDF8" fontSize="20" fontWeight="800" fontFamily={FONTS.subtitle}>
          RECHAZADA
        </text>
        {/* Teclas */}
        {[0, 1, 2].map((r) =>
          [0, 1, 2].map((c) => (
            <rect
              key={`${r}-${c}`}
              x={158 + c * 52}
              y={242 + r * 38}
              width="38"
              height="26"
              rx="5"
              fill={r === 2 && c === 0 ? '#DC2626' : '#E4E4E7'}
              {...stroke}
              strokeWidth={3}
            />
          ))
        )}
      </svg>
    );
  }

  if (prop === 'paper_map') {
    const draw = spring({ frame, fps, config: { damping: 18, stiffness: 95 } });
    return (
      <svg width={480 * scaleFactor} height={420 * scaleFactor} viewBox="0 0 480 420" style={{ transform: `rotate(${-2 + Math.sin(frame * 0.08) * 1.2}deg)` }}>
        {/* Mapa plegado en 3 paneles (cel-shading) */}
        <polygon points="45,95 170,65 170,335 45,365" fill="#FEF3C7" {...stroke} strokeWidth={6} />
        <polygon points="170,65 310,95 310,365 170,335" fill="#FDE68A" {...stroke} strokeWidth={6} />
        <polygon points="310,95 435,65 435,335 310,365" fill="#FEF3C7" {...stroke} strokeWidth={6} />
        {/* Río / zonas verdes */}
        <path d="M 85 280 Q 170 210 245 250 T 395 180" fill="none" stroke="#38BDF8" strokeWidth="14" strokeLinecap="round" opacity="0.7" />
        {/* Ruta punteada animada */}
        <path
          d="M 95 155 Q 165 190 210 150 T 365 265"
          fill="none"
          stroke={accentColor}
          strokeWidth="9"
          strokeDasharray="380"
          strokeDashoffset={380 * (1 - draw)}
          strokeLinecap="round"
        />
        <circle cx="95" cy="155" r="14" fill="#22C55E" {...stroke} strokeWidth={4} />
        <circle cx="365" cy="265" r="16" fill={accentColor} {...stroke} strokeWidth={4} />
        <text x="240" y="398" textAnchor="middle" fill={INK} fontSize="34" fontWeight="800" fontFamily={FONTS.display}>
          MAPA DE PAPEL
        </text>
      </svg>
    );
  }

  if (prop === 'chat_phone') {
    return (
      <svg width={460 * scaleFactor} height={440 * scaleFactor} viewBox="0 0 460 440" style={{ transform: `translateY(${floatY * 0.4}px) scale(${0.88 + enter * 0.12})` }}>
        <rect x="135" y="34" width="190" height="360" rx="22" fill="#18181B" transform="translate(12 12)" />
        <rect x="135" y="34" width="190" height="360" rx="22" fill="#27272A" {...stroke} strokeWidth={7} />
        <rect x="152" y="64" width="156" height="292" rx="10" fill="#F0FDF4" {...stroke} strokeWidth={4} />
        <rect x="166" y="96" width="128" height="58" rx="10" fill="#DCFCE7" {...stroke} strokeWidth={4} />
        <text x="230" y="131" textAnchor="middle" fill={INK} fontSize="18" fontWeight="800" fontFamily={FONTS.display}>
          ¿Vienes hoy?
        </text>
        <rect x="162" y="176" width="136" height="72" rx="10" fill={accentColor} {...stroke} strokeWidth={4} />
        <text x="230" y="207" textAnchor="middle" fill="#FFFDF8" fontSize="15" fontWeight="800" fontFamily={FONTS.display}>
          No tenía ganas
        </text>
        <text x="230" y="232" textAnchor="middle" fill="#FDE68A" fontSize="14" fontWeight="800" fontFamily={FONTS.subtitle}>
          VISTO 09:01 ✓✓
        </text>
        <circle cx="230" cy="374" r="10" fill="#A1A1AA" />
      </svg>
    );
  }

  if (prop === 'mouth_tape') {
    const shake = Math.sin(frame * 0.25) * 2;
    return (
      <svg width={460 * scaleFactor} height={440 * scaleFactor} viewBox="0 0 460 440" style={{ transform: `translateX(${shake}px)` }}>
        <circle cx="230" cy="210" r="146" fill="#FDE6CF" {...stroke} strokeWidth={8} />
        <path d="M 88 210 A 146 146 0 0 0 218 355 Q 150 280 144 170 Z" fill="#F3C59A" />
        <circle cx="176" cy="158" r="16" fill="#FFFDF8" {...stroke} strokeWidth={5} />
        <circle cx="176" cy="158" r="6" fill={INK} />
        <circle cx="284" cy="158" r="16" fill="#FFFDF8" {...stroke} strokeWidth={5} />
        <circle cx="284" cy="158" r="6" fill={INK} />
        {/* Dos tiras de cinta adhesiva cruzadas en X */}
        <g transform="translate(230 250)">
          <rect x="-118" y="-26" width="236" height="52" fill="#E7E5E4" {...stroke} strokeWidth={6} transform="rotate(-14)" />
          <rect x="-118" y="-26" width="236" height="52" fill="#D6D3D1" {...stroke} strokeWidth={6} transform="rotate(14)" />
        </g>
        <text x="230" y="405" textAnchor="middle" fill={accentColor} fontSize="42" fontWeight="800" fontFamily={FONTS.display}>
          SILENCIO
        </text>
      </svg>
    );
  }

  if (prop === 'stock_chart') {
    const draw = spring({ frame, fps, config: { damping: 18, stiffness: 100 } });
    return (
      <svg width={480 * scaleFactor} height={420 * scaleFactor} viewBox="0 0 480 420">
        <rect x="40" y="55" width="400" height="310" fill="#18181B" {...stroke} strokeWidth={7} />
        <line x1="75" y1="320" x2="405" y2="320" stroke="#71717A" strokeWidth="4" />
        <line x1="75" y1="90" x2="75" y2="320" stroke="#71717A" strokeWidth="4" />
        <path
          d="M 80 120 L 160 112 L 210 155 L 255 130 L 315 245 L 360 220 L 400 308"
          fill="none"
          stroke="#EF4444"
          strokeWidth="12"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="460"
          strokeDashoffset={460 * (1 - draw)}
        />
        <circle cx="400" cy="308" r="14" fill="#EF4444" opacity={draw} />
        <text x="240" y="102" textAnchor="middle" fill="#FACC15" fontSize="34" fontWeight="800" fontFamily={FONTS.display}>
          -42% EN VIVO
        </text>
      </svg>
    );
  }

  if (prop === 'truth_bubble') {
    return (
      <svg width={480 * scaleFactor} height={420 * scaleFactor} viewBox="0 0 480 420" style={{ transform: `translateY(${floatY * 0.5}px) scale(${0.86 + enter * 0.14})` }}>
        <path
          d="M 55 75 Q 55 45 95 45 H 385 Q 425 45 425 75 V 255 Q 425 285 385 285 H 185 L 115 355 L 125 285 H 95 Q 55 285 55 255 Z"
          fill="#FFFDF8"
          {...stroke}
          strokeWidth={7}
        />
        <path d="M 60 250 V 255 Q 60 280 95 280 H 385 Q 420 280 420 255 V 225 H 60 Z" fill="#E7E5E4" />
        <text x="240" y="152" textAnchor="middle" fill={accentColor} fontSize="56" fontWeight="800" fontFamily={FONTS.display}>
          100%
        </text>
        <text x="240" y="218" textAnchor="middle" fill={INK} fontSize="48" fontWeight="800" fontFamily={FONTS.display}>
          SIN FILTRO
        </text>
      </svg>
    );
  }

  if (prop === 'lie_detector') {
    const needleX = 120 + ((frame * 9) % 240);
    const wavePts = Array.from({ length: 16 }, (_, i) => {
      const x = 90 + i * 20;
      const amp = i % 3 === 0 ? 52 : 20;
      const y = 210 + Math.sin(frame * 0.45 + i * 1.1) * amp;
      return `${x},${y.toFixed(1)}`;
    }).join(' ');
    return (
      <svg width={480 * scaleFactor} height={420 * scaleFactor} viewBox="0 0 480 420">
        <rect x="45" y="70" width="390" height="280" fill="#27272A" {...stroke} strokeWidth={7} />
        <rect x="75" y="105" width="330" height="200" fill="#FAF6EE" {...stroke} strokeWidth={5} />
        <polyline points={wavePts} fill="none" stroke={accentColor} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        <line x1={needleX} y1="105" x2={needleX} y2="305" stroke="#0F766E" strokeWidth="4" strokeDasharray="8 6" />
        <circle cx="95" cy="328" r="10" fill="#EF4444" />
        <circle cx="128" cy="328" r="10" fill="#22C55E" />
        <text x="392" y="336" textAnchor="end" fill="#FACC15" fontSize="28" fontWeight="800" fontFamily={FONTS.display}>
          POLÍGRAFO
        </text>
      </svg>
    );
  }

  if (prop === 'contract_doc') {
    const stampPop = spring({ frame: Math.max(0, frame - 12), fps, config: { damping: 10, stiffness: 280 } });
    return (
      <svg width={460 * scaleFactor} height={440 * scaleFactor} viewBox="0 0 460 440" style={{ transform: `rotate(${-3 + Math.sin(frame * 0.08) * 1.5}deg)` }}>
        <rect x="85" y="45" width="290" height="350" fill="#18181B" transform="translate(14 14)" />
        <rect x="85" y="45" width="290" height="350" fill="#FFFDF8" {...stroke} strokeWidth={6} />
        <rect x="118" y="88" width="180" height="20" fill={INK} />
        <rect x="118" y="138" width="224" height="12" fill="#A1A1AA" />
        <rect x="118" y="168" width="202" height="12" fill="#A1A1AA" />
        <rect x="118" y="198" width="218" height="12" fill="#A1A1AA" />
        <rect x="118" y="228" width="160" height="12" fill="#A1A1AA" />
        <g transform={`translate(230 300) scale(${1.5 - stampPop * 0.5}) rotate(-12)`} opacity={stampPop}>
          <rect x="-105" y="-32" width="210" height="64" fill="none" stroke="#DC2626" strokeWidth="7" />
          <text x="0" y="12" textAnchor="middle" fill="#DC2626" fontSize="34" fontWeight="800" fontFamily={FONTS.display}>
            ANULADO
          </text>
        </g>
      </svg>
    );
  }

  if (prop === 'tv_mic') {
    const pulse = 1 + Math.sin(frame * 0.35) * 0.08;
    return (
      <svg width={460 * scaleFactor} height={440 * scaleFactor} viewBox="0 0 460 440">
        <g transform={`translate(230 220) rotate(-18)`}>
          <rect x="-26" y="15" width="52" height="150" fill="#27272A" {...stroke} strokeWidth={6} />
          <rect x="-56" y="45" width="112" height="58" fill="#B91C1C" {...stroke} strokeWidth={5} />
          <text x="0" y="83" textAnchor="middle" fill="#FFFDF8" fontSize="28" fontWeight="800" fontFamily={FONTS.display}>
            VIVO
          </text>
          <circle cx="0" cy="-42" r={56 * pulse} fill="#52525B" {...stroke} strokeWidth={6} />
          <path d="M -38 -42 H 38 M -32 -66 H 32 M -32 -18 H 32" stroke="#18181B" strokeWidth="4" />
        </g>
        <circle cx="345" cy="95" r="18" fill="#EF4444" opacity={Math.floor(frame / 10) % 2 === 0 ? 1 : 0.25} />
      </svg>
    );
  }

  if (prop === 'floating_coffee') {
    return (
      <svg width={460 * scaleFactor} height={440 * scaleFactor} viewBox="0 0 460 440">
        <g transform={`translate(230 ${145 + floatY}) scale(${enter})`}>
          <circle cx="0" cy="0" r="68" fill="#6F4E37" {...stroke} />
          <path d="M -64 -10 A 68 68 0 0 0 36 58 Q -22 36 -42 -26 Z" fill="#4E342E" />
        </g>
        <g transform={`translate(220 ${305 - floatY * 0.6}) rotate(-18)`}>
          <path d="M -68 -50 L 68 -50 L 58 62 L -58 62 Z" fill="#FAF6EE" {...stroke} />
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
        <line x1="230" y1="220" x2="230" y2="122" stroke={INK} strokeWidth="14" strokeLinecap="round" />
        <line x1="230" y1="220" x2="230" y2="100" stroke={accentColor} strokeWidth="8" strokeLinecap="round" transform={`rotate(${tickRot} 230 220)`} />
        <circle cx="230" cy="220" r="14" fill={accentColor} {...stroke} />
      </svg>
    );
  }

  if (prop === 'megaphone_alert') {
    const wave = 1 + Math.sin(frame * 0.35) * 0.14;
    const tilt = -10 + Math.sin(frame * 0.25) * 4;
    return (
      <svg width={480 * scaleFactor} height={420 * scaleFactor} viewBox="0 0 480 420" style={{ transform: `rotate(${tilt}deg) scale(${0.9 + enter * 0.1})` }}>
        {/* Ondas de sonido animadas */}
        <g transform={`translate(348 188) scale(${wave})`}>
          <path d="M 10 -48 Q 48 0 10 48" fill="none" stroke={accentColor} strokeWidth="11" strokeLinecap="round" />
          <path d="M 38 -82 Q 92 0 38 82" fill="none" stroke="#FACC15" strokeWidth="11" strokeLinecap="round" />
        </g>
        {/* Mango del megáfono */}
        <path d="M 145 250 L 122 355 L 172 365 L 195 262 Z" fill="#27272A" {...stroke} strokeWidth={7} />
        {/* Cuerpo cónico (2 tonos cel-shading) */}
        <polygon points="95,180 325,85 325,295 95,245" fill={accentColor} {...stroke} strokeWidth={7} />
        <polygon points="95,222 325,220 325,295 95,245" fill="#9A3412" />
        <polygon points="95,180 325,85 325,295 95,245" fill="none" {...stroke} strokeWidth={7} />
        {/* Boca del megáfono */}
        <ellipse cx="325" cy="190" rx="28" ry="105" fill="#FAF6EE" {...stroke} strokeWidth={7} />
        <ellipse cx="322" cy="190" rx="14" ry="70" fill="#18181B" />
        {/* Tapa trasera */}
        <rect x="64" y="176" width="38" height="72" rx="10" fill="#27272A" {...stroke} strokeWidth={6} />
      </svg>
    );
  }

  if (prop === 'seatbelt_chair') {
    const bounce = Math.sin(frame * 0.16) * 6;
    const strapTight = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14, stiffness: 200 } });
    return (
      <svg width={460 * scaleFactor} height={440 * scaleFactor} viewBox="0 0 460 440" style={{ transform: `translateY(${bounce * 0.4}px)` }}>
        {/* Base giratoria y ruedas */}
        <line x1="230" y1="315" x2="230" y2="375" stroke={INK} strokeWidth="14" strokeLinecap="round" />
        <line x1="145" y1="382" x2="315" y2="382" stroke={INK} strokeWidth="12" strokeLinecap="round" />
        <circle cx="150" cy="396" r="14" fill="#3F3F46" {...stroke} strokeWidth={5} />
        <circle cx="230" cy="396" r="14" fill="#3F3F46" {...stroke} strokeWidth={5} />
        <circle cx="310" cy="396" r="14" fill="#3F3F46" {...stroke} strokeWidth={5} />
        {/* Respaldo (2 tonos cel-shading) */}
        <rect x="132" y="68" width="196" height="200" rx="26" fill="#1D4ED8" {...stroke} strokeWidth={7} />
        <rect x="132" y="68" width="142" height="200" rx="26" fill="#2563EB" />
        <rect x="132" y="68" width="196" height="200" rx="26" fill="none" {...stroke} strokeWidth={7} />
        {/* Asiento */}
        <rect x="112" y="258" width="236" height="58" rx="18" fill="#1E3A8A" {...stroke} strokeWidth={7} />
        {/* Cinturón de seguridad de 3 puntos */}
        <g opacity={0.4 + strapTight * 0.6}>
          <path d="M 142 92 L 318 278" stroke="#FACC15" strokeWidth="26" strokeLinecap="round" />
          <path d="M 142 92 L 318 278" stroke={INK} strokeWidth="4" strokeLinecap="round" fill="none" strokeDasharray="10 10" />
          <path d="M 318 92 L 142 278" stroke="#FACC15" strokeWidth="26" strokeLinecap="round" />
          <rect x="200" y="160" width="60" height="52" rx="8" fill="#DC2626" {...stroke} strokeWidth={6} />
          <rect x="218" y="176" width="24" height="20" rx="4" fill="#FAF6EE" />
        </g>
        <text x="230" y="428" textAnchor="middle" fill={INK} fontSize="28" fontWeight="800" fontFamily={FONTS.display}>
          3 PUNTOS
        </text>
      </svg>
    );
  }

  if (prop === 'basketball_zero_g') {
    const floatBall = Math.sin(frame * 0.14) * 28;
    const rotBall = frame * 1.4;
    return (
      <svg width={460 * scaleFactor} height={440 * scaleFactor} viewBox="0 0 460 440">
        {/* Tablero */}
        <rect x="255" y="48" width="160" height="128" rx="8" fill="#FAF6EE" {...stroke} strokeWidth={7} />
        <rect x="295" y="96" width="80" height="58" fill="none" stroke="#DC2626" strokeWidth="6" />
        {/* Aro y red */}
        <rect x="198" y="160" width="110" height="14" rx="6" fill="#EA580C" {...stroke} strokeWidth={5} />
        <path d="M 206 174 L 222 252 L 284 252 L 300 174" fill="none" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
        <path d="M 228 174 L 242 252 M 266 174 L 258 252 M 212 212 L 294 212" stroke={INK} strokeWidth="4" />
        {/* Estela punteada flotante */}
        <path d="M 92 340 Q 112 220 148 165" fill="none" stroke={accentColor} strokeWidth="8" strokeDasharray="14 14" strokeLinecap="round" />
        {/* Balón de baloncesto (2 tonos cel-shading) */}
        <g transform={`translate(148 ${196 + floatBall}) rotate(${rotBall})`}>
          <circle cx="0" cy="0" r="62" fill="#EA580C" {...stroke} strokeWidth={7} />
          <path d="M -58 10 A 62 62 0 0 0 50 38 Q -12 36 -38 -42 Z" fill="#C2410C" />
          <circle cx="0" cy="0" r="62" fill="none" {...stroke} strokeWidth={7} />
          <line x1="-62" y1="0" x2="62" y2="0" stroke={INK} strokeWidth="5" />
          <line x1="0" y1="-62" x2="0" y2="62" stroke={INK} strokeWidth="5" />
          <path d="M -42 -42 Q -8 0 -42 42 M 42 -42 Q 8 0 42 42" fill="none" stroke={INK} strokeWidth="5" />
        </g>
      </svg>
    );
  }

  if (prop === 'falling_vase') {
    const drop = Math.sin(frame * 0.2) * 22;
    const tilt = 16 + Math.sin(frame * 0.24) * 8;
    return (
      <svg width={460 * scaleFactor} height={440 * scaleFactor} viewBox="0 0 460 440">
        {/* Líneas de caída */}
        {[120, 175, 295, 345].map((lx, i) => (
          <line
            key={i}
            x1={lx}
            y1={64 + ((frame * 6 + i * 35) % 85)}
            x2={lx}
            y2={132 + ((frame * 6 + i * 35) % 85)}
            stroke={accentColor}
            strokeWidth="8"
            strokeLinecap="round"
            opacity="0.78"
          />
        ))}
        {/* Florero de cerámica cayendo (2 tonos) */}
        <g transform={`translate(230 ${228 + drop}) rotate(${tilt})`}>
          {/* Hojas */}
          <ellipse cx="-26" cy="-120" rx="18" ry="42" fill="#22C55E" transform="rotate(-24 -26 -120)" {...stroke} strokeWidth={5} />
          <ellipse cx="22" cy="-126" rx="18" ry="44" fill="#16A34A" transform="rotate(20 22 -126)" {...stroke} strokeWidth={5} />
          {/* Cuerpo */}
          <path d="M -44 -76 L 44 -76 L 34 -34 C 82 2, 86 98, 52 134 L -52 134 C -86 98, -82 2, -34 -34 Z" fill="#38BDF8" {...stroke} strokeWidth={7} />
          <path d="M 6 -76 L 44 -76 L 34 -34 C 82 2, 86 98, 52 134 L 4 134 C 36 88, 34 6, 6 -34 Z" fill="#0284C7" />
          <path d="M -44 -76 L 44 -76 L 34 -34 C 82 2, 86 98, 52 134 L -52 134 C -86 98, -82 2, -34 -34 Z" fill="none" {...stroke} strokeWidth={7} />
          {/* Boca */}
          <ellipse cx="0" cy="-76" rx="44" ry="12" fill="#0369A1" {...stroke} strokeWidth={6} />
        </g>
        {/* Suelo con alerta */}
        <line x1="70" y1="392" x2="390" y2="392" stroke={INK} strokeWidth="7" strokeLinecap="round" />
        <text x="230" y="428" textAnchor="middle" fill="#DC2626" fontSize="30" fontWeight="800" fontFamily={FONTS.display}>
          ¡12:00:05!
        </text>
      </svg>
    );
  }

  // globe_spin fallback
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
  bgVariant = 'parallax_25d',
  brollBg,
  phaseColor = '#E0E7FF',
  comicColor = '#D97706',
  accentText,
  inkColor,
  accentColor,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const t = Math.min(1, frame / Math.max(1, durationInFrames));
  const badgePop = spring({ frame: Math.max(0, frame - 6), fps, config: { damping: 12, stiffness: 230 } });

  // Paralaje 2.5D: 3 velocidades distintas de cámara
  const bgShift = (t - 0.5) * -28;
  const midShift = (t - 0.5) * -56;
  const fgScale = 1 + t * 0.06;

  const isLightText = bgVariant === 'mixed_media' || bgVariant === 'comic_burst';
  const headlineColor = isLightText ? '#FFFDF8' : inkColor;
  const headlineShadow = isLightText ? '6px 6px 0 #18181B' : 'none';

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      {/* VARIANTE 1: MIXED-MEDIA (B-roll real con blur(3px) y brillo 85% + sticker blanco) */}
      {bgVariant === 'mixed_media' && (
        <AbsoluteFill style={{ backgroundColor: '#18181B' }}>
          {brollBg ? (
            <OffthreadVideo
              src={staticFile(brollBg)}
              muted
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                filter: 'blur(3px) brightness(0.85) contrast(1.06) saturate(0.92)',
                transform: `scale(${1.04 + t * 0.05})`,
              }}
            />
          ) : null}
          <AbsoluteFill
            style={{
              background: 'linear-gradient(180deg, rgba(15,15,18,0.18) 0%, rgba(15,15,18,0.42) 100%)',
            }}
          />
        </AbsoluteFill>
      )}

      {/* VARIANTE 2: ESCENARIO 2.5D CON PARALAJE (3 capas SVG: pared + luz diagonal, mobiliario, personaje) */}
      {bgVariant === 'parallax_25d' && (
        <>
          {/* Capa 1: Pared con color de la fase + luz diagonal de ventana */}
          <AbsoluteFill style={{ backgroundColor: phaseColor, transform: `translateX(${bgShift}px) scale(1.08)` }}>
            <svg width="1920" height="1080" viewBox="0 0 1920 1080">
              <rect x="0" y="0" width="1920" height="870" fill={phaseColor} />
              {/* Ventana + haz de luz diagonal cálido */}
              <polygon points="180,140 540,140 1280,870 760,870" fill="#FFFDF8" opacity="0.28" />
              <rect x="180" y="140" width="360" height="310" fill="#E0F2FE" stroke={INK} strokeWidth={5} />
              <line x1="360" y1="140" x2="360" y2="450" stroke={INK} strokeWidth={5} />
              <line x1="180" y1="295" x2="540" y2="295" stroke={INK} strokeWidth={5} />
              {/* Zócalo y suelo */}
              <rect x="0" y="870" width="1920" height="210" fill="#D6D3D1" />
              <line x1="0" y1="870" x2="1920" y2="870" stroke={INK} strokeWidth={6} />
            </svg>
          </AbsoluteFill>

          {/* Capa 2: Mobiliario / siluetas editoriales en plano medio */}
          <AbsoluteFill style={{ transform: `translateX(${midShift}px) scale(1.05)`, pointerEvents: 'none' }}>
            <svg width="1920" height="1080" viewBox="0 0 1920 1080">
              <rect x="1180" y="675" width="560" height="34" fill="#A8A29E" stroke={INK} strokeWidth={5} />
              <rect x="1220" y="709" width="26" height="161" fill="#78716C" stroke={INK} strokeWidth={5} />
              <rect x="1675" y="709" width="26" height="161" fill="#78716C" stroke={INK} strokeWidth={5} />
              <rect x="1320" y="595" width="145" height="80" fill="#27272A" stroke={INK} strokeWidth={5} />
              <rect x="148" y="520" width="260" height="24" fill="#78716C" stroke={INK} strokeWidth={5} />
              <rect x="180" y="450" width="38" height="70" fill={accentColor} stroke={INK} strokeWidth={5} />
              <rect x="228" y="468" width="34" height="52" fill="#0F766E" stroke={INK} strokeWidth={5} />
            </svg>
          </AbsoluteFill>
        </>
      )}

      {/* VARIANTE 3: FONDO CÓMIC ANIMADO (rayos radiales giratorios + halftone diagonal sobre color vibrante) */}
      {bgVariant === 'comic_burst' && (
        <AbsoluteFill style={{ backgroundColor: comicColor }}>
          <svg
            width="1920"
            height="1080"
            viewBox="0 0 1920 1080"
            style={{ position: 'absolute', inset: 0 }}
          >
            <g transform={`translate(960 540) rotate(${frame * 0.65})`}>
              {Array.from({ length: 16 }, (_, i) => (
                <polygon
                  key={i}
                  points="0,0 -95,-1400 95,-1400"
                  fill="#FFFDF8"
                  opacity="0.18"
                  transform={`rotate(${i * 22.5})`}
                />
              ))}
            </g>
          </svg>
          <AbsoluteFill
            style={{
              backgroundImage: 'radial-gradient(#18181B33 2.4px, transparent 2.4px)',
              backgroundSize: '26px 26px',
              backgroundPosition: `${(frame * 1.1) % 26}px ${(frame * 0.8) % 26}px`,
            }}
          />
        </AbsoluteFill>
      )}

      {/* Capa 3: Personaje + Prop en primer plano */}
      <AbsoluteFill
        style={{
          flexDirection: 'row',
          alignItems: framing === 'closeup' ? 'flex-end' : 'center',
          justifyContent: 'center',
          gap: framing === 'object_only' ? 0 : 110,
          padding: framing === 'closeup' ? '0 120px 150px' : framing === 'object_only' ? '40px 120px 60px' : '0 120px 110px',
          transform: `scale(${fgScale})`,
        }}
      >
        {framing !== 'object_only' ? (
          <div
            style={{
              transform:
                framing === 'closeup'
                  ? 'translateY(330px) scale(1.95)'
                  : 'translateY(95px) scale(1.42)',
              transformOrigin: 'center bottom',
              filter: bgVariant === 'mixed_media' || bgVariant === 'comic_burst' ? STICKER_FILTER : undefined,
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

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            maxWidth: framing === 'object_only' ? 1240 : 680,
            filter: bgVariant === 'mixed_media' ? 'drop-shadow(0 12px 24px rgba(0,0,0,0.45))' : undefined,
          }}
        >
          {accentText ? (
            <div
              style={{
                fontFamily: FONTS.display,
                fontSize: framing === 'object_only' ? 74 : 80,
                fontWeight: 800,
                color: headlineColor,
                textShadow: headlineShadow,
                textAlign: 'center',
                lineHeight: 1.04,
                letterSpacing: '-0.03em',
                marginBottom: framing === 'object_only' ? 24 : 16,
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
