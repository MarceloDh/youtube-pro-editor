import React from 'react';
import { FONTS } from '../fonts';
import { T_INK } from './TrainCharacters';

/**
 * Tren Expreso Nocturno Invernal COMPLETO en movimiento real:
 * - Ruedas con radios girando + biela metálica sincronizada
 * - Columna de vapor blanco flotando hacia atrás
 * - Foco delantero con haz volumétrico sobre vías nevadas
 * - 3 capas de paralaje (montañas nevadas, bosque de pinos, nieve diagonal)
 */
export const MovingExpressTrainBackdrop: React.FC<{
  frame: number;
  mood?: 'night' | 'bridge' | 'dawn' | 'braking';
  trainOffsetX?: number;
  trainScale?: number;
  speed?: number;
}> = ({ frame, mood = 'night', trainOffsetX = 0, trainScale = 1, speed = 1 }) => {
  const isDawn = mood === 'dawn';
  const isBridge = mood === 'bridge';
  const isBraking = mood === 'braking';

  const wheelAng = frame * 0.34 * speed;
  const rodX = Math.cos(wheelAng) * 14;
  const rodY = Math.sin(wheelAng) * 14;
  const mtnShift = (frame * 1.1 * speed) % 1920;
  const treeShift = (frame * 5.2 * speed) % 1920;
  const trackShift = (frame * 14.0 * speed) % 96;
  const flicker = 0.92 + Math.sin(frame * 0.25) * 0.08;

  return (
    <g>
      <defs>
        <linearGradient id={`trSky-${mood}`} x1="0" y1="0" x2="0" y2="1">
          {isDawn ? (
            <>
              <stop offset="0%" stopColor="#1B2845" />
              <stop offset="52%" stopColor="#7C536B" />
              <stop offset="86%" stopColor="#E69F6E" />
              <stop offset="100%" stopColor="#FDE68A" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#050914" />
              <stop offset="55%" stopColor="#0C172D" />
              <stop offset="100%" stopColor="#172844" />
            </>
          )}
        </linearGradient>
      </defs>

      {/* Cielo nocturno / amanecer */}
      <rect x="-40" y="-40" width="2000" height="840" fill={`url(#trSky-${mood})`} />

      {/* Luna llena o sol saliente */}
      {isDawn ? (
        <g>
          <circle cx="1520" cy="480" r="240" fill="#FEF08A" opacity="0.2" />
          <circle cx="1520" cy="480" r="120" fill="#FDE68A" opacity="0.72" />
        </g>
      ) : (
        <g>
          <circle cx="1560" cy="185" r="128" fill="#E2E8F0" opacity="0.09" />
          <circle cx="1560" cy="185" r="56" fill="#FAF5E4" opacity="0.88" />
          {Array.from({ length: 24 }, (_, i) => (
            <circle key={i} cx={(i * 89 + 40) % 1880} cy={(i * 53 + 22) % 320} r={i % 3 === 0 ? 2.6 : 1.7} fill="#E2E8F0" opacity="0.55" />
          ))}
        </g>
      )}

      {/* Capa 1: Cordillera nevada en paralaje lento */}
      {[0, 1].map((rep) => (
        <g key={`mtn-${rep}`} transform={`translate(${(rep * 1920 - mtnShift).toFixed(1)} 0)`}>
          <path
            d="M 0 650 L 210 350 L 420 510 L 680 280 L 960 475 L 1240 310 L 1540 490 L 1780 340 L 1920 450 L 1920 720 L 0 720 Z"
            fill={isDawn ? '#382B41' : '#101C34'}
          />
          {/* Picos nevados */}
          {[
            '210,350 155,425 255,418',
            '680,280 612,375 740,368',
            '1240,310 1175,392 1300,388',
            '1780,340 1720,415 1835,410',
          ].map((pts, i) => (
            <polygon key={i} points={pts} fill={isDawn ? '#F8DFC6' : '#CBD5E1'} opacity="0.45" />
          ))}
        </g>
      ))}

      {/* Capa 2: Pinos invernales pasando en paralaje medio */}
      {[0, 1].map((rep) => (
        <g key={`tr-${rep}`} transform={`translate(${(rep * 1920 - treeShift).toFixed(1)} 0)`}>
          {Array.from({ length: 16 }, (_, i) => {
            const tx = i * 124 + (i % 3) * 18;
            const h = 115 + (i % 4) * 32;
            const yBase = isBridge ? 830 : 740;
            return (
              <polygon
                key={i}
                points={`${tx},${yBase - h} ${tx - 38},${yBase} ${tx + 38},${yBase}`}
                fill={isDawn ? '#1F2030' : '#08101E'}
              />
            );
          })}
        </g>
      ))}

      {/* Viaducto de piedra con arcos o terraplén nevado */}
      {isBridge ? (
        <g>
          {/* Río helado abajo reflejando la luna */}
          <rect x="-40" y="830" width="2000" height="290" fill="#0A1426" />
          <ellipse cx="1450" cy="960" rx="220" ry="26" fill="#E2E8F0" opacity="0.14" />
          {/* Estructura del viaducto de piedra */}
          <rect x="-40" y="685" width="2000" height="44" fill="#2A2F3D" stroke={T_INK} strokeWidth="4" />
          {Array.from({ length: 7 }, (_, i) => {
            const ax = -40 + i * 310;
            return (
              <g key={i} transform={`translate(${ax} 728)`}>
                <path d="M 0 0 L 310 0 L 310 380 L 250 380 L 250 135 A 95 95 0 0 0 60 135 L 60 380 L 0 380 Z" fill="#1B2130" stroke={T_INK} strokeWidth="4" />
                <path d="M 60 135 A 95 95 0 0 1 250 135" fill="none" stroke="#475569" strokeWidth="4" opacity="0.5" />
              </g>
            );
          })}
        </g>
      ) : (
        <g>
          <rect x="-40" y="690" width="2000" height="420" fill={isDawn ? '#2E2A38' : '#0D1526'} stroke={T_INK} strokeWidth="4" />
          {/* Nieve acumulada en el terraplén */}
          <path d="M -40 735 Q 480 715, 960 735 Q 1440 755, 1960 728 L 1960 1120 L -40 1120 Z" fill={isDawn ? '#5C4D5D' : '#18253E'} opacity="0.7" />
        </g>
      )}

      {/* Vía férrea con durmientes en movimiento */}
      <rect x="-40" y="676" width="2000" height="14" fill="#334155" stroke={T_INK} strokeWidth="3" />
      {Array.from({ length: 24 }, (_, i) => (
        <rect key={i} x={i * 96 - trackShift} y="684" width="32" height="10" fill="#1E1818" />
      ))}

      {/* === EL TREN EXPRESO EN MOVIMIENTO REAL === */}
      <g transform={`translate(${(960 + trainOffsetX).toFixed(1)} 678) scale(${trainScale}) translate(-960 -678)`}>
        {/* Haz volumétrico del foco delantero iluminando las vías */}
        <polygon
          points="1540,548 1980,445 1980,695 1540,582"
          fill="#FEF08A"
          opacity={isDawn ? 0.14 : 0.28 * flicker}
        />

        {/* Columna de vapor blanco saliendo de la chimenea hacia atrás */}
        {Array.from({ length: 10 }, (_, k) => {
          const p = ((frame * 0.036 * speed) + k * 0.1) % 1;
          const sx = 1485 - p * 820;
          const sy = 455 - p * 175 - Math.sin(p * 6 + k) * 14;
          const sr = 22 + p * 68;
          const op = Math.sin(p * Math.PI) * (isDawn ? 0.34 : 0.42);
          return <circle key={k} cx={sx.toFixed(1)} cy={sy.toFixed(1)} r={sr.toFixed(1)} fill="#E2E8F0" opacity={op.toFixed(3)} />;
        })}

        {/* 3 Vagones de pasajeros clásicos con ventanas iluminadas cálidas */}
        {[120, 480, 840].map((vx, vi) => (
          <g key={vi} transform={`translate(${vx} 492)`}>
            {/* Enganche */}
            <rect x="342" y="132" width="24" height="12" fill="#0F172A" stroke={T_INK} strokeWidth="2.5" />
            {/* Techo curvo con nieve arriba */}
            <path d="M 6 12 Q 170 -10, 336 12 L 342 26 L 0 26 Z" fill="#171C28" stroke={T_INK} strokeWidth="4" />
            <path d="M 14 8 Q 170 -12, 328 8" fill="none" stroke="#E2E8F0" strokeWidth="5" opacity="0.65" />
            {/* Cuerpo del vagón de madera burdeos/nogal */}
            <rect x="4" y="26" width="334" height="122" rx="6" fill="#471C24" stroke={T_INK} strokeWidth="4.5" />
            <rect x="4" y="114" width="334" height="10" fill="#D99B26" stroke={T_INK} strokeWidth="2.5" />
            {/* 5 Ventanas cálidas iluminadas con siluetas sutiles */}
            {Array.from({ length: 5 }, (_, wi) => (
              <g key={wi} transform={`translate(${24 + wi * 60} 44)`}>
                <rect x="0" y="0" width="44" height="52" rx="6" fill="#FEF08A" opacity={0.86 * flicker} stroke="#D99B26" strokeWidth="3" />
                {(vi + wi) % 2 === 0 ? (
                  <ellipse cx="22" cy="36" rx="11" ry="15" fill="#2A1515" opacity="0.45" />
                ) : null}
              </g>
            ))}
            {/* Ruedas del vagón girando */}
            {[56, 114, 228, 286].map((wx, ridx) => (
              <g key={ridx} transform={`translate(${wx} 166)`}>
                <circle cx="0" cy="0" r="18" fill="#1E293B" stroke={T_INK} strokeWidth="4" />
                <line
                  x1={Math.cos(wheelAng * 1.4) * 14}
                  y1={Math.sin(wheelAng * 1.4) * 14}
                  x2={-Math.cos(wheelAng * 1.4) * 14}
                  y2={-Math.sin(wheelAng * 1.4) * 14}
                  stroke="#94A3B8"
                  strokeWidth="2.5"
                />
                <circle cx="0" cy="0" r="5" fill="#D99B26" />
              </g>
            ))}
          </g>
        ))}

        {/* Ténder de carbón */}
        <g transform="translate(1196 520)">
          <path d="M 16 14 Q 65 -20, 128 14 Z" fill="#11131A" stroke={T_INK} strokeWidth="4" />
          <rect x="4" y="14" width="136" height="106" rx="5" fill="#182030" stroke={T_INK} strokeWidth="4.5" />
          <rect x="4" y="88" width="136" height="8" fill="#D99B26" />
          {[36, 108].map((wx, i) => (
            <circle key={i} cx={wx} cy="138" r="18" fill="#1E293B" stroke={T_INK} strokeWidth="4" />
          ))}
        </g>

        {/* LOCOMOTORA DE VAPOR CLÁSICA */}
        <g transform="translate(1344 460)">
          {/* Cabina trasera con resplandor naranja de caldera */}
          <rect x="0" y="20" width="96" height="145" rx="4" fill="#192132" stroke={T_INK} strokeWidth="4.5" />
          <path d="M -8 20 L 106 20 L 100 6 L -4 6 Z" fill="#0F172A" stroke={T_INK} strokeWidth="4" />
          <rect x="18" y="44" width="58" height="48" rx="6" fill="#F97316" opacity={0.85 * flicker} stroke="#D99B26" strokeWidth="3.5" />

          {/* Caldera cilíndrica con anillos de latón */}
          <rect x="92" y="54" width="130" height="94" rx="14" fill="#131926" stroke={T_INK} strokeWidth="4.5" />
          <line x1="126" y1="54" x2="126" y2="148" stroke="#D99B26" strokeWidth="4" />
          <line x1="168" y1="54" x2="168" y2="148" stroke="#D99B26" strokeWidth="4" />
          {/* Domo de latón + Chimenea */}
          <path d="M 118 54 A 18 22 0 0 1 154 54 Z" fill="#B4822C" stroke={T_INK} strokeWidth="3.5" />
          <path d="M 176 54 L 182 2 L 208 2 L 214 54 Z" fill="#1E293B" stroke={T_INK} strokeWidth="4" />
          <rect x="176" y="0" width="38" height="10" rx="3" fill="#D99B26" stroke={T_INK} strokeWidth="3" />
          {/* Foco frontal encendido */}
          <rect x="218" y="68" width="18" height="32" rx="4" fill="#FEF08A" stroke={T_INK} strokeWidth="3.5" />
          {/* Quitapiedras (cowcatcher) */}
          <polygon points="214,160 256,216 206,216" fill="#1E293B" stroke={T_INK} strokeWidth="4" />

          {/* 3 Ruedas motrices grandes con radios + biela animada */}
          {[42, 110, 178].map((wx, wi) => (
            <g key={wi} transform={`translate(${wx} 190)`}>
              <circle cx="0" cy="0" r="28" fill="#6B1C2A" stroke={T_INK} strokeWidth="4.5" />
              <circle cx="0" cy="0" r="20" fill="#182030" stroke="#94A3B8" strokeWidth="2.5" />
              {[0, 1, 2, 3].map((si) => {
                const a = wheelAng + (si * Math.PI) / 4;
                return (
                  <line
                    key={si}
                    x1={(Math.cos(a) * 19).toFixed(1)}
                    y1={(Math.sin(a) * 19).toFixed(1)}
                    x2={(-Math.cos(a) * 19).toFixed(1)}
                    y2={(-Math.sin(a) * 19).toFixed(1)}
                    stroke="#CBD5E1"
                    strokeWidth="2.6"
                  />
                );
              })}
              <circle cx="0" cy="0" r="6" fill="#D99B26" stroke={T_INK} strokeWidth="2" />
            </g>
          ))}

          {/* Biela metálica animada conectando las 3 ruedas */}
          <line
            x1={(42 + rodX).toFixed(1)}
            y1={(190 + rodY).toFixed(1)}
            x2={(178 + rodX).toFixed(1)}
            y2={(190 + rodY).toFixed(1)}
            stroke="#E2E8F0"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <line
            x1={(42 + rodX).toFixed(1)}
            y1={(190 + rodY).toFixed(1)}
            x2={(178 + rodX).toFixed(1)}
            y2={(190 + rodY).toFixed(1)}
            stroke={T_INK}
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Chispas naranjas si está frenando */}
          {isBraking
            ? Array.from({ length: 14 }, (_, sp) => {
                const spP = ((frame * 0.14) + sp * 0.17) % 1;
                const spX = 42 + (sp % 3) * 68 - spP * 110;
                const spY = 216 - Math.sin(spP * Math.PI) * (24 + (sp % 4) * 12);
                return <circle key={sp} cx={spX.toFixed(1)} cy={spY.toFixed(1)} r={3.5 * (1 - spP)} fill="#FDE047" opacity={1 - spP} />;
              })
            : null}
        </g>
      </g>

      {/* Nieve cayendo en primer plano */}
      {!isDawn
        ? Array.from({ length: 42 }, (_, i) => {
            const nx = ((i * 59 - frame * (6 + (i % 3) * 2)) % 2000 + 2000) % 2000 - 40;
            const ny = (i * 83 + frame * (5 + (i % 3))) % 1080;
            return <circle key={i} cx={nx.toFixed(1)} cy={ny.toFixed(1)} r={i % 4 === 0 ? 3.8 : 2.3} fill="#FAF6EE" opacity="0.58" />;
          })
        : null}
    </g>
  );
};

