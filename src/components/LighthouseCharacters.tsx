import React, { useId } from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { FONTS } from '../fonts';
import { BrrumarioAtmosphere } from './BrrumarioAtmosphere';

export const LH_INK = '#090D16';

export type LighthouseRole = 'sebastian' | 'lucia' | 'ernesto';
export type LighthouseExpression =
  | 'weary'
  | 'bitter'
  | 'doubt'
  | 'shock'
  | 'wonder'
  | 'peaceful'
  | 'focused'
  | 'alarmed'
  | 'grateful'
  | 'kind';

export interface LighthouseArmPose {
  shoulder: number;
  elbow: number;
}

export interface LighthouseCharacterProps {
  role: LighthouseRole;
  x?: number;
  y?: number;
  scale?: number;
  facing?: 1 | -1;
  expression?: LighthouseExpression;
  frame?: number;
  lean?: number;
  headTilt?: number;
  lookX?: number;
  lookY?: number;
  walkPhase?: number;
  /** Rim light cálido ámbar en el costado iluminado por la lámpara */
  warmRim?: boolean;
  holdOilCan?: boolean;
  holdLogbook?: boolean;
  holdCompass?: boolean;
  holdLetters?: boolean;
  holdMatch?: boolean;
  leftArm?: LighthouseArmPose;
  rightArm?: LighthouseArmPose;
  noFloorShadow?: boolean;
  blinkOffset?: number;
}

const PAL = {
  sebastian: {
    skin: '#E6CBB5',
    skinShadow: '#B48D72',
    bag: '#6F524C',
    hair: '#3E4856',
    hairHi: '#7C8A9C',
    beard: '#505B6A',
    beanie: '#2A3A4B',
    beanieFold: '#1B2734',
    coat: '#172538',
    coatShadow: '#0D1724',
    collar: '#30435B',
    sweater: '#D7CCB8',
    pants: '#111824',
    boot: '#241812',
  },
  lucia: {
    skin: '#F0D7C4',
    skinShadow: '#C39980',
    hair: '#3A231B',
    hairHi: '#623D2F',
    coat: '#1D423A',
    coatShadow: '#122C26',
    collar: '#2E5D52',
    scarf: '#B44332',
    pants: '#161D26',
    boot: '#2C1D16',
  },
  ernesto: {
    skin: '#E8C9B2',
    skinShadow: '#B78F75',
    hair: '#D6DEE8',
    mustache: '#CBD5E1',
    cap: '#1C2B40',
    capBrim: '#0F1826',
    coat: '#8E5327',
    coatShadow: '#643818',
    collar: '#A86736',
    satchel: '#4B2A15',
    pants: '#1B212C',
    boot: '#221712',
  },
} as const;

/** Pupila irregular tipo estrella/garabato estilo Rick y Morty */
const ScribblePupil: React.FC<{ cx: number; cy: number; r?: number }> = ({ cx, cy, r = 3.1 }) => (
  <path
    d={`M ${cx} ${cy - r * 1.18}
        L ${cx + r * 0.42} ${cy - r * 0.34}
        L ${cx + r * 1.16} ${cy - r * 0.28}
        L ${cx + r * 0.46} ${cy + r * 0.32}
        L ${cx + r * 0.86} ${cy + r * 1.06}
        L ${cx} ${cy + r * 0.56}
        L ${cx - r * 0.86} ${cy + r * 1.08}
        L ${cx - r * 0.48} ${cy + r * 0.30}
        L ${cx - r * 1.16} ${cy - r * 0.26}
        L ${cx - r * 0.42} ${cy - r * 0.34} Z`}
    fill={LH_INK}
  />
);

/** Aceitera de latón para la lámpara Fresnel */
export const BrassOilCanProp: React.FC<{ x?: number; y?: number; scale?: number; rotation?: number }> = ({
  x = 0,
  y = 0,
  scale = 1,
  rotation = 0,
}) => (
  <g transform={`translate(${x} ${y}) rotate(${rotation}) scale(${scale})`}>
    <path d="M -16 14 L -12 -10 L 12 -10 L 16 14 Z" fill="#C98F2B" stroke={LH_INK} strokeWidth="2.8" strokeLinejoin="round" />
    <path d="M 3 -10 L 12 -10 L 16 14 L 5 14 Z" fill="#9A6818" />
    <path d="M -7 -10 L -5 -16 L 5 -16 L 7 -10 Z" fill="#E3B34C" stroke={LH_INK} strokeWidth="2.4" />
    <path d="M 6 -13 L 28 -27 L 25 -22 L 9 -8" fill="#E3B34C" stroke={LH_INK} strokeWidth="2.4" strokeLinejoin="round" />
    <path d="M -13 -4 C -24 -6, -25 10, -14 10" fill="none" stroke={LH_INK} strokeWidth="3.2" strokeLinecap="round" />
  </g>
);

