import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { HandInkedCharacter } from './HandInkedCharacter';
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

export const ThumbPm01: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: '#1C1917', overflow: 'hidden' }}>
    <Img
      src={staticFile('thumbs/pm01_workshop.jpg')}
      style={{
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        filter: 'brightness(0.42) contrast(1.22) saturate(0.82)',
        transform: 'scale(1.06)',
      }}
    />
    <AbsoluteFill
      style={{
        background:
          'linear-gradient(90deg, rgba(28,25,23,0.94) 0%, rgba(28,25,23,0.72) 56%, rgba(180,83,9,0.34) 100%)',
      }}
    />
    {/* Botella de agua gigante Hand-Inked (500 g) */}
    <svg
      width="320"
      height="480"
      viewBox="0 0 200 300"
      style={{ position: 'absolute', right: 118, top: 108, transform: 'rotate(8deg)', filter: 'drop-shadow(10px 14px 0 #18181B)' }}
    >
      <rect x="74" y="18" width="52" height="28" rx="6" fill="#1D4ED8" stroke="#18181B" strokeWidth="8" />
      <path d="M 78 46 L 122 46 L 146 92 L 54 92 Z" fill="#E0F2FE" stroke="#18181B" strokeWidth="8" />
      <rect x="46" y="92" width="108" height="178" rx="20" fill="#E0F2FE" stroke="#18181B" strokeWidth="8" />
      <path d="M 52 146 Q 100 162 148 146 L 148 250 Q 148 264 134 264 L 66 264 Q 52 264 52 250 Z" fill="#38BDF8" />
      <rect x="64" y="110" width="14" height="110" rx="7" fill="#FFFFFF" opacity="0.65" />
      <rect x="46" y="92" width="108" height="178" rx="20" fill="none" stroke="#18181B" strokeWidth="8" />
      <rect x="46" y="156" width="108" height="54" fill="#FAF6EE" stroke="#18181B" strokeWidth="7" />
      <text x="100" y="194" textAnchor="middle" fill="#1C1917" fontSize="30" fontWeight="800" fontFamily={FONTS.display}>
        500 g
      </text>
    </svg>
    <AbsoluteFill style={{ justifyContent: 'center', padding: '0 68px', maxWidth: 860 }}>
      <div
        style={{
          display: 'inline-block',
          alignSelf: 'flex-start',
          backgroundColor: '#D97706',
          border: '6px solid #18181B',
          boxShadow: '7px 7px 0 #18181B',
          color: '#FFFDF8',
          fontFamily: FONTS.display,
          fontSize: 38,
          fontWeight: 800,
          padding: '8px 24px',
          marginBottom: 20,
          transform: 'rotate(-2deg)',
        }}
      >
        PARÁBOLA • ANSIEDAD
      </div>
      <div
        style={{
          fontFamily: FONTS.serifDisplay,
          fontSize: 112,
          fontWeight: 800,
          color: '#FAF6EE',
          lineHeight: 0.94,
          letterSpacing: '-0.03em',
          ...TEXT_STROKE,
        }}
      >
        SUÉLTALA
      </div>
      <div
        style={{
          fontFamily: FONTS.serifDisplay,
          fontSize: 102,
          fontWeight: 800,
          color: '#FACC15',
          lineHeight: 0.98,
          letterSpacing: '-0.03em',
          ...TEXT_STROKE,
        }}
      >
        ESTA NOCHE
      </div>
    </AbsoluteFill>
    <FilmGrain opacity={0.07} />
  </AbsoluteFill>
);
