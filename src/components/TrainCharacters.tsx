import React, { useId } from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { FONTS } from '../fonts';

export const T_INK = '#0C0E14';

export type TrainRole = 'bruno' | 'inspector' | 'clara' | 'fogonero';
export type TrainExpression = 'hurried' | 'curious' | 'anxious' | 'tired' | 'shock' | 'peaceful' | 'warm' | 'stern';

export interface TrainArmPose {
  /** Ángulo del hombro en grados (0 = colgando abajo, negativo = hacia adelante/arriba) */
  shoulder: number;
  /** Ángulo del codo en grados (negativo = dobla hacia adelante/arriba) */
  elbow: number;
}

export interface TrainCharacterProps {
  role: TrainRole;
  x?: number;
  y?: number;
  scale?: number;
  facing?: 1 | -1;
  expression?: TrainExpression;
  frame?: number;
  lean?: number;
  headTilt?: number;
  lookX?: number;
  lookY?: number;
  walkPhase?: number;
  holdTicket?: boolean;
  holdLantern?: boolean;
  holdMug?: boolean;
  holdSatchel?: boolean;
  holdShovel?: boolean;
  leftArm?: TrainArmPose;
  rightArm?: TrainArmPose;
  noFloorShadow?: boolean;
  blinkOffset?: number;
}

const PAL = {
  bruno: {
    skin: '#EED6C2',
    skinShadow: '#BA947A',
    bag: '#755852',
    hair: '#221B18',
    hairHi: '#3E312B',
    coat: '#1E3A34',
    coatShadow: '#122521',
    collar: '#E8DEC8',
    scarf: '#D99B26',
    scarfShadow: '#A67217',
    pants: '#171C24',
    boot: '#2E1E16',
  },
  inspector: {
    skin: '#E6CCB6',
    skinShadow: '#B49178',
    bag: '#6F5550',
    hair: '#CBD5E1',
    coat: '#1B2A44',
    coatShadow: '#101A2C',
    trim: '#D99B26',
    shirt: '#F8F4EC',
    pants: '#131D2E',
    boot: '#121318',
  },
  clara: {
    skin: '#F3DBC8',
    skinShadow: '#C79F84',
    hair: '#4D2B1E',
    hairHi: '#74422F',
    sweater: '#8B3238',
    sweaterShadow: '#5D1E23',
    collar: '#EEDEC8',
    skirt: '#2A2326',
    boot: '#3B251B',
  },
  fogonero: {
    skin: '#DFBEA6',
    skinShadow: '#A98268',
    soot: '#292524',
    hair: '#474B54',
    shirt: '#525760',
    shirtShadow: '#373B42',
    overall: '#1E2533',
    overallShadow: '#121721',
    bandana: '#991B1B',
    boot: '#1B1512',
  },
} as const;

/** Pupila irregular tipo estrella/garabato estilo Rick y Morty */
const ScribblePupil: React.FC<{ cx: number; cy: number; r?: number }> = ({ cx, cy, r = 3.2 }) => (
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
    fill={T_INK}
  />
);

/** Boleto ferroviario clásico de papel crema con muesca perforada */
export const TrainTicketProp: React.FC<{
  x?: number;
  y?: number;
  scale?: number;
  rotation?: number;
  punched?: boolean;
}> = ({ x = 0, y = 0, scale = 1, rotation = 0, punched = false }) => (
  <g transform={`translate(${x} ${y}) rotate(${rotation}) scale(${scale})`}>
    <rect x="-26" y="-13" width="52" height="26" rx="3" fill="#F3E5C2" stroke={T_INK} strokeWidth="2.8" />
    <rect x="-21" y="-9" width="42" height="18" rx="1.5" fill="none" stroke="#B4822C" strokeWidth="1.6" />
    <line x1="-14" y1="-2" x2="10" y2="-2" stroke="#5C4426" strokeWidth="2.2" strokeLinecap="round" />
    <line x1="-14" y1="4" x2="4" y2="4" stroke="#8C6D46" strokeWidth="1.8" strokeLinecap="round" />
    {punched ? <circle cx="17" cy="0" r="4.5" fill="#0B0F1A" stroke={T_INK} strokeWidth="1.5" /> : null}
  </g>
);

/** Linterna ferroviaria de latón con luz cálida */
export const RailLanternProp: React.FC<{
  x?: number;
  y?: number;
  scale?: number;
  frame?: number;
  lit?: boolean;
}> = ({ x = 0, y = 0, scale = 1, frame = 0, lit = true }) => {
  const pulse = 0.92 + Math.sin(frame * 0.22) * 0.08;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {lit ? <circle cx="0" cy="22" r={(34 * pulse).toFixed(1)} fill="#F59E0B" opacity="0.28" /> : null}
      <path d="M -8 0 Q 0 -12, 8 0" fill="none" stroke="#B4822C" strokeWidth="2.6" />
      <rect x="-11" y="0" width="22" height="7" rx="2" fill="#B4822C" stroke={T_INK} strokeWidth="2.5" />
      <rect x="-13" y="7" width="26" height="28" rx="3" fill={lit ? '#FEF08A' : '#334155'} stroke={T_INK} strokeWidth="2.6" />
      <line x1="-6" y1="7" x2="-6" y2="35" stroke="#B4822C" strokeWidth="2" />
      <line x1="6" y1="7" x2="6" y2="35" stroke="#B4822C" strokeWidth="2" />
      <rect x="-15" y="35" width="30" height="8" rx="2.5" fill="#8B6424" stroke={T_INK} strokeWidth="2.6" />
    </g>
  );
};