/** Cuaderno de bitácora del faro */
export const LighthouseLogbookProp: React.FC<{ x?: number; y?: number; scale?: number; rotation?: number }> = ({
  x = 0,
  y = 0,
  scale = 1,
  rotation = 0,
}) => (
  <g transform={`translate(${x} ${y}) rotate(${rotation}) scale(${scale})`}>
    <rect x="-17" y="-22" width="34" height="44" rx="4" fill="#2A3A4B" stroke={LH_INK} strokeWidth="2.8" />
    <rect x="-13" y="-19" width="28" height="38" rx="2" fill="#EFE4CC" stroke={LH_INK} strokeWidth="2" />
    <line x1="-8" y1="-9" x2="9" y2="-9" stroke="#334155" strokeWidth="2.2" strokeLinecap="round" />
    <line x1="-8" y1="-1" x2="7" y2="-1" stroke="#64748B" strokeWidth="1.8" strokeLinecap="round" />
    <line x1="-8" y1="7" x2="9" y2="7" stroke="#64748B" strokeWidth="1.8" strokeLinecap="round" />
    <rect x="-17" y="-22" width="7" height="44" rx="2" fill="#182330" stroke={LH_INK} strokeWidth="2.2" />
  </g>
);

/** Brújula marítima de latón */
export const BrassCompassProp: React.FC<{ x?: number; y?: number; scale?: number; frame?: number }> = ({
  x = 0,
  y = 0,
  scale = 1,
  frame = 0,
}) => {
  const wobble = Math.sin(frame * 0.14) * 14;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <circle cx="0" cy="0" r="19" fill="#D59E36" stroke={LH_INK} strokeWidth="2.8" />
      <circle cx="0" cy="0" r="13.5" fill="#F6ECD6" stroke={LH_INK} strokeWidth="2" />
      <g transform={`rotate(${wobble.toFixed(1)})`}>
        <polygon points="0,-10 3.4,0 0,3 -3.4,0" fill="#B91C1C" />
        <polygon points="0,10 3.4,0 0,-2 -3.4,0" fill="#1E293B" />
      </g>
      <circle cx="0" cy="0" r="2.2" fill={LH_INK} />
    </g>
  );
};

/** Atado de cartas selladas con lacre rojo */
export const LetterBundleProp: React.FC<{ x?: number; y?: number; scale?: number; rotation?: number }> = ({
  x = 0,
  y = 0,
  scale = 1,
  rotation = 0,
}) => (
  <g transform={`translate(${x} ${y}) rotate(${rotation}) scale(${scale})`}>
    <rect x="-24" y="-14" width="48" height="28" rx="3" fill="#DEC89E" stroke={LH_INK} strokeWidth="2.6" transform="rotate(-6)" />
    <rect x="-23" y="-13" width="46" height="26" rx="3" fill="#F3E5C8" stroke={LH_INK} strokeWidth="2.8" />
    <path d="M -23 -12 L 0 3 L 23 -12" fill="none" stroke={LH_INK} strokeWidth="2.2" strokeLinejoin="round" />
    <line x1="0" y1="-13" x2="0" y2="13" stroke="#854D27" strokeWidth="3.2" />
    <circle cx="0" cy="2" r="5.5" fill="#991B1B" stroke={LH_INK} strokeWidth="2" />
  </g>
);

/** Fósforo encendido con halo cálido */
export const LitMatchProp: React.FC<{ x?: number; y?: number; scale?: number; frame?: number }> = ({
  x = 0,
  y = 0,
  scale = 1,
  frame = 0,
}) => {
  const flicker = 0.88 + Math.sin(frame * 0.55) * 0.12;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <line x1="0" y1="16" x2="0" y2="-10" stroke="#D2A679" strokeWidth="3.2" strokeLinecap="round" />
      <circle cx="0" cy="-16" r={22 * flicker} fill="#F59E0B" opacity="0.28" />
      <path
        d={`M 0 ${-28 * flicker} C 7 -20, 6 -11, 0 -10 C -6 -11, -7 -20, 0 ${-28 * flicker} Z`}
        fill="#FBBF24"
        stroke={LH_INK}
        strokeWidth="1.8"
      />
      <path d="M 0 -22 C 3.2 -17, 2.8 -12, 0 -11 C -2.8 -12, -3.2 -17, 0 -22 Z" fill="#FFFBEB" />
    </g>
  );
};

