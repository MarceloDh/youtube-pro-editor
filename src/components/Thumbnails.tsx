import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { HandInkedCharacter } from './HandInkedCharacter';
import { DarkForestCharacter, DarkForestLantern } from './DarkForestCharacters';
import { PocketWatchProp, TimeCoinProp, TimeGiverCharacter } from './TimeGiverCharacters';
import { ClockTownBackdrop } from './TimeGiverShared';
import { HotelCharacter, OrnateMasterKey } from './HotelCharacters';
import { HotelCorridorBackdrop, HotelLobbyBackdrop } from './HotelBackdrops';
import { TrainCharacter, TrainTicketProp } from './TrainCharacters';
import { MovingExpressTrainBackdrop, TrainCorridorBackdrop } from './TrainBackdrops';
import { ShipCharacter } from './ShipCharacters';
import { AnimatedSailboat, NewYearHarborBackdrop } from './ShipBackdrops';
import { LighthouseCharacter, LitMatchProp } from './LighthouseCharacters';
import { CliffLighthouseBackdrop, LanternRoomBackdrop } from './LighthouseBackdrops';
import { FilmGrain } from './FilmGrain';
import { FONTS } from '../fonts';

const STICKER =
  'drop-shadow(6px 0 0 #FFFFFF) drop-shadow(-6px 0 0 #FFFFFF) drop-shadow(0 6px 0 #FFFFFF) drop-shadow(0 -6px 0 #FFFFFF) drop-shadow(0 18px 34px rgba(0,0,0,0.75))';

const TEXT_STROKE: React.CSSProperties = {
  WebkitTextStroke: '10px #18181B',
  paintOrder: 'stroke fill',
  textShadow: '8px 10px 0 #18181B',
};

export const ThumbEp04: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: '#09090B', overflow: 'hidden' }}>
    {/* Foto real oscura de ciudad apagada */}
    <Img
      src={staticFile('thumbs/ep04_city.jpg')}
      style={{
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        filter: 'brightness(0.55) contrast(1.25) saturate(0.65)',
        transform: 'scale(1.06)',
      }}
    />
    {/* Viñeta oscura editorial izquierda para contraste de texto */}
    <AbsoluteFill
      style={{
        background:
          'linear-gradient(90deg, rgba(10,10,14,0.92) 0%, rgba(10,10,14,0.68) 54%, rgba(153,27,27,0.38) 100%)',
      }}
    />
    {/* Rayos de alerta sutiles */}
    <svg width="1280" height="720" viewBox="0 0 1280 720" style={{ position: 'absolute', inset: 0, opacity: 0.16 }}>
      <g transform="translate(960 360)">
        {Array.from({ length: 12 }, (_, i) => (
          <polygon key={i} points="0,0 -48,-760 48,-760" fill="#EF4444" transform={`rotate(${i * 30})`} />
        ))}
      </g>
    </svg>

    {/* Ícono gigante de Wi-Fi tachado en rojo */}
    <svg
      width="250"
      height="220"
      viewBox="0 0 250 220"
      style={{ position: 'absolute', left: 530, top: 68, transform: 'rotate(8deg)', filter: 'drop-shadow(8px 8px 0 #18181B)' }}
    >
      <path d="M 30 92 Q 125 8 220 92" fill="none" stroke="#FFFDF8" strokeWidth="22" strokeLinecap="round" />
      <path d="M 65 130 Q 125 76 185 130" fill="none" stroke="#FFFDF8" strokeWidth="22" strokeLinecap="round" />
      <circle cx="125" cy="168" r="18" fill="#FFFDF8" />
      <line x1="40" y1="36" x2="210" y2="190" stroke="#EF4444" strokeWidth="26" strokeLinecap="round" />
    </svg>

    {/* Personaje Hand-Inked real con contorno sticker blanco */}
    <div
      style={{
        position: 'absolute',
        right: 12,
        bottom: -140,
        transform: 'scale(1.62)',
        transformOrigin: 'right bottom',
        filter: STICKER,
      }}
    >
      <HandInkedCharacter action="surprise" outfitColor="#E04F26" />
    </div>

    {/* Titular ultra-legible 2 líneas */}
    <AbsoluteFill style={{ justifyContent: 'center', padding: '0 64px', maxWidth: 760 }}>
      <div
        style={{
          display: 'inline-block',
          alignSelf: 'flex-start',
          backgroundColor: '#EF4444',
          border: '6px solid #18181B',
          boxShadow: '7px 7px 0 #18181B',
          color: '#FFFDF8',
          fontFamily: FONTS.display,
          fontSize: 40,
          fontWeight: 800,
          padding: '8px 24px',
          marginBottom: 18,
          transform: 'rotate(-2.5deg)',
        }}
      >
        0% SEÑAL • DÍA 7
      </div>
      <div
        style={{
          fontFamily: FONTS.display,
          fontSize: 136,
          fontWeight: 800,
          color: '#FFFDF8',
          lineHeight: 0.9,
          letterSpacing: '-0.04em',
          ...TEXT_STROKE,
        }}
      >
        SIN
      </div>
      <div
        style={{
          fontFamily: FONTS.display,
          fontSize: 124,
          fontWeight: 800,
          color: '#FACC15',
          lineHeight: 0.92,
          letterSpacing: '-0.04em',
          ...TEXT_STROKE,
        }}
      >
        INTERNET
      </div>
    </AbsoluteFill>
    <FilmGrain opacity={0.07} />
  </AbsoluteFill>
);

export const ThumbEp03: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: '#18181B', overflow: 'hidden' }}>
    {/* Foto real de junta de oficina */}
    <Img
      src={staticFile('thumbs/ep03_office.jpg')}
      style={{
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        filter: 'brightness(0.48) contrast(1.22) saturate(0.7)',
        transform: 'scale(1.06)',
      }}
    />
    <AbsoluteFill
      style={{
        background:
          'linear-gradient(90deg, rgba(127,29,29,0.92) 0%, rgba(24,24,27,0.72) 55%, rgba(234,88,12,0.36) 100%)',
      }}
    />
    {/* Cinta adhesiva X estilo cómic */}
    <svg
      width="230"
      height="230"
      viewBox="0 0 250 250"
      style={{ position: 'absolute', right: 415, top: 76, transform: 'rotate(-8deg)', filter: 'drop-shadow(8px 8px 0 #18181B)' }}
    >
      <circle cx="125" cy="125" r="98" fill="#FDE6CF" stroke="#18181B" strokeWidth="10" />
      <circle cx="88" cy="96" r="14" fill="#FFFDF8" stroke="#18181B" strokeWidth="6" />
      <circle cx="88" cy="96" r="5" fill="#18181B" />
      <circle cx="162" cy="96" r="14" fill="#FFFDF8" stroke="#18181B" strokeWidth="6" />
      <circle cx="162" cy="96" r="5" fill="#18181B" />
      <rect x="42" y="132" width="166" height="36" fill="#E7E5E4" stroke="#18181B" strokeWidth="7" transform="rotate(-14 125 150)" />
      <rect x="42" y="132" width="166" height="36" fill="#D6D3D1" stroke="#18181B" strokeWidth="7" transform="rotate(14 125 150)" />
    </svg>

    {/* Personaje Hand-Inked real */}
    <div
      style={{
        position: 'absolute',
        right: -12,
        bottom: -140,
        transform: 'scale(1.62)',
        transformOrigin: 'right bottom',
        filter: STICKER,
      }}
    >
      <HandInkedCharacter action="explain" outfitColor="#2563EB" flipX />
    </div>

    <AbsoluteFill style={{ justifyContent: 'center', padding: '0 64px', maxWidth: 800 }}>
      <div
        style={{
          display: 'inline-block',
          alignSelf: 'flex-start',
          backgroundColor: '#FACC15',
          border: '6px solid #18181B',
          boxShadow: '7px 7px 0 #18181B',
          color: '#18181B',
          fontFamily: FONTS.display,
          fontSize: 40,
          fontWeight: 800,
          padding: '8px 24px',
          marginBottom: 18,
          transform: 'rotate(-2deg)',
        }}
      >
        7 DÍAS SIN FILTRO
      </div>
      <div
        style={{
          fontFamily: FONTS.display,
          fontSize: 112,
          fontWeight: 800,
          color: '#FFFDF8',
          lineHeight: 0.92,
          letterSpacing: '-0.04em',
          ...TEXT_STROKE,
        }}
      >
        PROHIBIDO
      </div>
      <div
        style={{
          fontFamily: FONTS.display,
          fontSize: 132,
          fontWeight: 800,
          color: '#FACC15',
          lineHeight: 0.94,
          letterSpacing: '-0.04em',
          ...TEXT_STROKE,
        }}
      >
        MENTIR
      </div>
    </AbsoluteFill>
    <FilmGrain opacity={0.07} />
  </AbsoluteFill>
);

