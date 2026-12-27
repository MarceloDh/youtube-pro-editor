import React, { useId } from 'react';

export type StudioRole = 'young' | 'elder';
export type StudioExpression =
  | 'tired'
  | 'curious'
  | 'serene'
  | 'strain'
  | 'relieved'
  | 'smile';

export interface ArmPose {
  /** Ángulo del brazo superior en grados (0 = hacia abajo, -90 = al frente horizontal si mira derecha) */
  shoulder: number;
  /** Flexión del codo en grados relativo al brazo superior (negativo = dobla hacia arriba/adelante) */
  elbow: number;
  /** Rotación de la muñeca en grados */
  wrist?: number;
  /** Cierre de dedos (0 = abierta, 1 = agarrando) */
  grip?: number;
}

export interface StudioCharacterProps {
  role: StudioRole;
  x?: number;
  y?: number;
  scale?: number;
  facing?: 1 | -1;
  expression?: StudioExpression;
  frame: number;
  /** Inclinación del torso en grados (positivo = hacia adelante) */
  lean?: number;
  /** Inclinación extra de la cabeza en grados */
  headTilt?: number;
  /** Desplazamiento de la mirada (-1..1) */
  lookX?: number;
  lookY?: number;
  /** Fase de caminata en radianes; si es undefined está de pie/sentado */
  walkPhase?: number;
  /** true si está sentado (oculta/dobla piernas en ángulo) */
  seated?: boolean;
  /** Vibración muscular física (0..1) en brazos/hombros */
  strainShake?: number;
  /** Gotas de sudor animadas (0..1) */
  sweatAmount?: number;
  /** Pose del brazo trasero (izquierdo anatómico si mira derecha) */
  leftArm?: ArmPose;
  /** Pose del brazo delantero (derecho anatómico si mira derecha) */
  rightArm?: ArmPose;
  /** Contenido opcional anclado a la mano delantera (ej. StudioWaterBottle) */
  handProp?: React.ReactNode;
  /** Ocultar piernas (útil detrás de un mostrador o escritorio) */
  hideLegs?: boolean;
  /** Omitir sombra de piso (ej. planos cerrados o detrás de muebles) */
  noFloorShadow?: boolean;
  /** Semilla distinta para parpadeo */
  blinkOffset?: number;
}

export const INK = '#18181B';
const INK_SOFT = '#27272A';

// Paletas cel-shading planas de 2 tonos (cero degradados)
const PALETTE = {
  young: {
    skin: '#F3D2B3',
    skinShadow: '#DCA982',
    skinLine: '#9A6340',
    hair: '#262120',
    hairShadow: '#151211',
    hairHi: '#423936',
    shirt: '#ECE5D8',
    shirtShadow: '#CFC3B0',
    coat: '#2F4858',
    coatShadow: '#1F313D',
    coatHi: '#436275',
    pants: '#2A2C30',
    pantsShadow: '#1A1C1F',
    shoe: '#3D352E',
    shoeSole: '#D6CFC4',
    blush: '#E8A592',
  },
  elder: {
    skin: '#EBC3A0',
    skinShadow: '#D09B72',
    skinLine: '#8B5A3C',
    hair: '#DFDDD7',
    hairShadow: '#B9B5AC',
    hairHi: '#F7F5F0',
    shirt: '#F0E6D2',
    shirtShadow: '#D4C5A9',
    apron: '#7C4A2B',
    apronShadow: '#58331B',
    apronStrap: '#4A2B17',
    pants: '#3B3632',
    pantsShadow: '#26221F',
    shoe: '#3A281E',
    shoeSole: '#6B5548',
    brass: '#C99A3B',
    blush: '#DC9A84',
  },
} as const;

/**
 * Cabeza anatómica Bézier estilo editorial 2D (cero círculos planos):
 * mandíbula definida, puente nasal, oreja, cuello, cabello por capas,
 * anteojos/bigote para Don Mateo, parpadeo real y 6 expresiones distintas.
 */
