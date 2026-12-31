import React, { useId } from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { FONTS } from '../fonts';

export const S_INK = '#0B0D14';

export type ShipRole = 'mateo' | 'gabriel' | 'valeria';
export type ShipExpression = 'frustrated' | 'curious' | 'anxious' | 'tired' | 'wonder' | 'peaceful' | 'warm' | 'wise';

export interface ShipArmPose {
  shoulder: number;
  elbow: number;
}

export interface ShipCharacterProps {
  role: ShipRole;
  x?: number;
  y?: number;
  scale?: number;
  facing?: 1 | -1;
  expression?: ShipExpression;
  frame?: number;
  lean?: number;
  headTilt?: number;
  lookX?: number;
  lookY?: number;
  walkPhase?: number;
  holdNotebook?: boolean;
  holdPlank?: boolean;
  holdMallet?: boolean;
  holdSparkler?: boolean;
  holdLantern?: boolean;
  leftArm?: ShipArmPose;
  rightArm?: ShipArmPose;
  noFloorShadow?: boolean;
  blinkOffset?: number;
}

const PAL = {
  mateo: {
    skin: '#EED6C2',
    skinShadow: '#BA947A',
    bag: '#755852',
    hair: '#241B17',
    hairHi: '#42332B',
    beanie: '#8B2635',
    beanieFold: '#661A26',
    coat: '#1B2D45',
    coatShadow: '#101C2D',
    sweater: '#EAE0CC',
    pants: '#151A24',
    boot: '#2D1D15',
  },
  gabriel: {
    skin: '#E5C6B0',
    skinShadow: '#B38E75',
    hair: '#E2E8F0',
    beard: '#CBD5E1',
    shirt: '#4A5568',
    shirtShadow: '#2D3748',
    apron: '#6E4124',
    apronShadow: '#4A2B17',
    pants: '#1A1F29',
    boot: '#241812',
  },
  valeria: {
    skin: '#F2DAC7',
    skinShadow: '#C79E84',
    hair: '#1D1821',
    hairHi: '#3A3142',
    coat: '#2F5249',
    coatShadow: '#1D3630',
    scarf: '#B9382C',
    scarfShadow: '#87261D',
    pants: '#1E2028',
    boot: '#38241B',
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
    fill={S_INK}
  />
);

/** Cuaderno de propósitos de Año Nuevo */
export const ResolutionBookProp: React.FC<{ x?: number; y?: number; scale?: number; rotation?: number }> = ({
  x = 0,
  y = 0,
  scale = 1,
  rotation = 0,
}) => (
  <g transform={`translate(${x} ${y}) rotate(${rotation}) scale(${scale})`}>
    <rect x="-18" y="-23" width="36" height="46" rx="4" fill="#6B1C2A" stroke={S_INK} strokeWidth="2.8" />
    <rect x="-14" y="-20" width="30" height="40" rx="2" fill="#FAF3E0" stroke={S_INK} strokeWidth="2" />
    <line x1="-8" y1="-10" x2="10" y2="-10" stroke="#991B1B" strokeWidth="2.2" strokeLinecap="round" />
    <line x1="-8" y1="-2" x2="8" y2="-2" stroke="#64748B" strokeWidth="1.8" strokeLinecap="round" />
    <line x1="-8" y1="6" x2="10" y2="6" stroke="#64748B" strokeWidth="1.8" strokeLinecap="round" />
    <line x1="-8" y1="14" x2="4" y2="14" stroke="#D99B26" strokeWidth="2" strokeLinecap="round" />
  </g>
);

/** Martillo de carpintero naval de madera y latón */
export const MalletProp: React.FC<{ x?: number; y?: number; scale?: number; rotation?: number }> = ({
  x = 0,
  y = 0,
  scale = 1,
  rotation = 0,
}) => (
  <g transform={`translate(${x} ${y}) rotate(${rotation}) scale(${scale})`}>
    <line x1="0" y1="22" x2="0" y2="-26" stroke="#8B5A2B" strokeWidth="6" strokeLinecap="round" />
    <line x1="0" y1="22" x2="0" y2="-26" stroke={S_INK} strokeWidth="1.8" strokeLinecap="round" />
    <rect x="-18" y="-36" width="36" height="17" rx="4" fill="#5A3620" stroke={S_INK} strokeWidth="3" />
    <rect x="-18" y="-36" width="7" height="17" rx="2" fill="#D99B26" stroke={S_INK} strokeWidth="2" />
    <rect x="11" y="-36" width="7" height="17" rx="2" fill="#D99B26" stroke={S_INK} strokeWidth="2" />
  </g>
);

/** Bengala dorada de Año Nuevo chispeando */
export const SparklerProp: React.FC<{ x?: number; y?: number; scale?: number; frame?: number }> = ({
  x = 0,
  y = 0,
  scale = 1,
  frame = 0,
}) => {
  const pulse = 0.86 + Math.sin(frame * 0.55) * 0.14;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <line x1="0" y1="16" x2="0" y2="-24" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
      <circle cx="0" cy="-26" r={(26 * pulse).toFixed(1)} fill="#F59E0B" opacity="0.28" />
      {Array.from({ length: 8 }, (_, i) => {
        const a = (i * Math.PI) / 4 + frame * 0.18;
        const r = 10 + (i % 2) * 8;
        return (
          <line
            key={i}
            x1="0"
            y1="-26"
            x2={(Math.cos(a) * r).toFixed(1)}
            y2={(-26 + Math.sin(a) * r).toFixed(1)}
            stroke="#FEF08A"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        );
      })}
      <circle cx="0" cy="-26" r="5.5" fill="#FFFFFF" />
    </g>
  );
};

