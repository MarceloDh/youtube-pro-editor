import React, { useId } from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { FONTS } from '../fonts';
import { H_INK, HotelLobbyBackdrop } from './HotelBackdrops';

export type HotelRole = 'julian' | 'concierge' | 'elena' | 'guest_coat';
export type HotelExpression = 'tired' | 'curious' | 'greedy' | 'anxious' | 'empty' | 'peaceful' | 'sly' | 'smile';

export interface HotelArmPose {
  /** Ángulo del hombro en grados (0 = colgando abajo, negativo = hacia adelante/arriba) */
  shoulder: number;
  /** Ángulo del codo en grados (negativo = dobla hacia arriba/adelante) */
  elbow: number;
}

export interface HotelCharacterProps {
  role: HotelRole;
  x?: number;
  y?: number;
  scale?: number;
  facing?: 1 | -1;
  expression?: HotelExpression;
  frame?: number;
  lean?: number;
  headTilt?: number;
  lookX?: number;
  lookY?: number;
  walkPhase?: number;
  holdMasterKey?: boolean;
  holdSatchel?: boolean;
  holdRoomKey?: boolean;
  leftArm?: HotelArmPose;
  rightArm?: HotelArmPose;
  noFloorShadow?: boolean;
  blinkOffset?: number;
}