export const StudioHead: React.FC<{
  role: StudioRole;
  expression: StudioExpression;
  frame: number;
  headTilt?: number;
  lookX?: number;
  lookY?: number;
  sweatAmount?: number;
  blinkOffset?: number;
}> = ({
  role,
  expression,
  frame,
  headTilt = 0,
  lookX = 0.25,
  lookY = 0,
  sweatAmount = 0,
  blinkOffset = 0,
}) => {
  const p = PALETTE[role];
  const blinkCycle = (frame + blinkOffset) % 116;
  const isBlinking = blinkCycle >= 110 && blinkCycle <= 113;
  const eyeScaleY = isBlinking
    ? 0.12
    : expression === 'tired'
      ? 0.72
      : expression === 'serene' || expression === 'relieved'
        ? 0.82
        : 1;

  // Cejas independientes expresivas
  let browLY = -3;
  let browRY = -3;
  let browLRot = 0;
  let browRRot = 0;
  if (expression === 'tired') {
    browLY = -1;
    browRY = -1;
    browLRot = -14;
    browRRot = 12;
  } else if (expression === 'curious') {
    browLY = -6;
    browRY = -9;
    browLRot = -4;
    browRRot = 6;
  } else if (expression === 'strain') {
    browLY = 2;
    browRY = 2;
    browLRot = 16;
    browRRot = -16;
  } else if (expression === 'serene' || expression === 'relieved' || expression === 'smile') {
    browLY = -5;
    browRY = -5;
    browLRot = -4;
    browRRot = 4;
  }

  // Boca expresiva
  const mouthPath =
    expression === 'tired'
      ? 'M 10 12 Q 20 8 28 13'
      : expression === 'curious'
        ? 'M 12 12 Q 20 14 27 11'
        : expression === 'strain'
          ? 'M 8 14 Q 18 7 30 14'
          : expression === 'relieved'
            ? 'M 9 10 Q 19 18 30 10'
            : expression === 'smile'
              ? 'M 8 9 Q 19 20 31 9'
              : 'M 10 11 Q 19 16 28 11';

  const px = lookX * 3.5;
  const py = lookY * 2.5;

  return (
    <g transform={`rotate(${headTilt.toFixed(2)})`}>
      {/* Cabello trasero (da volumen a la nuca) */}
      {role === 'young' ? (
        <path
          d="M -32 -28 C -42 -18, -42 10, -28 22 C -24 12, -26 -14, -18 -26 Z"
          fill={p.hairShadow}
          stroke={INK}
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
      ) : (
        <path
          d="M -31 -22 C -38 -12, -38 8, -24 20 L -18 10 L -22 -18 Z"
          fill={p.hairShadow}
          stroke={INK}
          strokeWidth="3"
          strokeLinejoin="round"
        />
      )}

      {/* Forma anatómica del cráneo / mandíbula en 3/4 mirando a la derecha */}
      <path
        d="M -26 -42 C -28 -68, 22 -72, 34 -42 C 39 -29, 38 -14, 34 -2 C 38 6, 36 16, 26 22 C 16 28, -2 28, -14 20 C -26 12, -30 -8, -26 -42 Z"
        fill={p.skin}
        stroke={INK}
        strokeWidth="3.4"
        strokeLinejoin="round"
      />

      {/* Sombra cel-shading lateral en mejilla/sien/mandíbula */}
      <path
        d="M -26 -42 C -28 -18, -24 6, -12 18 C -2 26, 12 27, 22 23 C 6 24, -8 18, -13 4 C -17 -10, -14 -34, -6 -50 C -16 -48, -23 -46, -26 -42 Z"
        fill={p.skinShadow}
        opacity="0.9"
      />

      {/* Mejilla cálida sutil */}
      <ellipse cx="22" cy="-2" rx="7" ry="4" fill={p.blush} opacity="0.45" />

      {/* Oreja esculpida */}
      <path
        d="M -22 -18 C -33 -19, -35 0, -24 6 C -21 8, -18 6, -18 2"
        fill={p.skin}
        stroke={INK}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M -26 -11 C -29 -9, -29 -2, -25 0"
        fill="none"
        stroke={p.skinLine}
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Puente nasal orgánico */}
      <path
        d="M 27 -24 C 33 -17, 39 -11, 37 -4 C 35 0, 29 0, 26 -1"
        fill={p.skin}
        stroke={INK}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M 26 -1 C 29 1, 33 1, 35 -1" fill={p.skinShadow} opacity="0.7" />

      {/* Líneas de edad sutiles (Don Mateo) o cansancio (Mateo joven) */}
      {role === 'elder' ? (
        <g opacity="0.45" stroke={p.skinLine} strokeWidth="2" strokeLinecap="round" fill="none">
          <path d="M -2 -44 Q 12 -47 26 -43" />
          <path d="M 2 -38 Q 13 -40 24 -37" />
          <path d="M 10 -6 Q 12 2 10 8" />
        </g>
      ) : expression === 'tired' || expression === 'strain' ? (
        <g opacity="0.52" stroke={p.skinLine} strokeWidth="2" strokeLinecap="round" fill="none">
          <path d="M 2 -11 Q 8 -7 14 -11" />
          <path d="M 21 -11 Q 27 -7 33 -11" />
        </g>
      ) : null}

      {/* Ojos expresivos (esclerótica + iris oscuro + brillo flat) */}
      <g transform={`translate(9 -20) scale(1 ${eyeScaleY.toFixed(2)})`}>
        <ellipse cx="0" cy="0" rx="6.2" ry="7.2" fill="#FFFDF8" stroke={INK} strokeWidth="2.6" />
        <ellipse cx={px} cy={py} rx="2.9" ry="3.8" fill={INK} />
        <circle cx={px - 1.1} cy={py - 1.3} r="1.1" fill="#FFFDF8" />
      </g>
      <g transform={`translate(27 -20) scale(1 ${eyeScaleY.toFixed(2)})`}>
        <ellipse cx="0" cy="0" rx="5.5" ry="6.8" fill="#FFFDF8" stroke={INK} strokeWidth="2.6" />
        <ellipse cx={px} cy={py} rx="2.6" ry="3.5" fill={INK} />
        <circle cx={px - 1} cy={py - 1.2} r="1.0" fill="#FFFDF8" />
      </g>

      {/* Cejas */}
      <g transform={`translate(8 ${-31 + browLY}) rotate(${browLRot})`}>
        <path
          d="M -8 1 Q 0 -3 8 1"
          fill="none"
          stroke={role === 'elder' ? '#C7C3BA' : p.hair}
          strokeWidth={role === 'elder' ? '6.2' : '4.5'}
          strokeLinecap="round"
        />
        {role === 'elder' ? (
          <path
            d="M -8 1 Q 0 -3 8 1"
            fill="none"
            stroke={INK}
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        ) : null}
      </g>
      <g transform={`translate(27 ${-31 + browRY}) rotate(${browRRot})`}>
        <path
          d="M -7 1 Q 0 -3 7 1"
          fill="none"
          stroke={role === 'elder' ? '#C7C3BA' : p.hair}
          strokeWidth={role === 'elder' ? '6' : '4.2'}
          strokeLinecap="round"
        />
        {role === 'elder' ? (
          <path
            d="M -7 1 Q 0 -3 7 1"
            fill="none"
            stroke={INK}
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        ) : null}
      </g>

      {/* Anteojos redondos de latón para Don Mateo */}
      {role === 'elder' ? (
        <g>
          <circle
            cx="9"
            cy="-20"
            r="11.5"
            fill="#FAF3DF"
            fillOpacity="0.16"
            stroke={PALETTE.elder.brass}
            strokeWidth="3.1"
          />
          <circle
            cx="27.5"
            cy="-20"
            r="10.4"
            fill="#FAF3DF"
            fillOpacity="0.16"
            stroke={PALETTE.elder.brass}
            strokeWidth="3.1"
          />
          <line x1="20.2" y1="-20" x2="17.5" y2="-20" stroke={PALETTE.elder.brass} strokeWidth="2.8" />
          <line x1="-2.5" y1="-19" x2="-21" y2="-13" stroke={PALETTE.elder.brass} strokeWidth="2.8" />
          {/* Brillo plano editorial en cristal */}
          <line x1="3" y1="-25" x2="8" y2="-20" stroke="#FFFDF8" strokeWidth="2.2" strokeLinecap="round" opacity="0.65" />
          <line x1="22" y1="-25" x2="26.5" y2="-20.5" stroke="#FFFDF8" strokeWidth="2" strokeLinecap="round" opacity="0.65" />
        </g>
      ) : null}

      {/* Boca y bigote de Don Mateo */}
      {role === 'elder' ? (
        <g>
          <path
            d={mouthPath}
            fill="none"
            stroke={INK}
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M 4 5 C 10 0, 20 0, 25 2 C 30 0, 35 2, 37 6 C 35 12, 28 11, 22 8 C 16 11, 8 12, 4 5 Z"
            fill={PALETTE.elder.hair}
            stroke={INK}
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <path
            d="M 10 6 C 16 8, 22 5, 29 7"
            fill="none"
            stroke={PALETTE.elder.hairShadow}
            strokeWidth="2"
            strokeLinecap="round"
          />
        </g>
      ) : (
        <g>
          <path
            d={mouthPath}
            fill={expression === 'strain' ? '#7F1D1D' : 'none'}
            stroke={INK}
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {expression === 'smile' || expression === 'relieved' ? (
            <path d="M 13 13 Q 19 15 26 12" fill="none" stroke={p.skinLine} strokeWidth="1.6" strokeLinecap="round" opacity="0.45" />
          ) : null}
        </g>
      )}

      {/* Cabello delantero con mechones y volumen real */}
      {role === 'young' ? (
        <g>
          <path
            d="M -32 -20 C -36 -56, -8 -78, 22 -70 C 38 -65, 42 -48, 34 -37 C 28 -44, 18 -46, 12 -39 C 8 -46, -2 -48, -8 -38 C -14 -44, -20 -36, -18 -20 C -22 -18, -28 -18, -32 -20 Z"
            fill={p.hair}
            stroke={INK}
            strokeWidth="3.4"
            strokeLinejoin="round"
          />
          <path
            d="M -14 -60 C 0 -64, 14 -62, 24 -54"
            fill="none"
            stroke={p.hairHi}
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M 2 -52 C 12 -52, 22 -48, 28 -42"
            fill="none"
            stroke={p.hairShadow}
            strokeWidth="3"
            strokeLinecap="round"
          />
          {/* Patilla */}
          <path d="M -21 -26 L -14 -10 L -19 -2 L -24 -16 Z" fill={p.hair} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
        </g>
      ) : (
        <g>
          <path
            d="M -32 -16 C -38 -48, -14 -72, 18 -68 C 34 -66, 39 -50, 32 -40 C 20 -48, -2 -49, -15 -34 C -19 -28, -20 -20, -21 -14 Z"
            fill={p.hair}
            stroke={INK}
            strokeWidth="3.4"
            strokeLinejoin="round"
          />
          <path
            d="M -18 -54 C -2 -62, 16 -62, 28 -52"
            fill="none"
            stroke={p.hairHi}
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M -26 -30 C -18 -42, -4 -47, 12 -46"
            fill="none"
            stroke={p.hairShadow}
            strokeWidth="3"
            strokeLinecap="round"
          />
        </g>
      )}

      {/* Gotas de sudor físicas cuando hay esfuerzo */}
      {sweatAmount > 0.05 ? (
        <g opacity={Math.min(1, sweatAmount)}>
          {[0, 1].map((idx) => {
            const cy = ((frame * 2.2 + idx * 18) % 34);
            const dx = idx === 0 ? -12 : 4;
            const dy = -34 + cy * 1.15;
            return (
              <path
                key={idx}
                d={`M ${dx} ${dy - 8} C ${dx + 6} ${dy}, ${dx + 5} ${dy + 8}, ${dx} ${dy + 8} C ${dx - 5} ${dy + 8}, ${dx - 6} ${dy}, ${dx} ${dy - 8} Z`}
                fill="#BFDBFE"
                stroke={INK}
                strokeWidth="2"
                strokeLinejoin="round"
              />
            );
          })}
        </g>
      ) : null}
    </g>
  );
};