export const ThumbEp02: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: '#020617', overflow: 'hidden' }}>
    {/* Foto real de la Tierra desde el espacio */}
    <Img
      src={staticFile('thumbs/ep02_earth.jpg')}
      style={{
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        filter: 'brightness(0.72) contrast(1.22) saturate(1.1)',
        transform: 'scale(1.06)',
      }}
    />
    <AbsoluteFill
      style={{
        background:
          'linear-gradient(90deg, rgba(2,6,23,0.92) 0%, rgba(2,6,23,0.52) 52%, rgba(14,116,144,0.28) 100%)',
      }}
    />
    {/* Taza de café flotante cel-shading */}
    <svg
      width="210"
      height="220"
      viewBox="0 0 210 220"
      style={{ position: 'absolute', right: 410, top: 72, transform: 'rotate(-16deg)', filter: 'drop-shadow(8px 8px 0 #18181B)' }}
    >
      <circle cx="105" cy="52" r="34" fill="#6F4E37" stroke="#18181B" strokeWidth="8" />
      <path d="M 52 108 L 154 108 L 146 196 L 60 196 Z" fill="#FAF6EE" stroke="#18181B" strokeWidth="8" />
      <path d="M 152 122 C 194 122, 194 176, 148 176" fill="none" stroke="#18181B" strokeWidth="10" />
    </svg>

    {/* Personaje Hand-Inked flotando sorprendido */}
    <div
      style={{
        position: 'absolute',
        right: -8,
        bottom: -118,
        transform: 'scale(1.56) rotate(-8deg)',
        transformOrigin: 'right bottom',
        filter: STICKER,
      }}
    >
      <HandInkedCharacter action="surprise" outfitColor="#0F766E" />
    </div>

    <AbsoluteFill style={{ justifyContent: 'center', padding: '0 64px', maxWidth: 920 }}>
      <div
        style={{
          display: 'inline-block',
          alignSelf: 'flex-start',
          backgroundColor: '#EF4444',
          border: '6px solid #18181B',
          boxShadow: '7px 7px 0 #18181B',
          color: '#FFFDF8',
          fontFamily: FONTS.display,
          fontSize: 40,
          fontWeight: 800,
          padding: '8px 24px',
          marginBottom: 18,
          transform: 'rotate(-2deg)',
        }}
      >
        12:00:00 • g = 0
      </div>
      <div
        style={{
          fontFamily: FONTS.display,
          fontSize: 108,
          fontWeight: 800,
          color: '#FACC15',
          lineHeight: 0.96,
          letterSpacing: '-0.04em',
          whiteSpace: 'nowrap',
          ...TEXT_STROKE,
        }}
      >
        5 SEGUNDOS
      </div>
      <div
        style={{
          fontFamily: FONTS.display,
          fontSize: 98,
          fontWeight: 800,
          color: '#FFFDF8',
          lineHeight: 0.98,
          letterSpacing: '-0.04em',
          whiteSpace: 'nowrap',
          ...TEXT_STROKE,
        }}
      >
        SIN GRAVEDAD
      </div>
    </AbsoluteFill>
    <FilmGrain opacity={0.07} />
  </AbsoluteFill>
);

export const ThumbPm01A: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: '#0E0C0A', overflow: 'hidden' }}>
    <Img
      src={staticFile('thumbs/pm01_tired_man.jpg')}
      style={{
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        objectPosition: 'center center',
        filter: 'brightness(0.76) contrast(1.2) saturate(0.78)',
        transform: 'scale(1.1) translateX(76px)',
      }}
    />
    {/* Viñeta cinematográfica suave (lado izquierdo oscuro para lectura perfecta en móvil) */}
    <AbsoluteFill
      style={{
        background:
          'linear-gradient(90deg, rgba(12,10,8,0.95) 0%, rgba(12,10,8,0.78) 40%, rgba(12,10,8,0.22) 72%, rgba(180,83,9,0.16) 100%)',
      }}
    />
    <AbsoluteFill
      style={{
        background:
          'radial-gradient(circle at 82% 28%, rgba(251,191,36,0.22) 0%, rgba(0,0,0,0) 52%)',
      }}
    />
    <AbsoluteFill style={{ justifyContent: 'center', padding: '0 74px', maxWidth: 740 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 22 }}>
        <div style={{ width: 42, height: 4, backgroundColor: '#F59E0B' }} />
        <div
          style={{
            fontFamily: FONTS.subtitle,
            fontSize: 24,
            fontWeight: 700,
            letterSpacing: '0.2em',
            color: '#FCD34D',
            textTransform: 'uppercase',
          }}
        >
          Parábola sobre la ansiedad
        </div>
      </div>
      <div
        style={{
          fontFamily: FONTS.serifDisplay,
          fontSize: 122,
          fontWeight: 800,
          color: '#FAF6EE',
          lineHeight: 0.94,
          letterSpacing: '-0.03em',
          textShadow: '0 8px 34px rgba(0,0,0,0.75)',
        }}
      >
        ¿Por qué
      </div>
      <div
        style={{
          fontFamily: FONTS.serifDisplay,
          fontSize: 122,
          fontWeight: 800,
          fontStyle: 'italic',
          color: '#FBBF24',
          lineHeight: 1.0,
          letterSpacing: '-0.03em',
          textShadow: '0 8px 34px rgba(0,0,0,0.78)',
        }}
      >
        pesa tanto?
      </div>
      <div
        style={{
          fontFamily: FONTS.serifBody,
          fontSize: 34,
          fontWeight: 500,
          color: 'rgba(250,246,238,0.82)',
          marginTop: 26,
          letterSpacing: '-0.01em',
          textShadow: '0 4px 18px rgba(0,0,0,0.8)',
        }}
      >
        500 gramos que no puedes soltar
      </div>
    </AbsoluteFill>
    <FilmGrain opacity={0.05} />
  </AbsoluteFill>
);

