import React from 'react';
import { FONTS } from '../fonts';
import { S_INK } from './ShipCharacters';

/**
 * Velero clásico animado con 6 tablas individuales reemplazables (Paradoja de Teseo),
 * velas inflándose con el viento, cabeceo real sobre las olas, y modo "sacar todas las tablas y hundirse".
 */
export const AnimatedSailboat: React.FC<{
  x: number;
  y: number;
  scale?: number;
  frame: number;
  sailsUp?: boolean;
  /** Cuántas de las 6 tablas del casco ya fueron reemplazadas por roble nuevo (0..6) */
  newPlanksCount?: number;
  /** Si > 0, las tablas salen volando a la vez y el barco se hunde (0..1) */
  scatterSinking?: number;
  /** 1 = hacia la derecha, -1 = hacia la izquierda */
  facing?: 1 | -1;
  showLantern?: boolean;
}> = ({
  x,
  y,
  scale = 1,
  frame,
  sailsUp = true,
  newPlanksCount = 0,
  scatterSinking = 0,
  facing = 1,
  showLantern = true,
}) => {
  const bobY = Math.sin(frame * 0.08) * 7 + scatterSinking * 115;
  const tilt = Math.sin(frame * 0.065) * 2.4 + scatterSinking * 19;
  const sailBillow = Math.sin(frame * 0.11) * 14;
  const flicker = 0.92 + Math.sin(frame * 0.25) * 0.08;

  return (
    <g
      transform={`translate(${x.toFixed(1)} ${(y + bobY).toFixed(1)}) rotate(${tilt.toFixed(2)}) scale(${facing * scale} ${scale})`}
    >
      {/* Mástil y vergas */}
      <line x1="0" y1="-295" x2="0" y2="-10" stroke={newPlanksCount >= 5 ? '#B87B42' : '#5A3A28'} strokeWidth="14" strokeLinecap="round" />
      <line x1="0" y1="-295" x2="0" y2="-10" stroke={S_INK} strokeWidth="3" />
      {/* Banderín arriba */}
      <path d={`M 0 -292 Q ${28 + sailBillow * 0.4} -304, ${56 + sailBillow * 0.3} -288 Q 28 -276, 0 -278 Z`} fill="#B9382C" stroke={S_INK} strokeWidth="3" />

      {/* Velas clásicas desplegadas */}
      {sailsUp ? (
        <g>
          {/* Vela mayor */}
          <path
            d={`M 8 -268 Q ${(155 + sailBillow).toFixed(1)} -165, 148 -42 Q 72 -58, 8 -42 Z`}
            fill={newPlanksCount >= 6 ? '#FAF5E8' : '#CFC5B2'}
            stroke={S_INK}
            strokeWidth="4.5"
            strokeLinejoin="round"
          />
          <line x1="8" y1="-42" x2="152" y2="-42" stroke="#6E472B" strokeWidth="7" strokeLinecap="round" />
          {/* Foque delantero */}
          <path
            d={`M -8 -248 Q ${(-122 + sailBillow * 0.4).toFixed(1)} -145, -168 -48 L -8 -48 Z`}
            fill={newPlanksCount >= 6 ? '#F5ECD8' : '#BEB4A1'}
            stroke={S_INK}
            strokeWidth="4.5"
            strokeLinejoin="round"
          />
        </g>
      ) : (
        /* Vela recogida en el muelle */
        <path d="M 8 -58 L 138 -52 L 136 -36 L 8 -36 Z" fill="#C9BFA9" stroke={S_INK} strokeWidth="4" />
      )}

      {/* Farol de proa */}
      {showLantern ? (
        <g transform="translate(178 -48)">
          <circle cx="0" cy="0" r={(42 * flicker).toFixed(1)} fill="#F59E0B" opacity="0.28" />
          <rect x="-8" y="-12" width="16" height="22" rx="3" fill="#FEF08A" stroke={S_INK} strokeWidth="3" />
        </g>
      ) : null}

      {/* Casco base oscuro interior */}
      <path d="M -215 -22 L 225 -22 L 170 64 L -162 64 Z" fill="#231612" stroke={S_INK} strokeWidth="5.5" strokeLinejoin="round" />

      {/* 6 Tablas individuales del casco (se renuevan 1 a 1 o salen volando si scatterSinking > 0) */}
      {[
        { idx: 0, x0: -206, y0: -20, w: 202, h: 25, dx: -120, dy: -65, dr: -24 },
        { idx: 1, x0: 2,    y0: -20, w: 214, h: 25, dx: 135,  dy: -70, dr: 26 },
        { idx: 2, x0: -192, y0: 7,   w: 188, h: 25, dx: -145, dy: -15, dr: -18 },
        { idx: 3, x0: 2,    y0: 7,   w: 196, h: 25, dx: 145,  dy: -20, dr: 22 },
        { idx: 4, x0: -174, y0: 34,  w: 170, h: 26, dx: -105, dy: 30,  dr: -32 },
        { idx: 5, x0: 2,    y0: 34,  w: 176, h: 26, dx: 115,  dy: 28,  dr: 28 },
      ].map((pl) => {
        const isFresh = pl.idx < newPlanksCount;
        const ox = pl.dx * scatterSinking;
        const oy = pl.dy * scatterSinking;
        const rot = pl.dr * scatterSinking;
        return (
          <g key={pl.idx} transform={`translate(${ox.toFixed(1)} ${oy.toFixed(1)}) rotate(${rot.toFixed(1)} ${pl.x0 + pl.w / 2} ${pl.y0 + pl.h / 2})`}>
            <rect
              x={pl.x0}
              y={pl.y0}
              width={pl.w}
              height={pl.h}
              rx="3"
              fill={isFresh ? '#C58747' : '#4E3426'}
              stroke={S_INK}
              strokeWidth="3.8"
            />
            {isFresh ? (
              <line x1={pl.x0 + 16} y1={pl.y0 + 12} x2={pl.x0 + pl.w - 18} y2={pl.y0 + 12} stroke="#E8B979" strokeWidth="2.5" opacity="0.7" />
            ) : (
              /* Rasguño / parche viejo */
              <line x1={pl.x0 + 24} y1={pl.y0 + 14} x2={pl.x0 + pl.w - 40} y2={pl.y0 + 10} stroke="#2B1C14" strokeWidth="2.8" opacity="0.75" />
            )}
          </g>
        );
      })}

      {/* Borda dorada */}
      <line x1="-218" y1="-22" x2="228" y2="-22" stroke="#D99B26" strokeWidth="6" strokeLinecap="round" />
    </g>
  );
};