/**
 * Brazo articulado de 2 segmentos (hombro -> codo -> muñeca -> mano con pulgar y dedos).
 */
const ArticulatedArm: React.FC<{
  role: StudioRole;
  pose: ArmPose;
  shoulderX: number;
  shoulderY: number;
  isFront: boolean;
  shake?: number;
  frame: number;
  handProp?: React.ReactNode;
}> = ({ role, pose, shoulderX, shoulderY, isFront, shake = 0, frame, handProp }) => {
  const p = PALETTE[role];
  const sleeveColor =
    role === 'elder'
      ? PALETTE.elder.shirt
      : isFront
        ? PALETTE.young.coat
        : PALETTE.young.coatShadow;
  const sleeveShadow =
    role === 'elder' ? PALETTE.elder.shirtShadow : PALETTE.young.coatShadow;
  const upperLen = 62;
  const foreLen = 58;

  const jibX = shake > 0 ? Math.sin(frame * 1.7 + (isFront ? 0 : 2)) * shake * 4.5 : 0;
  const jibY = shake > 0 ? Math.cos(frame * 2.1 + (isFront ? 1 : 0)) * shake * 3.5 : 0;
  const sAng = pose.shoulder + (shake > 0 ? Math.sin(frame * 1.9) * shake * 2.6 : 0);
  const eAng = pose.elbow + (shake > 0 ? Math.cos(frame * 2.3) * shake * 3.2 : 0);
  const grip = Math.max(0, Math.min(1, pose.grip ?? 0.3));

  return (
    <g transform={`translate(${(shoulderX + jibX).toFixed(2)} ${(shoulderY + jibY).toFixed(2)}) rotate(${sAng.toFixed(2)})`}>
      {/* Segmento superior del brazo */}
      <path
        d={`M -13 -6 C -14 14, -12 40, -11 ${upperLen} C -6 ${upperLen + 7}, 6 ${upperLen + 7}, 11 ${upperLen} C 12 40, 14 14, 13 -6 C 10 -15, -10 -15, -13 -6 Z`}
        fill={sleeveColor}
        stroke={INK}
        strokeWidth="3.3"
        strokeLinejoin="round"
      />
      {/* Sombra interna plana de manga */}
      <path
        d={`M -11 0 C -11 20, -10 42, -9 ${upperLen - 2} L -1 ${upperLen} C -2 40, -3 18, -3 -4 Z`}
        fill={sleeveShadow}
        opacity="0.7"
      />
      {/* Pliegue de codo */}
      <path d={`M -7 ${upperLen - 8} Q 0 ${upperLen - 4} 6 ${upperLen - 9}`} fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" opacity="0.45" />

      {/* Manga remangada para Don Mateo */}
      {role === 'elder' ? (
        <rect
          x="-12.5"
          y={upperLen - 16}
          width="25"
          height="13"
          rx="5"
          fill={p.shirtShadow}
          stroke={INK}
          strokeWidth="2.8"
        />
      ) : null}

      {/* Antebrazo (pivote real en el codo) */}
      <g transform={`translate(0 ${upperLen}) rotate(${eAng.toFixed(2)})`}>
        {role === 'elder' ? (
          <>
            <path
              d={`M -10 -2 C -10 18, -8 40, -7 ${foreLen} C -3 ${foreLen + 5}, 3 ${foreLen + 5}, 7 ${foreLen} C 8 40, 10 18, 10 -2 C 7 -10, -7 -10, -10 -2 Z`}
              fill={p.skin}
              stroke={INK}
              strokeWidth="3.1"
              strokeLinejoin="round"
            />
            <path
              d={`M -8 4 C -8 22, -7 40, -6 ${foreLen - 2} L -1 ${foreLen} C -2 38, -2 20, -2 2 Z`}
              fill={p.skinShadow}
              opacity="0.8"
            />
          </>
        ) : (
          <>
            <path
              d={`M -10.5 -2 C -10.5 18, -9 38, -8 ${foreLen - 6} L 8 ${foreLen - 6} C 9 38, 10.5 18, 10.5 -2 C 7 -10, -7 -10, -10.5 -2 Z`}
              fill={sleeveColor}
              stroke={INK}
              strokeWidth="3.1"
              strokeLinejoin="round"
            />
            <rect x="-8.5" y={foreLen - 11} width="17" height="7" rx="3" fill={p.shirt} stroke={INK} strokeWidth="2.4" />
          </>
        )}

        {/* Mano articulada con pulgar y dedos */}
        <g transform={`translate(0 ${foreLen}) rotate(${(pose.wrist ?? 0).toFixed(2)})`}>
          {/* Palma */}
          <path
            d="M -7 -2 C -10 4, -9 14, -3 17 L 6 16 C 10 12, 10 4, 7 -2 Z"
            fill={p.skin}
            stroke={INK}
            strokeWidth="2.9"
            strokeLinejoin="round"
          />
          {/* Pulgar */}
          <path
            d={`M 6 2 C ${13 - grip * 4} ${3 + grip * 2}, ${14 - grip * 5} ${10 + grip * 2}, ${8 - grip * 3} ${12 + grip * 2}`}
            fill={p.skin}
            stroke={INK}
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Dedos */}
          {[-4, 0, 4].map((fx, fi) => {
            const len = 11 - grip * 5;
            return (
              <path
                key={fi}
                d={`M ${fx} 14 Q ${fx + (grip * 3)} ${14 + len * 0.6}, ${fx + (grip * 5)} ${14 + len}`}
                fill="none"
                stroke={INK}
                strokeWidth="3.2"
                strokeLinecap="round"
              />
            );
          })}
          {handProp}
        </g>
      </g>
    </g>
  );
};