/** Brazo articulado de 2 segmentos (hombro -> codo -> muñeca -> mano con pulgar) sin huecos */
const ArticulatedArm: React.FC<{
  sx: number;
  sy: number;
  shoulderDeg: number;
  elbowDeg: number;
  sleeveColor: string;
  sleeveShadow: string;
  cuffColor: string;
  skinColor: string;
  upperLen?: number;
  foreLen?: number;
  children?: React.ReactNode;
}> = ({
  sx,
  sy,
  shoulderDeg,
  elbowDeg,
  sleeveColor,
  sleeveShadow,
  cuffColor,
  skinColor,
  upperLen = 30,
  foreLen = 28,
  children,
}) => {
  const totalRot = shoulderDeg + elbowDeg;
  return (
    <g transform={`translate(${sx} ${sy}) rotate(${shoulderDeg})`}>
      {/* Hombro redondeado continuo */}
      <circle cx="0" cy="0" r="8.6" fill={sleeveColor} stroke={LH_INK} strokeWidth="2.8" />
      {/* Brazo superior */}
      <path
        d={`M -8 0 C -8.5 ${upperLen * 0.5}, -7.5 ${upperLen}, -6.8 ${upperLen} L 6.8 ${upperLen} C 7.5 ${upperLen}, 8.5 ${upperLen * 0.5}, 8 0 Z`}
        fill={sleeveColor}
        stroke={LH_INK}
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      <path
        d={`M 1.5 2 L 7.4 2 L 6.5 ${upperLen - 1} L 1.5 ${upperLen - 1} Z`}
        fill={sleeveShadow}
        opacity="0.72"
      />
      {/* Articulación del codo */}
      <g transform={`translate(0 ${upperLen}) rotate(${elbowDeg})`}>
        <circle cx="0" cy="0" r="6.8" fill={sleeveColor} stroke={LH_INK} strokeWidth="2.4" />
        {/* Antebrazo */}
        <path
          d={`M -6.8 0 C -7 ${foreLen * 0.55}, -6 ${foreLen}, -5.5 ${foreLen} L 5.5 ${foreLen} C 6 ${foreLen}, 7 ${foreLen * 0.55}, 6.8 0 Z`}
          fill={sleeveColor}
          stroke={LH_INK}
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        {/* Puño */}
        <rect x="-6.4" y={foreLen - 6} width="12.8" height="7" rx="2.5" fill={cuffColor} stroke={LH_INK} strokeWidth="2.2" />
        {/* Mano anatómica con pulgar */}
        <g transform={`translate(0 ${foreLen + 4})`}>
          <ellipse cx="0" cy="2" rx="6.6" ry="7.4" fill={skinColor} stroke={LH_INK} strokeWidth="2.5" />
          <path d="M 4.5 -2 C 9.2 -1, 9.2 4.5, 4.2 5" fill={skinColor} stroke={LH_INK} strokeWidth="2.2" strokeLinecap="round" />
          {/* Props compensados para mantenerse verticales */}
          {children ? <g transform={`rotate(${-totalRot})`}>{children}</g> : null}
        </g>
      </g>
    </g>
  );
};

