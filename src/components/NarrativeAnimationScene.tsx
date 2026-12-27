import React from 'react';
import {
  AbsoluteFill,
  Audio,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { FONTS } from '../fonts';

export type NarrativeSceneId =
  | 'desk_overload'
  | 'rain_walk_to_workshop'
  | 'door_open_workshop'
  | 'carpenter_planing'
  | 'grab_bottle_lift'
  | 'bottle_closeup_water'
  | 'arm_hold_steady'
  | 'arm_tremble_hour'
  | 'arm_collapse_day'
  | 'bottle_drop_table'
  | 'push_bottle_away'
  | 'dawn_walk_free';

interface NarrativeAnimationSceneProps {
  sceneId: NarrativeSceneId;
  cameraShot?: 'wide' | 'medium' | 'closeup';
  beatPhase?: 'start' | 'mid' | 'climax';
  accentText?: string;
  sfxTrigger?: string;
}

const INK = '#18181B';
const STROKE = {
  stroke: INK,
  strokeWidth: 3.8,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

/**
 * Cabeza de Don Mateo (anciano carpintero: cabello blanco, lentes redondos, bigote)
 * o Mateo joven (cabello oscuro, ojeras leves cuando está saturado).
 */
const CharacterHead: React.FC<{
  elder?: boolean;
  tired?: boolean;
  smile?: boolean;
  shock?: boolean;
  x?: number;
  y?: number;
  tilt?: number;
}> = ({ elder = false, tired = false, smile = false, shock = false, x = 0, y = 0, tilt = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt})`}>
    {/* Orejas */}
    <circle cx="-54" cy="4" r="14" fill="#FDE6CF" {...STROKE} />
    <circle cx="54" cy="4" r="14" fill="#F3C59A" {...STROKE} />
    {/* Rostro cel-shading 2 tonos */}
    <circle cx="0" cy="0" r="56" fill="#FDE6CF" {...STROKE} />
    <path d="M 10 -54 A 56 56 0 0 1 10 54 A 42 54 0 0 0 10 -54 Z" fill="#F3C59A" />
    <circle cx="0" cy="0" r="56" fill="none" {...STROKE} />
    {/* Cabello */}
    {elder ? (
      <>
        <path d="M -56 -12 Q -52 -66 0 -64 Q 52 -66 56 -12 Q 44 -34 22 -30 Q 0 -46 -26 -30 Q -44 -34 -56 -12 Z" fill="#E7E5E4" {...STROKE} />
        <path d="M -26 22 Q 0 14 26 22 Q 18 38 0 34 Q -18 38 -26 22 Z" fill="#D6D3D1" {...STROKE} />
      </>
    ) : (
      <path d="M -56 -10 Q -50 -68 2 -64 Q 52 -66 56 -10 Q 38 -36 16 -32 Q -6 -48 -32 -28 Z" fill="#27272A" {...STROKE} />
    )}
    {/* Cejas */}
    <path
      d={shock ? 'M -30 -24 Q -18 -34 -6 -24' : tired ? 'M -30 -18 Q -18 -14 -6 -22' : 'M -30 -20 Q -18 -26 -6 -20'}
      fill="none"
      stroke={elder ? '#A8A29E' : INK}
      strokeWidth="5"
      strokeLinecap="round"
    />
    <path
      d={shock ? 'M 6 -24 Q 18 -34 30 -24' : tired ? 'M 6 -22 Q 18 -14 30 -18' : 'M 6 -20 Q 18 -26 30 -20'}
      fill="none"
      stroke={elder ? '#A8A29E' : INK}
      strokeWidth="5"
      strokeLinecap="round"
    />
    {/* Ojos */}
    <ellipse cx="-18" cy="-4" rx="10" ry={tired ? 7 : 10} fill="#FFFDF8" {...STROKE} strokeWidth={3} />
    <ellipse cx="18" cy="-4" rx="10" ry={tired ? 7 : 10} fill="#FFFDF8" {...STROKE} strokeWidth={3} />
    <circle cx="-17" cy="-4" r="4" fill={INK} />
    <circle cx="19" cy="-4" r="4" fill={INK} />
    {tired ? (
      <>
        <path d="M -27 8 Q -18 14 -9 8" fill="none" stroke="#9A7B6A" strokeWidth="3" strokeLinecap="round" />
        <path d="M 9 8 Q 18 14 27 8" fill="none" stroke="#9A7B6A" strokeWidth="3" strokeLinecap="round" />
      </>
    ) : null}
    {/* Lentes redondos de Don Mateo */}
    {elder ? (
      <>
        <circle cx="-18" cy="-4" r="16" fill="none" stroke="#78350F" strokeWidth="4" />
        <circle cx="18" cy="-4" r="16" fill="none" stroke="#78350F" strokeWidth="4" />
        <line x1="-2" y1="-4" x2="2" y2="-4" stroke="#78350F" strokeWidth="4" />
      </>
    ) : null}
    {/* Boca */}
    {shock ? (
      <ellipse cx="0" cy="26" rx="11" ry="14" fill="#991B1B" {...STROKE} strokeWidth={3.5} />
    ) : smile ? (
      <path d="M -16 26 Q 0 40 16 26" fill="none" {...STROKE} strokeWidth={4} />
    ) : tired ? (
      <path d="M -16 32 Q 0 22 16 32" fill="none" {...STROKE} strokeWidth={4} />
    ) : (
      <path d="M -14 28 Q 0 32 14 28" fill="none" {...STROKE} strokeWidth={4} />
    )}
  </g>
);

const WaterBottleSvg: React.FC<{ x: number; y: number; rot?: number; scale?: number; tiltWater?: number; label?: string }> = ({
  x,
  y,
  rot = 0,
  scale = 1,
  tiltWater = 0,
  label = '500 g',
}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${scale})`}>
    {/* Tapa azul */}
    <rect x="-14" y="-82" width="28" height="16" rx="4" fill="#1D4ED8" {...STROKE} />
    {/* Cuello */}
    <path d="M -12 -66 L 12 -66 L 26 -38 L -26 -38 Z" fill="#E0F2FE" {...STROKE} />
    {/* Cuerpo transparente */}
    <rect x="-28" y="-38" width="56" height="108" rx="12" fill="#E0F2FE" {...STROKE} />
    {/* Agua interna con inclinación física */}
    <g transform={`rotate(${tiltWater} 0 18)`}>
      <path d="M -25 -2 Q 0 6 25 -2 L 25 60 Q 25 68 17 68 L -17 68 Q -25 68 -25 60 Z" fill="#38BDF8" />
      <path d="M 4 -2 Q 16 2 25 -2 L 25 60 Q 25 68 17 68 L 4 68 Z" fill="#0284C7" />
    </g>
    {/* Brillo plano y contorno final */}
    <rect x="-18" y="-26" width="8" height="62" rx="4" fill="#FFFFFF" opacity="0.65" />
    <rect x="-28" y="-38" width="56" height="108" rx="12" fill="none" {...STROKE} />
    {/* Etiqueta */}
    <rect x="-28" y="6" width="56" height="28" fill="#FAF6EE" {...STROKE} strokeWidth={3} />
    <text x="0" y="26" textAnchor="middle" fill={INK} fontSize="16" fontWeight="800" fontFamily={FONTS.display}>
      {label}
    </text>
  </g>
);