/**
 * Pierna articulada de 2 segmentos (cadera -> rodilla -> tobillo -> zapato).
 */
const ArticulatedLeg: React.FC<{
  role: StudioRole;
  hipX: number;
  hipY: number;
  thighRot: number;
  kneeRot: number;
  isFront: boolean;
}> = ({ role, hipX, hipY, thighRot, kneeRot, isFront }) => {
  const p = PALETTE[role];
  const color = isFront ? p.pants : p.pantsShadow;
  const thighLen = 78;
  const shinLen = 76;

  return (
    <g transform={`translate(${hipX} ${hipY}) rotate(${thighRot.toFixed(2)})`}>
      <path
        d={`M -16 -6 C -17 20, -15 52, -13 ${thighLen} C -8 ${thighLen + 8}, 8 ${thighLen + 8}, 13 ${thighLen} C 15 52, 17 20, 16 -6 Z`}
        fill={color}
        stroke={INK}
        strokeWidth="3.3"
        strokeLinejoin="round"
      />
      <g transform={`translate(0 ${thighLen}) rotate(${kneeRot.toFixed(2)})`}>
        <path
          d={`M -13 -4 C -13 20, -11 52, -10 ${shinLen} L 10 ${shinLen} C 11 52, 13 20, 13 -4 Z`}
          fill={color}
          stroke={INK}
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        {/* Zapato perfil 3/4 con suela */}
        <g transform={`translate(0 ${shinLen})`}>
          <path
            d="M -12 -2 L 8 -2 C 16 2, 27 4, 30 12 L 30 18 L -14 18 Z"
            fill={p.shoe}
            stroke={INK}
            strokeWidth="3.1"
            strokeLinejoin="round"
          />
          <rect x="-14" y="13" width="44" height="6" rx="2.5" fill={p.shoeSole} stroke={INK} strokeWidth="2.5" />
          <path d="M 10 2 L 16 8" stroke={INK_SOFT} strokeWidth="2.2" strokeLinecap="round" opacity="0.6" />
        </g>
      </g>
    </g>
  );
};

/**
 * Personaje 2D de nivel estudio con rig anatómico completo y cel-shading plano.
 */