/** Fondo del Puerto Nocturno de Año Nuevo con cielo estrellado, fuegos artificiales animados, olas y torre de reloj */
export const NewYearHarborBackdrop: React.FC<{
  frame: number;
  mood?: 'pre_midnight' | 'midnight' | 'dawn';
  fireworks?: number;
  showClockTower?: boolean;
  clockHour?: number;
  clockMin?: number;
  showPier?: boolean;
}> = ({
  frame,
  mood = 'pre_midnight',
  fireworks = 0,
  showClockTower = false,
  clockHour = 11,
  clockMin = 30,
  showPier = true,
}) => {
  const isDawn = mood === 'dawn';
  const waveShift = (frame * 3.5) % 240;

  return (
    <g>
      <defs>
        <linearGradient id={`nySky-${mood}`} x1="0" y1="0" x2="0" y2="1">
          {isDawn ? (
            <>
              <stop offset="0%" stopColor="#172440" />
              <stop offset="55%" stopColor="#85586F" />
              <stop offset="88%" stopColor="#EB9E67" />
              <stop offset="100%" stopColor="#FEF08A" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#040812" />
              <stop offset="58%" stopColor="#091326" />
              <stop offset="100%" stopColor="#12233E" />
            </>
          )}
        </linearGradient>
      </defs>

      <rect x="-40" y="-40" width="2000" height="720" fill={`url(#nySky-${mood})`} />

      {/* Estrellas o sol del 1 de enero */}
      {isDawn ? (
        <g>
          <circle cx="960" cy="560" r="280" fill="#FEF08A" opacity="0.22" />
          <circle cx="960" cy="560" r="135" fill="#FDE68A" opacity="0.78" />
        </g>
      ) : (
        <g>
          <circle cx="1630" cy="155" r="105" fill="#E2E8F0" opacity="0.08" />
          <circle cx="1630" cy="155" r="46" fill="#FAF5E4" opacity="0.86" />
          {Array.from({ length: 30 }, (_, i) => (
            <circle key={i} cx={(i * 67 + 35) % 1880} cy={(i * 41 + 24) % 380} r={i % 3 === 0 ? 2.5 : 1.6} fill="#E2E8F0" opacity="0.58" />
          ))}
        </g>
      )}

      {/* Fuegos artificiales dorados animados en el cielo nocturno */}
      {fireworks > 0
        ? [
            { cx: 360,  cy: 215, maxR: 135, col: '#FBBF24', phase: 0 },
            { cx: 980,  cy: 175, maxR: 165, col: '#FEF08A', phase: 18 },
            { cx: 1520, cy: 230, maxR: 145, col: '#FB923C', phase: 34 },
            { cx: 680,  cy: 280, maxR: 110, col: '#FDE68A', phase: 48 },
          ].map((fw, fi) => {
            const p = ((frame + fw.phase) % 72) / 72;
            const r = 18 + Math.sin(p * Math.PI * 0.65) * fw.maxR;
            const op = Math.sin(p * Math.PI) * fireworks;
            return (
              <g key={fi} transform={`translate(${fw.cx} ${fw.cy})`} opacity={op.toFixed(3)}>
                <circle cx="0" cy="0" r={(r * 1.15).toFixed(1)} fill={fw.col} opacity="0.12" />
                {Array.from({ length: 14 }, (_, k) => {
                  const a = (k * Math.PI * 2) / 14;
                  const x1 = Math.cos(a) * (r * 0.25);
                  const y1 = Math.sin(a) * (r * 0.25);
                  const x2 = Math.cos(a) * r;
                  const y2 = Math.sin(a) * r + p * 26;
                  return (
                    <g key={k}>
                      <line x1={x1.toFixed(1)} y1={y1.toFixed(1)} x2={x2.toFixed(1)} y2={y2.toFixed(1)} stroke={fw.col} strokeWidth="3.2" strokeLinecap="round" strokeDasharray="12 10" />
                      <circle cx={x2.toFixed(1)} cy={y2.toFixed(1)} r="3.8" fill="#FFFFFF" />
                    </g>
                  );
                })}
              </g>
            );
          })
        : null}

      {/* Silueta de ciudad portuaria lejana con lucecitas cálidas */}
      <path
        d="M -40 600 L -40 520 L 140 520 L 140 470 L 290 470 L 290 515 L 480 515 L 480 485 L 620 485 L 620 545 L 1280 545 L 1280 490 L 1460 490 L 1460 460 L 1660 460 L 1660 510 L 1960 510 L 1960 600 Z"
        fill={isDawn ? '#261E31' : '#060A14'}
      />
      {Array.from({ length: 20 }, (_, i) => (
        <rect key={i} x={40 + i * 95} y={530 + (i % 3) * 14} width="12" height="14" fill="#F59E0B" opacity={isDawn ? 0.22 : 0.48} />
      ))}

      {/* Torre del reloj del puerto (opcional) */}
      {showClockTower ? (
        <g transform="translate(1540 165)">
          <rect x="-78" y="80" width="156" height="360" fill="#131926" stroke={S_INK} strokeWidth="5" />
          <polygon points="-92,80 0,-25 92,80" fill="#1B2233" stroke="#D99B26" strokeWidth="4" />
          <circle cx="0" cy="185" r="56" fill="#FAF5E4" stroke="#D99B26" strokeWidth="7" />
          <line
            x1="0"
            y1="185"
            x2="0"
            y2="152"
            stroke={S_INK}
            strokeWidth="5.5"
            strokeLinecap="round"
            transform={`rotate(${(clockHour % 12) * 30 + clockMin * 0.5} 0 185)`}
          />
          <line
            x1="0"
            y1="185"
            x2="0"
            y2="140"
            stroke="#991B1B"
            strokeWidth="4"
            strokeLinecap="round"
            transform={`rotate(${clockMin * 6} 0 185)`}
          />
          <circle cx="0" cy="185" r="5" fill="#D99B26" />
        </g>
      ) : null}

      {/* Mar nocturno con olas animadas y reflejos dorados */}
      <rect x="-40" y="595" width="2000" height="520" fill={isDawn ? '#2E2B42' : '#0A162B'} />
      {fireworks > 0
        ? [360, 980, 1520].map((rx, i) => (
            <ellipse key={i} cx={rx} cy={660 + (i % 2) * 35} rx="165" ry="18" fill="#F59E0B" opacity={(0.18 * fireworks).toFixed(2)} />
          ))
        : null}
      {/* Líneas de olas moviéndose */}
      {[645, 705, 770].map((wy, row) => (
        <path
          key={row}
          d={`M ${-240 + (waveShift * (row % 2 === 0 ? 1 : -1))} ${wy} ${Array.from({ length: 12 }, (_, k) => `q 60 -12 120 0 t 120 0`).join(' ')}`}
          fill="none"
          stroke={isDawn ? '#FDE68A' : '#334E73'}
          strokeWidth="4"
          opacity="0.34"
        />
      ))}

      {/* Muelle de tablones de madera en primer plano */}
      {showPier ? (
        <g>
          <rect x="-40" y="795" width="2000" height="320" fill="#231612" stroke={S_INK} strokeWidth="6" />
          {[848, 912, 982].map((py, i) => (
            <line key={i} x1="-40" y1={py} x2="1960" y2={py} stroke="#110A08" strokeWidth="4" opacity="0.72" />
          ))}
          {/* Bolardos de amarre */}
          {[220, 1700].map((bx, i) => (
            <g key={i} transform={`translate(${bx} 795)`}>
              <rect x="-26" y="-44" width="52" height="54" rx="8" fill="#334155" stroke={S_INK} strokeWidth="4.5" />
              <rect x="-34" y="-52" width="68" height="16" rx="5" fill="#475569" stroke={S_INK} strokeWidth="4" />
            </g>
          ))}
        </g>
      ) : null}
    </g>
  );
};