/** Taza humeante de cerámica cálida */
export const SteamingMugProp: React.FC<{
  x?: number;
  y?: number;
  scale?: number;
  frame?: number;
}> = ({ x = 0, y = 0, scale = 1, frame = 0 }) => {
  const sway = Math.sin(frame * 0.14) * 3;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d={`M -4 -14 Q ${-8 + sway} -24, -2 -32`} fill="none" stroke="#E2E8F0" strokeWidth="2.2" strokeLinecap="round" opacity="0.65" />
      <path d={`M 4 -15 Q ${8 - sway} -26, 3 -35`} fill="none" stroke="#E2E8F0" strokeWidth="2" strokeLinecap="round" opacity="0.52" />
      <path d="M 10 -6 C 19 -6, 19 6, 10 6" fill="none" stroke="#FAF6EE" strokeWidth="3.2" />
      <path d="M 10 -6 C 19 -6, 19 6, 10 6" fill="none" stroke={T_INK} strokeWidth="1.6" />
      <rect x="-10" y="-10" width="21" height="22" rx="4" fill="#E7D8C0" stroke={T_INK} strokeWidth="2.6" />
      <ellipse cx="0.5" cy="-10" rx="10" ry="3.2" fill="#5A3620" stroke={T_INK} strokeWidth="2" />
    </g>
  );
};

/** Brazo 100% articulado sin cortes ni separación en el hombro o codo */
const ConnectedArticulatedArm: React.FC<{
  anchorX: number;
  anchorY: number;
  shoulderDeg: number;
  elbowDeg: number;
  sleeveColor: string;
  sleeveShadow: string;
  cuffColor?: string;
  handColor: string;
  upperLen?: number;
  foreLen?: number;
  thickness?: number;
  prop?: React.ReactNode;
}> = ({
  anchorX,
  anchorY,
  shoulderDeg,
  elbowDeg,
  sleeveColor,
  sleeveShadow,
  cuffColor,
  handColor,
  upperLen = 25,
  foreLen = 23,
  thickness = 12,
  prop,
}) => {
  const r = thickness / 2;
  return (
    <g transform={`translate(${anchorX} ${anchorY}) rotate(${shoulderDeg})`}>
      <circle cx="0" cy="0" r={r + 1.2} fill={sleeveColor} stroke={T_INK} strokeWidth="3.2" />
      <path
        d={`M ${-r} 0 L ${r} 0 L ${r - 1} ${upperLen} A ${r - 1} ${r - 1} 0 0 1 ${-(r - 1)} ${upperLen} Z`}
        fill={sleeveColor}
        stroke={T_INK}
        strokeWidth="3.4"
        strokeLinejoin="round"
      />
      <path d={`M ${-r + 1} 2 L ${-r + 4.5} 2 L ${-r + 4} ${upperLen - 2} L ${-r + 1.5} ${upperLen - 2} Z`} fill={sleeveShadow} opacity="0.6" />
      <g transform={`translate(0 ${upperLen}) rotate(${elbowDeg})`}>
        <circle cx="0" cy="0" r={r - 0.8} fill={sleeveColor} />
        <path
          d={`M ${-(r - 1)} 0 L ${r - 1} 0 L ${r - 2} ${foreLen} L ${-(r - 2)} ${foreLen} Z`}
          fill={sleeveColor}
          stroke={T_INK}
          strokeWidth="3.4"
          strokeLinejoin="round"
        />
        {cuffColor ? (
          <rect x={-(r - 1.5)} y={foreLen - 5} width={(r - 1.5) * 2} height="5" rx="1.5" fill={cuffColor} stroke={T_INK} strokeWidth="2.4" />
        ) : null}
        <g transform={`translate(0 ${foreLen + 3})`}>
          {prop}
          <ellipse cx="0" cy="1" rx="6.4" ry="5.6" fill={handColor} stroke={T_INK} strokeWidth="3.1" />
          <circle cx="4.8" cy="-1.5" r="2.6" fill={handColor} stroke={T_INK} strokeWidth="2.2" />
        </g>
      </g>
    </g>
  );
};