export const StudioCharacter: React.FC<StudioCharacterProps> = ({
  role,
  x = 0,
  y = 0,
  scale = 1,
  facing = 1,
  expression = 'serene',
  frame,
  lean = 0,
  headTilt = 0,
  lookX = 0.25,
  lookY = 0,
  walkPhase,
  seated = false,
  strainShake = 0,
  sweatAmount = 0,
  leftArm,
  rightArm,
  handProp,
  hideLegs = false,
  noFloorShadow = false,
  blinkOffset = 0,
}) => {
  const p = PALETTE[role];
  const isWalking = walkPhase !== undefined;
  const breatheY = Math.sin(frame * 0.1 + blinkOffset * 0.1) * 2.5;
  const walkBob = isWalking ? -Math.abs(Math.sin(walkPhase)) * 9 : 0;

  const legLThigh = seated ? -82 : isWalking ? Math.sin(walkPhase) * 28 : 4;
  const legLKnee = seated ? 86 : isWalking ? Math.max(0, -Math.cos(walkPhase)) * 28 + 4 : 2;
  const legRThigh = seated ? -76 : isWalking ? Math.sin(walkPhase + Math.PI) * 28 : -5;
  const legRKnee = seated ? 82 : isWalking ? Math.max(0, -Math.cos(walkPhase + Math.PI)) * 28 + 4 : 3;

  const backArmPose: ArmPose = leftArm ?? {
    shoulder: isWalking ? -Math.sin(walkPhase) * 22 + 6 : 8,
    elbow: isWalking ? -18 : -10,
    grip: 0.2,
  };
  const frontArmPose: ArmPose = rightArm ?? {
    shoulder: isWalking ? Math.sin(walkPhase) * 22 - 4 : -10,
    elbow: isWalking ? -22 : -14,
    grip: 0.2,
  };

  return (
    <g transform={`translate(${x.toFixed(2)} ${(y + walkBob).toFixed(2)}) scale(${(scale * facing).toFixed(3)} ${scale.toFixed(3)})`}>
      {/* Sombra plana en el piso */}
      {!noFloorShadow && !hideLegs ? (
        <ellipse cx="0" cy="0" rx="56" ry="12" fill="#0C0A09" opacity="0.28" />
      ) : null}

      {/* Contenedor raíz con pivote en cadera (-158 px arriba del suelo) */}
      <g transform={`translate(0 ${(-158 + breatheY).toFixed(2)})`}>
        {/* Piernas */}
        {!hideLegs ? (
          <>
            <ArticulatedLeg role={role} hipX={-13} hipY={0} thighRot={legLThigh} kneeRot={legLKnee} isFront={false} />
            <ArticulatedLeg role={role} hipX={13} hipY={0} thighRot={legRThigh} kneeRot={legRKnee} isFront={true} />
          </>
        ) : null}

        {/* Torso anatómicamente esculpido con pivote en cintura */}
        <g transform={`rotate(${(lean + Math.sin(frame * 0.08) * 1.1).toFixed(2)})`}>
          {/* Brazo trasero */}
          <ArticulatedArm
            role={role}
            pose={backArmPose}
            shoulderX={-24}
            shoulderY={-106}
            isFront={false}
            shake={strainShake}
            frame={frame}
          />

          {/* Silueta de torso */}
          {role === 'young' ? (
            <g>
              {/* Camisa interior visible en cuello */}
              <path
                d="M -28 -116 C -34 -96, -30 -32, -26 10 L 28 10 C 32 -34, 34 -96, 26 -116 Z"
                fill={PALETTE.young.shirt}
                stroke={INK}
                strokeWidth="3.4"
                strokeLinejoin="round"
              />
              {/* Chaqueta/saco con solapas */}
              <path
                d="M -30 -114 C -40 -106, -39 -76, -34 -24 L -32 14 L -6 14 L -4 -90 L 28 -114 Z"
                fill={PALETTE.young.coat}
                stroke={INK}
                strokeWidth="3.4"
                strokeLinejoin="round"
              />
              <path
                d="M 10 -114 L 30 -112 C 40 -104, 39 -70, 34 -20 L 32 14 L 12 14 L 10 -78 Z"
                fill={PALETTE.young.coat}
                stroke={INK}
                strokeWidth="3.4"
                strokeLinejoin="round"
              />
              {/* Sombra lateral plana de la chaqueta */}
              <path d="M -34 -94 C -36 -60, -33 -18, -31 12 L -18 12 L -20 -98 Z" fill={PALETTE.young.coatShadow} opacity="0.85" />
              {/* Solapas */}
              <path d="M -12 -114 L -4 -74 L -19 -84 Z" fill={PALETTE.young.coatHi} stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />
              <path d="M 12 -114 L 10 -74 L 24 -84 Z" fill={PALETTE.young.coatHi} stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />
              {/* Cuello de chaqueta */}
              <path d="M -14 -120 Q 2 -110 18 -118" fill="none" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
              {/* Botones sutiles */}
              <circle cx="16" cy="-42" r="3" fill={INK_SOFT} />
              <circle cx="16" cy="-18" r="3" fill={INK_SOFT} />
            </g>
          ) : (
            <g>
              {/* Camisa de lino crema */}
              <path
                d="M -32 -116 C -42 -106, -40 -52, -32 12 L 32 12 C 40 -52, 42 -106, 30 -116 C 14 -124, -14 -124, -32 -116 Z"
                fill={PALETTE.elder.shirt}
                stroke={INK}
                strokeWidth="3.4"
                strokeLinejoin="round"
              />
              <path
                d="M -32 -112 C -38 -80, -36 -30, -30 10 L -14 10 L -16 -110 Z"
                fill={PALETTE.elder.shirtShadow}
                opacity="0.8"
              />
              {/* Cuello doblado */}
              <path d="M -14 -120 L -2 -100 L 12 -118" fill={PALETTE.elder.shirt} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
              {/* Delantal de cuero de carpintero con tirantes, bolsillo y puntadas */}
              <path
                d="M -18 -90 L 22 -90 L 26 -58 L 32 28 C 14 34, -14 34, -30 28 L -24 -58 Z"
                fill={PALETTE.elder.apron}
                stroke={INK}
                strokeWidth="3.4"
                strokeLinejoin="round"
              />
              <path
                d="M -24 -58 L -30 28 L -10 31 L -8 -88 L -18 -88 Z"
                fill={PALETTE.elder.apronShadow}
                opacity="0.9"
              />
              {/* Tirantes cruzados */}
              <path d="M -16 -90 L -12 -118" stroke={PALETTE.elder.apronStrap} strokeWidth="7" strokeLinecap="round" />
              <path d="M 18 -90 L 14 -118" stroke={PALETTE.elder.apronStrap} strokeWidth="7" strokeLinecap="round" />
              {/* Correa de cintura */}
              <line x1="-26" y1="-26" x2="29" y2="-26" stroke={PALETTE.elder.apronStrap} strokeWidth="6" strokeLinecap="round" />
              {/* Bolsillo con lápiz de carpintero asomando */}
              <rect x="-2" y="-66" width="22" height="22" rx="3" fill={PALETTE.elder.apronShadow} stroke={INK} strokeWidth="2.6" />
              <line x1="12" y1="-64" x2="18" y2="-78" stroke="#EAB308" strokeWidth="4.5" strokeLinecap="round" />
              <line x1="18" y1="-78" x2="19.5" y2="-81.5" stroke="#18181B" strokeWidth="2.5" strokeLinecap="round" />
              {/* Puntadas */}
              <path d="M -12 -82 L 16 -82" stroke="#D6B588" strokeWidth="1.6" strokeDasharray="4 4" opacity="0.7" />
            </g>
          )}

          {/* Cuello anatómico */}
          <path
            d="M -10 -118 L -8 -142 L 10 -142 L 12 -116 C 4 -110, -4 -110, -10 -118 Z"
            fill={p.skin}
            stroke={INK}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <path d="M -8 -140 L -8 -118 L 0 -116 L 0 -140 Z" fill={p.skinShadow} opacity="0.85" />

          {/* Cabeza */}
          <g transform="translate(2 -156)">
            <StudioHead
              role={role}
              expression={expression}
              frame={frame}
              headTilt={headTilt}
              lookX={lookX}
              lookY={lookY}
              sweatAmount={sweatAmount}
              blinkOffset={blinkOffset}
            />
          </g>

          {/* Brazo delantero (encima del torso para realismo total) */}
          <ArticulatedArm
            role={role}
            pose={frontArmPose}
            shoulderX={20}
            shoulderY={-106}
            isFront={true}
            shake={strainShake}
            frame={frame}
            handProp={handProp}
          />
        </g>
      </g>
    </g>
  );
};