export const LighthouseCharacter: React.FC<LighthouseCharacterProps> = ({
  role,
  x = 0,
  y = 0,
  scale = 1,
  facing = 1,
  expression = 'weary',
  frame = 0,
  lean = 0,
  headTilt = 0,
  lookX = 0,
  lookY = 0,
  walkPhase = 0,
  warmRim = true,
  holdOilCan = false,
  holdLogbook = false,
  holdCompass = false,
  holdLetters = false,
  holdMatch = false,
  leftArm,
  rightArm,
  noFloorShadow = false,
  blinkOffset = 0,
}) => {
  const pal = PAL[role];
  const breathe = Math.sin(frame * 0.105 + blinkOffset * 0.2) * 1.9;
  const blinkCycle = (frame + blinkOffset) % 114;
  const isBlinking = blinkCycle >= 108 && blinkCycle <= 111;

  const legSwing = Math.sin(walkPhase) * 16;
  const bobWalk = Math.abs(Math.sin(walkPhase)) * 3.8;

  // Postura emocional automática del cuerpo
  const autoLean =
    expression === 'weary' || expression === 'bitter'
      ? 4.5
      : expression === 'alarmed' || expression === 'shock'
        ? -4
        : expression === 'peaceful' || expression === 'wonder'
          ? -1.5
          : 0;
  const totalLean = lean + autoLean;

  // Brazos por defecto según prop y emoción
  const defLeft: LighthouseArmPose =
    leftArm ??
    (holdLogbook
      ? { shoulder: -26, elbow: -62 }
      : holdLetters
        ? { shoulder: -34, elbow: -54 }
        : expression === 'shock' || expression === 'alarmed'
          ? { shoulder: 32, elbow: -48 }
          : { shoulder: 12 - legSwing * 0.45, elbow: -14 });

  const defRight: LighthouseArmPose =
    rightArm ??
    (holdMatch
      ? { shoulder: -68, elbow: -32 }
      : holdOilCan
        ? { shoulder: -40, elbow: -44 }
        : holdCompass
          ? { shoulder: -48, elbow: -52 }
          : holdLetters
            ? { shoulder: -38, elbow: -58 }
            : expression === 'shock' || expression === 'alarmed'
              ? { shoulder: -46, elbow: -58 }
              : { shoulder: -14 + legSwing * 0.45, elbow: -18 });

  const sleeveColor = pal.coat;
  const sleeveShadow = pal.coatShadow;
  const cuffColor = pal.collar;

  // Expresión facial: cejas, párpados y boca
  const renderFaceDetails = () => {
    const px = Math.max(-3.2, Math.min(3.2, lookX));
    const py = Math.max(-2.4, Math.min(2.4, lookY));
    const eyeScale = expression === 'shock' || expression === 'alarmed' ? 1.15 : 1;

    let leftBrow = 'M -17 -33 Q -10 -36, -3 -33';
    let rightBrow = 'M 5 -33 Q 12 -36, 19 -33';
    let mouth = 'M -6 -2 Q 1 -1, 8 -3';
    let eyelidDrop = 0;

    switch (expression) {
      case 'weary':
        leftBrow = 'M -18 -31 Q -11 -34, -3 -35';
        rightBrow = 'M 5 -35 Q 12 -34, 19 -31';
        mouth = 'M -7 -1 Q 1 -4, 9 -1';
        eyelidDrop = 4.2;
        break;
      case 'bitter':
        leftBrow = 'M -17 -35 L -3 -30';
        rightBrow = 'M 5 -30 L 19 -35';
        mouth = 'M -8 0 Q 1 -5, 9 -2';
        eyelidDrop = 3.5;
        break;
      case 'doubt':
        leftBrow = 'M -17 -35 Q -10 -37, -3 -33';
        rightBrow = 'M 5 -32 Q 12 -34, 19 -36';
        mouth = 'M -6 -2 Q 1 -3, 7 -1';
        eyelidDrop = 2.0;
        break;
      case 'shock':
      case 'alarmed':
        leftBrow = 'M -18 -39 Q -10 -44, -2 -38';
        rightBrow = 'M 4 -38 Q 12 -44, 20 -39';
        mouth = 'M -5 -2 A 5.5 7 0 1 0 6 -2 A 5.5 7 0 1 0 -5 -2 Z';
        eyelidDrop = 0;
        break;
      case 'wonder':
        leftBrow = 'M -17 -37 Q -10 -41, -3 -36';
        rightBrow = 'M 5 -36 Q 12 -41, 19 -37';
        mouth = 'M -5 -2 Q 1 2, 7 -2';
        eyelidDrop = 0;
        break;
      case 'focused':
        leftBrow = 'M -17 -34 L -3 -31';
        rightBrow = 'M 5 -31 L 19 -34';
        mouth = 'M -6 -2 L 7 -2';
        eyelidDrop = 1.6;
        break;
      case 'peaceful':
      case 'grateful':
      case 'kind':
        leftBrow = 'M -17 -35 Q -10 -38, -3 -35';
        rightBrow = 'M 5 -35 Q 12 -38, 19 -35';
        mouth = 'M -8 -4 Q 1 4, 10 -4';
        eyelidDrop = expression === 'peaceful' ? 2.4 : 0;
        break;
    }

    const isOpenMouth = expression === 'shock' || expression === 'alarmed';

    return (
      <g>
        {/* Ojeras sutiles en Sebastián cansado */}
        {role === 'sebastian' && (expression === 'weary' || expression === 'bitter') ? (
          <g opacity="0.45">
            <path d="M -16 -14 Q -10 -10, -4 -14" fill="none" stroke={PAL.sebastian.bag} strokeWidth="2.4" strokeLinecap="round" />
            <path d="M 6 -14 Q 12 -10, 18 -14" fill="none" stroke={PAL.sebastian.bag} strokeWidth="2.4" strokeLinecap="round" />
          </g>
        ) : null}

        {/* Ojos estilo Rick & Morty con pupila garabato */}
        <g transform={`translate(-10 -22) scale(${eyeScale})`}>
          <ellipse cx="0" cy="0" rx="8.4" ry={isBlinking ? 1.1 : 8.8} fill="#F8FAFC" stroke={LH_INK} strokeWidth="2.6" />
          {!isBlinking ? <ScribblePupil cx={px} cy={py} r={2.8} /> : null}
          {!isBlinking && eyelidDrop > 0 ? (
            <path
              d={`M -8.6 ${-8.8 + eyelidDrop} L 8.6 ${-8.8 + eyelidDrop} A 8.4 8.8 0 0 0 -8.6 ${-8.8 + eyelidDrop} Z`}
              fill={pal.skinShadow}
              stroke={LH_INK}
              strokeWidth="2.1"
            />
          ) : null}
        </g>
        <g transform={`translate(12 -22) scale(${eyeScale})`}>
          <ellipse cx="0" cy="0" rx="8.4" ry={isBlinking ? 1.1 : 8.8} fill="#F8FAFC" stroke={LH_INK} strokeWidth="2.6" />
          {!isBlinking ? <ScribblePupil cx={px} cy={py} r={2.8} /> : null}
          {!isBlinking && eyelidDrop > 0 ? (
            <path
              d={`M -8.6 ${-8.8 + eyelidDrop} L 8.6 ${-8.8 + eyelidDrop} A 8.4 8.8 0 0 0 -8.6 ${-8.8 + eyelidDrop} Z`}
              fill={pal.skinShadow}
              stroke={LH_INK}
              strokeWidth="2.1"
            />
          ) : null}
        </g>

        {/* Cejas expresivas */}
        <path d={leftBrow} fill="none" stroke={LH_INK} strokeWidth="3.4" strokeLinecap="round" />
        <path d={rightBrow} fill="none" stroke={LH_INK} strokeWidth="3.4" strokeLinecap="round" />

        {/* Nariz ÚNICA por personaje */}
        {role === 'sebastian' ? (
          <path d="M 1 -18 C 9 -15, 10 -7, 1 -7 C -3 -7, -3 -10, 0 -11" fill={pal.skinShadow} stroke={LH_INK} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        ) : role === 'lucia' ? (
          <path d="M 1 -18 L 7 -10 L 1 -9" fill="none" stroke={LH_INK} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        ) : (
          <path d="M 0 -20 C 11 -16, 12 -9, 3 -7 L -1 -9" fill={pal.skinShadow} stroke={LH_INK} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        )}

        {/* Barba de Sebastián / Bigote espeso de Don Ernesto */}
        {role === 'sebastian' ? (
          <path
            d="M -23 -6 C -22 11, -10 19, 2 19 C 14 19, 23 10, 23 -6 C 17 -1, 12 4, 2 4 C -8 4, -16 -1, -23 -6 Z"
            fill={PAL.sebastian.beard}
            stroke={LH_INK}
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
        ) : null}

        {role === 'ernesto' ? (
          <path
            d="M -14 -2 C -8 -8, 0 -5, 1 -3 C 2 -5, 10 -8, 16 -2 C 12 4, 5 2, 1 0 C -3 2, -10 4, -14 -2 Z"
            fill={PAL.ernesto.mustache}
            stroke={LH_INK}
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        ) : null}

        {/* Boca */}
        <path
          d={mouth}
          fill={isOpenMouth ? '#7F1D1D' : 'none'}
          stroke={LH_INK}
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    );
  };

  /** Cabello, gorro o boina única por personaje (despejando siempre las cejas expresivas) */
  const renderHeadwearAndHair = () => {
    if (role === 'sebastian') {
      return (
        <g>
          {/* Mechones canosos laterales */}
          <path d="M -25 -24 C -29 -16, -27 -8, -22 -6" fill={PAL.sebastian.hair} stroke={LH_INK} strokeWidth="2.6" />
          <path d="M 24 -24 C 28 -16, 26 -8, 22 -6" fill={PAL.sebastian.hair} stroke={LH_INK} strokeWidth="2.6" />
          {/* Gorro tejido de farero (elevado para mostrar cejas) */}
          <g transform="translate(0 -9)">
            <path
              d="M -25 -30 C -25 -54, -10 -62, 1 -62 C 12 -62, 26 -54, 25 -30 Z"
              fill={PAL.sebastian.beanie}
              stroke={LH_INK}
              strokeWidth="3.2"
            />
            <rect x="-27" y="-38" width="54" height="12" rx="5" fill={PAL.sebastian.beanieFold} stroke={LH_INK} strokeWidth="3" />
            <line x1="-14" y1="-37" x2="-14" y2="-27" stroke={LH_INK} strokeWidth="1.8" opacity="0.6" />
            <line x1="0" y1="-37" x2="0" y2="-27" stroke={LH_INK} strokeWidth="1.8" opacity="0.6" />
            <line x1="14" y1="-37" x2="14" y2="-27" stroke={LH_INK} strokeWidth="1.8" opacity="0.6" />
          </g>
        </g>
      );
    }

    if (role === 'lucia') {
      return (
        <g>
          {/* Cabello castaño corto despeinado por el viento costero (despejando frente y cejas) */}
          <path
            d="M -28 -18 C -32 -44, -18 -60, 2 -60 C 22 -60, 32 -44, 27 -18 C 24 -30, 17 -41, 6 -42 C -4 -43, -15 -37, -24 -28 Z"
            fill={PAL.lucia.hair}
            stroke={LH_INK}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* Mechón dinámico al viento */}
          <path
            d="M -25 -40 C -37 -42, -43 -34, -35 -27 C -30 -27, -27 -31, -24 -35"
            fill={PAL.lucia.hair}
            stroke={LH_INK}
            strokeWidth="2.6"
          />
          <path d="M -12 -53 Q 4 -56, 16 -48" fill="none" stroke={PAL.lucia.hairHi} strokeWidth="3" strokeLinecap="round" />
        </g>
      );
    }

    // Don Ernesto: gorra marinera / cartero del muelle (elevada para ver cejas) + cabello blanco
    return (
      <g>
        <path d="M -25 -22 C -29 -14, -26 -6, -21 -4" fill={PAL.ernesto.hair} stroke={LH_INK} strokeWidth="2.5" />
        <path d="M 24 -22 C 28 -14, 25 -6, 20 -4" fill={PAL.ernesto.hair} stroke={LH_INK} strokeWidth="2.5" />
        <g transform="translate(0 -9)">
          <path
            d="M -27 -34 C -29 -54, -14 -61, 2 -61 C 18 -61, 29 -52, 26 -34 Z"
            fill={PAL.ernesto.cap}
            stroke={LH_INK}
            strokeWidth="3.2"
          />
          {/* Visera */}
          <path d="M -25 -35 L 36 -31 C 35 -25, 16 -24, -25 -29 Z" fill={PAL.ernesto.capBrim} stroke={LH_INK} strokeWidth="2.8" strokeLinejoin="round" />
          {/* Botón dorado */}
          <circle cx="2" cy="-47" r="3.6" fill="#E3B34C" stroke={LH_INK} strokeWidth="1.6" />
        </g>
      </g>
    );
  };

  return (
    <g transform={`translate(${x} ${y}) scale(${scale * facing} ${scale})`}>
      {/* Sombra de contacto en suelo */}
      {!noFloorShadow ? <ellipse cx="0" cy="4" rx="36" ry="8.5" fill="#030712" opacity="0.52" /> : null}

      <g transform={`translate(0 ${(-bobWalk).toFixed(2)})`}>
        {/* Piernas */}
        <g transform={`translate(-12 -46) rotate(${legSwing.toFixed(1)})`}>
          <rect x="-8.5" y="0" width="17" height="40" rx="6" fill={pal.pants} stroke={LH_INK} strokeWidth="3" />
          <path d="M -9 36 L 14 36 C 17 36, 17 47, 12 47 L -10 47 Z" fill={pal.boot} stroke={LH_INK} strokeWidth="3" strokeLinejoin="round" />
        </g>
        <g transform={`translate(12 -46) rotate(${(-legSwing).toFixed(1)})`}>
          <rect x="-8.5" y="0" width="17" height="40" rx="6" fill={pal.pants} stroke={LH_INK} strokeWidth="3" />
          <path d="M -9 36 L 14 36 C 17 36, 17 47, 12 47 L -10 47 Z" fill={pal.boot} stroke={LH_INK} strokeWidth="3" strokeLinejoin="round" />
        </g>

        {/* Torso + brazos + cabeza con respiración e inclinación emocional */}
        <g transform={`translate(0 ${(-48 + breathe).toFixed(2)}) rotate(${totalLean.toFixed(1)})`}>
          {/* Brazo trasero */}
          <ArticulatedArm
            sx={-24}
            sy={-58}
            shoulderDeg={defLeft.shoulder}
            elbowDeg={defLeft.elbow}
            sleeveColor={sleeveShadow}
            sleeveShadow={LH_INK}
            cuffColor={cuffColor}
            skinColor={pal.skinShadow}
          >
            {holdLogbook ? <LighthouseLogbookProp x={0} y={-8} scale={0.85} /> : null}
          </ArticulatedArm>

          {/* Abrigo / Parka */}
          <path
            d="M -29 -64 C -26 -72, 26 -72, 29 -64 L 34 8 C 16 14, -16 14, -34 8 Z"
            fill={pal.coat}
            stroke={LH_INK}
            strokeWidth="3.4"
            strokeLinejoin="round"
          />
          {/* Cel-shading plano lateral frío */}
          <path
            d="M -29 -64 C -26 -70, -10 -70, -8 -66 L -12 12 C -22 12, -29 10, -34 8 Z"
            fill={pal.coatShadow}
            opacity="0.82"
          />
          {/* Rim light cálido ámbar del faro en el contorno iluminado */}
          {warmRim ? (
            <path
              d="M 27 -62 L 32 6"
              fill="none"
              stroke="#F59E0B"
              strokeWidth="3.4"
              strokeLinecap="round"
              opacity="0.58"
            />
          ) : null}

          {/* Detalles de vestuario únicos por personaje */}
          {role === 'sebastian' ? (
            <g>
              <path d="M -12 -68 L 0 -53 L 12 -68" fill={PAL.sebastian.sweater} stroke={LH_INK} strokeWidth="2.6" strokeLinejoin="round" />
              <line x1="2" y1="-54" x2="2" y2="10" stroke={LH_INK} strokeWidth="2.6" />
              <circle cx="9" cy="-42" r="2.8" fill="#D59E36" stroke={LH_INK} strokeWidth="1.5" />
              <circle cx="9" cy="-24" r="2.8" fill="#D59E36" stroke={LH_INK} strokeWidth="1.5" />
              <circle cx="9" cy="-6" r="2.8" fill="#D59E36" stroke={LH_INK} strokeWidth="1.5" />
            </g>
          ) : role === 'lucia' ? (
            <g>
              {/* Bufanda roja costera */}
              <path d="M -20 -68 C -8 -58, 12 -58, 22 -68 L 24 -56 C 10 -48, -10 -48, -22 -56 Z" fill={PAL.lucia.scarf} stroke={LH_INK} strokeWidth="2.8" />
              <path d="M 6 -54 L 16 -24 L 4 -22 L -2 -52 Z" fill={PAL.lucia.scarf} stroke={LH_INK} strokeWidth="2.6" strokeLinejoin="round" />
              <line x1="0" y1="-48" x2="0" y2="10" stroke={LH_INK} strokeWidth="2.4" />
            </g>
          ) : (
            <g>
              {/* Correa de bolso de cartero + solapas de abrigo */}
              <path d="M -24 -64 L 24 4" fill="none" stroke={PAL.ernesto.satchel} strokeWidth="7.5" strokeLinecap="round" />
              <path d="M -24 -64 L 24 4" fill="none" stroke={LH_INK} strokeWidth="2.4" strokeLinecap="round" />
              <rect x="14" y="-10" width="22" height="24" rx="4" fill={PAL.ernesto.satchel} stroke={LH_INK} strokeWidth="2.8" />
              <circle cx="25" cy="1" r="2.6" fill="#E3B34C" stroke={LH_INK} strokeWidth="1.4" />
            </g>
          )}

          {/* Cabeza */}
          <g transform={`translate(0 -72) rotate(${headTilt.toFixed(1)})`}>
            {/* Cuello */}
            <rect x="-8" y="-10" width="16" height="14" rx="4" fill={pal.skinShadow} stroke={LH_INK} strokeWidth="2.6" />
            {/* Oreja */}
            <ellipse cx="-25" cy="-18" rx="5.5" ry="7.2" fill={pal.skinShadow} stroke={LH_INK} strokeWidth="2.6" />
            {/* Rostro compacto expresivo */}
            <ellipse cx="0" cy="-21" rx="26" ry="28" fill={pal.skin} stroke={LH_INK} strokeWidth="3.4" />
            {/* Sombra lateral cel-shading */}
            <path
              d="M -26 -21 C -26 -37, -14 -48, -4 -49 C -14 -39, -15 -6, -4 7 C -15 6, -26 -5, -26 -21 Z"
              fill={pal.skinShadow}
              opacity="0.72"
            />
            {warmRim ? (
              <path
                d="M 22 -36 C 27 -24, 26 -10, 19 0"
                fill="none"
                stroke="#FBBF24"
                strokeWidth="3"
                strokeLinecap="round"
                opacity="0.52"
              />
            ) : null}
            {renderFaceDetails()}
            {renderHeadwearAndHair()}
          </g>

          {/* Brazo delantero con props */}
          <ArticulatedArm
            sx={24}
            sy={-58}
            shoulderDeg={defRight.shoulder}
            elbowDeg={defRight.elbow}
            sleeveColor={sleeveColor}
            sleeveShadow={sleeveShadow}
            cuffColor={cuffColor}
            skinColor={pal.skin}
          >
            {holdOilCan ? <BrassOilCanProp x={6} y={-2} scale={0.95} /> : null}
            {holdCompass ? <BrassCompassProp x={6} y={-4} scale={0.95} frame={frame} /> : null}
            {holdLetters ? <LetterBundleProp x={8} y={-4} scale={0.95} /> : null}
            {holdMatch ? <LitMatchProp x={4} y={-10} scale={1.1} frame={frame} /> : null}
          </ArticulatedArm>
        </g>
      </g>
    </g>
  );
};

