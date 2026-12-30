import React, { useId } from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { FONTS } from '../fonts';

export type TimeGiverRole = 'martin' | 'aurelio' | 'sofia';
export type TimeGiverExpression =
  | 'kind'
  | 'tired'
  | 'guilty'
  | 'empty'
  | 'firm'
  | 'smile'
  | 'demanding'
  | 'concerned';

export interface TimeGiverArmPose {
  shoulder: number;
  elbow: number;
}

export interface TimeGiverCharacterProps {
  role: TimeGiverRole;
  x?: number;
  y?: number;
  scale?: number;
  facing?: 1 | -1;
  expression?: TimeGiverExpression;
  frame?: number;
  lean?: number;
  headTilt?: number;
  lookX?: number;
  lookY?: number;
  walkPhase?: number;
  /** Muestra reloj de bolsillo en la mano delantera */
  holdWatch?: boolean;
  /** 0..12 horas restantes en el reloj (afecta brillo y aguja) */
  watchHours?: number;
  /** Muestra moneda dorada de tiempo siendo entregada */
  holdCoin?: boolean;
  /** Para Sofía: taza tibia en mano */
  holdMug?: boolean;
  /** Opacidad del personaje (para cuando Tomás se va desvaneciendo) */
  fadeOpacity?: number;
  leftArm?: TimeGiverArmPose;
  rightArm?: TimeGiverArmPose;
  noFloorShadow?: boolean;
  blinkOffset?: number;
}

const INK = '#0D0E12';

const TG_PALETTE = {
  martin: {
    skin: '#EBD3BE',
    skinShadow: '#BA9479',
    skinBag: '#755852',
    hair: '#241B18',
    hairShadow: '#120D0B',
    hairHi: '#3E2F2A',
    coat: '#2E3642',
    coatShadow: '#1B212A',
    vest: '#A8742A',
    vestShadow: '#744D18',
    shirt: '#EDE4D3',
    pants: '#1C1E26',
    boot: '#2D1E16',
  },
  aurelio: {
    skin: '#E2BEA4',
    skinShadow: '#AE8368',
    noseTint: '#C87C68',
    hair: '#7A7E86',
    hairShadow: '#4B4E56',
    hat: '#181A22',
    hatBand: '#7C2332',
    coat: '#5C1E2B',
    coatShadow: '#3A111A',
    vest: '#292226',
    pants: '#16161C',
    boot: '#1E1816',
  },
  sofia: {
    skin: '#F0D8C6',
    skinShadow: '#C59C82',
    hair: '#5A2C22',
    hairShadow: '#341711',
    hairHi: '#7D4133',
    coat: '#7C5840',
    coatShadow: '#523826',
    scarf: '#1E5B68',
    scarfShadow: '#123A44',
    pants: '#22242D',
    boot: '#3B251B',
  },
} as const;