/** Mano anatómica orgánica con antebrazo y manga de abrigo para planos detalle */
export const TrainHandArm: React.FC<{
  x: number;
  y: number;
  rotation?: number;
  scale?: number;
  flipX?: boolean;
  sleeveColor?: string;
  sleeveShadow?: string;
  cuffColor?: string;
  skinColor?: string;
  pose?: 'open' | 'pinch' | 'grip' | 'push';
  prop?: React.ReactNode;
}> = ({
  x,
  y,
  rotation = 0,
  scale = 1,
  flipX = false,
  sleeveColor = PAL.bruno.coat,
  sleeveShadow = PAL.bruno.coatShadow,
  cuffColor = '#E8DEC8',
  skinColor = PAL.bruno.skin,
  pose = 'open',
  prop,
}) => (
  <g transform={`translate(${x} ${y}) rotate(${rotation}) scale(${flipX ? -scale : scale} ${scale})`}>
    <path
      d="M -430 -50 C -310 -46, -185 -38, -68 -31 L -68 35 C -185 40, -310 48, -430 56 Z"
      fill={sleeveColor}
      stroke={T_INK}
      strokeWidth="5.2"
      strokeLinejoin="round"
    />
    <path d="M -430 14 C -310 18, -185 24, -68 25 L -68 35 C -185 40, -310 48, -430 56 Z" fill={sleeveShadow} opacity="0.65" />
    <path d="M -215 -14 Q -198 2, -214 16" fill="none" stroke={T_INK} strokeWidth="3.5" strokeLinecap="round" opacity="0.55" />
    <path d="M -86 -34 L -50 -31 L -54 34 L -88 36 Z" fill={cuffColor} stroke={T_INK} strokeWidth="4.6" strokeLinejoin="round" />
    <circle cx="-68" cy="18" r="4.5" fill="#D99B26" stroke={T_INK} strokeWidth="2.4" />

    {prop ? <g transform="translate(36 8)">{prop}</g> : null}

    {pose === 'pinch' ? (
      <g>
        <path
          d="M -52 -24 C -24 -27, 4 -24, 30 -16 C 46 -11, 56 -3, 52 5 C 46 13, 30 12, 16 8 C 28 15, 32 23, 22 27 C 8 32, -22 30, -52 24 Z"
          fill={skinColor}
          stroke={T_INK}
          strokeWidth="4.6"
          strokeLinejoin="round"
        />
        <path d="M -26 4 C -6 6, 16 10, 32 4" fill="none" stroke={T_INK} strokeWidth="3.5" strokeLinecap="round" />
      </g>
    ) : pose === 'grip' ? (
      <g>
        <path
          d="M -52 -24 C -20 -28, 18 -26, 40 -14 C 52 -6, 52 14, 36 26 C 16 36, -24 32, -52 24 Z"
          fill={skinColor}
          stroke={T_INK}
          strokeWidth="4.6"
          strokeLinejoin="round"
        />
        <path d="M -4 -14 C 12 -14, 24 -10, 34 -4" fill="none" stroke={T_INK} strokeWidth="3.6" strokeLinecap="round" />
        <path d="M -2 0 C 14 0, 26 4, 36 10" fill="none" stroke={T_INK} strokeWidth="3.6" strokeLinecap="round" />
        <path d="M -6 14 C 10 14, 22 18, 30 22" fill="none" stroke={T_INK} strokeWidth="3.6" strokeLinecap="round" />
      </g>
    ) : pose === 'push' ? (
      <g>
        <path
          d="M -52 -24 C -24 -28, 2 -26, 14 -40 C 22 -48, 36 -46, 38 -34 L 38 18 C 36 32, 16 36, -6 30 L -52 24 Z"
          fill={skinColor}
          stroke={T_INK}
          strokeWidth="4.6"
          strokeLinejoin="round"
        />
        <line x1="12" y1="-22" x2="36" y2="-20" stroke={T_INK} strokeWidth="3.2" strokeLinecap="round" />
        <line x1="14" y1="-6" x2="36" y2="-4" stroke={T_INK} strokeWidth="3.2" strokeLinecap="round" />
        <line x1="12" y1="10" x2="34" y2="12" stroke={T_INK} strokeWidth="3.2" strokeLinecap="round" />
      </g>
    ) : (
      <g>
        <path
          d="M -52 -22 C -20 -26, 14 -24, 46 -18 C 60 -16, 62 -4, 48 -2 C 62 0, 62 12, 46 13 C 56 16, 52 26, 36 25 C 12 31, -24 28, -52 22 Z"
          fill={skinColor}
          stroke={T_INK}
          strokeWidth="4.6"
          strokeLinejoin="round"
        />
        <path d="M 10 -6 L 46 -2" stroke={T_INK} strokeWidth="3.2" strokeLinecap="round" />
        <path d="M 10 8 L 44 12" stroke={T_INK} strokeWidth="3.2" strokeLinecap="round" />
      </g>
    )}
  </g>
);