/**
 * Interior de vagón clásico en movimiento real:
 * paisaje invernal nevado deslizándose tras las ventanas + lámparas oscilantes.
 */
export const TrainCarBackdrop: React.FC<{
  frame: number;
  variant?: 'vagon_12' | 'vagon_4' | 'vagon_1' | 'vagon_4_dawn';
  speed?: number;
  showTable?: boolean;
}> = ({ frame, variant = 'vagon_4', speed = 1, showTable = true }) => {
  const isDawn = variant === 'vagon_4_dawn';
  const isLux = variant === 'vagon_1';
  const isCold = variant === 'vagon_12';
  const lampSwing = Math.sin(frame * 0.11) * 4.2;
  const flicker = 0.94 + Math.sin(frame * 0.24) * 0.06;
  const passX = (frame * 7.5 * speed) % 900;

  const wallCol = isLux ? '#1A1F2E' : isCold ? '#1F1B24' : '#321D16';
  const trimCol = isLux ? '#EAB308' : '#C9963B';

  return (
    <g>
      {/* Pared de madera de nogal / paneles elegantes */}
      <rect x="-40" y="-40" width="2000" height="820" fill={wallCol} />
      {Array.from({ length: 18 }, (_, i) => (
        <rect key={i} x={i * 112} y="0" width="6" height="780" fill="#0C0E14" opacity="0.28" />
      ))}

      {/* 3 Ventanas grandes con paisaje invernal DESLIZÁNDOSE afuera */}
      {[120, 710, 1300].map((wx, wi) => (
        <g key={wi} transform={`translate(${wx} 135)`}>
          <defs>
            <clipPath id={`winClip-${variant}-${wi}`}>
              <rect x="0" y="0" width="500" height="390" rx="14" />
            </clipPath>
          </defs>
          <rect x="0" y="0" width="500" height="390" rx="14" fill={isDawn ? '#7C5A6E' : '#091122'} />
          <g clipPath={`url(#winClip-${variant}-${wi})`}>
            {isDawn ? (
              <rect x="0" y="180" width="500" height="220" fill="#E8A878" opacity="0.65" />
            ) : null}
            {/* Montañas y pinos deslizándose continuamente */}
            {[0, 1].map((rep) => (
              <g key={rep} transform={`translate(${(rep * 900 - passX).toFixed(1)} 0)`}>
                <polygon points="0,390 150,170 330,275 560,150 760,260 900,190 900,390" fill={isDawn ? '#382B41' : '#13203A'} />
                {[70, 210, 390, 520, 680, 820].map((px, pi) => (
                  <polygon key={pi} points={`${px},245 ${px - 28},390 ${px + 28},390`} fill={isDawn ? '#231D2B' : '#080F1E'} />
                ))}
              </g>
            ))}
            {/* Nieve cayendo por fuera del vidrio */}
            {Array.from({ length: 14 }, (_, k) => {
              const sx = ((k * 43 - frame * 8 * speed) % 500 + 500) % 500;
              const sy = (k * 61 + frame * 4) % 390;
              return <circle key={k} cx={sx.toFixed(1)} cy={sy.toFixed(1)} r="2.8" fill="#FAF6EE" opacity="0.62" />;
            })}
            {/* Reflejo diagonal del cristal */}
            <polygon points="40,0 115,0 0,210 0,120" fill="#FAF6EE" opacity="0.07" />
          </g>
          {/* Cortinas laterales y marco dorado */}
          <rect x="0" y="0" width="48" height="390" fill={isLux ? '#2D223B' : '#5D1A25'} stroke={T_INK} strokeWidth="3.5" />
          <rect x="452" y="0" width="48" height="390" fill={isLux ? '#2D223B' : '#5D1A25'} stroke={T_INK} strokeWidth="3.5" />
          <rect x="0" y="0" width="500" height="390" rx="14" fill="none" stroke={trimCol} strokeWidth="7" />
        </g>
      ))}

      {/* Portaequipajes superior de latón */}
      <line x1="80" y1="88" x2="1840" y2="88" stroke={trimCol} strokeWidth="6" />
      {[180, 660, 1260, 1740].map((bx, i) => (
        <line key={i} x1={bx} y1="88" x2={bx} y2="128" stroke={trimCol} strokeWidth="5" />
      ))}

      {/* Lámparas colgantes de bronce oscilando con el movimiento del tren */}
      {[655, 1245].map((lx, i) => (
        <g key={i} transform={`translate(${lx} 0) rotate(${lampSwing.toFixed(2)})`}>
          <line x1="0" y1="0" x2="0" y2="112" stroke={trimCol} strokeWidth="5" />
          <circle cx="0" cy="140" r={(165 * flicker).toFixed(1)} fill="#F59E0B" opacity={isCold ? 0.1 : 0.22} />
          <polygon points="-40,112 40,112 26,154 -26,154" fill={isLux ? '#FEF9C3' : '#FDE68A'} stroke={T_INK} strokeWidth="3.5" />
        </g>
      ))}

      {/* Zócalo y suelo del vagón */}
      <rect x="-40" y="765" width="2000" height="350" fill="#181216" stroke={T_INK} strokeWidth="5" />
      <rect x="-40" y="810" width="2000" height="220" fill={isLux ? '#3B1828' : '#581A24'} opacity="0.88" />
      <line x1="-40" y1="825" x2="1960" y2="825" stroke={trimCol} strokeWidth="4" />

      {/* Mesa de vagón con asientos acolchados (opcional) */}
      {showTable ? (
        <g transform="translate(960 775)">
          {/* Asientos acolchados frente a frente */}
          <rect x="-320" y="-175" width="135" height="175" rx="14" fill={isLux ? '#2B3552' : '#631D28'} stroke={T_INK} strokeWidth="4.5" />
          <rect x="185" y="-175" width="135" height="175" rx="14" fill={isLux ? '#2B3552' : '#631D28'} stroke={T_INK} strokeWidth="4.5" />
          {/* Mesa central de madera o mantel blanco */}
          <rect x="-155" y="-108" width="310" height="24" rx="5" fill={isLux ? '#FAF6EE' : '#5A3422'} stroke={T_INK} strokeWidth="4" />
          {isLux ? <path d="M -150 -84 L 150 -84 L 142 -28 L -142 -28 Z" fill="#F1ECE1" stroke={T_INK} strokeWidth="3.5" /> : null}
          <rect x="-16" y="-84" width="32" height="84" fill="#3A2016" stroke={T_INK} strokeWidth="4" />
          {/* Lámpara pequeña de mesa */}
          <rect x="-8" y="-168" width="16" height="60" fill="#B4822C" stroke={T_INK} strokeWidth="3" />
          <polygon points="-32,-168 32,-168 20,-206 -20,-206" fill="#FEF08A" stroke={T_INK} strokeWidth="3.5" />
          <circle cx="0" cy="-185" r={(95 * flicker).toFixed(1)} fill="#F59E0B" opacity="0.2" />
        </g>
      ) : null}
    </g>
  );
};