/** Pupila irregular tipo estrella/garabato estilo Rick y Morty */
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
        L ${cx - r * 1.15} ${cy - r * 0.26}
        L ${cx - r * 0.42} ${cy - r * 0.35} Z`}
    fill={fill}
  />
);

/** Reloj de bolsillo de latón con brillo dinámico según las horas restantes (0..12) */
export const PocketWatchProp: React.FC<{
  x?: number;
  y?: number;
  scale?: number;
  hoursLeft?: number;
  frame?: number;
}> = ({ x = 0, y = 0, scale = 1, hoursLeft = 10, frame = 0 }) => {
  const ratio = Math.max(0, Math.min(1, hoursLeft / 12));
  const pulse = ratio > 0.08 ? 1 + Math.sin(frame * 0.25) * 0.06 : 0.94;
  const handAngle = -90 + (1 - ratio) * 330 + (ratio <= 0.12 ? Math.sin(frame * 0.9) * 5 : 0);
  const faceFill = ratio > 0.55 ? '#FEF3C7' : ratio > 0.2 ? '#D6C7AE' : '#64748B';
  const rimFill = ratio > 0.2 ? '#D99B26' : '#6B5D4A';

  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {/* Halo dorado proporcional a las horas que quedan */}
      {ratio > 0.08 ? (
        <g opacity={0.14 + ratio * 0.22}>
          <circle cx="0" cy="0" r={(34 * pulse).toFixed(1)} fill="#F59E0B" />
          <circle cx="0" cy="0" r={(23 * pulse).toFixed(1)} fill="#FEF08A" />
        </g>
      ) : null}

      {/* Argolla superior y corona */}
      <circle cx="0" cy="-21" r="5" fill="none" stroke={rimFill} strokeWidth="2.8" />
      <rect x="-4" y="-17" width="8" height="4" rx="1.5" fill={rimFill} stroke={INK} strokeWidth="2" />

      {/* Cuerpo del reloj */}
      <circle cx="0" cy="0" r="16" fill={rimFill} stroke={INK} strokeWidth="3" />
      <circle cx="0" cy="0" r="12.2" fill={faceFill} stroke={INK} strokeWidth="2" />

      {/* Marcas de horas */}
      {[0, 90, 180, 270].map((deg) => (
        <line
          key={deg}
          x1="0"
          y1="-10.5"
          x2="0"
          y2="-8"
          stroke={INK}
          strokeWidth="1.8"
          transform={`rotate(${deg})`}
        />
      ))}

      {/* Arco luminoso de tiempo disponible */}
      {ratio > 0.05 ? (
        <circle
          cx="0"
          cy="0"
          r="8.5"
          fill="none"
          stroke={ratio > 0.35 ? '#F59E0B' : '#DC2626'}
          strokeWidth="2.6"
          strokeDasharray={`${(ratio * 53.4).toFixed(1)} 60`}
          transform="rotate(-90)"
          opacity="0.85"
        />
      ) : null}

      {/* Manecillas */}
      <line x1="0" y1="0" x2="0" y2="-7.5" stroke={INK} strokeWidth="2.2" strokeLinecap="round" transform={`rotate(${handAngle.toFixed(1)})`} />
      <line x1="0" y1="0" x2="5.5" y2="0" stroke={INK} strokeWidth="1.8" strokeLinecap="round" transform={`rotate(${(handAngle * 0.25).toFixed(1)})`} />
      <circle cx="0" cy="0" r="2" fill={INK} />
    </g>
  );
};

/** Moneda dorada de "1 hora" que Tomás entrega cada vez que dice sí */
export const TimeCoinProp: React.FC<{ x?: number; y?: number; scale?: number; frame?: number }> = ({
  x = 0,
  y = 0,
  scale = 1,
  frame = 0,
}) => {
  const glow = 1 + Math.sin(frame * 0.3) * 0.08;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <circle cx="0" cy="0" r={(20 * glow).toFixed(1)} fill="#F59E0B" opacity="0.22" />
      <circle cx="0" cy="0" r="11" fill="#FBBF24" stroke={INK} strokeWidth="2.6" />
      <circle cx="0" cy="0" r="7.5" fill="none" stroke="#92400E" strokeWidth="1.5" />
      <line x1="0" y1="-4.5" x2="0" y2="0.5" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      <line x1="0" y1="0.5" x2="3.5" y2="2" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
    </g>
  );
};

/** Personaje compacto de pm03 (tinta granulada + ojos R&M + narices y siluetas muy distintas) */
export const TimeGiverCharacter: React.FC<TimeGiverCharacterProps> = ({
  role,
  x = 0,
  y = 0,
  scale = 1,
  facing = 1,
  expression = 'kind',
  frame = 0,
  lean = 0,
  headTilt = 0,
  lookX = 0,
  lookY = 0,
  walkPhase,
  holdWatch = false,
  watchHours = 10,
  holdCoin = false,
  holdMug = false,
  fadeOpacity = 1,
  leftArm = { shoulder: 12, elbow: -10 },
  rightArm = { shoulder: -18, elbow: -20 },
  noFloorShadow = false,
  blinkOffset = 0,
}) => {
  const breathe = Math.sin(frame * 0.09 + blinkOffset) * 2.1;
  const isWalking = typeof walkPhase === 'number';
  const stepL = isWalking ? Math.sin(walkPhase!) * 16 : 0;
  const stepR = isWalking ? Math.sin(walkPhase! + Math.PI) * 16 : 0;
  const bob = isWalking ? Math.abs(Math.sin(walkPhase!)) * -4.2 : 0;

  const blinkCycle = (frame + Math.round(blinkOffset * 31)) % 116;
  const isBlinking = blinkCycle >= 111 && blinkCycle <= 114;

  // Proporciones compactas y distintas entre los 3 personajes
  const bodyW = role === 'aurelio' ? 1.18 : role === 'sofia' ? 0.92 : 1.0;
  const headY = role === 'aurelio' ? -130 : role === 'sofia' ? -134 : -138;
  const torsoTop = -106;

  const pX = Math.max(-4, Math.min(4, lookX * 3.8));
  const pY = Math.max(-3, Math.min(3, lookY * 2.8));

  const coatFill =
    role === 'martin'
      ? TG_PALETTE.martin.coat
      : role === 'aurelio'
        ? TG_PALETTE.aurelio.coat
        : TG_PALETTE.sofia.coat;
  const coatShadow =
    role === 'martin'
      ? TG_PALETTE.martin.coatShadow
      : role === 'aurelio'
        ? TG_PALETTE.aurelio.coatShadow
        : TG_PALETTE.sofia.coatShadow;
  const skinFill =
    role === 'martin'
      ? TG_PALETTE.martin.skin
      : role === 'aurelio'
        ? TG_PALETTE.aurelio.skin
        : TG_PALETTE.sofia.skin;
  const skinShadow =
    role === 'martin'
      ? TG_PALETTE.martin.skinShadow
      : role === 'aurelio'
        ? TG_PALETTE.aurelio.skinShadow
        : TG_PALETTE.sofia.skinShadow;
  const pantsFill =
    role === 'martin'
      ? TG_PALETTE.martin.pants
      : role === 'aurelio'
        ? TG_PALETTE.aurelio.pants
        : TG_PALETTE.sofia.pants;
  const bootFill =
    role === 'martin'
      ? TG_PALETTE.martin.boot
      : role === 'aurelio'
        ? TG_PALETTE.aurelio.boot
        : TG_PALETTE.sofia.boot;

  const isExhausted = expression === 'tired' || expression === 'empty' || expression === 'guilty';

  // Expresión de cejas y boca
  const renderFaceDetails = () => {
    const eyeR = role === 'sofia' ? 11.5 : 12.2;
    const eyeL = -11;
    const eyeRPos = 12;
    const eyeY = -4;

    return (
      <g>
        {/* Ojeras profundas cuando Martín está agotado o vacío */}
        {(role === 'martin' && isExhausted) || expression === 'empty' ? (
          <g stroke={TG_PALETTE.martin.skinBag} strokeWidth="2.6" fill="none" strokeLinecap="round" opacity="0.88">
            <path d={`M ${eyeL - 9} ${eyeY + 13} Q ${eyeL} ${eyeY + 18}, ${eyeL + 9} ${eyeY + 13}`} />
            <path d={`M ${eyeRPos - 9} ${eyeY + 13} Q ${eyeRPos} ${eyeY + 18}, ${eyeRPos + 9} ${eyeY + 13}`} />
            {expression === 'empty' ? (
              <>
                <path d={`M ${eyeL - 7} ${eyeY + 17} Q ${eyeL} ${eyeY + 21}, ${eyeL + 7} ${eyeY + 17}`} opacity="0.7" />
                <path d={`M ${eyeRPos - 7} ${eyeY + 17} Q ${eyeRPos} ${eyeY + 21}, ${eyeRPos + 7} ${eyeY + 17}`} opacity="0.7" />
              </>
            ) : null}
          </g>
        ) : null}

        {/* Ojos grandes estilo Rick & Morty con pupila garabato */}
        {[eyeL, eyeRPos].map((ex, idx) => (
          <g key={idx}>
            <ellipse
              cx={ex}
              cy={eyeY}
              rx={eyeR}
              ry={isBlinking ? 1.8 : eyeR * (expression === 'empty' ? 0.92 : 1.02)}
              fill="#F8F7F2"
              stroke={INK}
              strokeWidth="3"
            />
            {!isBlinking ? (
              <ScribblePupil
                cx={ex + pX}
                cy={eyeY + pY}
                r={expression === 'empty' ? 2.4 : 3.3}
              />
            ) : null}
            {/* Párpado caído para cansancio o mirada exigente de Don Aurelio */}
            {!isBlinking && (isExhausted || expression === 'demanding') ? (
              <path
                d={`M ${ex - eyeR} ${eyeY - 3} Q ${ex} ${eyeY - (expression === 'demanding' ? 1 : 3)}, ${ex + eyeR} ${eyeY - 3} L ${ex + eyeR} ${eyeY - eyeR - 2} L ${ex - eyeR} ${eyeY - eyeR - 2} Z`}
                fill={skinShadow}
                stroke={INK}
                strokeWidth="2.4"
              />
            ) : null}
          </g>
        ))}

        {/* Monóculo dorado para Don Aurelio */}
        {role === 'aurelio' ? (
          <g>
            <circle cx={eyeRPos} cy={eyeY} r={eyeR + 2.5} fill="#FEF08A" fillOpacity="0.14" stroke="#D99B26" strokeWidth="2.6" />
            <path d={`M ${eyeRPos + eyeR + 2} ${eyeY + 6} Q ${eyeRPos + 20} ${eyeY + 26}, ${eyeRPos + 14} ${eyeY + 46}`} fill="none" stroke="#D99B26" strokeWidth="1.8" />
          </g>
        ) : null}

        {/* Cejas expresivas */}
        {expression === 'demanding' ? (
          <g stroke={INK} strokeWidth="3.8" strokeLinecap="round">
            <line x1={eyeL - 10} y1={eyeY - 17} x2={eyeL + 9} y2={eyeY - 12} />
            <line x1={eyeRPos - 9} y1={eyeY - 12} x2={eyeRPos + 10} y2={eyeY - 17} />
          </g>
        ) : expression === 'guilty' || expression === 'tired' || expression === 'concerned' ? (
          <g stroke={INK} strokeWidth="3.2" strokeLinecap="round">
            <path d={`M ${eyeL - 10} ${eyeY - 12} Q ${eyeL} ${eyeY - 18}, ${eyeL + 8} ${eyeY - 16}`} fill="none" />
            <path d={`M ${eyeRPos - 8} ${eyeY - 16} Q ${eyeRPos} ${eyeY - 18}, ${eyeRPos + 10} ${eyeY - 12}`} fill="none" />
          </g>
        ) : expression === 'firm' ? (
          <g stroke={INK} strokeWidth="3.6" strokeLinecap="round">
            <line x1={eyeL - 9} y1={eyeY - 16} x2={eyeL + 9} y2={eyeY - 14} />
            <line x1={eyeRPos - 9} y1={eyeY - 14} x2={eyeRPos + 9} y2={eyeY - 16} />
          </g>
        ) : (
          <g stroke={INK} strokeWidth="3" strokeLinecap="round">
            <path d={`M ${eyeL - 9} ${eyeY - 15} Q ${eyeL} ${eyeY - 19}, ${eyeL + 8} ${eyeY - 15}`} fill="none" />
            <path d={`M ${eyeRPos - 8} ${eyeY - 15} Q ${eyeRPos} ${eyeY - 19}, ${eyeRPos + 9} ${eyeY - 15}`} fill="none" />
          </g>
        )}

        {/* NARICES 100% DISTINTAS POR PERSONAJE */}
        {role === 'martin' ? (
          /* Nariz redondeada suave */
          <path d="M 1 4 C 7 6, 7 13, 0 13" fill={skinShadow} stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
        ) : role === 'aurelio' ? (
          /* Nariz larga aguileña prominente con tono rojizo */
          <path d="M 0 1 C 14 4, 15 15, 2 17 C -2 17, -3 13, 0 11" fill={TG_PALETTE.aurelio.noseTint} stroke={INK} strokeWidth="3" strokeLinecap="round" />
        ) : (
          /* Sofía: nariz pequeña fina respingada + pecas */
          <g>
            <path d="M 1 5 L 6 10 L 1 11.5" fill="none" stroke={INK} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="-13" cy="11" r="1.4" fill="#9A5B40" opacity="0.7" />
            <circle cx="-9" cy="13" r="1.3" fill="#9A5B40" opacity="0.7" />
            <circle cx="13" cy="11" r="1.4" fill="#9A5B40" opacity="0.7" />
            <circle cx="17" cy="13" r="1.3" fill="#9A5B40" opacity="0.7" />
          </g>
        )}

        {/* Bigote grueso canoso en puntas para Don Aurelio */}
        {role === 'aurelio' ? (
          <path
            d="M -20 20 Q -10 13, 1 18 Q 12 13, 22 20 Q 12 26, 1 22 Q -10 26, -20 20 Z"
            fill={TG_PALETTE.aurelio.hair}
            stroke={INK}
            strokeWidth="2.8"
          />
        ) : null}

        {/* Boca */}
        {role === 'aurelio' ? (
          <path d="M -8 26 Q 1 29, 10 25" fill="none" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
        ) : expression === 'smile' || expression === 'kind' ? (
          <path d="M -10 20 Q 1 27, 11 19" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
        ) : expression === 'firm' ? (
          <path d="M -9 22 L 9 21" fill="none" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
        ) : expression === 'empty' ? (
          <ellipse cx="1" cy="23" rx="6" ry="3.2" fill="#2A1414" stroke={INK} strokeWidth="2.6" />
        ) : (
          <path d="M -9 24 Q 1 18, 10 24" fill="none" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
        )}
      </g>
    );
  };

  const renderHairAndHat = () => {
    if (role === 'martin') {
      return (
        <g>
          <path
            d="M -36 -14 C -38 -42, -16 -52, 6 -50 C 26 -48, 40 -34, 36 -10 C 31 -22, 18 -27, 2 -26 C -14 -25, -26 -24, -36 -14 Z"
            fill={TG_PALETTE.martin.hair}
            stroke={INK}
            strokeWidth="3.2"
          />
          {/* Mechón rebelde cayendo a un costado */}
          <path d="M -6 -48 Q -18 -34, -12 -22" fill="none" stroke={TG_PALETTE.martin.hairHi} strokeWidth="3" strokeLinecap="round" />
          <path d="M 10 -49 Q 20 -36, 15 -24" fill="none" stroke={TG_PALETTE.martin.hairShadow} strokeWidth="2.6" strokeLinecap="round" />
        </g>
      );
    }
    if (role === 'aurelio') {
      return (
        <g>
          {/* Patillas canosas */}
          <path d="M -35 -8 L -32 8 L -26 4 L -28 -10 Z" fill={TG_PALETTE.aurelio.hair} stroke={INK} strokeWidth="2.4" />
          <path d="M 35 -8 L 32 8 L 26 4 L 28 -10 Z" fill={TG_PALETTE.aurelio.hair} stroke={INK} strokeWidth="2.4" />
          {/* Sombrero bombín clásico */}
          <path
            d="M -32 -26 C -30 -60, 30 -60, 32 -26 Z"
            fill={TG_PALETTE.aurelio.hat}
            stroke={INK}
            strokeWidth="3.4"
          />
          <rect x="-32" y="-33" width="64" height="8" fill={TG_PALETTE.aurelio.hatBand} stroke={INK} strokeWidth="2.4" />
          <path d="M -46 -25 Q 0 -19, 46 -25" fill="none" stroke={TG_PALETTE.aurelio.hat} strokeWidth="7" strokeLinecap="round" />
          <path d="M -46 -25 Q 0 -19, 46 -25" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
        </g>
      );
    }
    // Sofía: melena corta ondulada con flequillo lateral + boina cálida
    return (
      <g>
        <path
          d="M -36 -16 C -42 4, -40 24, -26 32 L -20 14 Z"
          fill={TG_PALETTE.sofia.hairShadow}
          stroke={INK}
          strokeWidth="3"
        />
        <path
          d="M 36 -16 C 42 4, 40 24, 26 32 L 20 14 Z"
          fill={TG_PALETTE.sofia.hairShadow}
          stroke={INK}
          strokeWidth="3"
        />
        <path
          d="M -36 -14 C -38 -42, -14 -50, 8 -48 C 28 -46, 38 -32, 36 -12 C 24 -24, 10 -24, -4 -22 C -18 -20, -28 -22, -36 -14 Z"
          fill={TG_PALETTE.sofia.hair}
          stroke={INK}
          strokeWidth="3.2"
        />
        <path d="M -28 -36 C -16 -56, 20 -58, 34 -36 C 18 -40, -10 -40, -28 -36 Z" fill={TG_PALETTE.sofia.scarf} stroke={INK} strokeWidth="3" />
      </g>
    );
  };

  return (
    <g
      transform={`translate(${x.toFixed(1)} ${(y + bob).toFixed(1)}) scale(${(scale * facing).toFixed(3)} ${scale.toFixed(3)})`}
      opacity={fadeOpacity}
    >
      {/* Sombra plana en el suelo empedrado */}
      {!noFloorShadow ? (
        <ellipse cx="0" cy="4" rx={36 * bodyW} ry="10" fill="#05070B" opacity="0.58" />
      ) : null}

      {/* Piernas compactas */}
      <g transform={`translate(-12 -42) rotate(${stepL.toFixed(1)})`}>
        <rect x="-8" y="0" width="16" height="32" rx="6" fill={pantsFill} stroke={INK} strokeWidth="3.2" />
        <path d="M -10 28 L 12 28 C 16 28, 17 42, 12 42 L -11 42 Z" fill={bootFill} stroke={INK} strokeWidth="3.2" />
      </g>
      <g transform={`translate(12 -42) rotate(${stepR.toFixed(1)})`}>
        <rect x="-8" y="0" width="16" height="32" rx="6" fill={pantsFill} stroke={INK} strokeWidth="3.2" />
        <path d="M -10 28 L 12 28 C 16 28, 17 42, 12 42 L -11 42 Z" fill={bootFill} stroke={INK} strokeWidth="3.2" />
      </g>

      {/* Brazo trasero */}
      <g transform={`translate(${(-24 * bodyW).toFixed(1)} ${(torsoTop + 14 + breathe).toFixed(1)}) rotate(${leftArm.shoulder})`}>
        <rect x="-8" y="0" width="16" height="34" rx="7" fill={coatShadow} stroke={INK} strokeWidth="3.2" />
        <g transform={`translate(0 30) rotate(${leftArm.elbow})`}>
          <rect x="-7" y="0" width="14" height="28" rx="6" fill={coatShadow} stroke={INK} strokeWidth="3" />
          <circle cx="0" cy="30" r="7.5" fill={skinShadow} stroke={INK} strokeWidth="2.8" />
        </g>
      </g>

      {/* Torso + Cabeza */}
      <g transform={`translate(0 ${breathe.toFixed(1)}) rotate(${lean})`}>
        {/* Abrigo / Cuerpo */}
        <path
          d={`M ${-26 * bodyW} ${torsoTop}
              Q 0 ${torsoTop - 8}, ${26 * bodyW} ${torsoTop}
              L ${34 * bodyW} -34
              L ${-34 * bodyW} -34 Z`}
          fill={coatFill}
          stroke={INK}
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        {/* Sombra lateral cel-shading plano */}
        <path
          d={`M ${-26 * bodyW} ${torsoTop} L ${-8 * bodyW} ${torsoTop} L ${-12 * bodyW} -34 L ${-34 * bodyW} -34 Z`}
          fill={coatShadow}
        />

        {/* Detalle frontal de ropa */}
        {role === 'martin' ? (
          <g>
            {/* Chaleco ocre + cadena del reloj de bolsillo */}
            <polygon points="-13,-104 13,-104 16,-40 -16,-40" fill={TG_PALETTE.martin.vest} stroke={INK} strokeWidth="2.8" />
            <polygon points="-7,-104 7,-104 0,-84" fill={TG_PALETTE.martin.shirt} stroke={INK} strokeWidth="2.2" />
            <path d="M 4 -68 Q 14 -54, 22 -64" fill="none" stroke="#D99B26" strokeWidth="2.4" strokeLinecap="round" />
            <circle cx="0" cy="-76" r="2.2" fill={INK} />
            <circle cx="0" cy="-62" r="2.2" fill={INK} />
          </g>
        ) : role === 'aurelio' ? (
          <g>
            {/* Chaleco oscuro con cadena doble de oro */}
            <polygon points="-15,-104 15,-104 20,-38 -20,-38" fill={TG_PALETTE.aurelio.vest} stroke={INK} strokeWidth="2.8" />
            <path d="M -16 -64 Q 0 -50, 16 -64" fill="none" stroke="#FBBF24" strokeWidth="2.8" />
            <circle cx="0" cy="-57" r="3.4" fill="#FBBF24" stroke={INK} strokeWidth="1.8" />
          </g>
        ) : (
          <g>
            {/* Bufanda azul petróleo de Sofía */}
            <path
              d="M -24 -105 Q 0 -94, 24 -105 L 22 -86 Q 0 -76, -22 -86 Z"
              fill={TG_PALETTE.sofia.scarf}
              stroke={INK}
              strokeWidth="3"
            />
            <path d="M 6 -92 L 16 -56 L 2 -54 L -4 -88 Z" fill={TG_PALETTE.sofia.scarfShadow} stroke={INK} strokeWidth="2.8" />
          </g>
        )}

        {/* Líneas sutiles de tinta grabada en el abrigo */}
        <g stroke={INK} strokeWidth="1.8" opacity="0.35">
          <line x1={-22 * bodyW} y1="-58" x2={-14 * bodyW} y2="-52" />
          <line x1={-24 * bodyW} y1="-50" x2={-16 * bodyW} y2="-44" />
        </g>

        {/* Cabeza (pivote en la base del cuello) */}
        <g transform={`translate(0 ${headY}) rotate(${headTilt})`}>
          {/* Oreja izquierda */}
          <ellipse cx="-34" cy="4" rx="7" ry="9" fill={skinShadow} stroke={INK} strokeWidth="3" />
          {/* Cráneo compacto redondeado */}
          <ellipse cx="0" cy="0" rx={role === 'aurelio' ? 37 : 35} ry={role === 'aurelio' ? 33 : 35} fill={skinFill} stroke={INK} strokeWidth="3.5" />
          {/* Sombra cel-shading costado izquierdo */}
          <path d="M -34 0 A 35 35 0 0 1 -10 -33 L -18 33 A 35 35 0 0 1 -34 0 Z" fill={skinShadow} opacity="0.72" />
          {renderFaceDetails()}
          {renderHairAndHat()}
        </g>

        {/* Brazo delantero (con reloj, moneda o taza) */}
        <g transform={`translate(${(24 * bodyW).toFixed(1)} ${(torsoTop + 14).toFixed(1)}) rotate(${rightArm.shoulder})`}>
          <rect x="-8" y="0" width="16" height="34" rx="7" fill={coatFill} stroke={INK} strokeWidth="3.2" />
          <g transform={`translate(0 30) rotate(${rightArm.elbow})`}>
            <rect x="-7" y="0" width="14" height="28" rx="6" fill={coatFill} stroke={INK} strokeWidth="3" />
            <circle cx="0" cy="30" r="8" fill={skinFill} stroke={INK} strokeWidth="2.8" />
            {holdWatch ? (
              <g transform={`translate(4 34) rotate(${-(rightArm.shoulder + rightArm.elbow)})`}>
                <line x1="0" y1="-2" x2="0" y2="10" stroke="#D99B26" strokeWidth="2.4" />
                <PocketWatchProp x={0} y={24} scale={1.08} hoursLeft={watchHours} frame={frame} />
              </g>
            ) : null}
            {holdCoin ? (
              <g transform={`translate(6 34) rotate(${-(rightArm.shoulder + rightArm.elbow)})`}>
                <TimeCoinProp x={0} y={0} scale={1.05} frame={frame} />
              </g>
            ) : null}
            {holdMug ? (
              <g transform={`translate(4 30) rotate(${-(rightArm.shoulder + rightArm.elbow)})`}>
                <rect x="-8" y="-4" width="16" height="16" rx="3" fill="#E2E8F0" stroke={INK} strokeWidth="2.6" />
                <path d="M 8 0 C 14 0, 14 9, 8 9" fill="none" stroke={INK} strokeWidth="2.4" />
                <path d="M -3 -9 Q -6 -16, -2 -22" fill="none" stroke="#CBD5E1" strokeWidth="2" opacity="0.7" />
                <path d="M 3 -9 Q 6 -16, 2 -22" fill="none" stroke="#CBD5E1" strokeWidth="2" opacity="0.7" />
              </g>
            ) : null}
          </g>
        </g>
      </g>
    </g>
  );
};

/** Lámina de preview 1920x1080 para aprobar los 3 personajes + el reloj de bolsillo antes de animar */
export const TimeGiverCharacterPreview: React.FC = () => {
  const frame = useCurrentFrame();
  const uid = useId().replace(/:/g, '');
  const roughId = `tg-prev-rough-${uid}`;
  const grainId = `tg-prev-grain-${uid}`;

  return (
    <AbsoluteFill style={{ backgroundColor: '#0C1018' }}>
      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ display: 'block' }}>
        <defs>
          <filter id={roughId} x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence type="fractalNoise" baseFrequency="0.055" numOctaves="3" seed={Math.floor(frame / 4)} result="n" />
            <feDisplacementMap in="SourceGraphic" in2="n" scale="2.6" xChannelSelector="R" yChannelSelector="G" />
          </filter>
          <filter id={grainId}>
            <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" stitchTiles="stitch" />
            <feColorMatrix type="saturate" values="0" />
          </filter>
        </defs>

        {/* Fondo pueblo empedrado nocturno con neblina y faroles cálidos */}
        <rect x="0" y="0" width="1920" height="780" fill="#0D1320" />
        <rect x="0" y="420" width="1920" height="400" fill="#151E30" />
        {/* Siluetas de tejados y torre del reloj al fondo */}
        <path
          d="M 0 780 L 0 540 L 140 460 L 290 540 L 290 480 L 460 480 L 460 560 L 840 560 L 870 300 L 960 220 L 1050 300 L 1080 560 L 1460 560 L 1460 470 L 1640 420 L 1800 500 L 1920 470 L 1920 780 Z"
          fill="#090D16"
        />
        {/* Esfera del reloj de la torre al fondo */}
        <circle cx="960" cy="370" r="46" fill="#FDE68A" opacity="0.24" />
        <circle cx="960" cy="370" r="34" fill="#FEF3C7" stroke={INK} strokeWidth="3.5" opacity="0.72" />
        <line x1="960" y1="370" x2="960" y2="346" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
        <line x1="960" y1="370" x2="978" y2="370" stroke={INK} strokeWidth="3" strokeLinecap="round" />

        {/* Niebla baja */}
        <ellipse cx="960" cy="760" rx="1100" ry="90" fill="#94A3B8" opacity="0.14" />
        {/* Suelo empedrado */}
        <rect x="0" y="775" width="1920" height="305" fill="#121620" stroke={INK} strokeWidth="4" />

        {/* Título superior limpio */}
        <text x="960" y="92" textAnchor="middle" fontFamily={FONTS.serifDisplay} fontSize="54" fontWeight="700" fill="#FAF6EE">
          Brrumario · El Hombre que Regalaba sus Horas — Personajes SVG
        </text>
        <text x="960" y="138" textAnchor="middle" fontFamily={FONTS.subtitle} fontSize="24" fill="#94A3B8">
          Estilo compacto granulado · ojos expresivos R&amp;M · narices y siluetas únicas · 100% código SVG
        </text>

        {/* Los 4 módulos con tinta granulada */}
        <g filter={`url(#${roughId})`}>
          {/* 1. Martín (lleno / amable) */}
          <TimeGiverCharacter
            role="martin"
            x={300}
            y={825}
            scale={1.85}
            facing={1}
            expression="kind"
            frame={frame}
            holdWatch
            watchHours={11}
            rightArm={{ shoulder: -54, elbow: -26 }}
          />
          {/* 2. Martín (agotado / regalando su última hora) */}
          <TimeGiverCharacter
            role="martin"
            x={690}
            y={825}
            scale={1.85}
            facing={1}
            expression="empty"
            frame={frame}
            lean={6}
            holdCoin
            fadeOpacity={0.78}
            rightArm={{ shoulder: -44, elbow: -18 }}
          />
          {/* 3. Don Aurelio (vecino exigente con bombín, monóculo y nariz aguileña) */}
          <TimeGiverCharacter
            role="aurelio"
            x={1110}
            y={825}
            scale={1.85}
            facing={-1}
            expression="demanding"
            frame={frame}
            holdWatch
            watchHours={12}
            rightArm={{ shoulder: -58, elbow: -18 }}
          />
          {/* 4. Sofía (amiga sincera con boina, bufanda azul y taza tibia) */}
          <TimeGiverCharacter
            role="sofia"
            x={1520}
            y={825}
            scale={1.85}
            facing={-1}
            expression="concerned"
            frame={frame}
            holdMug
            rightArm={{ shoulder: -46, elbow: -24 }}
          />

          {/* Detalle del Reloj de Bolsillo en 3 estados */}
          <g transform="translate(1755 310)">
            <PocketWatchProp x={0} y={0} scale={2.2} hoursLeft={11} frame={frame} />
            <PocketWatchProp x={0} y={165} scale={2.2} hoursLeft={4} frame={frame} />
            <PocketWatchProp x={0} y={330} scale={2.2} hoursLeft={0.5} frame={frame} />
          </g>
        </g>

        {/* Etiquetas claras bajo cada personaje */}
        {[
          { x: 280, title: 'Martín (Inicio)', sub: 'Amable · reloj 11h · nariz redonda' },
          { x: 670, title: 'Martín (Agotado)', sub: 'Ojeras · transparente · entrega hora' },
          { x: 1090, title: 'Don Aurelio', sub: 'Bombín · monóculo · nariz aguileña' },
          { x: 1495, title: 'Sofía', sub: 'Boina · bufanda petróleo · pecas' },
        ].map((lbl, i) => (
          <g key={i} transform={`translate(${lbl.x} 910)`}>
            <text x="0" y="0" textAnchor="middle" fontFamily={FONTS.serifDisplay} fontSize="32" fontWeight="700" fill="#FEF3C7">
              {lbl.title}
            </text>
            <text x="0" y="34" textAnchor="middle" fontFamily={FONTS.subtitle} fontSize="18" fill="#CBD5E1">
              {lbl.sub}
            </text>
          </g>
        ))}

        {/* Etiquetas de los 3 estados del reloj */}
        <g fontFamily={FONTS.subtitle} fontSize="18" fill="#FDE68A" textAnchor="middle">
          <text x="1755" y="382">11h · Lleno</text>
          <text x="1755" y="547">4h · Gastado</text>
          <text x="1755" y="712">0h · Casi parado</text>
        </g>

        <rect x="0" y="0" width="1920" height="1080" filter={`url(#${grainId})`} opacity="0.06" />
      </svg>
    </AbsoluteFill>
  );
};