export const TrainCharacter: React.FC<TrainCharacterProps> = ({
  role,
  x = 0,
  y = 0,
  scale = 1,
  facing = 1,
  expression = 'hurried',
  frame = 0,
  lean = 0,
  headTilt = 0,
  lookX = 0,
  lookY = 0,
  walkPhase = 0,
  holdTicket = false,
  holdLantern = false,
  holdMug = false,
  holdSatchel = false,
  holdShovel = false,
  leftArm,
  rightArm,
  noFloorShadow = false,
  blinkOffset = 0,
}) => {
  const breathe = Math.sin(frame * 0.08 + blinkOffset) * 1.8;
  const sway = Math.sin(frame * 0.14) * 0.9; // sutil traqueteo del tren
  const blink = (frame + blinkOffset) % 108 >= 104 ? 0.12 : 1;

  const isWalking = walkPhase !== 0;
  const legL = isWalking ? Math.sin(walkPhase) * 20 : 0;
  const legR = isWalking ? -Math.sin(walkPhase) * 20 : 0;
  const walkBob = isWalking ? Math.abs(Math.sin(walkPhase)) * -5.5 : 0;

  const pX = Math.max(-3.6, Math.min(3.6, lookX * 3.4));
  const pY = Math.max(-2.6, Math.min(2.6, lookY * 2.4));

  const eyeScale = expression === 'shock' ? 1.18 : expression === 'anxious' ? 1.1 : 1.0;
  const lidY =
    expression === 'tired'
      ? -2
      : expression === 'stern'
      ? -3.5
      : expression === 'warm' || expression === 'peaceful'
      ? -9
      : -12;

  const skin = PAL[role].skin;
  const skinShadow = PAL[role].skinShadow;

  const sleeveColor =
    role === 'bruno'
      ? PAL.bruno.coat
      : role === 'inspector'
      ? PAL.inspector.coat
      : role === 'clara'
      ? PAL.clara.sweater
      : PAL.fogonero.shirt;

  const sleeveShadow =
    role === 'bruno'
      ? PAL.bruno.coatShadow
      : role === 'inspector'
      ? PAL.inspector.coatShadow
      : role === 'clara'
      ? PAL.clara.sweaterShadow
      : PAL.fogonero.shirtShadow;

  const cuffColor =
    role === 'inspector' ? PAL.inspector.trim : role === 'clara' ? PAL.clara.collar : undefined;

  const defLeftArm: TrainArmPose =
    leftArm ??
    (holdSatchel
      ? { shoulder: 10, elbow: -6 }
      : holdShovel
      ? { shoulder: -28, elbow: -26 }
      : isWalking
      ? { shoulder: -legL * 0.65, elbow: -12 }
      : { shoulder: 8, elbow: -8 });

  const defRightArm: TrainArmPose =
    rightArm ??
    (holdTicket
      ? { shoulder: -44, elbow: -26 }
      : holdLantern
      ? { shoulder: -34, elbow: -22 }
      : holdMug
      ? { shoulder: -36, elbow: -48 }
      : holdShovel
      ? { shoulder: -18, elbow: -18 }
      : isWalking
      ? { shoulder: -legR * 0.65, elbow: -14 }
      : { shoulder: -10, elbow: -12 });

  const renderMouth = () => {
    switch (expression) {
      case 'peaceful':
      case 'warm':
        return <path d="M -8 17 Q 0 24, 9 16" fill="none" stroke={T_INK} strokeWidth="3.3" strokeLinecap="round" />;
      case 'shock':
        return <ellipse cx="0" cy="19" rx="6.5" ry="7.8" fill="#591616" stroke={T_INK} strokeWidth="3.2" />;
      case 'curious':
        return <ellipse cx="1" cy="18" rx="4.8" ry="4.4" fill="#4A1D1D" stroke={T_INK} strokeWidth="3" />;
      case 'anxious':
        return <path d="M -9 20 Q -4 16, 0 19 Q 4 22, 9 18" fill="none" stroke={T_INK} strokeWidth="3.1" strokeLinecap="round" />;
      case 'hurried':
        return <path d="M -8 19 L 8 17" stroke={T_INK} strokeWidth="3.3" strokeLinecap="round" />;
      case 'stern':
        return <path d="M -10 19 Q 0 15, 10 19" fill="none" stroke={T_INK} strokeWidth="3.2" strokeLinecap="round" />;
      default:
        return <path d="M -9 21 Q 0 14, 9 20" fill="none" stroke={T_INK} strokeWidth="3.3" strokeLinecap="round" />;
    }
  };

  const renderNose = () => {
    if (role === 'inspector') {
      // Nariz aguileña marcada
      return <path d="M 0 1 L 7 8 L 0 11" fill="none" stroke={T_INK} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />;
    }
    if (role === 'clara') {
      // Nariz pequeña chata y delicada
      return <path d="M -1 4 Q 4 7, 0 9" fill="none" stroke={T_INK} strokeWidth="2.6" strokeLinecap="round" />;
    }
    if (role === 'fogonero') {
      // Nariz ancha y robusta
      return <path d="M -4 6 Q 1 12, 7 7 Q 6 2, 1 3" fill={skinShadow} stroke={T_INK} strokeWidth="2.9" strokeLinecap="round" />;
    }
    // Bruno: nariz redondeada respingona
    return <path d="M -1 3 C 5 4, 6 9, 0 10" fill="none" stroke={T_INK} strokeWidth="2.9" strokeLinecap="round" />;
  };

  const renderHairAndHat = () => {
    if (role === 'inspector') {
      return (
        <g>
          {/* Patillas canosas */}
          <path d="M -30 -8 L -26 6 L -21 2 L -24 -10 Z" fill={PAL.inspector.hair} stroke={T_INK} strokeWidth="2.6" />
          <path d="M 30 -8 L 26 6 L 21 2 L 24 -10 Z" fill={PAL.inspector.hair} stroke={T_INK} strokeWidth="2.6" />
          {/* Gorra clásica de revisor ferroviario con visera y emblema dorado */}
          <path d="M -33 -18 L -38 -42 Q 0 -52, 38 -42 L 33 -18 Z" fill={PAL.inspector.coat} stroke={T_INK} strokeWidth="3.5" strokeLinejoin="round" />
          <rect x="-33" y="-23" width="66" height="7" fill={PAL.inspector.trim} stroke={T_INK} strokeWidth="2.6" />
          <path d="M -28 -16 Q 4 -10, 42 -15 Q 24 -22, -28 -16 Z" fill="#0B0E14" stroke={T_INK} strokeWidth="3" />
          <circle cx="0" cy="-32" r="5" fill="#FBBF24" stroke={T_INK} strokeWidth="2.2" />
        </g>
      );
    }
    if (role === 'clara') {
      return (
        <g>
          {/* Cabello castaño con raya lateral y boina tejida suave */}
          <path d="M -33 -6 C -35 -36, 35 -36, 33 -6 C 22 -16, -2 -18, -33 -6 Z" fill={PAL.clara.hair} stroke={T_INK} strokeWidth="3.4" />
          <path d="M -18 -26 Q 4 -33, 20 -24" fill="none" stroke={PAL.clara.hairHi} strokeWidth="3" strokeLinecap="round" opacity="0.7" />
          {/* Boina color crema/mostaza ladeada */}
          <path d="M -34 -22 C -30 -44, 24 -48, 36 -26 C 14 -20, -14 -18, -34 -22 Z" fill="#C49A45" stroke={T_INK} strokeWidth="3.3" />
          <line x1="4" y1="-44" x2="7" y2="-50" stroke={T_INK} strokeWidth="3.2" strokeLinecap="round" />
        </g>
      );
    }
    if (role === 'fogonero') {
      return (
        <g>
          {/* Gorra plana de maquinista oscura */}
          <path d="M -34 -16 C -32 -40, 26 -42, 34 -18 Z" fill="#232936" stroke={T_INK} strokeWidth="3.5" />
          <path d="M -10 -17 Q 22 -13, 40 -17 Q 20 -22, -10 -17 Z" fill="#131720" stroke={T_INK} strokeWidth="2.8" />
          {/* Mancha sutil de hollín en la mejilla */}
          <ellipse cx="14" cy="11" rx="7" ry="4" fill={PAL.fogonero.soot} opacity="0.22" />
          {/* Barba corta grisácea */}
          <path d="M -27 12 C -26 30, 26 30, 27 12 C 18 22, -18 22, -27 12 Z" fill={PAL.fogonero.hair} opacity="0.55" />
        </g>
      );
    }
    // Bruno: pelo castaño oscuro despeinado con mechón lateral
    return (
      <g>
        <path
          d="M -33 -8 C -36 -38, 34 -40, 33 -8 C 24 -16, 12 -18, 4 -10 C -4 -17, -20 -16, -33 -8 Z"
          fill={PAL.bruno.hair}
          stroke={T_INK}
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        <path d="M -14 -32 Q -6 -18, -10 -13" fill="none" stroke={PAL.bruno.hairHi} strokeWidth="2.8" strokeLinecap="round" />
        <path d="M 8 -33 Q 15 -20, 12 -14" fill="none" stroke={PAL.bruno.hairHi} strokeWidth="2.6" strokeLinecap="round" />
      </g>
    );
  };

  return (
    <g transform={`translate(${x.toFixed(1)} ${(y + walkBob).toFixed(1)}) scale(${facing * scale} ${scale})`}>
      {!noFloorShadow ? <ellipse cx="0" cy="4" rx="40" ry="11" fill="#05070C" opacity="0.52" /> : null}

      {/* Piernas cortas con pivote real en cadera */}
      <g transform={`translate(-12 -46) rotate(${legL.toFixed(1)})`}>
        <rect
          x="-9"
          y="0"
          width="18"
          height="32"
          rx="6"
          fill={role === 'clara' ? PAL.clara.skirt : role === 'inspector' ? PAL.inspector.pants : role === 'fogonero' ? PAL.fogonero.overall : PAL.bruno.pants}
          stroke={T_INK}
          strokeWidth="3.4"
        />
        <path d="M -11 28 L 13 28 L 15 44 L -11 44 Z" fill={PAL[role].boot} stroke={T_INK} strokeWidth="3.4" strokeLinejoin="round" />
      </g>
      <g transform={`translate(12 -46) rotate(${legR.toFixed(1)})`}>
        <rect
          x="-9"
          y="0"
          width="18"
          height="32"
          rx="6"
          fill={role === 'clara' ? PAL.clara.skirt : role === 'inspector' ? PAL.inspector.pants : role === 'fogonero' ? PAL.fogonero.overall : PAL.bruno.pants}
          stroke={T_INK}
          strokeWidth="3.4"
        />
        <path d="M -11 28 L 13 28 L 15 44 L -11 44 Z" fill={PAL[role].boot} stroke={T_INK} strokeWidth="3.4" strokeLinejoin="round" />
      </g>

      {/* Brazo trasero (izq) articulado al hombro */}
      <ConnectedArticulatedArm
        anchorX={-23}
        anchorY={-106 + breathe}
        shoulderDeg={defLeftArm.shoulder}
        elbowDeg={defLeftArm.elbow}
        sleeveColor={sleeveColor}
        sleeveShadow={sleeveShadow}
        cuffColor={cuffColor}
        handColor={skin}
        prop={
          holdSatchel ? (
            <g transform="translate(0 14)">
              <path d="M -7 -9 C -7 -16, 7 -16, 7 -9" fill="none" stroke="#3D2214" strokeWidth="3" />
              <rect x="-17" y="-9" width="34" height="24" rx="4" fill="#5D3721" stroke={T_INK} strokeWidth="3.2" />
              <rect x="-17" y="-9" width="34" height="8" rx="3" fill="#73452A" stroke={T_INK} strokeWidth="2.4" />
              <rect x="-9" y="-3" width="4" height="6" fill="#D99B26" />
              <rect x="5" y="-3" width="4" height="6" fill="#D99B26" />
            </g>
          ) : null
        }
      />

      {/* Torso con ropa única por personaje */}
      <g transform={`translate(0 ${(-46 + breathe).toFixed(1)}) rotate(${(lean + sway).toFixed(1)})`}>
        {role === 'bruno' ? (
          <g>
            {/* Abrigo verde pino con solapa de borrego y bufanda mostaza */}
            <path d="M -27 -66 L 27 -66 L 34 6 L -34 6 Z" fill={PAL.bruno.coat} stroke={T_INK} strokeWidth="3.8" strokeLinejoin="round" />
            <path d="M -27 -66 L -12 -66 L -17 6 L -34 6 Z" fill={PAL.bruno.coatShadow} />
            <path d="M -17 -66 L -22 -48 L -7 -44 L 0 -58 Z" fill={PAL.bruno.collar} stroke={T_INK} strokeWidth="2.8" strokeLinejoin="round" />
            <path d="M 17 -66 L 22 -48 L 7 -44 L 0 -58 Z" fill={PAL.bruno.collar} stroke={T_INK} strokeWidth="2.8" strokeLinejoin="round" />
            {/* Bufanda tejida mostaza */}
            <rect x="-22" y="-70" width="44" height="13" rx="6" fill={PAL.bruno.scarf} stroke={T_INK} strokeWidth="3" />
            <path d="M 4 -58 L 16 -58 L 19 -28 L 6 -28 Z" fill={PAL.bruno.scarf} stroke={T_INK} strokeWidth="3" strokeLinejoin="round" />
            <line x1="8" y1="-48" x2="17" y2="-48" stroke={PAL.bruno.scarfShadow} strokeWidth="2.2" />
            <line x1="8" y1="-38" x2="18" y2="-38" stroke={PAL.bruno.scarfShadow} strokeWidth="2.2" />
            <circle cx="-4" cy="-26" r="3" fill="#D99B26" stroke={T_INK} strokeWidth="1.6" />
            <circle cx="-4" cy="-10" r="3" fill="#D99B26" stroke={T_INK} strokeWidth="1.6" />
          </g>
        ) : role === 'inspector' ? (
          <g>
            {/* Uniforme ferroviario azul marino con doble botonadura dorada */}
            <path d="M -28 -66 L 28 -66 L 33 6 L -33 6 Z" fill={PAL.inspector.coat} stroke={T_INK} strokeWidth="3.8" strokeLinejoin="round" />
            <path d="M -28 -66 L -14 -66 L -18 6 L -33 6 Z" fill={PAL.inspector.coatShadow} />
            <polygon points="-9,-66 9,-66 0,-46" fill={PAL.inspector.shirt} stroke={T_INK} strokeWidth="2.4" />
            <polygon points="-3,-62 3,-62 0,-48" fill="#8B1E2B" />
            {/* Charreteras y botones de bronce */}
            <rect x="-28" y="-68" width="12" height="5" rx="2" fill={PAL.inspector.trim} stroke={T_INK} strokeWidth="2" />
            <rect x="16" y="-68" width="12" height="5" rx="2" fill={PAL.inspector.trim} stroke={T_INK} strokeWidth="2" />
            {[-40, -24, -8].map((by, i) => (
              <g key={i}>
                <circle cx="-8" cy={by} r="3.2" fill={PAL.inspector.trim} stroke={T_INK} strokeWidth="1.6" />
                <circle cx="8" cy={by} r="3.2" fill={PAL.inspector.trim} stroke={T_INK} strokeWidth="1.6" />
              </g>
            ))}
          </g>
        ) : role === 'clara' ? (
          <g>
            {/* Suéter burdeos + falda/abrigo cálido */}
            <path d="M -25 -64 L 25 -64 L 30 -12 L -30 -12 Z" fill={PAL.clara.sweater} stroke={T_INK} strokeWidth="3.6" strokeLinejoin="round" />
            <path d="M -25 -64 L -11 -64 L -14 -12 L -30 -12 Z" fill={PAL.clara.sweaterShadow} />
            <path d="M -30 -12 L 30 -12 L 35 12 L -35 12 Z" fill={PAL.clara.skirt} stroke={T_INK} strokeWidth="3.6" strokeLinejoin="round" />
            <path d="M -16 -64 Q 0 -52, 16 -64" fill="none" stroke={PAL.clara.collar} strokeWidth="6" strokeLinecap="round" />
            <line x1="-22" y1="-22" x2="22" y2="-22" stroke="#D99B26" strokeWidth="2.4" opacity="0.7" />
          </g>
        ) : (
          <g>
            {/* Fogonero: camisa gris + overol robusto con tirantes y pañuelo rojo */}
            <path d="M -30 -66 L 30 -66 L 35 6 L -35 6 Z" fill={PAL.fogonero.shirt} stroke={T_INK} strokeWidth="3.8" strokeLinejoin="round" />
            <path d="M -22 -44 L 22 -44 L 28 6 L -28 6 Z" fill={PAL.fogonero.overall} stroke={T_INK} strokeWidth="3.4" strokeLinejoin="round" />
            <rect x="-20" y="-66" width="8" height="24" fill={PAL.fogonero.overall} stroke={T_INK} strokeWidth="2.6" />
            <rect x="12" y="-66" width="8" height="24" fill={PAL.fogonero.overall} stroke={T_INK} strokeWidth="2.6" />
            <circle cx="-16" cy="-42" r="3" fill="#D99B26" />
            <circle cx="16" cy="-42" r="3" fill="#D99B26" />
            {/* Pañuelo rojo al cuello */}
            <polygon points="-16,-66 16,-66 0,-46" fill={PAL.fogonero.bandana} stroke={T_INK} strokeWidth="3" strokeLinejoin="round" />
          </g>
        )}

        {/* Cabeza grande compacta y expresiva (pivote en base del cuello) */}
        <g transform={`translate(0 -98) rotate(${headTilt.toFixed(1)})`}>
          {/* Trenza lateral de Clara detrás de la cabeza */}
          {role === 'clara' ? (
            <path d="M -26 2 C -34 14, -32 28, -22 36 C -15 26, -16 14, -18 4 Z" fill={PAL.clara.hair} stroke={T_INK} strokeWidth="3.2" />
          ) : null}

          <ellipse cx="-32" cy="4" rx="6.2" ry="8.5" fill={skinShadow} stroke={T_INK} strokeWidth="3.2" />
          <ellipse cx="32" cy="4" rx="6.2" ry="8.5" fill={skin} stroke={T_INK} strokeWidth="3.2" />

          <ellipse cx="0" cy="0" rx="32" ry="31" fill={skin} stroke={T_INK} strokeWidth="3.8" />
          {/* Sombra cel-shading lateral plana */}
          <path d="M -12 -29 A 32 31 0 0 0 -12 29 C -22 18, -22 -18, -12 -29 Z" fill={skinShadow} opacity="0.72" />

          {/* Ojeras suaves en Bruno cansado/ansioso o Fogonero */}
          {role === 'bruno' && (expression === 'tired' || expression === 'anxious' || expression === 'shock') ? (
            <g opacity="0.55">
              <path d="M -19 5 Q -11 10, -3 5" fill="none" stroke={PAL.bruno.bag} strokeWidth="2.6" strokeLinecap="round" />
              <path d="M 3 5 Q 11 10, 19 5" fill="none" stroke={PAL.bruno.bag} strokeWidth="2.6" strokeLinecap="round" />
            </g>
          ) : null}

          {/* Pecas cálidas en Clara */}
          {role === 'clara' ? (
            <g fill="#9A5B40" opacity="0.55">
              <circle cx="-17" cy="9" r="1.4" />
              <circle cx="-12" cy="11" r="1.3" />
              <circle cx="13" cy="11" r="1.3" />
              <circle cx="18" cy="9" r="1.4" />
            </g>
          ) : null}

          {/* Ojos grandes estilo Rick y Morty con pupilas estrella/garabato */}
          <g transform={`translate(0 -4) scale(1 ${blink})`}>
            <g transform={`translate(-11 0) scale(${eyeScale})`}>
              <circle cx="0" cy="0" r="10.2" fill="#FAF6EE" stroke={T_INK} strokeWidth="3.1" />
              <ScribblePupil cx={pX} cy={pY} r={3.1} />
              {lidY > -11 ? <path d={`M -10.5 ${lidY} L 10.5 ${lidY} L 10.5 -11 L -10.5 -11 Z`} fill={skin} stroke={T_INK} strokeWidth="2.4" /> : null}
            </g>
            <g transform={`translate(11 0) scale(${eyeScale})`}>
              <circle cx="0" cy="0" r="10.2" fill="#FAF6EE" stroke={T_INK} strokeWidth="3.1" />
              <ScribblePupil cx={pX} cy={pY} r={3.1} />
              {lidY > -11 ? <path d={`M -10.5 ${lidY} L 10.5 ${lidY} L 10.5 -11 L -10.5 -11 Z`} fill={skin} stroke={T_INK} strokeWidth="2.4" /> : null}
            </g>
          </g>

          {/* Cejas expresivas */}
          <path
            d={
              expression === 'shock'
                ? 'M -20 -18 Q -11 -24, -3 -19'
                : expression === 'stern' || expression === 'hurried'
                ? 'M -20 -16 L -4 -13'
                : 'M -20 -16 Q -11 -19, -3 -16'
            }
            fill="none"
            stroke={T_INK}
            strokeWidth={role === 'fogonero' ? '4.4' : '3.3'}
            strokeLinecap="round"
          />
          <path
            d={
              expression === 'shock'
                ? 'M 3 -19 Q 11 -24, 20 -18'
                : expression === 'stern' || expression === 'hurried'
                ? 'M 4 -13 L 20 -16'
                : 'M 3 -16 Q 11 -19, 20 -16'
            }
            fill="none"
            stroke={T_INK}
            strokeWidth={role === 'fogonero' ? '4.4' : '3.3'}
            strokeLinecap="round"
          />

          {renderNose()}

          {/* Bigote blanco del Inspector */}
          {role === 'inspector' ? (
            <path d="M -16 14 Q -8 8, 0 13 Q 8 8, 16 14 Q 8 19, 0 16 Q -8 19, -16 14 Z" fill={PAL.inspector.hair} stroke={T_INK} strokeWidth="2.6" />
          ) : null}

          {renderMouth()}
          {renderHairAndHat()}
        </g>

        {/* Brazo delantero (der) articulado y pegado al hombro */}
        <ConnectedArticulatedArm
          anchorX={22}
          anchorY={-58}
          shoulderDeg={defRightArm.shoulder}
          elbowDeg={defRightArm.elbow}
          sleeveColor={sleeveColor}
          sleeveShadow={sleeveShadow}
          cuffColor={cuffColor}
          handColor={skin}
          prop={
            holdTicket ? (
              <TrainTicketProp x={12} y={4} scale={0.62} rotation={-14} />
            ) : holdLantern ? (
              <g transform={`rotate(${-(defRightArm.shoulder + defRightArm.elbow)})`}>
                <RailLanternProp x={2} y={6} scale={0.85} frame={frame} lit />
              </g>
            ) : holdMug ? (
              <g transform={`rotate(${-(defRightArm.shoulder + defRightArm.elbow)})`}>
                <SteamingMugProp x={4} y={-2} scale={0.82} frame={frame} />
              </g>
            ) : holdShovel ? (
              <g transform="translate(8 4) rotate(28)">
                <line x1="0" y1="-26" x2="0" y2="32" stroke="#5A3620" strokeWidth="5" strokeLinecap="round" />
                <path d="M -12 28 L 12 28 L 15 48 L -15 48 Z" fill="#334155" stroke={T_INK} strokeWidth="3" strokeLinejoin="round" />
              </g>
            ) : null
          }
        />
      </g>
    </g>
  );
};