export const ThumbPm01B: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: '#0E0C0A', overflow: 'hidden' }}>
    {/* Lado izquierdo: agotamiento frío (1 DÍA) */}
    <div
      style={{
        position: 'absolute',
        inset: 0,
        clipPath: 'polygon(0 0, 54% 0, 46% 100%, 0 100%)',
        overflow: 'hidden',
      }}
    >
      <Img
        src={staticFile('thumbs/pm01_tired_man.jpg')}
        style={{
          position: 'absolute',
          left: -300,
          top: 0,
          width: 1180,
          height: 720,
          objectFit: 'cover',
          objectPosition: 'right center',
          filter: 'brightness(0.76) contrast(1.22) saturate(0.28)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(180deg, rgba(15,23,42,0.55) 0%, rgba(15,23,42,0.18) 45%, rgba(12,10,8,0.86) 100%)',
        }}
      />
    </div>

    {/* Lado derecho: paz cálida (1 MIN) */}
    <div
      style={{
        position: 'absolute',
        inset: 0,
        clipPath: 'polygon(54% 0, 100% 0, 100% 100%, 46% 100%)',
        overflow: 'hidden',
      }}
    >
      <Img
        src={staticFile('thumbs/pm01_hands_rest.jpg')}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center center',
          filter: 'brightness(0.84) contrast(1.18) saturate(1.18)',
          transform: 'scale(1.14) translateX(130px)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(180deg, rgba(120,53,15,0.28) 0%, rgba(0,0,0,0.06) 45%, rgba(28,18,8,0.82) 100%)',
        }}
      />
    </div>

    {/* Línea divisoria diagonal editorial fina */}
    <svg width="1280" height="720" viewBox="0 0 1280 720" style={{ position: 'absolute', inset: 0 }}>
      <line x1="691" y1="0" x2="589" y2="720" stroke="#FAF6EE" strokeWidth="5" opacity="0.92" />
    </svg>

    {/* Etiqueta y texto izquierdo */}
    <div style={{ position: 'absolute', left: 56, bottom: 64, maxWidth: 480 }}>
      <div
        style={{
          fontFamily: FONTS.subtitle,
          fontSize: 28,
          fontWeight: 800,
          letterSpacing: '0.16em',
          color: '#FCA5A5',
          marginBottom: 8,
          textShadow: '0 3px 16px rgba(0,0,0,0.85)',
        }}
      >
        1 DÍA
      </div>
      <div
        style={{
          fontFamily: FONTS.serifDisplay,
          fontSize: 96,
          fontWeight: 800,
          color: '#FAF6EE',
          lineHeight: 0.94,
          letterSpacing: '-0.03em',
          textShadow: '0 6px 26px rgba(0,0,0,0.85)',
        }}
      >
        Te rompe
      </div>
    </div>

    {/* Etiqueta y texto derecho */}
    <div style={{ position: 'absolute', right: 56, bottom: 64, textAlign: 'right', maxWidth: 480 }}>
      <div
        style={{
          fontFamily: FONTS.subtitle,
          fontSize: 28,
          fontWeight: 800,
          letterSpacing: '0.16em',
          color: '#FDE68A',
          marginBottom: 8,
          textShadow: '0 3px 16px rgba(0,0,0,0.85)',
        }}
      >
        1 MINUTO
      </div>
      <div
        style={{
          fontFamily: FONTS.serifDisplay,
          fontSize: 96,
          fontWeight: 800,
          color: '#FEF3C7',
          lineHeight: 0.94,
          letterSpacing: '-0.03em',
          textShadow: '0 6px 26px rgba(0,0,0,0.85)',
        }}
      >
        No pesa
      </div>
    </div>

    {/* Pequeño sello central superior minimalista */}
    <div
      style={{
        position: 'absolute',
        top: 44,
        left: '50%',
        transform: 'translateX(-50%)',
        padding: '10px 26px',
        backgroundColor: 'rgba(12,10,8,0.82)',
        border: '1.5px solid rgba(250,246,238,0.45)',
        borderRadius: 999,
        fontFamily: FONTS.subtitle,
        fontSize: 22,
        fontWeight: 700,
        letterSpacing: '0.18em',
        color: '#FAF6EE',
      }}
    >
      MISMA BOTELLA • 500 g
    </div>
    <FilmGrain opacity={0.05} />
  </AbsoluteFill>
);

export const ThumbPm01C: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: '#090807', overflow: 'hidden' }}>
    {/* Reloj de arena real con tinte ámbar cálido sutil a la derecha */}
    <div
      style={{
        position: 'absolute',
        right: -120,
        top: 0,
        width: 1080,
        height: 720,
        overflow: 'hidden',
      }}
    >
      <Img
        src={staticFile('thumbs/pm01_hourglass_time.jpg')}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          filter: 'brightness(1.06) contrast(1.26) sepia(0.32) saturate(1.32)',
        }}
      />
    </div>
    {/* Resplandor ámbar suave detrás del reloj */}
    <AbsoluteFill
      style={{
        background:
          'radial-gradient(circle at 75% 50%, rgba(217,119,6,0.22) 0%, rgba(0,0,0,0) 48%)',
      }}
    />
    {/* Difusión editorial limpia a negro mate a la izquierda */}
    <AbsoluteFill
      style={{
        background:
          'linear-gradient(90deg, #090807 0%, #090807 34%, rgba(9,8,7,0.85) 52%, rgba(9,8,7,0.0) 76%)',
      }}
    />
    <AbsoluteFill style={{ justifyContent: 'center', padding: '0 82px', maxWidth: 760 }}>
      <div
        style={{
          fontFamily: FONTS.subtitle,
          fontSize: 22,
          fontWeight: 700,
          letterSpacing: '0.26em',
          color: '#D6B588',
          marginBottom: 24,
        }}
      >
        500 GRAMOS • PARÁBOLA
      </div>
      <div
        style={{
          fontFamily: FONTS.serifDisplay,
          fontSize: 118,
          fontWeight: 800,
          color: '#FAF6EE',
          lineHeight: 0.96,
          letterSpacing: '-0.03em',
        }}
      >
        Suéltala
      </div>
      <div
        style={{
          fontFamily: FONTS.serifDisplay,
          fontSize: 112,
          fontWeight: 700,
          fontStyle: 'italic',
          color: '#F59E0B',
          lineHeight: 1.0,
          letterSpacing: '-0.03em',
        }}
      >
        esta noche.
      </div>
      <div style={{ width: 92, height: 3, backgroundColor: '#F59E0B', marginTop: 30, opacity: 0.9 }} />
    </AbsoluteFill>
    <FilmGrain opacity={0.04} />
  </AbsoluteFill>
);

export const ThumbPm01: React.FC = ThumbPm01A;

// ============================================================
// MINIATURAS A/B PARA PM02 — LA PARÁBOLA DEL BOSQUE OSCURO
// (100% código SVG con personajes v3 aprobados, CERO imágenes IA)
// ============================================================