/** Farol de muelle de latón con luz cálida */
export const HarborLanternProp: React.FC<{ x?: number; y?: number; scale?: number; frame?: number }> = ({
  x = 0,
  y = 0,
  scale = 1,
  frame = 0,
}) => {
  const glow = 0.92 + Math.sin(frame * 0.22) * 0.08;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <circle cx="0" cy="22" r={(36 * glow).toFixed(1)} fill="#F59E0B" opacity="0.28" />
      <path d="M -8 0 Q 0 -11, 8 0" fill="none" stroke="#B4822C" strokeWidth="2.6" />
      <rect x="-11" y="0" width="22" height="7" rx="2" fill="#B4822C" stroke={S_INK} strokeWidth="2.4" />
      <rect x="-12" y="7" width="24" height="27" rx="3" fill="#FEF08A" stroke={S_INK} strokeWidth="2.5" />
      <rect x="-14" y="34" width="28" height="8" rx="2.5" fill="#8B6424" stroke={S_INK} strokeWidth="2.5" />
    </g>
  );
};

/** Brazo 100% articulado sin cortes ni separación en hombro/codo */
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
      <circle cx="0" cy="0" r={r + 1.2} fill={sleeveColor} stroke={S_INK} strokeWidth="3.2" />
      <path
        d={`M ${-r} 0 L ${r} 0 L ${r - 1} ${upperLen} A ${r - 1} ${r - 1} 0 0 1 ${-(r - 1)} ${upperLen} Z`}
        fill={sleeveColor}
        stroke={S_INK}
        strokeWidth="3.4"
        strokeLinejoin="round"
      />
      <path d={`M ${-r + 1} 2 L ${-r + 4.5} 2 L ${-r + 4} ${upperLen - 2} L ${-r + 1.5} ${upperLen - 2} Z`} fill={sleeveShadow} opacity="0.6" />
      <g transform={`translate(0 ${upperLen}) rotate(${elbowDeg})`}>
        <circle cx="0" cy="0" r={r - 0.8} fill={sleeveColor} />
        <path
          d={`M ${-(r - 1)} 0 L ${r - 1} 0 L ${r - 2} ${foreLen} L ${-(r - 2)} ${foreLen} Z`}
          fill={sleeveColor}
          stroke={S_INK}
          strokeWidth="3.4"
          strokeLinejoin="round"
        />
        {cuffColor ? (
          <rect x={-(r - 1.5)} y={foreLen - 5} width={(r - 1.5) * 2} height="5" rx="1.5" fill={cuffColor} stroke={S_INK} strokeWidth="2.4" />
        ) : null}
        <g transform={`translate(0 ${foreLen + 3})`}>
          {prop}
          <ellipse cx="0" cy="1" rx="6.4" ry="5.6" fill={handColor} stroke={S_INK} strokeWidth="3.1" />
          <circle cx="4.8" cy="-1.5" r="2.6" fill={handColor} stroke={S_INK} strokeWidth="2.2" />
        </g>
      </g>
    </g>
  );
};