/** Astillero antiguo de madera de Don Gabriel abierto hacia el puerto */
export const ShipyardWorkshopBackdrop: React.FC<{ frame: number }> = ({ frame }) => {
  const sway = Math.sin(frame * 0.1) * 3.5;
  const flicker = 0.94 + Math.sin(frame * 0.24) * 0.06;
  return (
    <g>
      <rect x="-40" y="-40" width="2000" height="860" fill="#221511" />
      {Array.from({ length: 18 }, (_, i) => (
        <rect key={i} x={i * 112} y="0" width="8" height="820" fill="#130B09" opacity="0.55" />
      ))}
      {/* Gran portón abierto hacia el mar nocturno */}
      <rect x="1140" y="135" width="660" height="665" fill="#071022" stroke="#8B5A2B" strokeWidth="10" />
      <rect x="1140" y="590" width="660" height="210" fill="#0C1B33" />
      <circle cx="1590" cy="245" r="36" fill="#FAF5E4" opacity="0.82" />
      {/* Banco de carpintero a la izquierda con tablas de roble */}
      <rect x="110" y="640" width="680" height="36" rx="6" fill="#6E4427" stroke={S_INK} strokeWidth="5" />
      <rect x="160" y="676" width="38" height="165" fill="#4E2F1A" stroke={S_INK} strokeWidth="4.5" />
      <rect x="700" y="676" width="38" height="165" fill="#4E2F1A" stroke={S_INK} strokeWidth="4.5" />
      {/* Tablas apiladas y cepillo de carpintero */}
      <rect x="170" y="610" width="260" height="28" rx="3" fill="#B87B42" stroke={S_INK} strokeWidth="4" />
      <rect x="490" y="595" width="120" height="44" rx="8" fill="#5A3620" stroke={S_INK} strokeWidth="4" />
      {/* Lámparas colgantes del taller */}
      {[460, 960].map((lx, i) => (
        <g key={i} transform={`translate(${lx} 0) rotate(${sway.toFixed(2)})`}>
          <line x1="0" y1="0" x2="0" y2="145" stroke="#B4822C" strokeWidth="5" />
          <circle cx="0" cy="175" r={(210 * flicker).toFixed(1)} fill="#F59E0B" opacity="0.18" />
          <polygon points="-48,145 48,145 30,185 -30,185" fill="#FEF08A" stroke={S_INK} strokeWidth="4" />
        </g>
      ))}
      <rect x="-40" y="800" width="2000" height="310" fill="#18100D" stroke={S_INK} strokeWidth="5" />
    </g>
  );
};