const ThumbDfBackdrop: React.FC<{ moonX?: number; warmCenter?: { x: number; y: number; r: number; op?: number } }> = ({
  moonX = 960,
  warmCenter,
}) => (
  <g>
    <rect x="-20" y="-20" width="1320" height="760" fill="#060A12" />
    <rect x="-20" y="260" width="1320" height="500" fill="#0C1422" />
    <circle cx={moonX} cy="130" r="106" fill="#E2E8F0" opacity="0.06" />
    <circle cx={moonX} cy="130" r="46" fill="#FEF3C7" opacity="0.72" />
    {[40, 170, 340, 520, 740, 910, 1090, 1210].map((tx, i) => (
      <path
        key={i}
        d={`M ${tx} 720 Q ${tx + (i % 2 ? 12 : -12)} 340, ${tx + 4} -20 L ${tx + 42 + (i % 3) * 14} -20 Q ${tx + 48} 340, ${tx + 56} 720 Z`}
        fill="#04070C"
        opacity={i % 2 === 0 ? 0.85 : 0.48}
      />
    ))}
    <ellipse cx="360" cy="610" rx="520" ry="88" fill="#94A3B8" opacity="0.14" />
    <ellipse cx="960" cy="620" rx="540" ry="96" fill="#94A3B8" opacity="0.12" />
    {warmCenter ? (
      <g>
        <circle cx={warmCenter.x} cy={warmCenter.y} r={warmCenter.r} fill="#F59E0B" opacity={warmCenter.op ?? 0.24} />
        <circle cx={warmCenter.x} cy={warmCenter.y} r={warmCenter.r * 0.56} fill="#FBBF24" opacity={(warmCenter.op ?? 0.24) * 1.15} />
      </g>
    ) : null}
    <rect x="-20" y="610" width="1320" height="140" fill="#070A10" />
  </g>
);

/** Opción 1 (Recomendada): Tensión directa — Elías con farol vs Cazador encapuchado */
export const ThumbPm02A: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: '#060A12', overflow: 'hidden' }}>
    <svg width="1280" height="720" viewBox="0 0 1280 720" style={{ display: 'block' }}>
      <defs>
        <filter id="tp2a-ink" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="3" seed={7} result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="2.6" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
      <ThumbDfBackdrop moonX={660} warmCenter={{ x: 470, y: 410, r: 340, op: 0.28 }} />
      <g filter="url(#tp2a-ink)">
        {/* Cazador encapuchado grande acechando a la derecha en la niebla */}
        <DarkForestCharacter
          role="hunter"
          x={995}
          y={748}
          scale={2.15}
          facing={-1}
          expression="suspicious"
          hooded
          holdStaff
          frame={18}
          lean={8}
          lookX={0.6}
          noFloorShadow
        />
        {/* Elías en primer plano a la izquierda levantando el farol encendido */}
        <DarkForestCharacter
          role="elias"
          x={278}
          y={752}
          scale={2.05}
          facing={1}
          expression="fear"
          holdLantern
          lanternLit
          rightArm={{ shoulder: -76, elbow: -26 }}
          frame={18}
          lean={-2}
          lookX={0.75}
          noFloorShadow
        />
      </g>
      {/* Niebla frontal dramática */}
      <ellipse cx="640" cy="690" rx="740" ry="96" fill="#0B1220" opacity="0.62" />
    </svg>

    {/* Viñeta superior suave para lectura perfecta sin caja */}
    <AbsoluteFill
      style={{
        background:
          'linear-gradient(180deg, rgba(5,8,14,0.82) 0%, rgba(5,8,14,0.22) 32%, rgba(0,0,0,0) 60%)',
        pointerEvents: 'none',
      }}
    />

    {/* Titular grande serif crema/blanco sin caja */}
    <div
      style={{
        position: 'absolute',
        top: 38,
        left: 56,
        right: 56,
        textAlign: 'center',
        fontFamily: FONTS.serifDisplay,
        fontSize: 108,
        fontWeight: 800,
        color: '#FAF6EE',
        lineHeight: 0.95,
        letterSpacing: '-0.03em',
        textShadow: '0 8px 34px rgba(0,0,0,0.92), 0 2px 6px rgba(0,0,0,0.9)',
      }}
    >
      NO HAGAS RUIDO
    </div>
    <FilmGrain opacity={0.06} />
  </AbsoluteFill>
);

/** Opción 2: Escala y misterio — Elías pequeño con el único farol rodeado de 5 siluetas mirándolo */
export const ThumbPm02B: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: '#05080F', overflow: 'hidden' }}>
    <svg width="1280" height="720" viewBox="0 0 1280 720" style={{ display: 'block' }}>
      <defs>
        <filter id="tp2b-ink" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="3" seed={11} result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="2.4" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
      <ThumbDfBackdrop moonX={640} warmCenter={{ x: 640, y: 500, r: 280, op: 0.28 }} />

      {/* 5 siluetas oscuras escondidas entre los árboles con ojos pálidos fijos en Elías */}
      <g filter="url(#tp2b-ink)">
        {[
          { x: 145, y: 652, s: 1.32, f: 1 },
          { x: 345, y: 626, s: 1.12, f: 1 },
          { x: 935, y: 624, s: 1.14, f: -1 },
          { x: 1125, y: 656, s: 1.34, f: -1 },
          { x: 510, y: 598, s: 0.92, f: 1 },
        ].map((sh, i) => (
          <g key={i} opacity={i === 4 ? 0.68 : 0.88}>
            <DarkForestCharacter
              role="hunter"
              x={sh.x}
              y={sh.y}
              scale={sh.s}
              facing={sh.f as 1 | -1}
              expression="suspicious"
              hooded
              holdStaff={i % 2 === 0}
              frame={14}
              lookX={0.5}
            />
          </g>
        ))}

        {/* Elías más pequeño al centro-abajo sosteniendo el único farol encendido */}
        <DarkForestCharacter
          role="elias"
          x={630}
          y={672}
          scale={1.22}
          facing={1}
          expression="fear"
          holdLantern
          lanternLit
          rightArm={{ shoulder: -72, elbow: -24 }}
          frame={14}
        />
      </g>
    </svg>

    <AbsoluteFill
      style={{
        background:
          'linear-gradient(180deg, rgba(4,7,13,0.86) 0%, rgba(4,7,13,0.22) 34%, rgba(0,0,0,0) 64%)',
        pointerEvents: 'none',
      }}
    />

    <div
      style={{
        position: 'absolute',
        top: 40,
        left: 48,
        right: 48,
        textAlign: 'center',
        fontFamily: FONTS.serifDisplay,
        fontSize: 98,
        fontWeight: 800,
        color: '#FAF6EE',
        lineHeight: 0.96,
        letterSpacing: '-0.03em',
        textShadow: '0 8px 32px rgba(0,0,0,0.95)',
      }}
    >
      TODOS SE ESCONDEN
    </div>
    <FilmGrain opacity={0.06} />
  </AbsoluteFill>
);