/** Mano anatómica orgánica con antebrazo/manga real para planos macro */
export const ShipHandArm: React.FC<{
  x: number;
  y: number;
  rotation?: number;
  scale?: number;
  flipX?: boolean;
  sleeveColor?: string;
  sleeveShadow?: string;
  cuffColor?: string;
  skinColor?: string;
  pose?: 'open' | 'pinch' | 'grip';
  prop?: React.ReactNode;
}> = ({
  x,
  y,
  rotation = 0,
  scale = 1,
  flipX = false,
  sleeveColor = PAL.mateo.coat,
  sleeveShadow = PAL.mateo.coatShadow,
  cuffColor = '#EAE0CC',
  skinColor = PAL.mateo.skin,
  pose = 'open',
  prop,
}) => (
  <g transform={`translate(${x} ${y}) rotate(${rotation}) scale(${flipX ? -scale : scale} ${scale})`}>
    <path
      d="M -430 -50 C -310 -46, -185 -38, -68 -31 L -68 35 C -185 40, -310 48, -430 56 Z"
      fill={sleeveColor}
      stroke={S_INK}
      strokeWidth="5.2"
      strokeLinejoin="round"
    />
    <path d="M -430 14 C -310 18, -185 24, -68 25 L -68 35 C -185 40, -310 48, -430 56 Z" fill={sleeveShadow} opacity="0.65" />
    <path d="M -86 -34 L -50 -31 L -54 34 L -88 36 Z" fill={cuffColor} stroke={S_INK} strokeWidth="4.6" strokeLinejoin="round" />
    {prop ? <g transform="translate(36 8)">{prop}</g> : null}
    {pose === 'pinch' ? (
      <path
        d="M -52 -24 C -24 -27, 4 -24, 30 -16 C 46 -11, 56 -3, 52 5 C 46 13, 30 12, 16 8 C 28 15, 32 23, 22 27 C 8 32, -22 30, -52 24 Z"
        fill={skinColor}
        stroke={S_INK}
        strokeWidth="4.6"
        strokeLinejoin="round"
      />
    ) : pose === 'grip' ? (
      <g>
        <path
          d="M -52 -24 C -20 -28, 18 -26, 40 -14 C 52 -6, 52 14, 36 26 C 16 36, -24 32, -52 24 Z"
          fill={skinColor}
          stroke={S_INK}
          strokeWidth="4.6"
          strokeLinejoin="round"
        />
        <path d="M -4 -14 C 12 -14, 24 -10, 34 -4" fill="none" stroke={S_INK} strokeWidth="3.6" strokeLinecap="round" />
        <path d="M -2 0 C 14 0, 26 4, 36 10" fill="none" stroke={S_INK} strokeWidth="3.6" strokeLinecap="round" />
      </g>
    ) : (
      <path
        d="M -52 -22 C -20 -26, 14 -24, 46 -18 C 60 -16, 62 -4, 48 -2 C 62 0, 62 12, 46 13 C 56 16, 52 26, 36 25 C 12 31, -24 28, -52 22 Z"
        fill={skinColor}
        stroke={S_INK}
        strokeWidth="4.6"
        strokeLinejoin="round"
      />
    )}
  </g>
);

