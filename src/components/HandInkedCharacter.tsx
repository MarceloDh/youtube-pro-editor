import React, { useId } from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';

export type CharacterAction = 'idle' | 'talk' | 'explain' | 'surprise' | 'walk';

export interface HandInkedCharacterProps {
  action: CharacterAction;
  isTalking?: boolean;
  flipX?: boolean;
  outfitColor?: string;
  /** Color de sombra plana (cel-shading) para el outfit; si se omite se oscurece automáticamente */
  outfitShadowColor?: string;
  x?: number;
  y?: number;
  scale?: number;
  lookX?: number;
  lookY?: number;
}

const INK = '#18181B';
const SKIN = '#FDE6CF';
const SKIN_SHADOW = '#F3C59A';
const PANTS = '#27272A';
const PANTS_SHADOW = '#18181B';
const SHOE = '#F4F4F5';
const SHOE_ACCENT = '#E11D48';

function darkenHex(hex: string, factor = 0.78): string {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return '#1D4ED8';
  const r = Math.max(0, Math.round(parseInt(clean.slice(0, 2), 16) * factor));
  const g = Math.max(0, Math.round(parseInt(clean.slice(2, 4), 16) * factor));
  const b = Math.max(0, Math.round(parseInt(clean.slice(4, 6), 16) * factor));
  return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
}

/**
 * Personaje 2D animado 100% en código SVG estilo "Cómic Indie con Tinta Expresiva (Hand-Inked Cartoon)".
 * - Tinta orgánica `#18181B`, `strokeWidth="3.5"`, round caps/joins
 * - Cel-shading plano de 2 tonos (cero gradientes)
 * - Filtro Boiling Line a ~8 fps (`seed={Math.floor(frame / 4)}`)
 * - Jerarquía de rig SVG con pivotes reales: root -> legLeft/legRight -> armLeft -> torso -> head & armRight
 */