/**
 * Botella transparente de 500 ml con agua animada con inercia/oleaje real (`sloshPhase`),
 * anillos moldeados, tapa estriada y etiqueta editorial limpia `"500 g"`.
 */
export const StudioWaterBottle: React.FC<{
  x?: number;
  y?: number;
  scale?: number;
  rotation?: number;
  sloshPhase?: number;
  sloshAmp?: number;
  waterLevel?: number;
  showLabel?: boolean;
  labelOffsetY?: number;
}> = ({
  x = 0,
  y = 0,
  scale = 1,
  rotation = 0,
  sloshPhase = 0,
  sloshAmp = 4,
  waterLevel = 0.62,
  showLabel = true,
  labelOffsetY = 0,
}) => {
  const waveL = Math.sin(sloshPhase) * sloshAmp;
  const waveR = -Math.sin(sloshPhase) * sloshAmp;
  const waterTopY = 58 - waterLevel * 76; // -18 (llena) a 58 (vacía)
  const rawId = useId();
  const clipId = `bottle-clip-${rawId.replace(/:/g, '')}`;

  return (
    <g transform={`translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${rotation.toFixed(2)}) scale(${scale.toFixed(3)})`}>
      <defs>
        <clipPath id={clipId}>
          <path d="M -22 -42 C -28 -36, -30 -24, -29 52 C -29 61, -22 65, 0 65 C 22 65, 29 61, 29 52 C 30 -24, 28 -36, 22 -42 Z" />
        </clipPath>
      </defs>

      {/* Silueta interior translúcida del vidrio/plástico */}
      <path
        d="M -12 -64 L -12 -52 C -22 -46, -29 -32, -29 -14 L -29 52 C -29 61, -22 65, 0 65 C 22 65, 29 61, 29 52 L 29 -14 C 29 -32, 22 -46, 12 -52 L 12 -64 Z"
        fill="#E0F2FE"
        fillOpacity="0.45"
      />

      {/* Agua con oleaje y 2 tonos cel-shading */}
      <g clipPath={`url(#${clipId})`}>
        <path
          d={`M -34 ${(waterTopY + waveL).toFixed(1)} Q 0 ${(waterTopY + (waveL - waveR) * 0.35).toFixed(1)} 34 ${(waterTopY + waveR).toFixed(1)} L 34 72 L -34 72 Z`}
          fill="#38BDF8"
          fillOpacity="0.78"
        />
        <path
          d={`M -34 ${(waterTopY + waveL + 8).toFixed(1)} Q 0 ${(waterTopY + 10).toFixed(1)} 34 ${(waterTopY + waveR + 8).toFixed(1)} L 34 72 L -34 72 Z`}
          fill="#0284C7"
          fillOpacity="0.58"
        />
        {/* Menisco / línea superior brillante */}
        <path
          d={`M -30 ${(waterTopY + waveL).toFixed(1)} Q 0 ${(waterTopY + (waveL - waveR) * 0.35).toFixed(1)} 30 ${(waterTopY + waveR).toFixed(1)}`}
          fill="none"
          stroke="#F0F9FF"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        {/* Sombra lateral izquierda en el agua */}
        <rect x="-29" y={waterTopY - 2} width="12" height="80" fill="#0369A1" fillOpacity="0.28" />
        {/* Burbujas sutiles */}
        <circle cx="-11" cy={waterTopY + 28} r="2.6" fill="#E0F2FE" opacity="0.75" />
        <circle cx="14" cy={waterTopY + 19} r="2" fill="#E0F2FE" opacity="0.7" />
        <circle cx="4" cy={waterTopY + 42} r="3" fill="#E0F2FE" opacity="0.6" />
      </g>

      {/* Anillos moldeados */}
      <path d="M -27 -8 Q 0 -3 27 -8" fill="none" stroke="#BAE6FD" strokeWidth="2.4" opacity="0.8" />
      <path d="M -27 42 Q 0 47 27 42" fill="none" stroke="#0369A1" strokeWidth="2.2" opacity="0.45" />

      {/* Etiqueta editorial limpia */}
      {showLabel ? (
        <g transform={`translate(0 ${labelOffsetY})`}>
          <rect
            x="-29"
            y="4"
            width="58"
            height="32"
            fill="#FAF6EE"
            stroke={INK}
            strokeWidth="2.6"
          />
          <rect x="-29" y="4" width="12" height="32" fill="#E7DFCE" />
          <line x1="-22" y1="10" x2="22" y2="10" stroke="#B45309" strokeWidth="2" opacity="0.8" />
          <text
            x="0"
            y="28"
            textAnchor="middle"
            fontFamily="Georgia, serif"
            fontSize="16"
            fontWeight="700"
            fill="#1C1917"
          >
            500 g
          </text>
        </g>
      ) : null}

      {/* Brillo vertical flat en el vidrio */}
      <path
        d="M -19 -28 L -19 46"
        stroke="#FFFFFF"
        strokeWidth="4.2"
        strokeLinecap="round"
        opacity="0.72"
      />
      <path
        d="M -19 -36 L -15 -42"
        stroke="#FFFFFF"
        strokeWidth="3.2"
        strokeLinecap="round"
        opacity="0.65"
      />

      {/* Contorno principal tinta gruesa */}
      <path
        d="M -12 -64 L -12 -52 C -22 -46, -29 -32, -29 -14 L -29 52 C -29 61, -22 65, 0 65 C 22 65, 29 61, 29 52 L 29 -14 C 29 -32, 22 -46, 12 -52 L 12 -64 Z"
        fill="none"
        stroke={INK}
        strokeWidth="3.6"
        strokeLinejoin="round"
      />
      {/* Cuello/rosca */}
      <path d="M -14 -52 Q 0 -48 14 -52" fill="none" stroke={INK} strokeWidth="2.6" />

      {/* Tapa azul estriada */}
      <rect
        x="-14"
        y="-78"
        width="28"
        height="16"
        rx="4"
        fill="#1D4ED8"
        stroke={INK}
        strokeWidth="3.4"
        strokeLinejoin="round"
      />
      <rect x="-14" y="-78" width="9" height="16" rx="3" fill="#1E3A8A" />
      <line x1="-5" y1="-77" x2="-5" y2="-63" stroke={INK} strokeWidth="1.8" opacity="0.55" />
      <line x1="2" y1="-77" x2="2" y2="-63" stroke={INK} strokeWidth="1.8" opacity="0.55" />
      <line x1="9" y1="-77" x2="9" y2="-63" stroke={INK} strokeWidth="1.8" opacity="0.55" />
    </g>
  );
};