export const ShipCharacter: React.FC<ShipCharacterProps> = ({
  role,
  x = 0,
  y = 0,
  scale = 1,
  facing = 1,
  expression = 'curious',
  frame = 0,
  lean = 0,
  headTilt = 0,
  lookX = 0,
  lookY = 0,
  walkPhase = 0,
  holdNotebook = false,
  holdPlank = false,
  holdMallet = false,
  holdSparkler = false,
  holdLantern = false,
  leftArm,
  rightArm,
  noFloorShadow = false,
  blinkOffset = 0,
}) => {
  const breathe = Math.sin(frame * 0.08 + blinkOffset) * 1.8;
  const blink = (frame + blinkOffset) % 112 >= 108 ? 0.12 : 1;

  const isWalking = walkPhase !== 0;
  const legL = isWalking ? Math.sin(walkPhase) * 20 : 0;
  const legR = isWalking ? -Math.sin(walkPhase) * 20 : 0;
  const walkBob = isWalking ? Math.abs(Math.sin(walkPhase)) * -5.2 : 0;

  const pX = Math.max(-3.6, Math.min(3.6, lookX * 3.4));
  const pY = Math.max(-2.6, Math.min(2.6, lookY * 2.4));

  const eyeScale = expression === 'wonder' ? 1.16 : expression === 'anxious' ? 1.08 : 1.0;
  const lidY =
    expression === 'tired'
      ? -2
      : expression === 'wise'
      ? -4.5
      : expression === 'warm' || expression === 'peaceful'
      ? -9
      : -12;

  const skin = PAL[role].skin;
  const skinShadow = PAL[role].skinShadow;

  const sleeveColor =
    role === 'mateo' ? PAL.mateo.coat : role === 'gabriel' ? PAL.gabriel.shirt : PAL.valeria.coat;
  const sleeveShadow =
    role === 'mateo' ? PAL.mateo.coatShadow : role === 'gabriel' ? PAL.gabriel.shirtShadow : PAL.valeria.coatShadow;
  const cuffColor = role === 'mateo' ? PAL.mateo.sweater : undefined;

  const defLeftArm: ShipArmPose =
    leftArm ??
    (holdPlank
      ? { shoulder: -28, elbow: -34 }
      : isWalking
      ? { shoulder: -legL * 0.65, elbow: -12 }
      : { shoulder: 10, elbow: -8 });

  const defRightArm: ShipArmPose =
    rightArm ??
    (holdNotebook
      ? { shoulder: -44, elbow: -28 }
      : holdMallet
      ? { shoulder: -42, elbow: -30 }
      : holdSparkler
      ? { shoulder: -54, elbow: -28 }
      : holdLantern
      ? { shoulder: -34, elbow: -22 }
      : isWalking
      ? { shoulder: -legR * 0.65, elbow: -14 }
      : { shoulder: -10, elbow: -12 });

  const renderMouth = () => {
    switch (expression) {
      case 'peaceful':
      case 'warm':
      case 'wise':
        return <path d="M -8 17 Q 0 24, 9 16" fill="none" stroke={S_INK} strokeWidth="3.3" strokeLinecap="round" />;
      case 'wonder':
        return <ellipse cx="0" cy="19" rx="5.5" ry="6.2" fill="#591616" stroke={S_INK} strokeWidth="3.1" />;
      case 'frustrated':
        return <path d="M -10 21 Q 0 13, 10 21" fill="none" stroke={S_INK} strokeWidth="3.4" strokeLinecap="round" />;
      case 'anxious':
        return <path d="M -9 20 Q -4 16, 0 19 Q 4 22, 9 18" fill="none" stroke={S_INK} strokeWidth="3.1" strokeLinecap="round" />;
      default:
        return <path d="M -7 19 L 7 18" stroke={S_INK} strokeWidth="3.1" strokeLinecap="round" />;
    }
  };

  const renderNose = () => {
    if (role === 'gabriel') {
      return <path d="M -4 5 Q 1 12, 7 7 Q 6 2, 1 3" fill={skinShadow} stroke={S_INK} strokeWidth="2.9" strokeLinecap="round" />;
    }
    if (role === 'valeria') {
      return <path d="M -1 4 Q 4 7, 0 9" fill="none" stroke={S_INK} strokeWidth="2.6" strokeLinecap="round" />;
    }
    return <path d="M -1 2 L 6 8 L -1 11" fill="none" stroke={S_INK} strokeWidth="2.9" strokeLinecap="round" strokeLinejoin="round" />;
  };

  const renderHairAndHat = () => {
    if (role === 'gabriel') {
      return (
        <g>
          {/* Cabello blanco lateral + cejas canosas + barba espesa */}
          <path d="M -33 -6 C -34 -34, 34 -34, 33 -6 C 20 -18, -20 -18, -33 -6 Z" fill={PAL.gabriel.hair} stroke={S_INK} strokeWidth="3.4" />
          {/* Gafas redondas finas */}
          <circle cx="-11" cy="-4" r="12" fill="none" stroke="#D99B26" strokeWidth="2.4" />
          <circle cx="11" cy="-4" r="12" fill="none" stroke="#D99B26" strokeWidth="2.4" />
          <line x1="-1" y1="-4" x2="1" y2="-4" stroke="#D99B26" strokeWidth="2.4" />
        </g>
      );
    }
    if (role === 'valeria') {
      return (
        <g>
          <path
            d="M -34 12 C -38 -38, 38 -38, 34 12 C 30 -8, 18 -18, 4 -12 C -12 -20, -28 -8, -34 12 Z"
            fill={PAL.valeria.hair}
            stroke={S_INK}
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <path d="M -16 -24 Q 4 -32, 20 -22" fill="none" stroke={PAL.valeria.hairHi} strokeWidth="2.8" strokeLinecap="round" opacity="0.7" />
        </g>
      );
    }
    // Mateo: gorro de lana burdeos tejido + mechones castaños
    return (
      <g>
        <path d="M -31 -12 L -20 -2 L -12 -12 L 0 -3 L 10 -12 L 24 -4 L 31 -12 Z" fill={PAL.mateo.hair} stroke={S_INK} strokeWidth="2.8" strokeLinejoin="round" />
        <path d="M -33 -14 C -30 -48, 30 -48, 33 -14 Z" fill={PAL.mateo.beanie} stroke={S_INK} strokeWidth="3.5" />
        <rect x="-35" y="-20" width="70" height="12" rx="5" fill={PAL.mateo.beanieFold} stroke={S_INK} strokeWidth="3.2" />
        <circle cx="0" cy="-45" r="7" fill={PAL.mateo.beanie} stroke={S_INK} strokeWidth="3" />
      </g>
    );
  };

  return (
    <g transform={`translate(${x.toFixed(1)} ${(y + walkBob).toFixed(1)}) scale(${facing * scale} ${scale})`}>
      {!noFloorShadow ? <ellipse cx="0" cy="4" rx="40" ry="11" fill="#05070C" opacity="0.52" /> : null}

      {/* Piernas con pivote real en cadera */}
      <g transform={`translate(-12 -46) rotate(${legL.toFixed(1)})`}>
        <rect x="-9" y="0" width="18" height="32" rx="6" fill={PAL[role].pants} stroke={S_INK} strokeWidth="3.4" />
        <path d="M -11 28 L 13 28 L 15 44 L -11 44 Z" fill={PAL[role].boot} stroke={S_INK} strokeWidth="3.4" strokeLinejoin="round" />
      </g>
      <g transform={`translate(12 -46) rotate(${legR.toFixed(1)})`}>
        <rect x="-9" y="0" width="18" height="32" rx="6" fill={PAL[role].pants} stroke={S_INK} strokeWidth="3.4" />
        <path d="M -11 28 L 13 28 L 15 44 L -11 44 Z" fill={PAL[role].boot} stroke={S_INK} strokeWidth="3.4" strokeLinejoin="round" />
      </g>

      {/* Brazo trasero (izq) */}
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
          holdPlank ? (
            <g transform={`rotate(${-(defLeftArm.shoulder + defLeftArm.elbow)}) translate(2 4)`}>
              <rect x="-34" y="-8" width="68" height="16" rx="3" fill="#B47A44" stroke={S_INK} strokeWidth="3" />
              <line x1="-24" y1="0" x2="22" y2="0" stroke="#7A4F28" strokeWidth="2" />
            </g>
          ) : null
        }
      />

      {/* Torso único por personaje */}
      <g transform={`translate(0 ${(-46 + breathe).toFixed(1)}) rotate(${lean.toFixed(1)})`}>
        {role === 'mateo' ? (
          <g>
            <path d="M -27 -66 L 27 -66 L 34 6 L -34 6 Z" fill={PAL.mateo.coat} stroke={S_INK} strokeWidth="3.8" strokeLinejoin="round" />
            <path d="M -27 -66 L -12 -66 L -16 6 L -34 6 Z" fill={PAL.mateo.coatShadow} />
            <polygon points="-13,-66 13,-66 0,-40" fill={PAL.mateo.sweater} stroke={S_INK} strokeWidth="2.8" />
            <circle cx="0" cy="-26" r="3" fill="#D99B26" stroke={S_INK} strokeWidth="1.6" />
            <circle cx="0" cy="-10" r="3" fill="#D99B26" stroke={S_INK} strokeWidth="1.6" />
          </g>
        ) : role === 'gabriel' ? (
          <g>
            <path d="M -30 -66 L 30 -66 L 35 6 L -35 6 Z" fill={PAL.gabriel.shirt} stroke={S_INK} strokeWidth="3.8" strokeLinejoin="round" />
            {/* Delantal de cuero de carpintero naval */}
            <path d="M -22 -48 L 22 -48 L 29 10 L -29 10 Z" fill={PAL.gabriel.apron} stroke={S_INK} strokeWidth="3.5" strokeLinejoin="round" />
            <path d="M -22 -48 L -10 -48 L -14 10 L -29 10 Z" fill={PAL.gabriel.apronShadow} />
            <rect x="-15" y="-22" width="30" height="16" rx="3" fill={PAL.gabriel.apronShadow} stroke={S_INK} strokeWidth="2.4" />
            <line x1="-16" y1="-66" x2="-16" y2="-48" stroke="#4A2B17" strokeWidth="5" />
            <line x1="16" y1="-66" x2="16" y2="-48" stroke="#4A2B17" strokeWidth="5" />
          </g>
        ) : (
          <g>
            {/* Valeria: abrigo verde oliva + bufanda roja de invierno */}
            <path d="M -26 -64 L 26 -64 L 34 10 L -34 10 Z" fill={PAL.valeria.coat} stroke={S_INK} strokeWidth="3.8" strokeLinejoin="round" />
            <path d="M -26 -64 L -12 -64 L -16 10 L -34 10 Z" fill={PAL.valeria.coatShadow} />
            <rect x="-22" y="-69" width="44" height="13" rx="6" fill={PAL.valeria.scarf} stroke={S_INK} strokeWidth="3" />
            <path d="M 5 -57 L 18 -57 L 20 -26 L 7 -26 Z" fill={PAL.valeria.scarf} stroke={S_INK} strokeWidth="3" strokeLinejoin="round" />
            <line x1="9" y1="-44" x2="18" y2="-44" stroke={PAL.valeria.scarfShadow} strokeWidth="2.2" />
          </g>
        )}

        {/* Cabeza expresiva compacta */}
        <g transform={`translate(0 -98) rotate(${headTilt.toFixed(1)})`}>
          {/* Cabello trasero de Valeria */}
          {role === 'valeria' ? (
            <ellipse cx="0" cy="4" rx="38" ry="30" fill={PAL.valeria.hair} stroke={S_INK} strokeWidth="3.4" />
          ) : null}

          <ellipse cx="-32" cy="4" rx="6.2" ry="8.5" fill={skinShadow} stroke={S_INK} strokeWidth="3.2" />
          <ellipse cx="32" cy="4" rx="6.2" ry="8.5" fill={skin} stroke={S_INK} strokeWidth="3.2" />

          <ellipse cx="0" cy="0" rx="32" ry="31" fill={skin} stroke={S_INK} strokeWidth="3.8" />
          <path d="M -12 -29 A 32 31 0 0 0 -12 29 C -22 18, -22 -18, -12 -29 Z" fill={skinShadow} opacity="0.72" />

          {/* Barba blanca espesa de Don Gabriel */}
          {role === 'gabriel' ? (
            <path d="M -29 8 C -28 36, 28 36, 29 8 C 18 18, -18 18, -29 8 Z" fill={PAL.gabriel.beard} stroke={S_INK} strokeWidth="3.2" />
          ) : null}

          {/* Ojos tipo Rick y Morty con pupilas estrella */}
          <g transform={`translate(0 -4) scale(1 ${blink})`}>
            <g transform={`translate(-11 0) scale(${eyeScale})`}>
              <circle cx="0" cy="0" r="10.2" fill="#FAF6EE" stroke={S_INK} strokeWidth="3.1" />
              <ScribblePupil cx={pX} cy={pY} r={3.1} />
              {lidY > -11 ? <path d={`M -10.5 ${lidY} L 10.5 ${lidY} L 10.5 -11 L -10.5 -11 Z`} fill={skin} stroke={S_INK} strokeWidth="2.4" /> : null}
            </g>
            <g transform={`translate(11 0) scale(${eyeScale})`}>
              <circle cx="0" cy="0" r="10.2" fill="#FAF6EE" stroke={S_INK} strokeWidth="3.1" />
              <ScribblePupil cx={pX} cy={pY} r={3.1} />
              {lidY > -11 ? <path d={`M -10.5 ${lidY} L 10.5 ${lidY} L 10.5 -11 L -10.5 -11 Z`} fill={skin} stroke={S_INK} strokeWidth="2.4" /> : null}
            </g>
          </g>

          {/* Cejas expresivas */}
          <path
            d={
              expression === 'wonder'
                ? 'M -20 -19 Q -11 -25, -3 -19'
                : expression === 'frustrated'
                ? 'M -20 -17 L -4 -12'
                : 'M -20 -16 Q -11 -19, -3 -16'
            }
            fill="none"
            stroke={role === 'gabriel' ? PAL.gabriel.hair : S_INK}
            strokeWidth={role === 'gabriel' ? '4.5' : '3.3'}
            strokeLinecap="round"
          />
          <path
            d={
              expression === 'wonder'
                ? 'M 3 -19 Q 11 -25, 20 -19'
                : expression === 'frustrated'
                ? 'M 4 -12 L 20 -17'
                : 'M 3 -16 Q 11 -19, 20 -16'
            }
            fill="none"
            stroke={role === 'gabriel' ? PAL.gabriel.hair : S_INK}
            strokeWidth={role === 'gabriel' ? '4.5' : '3.3'}
            strokeLinecap="round"
          />

          {renderNose()}
          {renderMouth()}
          {renderHairAndHat()}
        </g>

        {/* Brazo delantero (der) con contrarrotación de gravedad en props */}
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
            holdNotebook ? (
              <g transform={`rotate(${-(defRightArm.shoulder + defRightArm.elbow)})`}>
                <ResolutionBookProp x={12} y={-4} scale={0.78} rotation={-8} />
              </g>
            ) : holdMallet ? (
              <g transform={`rotate(${-(defRightArm.shoulder + defRightArm.elbow)})`}>
                <MalletProp x={8} y={-8} scale={0.95} rotation={-18} />
              </g>
            ) : holdSparkler ? (
              <g transform={`rotate(${-(defRightArm.shoulder + defRightArm.elbow)})`}>
                <SparklerProp x={4} y={-14} scale={1.05} frame={frame} />
              </g>
            ) : holdLantern ? (
              <g transform={`rotate(${-(defRightArm.shoulder + defRightArm.elbow)})`}>
                <HarborLanternProp x={2} y={6} scale={0.85} frame={frame} />
              </g>
            ) : null
          }
        />
      </g>
    </g>
  );
};