const PAL = {
  julian: {
    skin: '#EDD5C0',
    skinShadow: '#BA9378',
    bag: '#755751',
    hair: '#1B181C',
    hairHi: '#342E38',
    coat: '#233142',
    coatShadow: '#141D28',
    collar: '#32455C',
    shirt: '#EDE4D3',
    scarf: '#8B4527',
    pants: '#171A22',
    boot: '#2B1D16',
  },
  concierge: {
    skin: '#E4CCB8',
    skinShadow: '#B3937D',
    bag: '#6F5450',
    hair: '#22242C',
    coat: '#6B1C2A',
    coatShadow: '#420F18',
    trim: '#D99B26',
    glove: '#FAF6EE',
    pants: '#18141A',
    boot: '#141115',
  },
  elena: {
    skin: '#F1D9C6',
    skinShadow: '#C79E84',
    hair: '#42251C',
    hairHi: '#693B2C',
    shawl: '#2F6562',
    shawlShadow: '#1D413F',
    coat: '#D9C7AD',
    coatShadow: '#AA967B',
    pants: '#28242B',
    boot: '#3D271E',
  },
  guest_coat: {
    skin: '#DFC1A9',
    skinShadow: '#AC886D',
    hair: '#5A5E68',
    coat: '#3C3642',
    coatShadow: '#231F28',
    hat: '#1E2029',
    scarf: '#9A6B2F',
    pants: '#191B22',
    boot: '#241C18',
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
    fill={H_INK}
  />
);

/** Llave Maestra Dorada Art-Deco con borla carmesí */
export const OrnateMasterKey: React.FC<{
  x?: number;
  y?: number;
  scale?: number;
  rotation?: number;
  frame?: number;
}> = ({ x = 0, y = 0, scale = 1, rotation = 0, frame = 0 }) => {
  const glint = 0.88 + Math.sin(frame * 0.24) * 0.12;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotation}) scale(${scale})`}>
      <circle cx="0" cy="-16" r={(28 * glint).toFixed(1)} fill="#F59E0B" opacity="0.22" />
      {/* Borla carmesí colgando */}
      <path d="M 0 -28 Q -10 -38, -14 -24" fill="none" stroke="#991B1B" strokeWidth="2.4" />
      <path d="M -14 -24 L -19 -8 L -9 -8 Z" fill="#991B1B" stroke={H_INK} strokeWidth="2" />
      {/* Cabeza ornamentada de la llave */}
      <circle cx="0" cy="-16" r="11" fill="#FBBF24" stroke={H_INK} strokeWidth="2.8" />
      <circle cx="0" cy="-16" r="4.8" fill="#181211" stroke={H_INK} strokeWidth="2" />
      {/* Cuerpo y dientes Art-Deco */}
      <rect x="-3" y="-6" width="6" height="32" rx="2" fill="#F59E0B" stroke={H_INK} strokeWidth="2.5" />
      <path d="M 3 12 L 13 12 L 13 16 L 8 16 L 8 20 L 14 20 L 14 24 L 3 24 Z" fill="#FBBF24" stroke={H_INK} strokeWidth="2.3" />
    </g>
  );
};

/**
 * MANO Y ANTEBRAZO ANATÓMICOS ORGÁNICOS (CERO rectángulos cuadrados ni brazos flotantes)
 * Para planos macro: llave maestra, perilla de puerta, botón del ascensor.
 */
export const AnatomicalHandArm: React.FC<{
  x: number;
  y: number;
  rotation?: number;
  scale?: number;
  sleeve?: string;
  sleeveShadow?: string;
  cuff?: string;
  skin?: string;
  skinShadow?: string;
  flipX?: boolean;
  pose?: 'hold_key' | 'reach' | 'open_palm';
}> = ({
  x,
  y,
  rotation = 0,
  scale = 1,
  sleeve = '#233142',
  sleeveShadow = '#141D28',
  cuff = '#EDE4D3',
  skin = '#EDD5C0',
  skinShadow = '#BA9378',
  flipX = false,
  pose = 'hold_key',
}) => (
  <g transform={`translate(${x} ${y}) scale(${flipX ? -scale : scale} ${scale}) rotate(${rotation})`}>
    {/* Manga orgánica cónica (sale naturalmente desde fuera del encuadre, estrechándose hacia la muñeca) */}
    <path
      d="M -640 -92 C -460 -86, -240 -58, -76 -36 L -74 36 C -240 62, -460 98, -640 112 Z"
      fill={sleeve}
      stroke={H_INK}
      strokeWidth="5"
      strokeLinejoin="round"
    />
    {/* Cel-shading inferior orgánico de la manga */}
    <path
      d="M -640 24 C -460 28, -240 22, -74 12 L -74 36 C -240 62, -460 98, -640 112 Z"
      fill={sleeveShadow}
    />
    {/* Pliegue natural de la tela cerca del codo */}
    <path d="M -290 -18 Q -250 4, -278 28" fill="none" stroke={H_INK} strokeWidth="3.5" opacity="0.55" strokeLinecap="round" />

    {/* Puño curvo de camisa / botón de latón */}
    <path
      d="M -82 -34 C -68 -34, -52 -32, -44 -29 L -42 29 C -52 32, -68 34, -82 34 Z"
      fill={cuff}
      stroke={H_INK}
      strokeWidth="4.2"
    />
    <circle cx="-62" cy="14" r="5" fill="#D99B26" stroke={H_INK} strokeWidth="2.2" />

    {/* Palma y dedos articulados curvos */}
    {pose === 'hold_key' ? (
      <g>
        {/* Palma base */}
        <path
          d="M -44 -24 C -14 -34, 24 -30, 48 -14 C 58 -6, 56 16, 42 28 C 20 38, -16 34, -44 26 Z"
          fill={skin}
          stroke={H_INK}
          strokeWidth="4.5"
          strokeLinejoin="round"
        />
        {/* Sombra palmar */}
        <path d="M -42 8 C -10 18, 22 18, 42 12 C 36 26, 12 34, -42 26 Z" fill={skinShadow} opacity="0.72" />
        {/* Dedos curvos cerrándose suavemente */}
        <path d="M 28 -16 C 56 -22, 74 -12, 68 2 C 62 12, 38 10, 22 4" fill={skin} stroke={H_INK} strokeWidth="4" strokeLinecap="round" />
        <path d="M 26 2 C 52 0, 66 10, 58 22 C 50 30, 30 26, 16 20" fill={skin} stroke={H_INK} strokeWidth="4" strokeLinecap="round" />
        {/* Pulgar superior orgánico */}
        <path
          d="M -10 -24 C 12 -44, 42 -42, 54 -26 C 60 -18, 48 -8, 32 -12 C 18 -15, 6 -14, -4 -12"
          fill={skin}
          stroke={H_INK}
          strokeWidth="4.2"
          strokeLinecap="round"
        />
      </g>
    ) : (
      <g>
        {/* Mano extendida con 4 dedos suaves + pulgar */}
        <path
          d="M -44 -24 C -12 -32, 22 -30, 44 -24 L 88 -22 C 102 -20, 102 -6, 86 -6 L 98 -2 C 112 0, 112 14, 94 14 L 84 18 C 96 22, 92 34, 74 32 L 54 30 C 32 38, -10 34, -44 26 Z"
          fill={skin}
          stroke={H_INK}
          strokeWidth="4.5"
          strokeLinejoin="round"
        />
        <path d="M -8 -24 C 12 -46, 40 -48, 52 -32 C 56 -24, 42 -16, 26 -20" fill={skin} stroke={H_INK} strokeWidth="4.2" strokeLinecap="round" />
        {/* Separación sutil entre dedos */}
        <line x1="46" y1="-6" x2="86" y2="-6" stroke={H_INK} strokeWidth="3" strokeLinecap="round" />
        <line x1="48" y1="12" x2="84" y2="14" stroke={H_INK} strokeWidth="3" strokeLinecap="round" />
      </g>
    )}
  </g>
);

/**
 * Brazo articulado SIN DESCONEXIONES (cápsulas orgánicas con articulación continua en hombro y codo).
 * Resuelve de raíz el bug de brazos que se despegan en rotaciones pronunciadas.
 */
const ConnectedArticulatedArm: React.FC<{
  anchorX: number;
  anchorY: number;
  pose: HotelArmPose;
  sleeveFill: string;
  handFill: string;
  cuffFill?: string;
  children?: React.ReactNode;
}> = ({ anchorX, anchorY, pose, sleeveFill, handFill, cuffFill = '#EDE4D3', children }) => (
  <g transform={`translate(${anchorX.toFixed(1)} ${anchorY.toFixed(1)}) rotate(${pose.shoulder.toFixed(1)})`}>
    {/* Articulación de hombro redondeada anclada DENTRO del torso */}
    <circle cx="0" cy="0" r="9.5" fill={sleeveFill} stroke={H_INK} strokeWidth="3" />
    {/* Brazo superior orgánico */}
    <path
      d="M -8.5 0 C -9.5 14, -8 24, -7.2 31 C -4 36, 4 36, 7.2 31 C 8 24, 9.5 14, 8.5 0 Z"
      fill={sleeveFill}
      stroke={H_INK}
      strokeWidth="3.2"
      strokeLinejoin="round"
    />
    {/* Pivote de codo solapado en (0, 30) — nunca deja huecos */}
    <g transform={`translate(0 29) rotate(${pose.elbow.toFixed(1)})`}>
      <circle cx="0" cy="0" r="7.5" fill={sleeveFill} />
      <path
        d="M -7 0 C -7.2 12, -6.2 21, -5.8 27 L 5.8 27 C 6.2 21, 7.2 12, 7 0 Z"
        fill={sleeveFill}
        stroke={H_INK}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {/* Puño limpio */}
      <rect x="-6.2" y="24" width="12.4" height="5" rx="2" fill={cuffFill} stroke={H_INK} strokeWidth="2.2" />
      {/* Mano orgánica con pulgar */}
      <circle cx="0" cy="33" r="7.2" fill={handFill} stroke={H_INK} strokeWidth="2.8" />
      <circle cx="6.2" cy="31" r="3" fill={handFill} stroke={H_INK} strokeWidth="2.2" />
      {children}
    </g>
  </g>
);

/** Personaje rig completo de pm04 (4 personajes de alta calidad — CERO siluetas rápidas) */
export const HotelCharacter: React.FC<HotelCharacterProps> = ({
  role,
  x = 0,
  y = 0,
  scale = 1,
  facing = 1,
  expression = 'tired',
  frame = 0,
  lean = 0,
  headTilt = 0,
  lookX = 0,
  lookY = 0,
  walkPhase,
  holdMasterKey = false,
  holdSatchel = false,
  holdRoomKey = false,
  leftArm = { shoulder: 10, elbow: -12 },
  rightArm = { shoulder: -18, elbow: -20 },
  noFloorShadow = false,
  blinkOffset = 0,
}) => {
  const breathe = Math.sin(frame * 0.09 + blinkOffset) * 2.0;
  const isWalking = typeof walkPhase === 'number';
  const stepL = isWalking ? Math.sin(walkPhase!) * 15 : 0;
  const stepR = isWalking ? Math.sin(walkPhase! + Math.PI) * 15 : 0;
  const bob = isWalking ? Math.abs(Math.sin(walkPhase!)) * -3.8 : 0;

  const blinkCycle = (frame + Math.round(blinkOffset * 37)) % 118;
  const isBlinking = blinkCycle >= 113 && blinkCycle <= 116;

  const pX = Math.max(-4, Math.min(4, lookX * 3.8));
  const pY = Math.max(-3, Math.min(3, lookY * 2.8));

  const bodyW = role === 'guest_coat' ? 1.08 : role === 'elena' ? 0.92 : role === 'concierge' ? 0.96 : 1.0;
  const headY = role === 'concierge' ? -144 : role === 'elena' ? -136 : -140;
  const torsoTop = -108;

  const coat =
    role === 'julian'
      ? PAL.julian.coat
      : role === 'concierge'
        ? PAL.concierge.coat
        : role === 'elena'
          ? PAL.elena.coat
          : PAL.guest_coat.coat;
  const coatShadow =
    role === 'julian'
      ? PAL.julian.coatShadow
      : role === 'concierge'
        ? PAL.concierge.coatShadow
        : role === 'elena'
          ? PAL.elena.coatShadow
          : PAL.guest_coat.coatShadow;
  const skin =
    role === 'julian'
      ? PAL.julian.skin
      : role === 'concierge'
        ? PAL.concierge.skin
        : role === 'elena'
          ? PAL.elena.skin
          : PAL.guest_coat.skin;
  const skinShadow =
    role === 'julian'
      ? PAL.julian.skinShadow
      : role === 'concierge'
        ? PAL.concierge.skinShadow
        : role === 'elena'
          ? PAL.elena.skinShadow
          : PAL.guest_coat.skinShadow;
  const handFill = role === 'concierge' ? PAL.concierge.glove : skin;
  const backHandFill = role === 'concierge' ? '#DDD5C5' : skinShadow;
  const pants =
    role === 'julian'
      ? PAL.julian.pants
      : role === 'concierge'
        ? PAL.concierge.pants
        : role === 'elena'
          ? PAL.elena.pants
          : PAL.guest_coat.pants;
  const boot =
    role === 'julian'
      ? PAL.julian.boot
      : role === 'concierge'
        ? PAL.concierge.boot
        : role === 'elena'
          ? PAL.elena.boot
          : PAL.guest_coat.boot;

  const isTired = expression === 'tired' || expression === 'empty' || expression === 'anxious';
  const counterArmRot = -(rightArm.shoulder + rightArm.elbow);

  const renderFace = () => {
    const eyeL = -11;
    const eyeR = 12;
    const eyeY = -4;
    const eyeRadius = role === 'concierge' ? 11.4 : 12.2;

    return (
      <g>
        {/* Ojeras expresivas */}
        {isTired ? (
          <g stroke={PAL.julian.bag} strokeWidth="2.4" fill="none" strokeLinecap="round" opacity="0.82">
            <path d={`M ${eyeL - 8} ${eyeY + 13} Q ${eyeL} ${eyeY + 17}, ${eyeL + 8} ${eyeY + 13}`} />
            <path d={`M ${eyeR - 8} ${eyeY + 13} Q ${eyeR} ${eyeY + 17}, ${eyeR + 8} ${eyeY + 13}`} />
          </g>
        ) : null}

        {/* Ojos grandes Rick & Morty con pupilas estrelladas */}
        {[eyeL, eyeR].map((ex, i) => (
          <g key={i}>
            <ellipse
              cx={ex}
              cy={eyeY}
              rx={eyeRadius}
              ry={isBlinking ? 1.8 : eyeRadius}
              fill="#F8F7F2"
              stroke={H_INK}
              strokeWidth="3"
            />
            {!isBlinking ? <ScribblePupil cx={ex + pX} cy={eyeY + pY} r={expression === 'greedy' ? 3.8 : 3.1} /> : null}
            {!isBlinking && (isTired || expression === 'sly') ? (
              <path
                d={`M ${ex - eyeRadius} ${eyeY - 3.5} Q ${ex} ${eyeY - (expression === 'sly' ? 0.5 : 3)}, ${ex + eyeRadius} ${eyeY - 3.5} L ${ex + eyeRadius} ${eyeY - eyeRadius - 2} L ${ex - eyeRadius} ${eyeY - eyeRadius - 2} Z`}
                fill={skinShadow}
                stroke={H_INK}
                strokeWidth="2.3"
              />
            ) : null}
          </g>
        ))}

        {/* Cejas */}
        {expression === 'sly' ? (
          <g stroke={H_INK} strokeWidth="3.4" strokeLinecap="round">
            <path d={`M ${eyeL - 9} ${eyeY - 14} Q ${eyeL} ${eyeY - 20}, ${eyeL + 9} ${eyeY - 13}`} fill="none" />
            <path d={`M ${eyeR - 9} ${eyeY - 13} Q ${eyeR} ${eyeY - 22}, ${eyeR + 10} ${eyeY - 15}`} fill="none" />
          </g>
        ) : expression === 'anxious' || expression === 'tired' ? (
          <g stroke={H_INK} strokeWidth="3" strokeLinecap="round">
            <path d={`M ${eyeL - 10} ${eyeY - 12} Q ${eyeL} ${eyeY - 18}, ${eyeL + 8} ${eyeY - 16}`} fill="none" />
            <path d={`M ${eyeR - 8} ${eyeY - 16} Q ${eyeR} ${eyeY - 18}, ${eyeR + 10} ${eyeY - 12}`} fill="none" />
          </g>
        ) : (
          <g stroke={H_INK} strokeWidth="3" strokeLinecap="round">
            <path d={`M ${eyeL - 9} ${eyeY - 15} Q ${eyeL} ${eyeY - 19}, ${eyeL + 8} ${eyeY - 15}`} fill="none" />
            <path d={`M ${eyeR - 8} ${eyeY - 15} Q ${eyeR} ${eyeY - 19}, ${eyeR + 9} ${eyeY - 15}`} fill="none" />
          </g>
        )}

        {/* Narices 100% únicas por personaje */}
        {role === 'julian' ? (
          <path d="M 1 3 L 7 11 Q 4 14, -1 12" fill={skinShadow} stroke={H_INK} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        ) : role === 'concierge' ? (
          <path d="M 0 1 L 13 13 C 10 17, 2 16, -1 12" fill={skinShadow} stroke={H_INK} strokeWidth="2.9" strokeLinecap="round" />
        ) : role === 'elena' ? (
          <path d="M 1 5 Q 6 9, 1 11.5" fill="none" stroke={H_INK} strokeWidth="2.5" strokeLinecap="round" />
        ) : (
          <path d="M 0 3 C 9 5, 9 13, 0 13" fill={skinShadow} stroke={H_INK} strokeWidth="2.8" strokeLinecap="round" />
        )}

        {/* Bigote fino elegante del Recepcionista */}
        {role === 'concierge' ? (
          <path d="M -15 20 Q -6 15, 1 19 Q 8 15, 17 20" fill="none" stroke={H_INK} strokeWidth="3" strokeLinecap="round" />
        ) : null}

        {/* Boca */}
        {expression === 'sly' ? (
          <path d="M -10 23 Q 3 28, 13 20" fill="none" stroke={H_INK} strokeWidth="2.9" strokeLinecap="round" />
        ) : expression === 'peaceful' || expression === 'smile' ? (
          <path d="M -9 21 Q 1 27, 10 20" fill="none" stroke={H_INK} strokeWidth="2.9" strokeLinecap="round" />
        ) : expression === 'greedy' || expression === 'curious' ? (
          <ellipse cx="1" cy="23" rx="6" ry="4" fill="#3B1414" stroke={H_INK} strokeWidth="2.6" />
        ) : (
          <path d="M -9 24 Q 1 19, 9 24" fill="none" stroke={H_INK} strokeWidth="2.8" strokeLinecap="round" />
        )}
      </g>
    );
  };

  const renderHairAndHeadgear = () => {
    if (role === 'julian') {
      return (
        <g>
          <path
            d="M -36 -14 C -40 -44, -14 -54, 10 -50 C 30 -46, 40 -30, 36 -10 C 26 -22, 12 -26, -4 -24 C -18 -22, -28 -22, -36 -14 Z"
            fill={PAL.julian.hair}
            stroke={H_INK}
            strokeWidth="3.2"
          />
          <path d="M -12 -48 Q -22 -30, -14 -16" fill="none" stroke={PAL.julian.hairHi} strokeWidth="3" strokeLinecap="round" />
          <path d="M 8 -49 Q 18 -34, 12 -20" fill="none" stroke={PAL.julian.hairHi} strokeWidth="2.6" strokeLinecap="round" />
        </g>
      );
    }
    if (role === 'concierge') {
      return (
        <g>
          {/* Pelo engominado lateral + gorro pillbox de botones Art-Deco */}
          <path d="M -35 -12 L -32 4 L -26 -2 L -28 -16 Z" fill={PAL.concierge.hair} stroke={H_INK} strokeWidth="2.4" />
          <path d="M 35 -12 L 32 4 L 26 -2 L 28 -16 Z" fill={PAL.concierge.hair} stroke={H_INK} strokeWidth="2.4" />
          <g transform="translate(2 -36) rotate(-8)">
            <path d="M -26 6 L -22 -24 L 22 -24 L 26 6 Z" fill={PAL.concierge.coat} stroke={H_INK} strokeWidth="3.4" />
            <rect x="-25" y="-2" width="50" height="8" fill={PAL.concierge.trim} stroke={H_INK} strokeWidth="2.4" />
            <line x1="-22" y1="-24" x2="22" y2="-24" stroke={PAL.concierge.trim} strokeWidth="3.5" />
          </g>
        </g>
      );
    }
    if (role === 'elena') {
      return (
        <g>
          <path
            d="M -36 -14 C -38 -42, -12 -52, 10 -48 C 28 -44, 38 -30, 36 -10 C 22 -22, 6 -24, -8 -20 C -22 -16, -28 -20, -36 -14 Z"
            fill={PAL.elena.hair}
            stroke={H_INK}
            strokeWidth="3.2"
          />
          <path d="M -14 -45 Q 2 -34, 18 -38" fill="none" stroke={PAL.elena.hairHi} strokeWidth="2.8" strokeLinecap="round" />
        </g>
      );
    }
    // guest_coat: sombrero fedora elegante de huésped
    return (
      <g>
        <path d="M -32 -22 C -28 -54, 28 -54, 32 -22 Z" fill={PAL.guest_coat.hat} stroke={H_INK} strokeWidth="3.2" />
        <rect x="-31" y="-29" width="62" height="7" fill={PAL.guest_coat.scarf} stroke={H_INK} strokeWidth="2.2" />
        <path d="M -46 -22 Q 0 -17, 46 -22" fill="none" stroke={PAL.guest_coat.hat} strokeWidth="6.5" strokeLinecap="round" />
        <path d="M -46 -22 Q 0 -17, 46 -22" fill="none" stroke={H_INK} strokeWidth="2.8" strokeLinecap="round" />
      </g>
    );
  };

  return (
    <g transform={`translate(${x.toFixed(1)} ${(y + bob).toFixed(1)}) scale(${(scale * facing).toFixed(3)} ${scale.toFixed(3)})`}>
      {!noFloorShadow ? <ellipse cx="0" cy="4" rx={36 * bodyW} ry="10" fill="#05070B" opacity="0.56" /> : null}

      {/* Piernas conectadas */}
      <g transform={`translate(-12 -42) rotate(${stepL.toFixed(1)})`}>
        <rect x="-8" y="0" width="16" height="32" rx="6" fill={pants} stroke={H_INK} strokeWidth="3.2" />
        <path d="M -10 28 L 12 28 C 16 28, 17 42, 12 42 L -11 42 Z" fill={boot} stroke={H_INK} strokeWidth="3.2" />
      </g>
      <g transform={`translate(12 -42) rotate(${stepR.toFixed(1)})`}>
        <rect x="-8" y="0" width="16" height="32" rx="6" fill={pants} stroke={H_INK} strokeWidth="3.2" />
        <path d="M -10 28 L 12 28 C 16 28, 17 42, 12 42 L -11 42 Z" fill={boot} stroke={H_INK} strokeWidth="3.2" />
      </g>

      {/* Torso + Brazos conectados + Cabeza */}
      <g transform={`translate(0 ${breathe.toFixed(1)}) rotate(${lean})`}>
        {/* Brazo trasero conectado dentro del hombro */}
        <ConnectedArticulatedArm
          anchorX={-21 * bodyW}
          anchorY={torsoTop + 14}
          pose={leftArm}
          sleeveFill={coatShadow}
          handFill={backHandFill}
        >
          {holdSatchel ? (
            <g transform={`translate(0 38) rotate(${-(leftArm.shoulder + leftArm.elbow)})`}>
              <rect x="-18" y="0" width="36" height="28" rx="5" fill="#5A3620" stroke={H_INK} strokeWidth="3" />
              <path d="M -18 8 L 18 8" stroke="#D99B26" strokeWidth="2.5" />
            </g>
          ) : null}
        </ConnectedArticulatedArm>

        {/* Abrigo / Uniforme */}
        <path
          d={`M ${-26 * bodyW} ${torsoTop}
              Q 0 ${torsoTop - 8}, ${26 * bodyW} ${torsoTop}
              L ${34 * bodyW} -34
              L ${-34 * bodyW} -34 Z`}
          fill={coat}
          stroke={H_INK}
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        <path
          d={`M ${-26 * bodyW} ${torsoTop} L ${-8 * bodyW} ${torsoTop} L ${-12 * bodyW} -34 L ${-34 * bodyW} -34 Z`}
          fill={coatShadow}
        />

        {/* Detalles de vestuario por personaje */}
        {role === 'julian' ? (
          <g>
            {/* Solapa alta de gabardina + bufanda terracota */}
            <polygon points="-22,-107 -6,-82 -20,-76" fill={PAL.julian.collar} stroke={H_INK} strokeWidth="2.6" />
            <polygon points="22,-107 6,-82 20,-76" fill={PAL.julian.collar} stroke={H_INK} strokeWidth="2.6" />
            <polygon points="-10,-105 10,-105 0,-80" fill={PAL.julian.scarf} stroke={H_INK} strokeWidth="2.4" />
            <line x1="0" y1="-80" x2="0" y2="-36" stroke={H_INK} strokeWidth="2.4" />
            <circle cx="8" cy="-70" r="2.5" fill="#D99B26" />
            <circle cx="8" cy="-54" r="2.5" fill="#D99B26" />
          </g>
        ) : role === 'concierge' ? (
          <g>
            {/* Doble botonadura dorada Art-Deco */}
            <line x1="-10" y1="-96" x2="10" y2="-96" stroke={PAL.concierge.trim} strokeWidth="3" />
            {[-82, -66, -50].map((by) => (
              <g key={by}>
                <circle cx="-10" cy={by} r="3" fill={PAL.concierge.trim} stroke={H_INK} strokeWidth="1.5" />
                <circle cx="10" cy={by} r="3" fill={PAL.concierge.trim} stroke={H_INK} strokeWidth="1.5" />
                <line x1="-7" y1={by} x2="7" y2={by} stroke={PAL.concierge.trim} strokeWidth="1.8" opacity="0.7" />
              </g>
            ))}
          </g>
        ) : role === 'elena' ? (
          <g>
            {/* Chal verde petróleo cálido sobre suéter crema */}
            <path d="M -26 -106 Q 0 -90, 26 -106 L 30 -72 Q 0 -58, -30 -72 Z" fill={PAL.elena.shawl} stroke={H_INK} strokeWidth="3" />
            <path d="M -26 -106 L -8 -96 L -12 -64 L -30 -72 Z" fill={PAL.elena.shawlShadow} />
          </g>
        ) : (
          <g>
            {/* Bufanda ocre + solapas de huésped elegante */}
            <polygon points="-14,-106 14,-106 4,-74 -4,-74" fill={PAL.guest_coat.scarf} stroke={H_INK} strokeWidth="2.6" />
            <line x1="0" y1="-74" x2="0" y2="-36" stroke={H_INK} strokeWidth="2.4" />
          </g>
        )}

        {/* Cabeza */}
        <g transform={`translate(0 ${headY}) rotate(${headTilt})`}>
          {/* Moño bajo detrás de la cabeza para Elena */}
          {role === 'elena' ? (
            <circle cx="-34" cy="12" r="15" fill={PAL.elena.hair} stroke={H_INK} strokeWidth="3.2" />
          ) : null}
          <ellipse cx="-34" cy="4" rx="6.8" ry="9" fill={skinShadow} stroke={H_INK} strokeWidth="3" />
          <ellipse cx="0" cy="0" rx="35" ry={role === 'concierge' ? 37 : 35} fill={skin} stroke={H_INK} strokeWidth="3.5" />
          <path d="M -34 0 A 35 35 0 0 1 -10 -33 L -18 33 A 35 35 0 0 1 -34 0 Z" fill={skinShadow} opacity="0.68" />
          {renderFace()}
          {renderHairAndHeadgear()}
        </g>

        {/* Brazo delantero conectado dentro del hombro (CERO desconexiones!) */}
        <ConnectedArticulatedArm
          anchorX={20 * bodyW}
          anchorY={torsoTop + 14}
          pose={rightArm}
          sleeveFill={coat}
          handFill={handFill}
        >
          {holdMasterKey ? (
            <g transform={`translate(5 36) rotate(${counterArmRot.toFixed(1)})`}>
              <OrnateMasterKey x={0} y={14} scale={1.1} frame={frame} />
            </g>
          ) : null}
          {holdRoomKey ? (
            <g transform={`translate(5 36) rotate(${counterArmRot.toFixed(1)})`}>
              <rect x="-5" y="4" width="10" height="22" rx="4" fill="#991B1B" stroke={H_INK} strokeWidth="2.2" />
              <circle cx="0" cy="2" r="5" fill="#FBBF24" stroke={H_INK} strokeWidth="2" />
            </g>
          ) : null}
        </ConnectedArticulatedArm>
      </g>
    </g>
  );
};

/** Preview 1920x1080 de pm04: 4 personajes de alta calidad + mano anatómica orgánica + lobby Art-Deco */
export const HotelCharacterPreview: React.FC = () => {
  const frame = useCurrentFrame();
  const uid = useId().replace(/:/g, '');
  const roughId = `h-prev-rough-${uid}`;
  const grainId = `h-prev-grain-${uid}`;

  return (
    <AbsoluteFill style={{ backgroundColor: '#0A0D15' }}>
      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ display: 'block' }}>
        <defs>
          <filter id={roughId} x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence type="fractalNoise" baseFrequency="0.052" numOctaves="3" seed={Math.floor(frame / 4)} result="n" />
            <feDisplacementMap in="SourceGraphic" in2="n" scale="2.2" xChannelSelector="R" yChannelSelector="G" />
          </filter>
          <filter id={grainId}>
            <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" stitchTiles="stitch" />
            <feColorMatrix type="saturate" values="0" />
          </filter>
        </defs>

        <HotelLobbyBackdrop frame={frame} warmGlow={0.8} showReceptionDesk={false} />

        {/* Banda superior elegante */}
        <rect x="0" y="0" width="1920" height="162" fill="#080B13" opacity="0.86" />
        <text x="960" y="76" textAnchor="middle" fontFamily={FONTS.serifDisplay} fontSize="50" fontWeight="700" fill="#FAF6EE">
          Brrumario · pm04 El Hotel de las Mil Puertas — Nuevo Diseño Art-Deco
        </text>
        <text x="960" y="122" textAnchor="middle" fontFamily={FONTS.subtitle} fontSize="23" fill="#FDE68A">
          Brazos articulados sin huecos · manos anatómicas orgánicas · 4 personajes completos · arquitectura en perspectiva
        </text>

        <g filter={`url(#${roughId})`}>
          {/* 1. Julián */}
          <HotelCharacter
            role="julian"
            x={260}
            y={848}
            scale={1.85}
            facing={1}
            expression="curious"
            frame={frame}
            holdSatchel
            holdRoomKey
            rightArm={{ shoulder: -56, elbow: -28 }}
          />
          {/* 2. El Recepcionista */}
          <HotelCharacter
            role="concierge"
            x={640}
            y={848}
            scale={1.85}
            facing={1}
            expression="sly"
            frame={frame}
            holdMasterKey
            rightArm={{ shoulder: -64, elbow: -22 }}
          />
          {/* 3. Elena (Piso 1) */}
          <HotelCharacter
            role="elena"
            x={1020}
            y={848}
            scale={1.85}
            facing={-1}
            expression="peaceful"
            frame={frame}
            rightArm={{ shoulder: -34, elbow: -24 }}
          />
          {/* 4. Huésped de fondo detallado (cero siluetas rápidas) */}
          <HotelCharacter
            role="guest_coat"
            x={1360}
            y={848}
            scale={1.85}
            facing={-1}
            expression="tired"
            frame={frame}
            holdSatchel
            rightArm={{ shoulder: -22, elbow: -18 }}
          />

          {/* Recuadro de demostración: Mano anatómica orgánica sosteniendo la Llave Maestra */}
          <g transform="translate(1520 270)">
            <clipPath id="hand-demo-clip">
              <rect x="0" y="0" width="350" height="310" rx="18" />
            </clipPath>
            <rect x="0" y="0" width="350" height="310" rx="18" fill="#0F1522" stroke="#D99B26" strokeWidth="4" />
            <g clipPath="url(#hand-demo-clip)">
              <AnatomicalHandArm x={175} y={180} rotation={-12} scale={0.78} pose="hold_key" />
              <OrnateMasterKey x={252} y={155} scale={2.4} rotation={24} frame={frame} />
            </g>
            <text x="175" y="346" textAnchor="middle" fontFamily={FONTS.subtitle} fontSize="20" fontWeight="700" fill="#FDE68A">
              Macro mano orgánica (0 bloques)
            </text>
          </g>
        </g>

        {/* Etiquetas limpias */}
        {[
          { x: 260, t: 'Julián', s: 'Gabardina · brazos unidos' },
          { x: 640, t: 'El Recepcionista', s: 'Terciopelo · llave maestra' },
          { x: 1020, t: 'Elena (Piso 1)', s: 'Chal petróleo · paz real' },
          { x: 1360, t: 'Huésped secundario', s: 'Dibujo completo (0 blobs)' },
        ].map((l, i) => (
          <g key={i} transform={`translate(${l.x} 930)`}>
            <text x="0" y="0" textAnchor="middle" fontFamily={FONTS.serifDisplay} fontSize="30" fontWeight="700" fill="#FEF3C7">
              {l.t}
            </text>
            <text x="0" y="32" textAnchor="middle" fontFamily={FONTS.subtitle} fontSize="18" fill="#CBD5E1">
              {l.s}
            </text>
          </g>
        ))}

        <rect x="0" y="0" width="1920" height="1080" filter={`url(#${grainId})`} opacity="0.055" />
      </svg>
    </AbsoluteFill>
  );
};