/** Pasillo de vagón en perspectiva de 1 punto con placa superior opcional y puerta de hierro opcional */
export const TrainCorridorBackdrop: React.FC<{
  frame: number;
  carLabel?: string;
  ironDoorEnd?: boolean;
  warmth?: number;
}> = ({ frame, carLabel = '', ironDoorEnd = false, warmth = 0.6 }) => {
  const flicker = 0.94 + Math.sin(frame * 0.24) * 0.06;
  const sway = Math.sin(frame * 0.12) * 3;
  return (
    <g>
      <rect x="-40" y="-40" width="2000" height="1160" fill="#0B0F1A" />
      <polygon points="0,0 710,330 710,760 0,1080" fill="#291813" stroke={T_INK} strokeWidth="5" />
      <polygon points="1920,0 1210,330 1210,760 1920,1080" fill="#221410" stroke={T_INK} strokeWidth="5" />
      <polygon points="0,0 1920,0 1210,330 710,330" fill="#171112" stroke={T_INK} strokeWidth="4" />
      <polygon points="0,1080 710,760 1210,760 1920,1080" fill="#1E1618" stroke={T_INK} strokeWidth="4" />
      <polygon points="340,1080 800,760 1120,760 1580,1080" fill="#631A27" stroke="#D99B26" strokeWidth="5" />

      {/* Ventanas laterales nevadas en perspectiva a la izquierda */}
      {[
        { x0: 85, x1: 270, yT0: 190, yT1: 265, yB0: 660, yB1: 625 },
        { x0: 360, x1: 500, yT0: 295, yT1: 342, yB0: 615, yB1: 590 },
      ].map((w, i) => (
        <polygon
          key={i}
          points={`${w.x0},${w.yT0} ${w.x1},${w.yT1} ${w.x1},${w.yB1} ${w.x0},${w.yB0}`}
          fill="#0C172D"
          stroke="#C9963B"
          strokeWidth="4"
        />
      ))}
      {/* Puertas de compartimentos a la derecha */}
      {[
        { x0: 1650, x1: 1835, yT0: 265, yT1: 190, yB0: 910, yB1: 995 },
        { x0: 1420, x1: 1560, yT0: 342, yT1: 295, yB0: 820, yB1: 875 },
      ].map((d, i) => (
        <polygon
          key={i}
          points={`${d.x0},${d.yT0} ${d.x1},${d.yT1} ${d.x1},${d.yB1} ${d.x0},${d.yB0}`}
          fill="#3E2318"
          stroke="#C9963B"
          strokeWidth="4"
        />
      ))}

      {/* Puerta al fondo: madera cálida o compuerta pesada de hierro negro remachada */}
      {ironDoorEnd ? (
        <g transform="translate(960 545)">
          <rect x="-250" y="-215" width="500" height="430" fill="#181C24" stroke={T_INK} strokeWidth="7" />
          <rect x="-215" y="-185" width="430" height="370" fill="#232936" stroke="#475569" strokeWidth="5" />
          {/* Remaches de hierro */}
          {[-190, -95, 0, 95, 190].map((rx, i) => (
            <g key={i}>
              <circle cx={rx} cy="-165" r="7" fill="#64748B" stroke={T_INK} strokeWidth="2.5" />
              <circle cx={rx} cy="165" r="7" fill="#64748B" stroke={T_INK} strokeWidth="2.5" />
            </g>
          ))}
          {/* Placa de bronce sin nombre */}
          <rect x="-90" y="-95" width="180" height="46" rx="4" fill="#8B6424" stroke={T_INK} strokeWidth="3.5" />
          {/* Manija pesada */}
          <rect x="125" y="-12" width="52" height="24" rx="5" fill="#94A3B8" stroke={T_INK} strokeWidth="3.5" />
        </g>
      ) : (
        <g transform="translate(960 545)">
          <rect x="-250" y="-215" width="500" height="430" fill="#141012" stroke="#D99B26" strokeWidth="5" />
          <rect x="-150" y="-160" width="300" height="210" rx="8" fill="#F59E0B" opacity={0.18 * warmth * flicker} stroke="#C9963B" strokeWidth="4" />
        </g>
      )}

      {/* Lámparas en el techo */}
      {[120, 240].map((ly, i) => (
        <g key={i} transform={`translate(${960 + sway} ${ly})`}>
          <circle cx="0" cy="0" r={(72 - i * 24) * flicker} fill="#F59E0B" opacity={0.16 * warmth} />
          <ellipse cx="0" cy="0" rx={28 - i * 9} ry={12 - i * 4} fill="#FEF08A" stroke={T_INK} strokeWidth="2.5" />
        </g>
      ))}

      {carLabel ? (
        <g transform="translate(960 265)">
          <rect x="-158" y="-34" width="316" height="68" rx="8" fill="#161110" stroke="#D99B26" strokeWidth="4" />
          <text x="0" y="12" textAnchor="middle" fontFamily={FONTS.serifDisplay} fontSize="34" fontWeight="800" fill="#FEF3C7">
            {carLabel}
          </text>
        </g>
      ) : null}
    </g>
  );
};