/** Preview visual oficial de los 3 personajes del Especial de Año Nuevo (pm06 — El Barco de Medianoche) */
export const ShipCharacterPreview: React.FC = () => {
  const frame = useCurrentFrame();
  const uid = useId().replace(/:/g, '');
  const roughId = `sp-${uid}`;

  return (
    <AbsoluteFill style={{ backgroundColor: '#060B16', overflow: 'hidden' }}>
      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ display: 'block' }}>
        <defs>
          <filter id={roughId} x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence type="fractalNoise" baseFrequency="0.048" numOctaves="3" seed={11} result="n" />
            <feDisplacementMap in="SourceGraphic" in2="n" scale="2.1" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>

        {/* Cielo nocturno del puerto de Año Nuevo con fuegos artificiales dorados suaves */}
        <rect x="0" y="0" width="1920" height="650" fill="#070E1E" />
        {Array.from({ length: 28 }, (_, i) => (
          <circle key={i} cx={(i * 73 + 45) % 1880} cy={(i * 47 + 30) % 340} r={i % 3 === 0 ? 2.4 : 1.5} fill="#E2E8F0" opacity="0.55" />
        ))}
        {/* Fuegos artificiales dorados lejanos */}
        {[
          { cx: 360, cy: 255, r: 95, col: '#FBBF24' },
          { cx: 1560, cy: 235, r: 110, col: '#FDE68A' },
          { cx: 960, cy: 280, r: 78, col: '#FB923C' },
        ].map((fw, fi) => (
          <g key={fi} transform={`translate(${fw.cx} ${fw.cy})`} opacity="0.72">
            <circle cx="0" cy="0" r={fw.r * 1.1} fill={fw.col} opacity="0.09" />
            {Array.from({ length: 12 }, (_, k) => {
              const a = (k * Math.PI * 2) / 12;
              return (
                <g key={k}>
                  <line
                    x1={(Math.cos(a) * 18).toFixed(1)}
                    y1={(Math.sin(a) * 18).toFixed(1)}
                    x2={(Math.cos(a) * fw.r).toFixed(1)}
                    y2={(Math.sin(a) * fw.r).toFixed(1)}
                    stroke={fw.col}
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    strokeDasharray="10 8"
                  />
                  <circle cx={(Math.cos(a) * fw.r).toFixed(1)} cy={(Math.sin(a) * fw.r).toFixed(1)} r="3.5" fill="#FFFFFF" />
                </g>
              );
            })}
          </g>
        ))}

        {/* Mar nocturno con reflejos dorados */}
        <rect x="0" y="610" width="1920" height="230" fill="#0B182E" />
        {[360, 960, 1560].map((rx, i) => (
          <ellipse key={i} cx={rx} cy="685" rx="140" ry="14" fill="#F59E0B" opacity="0.16" />
        ))}

        {/* Casco del velero clásico de madera en el fondo del muelle */}
        <g transform="translate(960 610)">
          <line x1="0" y1="-280" x2="0" y2="10" stroke="#7A4F28" strokeWidth="12" />
          <path d="M 8 -260 Q 130 -150, 10 -45 Z" fill="#FAF3E0" opacity="0.18" stroke="#D99B26" strokeWidth="3" />
          <path d="M -210 -20 L 210 -20 L 165 55 L -165 55 Z" fill="#5A3620" stroke={S_INK} strokeWidth="5" />
          <line x1="-195" y1="8" x2="195" y2="8" stroke="#D99B26" strokeWidth="4" />
        </g>

        {/* Muelle de tablones de madera */}
        <rect x="0" y="775" width="1920" height="305" fill="#231713" stroke={S_INK} strokeWidth="6" />
        {[830, 895, 965].map((ly, i) => (
          <line key={i} x1="0" y1={ly} x2="1920" y2={ly} stroke="#110B09" strokeWidth="3.5" opacity="0.7" />
        ))}

        {/* Encabezado */}
        <text x="960" y="84" textAnchor="middle" fontFamily={FONTS.serifDisplay} fontSize="54" fontWeight="800" fill="#FAF6EE">
          El Barco de Medianoche — Especial Año Nuevo (Brrumario)
        </text>
        <text x="960" y="130" textAnchor="middle" fontFamily={FONTS.subtitle} fontSize="26" fontWeight="600" fill="#FDE68A" letterSpacing="0.08em">
          LA PARADOJA DEL BARCO DE TESEO EN AÑO NUEVO · 3 PERSONAJES ÚNICOS EN SVG PURO
        </text>

        <g filter={`url(#${roughId})`}>
          <ShipCharacter role="mateo" x={450} y={880} scale={2.12} facing={1} expression="anxious" frame={frame} holdNotebook holdPlank />
          <ShipCharacter role="gabriel" x={960} y={880} scale={2.15} facing={1} expression="wise" frame={frame} holdMallet />
          <ShipCharacter role="valeria" x={1470} y={880} scale={2.12} facing={-1} expression="warm" frame={frame} holdSparkler />
        </g>

        {[
          { x: 450, name: 'MATEO', desc: 'Quiere empezar de cero a las 00:00' },
          { x: 960, name: 'DON GABRIEL', desc: 'Carpintero naval · El secreto de Teseo' },
          { x: 1470, name: 'VALERIA', desc: 'Celebra el camino, no solo el destino' },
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