/**
 * Mano anatómica detallada en primer plano (muñeca + manga remangada + palma + pulgar + 4 dedos)
 * para planos cerrados literales: sostener, soltar (`grip: 1 -> 0`) o empujar (`mode="push"`).
 */
export const StudioHeroHand: React.FC<{
  x?: number;
  y?: number;
  scale?: number;
  rotation?: number;
  grip?: number;
  role?: StudioRole;
  mode?: 'hold' | 'drop' | 'push';
  /** Contenido opcional que va DETRÁS de los dedos (entre palma y dedos) */
  betweenProp?: React.ReactNode;
}> = ({
  x = 0,
  y = 0,
  scale = 1,
  rotation = 0,
  grip = 0.85,
  role = 'elder',
  mode = 'hold',
  betweenProp,
}) => {
  const p = PALETTE[role];
  const g = Math.max(0, Math.min(1, grip));

  if (mode === 'push') {
    // Antebrazo y mano entrando desde la izquierda con palma abierta empujando hacia la derecha
    return (
      <g transform={`translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${rotation.toFixed(2)}) scale(${scale.toFixed(3)})`}>
        {/* Manga remangada que se extiende fuera del borde izquierdo */}
        <path
          d="M -680 -34 L -185 -30 L -185 38 L -680 44 Z"
          fill={p.shirt}
          stroke={INK}
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <path d="M -680 12 L -185 16 L -185 38 L -680 44 Z" fill={p.shirtShadow} opacity="0.85" />
        {/* Doblez de la manga */}
        <rect x="-215" y="-36" width="40" height="80" rx="10" fill={p.shirtShadow} stroke={INK} strokeWidth="4" />
        {/* Antebrazo */}
        <path
          d="M -178 -26 C -130 -24, -76 -16, -24 -12 L -20 34 C -74 36, -130 34, -178 32 Z"
          fill={p.skin}
          stroke={INK}
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <path d="M -178 12 L -22 14 L -20 34 L -178 32 Z" fill={p.skinShadow} opacity="0.82" />
        {/* Mano de perfil empujando con dedos suavemente extendidos */}
        <path
          d="M -28 -14 C -8 -24, 16 -46, 30 -64 C 38 -72, 48 -66, 46 -56 C 42 -42, 34 -24, 30 -6 C 36 -2, 38 14, 34 28 C 28 42, 8 46, -24 34 Z"
          fill={p.skin}
          stroke={INK}
          strokeWidth="4"
          strokeLinejoin="round"
        />
        {/* Nudillos / dedos superpuestos */}
        <path d="M 10 -22 C 26 -36, 40 -48, 52 -52" stroke={INK} strokeWidth="3.2" strokeLinecap="round" fill="none" />
        <path d="M 12 4 C 24 4, 32 8, 34 18" stroke={INK} strokeWidth="2.8" strokeLinecap="round" fill="none" />
        <path d="M -16 8 C -8 18, 4 22, 16 20" stroke={p.skinLine} strokeWidth="2.4" strokeLinecap="round" fill="none" opacity="0.55" />
      </g>
    );
  }

  if (mode === 'drop') {
    // Mano vista desde arriba/costado soltando hacia abajo (grip 1 = cerrada, 0 = abierta)
    const spread = (1 - g) * 34;
    return (
      <g transform={`translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${rotation.toFixed(2)}) scale(${scale.toFixed(3)})`}>
        {/* Manga entrando desde arriba */}
        <path d="M -42 -440 L -36 -140 L 36 -140 L 42 -440 Z" fill={p.shirt} stroke={INK} strokeWidth="4" />
        <rect x="-44" y="-168" width="88" height="36" rx="10" fill={p.shirtShadow} stroke={INK} strokeWidth="4" />
        {/* Muñeca */}
        <path d="M -30 -132 C -28 -88, -32 -48, -38 -16 L 38 -16 C 32 -48, 28 -88, 30 -132 Z" fill={p.skin} stroke={INK} strokeWidth="4" />
        <path d="M -30 -132 L -38 -16 L -14 -16 L -14 -132 Z" fill={p.skinShadow} opacity="0.8" />
        {/* Palma trasera */}
        <path d="M -38 -16 C -42 18, -30 36, 0 38 C 30 36, 42 18, 38 -16 Z" fill={p.skin} stroke={INK} strokeWidth="4" />

        {/* Prop entre la mano y los dedos delanteros */}
        {betweenProp}

        {/* Dedos articulados abriéndose */}
        <g transform={`translate(-34 8) rotate(${spread.toFixed(1)})`}>
          <path d="M 0 0 C -18 22, -20 56, -4 72 C 8 76, 12 62, 6 38 L 10 8 Z" fill={p.skin} stroke={INK} strokeWidth="3.8" strokeLinejoin="round" />
        </g>
        <g transform={`translate(-10 24) rotate(${(spread * 0.45).toFixed(1)})`}>
          <path d="M -10 0 L -8 62 C -4 78, 12 78, 14 60 L 10 0 Z" fill={p.skin} stroke={INK} strokeWidth="3.6" strokeLinejoin="round" />
        </g>
        <g transform={`translate(14 22) rotate(${(-spread * 0.55).toFixed(1)})`}>
          <path d="M -10 0 L -6 56 C -2 70, 12 70, 14 54 L 8 0 Z" fill={p.skin} stroke={INK} strokeWidth="3.6" strokeLinejoin="round" />
        </g>
        {/* Pulgar derecho */}
        <g transform={`translate(34 6) rotate(${(-spread * 1.15).toFixed(1)})`}>
          <path d="M -8 0 C 12 18, 22 44, 6 58 C -6 62, -10 48, -2 24 Z" fill={p.skin} stroke={INK} strokeWidth="3.8" strokeLinejoin="round" />
        </g>
      </g>
    );
  }

  // mode === 'hold': Mano horizontal en primer plano sosteniendo la botella
  const curl = g * 18;
  return (
    <g transform={`translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${rotation.toFixed(2)}) scale(${scale.toFixed(3)})`}>
      {/* Antebrazo/manga entrando desde la izquierda */}
      <path
        d="M -680 -44 L -185 -34 L -185 48 L -680 62 Z"
        fill={p.shirt}
        stroke={INK}
        strokeWidth="4.2"
        strokeLinejoin="round"
      />
      <path d="M -680 18 L -185 20 L -185 48 L -680 62 Z" fill={p.shirtShadow} opacity="0.85" />
      <rect x="-215" y="-42" width="44" height="96" rx="12" fill={p.shirtShadow} stroke={INK} strokeWidth="4.2" />

      {/* Antebrazo piel */}
      <path
        d="M -174 -30 C -120 -26, -72 -18, -22 -14 L -20 44 C -72 44, -120 42, -174 42 Z"
        fill={p.skin}
        stroke={INK}
        strokeWidth="4.2"
        strokeLinejoin="round"
      />
      <path d="M -174 18 L -20 20 L -20 44 L -174 42 Z" fill={p.skinShadow} opacity="0.8" />
      {/* Venas / tendones suaves de la mano de Don Mateo */}
      {role === 'elder' ? (
        <path d="M -146 -4 Q -96 4 -54 -2 M -134 12 Q -88 18 -46 12" stroke={p.skinLine} strokeWidth="2.2" fill="none" opacity="0.45" strokeLinecap="round" />
      ) : null}

      {/* Palma trasera */}
      <path
        d="M -30 -18 C -4 -30, 32 -28, 48 -8 L 46 46 C 24 62, -10 58, -28 42 Z"
        fill={p.skinShadow}
        stroke={INK}
        strokeWidth="4.2"
        strokeLinejoin="round"
      />

      {/* Prop agarrado (botella) */}
      {betweenProp}

      {/* Pulgar rodeando el frente */}
      <path
        d={`M -16 -14 C ${2 - 2} ${-48 + curl * 0.4}, ${38} ${-50 + curl * 0.5}, ${44} ${-26 + curl * 0.4} C ${36} ${-16}, ${12} ${-8}, ${-10} ${-2} Z`}
        fill={p.skin}
        stroke={INK}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <ellipse cx="32" cy={-32 + curl * 0.35} rx="7" ry="5" fill="#F8E7D8" stroke={INK} strokeWidth="2" opacity="0.8" />

      {/* 4 dedos frontales abrazando la botella */}
      {[
        { dy: -16, w: 66, h: 19 },
        { dy: 4, w: 72, h: 20 },
        { dy: 25, w: 66, h: 19 },
        { dy: 44, w: 54, h: 17 },
      ].map((f, idx) => (
        <g key={idx}>
          <path
            d={`M -4 ${f.dy} C ${f.w * 0.55} ${f.dy - 4}, ${f.w} ${f.dy - 2}, ${f.w} ${f.dy + f.h * 0.5} C ${f.w} ${f.dy + f.h}, ${f.w * 0.55} ${f.dy + f.h + 2}, -4 ${f.dy + f.h - 2} Z`}
            fill={p.skin}
            stroke={INK}
            strokeWidth="3.8"
            strokeLinejoin="round"
          />
          <rect
            x={f.w - 14}
            y={f.dy + 4}
            width="9"
            height={f.h - 8}
            rx="3.5"
            fill="#F8E7D8"
            opacity="0.7"
          />
          <line x1={f.w * 0.38} y1={f.dy + 3} x2={f.w * 0.38} y2={f.dy + f.h - 3} stroke={p.skinLine} strokeWidth="2" opacity="0.45" />
        </g>
      ))}
    </g>
  );
};