export const HandInkedCharacter: React.FC<HandInkedCharacterProps> = ({
  action = 'idle',
  isTalking,
  flipX = false,
  outfitColor = '#2563EB',
  outfitShadowColor,
  x = 0,
  y = 0,
  scale = 1,
  lookX,
  lookY,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const filterId = `boiling-ink-${useId().replace(/:/g, '')}`;

  const shirtShadow = outfitShadowColor ?? darkenHex(outfitColor, 0.78);
  const talkingActive = isTalking ?? action === 'talk';

  // Respiración constante (incluso en idle)
  const breatheY = Math.sin(frame * 0.12) * 2.5;
  const breatheRot = Math.sin(frame * 0.12) * 1.1;

  // Parpadeo automático: scaleY(0.1) durante 4 frames cada ~110 frames
  const blinkCycle = frame % 110;
  const eyeScaleY = blinkCycle >= 104 && blinkCycle <= 107 ? 0.1 : 1;

  // Springs para entradas expresivas
  const explainSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 190 },
  });

  const surpriseSpring = spring({
    frame,
    fps,
    config: { damping: 9, stiffness: 260, mass: 0.8 },
  });

  // Ciclo de caminata sinusoidal en contra-fase
  const walkPhase = frame * 0.32;
  const walkSwing = action === 'walk' ? Math.sin(walkPhase) : 0;
  const walkBounce = action === 'walk' ? -Math.abs(Math.sin(walkPhase)) * 10 : 0;

  // Rebote vertical sorpresa
  const surpriseJump =
    action === 'surprise' ? -Math.sin(Math.min(1, surpriseSpring) * Math.PI) * 26 - surpriseSpring * 6 : 0;

  // Ángulos de articulaciones por acción
  let torsoRot = breatheRot;
  let headTilt = Math.sin(frame * 0.08) * 2;
  let armLeftRot = 10 + Math.sin(frame * 0.12) * 3;
  let armRightRot = -10 - Math.sin(frame * 0.12) * 3;
  let legLeftRot = 0;
  let legRightRot = 0;
  let browLeftY = 0;
  let browRightY = 0;
  let browLeftRot = 0;
  let browRightRot = 0;
  let eyeScale = 1;
  let pupilOffsetX = lookX ?? 3;
  let pupilOffsetY = lookY ?? 0;

  if (action === 'talk') {
    torsoRot = Math.sin(frame * 0.18) * 3.5;
    headTilt = Math.sin(frame * 0.24) * 5.5;
    armLeftRot = 20 + Math.sin(frame * 0.25) * 22;
    armRightRot = -34 + Math.cos(frame * 0.29) * 28;
    browLeftY = -2 - Math.abs(Math.sin(frame * 0.2)) * 3;
    browRightY = -2 - Math.abs(Math.sin(frame * 0.2)) * 3;
  } else if (action === 'explain') {
    torsoRot = 5 * explainSpring + breatheRot * 0.5;
    headTilt = -4 * explainSpring + Math.sin(frame * 0.14) * 2;
    armLeftRot = 18;
    armRightRot = -112 * explainSpring + Math.sin(frame * 0.22) * 6;
    browLeftY = -6 * explainSpring;
    browRightY = -8 * explainSpring;
    browLeftRot = -8 * explainSpring;
    browRightRot = 5 * explainSpring;
    pupilOffsetX = lookX ?? 5;
  } else if (action === 'surprise') {
    torsoRot = -6 * surpriseSpring;
    headTilt = -7 * surpriseSpring;
    armLeftRot = 132 * surpriseSpring + Math.sin(frame * 0.5) * 4;
    armRightRot = -132 * surpriseSpring - Math.sin(frame * 0.5) * 4;
    eyeScale = 1 + 0.25 * surpriseSpring;
    browLeftY = -12 * surpriseSpring;
    browRightY = -12 * surpriseSpring;
    browLeftRot = -12 * surpriseSpring;
    browRightRot = 12 * surpriseSpring;
    pupilOffsetX = lookX ?? 0;
    pupilOffsetY = lookY ?? -1;
  } else if (action === 'walk') {
    torsoRot = 4 + Math.sin(walkPhase * 2) * 2;
    headTilt = Math.sin(walkPhase) * 3;
    legLeftRot = walkSwing * 28;
    legRightRot = -walkSwing * 28;
    armLeftRot = -walkSwing * 32;
    armRightRot = walkSwing * 32;
    pupilOffsetX = lookX ?? 4;
  }

  // Apertura de boca al hablar con onda compuesta
  const talkOpen = talkingActive
    ? Math.min(1, Math.abs(Math.sin(frame * 0.45) + Math.sin(frame * 0.27)) / 1.8)
    : 0;

  const strokeProps = {
    stroke: INK,
    strokeWidth: 3.5,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };

  return (
    <svg
      width="320"
      height="420"
      viewBox="-160 -360 320 420"
      style={{ overflow: 'visible' }}
    >
      <defs>
        <filter id={filterId} x="-15%" y="-15%" width="130%" height="130%">
          <feTurbulence
            type="turbulence"
            baseFrequency="0.025"
            numOctaves={2}
            seed={Math.floor(frame / 4)}
            result="noise"
          />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale={1.5} />
        </filter>
      </defs>

      {/* Contenedor posicionado + flipX opcional */}
      <g transform={`translate(${x}, ${y}) scale(${flipX ? -scale : scale}, ${scale})`}>
        {/* Sombra elíptica plana en el suelo (sin degradados) */}
        <ellipse
          cx="0"
          cy="14"
          rx={action === 'surprise' ? 56 : 68}
          ry="13"
          fill="#18181B"
          opacity="0.2"
        />

        {/* Grupo raíz del personaje con filtro Boiling Line 8 fps */}
        <g
          id="root"
          filter={`url(#${filterId})`}
          transform={`translate(0, ${breatheY + walkBounce + surpriseJump})`}
        >
          {/* PIERNA IZQUIERDA (pivote cadera: -20, -108) */}
          <g id="legLeft" transform={`translate(-20, -108) rotate(${legLeftRot})`}>
            <path
              d="M -14 0 L -16 86 L 12 86 L 14 0 Z"
              fill={PANTS}
              {...strokeProps}
            />
            {/* Sombra cel-shading pantalón */}
            <path d="M -14 2 L -15 84 L -4 84 L -4 2 Z" fill={PANTS_SHADOW} />
            {/* Zapatilla marcada */}
            <path
              d="M -18 82 L 12 82 Q 34 86 36 106 L -20 106 Q -24 94 -18 82 Z"
              fill={SHOE}
              {...strokeProps}
            />
            <path d="M -20 100 L 36 100 L 35 106 L -20 106 Z" fill={SHOE_ACCENT} {...strokeProps} />
          </g>

          {/* PIERNA DERECHA (pivote cadera: 20, -108) */}
          <g id="legRight" transform={`translate(20, -108) rotate(${legRightRot})`}>
            <path
              d="M -14 0 L -12 86 L 16 86 L 14 0 Z"
              fill={PANTS}
              {...strokeProps}
            />
            <path d="M -13 2 L -11 84 L -2 84 L -3 2 Z" fill={PANTS_SHADOW} />
            <path
              d="M -14 82 L 16 82 Q 38 86 40 106 L -16 106 Q -20 94 -14 82 Z"
              fill={SHOE}
              {...strokeProps}
            />
            <path d="M -16 100 L 40 100 L 39 106 L -16 106 Z" fill={SHOE_ACCENT} {...strokeProps} />
          </g>

          {/* BRAZO IZQUIERDO TRASERO (pivote hombro: -44, -192) */}
          <g id="armLeft" transform={`translate(-44, -192) rotate(${armLeftRot})`}>
            <path
              d="M -14 -4 Q -24 44 -16 88 L 10 88 Q 16 44 12 -4 Z"
              fill={outfitColor}
              {...strokeProps}
            />
            <path d="M -13 0 Q -21 44 -14 86 L -4 86 Q -9 44 -3 0 Z" fill={shirtShadow} />
            {/* Mano */}
            <circle cx="-3" cy="96" r="14" fill={SKIN} {...strokeProps} />
            <path d="M -15 96 A 14 14 0 0 0 -2 109 Q -10 102 -8 86 Z" fill={SKIN_SHADOW} />
          </g>

          {/* TORSO (pivote cintura: 0, -106) */}
          <g id="torso" transform={`translate(0, -106) rotate(${torsoRot})`}>
            {/* Polerón / chaqueta indie */}
            <path
              d="M -46 0 L -50 -86 Q -48 -106 -22 -108 L 22 -108 Q 48 -106 50 -86 L 46 0 Z"
              fill={outfitColor}
              {...strokeProps}
            />
            {/* Sombra lateral cel-shading plana */}
            <path
              d="M -45 -2 L -48 -86 Q -46 -102 -24 -105 L -12 -105 L -16 -2 Z"
              fill={shirtShadow}
            />
            {/* Bolsillo canguro + cordones de polerón */}
            <path
              d="M -26 -42 L 26 -42 L 32 -10 L -32 -10 Z"
              fill={shirtShadow}
              {...strokeProps}
            />
            <line x1="-10" y1="-100" x2="-12" y2="-66" {...strokeProps} />
            <line x1="10" y1="-100" x2="12" y2="-66" {...strokeProps} />

            {/* CABEZA HIJA DEL TORSO (pivote cuello: 0, -108) — ~35% altura total */}
            <g id="head" transform={`translate(0, -108) rotate(${headTilt})`}>
              {/* Cuello */}
              <rect x="-14" y="-20" width="28" height="26" fill={SKIN_SHADOW} {...strokeProps} />

              {/* Orejas */}
              <circle cx="-60" cy="-76" r="14" fill={SKIN_SHADOW} {...strokeProps} />
              <circle cx="60" cy="-76" r="14" fill={SKIN} {...strokeProps} />

              {/* Rostro */}
              <path
                d="M -58 -84 C -60 -144, 60 -144, 58 -84 C 58 -24, 34 -10, 0 -10 C -34 -10, -58 -24, -58 -84 Z"
                fill={SKIN}
                {...strokeProps}
              />
              {/* Cel-shading plano lateral en el rostro */}
              <path
                d="M -56 -84 C -58 -134, -18 -138, -22 -136 C -42 -118, -42 -42, -16 -14 C -40 -18, -56 -34, -56 -84 Z"
                fill={SKIN_SHADOW}
              />

              {/* Cabello con volumen indie */}
              <path
                d="M -62 -86 C -70 -148, -16 -166, 24 -156 C 62 -148, 72 -112, 62 -82 C 44 -108, 12 -116, -16 -110 C -38 -106, -50 -96, -62 -86 Z"
                fill="#18181B"
                {...strokeProps}
              />
              {/* Mechón rebelde */}
              <path
                d="M -18 -154 Q -4 -176 18 -160"
                fill="none"
                {...strokeProps}
              />

              {/* OJOS grandes blancos con pupilas negras + parpadeo automático */}
              <g id="eyes" transform={`translate(0, -78) scale(${eyeScale}, ${eyeScale * eyeScaleY})`}>
                {/* Ojo izquierdo */}
                <ellipse cx="-20" cy="0" rx="14" ry="16" fill="#FFFFFF" {...strokeProps} />
                <circle cx={-20 + pupilOffsetX} cy={pupilOffsetY} r="5.5" fill={INK} />
                <circle cx={-22 + pupilOffsetX} cy={pupilOffsetY - 2} r="1.8" fill="#FFFFFF" />

                {/* Ojo derecho */}
                <ellipse cx="22" cy="0" rx="14" ry="16" fill="#FFFFFF" {...strokeProps} />
                <circle cx={22 + pupilOffsetX} cy={pupilOffsetY} r="5.5" fill={INK} />
                <circle cx={20 + pupilOffsetX} cy={pupilOffsetY - 2} r="1.8" fill="#FFFFFF" />
              </g>

              {/* CEJAS gruesas independientes */}
              <g id="eyebrows">
                <path
                  d="M -35 -102 Q -20 -108 -7 -101"
                  fill="none"
                  stroke={INK}
                  strokeWidth={5.5}
                  strokeLinecap="round"
                  transform={`translate(0, ${browLeftY}) rotate(${browLeftRot}, -21, -104)`}
                />
                <path
                  d="M 9 -101 Q 22 -108 37 -102"
                  fill="none"
                  stroke={INK}
                  strokeWidth={5.5}
                  strokeLinecap="round"
                  transform={`translate(0, ${browRightY}) rotate(${browRightRot}, 23, -104)`}
                />
              </g>

              {/* Nariz orgánica */}
              <path d="M 2 -68 Q 10 -60 2 -54" fill="none" {...strokeProps} />

              {/* BOCA dinámica */}
              <g id="mouth">
                {action === 'surprise' ? (
                  <ellipse
                    cx="2"
                    cy="-34"
                    rx={12 * (0.7 + 0.3 * surpriseSpring)}
                    ry={16 * (0.7 + 0.3 * surpriseSpring)}
                    fill="#991B1B"
                    {...strokeProps}
                  />
                ) : talkingActive && talkOpen > 0.14 ? (
                  <path
                    d={`M -16 -38 Q 2 ${-34 + talkOpen * 4} 20 -38 Q 18 ${-32 + talkOpen * 24} 2 ${-32 + talkOpen * 24} Q -14 ${-32 + talkOpen * 24} -16 -38 Z`}
                    fill="#991B1B"
                    {...strokeProps}
                  />
                ) : (
                  <path
                    d="M -16 -36 Q 2 -24 20 -38"
                    fill="none"
                    {...strokeProps}
                  />
                )}
              </g>
            </g>

            {/* BRAZO DERECHO DELANTERO (hijo del torso, pivote hombro: 44, -88) */}
            <g id="armRight" transform={`translate(44, -88) rotate(${armRightRot})`}>
              <path
                d="M -12 -4 Q -16 44 -10 88 L 16 88 Q 24 44 14 -4 Z"
                fill={outfitColor}
                {...strokeProps}
              />
              <path d="M -11 0 Q -14 44 -9 86 L 0 86 Q -4 44 -1 0 Z" fill={shirtShadow} />
              {/* Mano (con dedo señalando en explain) */}
              {action === 'explain' ? (
                <g transform="translate(3, 96)">
                  <circle cx="0" cy="0" r="13" fill={SKIN} {...strokeProps} />
                  <path
                    d="M 4 8 L 8 30 Q 12 34 16 28 L 12 4"
                    fill={SKIN}
                    {...strokeProps}
                  />
                </g>
              ) : (
                <circle cx="3" cy="96" r="14" fill={SKIN} {...strokeProps} />
              )}
            </g>
          </g>
        </g>
      </g>
    </svg>
  );
};