/** Opción 3: La decisión — Primer plano del fósforo encendiendo el farol con la cara de Elías bañada en luz */
export const ThumbPm02C: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: '#06090F', overflow: 'hidden' }}>
    <svg width="1280" height="720" viewBox="0 0 1280 720" style={{ display: 'block' }}>
      <defs>
        <filter id="tp2c-ink" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="3" seed={19} result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="2.6" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
      <ThumbDfBackdrop moonX={210} warmCenter={{ x: 870, y: 420, r: 420, op: 0.34 }} />

      <g filter="url(#tp2c-ink)">
        {/* Primer plano expresivo de Elías mirando la chispa */}
        <DarkForestCharacter
          role="elias"
          x={965}
          y={875}
          scale={2.72}
          facing={-1}
          expression="wonder"
          frame={20}
          headTilt={6}
          lookX={0.75}
          lookY={0.4}
          noFloorShadow
        />

        {/* Farol en primer plano + fósforo encendido justo frente a su rostro */}
        <g transform="translate(745 360)">
          <DarkForestLantern lit frame={20} scale={2.5} />
        </g>
        {/* Fósforo con llama grande entrando hacia el farol */}
        <g transform="translate(650 475)">
          <path d="M -130 90 L 22 -18" stroke="#D6B588" strokeWidth="16" strokeLinecap="round" />
          <path d="M -130 90 L 22 -18" stroke="#0D0E12" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="26" cy="-22" r="14" fill="#991B1B" stroke="#0D0E12" strokeWidth="3.5" />
          <path d="M 26 -96 C 54 -52, 54 -14, 26 0 C -2 -14, -2 -52, 26 -96 Z" fill="#F97316" stroke="#0D0E12" strokeWidth="3.5" />
          <path d="M 26 -64 C 40 -36, 40 -14, 26 -4 C 12 -14, 12 -36, 26 -64 Z" fill="#FEF08A" />
        </g>
      </g>
    </svg>

    {/* Viñeta oscura a la izquierda para máxima legibilidad del título */}
    <AbsoluteFill
      style={{
        background:
          'linear-gradient(90deg, rgba(5,8,14,0.92) 0%, rgba(5,8,14,0.68) 42%, rgba(0,0,0,0) 70%)',
        pointerEvents: 'none',
      }}
    />

    <AbsoluteFill style={{ justifyContent: 'center', padding: '0 68px', maxWidth: 640 }}>
      <div
        style={{
          fontFamily: FONTS.serifDisplay,
          fontSize: 108,
          fontWeight: 800,
          color: '#FAF6EE',
          lineHeight: 0.94,
          letterSpacing: '-0.03em',
          textShadow: '0 8px 34px rgba(0,0,0,0.92)',
        }}
      >
        EL PESO
      </div>
      <div
        style={{
          fontFamily: FONTS.serifDisplay,
          fontSize: 108,
          fontWeight: 800,
          fontStyle: 'italic',
          color: '#FDE68A',
          lineHeight: 0.98,
          letterSpacing: '-0.03em',
          textShadow: '0 8px 34px rgba(0,0,0,0.92)',
        }}
      >
        DEL MIEDO
      </div>
    </AbsoluteFill>
    <FilmGrain opacity={0.06} />
  </AbsoluteFill>
);

/** pm03 Miniatura A (Brrumario): Martín agotado entregando su última moneda a Don Aurelio — "SIEMPRE DICES SÍ" */
export const ThumbPm03A: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: '#070B13', overflow: 'hidden' }}>
    <svg width="1280" height="720" viewBox="0 0 1280 720" style={{ display: 'block' }}>
      <defs>
        <filter id="tp3a-ink" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="3" seed={11} result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="2.5" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
      <g transform="scale(0.667)">
        <ClockTownBackdrop frame={18} mood="fog" towerHour={11} mistOpacity={0.28} warmGlow={0.28} showLampX={[240, 1680]} />
      </g>
      {/* Halo dorado alrededor del reloj y la moneda */}
      <circle cx="585" cy="435" r="240" fill="#F59E0B" opacity="0.24" />
      <circle cx="585" cy="435" r="120" fill="#FEF08A" opacity="0.2" />

      <g filter="url(#tp3a-ink)">
        {/* Martín agotado a la izquierda entregando su última hora */}
        <TimeGiverCharacter
          role="martin"
          x={315}
          y={750}
          scale={2.48}
          facing={1}
          expression="empty"
          frame={18}
          lean={6}
          fadeOpacity={0.88}
          holdCoin
          rightArm={{ shoulder: -56, elbow: -22 }}
          noFloorShadow
        />
        {/* Don Aurelio a la derecha con su reloj lleno y sonrisa exigente */}
        <TimeGiverCharacter
          role="aurelio"
          x={970}
          y={745}
          scale={2.48}
          facing={-1}
          expression="demanding"
          frame={18}
          holdWatch
          watchHours={12}
          rightArm={{ shoulder: -54, elbow: -20 }}
          noFloorShadow
        />
      </g>
    </svg>

    <AbsoluteFill
      style={{
        background: 'linear-gradient(180deg, rgba(4,7,13,0.92) 0%, rgba(4,7,13,0.34) 34%, rgba(0,0,0,0) 64%)',
        pointerEvents: 'none',
      }}
    />
    <div
      style={{
        position: 'absolute',
        top: 34,
        left: 44,
        right: 44,
        textAlign: 'center',
        fontFamily: FONTS.serifDisplay,
        fontSize: 104,
        fontWeight: 800,
        color: '#FAF6EE',
        lineHeight: 0.94,
        letterSpacing: '-0.03em',
        textShadow: '0 8px 34px rgba(0,0,0,0.95)',
      }}
    >
      SIEMPRE DICES <span style={{ color: '#FBBF24', fontStyle: 'italic' }}>«SÍ»</span>
    </div>
    <FilmGrain opacity={0.06} />
  </AbsoluteFill>
);

/** pm03 Miniatura B (Brrumario): Martín frente al escaparate viendo su reflejo casi transparente — "TE VAS BORRANDO" */
export const ThumbPm03B: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: '#070B13', overflow: 'hidden' }}>
    <svg width="1280" height="720" viewBox="0 0 1280 720" style={{ display: 'block' }}>
      <defs>
        <filter id="tp3b-ink" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="3" seed={23} result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="2.6" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
      <rect x="0" y="0" width="1280" height="720" fill="#0A101B" />
      {/* Ventana / escaparate a la derecha */}
      <rect x="650" y="40" width="590" height="640" rx="10" fill="#182436" stroke="#0D0E12" strokeWidth="8" />
      <polygon points="730,40 840,40 690,680 650,680" fill="#E2E8F0" opacity="0.1" />
      <polygon points="940,40 995,40 845,680 790,680" fill="#E2E8F0" opacity="0.07" />

      <g filter="url(#tp3b-ink)">
        {/* Reflejo casi fantasma de Martín dentro del vidrio */}
        <TimeGiverCharacter
          role="martin"
          x={960}
          y={765}
          scale={2.65}
          facing={-1}
          expression="empty"
          frame={14}
          fadeOpacity={0.34}
          noFloorShadow
        />
        {/* Reloj casi detenido (15 min) flotando al frente con halo rojizo-frío */}
        <circle cx="725" cy="485" r="140" fill="#F59E0B" opacity="0.16" />
        <PocketWatchProp x={725} y={485} scale={5.2} hoursLeft={0.5} frame={14} />
      </g>
    </svg>

    <AbsoluteFill
      style={{
        background: 'linear-gradient(90deg, rgba(5,8,15,0.95) 0%, rgba(5,8,15,0.74) 44%, rgba(0,0,0,0) 72%)',
        pointerEvents: 'none',
      }}
    />
    <AbsoluteFill style={{ justifyContent: 'center', padding: '0 64px', maxWidth: 660 }}>
      <div
        style={{
          fontFamily: FONTS.subtitle,
          fontSize: 24,
          fontWeight: 700,
          letterSpacing: '0.2em',
          color: '#94A3B8',
          textTransform: 'uppercase',
          marginBottom: 14,
        }}
      >
        BRRUMARIO · PARÁBOLA
      </div>
      <div
        style={{
          fontFamily: FONTS.serifDisplay,
          fontSize: 108,
          fontWeight: 800,
          color: '#FAF6EE',
          lineHeight: 0.94,
          letterSpacing: '-0.03em',
          textShadow: '0 8px 34px rgba(0,0,0,0.95)',
        }}
      >
        TE VAS
      </div>
      <div
        style={{
          fontFamily: FONTS.serifDisplay,
          fontSize: 104,
          fontWeight: 800,
          fontStyle: 'italic',
          color: '#FDE68A',
          lineHeight: 0.98,
          letterSpacing: '-0.03em',
          textShadow: '0 8px 34px rgba(0,0,0,0.95)',
        }}
      >
        BORRANDO
      </div>
    </AbsoluteFill>
    <FilmGrain opacity={0.06} />
  </AbsoluteFill>
);