/**
 * Preview oficial pre-aprobación para el episodio pm07 — Brrumario
 * Muestra los 3 personajes, 4 poses emocionales de Sebastián y los 4 objetos macro clave.
 */
export const LighthouseCharacterPreview: React.FC = () => {
  const frame = useCurrentFrame();
  const uid = useId().replace(/:/g, '');
  const roughId = `lh-prev-${uid}`;

  return (
    <AbsoluteFill style={{ backgroundColor: '#050A14' }}>
      <svg width="1920" height="1080" viewBox="0 0 1920 1080">
        <defs>
          <filter id={roughId} x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence type="fractalNoise" baseFrequency="0.042" numOctaves="2" seed={Math.floor(frame / 4)} result="n" />
            <feDisplacementMap in="SourceGraphic" in2="n" scale="1.6" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>

        {/* Fondo atmosférico nocturno Brrumario por capas (cero cuadrículas planas) */}
        <BrrumarioAtmosphere
          frame={frame}
          width={1920}
          height={1080}
          mistOpacity={0.34}
          bokehOpacity={0.36}
          warmLightX={960}
          warmLightY={460}
          warmLightIntensity={0.32}
        />

        {/* Silueta lejana del faro en el horizonte derecho proyectando un haz suave */}
        <g opacity="0.28">
          <path d="M 1825 220 L 1855 220 L 1872 655 L 1808 655 Z" fill="#1E293B" />
          <rect x="1822" y="182" width="36" height="38" rx="4" fill="#F59E0B" opacity="0.65" />
          <polygon points="1822,188 920,520 920,760 1822,216" fill="#F59E0B" opacity="0.22" />
        </g>

        {/* Encabezado limpio unificado Brrumario */}
        <text x="96" y="88" fontFamily={FONTS.subtitle} fontSize="22" fontWeight="700" fill="#F59E0B" letterSpacing="4">
          BRRUMARIO · PREVIEW DE PERSONAJES (PM07)
        </text>
        <text x="96" y="142" fontFamily={FONTS.serifDisplay} fontSize="52" fontWeight="800" fill="#FAF6EE">
          El Farero que Apagó su Luz
        </text>

        {/* Tarjetas limpias de suelo para los 3 personajes principales */}
        <g filter={`url(#${roughId})`}>
          {/* 1. SEBASTIÁN */}
          <line x1="120" y1="655" x2="540" y2="655" stroke="#475569" strokeWidth="3" opacity="0.65" />
          <LighthouseCharacter
            role="sebastian"
            x={330}
            y={648}
            scale={2.45}
            facing={1}
            expression="weary"
            frame={frame}
            holdOilCan
            holdLogbook
            warmRim
          />
          <text x="330" y="706" textAnchor="middle" fontFamily={FONTS.serifDisplay} fontSize="34" fontWeight="800" fill="#FAF6EE">
            Sebastián
          </text>
          <text x="330" y="738" textAnchor="middle" fontFamily={FONTS.subtitle} fontSize="20" fill="#94A3B8">
            El Farero · Abrigo impermeable · Aceitera + Bitácora
          </text>

          {/* 2. LUCÍA */}
          <line x1="750" y1="655" x2="1170" y2="655" stroke="#475569" strokeWidth="3" opacity="0.65" />
          <LighthouseCharacter
            role="lucia"
            x={960}
            y={648}
            scale={2.45}
            facing={1}
            expression="focused"
            frame={frame}
            holdCompass
            warmRim
          />
          <text x="960" y="706" textAnchor="middle" fontFamily={FONTS.serifDisplay} fontSize="34" fontWeight="800" fill="#FAF6EE">
            Lucía
          </text>
          <text x="960" y="738" textAnchor="middle" fontFamily={FONTS.subtitle} fontSize="20" fill="#94A3B8">
            La Navegante · Parka verde tormenta · Brújula de latón
          </text>

          {/* 3. DON ERNESTO */}
          <line x1="1380" y1="655" x2="1800" y2="655" stroke="#475569" strokeWidth="3" opacity="0.65" />
          <LighthouseCharacter
            role="ernesto"
            x={1590}
            y={648}
            scale={2.45}
            facing={-1}
            expression="kind"
            frame={frame}
            holdLetters
            warmRim
          />
          <text x="1590" y="706" textAnchor="middle" fontFamily={FONTS.serifDisplay} fontSize="34" fontWeight="800" fill="#FAF6EE">
            Don Ernesto
          </text>
          <text x="1590" y="738" textAnchor="middle" fontFamily={FONTS.subtitle} fontSize="20" fill="#94A3B8">
            Cartero del Muelle · Abrigo ocre · Cartas con lacre
          </text>
        </g>

        {/* Franja inferior: 4 expresiones clave de Sebastián + 4 props macro */}
        <line x1="96" y1="792" x2="1824" y2="792" stroke="#334155" strokeWidth="1.5" opacity="0.6" />
        <text x="96" y="830" fontFamily={FONTS.subtitle} fontSize="19" fontWeight="700" fill="#94A3B8" letterSpacing="3">
          EXPRESIONES DE SEBASTIÁN (PRIMER PLANO)
        </text>
        <text x="1170" y="830" fontFamily={FONTS.subtitle} fontSize="19" fontWeight="700" fill="#94A3B8" letterSpacing="3">
          PROPS MACRO CLAVE (PLANOS DETALLE)
        </text>

        <g filter={`url(#${roughId})`}>
          {(['weary', 'bitter', 'shock', 'peaceful'] as const).map((expr, i) => {
            const cx = 195 + i * 245;
            const labels = ['Agotado', 'Amargado', 'Alarma', 'Paz'];
            return (
              <g key={expr}>
                <clipPath id={`clip-expr-${i}`}>
                  <circle cx={cx} cy="935" r="72" />
                </clipPath>
                <circle cx={cx} cy="935" r="72" fill="#0F1B2E" stroke="#334155" strokeWidth="2.5" />
                <g clipPath={`url(#clip-expr-${i})`}>
                  <LighthouseCharacter
                    role="sebastian"
                    x={cx}
                    y={1162}
                    scale={1.58}
                    facing={1}
                    expression={expr}
                    frame={frame}
                    noFloorShadow
                    warmRim
                  />
                </g>
                <text x={cx} y="1038" textAnchor="middle" fontFamily={FONTS.subtitle} fontSize="20" fontWeight="600" fill="#E2E8F0">
                  {labels[i]}
                </text>
              </g>
            );
          })}

          {/* Props macro */}
          <g transform="translate(1240 940)">
            <circle cx="0" cy="0" r="64" fill="#0F1B2E" stroke="#334155" strokeWidth="2.2" />
            <BrassOilCanProp x={-4} y={6} scale={1.75} />
            <text x="0" y="98" textAnchor="middle" fontFamily={FONTS.subtitle} fontSize="18" fill="#CBD5E1">Aceitera</text>
          </g>
          <g transform="translate(1415 940)">
            <circle cx="0" cy="0" r="64" fill="#0F1B2E" stroke="#334155" strokeWidth="2.2" />
            <BrassCompassProp x={0} y={0} scale={1.9} frame={frame} />
            <text x="0" y="98" textAnchor="middle" fontFamily={FONTS.subtitle} fontSize="18" fill="#CBD5E1">Brújula</text>
          </g>
          <g transform="translate(1590 940)">
            <circle cx="0" cy="0" r="64" fill="#0F1B2E" stroke="#334155" strokeWidth="2.2" />
            <LetterBundleProp x={0} y={2} scale={1.65} />
            <text x="0" y="98" textAnchor="middle" fontFamily={FONTS.subtitle} fontSize="18" fill="#CBD5E1">Cartas</text>
          </g>
          <g transform="translate(1765 940)">
            <circle cx="0" cy="0" r="64" fill="#0F1B2E" stroke="#334155" strokeWidth="2.2" />
            <LitMatchProp x={0} y={14} scale={2.1} frame={frame} />
            <text x="0" y="98" textAnchor="middle" fontFamily={FONTS.subtitle} fontSize="18" fill="#CBD5E1">Fósforo</text>
          </g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