export const NarrativeAnimationScene: React.FC<NarrativeAnimationSceneProps> = ({
  sceneId,
  cameraShot = 'medium',
  beatPhase = 'mid',
  accentText,
  sfxTrigger,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const p = Math.min(1, frame / Math.max(1, durationInFrames));
  const boilSeed = Math.floor(frame / 4);
  const breathe = Math.sin(frame * 0.12) * 3;

  // Encuadre cinematográfico según cameraShot
  const shotTransform =
    cameraShot === 'closeup'
      ? `scale(${(1.24 + p * 0.08).toFixed(3)}) translate(0px, -18px)`
      : cameraShot === 'wide'
        ? `scale(${(0.98 + p * 0.05).toFixed(3)})`
        : `scale(${(1.06 + p * 0.06).toFixed(3)})`;

  // SFX automático según escena literal o sfxTrigger
  const defaultSfx =
    sfxTrigger ||
    (sceneId === 'bottle_drop_table'
      ? 'sfx/impact.wav'
      : sceneId === 'push_bottle_away'
        ? 'sfx/swoosh_soft.wav'
        : sceneId === 'desk_overload'
          ? 'sfx/notify.wav'
          : sceneId === 'door_open_workshop'
            ? 'sfx/bell_phase.wav'
            : sceneId === 'grab_bottle_lift'
              ? 'sfx/pop.wav'
              : sceneId === 'arm_tremble_hour'
                ? 'sfx/tick.wav'
                : 'sfx/swoosh_soft.wav');

  // Fondo según momento dramático
  const isNight =
    sceneId === 'desk_overload' ||
    sceneId === 'rain_walk_to_workshop' ||
    sceneId === 'arm_collapse_day';
  const isWarmWorkshop =
    sceneId === 'door_open_workshop' ||
    sceneId === 'carpenter_planing' ||
    sceneId === 'grab_bottle_lift' ||
    sceneId === 'bottle_closeup_water' ||
    sceneId === 'arm_hold_steady' ||
    sceneId === 'arm_tremble_hour' ||
    sceneId === 'bottle_drop_table' ||
    sceneId === 'push_bottle_away';
  const bg = isNight ? '#1E293B' : sceneId === 'dawn_walk_free' ? '#FDE68A' : isWarmWorkshop ? '#F5E6D3' : '#EFE7D8';

  const renderAction = () => {
    // 1. Mateo en su escritorio saturado de notificaciones
    if (sceneId === 'desk_overload') {
      const alerts = [
        { x: 580, y: 220, txt: 'REUNIÓN URGENTE', d: 0 },
        { x: 1120, y: 190, txt: '38 MENSAJES', d: 8 },
        { x: 540, y: 390, txt: '¿Y TU FUTURO?', d: 16 },
        { x: 1160, y: 360, txt: 'NO LLEGAS', d: 24 },
      ];
      return (
        <>
          <rect x="0" y="0" width="1920" height="820" fill="#1E293B" />
          {/* Ventana nocturna */}
          <rect x="130" y="120" width="320" height="420" fill="#0F172A" {...STROKE} strokeWidth={6} />
          <line x1="290" y1="120" x2="290" y2="540" stroke="#334155" strokeWidth="6" />
          <circle cx="210" cy="210" r="34" fill="#FEF3C7" />
          {/* Escritorio y lámpara */}
          <polygon points="960,210 1320,810 600,810" fill="#FDE68A" opacity="0.14" />
          <rect x="260" y="760" width="1400" height="44" fill="#78350F" {...STROKE} strokeWidth={6} />
          <rect x="330" y="804" width="36" height="276" fill="#451A03" {...STROKE} strokeWidth={6} />
          <rect x="1554" y="804" width="36" height="276" fill="#451A03" {...STROKE} strokeWidth={6} />
          {/* Mateo saturado */}
          <g transform={`translate(960 ${565 + breathe})`}>
            <rect x="-86" y="74" width="172" height="145" rx="22" fill="#334155" {...STROKE} strokeWidth={6} />
            <CharacterHead tired tilt={Math.sin(frame * 0.25) * 4} />
            {/* Brazos llevados a la cabeza */}
            <path d="M -82 105 Q -130 15 -58 -24" fill="none" stroke="#334155" strokeWidth="36" strokeLinecap="round" />
            <path d="M 82 105 Q 130 15 58 -24" fill="none" stroke="#334155" strokeWidth="36" strokeLinecap="round" />
          </g>
          {/* Laptop */}
          <polygon points="840,760 1080,760 1110,690 810,690" fill="#475569" {...STROKE} strokeWidth={6} />
          <rect x="838" y="698" width="244" height="12" fill="#38BDF8" opacity="0.7" />
          {/* Notificaciones apilándose */}
          {alerts.map((a, idx) => {
            const hit = spring({ frame: Math.max(0, frame - a.d), fps, config: { damping: 12, stiffness: 240 } });
            return (
              <g key={idx} transform={`translate(${a.x} ${a.y + (1 - hit) * -50}) scale(${0.7 + hit * 0.3})`} opacity={hit}>
                <rect x="-150" y="-44" width="300" height="88" fill="#FAF6EE" {...STROKE} strokeWidth={5} />
                <rect x="-150" y="-44" width="26" height="88" fill="#DC2626" />
                <text x="12" y="10" textAnchor="middle" fill={INK} fontSize="26" fontWeight="800" fontFamily={FONTS.display}>
                  {a.txt}
                </text>
              </g>
            );
          })}
        </>
      );
    }

    // 2. Caminando bajo lluvia hacia el taller iluminado
    if (sceneId === 'rain_walk_to_workshop') {
      const walkX = 360 + p * 680;
      const stepBob = Math.abs(Math.sin(frame * 0.25)) * 12;
      const legSwing = Math.sin(frame * 0.25) * 24;
      return (
        <>
          <rect x="0" y="0" width="1920" height="860" fill="#1E293B" />
          <rect x="0" y="860" width="1920" height="220" fill="#0F172A" />
          <line x1="0" y1="860" x2="1920" y2="860" stroke={INK} strokeWidth="6" />
          {/* Taller al fondo con ventana cálida */}
          <rect x="1220" y="340" width="520" height="520" fill="#78350F" {...STROKE} strokeWidth={7} />
          <polygon points="1180,350 1480,220 1780,350" fill="#451A03" {...STROKE} strokeWidth={7} />
          <rect x="1310" y="480" width="190" height="210" fill="#FCD34D" {...STROKE} strokeWidth={6} />
          <polygon points="1310,690 1500,690 1620,860 1120,860" fill="#FDE68A" opacity="0.22" />
          <rect x="1555" y="560" width="120" height="300" fill="#451A03" {...STROKE} strokeWidth={6} />
          {/* Mateo caminando con paraguas o abrigo */}
          <g transform={`translate(${walkX} ${615 - stepBob})`}>
            <line x1="-22" y1="160" x2={-22 - legSwing} y2="245" stroke="#0F172A" strokeWidth="26" strokeLinecap="round" />
            <line x1="22" y1="160" x2={22 + legSwing} y2="245" stroke="#0F172A" strokeWidth="26" strokeLinecap="round" />
            <rect x="-56" y="42" width="112" height="132" rx="18" fill="#334155" {...STROKE} strokeWidth={6} />
            <CharacterHead tired tilt={5} />
          </g>
          {/* Lluvia diagonal */}
          {Array.from({ length: 34 }, (_, i) => {
            const rx = ((i * 89 + frame * 18) % 2100) - 100;
            const ry = ((i * 137 + frame * 36) % 1080);
            return <line key={i} x1={rx} y1={ry} x2={rx - 22} y2={ry + 54} stroke="#93C5FD" strokeWidth="3.5" opacity="0.45" strokeLinecap="round" />;
          })}
        </>
      );
    }

    // 3. Puerta abriéndose con haz de luz dorada
    if (sceneId === 'door_open_workshop') {
      const open = spring({ frame, fps, config: { damping: 18, stiffness: 90 } });
      const doorW = 360 * (1 - open * 0.72);
      return (
        <>
          <rect x="0" y="0" width="1920" height="1080" fill="#451A03" />
          {/* Interior cálido brillante */}
          <rect x="660" y="130" width="600" height="790" fill="#FEF3C7" {...STROKE} strokeWidth={8} />
          {/* Haz de luz hacia el espectador */}
          <polygon points="660,920 1260,920 1620,1080 300,1080" fill="#FCD34D" opacity={0.18 + open * 0.35} />
          {/* Hoja de puerta girando */}
          <rect x="660" y="130" width={Math.max(40, doorW)} height="790" fill="#78350F" {...STROKE} strokeWidth={7} />
          <circle cx={660 + Math.max(20, doorW - 36)} cy="540" r="14" fill="#FACC15" {...STROKE} />
          {/* Silueta serena de Don Mateo al fondo */}
          <g transform={`translate(990 ${560 + breathe * 0.6}) scale(0.92)`} opacity={0.25 + open * 0.75}>
            <rect x="-66" y="56" width="132" height="190" rx="18" fill="#78350F" {...STROKE} strokeWidth={6} />
            <CharacterHead elder smile />
          </g>
        </>
      );
    }

    // 4. Don Mateo cepillando madera con virutas saltando
    if (sceneId === 'carpenter_planing') {
      const strokeX = Math.sin(frame * 0.18) * 140;
      return (
        <>
          <rect x="0" y="0" width="1920" height="820" fill="#F5E6D3" />
          <polygon points="180,80 560,80 1260,820 680,820" fill="#FFFDF8" opacity="0.34" />
          <rect x="180" y="80" width="380" height="320" fill="#E0F2FE" {...STROKE} strokeWidth={6} />
          <rect x="0" y="820" width="1920" height="260" fill="#C4B5A0" />
          <line x1="0" y1="820" x2="1920" y2="820" stroke={INK} strokeWidth="6" />
          {/* Don Mateo */}
          <g transform={`translate(760 ${500 + breathe})`}>
            <rect x="-78" y="64" width="156" height="250" rx="22" fill="#92400E" {...STROKE} strokeWidth={6} />
            <rect x="-62" y="106" width="124" height="195" fill="#B45309" {...STROKE} strokeWidth={5} />
            <CharacterHead elder smile tilt={6} />
          </g>
          {/* Banco de carpintero */}
          <rect x="520" y="700" width="960" height="58" fill="#92400E" {...STROKE} strokeWidth={7} />
          <rect x="610" y="758" width="46" height="190" fill="#78350F" {...STROKE} strokeWidth={6} />
          <rect x="1344" y="758" width="46" height="190" fill="#78350F" {...STROKE} strokeWidth={6} />
          {/* Tabla de madera + cepillo en movimiento */}
          <rect x="740" y="662" width="560" height="38" fill="#D97706" {...STROKE} strokeWidth={5} />
          <g transform={`translate(${1010 + strokeX} 640)`}>
            <rect x="-68" y="-22" width="136" height="44" rx="8" fill="#3F3F46" {...STROKE} strokeWidth={5} />
            <rect x="-20" y="-48" width="40" height="28" rx="6" fill="#78350F" {...STROKE} strokeWidth={4} />
          </g>
          {/* Virutas saltando en arco */}
          {[0, 1, 2, 3].map((i) => {
            const cyc = ((frame * 0.08 + i * 0.25) % 1);
            const sx = 990 + strokeX + cyc * (80 + i * 26);
            const sy = 620 - Math.sin(cyc * Math.PI) * (95 + i * 18);
            return <circle key={i} cx={sx} cy={sy} r={10 - cyc * 4} fill="#FDE68A" {...STROKE} strokeWidth={3} />;
          })}
        </>
      );
    }

    // 5. ACCIÓN LITERAL: Don Mateo agarra la botella y la levanta (pegada a su mano real!)
    if (sceneId === 'grab_bottle_lift') {
      const lift = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14, stiffness: 120 } });
      const armRot = 36 - lift * 36; // baja hacia la mesa -> extiende horizontal
      return (
        <>
          <rect x="0" y="0" width="1920" height="820" fill="#F5E6D3" />
          <polygon points="150,70 510,70 1180,820 620,820" fill="#FFFDF8" opacity="0.32" />
          <rect x="0" y="820" width="1920" height="260" fill="#C4B5A0" />
          <line x1="0" y1="820" x2="1920" y2="820" stroke={INK} strokeWidth="6" />
          {/* Banco */}
          <rect x="860" y="700" width="760" height="54" fill="#92400E" {...STROKE} strokeWidth={7} />
          <rect x="930" y="754" width="42" height="190" fill="#78350F" {...STROKE} strokeWidth={6} />
          <rect x="1510" y="754" width="42" height="190" fill="#78350F" {...STROKE} strokeWidth={6} />
          {/* Don Mateo */}
          <g transform={`translate(760 ${490 + breathe})`}>
            <rect x="-80" y="64" width="160" height="265" rx="22" fill="#92400E" {...STROKE} strokeWidth={6} />
            <rect x="-64" y="106" width="128" height="205" fill="#B45309" {...STROKE} strokeWidth={5} />
            <CharacterHead elder smile tilt={-3} />
            {/* Brazo pivoteado en hombro derecho + botella ANCLADA dentro de la mano */}
            <g transform={`translate(66 96) rotate(${armRot})`}>
              <rect x="0" y="-20" width="290" height="40" rx="20" fill="#92400E" {...STROKE} strokeWidth={6} />
              <WaterBottleSvg x={312} y={-24} rot={-armRot} scale={1.18} tiltWater={Math.sin(frame * 0.2) * 8 * lift} />
              <circle cx="305" cy="0" r="26" fill="#FDE6CF" {...STROKE} strokeWidth={5} />
            </g>
          </g>
        </>
      );
    }

    // 6. Primer plano de la botella con agua oscilando
    if (sceneId === 'bottle_closeup_water') {
      const wave = Math.sin(frame * 0.18) * 10;
      return (
        <>
          <rect x="0" y="0" width="1920" height="1080" fill="#EFE7D8" />
          <circle cx="960" cy="540" r="360" fill="#E0F2FE" opacity="0.55" />
          <WaterBottleSvg x={960} y={555 + breathe * 1.4} scale={3.45} tiltWater={wave} label="500 g" />
          <text x="960" y="965" textAnchor="middle" fill="#78350F" fontSize="54" fontWeight="700" fontFamily={FONTS.serifDisplay}>
            “¿Cuánto pesa esta botella?”
          </text>
        </>
      );
    }

    // 7, 8, 9. Sostener 1 minuto (firme) -> 1 hora (tiembla) -> 1 día (colapsa)
    if (sceneId === 'arm_hold_steady' || sceneId === 'arm_tremble_hour' || sceneId === 'arm_collapse_day') {
      const isHour = sceneId === 'arm_tremble_hour';
      const isDay = sceneId === 'arm_collapse_day';
      const shakeX = isHour ? Math.sin(frame * 1.3) * 8 : isDay ? Math.sin(frame * 1.7) * 12 : 0;
      const shakeY = isHour ? Math.cos(frame * 1.5) * 6 : isDay ? Math.cos(frame * 1.9) * 10 : 0;
      const droop = isDay ? 34 + p * 22 : isHour ? 8 : 0;
      const clockLabel = isDay ? '24 HORAS' : isHour ? '1 HORA' : '1 MINUTO';
      const clockColor = isDay ? '#EF4444' : isHour ? '#D97706' : '#0F766E';
      return (
        <>
          <rect x="0" y="0" width="1920" height="860" fill={isDay ? '#1E293B' : isHour ? '#FEF3C7' : '#F5E6D3'} />
          <rect x="0" y="860" width="1920" height="220" fill={isDay ? '#0F172A' : '#C4B5A0'} />
          <line x1="0" y1="860" x2="1920" y2="860" stroke={INK} strokeWidth="6" />
          {/* Reloj superior */}
          <g transform="translate(1480 240)">
            <circle cx="0" cy="0" r="108" fill="#FAF6EE" {...STROKE} strokeWidth={7} />
            <line x1="0" y1="0" x2="0" y2="-70" stroke={INK} strokeWidth="10" strokeLinecap="round" transform={`rotate(${frame * (isDay ? 16 : isHour ? 8 : 3)})`} />
            <line x1="0" y1="0" x2="54" y2="0" stroke={clockColor} strokeWidth="7" strokeLinecap="round" />
            <text x="0" y="160" textAnchor="middle" fill={clockColor} fontSize="42" fontWeight="800" fontFamily={FONTS.display}>
              {clockLabel}
            </text>
          </g>
          {/* Personaje sosteniendo */}
          <g transform={`translate(660 ${470 + breathe})`}>
            <rect x="-80" y="64" width="160" height="320" rx="22" fill="#92400E" {...STROKE} strokeWidth={6} />
            <CharacterHead elder tired={isHour || isDay} shock={isDay} tilt={isDay ? 14 : isHour ? 6 : 0} />
            <g transform={`translate(68 96) rotate(${droop}) translate(${shakeX} ${shakeY})`}>
              <rect x="0" y="-22" width="360" height="44" rx="22" fill="#92400E" {...STROKE} strokeWidth={6} />
              <circle cx="378" cy="0" r="28" fill="#FDE6CF" {...STROKE} strokeWidth={5} />
              <WaterBottleSvg x={386} y={-24} rot={-droop * 0.6} scale={1.25} tiltWater={shakeX * 1.4} />
              {(isHour || isDay) ? (
                <>
                  <circle cx="18" cy="-54" r="28" fill="none" stroke="#EF4444" strokeWidth="7" strokeDasharray="16 10" opacity={0.55 + Math.sin(frame * 0.45) * 0.4} />
                  <path d="M 320 -95 L 340 -70" stroke="#38BDF8" strokeWidth="8" strokeLinecap="round" />
                </>
              ) : null}
            </g>
          </g>
        </>
      );
    }

    // 10. ACCIÓN LITERAL CATÁRTICA: abrir la mano y soltar la botella sobre la mesa
    if (sceneId === 'bottle_drop_table') {
      const tDrop = Math.min(1, frame / 22);
      const yFall = tDrop * tDrop; // gravedad real
      const bounce = frame > 22 ? Math.abs(Math.sin((frame - 22) * 0.45)) * Math.exp(-(frame - 22) / 10) * 58 : 0;
      const bottleY = 395 + yFall * 228 - bounce;
      const hitWave = Math.max(0, Math.min(1, (frame - 22) / 18));
      return (
        <>
          <rect x="0" y="0" width="1920" height="820" fill="#F5E6D3" />
          <polygon points="220,60 660,60 1320,820 760,820" fill="#FFFDF8" opacity="0.38" />
          {/* Mesa de madera */}
          <rect x="340" y="704" width="1240" height="62" fill="#92400E" {...STROKE} strokeWidth={8} />
          <rect x="440" y="766" width="52" height="260" fill="#78350F" {...STROKE} strokeWidth={7} />
          <rect x="1428" y="766" width="52" height="260" fill="#78350F" {...STROKE} strokeWidth={7} />
          {/* Mano abierta soltando desde arriba */}
          <g transform={`translate(960 ${250 - Math.min(1, frame / 18) * 32})`}>
            <rect x="-110" y="-180" width="60" height="190" rx="28" fill="#92400E" {...STROKE} strokeWidth={6} />
            <circle cx="-44" cy="18" r="42" fill="#FDE6CF" {...STROKE} strokeWidth={6} />
            {/* Dedos abriéndose */}
            <line x1="-12" y1="6" x2={26 + tDrop * 16} y2={26 + tDrop * 18} stroke="#FDE6CF" strokeWidth="22" strokeLinecap="round" />
            <line x1="-4" y1="24" x2={34 + tDrop * 20} y2={58 + tDrop * 10} stroke="#FDE6CF" strokeWidth="20" strokeLinecap="round" />
          </g>
          {/* Botella cayendo y rebotando */}
          <WaterBottleSvg x={960} y={bottleY} scale={1.38} tiltWater={bounce * 0.4} rot={frame > 22 ? Math.sin((frame - 22) * 0.5) * Math.exp(-(frame - 22) / 10) * 12 : 0} />
          {/* Ondas de impacto al tocar la mesa */}
          {frame >= 22 ? (
            <ellipse
              cx="960"
              cy="698"
              rx={56 + hitWave * 210}
              ry={12 + hitWave * 28}
              fill="none"
              stroke="#B45309"
              strokeWidth={10 * (1 - hitWave)}
              opacity={1 - hitWave}
            />
          ) : null}
        </>
      );
    }

    // 11. Empujar la botella lejos suavemente (brazo conectado desde el borde izquierdo)
    if (sceneId === 'push_bottle_away') {
      const slide = spring({ frame: Math.max(0, frame - 6), fps, config: { damping: 18, stiffness: 85 } });
      const bottleX = 820 + slide * 520;
      const handX = 720 + slide * 440;
      return (
        <>
          <rect x="0" y="0" width="1920" height="820" fill="#FEF3C7" />
          <polygon points="1080,60 1560,60 1820,820 820,820" fill="#FFFDF8" opacity="0.45" />
          <rect x="260" y="704" width="1400" height="62" fill="#92400E" {...STROKE} strokeWidth={8} />
          <rect x="360" y="766" width="52" height="260" fill="#78350F" {...STROKE} strokeWidth={7} />
          <rect x="1508" y="766" width="52" height="260" fill="#78350F" {...STROKE} strokeWidth={7} />
          {/* Brazo continuo desde fuera de cuadro */}
          <g transform={`translate(${handX} 620)`}>
            <rect x="-1200" y="-28" width="1200" height="56" rx="28" fill="#92400E" {...STROKE} strokeWidth={6} />
            <rect x="-62" y="-32" width="46" height="64" rx="8" fill="#B45309" {...STROKE} strokeWidth={5} />
            <circle cx="8" cy="0" r="34" fill="#FDE6CF" {...STROKE} strokeWidth={6} />
          </g>
          {/* Botella deslizándose */}
          <WaterBottleSvg x={bottleX} y={624} scale={1.32} tiltWater={-14 * (1 - slide)} />
          <line x1="760" y1="686" x2={bottleX - 50} y2="686" stroke="#B45309" strokeWidth="7" strokeDasharray="16 12" />
        </>
      );
    }

    // 12. Mateo saliendo libre al amanecer
    const walkX = 560 + p * 740;
    const step = Math.sin(frame * 0.22) * 20;
    const bob = Math.abs(Math.sin(frame * 0.22)) * 10;
    return (
      <>
        <rect x="0" y="0" width="1920" height="840" fill="#FDE68A" />
        <circle cx="1440" cy="540" r="220" fill="#FB923C" opacity="0.88" />
        <rect x="0" y="840" width="1920" height="240" fill="#78350F" />
        <line x1="0" y1="840" x2="1920" y2="840" stroke={INK} strokeWidth="6" />
        <g transform={`translate(${walkX} ${590 - bob})`}>
          <line x1="-22" y1="160" x2={-22 - step} y2="250" stroke="#1E293B" strokeWidth="26" strokeLinecap="round" />
          <line x1="22" y1="160" x2={22 + step} y2="250" stroke="#1E293B" strokeWidth="26" strokeLinecap="round" />
          <rect x="-58" y="42" width="116" height="132" rx="18" fill="#0F766E" {...STROKE} strokeWidth={6} />
          <CharacterHead smile tilt={-3} />
        </g>
      </>
    );
  };

  const useLightText = isNight || sceneId === 'door_open_workshop' || sceneId === 'dawn_walk_free';
  const titleColor = useLightText ? '#FFFDF8' : INK;
  const titleShadow = useLightText ? '4px 4px 0 #09090B' : 'none';
  const topLabel =
    sceneId === 'bottle_closeup_water' ||
    sceneId === 'bottle_drop_table' ||
    sceneId === 'push_bottle_away' ||
    sceneId === 'carpenter_planing' ||
    sceneId === 'grab_bottle_lift';

  return (
    <AbsoluteFill style={{ backgroundColor: bg, overflow: 'hidden' }}>
      <Audio src={staticFile(defaultSfx)} volume={0.34} />
      <AbsoluteFill style={{ transform: shotTransform, transformOrigin: 'center center' }}>
        <svg width="1920" height="1080" viewBox="0 0 1920 1080">
          <defs>
            <filter id={`boil-narr-${sceneId}-${beatPhase}`}>
              <feTurbulence type="turbulence" baseFrequency="0.022" numOctaves="2" seed={boilSeed} result="turb" />
              <feDisplacementMap in="SourceGraphic" in2="turb" scale="1.4" />
            </filter>
          </defs>
          <g filter={`url(#boil-narr-${sceneId}-${beatPhase})`}>{renderAction()}</g>
        </svg>
      </AbsoluteFill>
      {accentText ? (
        <div
          style={{
            position: 'absolute',
            left: 96,
            ...(topLabel ? { top: 64 } : { bottom: 72 }),
            fontFamily: FONTS.serifDisplay,
            fontSize: 54,
            fontWeight: 800,
            color: titleColor,
            textShadow: titleShadow,
            letterSpacing: '-0.02em',
          }}
        >
          {accentText}
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