// ============================================================
// MINIATURAS A/B PARA PM04 — EL HOTEL DE LAS MIL PUERTAS (BRRUMARIO)
// (100% código SVG Art-Deco Noir, CERO imágenes IA)
// ============================================================

/** pm04 Miniatura A (Brrumario): El Recepcionista ofrece la Llave Maestra brillante a Julián — "¿CUÁL ELIGES?" */
export const ThumbPm04A: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: '#0A0D16', overflow: 'hidden' }}>
    <svg width="1280" height="720" viewBox="0 0 1280 720" style={{ display: 'block' }}>
      <defs>
        <filter id="tp4a-ink" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.052" numOctaves="3" seed={17} result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="2.2" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <radialGradient id="tp4a-glow" cx="50%" cy="54%" r="36%">
          <stop offset="0%" stopColor="#FBBF24" stopOpacity="0.48" />
          <stop offset="55%" stopColor="#D97706" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#0A0D16" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g transform="scale(0.667)">
        <HotelLobbyBackdrop frame={18} warmGlow={0.85} showReceptionDesk={false} />
      </g>
      <rect x="0" y="0" width="1280" height="720" fill="url(#tp4a-glow)" />

      <g filter="url(#tp4a-ink)">
        {/* Julián tentado a la izquierda mirando la llave maestra */}
        <HotelCharacter
          role="julian"
          x={280}
          y={790}
          scale={2.6}
          facing={1}
          expression="greedy"
          frame={18}
          lean={5}
          lookX={0.7}
          holdSatchel
          rightArm={{ shoulder: -54, elbow: -26 }}
          noFloorShadow
        />
        {/* El Recepcionista a la derecha con sonrisa sutil ofreciendo la llave */}
        <HotelCharacter
          role="concierge"
          x={1010}
          y={786}
          scale={2.56}
          facing={-1}
          expression="sly"
          frame={18}
          lean={-3}
          lookX={-0.6}
          rightArm={{ shoulder: -62, elbow: -18 }}
          noFloorShadow
        />
        {/* Llave Maestra Dorada enorme brillando en el centro entre ambos */}
        <OrnateMasterKey x={645} y={470} scale={4.6} rotation={-18} frame={18} />
      </g>
    </svg>

    <AbsoluteFill
      style={{
        background: 'linear-gradient(180deg, rgba(6,8,14,0.92) 0%, rgba(6,8,14,0.38) 32%, rgba(0,0,0,0) 62%)',
        pointerEvents: 'none',
      }}
    />
    <div
      style={{
        position: 'absolute',
        top: 30,
        left: 44,
        right: 44,
        textAlign: 'center',
        fontFamily: FONTS.serifDisplay,
        fontSize: 108,
        fontWeight: 800,
        color: '#FAF6EE',
        lineHeight: 0.94,
        letterSpacing: '-0.03em',
        textShadow: '0 10px 36px rgba(0,0,0,0.96)',
      }}
    >
      ¿CUÁL <span style={{ color: '#FBBF24', fontStyle: 'italic' }}>ELIGES?</span>
    </div>
    <FilmGrain opacity={0.055} />
  </AbsoluteFill>
);

/** pm04 Miniatura B (Brrumario): Julián agotado en el pasillo infinito de mil puertas — "NUNCA ES SUFICIENTE" */
export const ThumbPm04B: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: '#090C14', overflow: 'hidden' }}>
    <svg width="1280" height="720" viewBox="0 0 1280 720" style={{ display: 'block' }}>
      <defs>
        <filter id="tp4b-ink" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.052" numOctaves="3" seed={29} result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="2.2" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
      <g transform="translate(220 0) scale(0.667)">
        <HotelCorridorBackdrop frame={20} floorLabel="" warmth={0.95} />
      </g>
      <circle cx="860" cy="360" r="240" fill="#F59E0B" opacity="0.22" />

      <g filter="url(#tp4b-ink)">
        {/* Julián exhausto de espaldas/tres cuartos en el pasillo infinito con la llave dorada */}
        <HotelCharacter
          role="julian"
          x={905}
          y={738}
          scale={2.28}
          facing={-1}
          expression="empty"
          frame={20}
          lean={6}
          holdSatchel
          rightArm={{ shoulder: -52, elbow: -20 }}
          noFloorShadow
        />
        <OrnateMasterKey x={755} y={495} scale={3.1} rotation={12} frame={20} />
      </g>
    </svg>

    <AbsoluteFill
      style={{
        background: 'linear-gradient(90deg, rgba(6,9,16,0.96) 0%, rgba(6,9,16,0.82) 45%, rgba(6,9,16,0.12) 74%, rgba(0,0,0,0) 100%)',
        pointerEvents: 'none',
      }}
    />
    <AbsoluteFill style={{ justifyContent: 'center', padding: '0 62px', maxWidth: 690 }}>
      <div
        style={{
          fontFamily: FONTS.subtitle,
          fontSize: 24,
          fontWeight: 700,
          letterSpacing: '0.2em',
          color: '#D99B26',
          textTransform: 'uppercase',
          marginBottom: 16,
        }}
      >
        MIL PUERTAS · BRRUMARIO
      </div>
      <div
        style={{
          fontFamily: FONTS.serifDisplay,
          fontSize: 102,
          fontWeight: 800,
          color: '#FAF6EE',
          lineHeight: 0.94,
          letterSpacing: '-0.03em',
          textShadow: '0 10px 36px rgba(0,0,0,0.95)',
        }}
      >
        NUNCA ES
      </div>
      <div
        style={{
          fontFamily: FONTS.serifDisplay,
          fontSize: 96,
          fontWeight: 800,
          fontStyle: 'italic',
          color: '#FDE68A',
          lineHeight: 1.0,
          letterSpacing: '-0.03em',
          textShadow: '0 10px 36px rgba(0,0,0,0.95)',
        }}
      >
        SUFICIENTE
      </div>
    </AbsoluteFill>
    <FilmGrain opacity={0.055} />
  </AbsoluteFill>
);

// ============================================================
// MINIATURAS A/B PARA PM05 — EL VAGÓN DE ADELANTE (BRRUMARIO)
// (100% código SVG Expreso Nocturno Invernal, CERO imágenes IA)
// ============================================================