/** Interior de la cabina de la locomotora: caldera ardiente, carbón y ventanilla frontal hacia la Estación Terminal */
export const LocomotiveCabBackdrop: React.FC<{
  frame: number;
  showTerminal?: boolean;
}> = ({ frame, showTerminal = false }) => {
  const flicker = 0.88 + Math.sin(frame * 0.42) * 0.12;
  const jitter = Math.sin(frame * 0.9) * 1.6;
  return (
    <g transform={`translate(0 ${jitter.toFixed(1)})`}>
      <rect x="-40" y="-40" width="2000" height="1160" fill="#13161E" />

      {/* Ventanilla frontal mirando hacia la vía y el amanecer frío */}
      <g transform="translate(1040 120)">
        <defs>
          <linearGradient id="locoDawn" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1B2845" />
            <stop offset="60%" stopColor="#6B7FA3" />
            <stop offset="100%" stopColor="#E6C3A5" />
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="760" height="430" rx="16" fill="url(#locoDawn)" stroke="#475569" strokeWidth="10" />
        {/* Vías convergiendo hacia el horizonte */}
        <polygon points="0,430 345,250 415,250 760,430" fill="#1B2436" />
        <line x1="120" y1="430" x2="365" y2="250" stroke="#CBD5E1" strokeWidth="5" />
        <line x1="640" y1="430" x2="395" y2="250" stroke="#CBD5E1" strokeWidth="5" />
        {showTerminal ? (
          <g transform="translate(380 225)">
            <rect x="-150" y="-45" width="300" height="75" fill="#111622" stroke="#D99B26" strokeWidth="3.5" />
            <circle cx="-110" cy="0" r="16" fill="#FEF08A" opacity="0.85" />
            <circle cx="110" cy="0" r="16" fill="#FEF08A" opacity="0.85" />
            <text x="0" y="-4" textAnchor="middle" fontFamily={FONTS.serifDisplay} fontSize="24" fontWeight="800" fill="#FDE68A">
              ESTACIÓN TERMINAL
            </text>
          </g>
        ) : null}
      </g>

      {/* Gran caldera negra de hierro a la izquierda con fuego rugiendo */}
      <rect x="40" y="100" width="840" height="700" rx="24" fill="#1A1F2B" stroke={T_INK} strokeWidth="7" />
      {/* Manómetros de latón */}
      {[210, 390, 570].map((gx, i) => (
        <g key={i} transform={`translate(${gx} 225)`}>
          <circle cx="0" cy="0" r="54" fill="#FAF6EE" stroke="#B4822C" strokeWidth="8" />
          <line
            x1="0"
            y1="0"
            x2={(Math.cos(frame * 0.2 + i) * 34).toFixed(1)}
            y2={(Math.sin(frame * 0.2 + i) * 34).toFixed(1)}
            stroke="#991B1B"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <circle cx="0" cy="0" r="7" fill={T_INK} />
        </g>
      ))}
      {/* Boca abierta de la caldera con llamas vivas */}
      <g transform="translate(460 560)">
        <circle cx="0" cy="0" r={(340 * flicker).toFixed(1)} fill="#F97316" opacity="0.22" />
        <path d="M -200 180 L -200 -70 A 200 140 0 0 1 200 -70 L 200 180 Z" fill="#1C0C0A" stroke="#64748B" strokeWidth="10" />
        <path
          d={`M -160 170 Q -95 ${-65 * flicker}, -25 25 Q 35 ${-115 * flicker}, 95 20 Q 140 ${-55 * flicker}, 165 170 Z`}
          fill="#EA580C"
        />
        <path
          d={`M -110 170 Q -50 ${-20 * flicker}, 5 65 Q 55 ${-45 * flicker}, 115 170 Z`}
          fill="#FDE047"
        />
      </g>

      {/* Suelo de plancha metálica + montaña de carbón negro */}
      <rect x="-40" y="790" width="2000" height="330" fill="#111319" stroke={T_INK} strokeWidth="6" />
      <path d="M 1220 960 Q 1480 650, 1740 770 Q 1860 830, 1960 960 Z" fill="#0B0C10" stroke={T_INK} strokeWidth="5" />
    </g>
  );
};
