import React, { useId } from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { FONTS } from '../fonts';

export type DarkForestRole = 'elias' | 'hunter' | 'clara';
export type DarkForestExpression =
  | 'cautious'
  | 'fear'
  | 'wonder'
  | 'calm'
  | 'smile'
  | 'suspicious'
  | 'vulnerable';

export interface DarkForestArmPose {
  shoulder: number;
  elbow: number;
  wrist?: number;
}

export interface DarkForestCharacterProps {
  role: DarkForestRole;
  x?: number;
  y?: number;
  scale?: number;
  facing?: 1 | -1;
  expression?: DarkForestExpression;
  frame?: number;
  lean?: number;
  headTilt?: number;
  lookX?: number;
  lookY?: number;
  walkPhase?: number;
  /** Solo para 'hunter': true = capucha puesta en sombras, false = rostro descubierto */
  hooded?: boolean;
  /** Solo para 'elias' / 'clara': muestra farol en la mano delantera */
  holdLantern?: boolean;
  lanternLit?: boolean;
  /** Solo para 'hunter': sostiene bastón de madera nudosa */
  holdStaff?: boolean;
  leftArm?: DarkForestArmPose;
  rightArm?: DarkForestArmPose;
  noFloorShadow?: boolean;
  blinkOffset?: number;
}

const INK = '#0D0E12';

// Paleta más atmosférica, contrastada y tétrica (estilo fábula oscura moderna)
const DF_PALETTE = {
  elias: {
    skin: '#EAD2BC',
    skinShadow: '#BA9378',
    skinBag: '#7E5E54',
    hair: '#191518',
    hairShadow: '#0C0A0C',
    hairHi: '#342B30',
    coat: '#233F3D',
    coatShadow: '#142625',
    coatHi: '#355B58',
    scarf: '#B44B1A',
    scarfShadow: '#7A2F0D',
    pack: '#5B3720',
    packShadow: '#3A2112',
    pants: '#1C1E26',
    pantsShadow: '#101218',
    boot: '#2E1F18',
    bootSole: '#574236',
  },
  hunter: {
    skin: '#DEC2AC',
    skinShadow: '#A9836B',
    skinBag: '#6E5046',
    hair: '#242730',
    hairShadow: '#12141A',
    hairHi: '#424754',
    cloak: '#1D2230',
    cloakShadow: '#10131C',
    cloakHi: '#31394F',
    pants: '#151720',
    pantsShadow: '#0B0C12',
    boot: '#241D19',
    bootSole: '#3D322B',
  },
  clara: {
    skin: '#EED6C2',
    skinShadow: '#C2987E',
    skinBag: '#8A6356',
    hair: '#3B221B',
    hairShadow: '#21120E',
    hairHi: '#5C372B',
    poncho: '#A64424',
    ponchoShadow: '#702A14',
    ponchoHi: '#C75E38',
    trim: '#EAD4B2',
    dress: '#2B2528',
    dressShadow: '#1A1618',
    pants: '#1E1B20',
    pantsShadow: '#110F14',
    boot: '#3B261C',
    bootSole: '#634737',
  },
} as const;

/** Pupila irregular tipo asterisco/garabato estilo Rick y Morty */
const ScribblePupil: React.FC<{ cx: number; cy: number; r?: number; fill?: string }> = ({
  cx,
  cy,
  r = 3.2,
  fill = INK,
}) => (
  <path
    d={`M ${cx} ${cy - r * 1.15}
        L ${cx + r * 0.42} ${cy - r * 0.35}
        L ${cx + r * 1.15} ${cy - r * 0.28}
        L ${cx + r * 0.48} ${cy + r * 0.3}
        L ${cx + r * 0.85} ${cy + r * 1.05}
        L ${cx} ${cy + r * 0.55}
        L ${cx - r * 0.85} ${cy + r * 1.08}
        L ${cx - r * 0.48} ${cy + r * 0.28}
        L ${cx - r * 1.12} ${cy - r * 0.32}
        L ${cx - r * 0.4} ${cy - r * 0.38} Z`}
    fill={fill}
  />
);

/** Achurado artesanal corto para sombra tétrica con tinta */
const InkHatch: React.FC<{ x: number; y: number; lines?: number; len?: number; gap?: number; angle?: number }> = ({
  x,
  y,
  lines = 4,
  len = 14,
  gap = 6,
  angle = -26,
}) => (
  <g transform={`translate(${x} ${y}) rotate(${angle})`} opacity="0.48">
    {Array.from({ length: lines }, (_, i) => (
      <line
        key={i}
        x1={0}
        y1={i * gap}
        x2={len}
        y2={i * gap}
        stroke={INK}
        strokeWidth="2.1"
        strokeLinecap="round"
      />
    ))}
  </g>
);