/** pm05 Miniatura A (Brrumario): Expreso Nocturno sobre el viaducto nevado + Bruno mirando adelante — "¿QUÉ HAY ADELANTE?" */
export const ThumbPm05A: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: '#060B16', overflow: 'hidden' }}>
    <svg width="1280" height="720" viewBox="0 0 1280 720" style={{ display: 'block' }}>
      <defs>
        <filter id="tp5a-ink" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.048" numOctaves="3" seed={17} result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="2.1" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
      <g transform="scale(0.667)">
        <MovingExpressTrainBackdrop frame={28} mood="bridge" trainOffsetX={85} trainScale={1.08} speed={1.0} />
      </g>
      <g filter="url(#tp5a-ink)">
        {/* Bruno en primer plano a la izquierda sosteniendo su boleto */}
        <circle cx="290" cy="495" r="210" fill="#F59E0B" opacity="0.16" />
        <TrainCharacter
          role="bruno"
          x={255}
          y={775}
          scale={2.55}
          facing={1}
          expression="anxious"
          frame={28}
          lean={4}
          holdSatchel
          rightArm={{ shoulder: -54, elbow: -22 }}
          noFloorShadow
        />
        <TrainTicketProp x={468} y={562} scale={1.95} rotation={-12} />
      </g>
    </svg>

    <AbsoluteFill
      style={{
        background: 'linear-gradient(180deg, rgba(5,9,18,0.92) 0%, rgba(5,9,18,0.34) 34%, rgba(0,0,0,0) 64%)',
        pointerEvents: 'none',
      }}
    />
    <div
      style={{
        position: 'absolute',
        top: 28,
        left: 38,
        right: 38,
        textAlign: 'center',
        fontFamily: FONTS.serifDisplay,
        fontSize: 96,
        fontWeight: 800,
        color: '#FAF6EE',
        lineHeight: 0.94,
        letterSpacing: '-0.03em',
        textShadow: '0 10px 36px rgba(0,0,0,0.96)',
      }}
    >
      ¿QUÉ HAY <span style={{ color: '#FBBF24', fontStyle: 'italic' }}>ADELANTE?</span>
    </div>
    <FilmGrain opacity={0.055} />
  </AbsoluteFill>
);

/** pm05 Miniatura B (Brrumario): La puerta de hierro de la locomotora entreabierta con fuego + Bruno en shock — "NUNCA TE SENTASTE" */
export const ThumbPm05B: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: '#070B14', overflow: 'hidden' }}>
    <svg width="1280" height="720" viewBox="0 0 1280 720" style={{ display: 'block' }}>
      <defs>
        <filter id="tp5b-ink" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.048" numOctaves="3" seed={23} result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="2.1" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
      <g transform="translate(240 0) scale(0.667)">
        <TrainCorridorBackdrop frame={20} carLabel="" ironDoorEnd warmth={0.35} />
      </g>
      {/* Destello naranja de caldera saliendo por la ranura de la puerta de hierro */}
      <rect x="845" y="215" width="90" height="310" fill="#EA580C" opacity="0.88" />
      <circle cx="890" cy="370" r="245" fill="#F97316" opacity="0.28" />

      <g filter="url(#tp5b-ink)">
        <TrainCharacter
          role="bruno"
          x={900}
          y={755}
          scale={2.48}
          facing={-1}
          expression="shock"
          frame={20}
          holdSatchel
          noFloorShadow
        />
      </g>
    </svg>

    <AbsoluteFill
      style={{
        background: 'linear-gradient(90deg, rgba(5,9,16,0.96) 0%, rgba(5,9,16,0.82) 46%, rgba(5,9,16,0.12) 74%, rgba(0,0,0,0) 100%)',
        pointerEvents: 'none',
      }}
    />
    <AbsoluteFill style={{ justifyContent: 'center', padding: '0 60px', maxWidth: 690 }}>
      <div
        style={{
          fontFamily: FONTS.subtitle,
          fontSize: 24,
          fontWeight: 700,
          letterSpacing: '0.2em',
          color: '#D99B26',
          textTransform: 'uppercase',
          marginBottom: 16,
        }}
      >
        BRRUMARIO · PARÁBOLA
      </div>
      <div
        style={{
          fontFamily: FONTS.serifDisplay,
          fontSize: 104,
          fontWeight: 800,
          color: '#FAF6EE',
          lineHeight: 0.94,
          letterSpacing: '-0.03em',
          textShadow: '0 10px 36px rgba(0,0,0,0.95)',
        }}
      >
        NUNCA TE
      </div>
      <div
        style={{
          fontFamily: FONTS.serifDisplay,
          fontSize: 100,
          fontWeight: 800,
          fontStyle: 'italic',
          color: '#FDE68A',
          lineHeight: 1.0,
          letterSpacing: '-0.03em',
          textShadow: '0 10px 36px rgba(0,0,0,0.95)',
        }}
      >
        SENTASTE
      </div>
    </AbsoluteFill>
    <FilmGrain opacity={0.055} />
  </AbsoluteFill>
);

// ============================================================
// MINIATURAS A/B PARA PM06 — ESPECIAL DE AÑO NUEVO (EL BARCO DE MEDIANOCHE)
// (100% código SVG Puerto Nocturno Año Nuevo, CERO imágenes IA)
// ============================================================

/** pm06 Miniatura A (Brrumario): Barco de Teseo mitad nuevo/viejo bajo fuegos artificiales + Mateo — "¿SIGUES SIENDO TÚ?" */
export const ThumbPm06A: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: '#050914', overflow: 'hidden' }}>
    <svg width="1280" height="720" viewBox="0 0 1280 720" style={{ display: 'block' }}>
      <defs>
        <filter id="tp6a-ink" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.048" numOctaves="3" seed={17} result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="2.1" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
      <g transform="scale(0.667)">
        <NewYearHarborBackdrop frame={28} mood="midnight" fireworks={1.0} showClockTower clockHour={12} clockMin={0} />
      </g>
      <g filter="url(#tp6a-ink)">
        <AnimatedSailboat x={820} y={450} scale={0.95} frame={28} sailsUp newPlanksCount={3} />
        <circle cx="285" cy="495" r="210" fill="#F59E0B" opacity="0.16" />
        <ShipCharacter
          role="mateo"
          x={275}
          y={775}
          scale={2.55}
          facing={1}
          expression="wonder"
          frame={28}
          holdNotebook
          noFloorShadow
        />
      </g>
    </svg>

    <AbsoluteFill
      style={{
        background: 'linear-gradient(180deg, rgba(4,8,18,0.92) 0%, rgba(4,8,18,0.34) 34%, rgba(0,0,0,0) 64%)',
        pointerEvents: 'none',
      }}
    />
    <div
      style={{
        position: 'absolute',
        top: 26,
        left: 34,
        right: 34,
        textAlign: 'center',
        fontFamily: FONTS.serifDisplay,
        fontSize: 92,
        fontWeight: 800,
        color: '#FAF6EE',
        lineHeight: 0.94,
        letterSpacing: '-0.03em',
        textShadow: '0 10px 36px rgba(0,0,0,0.96)',
      }}
    >
      ¿SIGUES <span style={{ color: '#FBBF24', fontStyle: 'italic' }}>SIENDO TÚ?</span>
    </div>
    <FilmGrain opacity={0.055} />
  </AbsoluteFill>
);