/** Preview visual oficial de los 4 personajes de pm05 dentro del Expreso Nocturno Invernal */
export const TrainCharacterPreview: React.FC = () => {
  const frame = useCurrentFrame();
  const uid = useId().replace(/:/g, '');
  const roughId = `tp-${uid}`;

  return (
    <AbsoluteFill style={{ backgroundColor: '#080D18', overflow: 'hidden' }}>
      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ display: 'block' }}>
        <defs>
          <filter id={roughId} x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence type="fractalNoise" baseFrequency="0.048" numOctaves="3" seed={14} result="n" />
            <feDisplacementMap in="SourceGraphic" in2="n" scale="2.2" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>

        {/* Interior de vagón clásico en madera de nogal con 3 ventanas nocturnas nevadas */}
        <rect x="0" y="0" width="1920" height="820" fill="#2A1914" />
        {[170, 725, 1280].map((wx, i) => (
          <g key={i} transform={`translate(${wx} 190)`}>
            <rect x="0" y="0" width="470" height="330" rx="14" fill="#0B1326" stroke="#C9963B" strokeWidth="7" />
            {/* Montañas nevadas + pinos nocturnos */}
            <polygon points="0,330 120,165 255,250 385,145 470,220 470,330" fill="#16223C" />
            <polygon points="120,165 95,205 145,200" fill="#CBD5E1" opacity="0.45" />
            <polygon points="385,145 358,188 412,186" fill="#CBD5E1" opacity="0.45" />
            {Array.from({ length: 14 }, (_, k) => (
              <circle key={k} cx={(k * 37 + 18) % 455} cy={(k * 53 + 24) % 315} r={k % 3 === 0 ? 3 : 2} fill="#E2E8F0" opacity="0.6" />
            ))}
            {/* Cortina burdeos en los costados */}
            <rect x="0" y="0" width="42" height="330" fill="#5D1A25" stroke={T_INK} strokeWidth="3" />
            <rect x="428" y="0" width="42" height="330" fill="#5D1A25" stroke={T_INK} strokeWidth="3" />
          </g>
        ))}

        {/* Apliques cálidos entre ventanas */}
        {[680, 1235].map((lx, i) => (
          <g key={i} transform={`translate(${lx} 320)`}>
            <circle cx="0" cy="0" r="115" fill="#F59E0B" opacity="0.16" />
            <polygon points="-24,-34 24,-34 14,24 -14,24" fill="#FEF08A" stroke={T_INK} strokeWidth="3.5" />
            <rect x="-14" y="24" width="28" height="14" rx="3" fill="#B4822C" stroke={T_INK} strokeWidth="2.8" />
          </g>
        ))}

        {/* Zócalo y suelo del pasillo del vagón */}
        <rect x="0" y="770" width="1920" height="310" fill="#1C1417" stroke={T_INK} strokeWidth="5" />
        <rect x="0" y="810" width="1920" height="220" fill="#5D1A25" opacity="0.82" />
        <line x1="0" y1="825" x2="1920" y2="825" stroke="#D99B26" strokeWidth="4" />
        <line x1="0" y1="1015" x2="1920" y2="1015" stroke="#D99B26" strokeWidth="4" />

        {/* Encabezado limpio */}
        <text x="960" y="86" textAnchor="middle" fontFamily={FONTS.serifDisplay} fontSize="54" fontWeight="800" fill="#FAF6EE">
          El Vagón de Adelante — Elenco Oficial (Brrumario · pm05)
        </text>
        <text x="960" y="132" textAnchor="middle" fontFamily={FONTS.subtitle} fontSize="26" fontWeight="600" fill="#FDE68A" letterSpacing="0.08em">
          ESTILO EXPRESO NOCTURNO INVERNAL · 4 PERSONAJES ÚNICOS EN SVG PURO
        </text>

        <g filter={`url(#${roughId})`}>
          <TrainCharacter role="bruno" x={315} y={885} scale={2.0} facing={1} expression="anxious" frame={frame} holdTicket holdSatchel />
          <TrainCharacter role="inspector" x={745} y={885} scale={2.0} facing={1} expression="stern" frame={frame} holdLantern />
          <TrainCharacter role="clara" x={1175} y={885} scale={2.0} facing={-1} expression="warm" frame={frame} holdMug />
          <TrainCharacter role="fogonero" x={1605} y={885} scale={2.0} facing={-1} expression="peaceful" frame={frame} holdShovel />
        </g>

        {/* Etiquetas con nombre y rol debajo de cada personaje */}
        {[
          { x: 315, name: 'BRUNO', desc: 'Protagonista · Nunca se sienta' },
          { x: 745, name: 'EL REVISOR', desc: 'Guía silencioso · Linterna y boleto' },
          { x: 1175, name: 'CLARA', desc: 'Vagón 4 · Presente junto a la ventana' },
          { x: 1605, name: 'EL FOGONERO', desc: 'Locomotora · La verdad del carbón' },
        ].map((lbl, i) => (
          <g key={i} transform={`translate(${lbl.x} 955)`}>
            <text x="0" y="0" textAnchor="middle" fontFamily={FONTS.serifDisplay} fontSize="34" fontWeight="800" fill="#FAF6EE">
              {lbl.name}
            </text>
            <text x="0" y="34" textAnchor="middle" fontFamily={FONTS.subtitle} fontSize="22" fontWeight="600" fill="#FDE68A">
              {lbl.desc}
            </text>
          </g>
        ))}
      </svg>
    </AbsoluteFill>
  );
};