/** Farol de latón envejecido con llama parpadeante y halo atmosférico plano */
export const DarkForestLantern: React.FC<{
  x?: number;
  y?: number;
  scale?: number;
  lit?: boolean;
  frame?: number;
  rotation?: number;
}> = ({ x = 0, y = 0, scale = 1, lit = true, frame = 0, rotation = 0 }) => {
  const flicker = lit ? 1 + Math.sin(frame * 0.38) * 0.08 + Math.cos(frame * 0.61) * 0.05 : 0;
  const sway = Math.sin(frame * 0.09) * 3.5;

  return (
    <g
      transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(rotation + sway).toFixed(1)}) scale(${scale})`}
    >
      {lit ? (
        <g>
          <circle cx="0" cy="36" r={(92 * flicker).toFixed(1)} fill="#F59E0B" opacity="0.09" />
          <circle cx="0" cy="36" r={(58 * flicker).toFixed(1)} fill="#FBBF24" opacity="0.16" />
          <circle cx="0" cy="36" r={(34 * flicker).toFixed(1)} fill="#FEF08A" opacity="0.26" />
        </g>
      ) : null}

      <path d="M -9 6 C -10 -7, 10 -7, 9 6" fill="none" stroke="#B88930" strokeWidth="3.8" strokeLinecap="round" />
      <path d="M -14 14 L 0 4 L 14 14 Z" fill="#B88930" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <rect x="-17" y="14" width="34" height="6" rx="2" fill="#855E1C" stroke={INK} strokeWidth="2.8" />
      <path
        d="M -13 20 L -15 52 L 15 52 L 13 20 Z"
        fill={lit ? '#FEF3C7' : '#263042'}
        fillOpacity={lit ? 0.9 : 0.55}
        stroke={INK}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {lit ? (
        <g transform={`translate(0 43) scale(${flicker.toFixed(2)})`}>
          <path d="M 0 -17 C 7 -7, 8 0, 0 4 C -8 0, -7 -7, 0 -17 Z" fill="#F97316" />
          <path d="M 0 -11 C 4 -4, 4 0, 0 3 C -4 0, -4 -4, 0 -11 Z" fill="#FEF08A" />
        </g>
      ) : (
        <line x1="0" y1="51" x2="0" y2="41" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
      )}
      <line x1="-7" y1="20" x2="-8" y2="52" stroke="#7A5618" strokeWidth="2.2" />
      <line x1="7" y1="20" x2="8" y2="52" stroke="#7A5618" strokeWidth="2.2" />
      <rect x="-18" y="52" width="36" height="8" rx="2.5" fill="#B88930" stroke={INK} strokeWidth="3" />
    </g>
  );
};

/**
 * Cabeza compacta, grande y expresiva con ojos grandes estilo Rick & Morty
 * (pupilas en garabato/asterisco irregular + ojeras inquietantes + sombras achuradas).
 */
const DarkForestHead: React.FC<{
  role: DarkForestRole;
  expression: DarkForestExpression;
  frame: number;
  headTilt: number;
  lookX: number;
  lookY: number;
  hooded?: boolean;
  blinkOffset: number;
}> = ({ role, expression, frame, headTilt, lookX, lookY, hooded = false, blinkOffset }) => {
  const p = DF_PALETTE[role];
  const blinkCycle = (frame + blinkOffset) % 116;
  const isBlinking = blinkCycle >= 111 && blinkCycle <= 114;

  // En estilo Rick & Morty los ojos son grandes y redondos, con párpados arriba/abajo para emoción
  const eyeScaleY = isBlinking ? 0.1 : 1;
  const topLidDrop =
    expression === 'suspicious'
      ? 0.42
      : expression === 'cautious'
        ? 0.24
        : expression === 'calm'
          ? 0.2
          : 0;
  const botLidLift = expression === 'fear' || expression === 'vulnerable' ? 0.16 : 0;

  let browLY = -2;
  let browRY = -2;
  let browLRot = 0;
  let browRRot = 0;
  if (expression === 'fear' || expression === 'vulnerable') {
    browLY = -6;
    browRY = -6;
    browLRot = -20;
    browRRot = 20;
  } else if (expression === 'suspicious' || expression === 'cautious') {
    browLY = 2;
    browRY = 1;
    browLRot = 14;
    browRRot = -14;
  } else if (expression === 'wonder') {
    browLY = -10;
    browRY = -10;
    browLRot = -8;
    browRRot = 8;
  } else if (expression === 'smile' || expression === 'calm') {
    browLY = -5;
    browRY = -5;
    browLRot = -5;
    browRRot = 5;
  }

  // Boca temblorosa / expresiva
  const mouthPath =
    expression === 'fear'
      ? 'M 6 16 Q 12 10, 18 14 Q 24 10, 30 16'
      : expression === 'wonder'
        ? 'M 14 13 C 17 8, 25 8, 27 14 C 25 20, 17 20, 14 13 Z'
        : expression === 'suspicious'
          ? 'M 9 15 L 28 13'
          : expression === 'vulnerable'
            ? 'M 9 16 Q 18 11 28 16'
            : expression === 'smile'
              ? 'M 8 11 Q 19 22 31 11'
              : 'M 10 14 Q 19 17 27 13';

  const px = lookX * 3.8;
  const py = lookY * 3.0;
  // Micro-temblor sutil en pupilas cuando tiene miedo
  const pupilJitX = expression === 'fear' ? Math.sin(frame * 1.9) * 0.9 : 0;
  const pupilJitY = expression === 'fear' ? Math.cos(frame * 2.3) * 0.9 : 0;

  // Modo encapuchado tétrico (Cazador)
  if (role === 'hunter' && hooded) {
    return (
      <g transform={`rotate(${headTilt.toFixed(2)})`}>
        {/* Capucha ancha y puntiaguda estilo fábula oscura, cayendo sobre hombros */}
        <path
          d="M -52 44 C -58 -6, -48 -72, -6 -90 C 24 -96, 52 -72, 50 -28 C 48 0, 42 24, 34 44 L -46 44 Z"
          fill={DF_PALETTE.hunter.cloak}
          stroke={INK}
          strokeWidth="4.2"
          strokeLinejoin="round"
        />
        <path
          d="M -52 44 C -56 -2, -46 -66, -8 -86 C -22 -52, -26 4, -20 42 Z"
          fill={DF_PALETTE.hunter.cloakShadow}
        />
        <InkHatch x={-44} y={-24} lines={5} len={18} gap={8} />
        {/* Hueco oscuro abisal bajo la capucha */}
        <path
          d="M -12 -52 C 16 -58, 42 -42, 42 -10 C 42 18, 26 30, 6 30 C -14 30, -24 10, -20 -20 C -18 -34, -15 -44, -12 -52 Z"
          fill="#06070A"
          stroke={INK}
          strokeWidth="3.5"
        />
        {/* Ojos grandes inquietantes brillando pálido estilo Rick & Morty dentro de la sombra */}
        <g transform={`translate(4 -16) scale(1 ${eyeScaleY.toFixed(2)})`}>
          <circle cx="0" cy="0" r="11.5" fill="#FEF3C7" stroke={INK} strokeWidth="2.8" />
          <ScribblePupil cx={px * 0.7} cy={py * 0.7} r={3.4} fill="#06070A" />
          {/* Párpado superior sombrío */}
          <path d="M -13 -13 L 13 -13 L 13 -3 Q 0 -1 -13 -5 Z" fill="#06070A" />
        </g>
        <g transform={`translate(28 -16) scale(1 ${eyeScaleY.toFixed(2)})`}>
          <circle cx="0" cy="0" r="10.2" fill="#FEF3C7" stroke={INK} strokeWidth="2.8" />
          <ScribblePupil cx={px * 0.7} cy={py * 0.7} r={3.1} fill="#06070A" />
          <path d="M -12 -12 L 12 -12 L 12 -4 Q 0 -1 -12 -3 Z" fill="#06070A" />
        </g>
        <path d="M -18 -68 Q 10 -80 34 -52" fill="none" stroke={DF_PALETTE.hunter.cloakHi} strokeWidth="3.6" strokeLinecap="round" />
      </g>
    );
  }

  return (
    <g transform={`rotate(${headTilt.toFixed(2)})`}>
      {/* Cabello trasero */}
      {role === 'clara' ? (
        <g>
          <circle cx="-44" cy="-26" r="20" fill={p.hairShadow} stroke={INK} strokeWidth="3.8" />
          <path
            d="M -42 -36 C -54 -14, -52 16, -32 30 C -22 18, -24 -10, -20 -32 Z"
            fill={p.hair}
            stroke={INK}
            strokeWidth="3.8"
            strokeLinejoin="round"
          />
        </g>
      ) : (
        <path
          d="M -40 -30 C -52 -14, -50 14, -32 26 C -26 12, -28 -16, -22 -30 Z"
          fill={p.hairShadow}
          stroke={INK}
          strokeWidth="3.8"
          strokeLinejoin="round"
        />
      )}

      {/* Rostro anatómico diferenciado por personaje */}
      <path
        d={
          role === 'hunter'
            ? 'M -36 -44 C -36 -80, 26 -82, 42 -44 C 46 -26, 46 -6, 40 10 C 38 22, 30 32, 18 35 C 2 38, -16 34, -28 24 C -38 14, -38 -12, -36 -44 Z'
            : role === 'clara'
              ? 'M -34 -42 C -36 -76, 26 -80, 40 -42 C 45 -26, 44 -10, 38 4 C 39 14, 32 23, 20 28 C 6 33, -13 31, -24 22 C -35 12, -37 -10, -34 -42 Z'
              : 'M -36 -44 C -38 -80, 28 -84, 44 -44 C 49 -28, 48 -10, 42 4 C 44 14, 38 24, 24 30 C 8 36, -14 34, -26 24 C -38 14, -40 -10, -36 -44 Z'
        }
        fill={p.skin}
        stroke={INK}
        strokeWidth="4.0"
        strokeLinejoin="round"
      />

      {/* Sombra lateral profunda + achurado de tinta */}
      <path
        d="M -36 -44 C -38 -14, -34 12, -22 24 C -10 34, 8 35, 20 30 C 2 30, -14 22, -20 6 C -24 -10, -20 -36, -10 -58 C -22 -56, -32 -50, -36 -44 Z"
        fill={p.skinShadow}
        opacity="0.92"
      />
      <InkHatch x={-32} y={-8} lines={4} len={13} gap={6} />

      {/* Barba corta desaliñada, bigote y cicatriz SOLO para el Cazador (hombre mayor) */}
      {role === 'hunter' ? (
        <g>
          <path
            d="M -26 14 C -20 28, -4 36, 16 35 C 30 34, 39 24, 41 12 C 34 16, 26 18, 16 18 C 4 18, -12 16, -26 14 Z"
            fill="#32353E"
            stroke={INK}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          {/* Bigote caído */}
          <path
            d="M 4 14 C 12 8, 24 8, 34 15 C 28 19, 14 19, 4 14 Z"
            fill="#252830"
            stroke={INK}
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          {/* Cicatriz sutil en pómulo */}
          <path d="M -8 2 L 2 8" stroke="#7A443C" strokeWidth="2.8" strokeLinecap="round" />
        </g>
      ) : null}

      {/* Pecas discretas SOLO para Clara */}
      {role === 'clara' ? (
        <g fill="#9A5B40" opacity="0.55">
          <circle cx="-4" cy="4" r="1.7" />
          <circle cx="2" cy="7" r="1.5" />
          <circle cx="34" cy="5" r="1.7" />
          <circle cx="39" cy="8" r="1.4" />
        </g>
      ) : null}

      {/* Oreja */}
      <path
        d="M -31 -16 C -44 -16, -46 6, -32 12 C -28 14, -24 11, -24 6"
        fill={p.skin}
        stroke={INK}
        strokeWidth="3.6"
        strokeLinecap="round"
      />

      {/* Nariz única para cada personaje:
          - Elías: pequeña redondeada / respingona
          - Cazador: aguileña larga y marcada
          - Clara: fina y delicada en punta */}
      {role === 'hunter' ? (
        <path
          d="M 19 -14 C 24 -6, 33 0, 31 8 C 28 12, 20 11, 16 7"
          fill={p.skin}
          stroke={INK}
          strokeWidth="3.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : role === 'clara' ? (
        <path
          d="M 21 -7 L 28 -1 L 20 3"
          fill={p.skin}
          stroke={INK}
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : (
        <path
          d="M 20 -6 C 25 -5, 27 -1, 24 3 C 21 5, 17 4, 16 2"
          fill={p.skin}
          stroke={INK}
          strokeWidth="3.0"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}

      {/* Ojeras inquietantes debajo de los ojos */}
      <g opacity={expression === 'fear' || expression === 'vulnerable' || expression === 'suspicious' ? 0.65 : 0.35}>
        <path d="M -8 -2 Q 4 5 15 -2" fill="none" stroke={p.skinBag} strokeWidth="3.2" strokeLinecap="round" />
        <path d="M 22 -2 Q 33 5 42 -2" fill="none" stroke={p.skinBag} strokeWidth="3.2" strokeLinecap="round" />
      </g>

      {/* Ojos GRANDES estilo Rick y Morty (blancos amplios, ligeramente asimétricos, pupila garabato *) */}
      <g transform={`translate(4 -20) scale(1 ${eyeScaleY.toFixed(2)})`}>
        <ellipse cx="0" cy="0" rx="13.5" ry="14.2" fill="#FFFDF7" stroke={INK} strokeWidth="3.4" />
        <ScribblePupil cx={px + pupilJitX} cy={py + pupilJitY} r={3.6} />
        {topLidDrop > 0 ? (
          <path
            d={`M -14 -15 L 14 -15 L 14 ${(-14 + topLidDrop * 26).toFixed(1)} Q 0 ${(-12 + topLidDrop * 26).toFixed(1)} -14 ${(-14 + topLidDrop * 26).toFixed(1)} Z`}
            fill={p.skinShadow}
            stroke={INK}
            strokeWidth="2.8"
          />
        ) : null}
        {botLidLift > 0 ? (
          <path d="M -13 11 Q 0 7 13 11 L 13 15 L -13 15 Z" fill={p.skin} stroke={INK} strokeWidth="2.4" />
        ) : null}
      </g>
      <g transform={`translate(32 -20) scale(1 ${eyeScaleY.toFixed(2)})`}>
        <ellipse cx="0" cy="0" rx="12.2" ry="13.2" fill="#FFFDF7" stroke={INK} strokeWidth="3.4" />
        <ScribblePupil cx={px + pupilJitX} cy={py + pupilJitY} r={3.3} />
        {topLidDrop > 0 ? (
          <path
            d={`M -13 -14 L 13 -14 L 13 ${(-13 + topLidDrop * 24).toFixed(1)} Q 0 ${(-11 + topLidDrop * 24).toFixed(1)} -13 ${(-13 + topLidDrop * 24).toFixed(1)} Z`}
            fill={p.skinShadow}
            stroke={INK}
            strokeWidth="2.8"
          />
        ) : null}
        {botLidLift > 0 ? (
          <path d="M -12 10 Q 0 6 12 10 L 12 14 L -12 14 Z" fill={p.skin} stroke={INK} strokeWidth="2.4" />
        ) : null}
      </g>

      {/* Cejas gruesas expresivas */}
      <g transform={`translate(3 ${-39 + browLY}) rotate(${browLRot})`}>
        <path d="M -11 2 Q 0 -3 11 2" fill="none" stroke={p.hair} strokeWidth={role === 'clara' ? '4.2' : '5.4'} strokeLinecap="round" />
      </g>
      <g transform={`translate(32 ${-39 + browRY}) rotate(${browRRot})`}>
        <path d="M -10 2 Q 0 -3 10 2" fill="none" stroke={p.hair} strokeWidth={role === 'clara' ? '4.0' : '5.2'} strokeLinecap="round" />
      </g>

      {/* Boca */}
      <path
        d={mouthPath}
        fill={expression === 'wonder' ? '#5E1515' : 'none'}
        stroke={INK}
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Cabello delantero único para cada personaje */}
      {role === 'clara' ? (
        <g>
          <path
            d="M -40 -22 C -44 -66, -12 -90, 26 -80 C 44 -74, 50 -52, 40 -40 C 26 -54, 4 -56, -8 -40 C -20 -24, -22 -4, -24 18 C -32 14, -38 0, -40 -22 Z"
            fill={p.hair}
            stroke={INK}
            strokeWidth="3.9"
            strokeLinejoin="round"
          />
          <path d="M -18 -68 C 0 -74, 20 -72, 32 -60" fill="none" stroke={p.hairHi} strokeWidth="4.4" strokeLinecap="round" />
        </g>
      ) : role === 'hunter' ? (
        <g>
          {/* Cabello entrecano revuelto y más despeinado hacia atrás */}
          <path
            d="M -42 -20 C -50 -62, -16 -88, 22 -84 C 42 -80, 48 -60, 42 -48 C 28 -58, 4 -62, -14 -48 C -24 -40, -28 -26, -28 -14 Z"
            fill="#4B505C"
            stroke={INK}
            strokeWidth="4.0"
            strokeLinejoin="round"
          />
          <path d="M -20 -68 C -2 -76, 18 -74, 32 -64" fill="none" stroke="#94A3B8" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M -30 -44 C -18 -56, -2 -60, 14 -58" fill="none" stroke="#CBD5E1" strokeWidth="3.2" strokeLinecap="round" opacity="0.7" />
        </g>
      ) : (
        <g>
          <path
            d="M -42 -24 C -48 -68, -12 -94, 28 -84 C 48 -78, 54 -56, 44 -42 C 34 -52, 22 -54, 14 -44 C 8 -54, -4 -56, -12 -44 C -20 -52, -26 -42, -24 -22 C -30 -20, -36 -20, -42 -24 Z"
            fill={p.hair}
            stroke={INK}
            strokeWidth="4.0"
            strokeLinejoin="round"
          />
          <path d="M -18 -72 C 0 -78, 18 -76, 32 -66" fill="none" stroke={p.hairHi} strokeWidth="4.5" strokeLinecap="round" />
        </g>
      )}
    </g>
  );
};

const DarkForestArm: React.FC<{
  role: DarkForestRole;
  pose: DarkForestArmPose;
  shoulderX: number;
  shoulderY: number;
  isFront: boolean;
  handProp?: React.ReactNode;
}> = ({ role, pose, shoulderX, shoulderY, isFront, handProp }) => {
  const p = DF_PALETTE[role];
  const sleeve =
    role === 'elias'
      ? isFront
        ? DF_PALETTE.elias.coat
        : DF_PALETTE.elias.coatShadow
      : role === 'hunter'
        ? isFront
          ? DF_PALETTE.hunter.cloak
          : DF_PALETTE.hunter.cloakShadow
        : isFront
          ? DF_PALETTE.clara.poncho
          : DF_PALETTE.clara.ponchoShadow;

  // Brazos más cortos y compactos
  const upperLen = 40;
  const foreLen = 38;

  return (
    <g transform={`translate(${shoulderX} ${shoulderY}) rotate(${pose.shoulder.toFixed(1)})`}>
      <path
        d={`M -12 -5 C -13 10, -11 26, -10 ${upperLen} C -5 ${upperLen + 6}, 5 ${upperLen + 6}, 10 ${upperLen} C 11 26, 13 10, 12 -5 C 9 -13, -9 -13, -12 -5 Z`}
        fill={sleeve}
        stroke={INK}
        strokeWidth="3.8"
        strokeLinejoin="round"
      />
      <g transform={`translate(0 ${upperLen}) rotate(${pose.elbow.toFixed(1)})`}>
        <path
          d={`M -10 -2 C -10 12, -9 26, -8 ${foreLen - 4} L 8 ${foreLen - 4} C 9 26, 10 12, 10 -2 C 6 -9, -6 -9, -10 -2 Z`}
          fill={sleeve}
          stroke={INK}
          strokeWidth="3.6"
          strokeLinejoin="round"
        />
        <g transform={`translate(0 ${foreLen}) rotate(${(pose.wrist ?? 0).toFixed(1)})`}>
          <path
            d="M -7 -2 C -10 4, -9 13, -3 16 L 6 15 C 10 11, 10 4, 7 -2 Z"
            fill={p.skin}
            stroke={INK}
            strokeWidth="3.4"
            strokeLinejoin="round"
          />
          {handProp}
        </g>
      </g>
    </g>
  );
};

const DarkForestLeg: React.FC<{
  role: DarkForestRole;
  hipX: number;
  thighRot: number;
  kneeRot: number;
  isFront: boolean;
}> = ({ role, hipX, thighRot, kneeRot, isFront }) => {
  const p = DF_PALETTE[role];
  const color = isFront ? p.pants : p.pantsShadow;
  // Piernas más cortas y robustas ("más chiquitos que largos")
  const thighLen = 40;
  const shinLen = 38;

  return (
    <g transform={`translate(${hipX} 0) rotate(${thighRot.toFixed(1)})`}>
      <path
        d={`M -14 -5 C -15 12, -13 28, -11 ${thighLen} C -6 ${thighLen + 6}, 6 ${thighLen + 6}, 11 ${thighLen} C 13 28, 15 12, 14 -5 Z`}
        fill={color}
        stroke={INK}
        strokeWidth="3.8"
        strokeLinejoin="round"
      />
      <g transform={`translate(0 ${thighLen}) rotate(${kneeRot.toFixed(1)})`}>
        <path
          d={`M -11 -4 C -11 12, -10 26, -9 ${shinLen} L 9 ${shinLen} C 10 26, 11 12, 11 -4 Z`}
          fill={color}
          stroke={INK}
          strokeWidth="3.6"
          strokeLinejoin="round"
        />
        {/* Bota chunky compacta */}
        <g transform={`translate(0 ${shinLen})`}>
          <path
            d="M -12 -6 L 9 -6 L 11 0 C 20 3, 29 5, 31 13 L 31 20 L -14 20 Z"
            fill={p.boot}
            stroke={INK}
            strokeWidth="3.6"
            strokeLinejoin="round"
          />
          <rect x="-14" y="14" width="45" height="6" rx="2.5" fill={p.bootSole} stroke={INK} strokeWidth="2.6" />
        </g>
      </g>
    </g>
  );
};

/**
 * Personaje 2D compacto y atmosférico 100% en código SVG para "La Parábola del Bosque Oscuro":
 * - Proporciones más chiquitas/compactas (cabeza grande expresiva ~44%, torso y piernas cortas)
 * - Ojos grandes estilo Rick & Morty (pupilas garabato * + ojeras inquietantes)
 * - Tinta gruesa granulada + achurado oscuro + cel-shading plano de 2 tonos (CERO imágenes IA)
 */
export const DarkForestCharacter: React.FC<DarkForestCharacterProps> = ({
  role,
  x = 0,
  y = 0,
  scale = 1,
  facing = 1,
  expression = 'cautious',
  frame: frameProp,
  lean = 0,
  headTilt = 0,
  lookX = 0.2,
  lookY = 0,
  walkPhase,
  hooded = true,
  holdLantern = false,
  lanternLit = true,
  holdStaff = false,
  leftArm,
  rightArm,
  noFloorShadow = false,
  blinkOffset = 0,
}) => {
  const hookFrame = useCurrentFrame();
  const frame = frameProp ?? hookFrame;
  const isWalking = walkPhase !== undefined;
  const breatheY = Math.sin(frame * 0.1 + blinkOffset * 0.1) * 2.2;
  const walkBob = isWalking ? -Math.abs(Math.sin(walkPhase)) * 7 : 0;

  const legLThigh = isWalking ? Math.sin(walkPhase) * 24 : 5;
  const legLKnee = isWalking ? Math.max(0, -Math.cos(walkPhase)) * 22 + 3 : 2;
  const legRThigh = isWalking ? Math.sin(walkPhase + Math.PI) * 24 : -5;
  const legRKnee = isWalking ? Math.max(0, -Math.cos(walkPhase + Math.PI)) * 22 + 3 : 3;

  const backPose: DarkForestArmPose = leftArm ?? {
    shoulder: isWalking ? -Math.sin(walkPhase) * 18 + 10 : 12,
    elbow: -16,
  };
  const frontPose: DarkForestArmPose = rightArm ??
    (holdLantern
      ? { shoulder: -48, elbow: -36 }
      : holdStaff
        ? { shoulder: -34, elbow: -26 }
        : { shoulder: isWalking ? Math.sin(walkPhase) * 18 - 6 : -10, elbow: -16 });

  const totalArmDeg = frontPose.shoulder + frontPose.elbow + (frontPose.wrist ?? 0);
  const propNode = holdLantern ? (
    <g transform={`translate(4 12) rotate(${(-totalArmDeg).toFixed(1)})`}>
      <DarkForestLantern lit={lanternLit} frame={frame} scale={0.96} />
    </g>
  ) : holdStaff ? (
    <g transform={`translate(2 10) rotate(${(-totalArmDeg - 6).toFixed(1)})`}>
      <path
        d="M -4 -86 Q 4 -24, -2 32 Q -6 84, 2 146"
        fill="none"
        stroke="#4E301B"
        strokeWidth="10.5"
        strokeLinecap="round"
      />
      <path
        d="M -4 -86 Q 4 -24, -2 32 Q -6 84, 2 146"
        fill="none"
        stroke={INK}
        strokeWidth="3.6"
        strokeLinecap="round"
      />
      <path d="M -2 -68 L -18 -88" stroke="#4E301B" strokeWidth="6.5" strokeLinecap="round" />
    </g>
  ) : null;

  return (
    <g
      transform={`translate(${x.toFixed(1)} ${(y + walkBob).toFixed(1)}) scale(${(scale * facing).toFixed(3)} ${scale.toFixed(3)})`}
    >
      {!noFloorShadow ? <ellipse cx="0" cy="0" rx="64" ry="13" fill="#040508" opacity="0.58" /> : null}

      {/* Pivote cadera más bajo (-96px del suelo => silueta compacta y chiquita) */}
      <g transform={`translate(0 ${(-96 + breatheY).toFixed(2)})`}>
        <DarkForestLeg role={role} hipX={-15} thighRot={legLThigh} kneeRot={legLKnee} isFront={false} />
        <DarkForestLeg role={role} hipX={15} thighRot={legRThigh} kneeRot={legRKnee} isFront={true} />

        <g transform={`rotate(${(lean + Math.sin(frame * 0.08) * 1.1).toFixed(2)})`}>
          {/* Mochila de cuero compacta detrás de Elías */}
          {role === 'elias' ? (
            <g transform="translate(-40 -82)">
              <rect x="-18" y="0" width="38" height="60" rx="12" fill={DF_PALETTE.elias.pack} stroke={INK} strokeWidth="3.8" />
              <rect x="-18" y="0" width="14" height="60" rx="8" fill={DF_PALETTE.elias.packShadow} />
              <path d="M -18 20 L 20 20" stroke={INK} strokeWidth="3.2" />
              <rect x="-4" y="16" width="10" height="11" rx="2" fill="#B88930" stroke={INK} strokeWidth="2.4" />
            </g>
          ) : null}

          <DarkForestArm role={role} pose={backPose} shoulderX={-24} shoulderY={-76} isFront={false} />

          {/* Torso compacto acampanado con bordes rasgados/artesanales */}
          {role === 'elias' ? (
            <g>
              <path
                d="M -32 -86 C -46 -72, -48 -18, -44 30 L 44 30 C 48 -18, 46 -72, 32 -86 Z"
                fill={DF_PALETTE.elias.coat}
                stroke={INK}
                strokeWidth="4.0"
                strokeLinejoin="round"
              />
              <path
                d="M -32 -82 C -44 -56, -45 -10, -42 28 L -14 28 L -16 -82 Z"
                fill={DF_PALETTE.elias.coatShadow}
                opacity="0.92"
              />
              <InkHatch x={-38} y={-24} lines={5} len={16} gap={7} />
              <line x1="10" y1="-74" x2="12" y2="28" stroke={INK} strokeWidth="3" />
              <circle cx="20" cy="-42" r="3.6" fill={INK} />
              <circle cx="21" cy="-14" r="3.6" fill={INK} />
              <circle cx="22" cy="12" r="3.6" fill={INK} />
              {/* Bufanda ocre gruesa y abrigada */}
              <path
                d="M -34 -90 C -10 -74, 20 -74, 35 -90 C 42 -80, 38 -64, 26 -58 C 6 -52, -20 -54, -36 -68 Z"
                fill={DF_PALETTE.elias.scarf}
                stroke={INK}
                strokeWidth="3.8"
                strokeLinejoin="round"
              />
              <path
                d="M 8 -60 L 26 -60 L 30 -14 L 10 -18 Z"
                fill={DF_PALETTE.elias.scarfShadow}
                stroke={INK}
                strokeWidth="3.5"
                strokeLinejoin="round"
              />
            </g>
          ) : role === 'hunter' ? (
            <g>
              {/* Capa oscura rasgada y ancha */}
              <path
                d="M -38 -86 C -58 -68, -64 -10, -58 42 L -36 30 L -14 44 L 10 32 L 34 42 L 50 32 C 56 -14, 52 -68, 34 -86 Z"
                fill={DF_PALETTE.hunter.cloak}
                stroke={INK}
                strokeWidth="4.0"
                strokeLinejoin="round"
              />
              <path
                d="M -38 -82 C -54 -56, -60 -6, -54 38 L -22 32 L -20 -82 Z"
                fill={DF_PALETTE.hunter.cloakShadow}
                opacity="0.94"
              />
              <InkHatch x={-48} y={-20} lines={6} len={18} gap={7} />
              <circle cx="10" cy="-68" r="7.5" fill="#94A3B8" stroke={INK} strokeWidth="3.2" />
              {!hooded ? (
                <path
                  d="M -34 -88 C -58 -86, -64 -56, -44 -46 L -22 -58 Z"
                  fill={DF_PALETTE.hunter.cloakShadow}
                  stroke={INK}
                  strokeWidth="3.6"
                  strokeLinejoin="round"
                />
              ) : null}
            </g>
          ) : (
            <g>
              <path
                d="M -28 -44 L 28 -44 L 38 36 L -38 36 Z"
                fill={DF_PALETTE.clara.dress}
                stroke={INK}
                strokeWidth="3.8"
                strokeLinejoin="round"
              />
              {/* Poncho ancho acampanado terracota */}
              <path
                d="M -32 -88 C -54 -72, -58 -24, -48 2 L 48 2 C 58 -24, 54 -72, 32 -88 Z"
                fill={DF_PALETTE.clara.poncho}
                stroke={INK}
                strokeWidth="4.0"
                strokeLinejoin="round"
              />
              <path
                d="M -32 -84 C -50 -66, -54 -24, -44 0 L -14 0 L -16 -84 Z"
                fill={DF_PALETTE.clara.ponchoShadow}
                opacity="0.9"
              />
              <InkHatch x={-44} y={-36} lines={4} len={15} gap={7} />
              <path d="M -46 -10 L 46 -10" stroke={DF_PALETTE.clara.trim} strokeWidth="6.5" strokeDasharray="10 6" />
              <path d="M -20 -88 Q 0 -72 20 -88" fill="none" stroke={DF_PALETTE.clara.trim} strokeWidth="4.4" strokeLinecap="round" />
            </g>
          )}

          {/* Cuello corto */}
          {!(role === 'hunter' && hooded) ? (
            <path
              d="M -10 -88 L -8 -108 L 10 -108 L 12 -86 C 4 -82, -4 -82, -10 -88 Z"
              fill={DF_PALETTE[role].skin}
              stroke={INK}
              strokeWidth="3.4"
              strokeLinejoin="round"
            />
          ) : null}

          {/* Cabeza grande y expresiva */}
          <g transform="translate(2 -124)">
            <DarkForestHead
              role={role}
              expression={expression}
              frame={frame}
              headTilt={headTilt}
              lookX={lookX}
              lookY={lookY}
              hooded={hooded}
              blinkOffset={blinkOffset}
            />
          </g>

          {/* Brazo delantero + farol o bastón */}
          <DarkForestArm
            role={role}
            pose={frontPose}
            shoulderX={22}
            shoulderY={-76}
            isFront={true}
            handProp={propNode}
          />
        </g>
      </g>
    </g>
  );
};

/**
 * Hoja de presentación (Model Sheet) 1920x1080 con efecto de bordes granulados de tinta tétrica,
 * proporciones compactas y ojos estilo Rick & Morty (100% código SVG, cero imágenes IA).
 */
export const DarkForestCharacterPreview: React.FC = () => {
  const frame = useCurrentFrame();
  const uid = useId().replace(/:/g, '');
  const roughInkId = `df-rough-ink-${uid}`;
  const grainOverlayId = `df-grain-${uid}`;

  return (
    <AbsoluteFill style={{ backgroundColor: '#090C12', overflow: 'hidden' }}>
      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ display: 'block' }}>
        <defs>
          {/* Filtro de BORDES GRANULADOS DE TINTA TÉTRICA (alta frecuencia + desplazamiento orgánico 8 fps) */}
          <filter id={roughInkId} x="-6%" y="-6%" width="112%" height="112%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.062"
              numOctaves="3"
              seed={Math.floor(frame / 4)}
              result="roughNoise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="roughNoise"
              scale="3.2"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>

          {/* Grano atmosférico fino sobre todo el lienzo */}
          <filter id={grainOverlayId}>
            <feTurbulence type="fractalNoise" baseFrequency="0.82" numOctaves="2" stitchTiles="stitch" />
            <feColorMatrix type="saturate" values="0" />
          </filter>
        </defs>

        {/* Fondo bosque oscuro tétrico en capas planas */}
        <rect x="0" y="0" width="1920" height="1080" fill="#0A0F18" />
        <rect x="0" y="540" width="1920" height="540" fill="#101724" />
        {/* Luna pálida con halo inquietante */}
        <circle cx="1640" cy="170" r="88" fill="#FEF3C7" opacity="0.09" />
        <circle cx="1640" cy="170" r="46" fill="#FEF3C7" opacity="0.62" />
        {/* Árboles retorcidos en silueta */}
        {[70, 250, 510, 770, 1070, 1340, 1610, 1830].map((tx, i) => (
          <g key={i} opacity={i % 2 === 0 ? 0.42 : 0.25}>
            <path
              d={`M ${tx} 900 Q ${tx + (i % 2 ? 18 : -16)} 520, ${tx + 6} 110 L ${tx + 38} 110 Q ${tx + 30} 520, ${tx + 46} 900 Z`}
              fill="#05070B"
            />
            <path
              d={`M ${tx + 12} ${280 + (i % 3) * 40} L ${tx - 58} ${210 + (i % 2) * 35}`}
              stroke="#05070B"
              strokeWidth="12"
              strokeLinecap="round"
            />
            <path
              d={`M ${tx + 30} ${340 + (i % 2) * 50} L ${tx + 96} ${260 + (i % 3) * 30}`}
              stroke="#05070B"
              strokeWidth="10"
              strokeLinecap="round"
            />
          </g>
        ))}

        {/* Niebla baja */}
        <ellipse cx="480" cy="884" rx="540" ry="44" fill="#94A3B8" opacity="0.08" />
        <ellipse cx="1440" cy="884" rx="540" ry="44" fill="#94A3B8" opacity="0.08" />

        {/* Suelo oscuro */}
        <rect x="0" y="886" width="1920" height="194" fill="#0C1018" stroke="#1E293B" strokeWidth="3" />

        {/* Paneles por personaje */}
        {[
          { x: 60, w: 560, title: '1. ELÍAS (PROTAGONISTA)', sub: 'Compacto · Abrigo musgo, ojos R&M y farol' },
          { x: 680, w: 560, title: '2. EL CAZADOR / LA SOMBRA', sub: 'Capucha tétrica con ojos pálidos → rostro vulnerable' },
          { x: 1300, w: 560, title: '3. CLARA (LA OTRA LUZ)', sub: 'Poncho terracota · Respondiendo en la niebla' },
        ].map((card, i) => (
          <g key={i}>
            <rect
              x={card.x}
              y="186"
              width={card.w}
              height="824"
              rx="18"
              fill="#111826"
              fillOpacity="0.68"
              stroke="#293548"
              strokeWidth="2.5"
            />
            <text
              x={card.x + card.w / 2}
              y="238"
              textAnchor="middle"
              fontFamily={FONTS.serifDisplay}
              fontSize="26"
              fontWeight="700"
              fill="#FDE68A"
            >
              {card.title}
            </text>
            <text
              x={card.x + card.w / 2}
              y="270"
              textAnchor="middle"
              fontFamily={FONTS.subtitle}
              fontSize="18"
              fill="#94A3B8"
            >
              {card.sub}
            </text>
          </g>
        ))}

        {/* Personajes con filtro de bordes granulados de tinta tétrica */}
        <g filter={`url(#${roughInkId})`}>
          {/* 1. Elías */}
          <DarkForestCharacter
            role="elias"
            x={198}
            y={868}
            scale={1.46}
            facing={1}
            expression="fear"
            holdLantern
            lanternLit={false}
            rightArm={{ shoulder: -14, elbow: -16 }}
            lean={6}
            headTilt={6}
            blinkOffset={0}
          />
          <DarkForestCharacter
            role="elias"
            x={454}
            y={868}
            scale={1.46}
            facing={1}
            expression="wonder"
            holdLantern
            lanternLit={true}
            lean={-2}
            blinkOffset={42}
          />

          {/* 2. Cazador */}
          <DarkForestCharacter
            role="hunter"
            x={822}
            y={868}
            scale={1.46}
            facing={1}
            expression="suspicious"
            hooded={true}
            holdStaff
            lean={6}
            blinkOffset={18}
          />
          <DarkForestCharacter
            role="hunter"
            x={1092}
            y={868}
            scale={1.46}
            facing={-1}
            expression="vulnerable"
            hooded={false}
            lean={0}
            blinkOffset={60}
          />

          {/* 3. Clara */}
          <DarkForestCharacter
            role="clara"
            x={1432}
            y={868}
            scale={1.46}
            facing={1}
            expression="calm"
            holdLantern
            lanternLit={true}
            rightArm={{ shoulder: -14, elbow: -14 }}
            blinkOffset={25}
          />
          <DarkForestCharacter
            role="clara"
            x={1716}
            y={868}
            scale={1.46}
            facing={-1}
            expression="smile"
            holdLantern
            lanternLit={true}
            rightArm={{ shoulder: -102, elbow: -26 }}
            blinkOffset={80}
          />
        </g>

        {/* Etiquetas */}
        {[
          { x: 198, t: 'Miedo / farol apagado' },
          { x: 454, t: 'Asombro / farol encendido' },
          { x: 822, t: 'Sombra encapuchada' },
          { x: 1092, t: 'Rostro descubierto' },
          { x: 1432, t: 'Calma en el bosque' },
          { x: 1716, t: 'Respondiendo la señal' },
        ].map((lbl, i) => (
          <text
            key={i}
            x={lbl.x}
            y="952"
            textAnchor="middle"
            fontFamily={FONTS.subtitle}
            fontSize="19"
            fontWeight="600"
            fill="#CBD5E1"
          >
            {lbl.t}
          </text>
        ))}

        {/* Capa sutil de grano de película/papel */}
        <rect x="0" y="0" width="1920" height="1080" filter={`url(#${grainOverlayId})`} opacity="0.07" />
      </svg>

      {/* Cabecera */}
      <div
        style={{
          position: 'absolute',
          top: 42,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'baseline',
        }}
      >
        <div>
          <div
            style={{
              fontFamily: FONTS.serifDisplay,
              fontSize: 50,
              fontWeight: 700,
              color: '#FAF6EE',
              letterSpacing: '-0.02em',
            }}
          >
            Personajes v2 (Compactos + Bordes Granulados + Ojos R&amp;M)
          </div>
          <div
            style={{
              fontFamily: FONTS.subtitle,
              fontSize: 22,
              color: '#94A3B8',
              marginTop: 4,
            }}
          >
            La Parábola del Bosque Oscuro · 100% código SVG · tinta rugosa + achurado tétrico · CERO imágenes IA
          </div>
        </div>
        <div
          style={{
            fontFamily: FONTS.subtitle,
            fontSize: 20,
            fontWeight: 700,
            color: '#FDE68A',
            border: '1.5px solid rgba(253,230,138,0.45)',
            borderRadius: 999,
            padding: '8px 20px',
          }}
        >
          CANAL A • PM02 v2
        </div>
      </div>
    </AbsoluteFill>
  );
};