/** pm06 Miniatura B (Brrumario): Barco sacando todas las tablas y hundiéndose a las 00:00 — "EL ERROR DEL 1 DE ENERO" */
export const ThumbPm06B: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: '#050914', overflow: 'hidden' }}>
    <svg width="1280" height="720" viewBox="0 0 1280 720" style={{ display: 'block' }}>
      <defs>
        <filter id="tp6b-ink" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.048" numOctaves="3" seed={23} result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="2.1" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
      <g transform="scale(0.667)">
        <NewYearHarborBackdrop frame={22} mood="midnight" fireworks={0.9} showPier={false} />
      </g>
      <g filter="url(#tp6b-ink)">
        <circle cx="940" cy="400" r="245" fill="#F59E0B" opacity="0.2" />
        <AnimatedSailboat x={935} y={445} scale={1.08} frame={22} sailsUp={false} newPlanksCount={0} scatterSinking={0.48} />
      </g>
    </svg>

    <AbsoluteFill
      style={{
        background: 'linear-gradient(90deg, rgba(4,8,16,0.96) 0%, rgba(4,8,16,0.82) 47%, rgba(4,8,16,0.12) 74%, rgba(0,0,0,0) 100%)',
        pointerEvents: 'none',
      }}
    />
    <AbsoluteFill style={{ justifyContent: 'center', padding: '0 60px', maxWidth: 690 }}>
      <div
        style={{
          fontFamily: FONTS.subtitle,
          fontSize: 24,
          fontWeight: 700,
          letterSpacing: '0.2em',
          color: '#F59E0B',
          textTransform: 'uppercase',
          marginBottom: 16,
        }}
      >
        AÑO NUEVO · PARADOJA DE TESEO
      </div>
      <div
        style={{
          fontFamily: FONTS.serifDisplay,
          fontSize: 96,
          fontWeight: 800,
          color: '#FAF6EE',
          lineHeight: 0.96,
          letterSpacing: '-0.03em',
          textShadow: '0 10px 36px rgba(0,0,0,0.95)',
        }}
      >
        EL ERROR DEL
      </div>
      <div
        style={{
          fontFamily: FONTS.serifDisplay,
          fontSize: 96,
          fontWeight: 800,
          fontStyle: 'italic',
          color: '#FDE68A',
          lineHeight: 1.0,
          letterSpacing: '-0.03em',
          textShadow: '0 10px 36px rgba(0,0,0,0.95)',
        }}
      >
        1 DE ENERO
      </div>
    </AbsoluteFill>
    <FilmGrain opacity={0.055} />
  </AbsoluteFill>
);

/** pm07 Miniatura A (Brrumario): Sebastián frente a la palanca del faro encendido con tormenta — "¿Y SI APAGO LA LUZ?" */
export const ThumbPm07A: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: '#050A14', overflow: 'hidden' }}>
    <svg width="1280" height="720" viewBox="0 0 1280 720" style={{ display: 'block' }}>
      <defs>
        <filter id="tp7a-ink" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.044" numOctaves="2" seed={17} result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="1.9" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
      <g transform="scale(0.667)">
        <LanternRoomBackdrop frame={16} lampLit leverDown={0.18} rain={0.85} />
      </g>
      <g filter="url(#tp7a-ink)">
        <LighthouseCharacter
          role="sebastian"
          x={950}
          y={855}
          scale={2.9}
          facing={-1}
          expression="bitter"
          frame={16}
          lookX={-2.2}
          warmRim
          noFloorShadow
        />
      </g>
    </svg>

    <AbsoluteFill
      style={{
        background:
          'linear-gradient(90deg, rgba(5,10,20,0.94) 0%, rgba(5,10,20,0.78) 48%, rgba(5,10,20,0.12) 76%, rgba(0,0,0,0) 100%)',
        pointerEvents: 'none',
      }}
    />
    <AbsoluteFill style={{ justifyContent: 'center', padding: '0 62px', maxWidth: 720 }}>
      <div
        style={{
          fontFamily: FONTS.subtitle,
          fontSize: 23,
          fontWeight: 700,
          letterSpacing: '0.24em',
          color: '#F59E0B',
          marginBottom: 14,
        }}
      >
        BRRUMARIO
      </div>
      <div
        style={{
          fontFamily: FONTS.serifDisplay,
          fontSize: 96,
          fontWeight: 800,
          color: '#FAF6EE',
          lineHeight: 0.96,
          letterSpacing: '-0.03em',
          textShadow: '0 10px 34px rgba(0,0,0,0.95)',
        }}
      >
        ¿Y SI APAGO
      </div>
      <div
        style={{
          fontFamily: FONTS.serifDisplay,
          fontSize: 102,
          fontWeight: 800,
          fontStyle: 'italic',
          color: '#FDE68A',
          lineHeight: 1.0,
          letterSpacing: '-0.03em',
          textShadow: '0 10px 34px rgba(0,0,0,0.95)',
        }}
      >
        LA LUZ?
      </div>
    </AbsoluteFill>
    <FilmGrain opacity={0.055} />
  </AbsoluteFill>
);

/** pm07 Miniatura B (Brrumario): Faro oscuro en el acantilado + barco acercándose a las rocas + fósforo encendido — "NADIE TE APLAUDE" */
export const ThumbPm07B: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: '#050A14', overflow: 'hidden' }}>
    <svg width="1280" height="720" viewBox="0 0 1280 720" style={{ display: 'block' }}>
      <defs>
        <filter id="tp7b-ink" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.044" numOctaves="2" seed={29} result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="1.9" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
      <g transform="scale(0.667)">
        <CliffLighthouseBackdrop frame={20} mood="rescue" beamOn beamAngle={14} rain={0.8} distantBoatX={1480} />
      </g>
      <g filter="url(#tp7b-ink)">
        <LitMatchProp x={1090} y={530} scale={4.2} frame={20} />
      </g>
    </svg>

    <AbsoluteFill
      style={{
        background:
          'linear-gradient(180deg, rgba(5,10,20,0.88) 0%, rgba(5,10,20,0.34) 36%, rgba(5,10,20,0.08) 70%, rgba(5,10,20,0.68) 100%)',
        pointerEvents: 'none',
      }}
    />
    <div
      style={{
        position: 'absolute',
        top: 38,
        left: 56,
        right: 56,
        textAlign: 'center',
        fontFamily: FONTS.subtitle,
        fontSize: 22,
        fontWeight: 700,
        letterSpacing: '0.26em',
        color: '#F59E0B',
      }}
    >
      BRRUMARIO · EL FARERO QUE APAGÓ SU LUZ
    </div>
    <div
      style={{
        position: 'absolute',
        top: 76,
        left: 48,
        right: 48,
        textAlign: 'center',
        fontFamily: FONTS.serifDisplay,
        fontSize: 102,
        fontWeight: 800,
        color: '#FAF6EE',
        lineHeight: 0.96,
        letterSpacing: '-0.03em',
        textShadow: '0 10px 36px rgba(0,0,0,0.95)',
      }}
    >
      NADIE TE APLAUDE
    </div>
    <FilmGrain opacity={0.055} />
  </AbsoluteFill>
);
