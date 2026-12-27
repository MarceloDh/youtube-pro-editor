import React, { useId } from 'react';
import {
  AbsoluteFill,
  Audio,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { FONTS } from '../fonts';
import {
  INK,
  StudioCharacter,
  StudioHeroHand,
  StudioWaterBottle,
} from './StudioSvgRig';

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

const DUST_SEEDS = Array.from({ length: 26 }, (_, i) => ({
  x: (i * 137.5) % 100,
  y: (i * 73.1) % 100,
  r: 2.2 + (i % 4) * 1.4,
  spd: 0.25 + (i % 5) * 0.14,
  phase: i * 1.7,
}));

const RAIN_SEEDS = Array.from({ length: 64 }, (_, i) => ({
  x: (i * 53.7) % 120,
  y: (i * 39.3) % 100,
  len: 36 + (i % 4) * 18,
  spd: 24 + (i % 5) * 10,
  far: i % 3 === 0,
}));

const SKYLINE = [
  { x: 0, w: 68, h: 170 },
  { x: 64, w: 84, h: 255 },
  { x: 142, w: 58, h: 195 },
  { x: 196, w: 94, h: 300 },
  { x: 286, w: 72, h: 215 },
  { x: 352, w: 90, h: 270 },
];

/** Elementos arquitectónicos comunes del taller de Don Mateo */
const WorkshopWallBack: React.FC<{ wallTone?: string; plankTone?: string; beamColor?: string }> = ({
  wallTone = '#EADCC3',
  plankTone = '#DECBA8',
  beamColor = '#5C3A21',
}) => (
  <g>
    {/* Pared base */}
    <rect x="-40" y="-40" width="2000" height="820" fill={wallTone} />
    {/* Tablas horizontales sutiles */}
    {Array.from({ length: 9 }, (_, i) => (
      <g key={i}>
        <rect x="-40" y={180 + i * 68} width="2000" height="32" fill={plankTone} opacity="0.34" />
        <line x1="-40" y1={180 + i * 68} x2="1960" y2={180 + i * 68} stroke={beamColor} strokeWidth="2" opacity="0.16" />
      </g>
    ))}
    {/* Vigas del techo */}
    <rect x="-40" y="0" width="2000" height="58" fill={beamColor} stroke={INK} strokeWidth="3.5" />
    <rect x="-40" y="38" width="2000" height="20" fill="#422816" opacity="0.7" />
    <rect x="260" y="54" width="46" height="720" fill={beamColor} stroke={INK} strokeWidth="3.5" />
    <rect x="290" y="54" width="16" height="720" fill="#422816" opacity="0.6" />
    <rect x="1630" y="54" width="46" height="720" fill={beamColor} stroke={INK} strokeWidth="3.5" />
    <rect x="1660" y="54" width="16" height="720" fill="#422816" opacity="0.6" />
    {/* Escuadras diagonales de viga */}
    <path d="M 306 58 L 410 58 L 306 162 Z" fill={beamColor} stroke={INK} strokeWidth="3.2" />
    <path d="M 1630 58 L 1526 58 L 1630 162 Z" fill={beamColor} stroke={INK} strokeWidth="3.2" />
    {/* Piso de madera */}
    <rect x="-40" y="760" width="2000" height="360" fill="#8C623E" stroke={INK} strokeWidth="3.5" />
    <rect x="-40" y="760" width="2000" height="32" fill="#6F4B2D" />
    {Array.from({ length: 8 }, (_, i) => (
      <line key={i} x1="-40" y1={818 + i * 44} x2="1960" y2={818 + i * 44} stroke="#593A21" strokeWidth="2.5" opacity="0.45" />
    ))}
  </g>
);

const WorkshopPegboard: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x="0" y="0" width="380" height="230" rx="8" fill="#B8966C" stroke={INK} strokeWidth="3.5" />
    <rect x="0" y="196" width="380" height="34" rx="4" fill="#9E7C54" opacity="0.55" />
    {/* Serrucho */}
    <g transform="translate(36 44) rotate(6)">
      <path d="M 0 0 L 175 18 L 175 56 L 0 42 Z" fill="#CBD5E1" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <path d="M 0 42 L 175 56 L 168 62 L 154 54 L 140 60 L 126 52 L 112 58 L 98 50 L 84 56 L 70 48 L 56 54 L 42 46 L 28 52 L 14 44 Z" fill="#94A3B8" stroke={INK} strokeWidth="2" />
      <rect x="-42" y="-4" width="48" height="48" rx="10" fill="#7C3F23" stroke={INK} strokeWidth="3.2" />
      <circle cx="-20" cy="20" r="9" fill="#B8966C" stroke={INK} strokeWidth="2.4" />
    </g>
    {/* Formones */}
    {[248, 286, 324].map((cx, i) => (
      <g key={i} transform={`translate(${cx} 36)`}>
        <rect x="-8" y="0" width="16" height="58" rx="5" fill={i === 1 ? '#B45309' : '#7C4A2B'} stroke={INK} strokeWidth="2.8" />
        <rect x="-5" y="58" width="10" height="86" fill="#CBD5E1" stroke={INK} strokeWidth="2.6" />
        <line x1="-5" y1="138" x2="5" y2="138" stroke={INK} strokeWidth="2" />
      </g>
    ))}
    {/* Escuadra de carpintero */}
    <path d="M 46 130 L 198 130 L 198 152 L 68 152 L 68 202 L 46 202 Z" fill="#64748B" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
    {/* Mazo de madera */}
    <g transform="translate(154 176) rotate(-18)">
      <rect x="-26" y="-14" width="52" height="28" rx="5" fill="#854D27" stroke={INK} strokeWidth="3" />
      <rect x="-6" y="14" width="12" height="46" rx="4" fill="#D6B588" stroke={INK} strokeWidth="2.6" />
    </g>
  </g>
);

const WorkshopClock: React.FC<{ x: number; y: number; minutes: number; label?: string }> = ({
  x,
  y,
  minutes,
  label,
}) => {
  const minAngle = (minutes % 60) * 6;
  const hrAngle = (3 + minutes / 60) * 30;
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle cx="0" cy="0" r="88" fill="#5C3A21" stroke={INK} strokeWidth="4" />
      <circle cx="0" cy="0" r="72" fill="#FAF5EA" stroke={INK} strokeWidth="3" />
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i * 30 * Math.PI) / 180;
        return (
          <line
            key={i}
            x1={Math.sin(a) * 52}
            y1={-Math.cos(a) * 52}
            x2={Math.sin(a) * 64}
            y2={-Math.cos(a) * 64}
            stroke={INK}
            strokeWidth={i % 3 === 0 ? '4.5' : '2.5'}
            strokeLinecap="round"
          />
        );
      })}
      {/* Manecilla hora */}
      <g transform={`rotate(${hrAngle.toFixed(1)})`}>
        <line x1="0" y1="6" x2="0" y2="-36" stroke={INK} strokeWidth="6" strokeLinecap="round" />
      </g>
      {/* Manecilla minuto */}
      <g transform={`rotate(${minAngle.toFixed(1)})`}>
        <line x1="0" y1="8" x2="0" y2="-54" stroke="#B45309" strokeWidth="4.2" strokeLinecap="round" />
      </g>
      <circle cx="0" cy="0" r="7" fill="#C99A3B" stroke={INK} strokeWidth="2.5" />
      {label ? (
        <g transform="translate(0 124)">
          <rect x="-78" y="-22" width="156" height="36" rx="8" fill="#FAF5EA" stroke={INK} strokeWidth="3" />
          <text
            x="0"
            y="3"
            textAnchor="middle"
            fontFamily="Georgia, serif"
            fontSize="22"
            fontWeight="700"
            fill="#9A3412"
          >
            {label}
          </text>
        </g>
      ) : null}
    </g>
  );
};

const OakWorkbench: React.FC<{ x: number; y: number; width: number; showVise?: boolean }> = ({
  x,
  y,
  width,
  showVise = true,
}) => (
  <g transform={`translate(${x} ${y})`}>
    {/* Sombra bajo el banco */}
    <ellipse cx={width / 2} cy="252" rx={width * 0.48} ry="18" fill="#0C0A09" opacity="0.28" />
    {/* Patas traseras */}
    <rect x="64" y="54" width="38" height="190" fill="#5C3A21" stroke={INK} strokeWidth="3.5" />
    <rect x={width - 102} y="54" width="38" height="190" fill="#5C3A21" stroke={INK} strokeWidth="3.5" />
    {/* Travesaño inferior */}
    <rect x="52" y="182" width={width - 104} height="26" fill="#6F4728" stroke={INK} strokeWidth="3.2" />
    {/* Patas delanteras */}
    <rect x="34" y="58" width="44" height="196" fill="#784D2B" stroke={INK} strokeWidth="3.5" />
    <rect x={width - 78} y="58" width="44" height="196" fill="#784D2B" stroke={INK} strokeWidth="3.5" />
    {/* Superficie gruesa de roble */}
    <path d={`M -18 0 L ${width + 18} 0 L ${width + 26} 28 L -26 28 Z`} fill="#B07A48" stroke={INK} strokeWidth="3.6" strokeLinejoin="round" />
    <rect x="-26" y="28" width={width + 52} height="34" fill="#8C5932" stroke={INK} strokeWidth="3.6" />
    {/* Vetas de madera */}
    <path d={`M 20 12 Q ${width * 0.3} 6, ${width * 0.6} 14 T ${width - 20} 10`} fill="none" stroke="#6E4424" strokeWidth="2.2" opacity="0.55" />
    <path d={`M 8 44 Q ${width * 0.4} 38, ${width * 0.72} 46 T ${width - 16} 42`} fill="none" stroke="#5C371C" strokeWidth="2" opacity="0.55" />
    {/* Prensa de madera clásica */}
    {showVise ? (
      <g transform="translate(88 18)">
        <rect x="0" y="16" width="128" height="44" rx="5" fill="#6B4226" stroke={INK} strokeWidth="3.2" />
        <circle cx="64" cy="38" r="10" fill="#475569" stroke={INK} strokeWidth="2.8" />
        <line x1="16" y1="38" x2="112" y2="38" stroke="#94A3B8" strokeWidth="6" strokeLinecap="round" />
        <circle cx="16" cy="38" r="7" fill="#334155" stroke={INK} strokeWidth="2.2" />
        <circle cx="112" cy="38" r="7" fill="#334155" stroke={INK} strokeWidth="2.2" />
      </g>
    ) : null}
  </g>
);

const WorkshopWindow: React.FC<{ x: number; y: number; w: number; h: number; warm?: boolean }> = ({
  x,
  y,
  w,
  h,
  warm = true,
}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x="-12" y="-12" width={w + 24} height={h + 24} rx="4" fill="#5C3A21" stroke={INK} strokeWidth="3.6" />
    <rect x="0" y="0" width={w} height={h} fill={warm ? '#FFF3C4' : '#1E293B'} stroke={INK} strokeWidth="3" />
    {/* Árboles suaves afuera */}
    {warm ? (
      <g opacity="0.55">
        <ellipse cx={w * 0.25} cy={h * 0.85} rx={w * 0.3} ry={h * 0.26} fill="#93A371" />
        <ellipse cx={w * 0.78} cy={h * 0.88} rx={w * 0.32} ry={h * 0.28} fill="#7E915B" />
      </g>
    ) : null}
    {/* Parteluces 6 paneles */}
    <line x1={w / 2} y1="0" x2={w / 2} y2={h} stroke="#5C3A21" strokeWidth="10" />
    <line x1="0" y1={h / 3} x2={w} y2={h / 3} stroke="#5C3A21" strokeWidth="9" />
    <line x1="0" y1={(h * 2) / 3} x2={w} y2={(h * 2) / 3} stroke="#5C3A21" strokeWidth="9" />
    <rect x="-20" y={h + 6} width={w + 40} height="18" rx="4" fill="#70492B" stroke={INK} strokeWidth="3.2" />
  </g>
);

/**
 * Escena narrativa animada 100% en CÓDIGO SVG de nivel estudio (CERO imágenes generadas por IA).
 * Garantiza 100% monetización segura en YouTube + estética editorial de novela gráfica animada.
 */
export const NarrativeAnimationScene: React.FC<NarrativeAnimationSceneProps> = ({
  sceneId,
  cameraShot = 'medium',
  beatPhase = 'mid',
  accentText,
  sfxTrigger,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const uid = useId().replace(/:/g, '');
  const t = Math.min(1, frame / Math.max(1, durationInFrames));

  const boilId = `studio-boil-${uid}`;
  const blurId = `studio-blur-${uid}`;

  // Cámara cinematográfica viva (nunca fija)
  const baseScale = cameraShot === 'closeup' ? 1.12 : cameraShot === 'wide' ? 1.0 : 1.05;
  const zoomDelta = beatPhase === 'climax' ? 0.055 : 0.04;
  let camX = beatPhase === 'start' ? -12 + t * 24 : beatPhase === 'climax' ? 10 - t * 20 : 0;
  let camY = (t - 0.5) * -8;
  let camExtraScale = 0;

  const isRain = sceneId === 'rain_walk_to_workshop' || sceneId === 'door_open_workshop';
  const isStrain = sceneId === 'arm_tremble_hour' || sceneId === 'arm_collapse_day';
  const isDrop = sceneId === 'bottle_drop_table';
  const isDesk = sceneId === 'desk_overload';
  const isDawn = sceneId === 'dawn_walk_free';
  const isDarkScene =
    sceneId === 'desk_overload' ||
    sceneId === 'rain_walk_to_workshop' ||
    sceneId === 'door_open_workshop' ||
    sceneId === 'arm_collapse_day';

  if (isStrain) {
    const amp = sceneId === 'arm_collapse_day' ? 4.2 : 2.8;
    camX += Math.sin(frame * 1.45) * amp;
    camY += Math.cos(frame * 1.85) * (amp * 0.7);
  }

  // Física de impacto real al caer la botella
  if (isDrop && frame >= 24) {
    const df = frame - 24;
    const hitSpring = spring({ frame: df, fps, config: { damping: 10, stiffness: 320, mass: 0.7 } });
    const decay = Math.exp(-df / 8);
    camExtraScale = hitSpring * 0.045 * decay;
    camX += Math.sin(df * 3.1) * 6 * decay;
    camY += Math.cos(df * 4.0) * 5 * decay;
  }

  const defaultSfx =
    sfxTrigger ||
    (isDrop
      ? 'sfx/impact.wav'
      : sceneId === 'push_bottle_away'
        ? 'sfx/swoosh_soft.wav'
        : isDesk
          ? 'sfx/notify.wav'
          : sceneId === 'door_open_workshop'
            ? 'sfx/bell_phase.wav'
            : sceneId === 'grab_bottle_lift'
              ? 'sfx/pop.wav'
              : isStrain
                ? 'sfx/tick.wav'
                : 'sfx/swoosh_soft.wav');

  const textFade = spring({
    frame: Math.max(0, frame - 4),
    fps,
    config: { damping: 18, stiffness: 130 },
  });

  // Render específico de cada una de las 12 escenas literales
  const renderScene = () => {
    switch (sceneId) {
      case 'desk_overload': {
        const cards = [
          { label: 'Reunión 8:00 AM', x: 520, y: 206, w: 320, delay: 4, col: '#DC2626' },
          { label: '48 mensajes sin leer', x: 1185, y: 196, w: 368, delay: 14, col: '#D97706' },
          { label: '¿Y tu futuro?', x: 470, y: 368, w: 290, delay: 22, col: '#7C3AED' },
          { label: 'No vas a llegar', x: 1225, y: 356, w: 318, delay: 30, col: '#DC2626' },
        ];
        return (
          <g>
            {/* Habitación nocturna */}
            <rect x="-40" y="-40" width="2000" height="1160" fill="#182232" />
            <rect x="-40" y="-40" width="2000" height="760" fill="#1F2C40" />
            {/* Ventana grande con skyline nocturno y lluvia */}
            <g transform="translate(106 86)">
              <rect x="-12" y="-12" width="444" height="444" fill="#111827" stroke={INK} strokeWidth="4" />
              <rect x="0" y="0" width="420" height="420" fill="#0F172A" />
              {/* Luna */}
              <circle cx="330" cy="78" r="28" fill="#FEF3C7" opacity="0.88" />
              <circle cx="342" cy="70" r="25" fill="#0F172A" />
              {/* Edificios */}
              {SKYLINE.map((b, i) => (
                <g key={i}>
                  <rect x={b.x} y={420 - b.h} width={b.w} height={b.h} fill="#1E293B" stroke="#0B1120" strokeWidth="2" />
                  {[0, 1, 2].map((row) => (
                    <rect
                      key={row}
                      x={b.x + 14 + ((i + row) % 2) * 18}
                      y={420 - b.h + 26 + row * 48}
                      width="14"
                      height="18"
                      fill="#FDE68A"
                      opacity={(i + row) % 3 === 0 ? 0.8 : 0.25}
                    />
                  ))}
                </g>
              ))}
              {/* Gotas sobre el vidrio */}
              {Array.from({ length: 18 }, (_, i) => {
                const gx = (i * 29 + 15) % 400;
                const gy = ((i * 53 + frame * 4.5) % 420);
                return <line key={i} x1={gx} y1={gy} x2={gx - 6} y2={gy + 20} stroke="#93C5FD" strokeWidth="2" opacity="0.45" />;
              })}
              {/* Persianas superiores */}
              {Array.from({ length: 4 }, (_, i) => (
                <rect key={i} x="0" y={i * 14} width="420" height="7" fill="#334155" stroke={INK} strokeWidth="1.5" />
              ))}
              {/* Cruce de ventana */}
              <line x1="210" y1="0" x2="210" y2="420" stroke="#111827" strokeWidth="10" />
              <line x1="0" y1="210" x2="420" y2="210" stroke="#111827" strokeWidth="10" />
            </g>

            {/* Estante de libros en pared derecha */}
            <g transform="translate(1390 190)">
              <rect x="0" y="76" width="380" height="20" fill="#5C3A21" stroke={INK} strokeWidth="3.5" />
              {[
                { x: 24, w: 32, h: 74, c: '#7F1D1D' },
                { x: 60, w: 26, h: 66, c: '#1E3A5F' },
                { x: 90, w: 38, h: 76, c: '#78350F' },
                { x: 132, w: 28, h: 62, c: '#334155' },
                { x: 164, w: 34, h: 70, c: '#3F6212' },
              ].map((bk, i) => (
                <rect key={i} x={bk.x} y={76 - bk.h} width={bk.w} height={bk.h} fill={bk.c} stroke={INK} strokeWidth="2.8" />
              ))}
            </g>

            {/* Haz cálido diagonal de la lámpara */}
            <polygon points="1340,368 620,760 1560,760 1420,382" fill="#FDE68A" opacity="0.14" />

            {/* Mateo sentado y abrumado detrás del escritorio */}
            <StudioCharacter
              role="young"
              x={940}
              y={882}
              scale={1.45}
              facing={1}
              expression="tired"
              frame={frame}
              lean={18}
              headTilt={18}
              lookX={0.1}
              lookY={0.7}
              hideLegs
              leftArm={{ shoulder: -44, elbow: -108, grip: 0.7 }}
              rightArm={{ shoulder: -28, elbow: -116, grip: 0.8 }}
            />

            {/* Escritorio de madera en primer plano */}
            <rect x="240" y="704" width="1440" height="44" rx="4" fill="#6D4529" stroke={INK} strokeWidth="4" />
            <rect x="240" y="748" width="1440" height="330" fill="#4A2E1B" stroke={INK} strokeWidth="4" />
            {/* Pila de libros */}
            <g transform="translate(360 634)">
              <rect x="0" y="42" width="176" height="28" rx="4" fill="#991B1B" stroke={INK} strokeWidth="3.2" />
              <rect x="14" y="16" width="160" height="26" rx="4" fill="#1D4ED8" stroke={INK} strokeWidth="3.2" />
              <rect x="6" y="-8" width="148" height="24" rx="4" fill="#B45309" stroke={INK} strokeWidth="3.2" />
            </g>
            {/* Taza con vapor animado */}
            <g transform="translate(1204 652)">
              <rect x="0" y="0" width="44" height="52" rx="6" fill="#E7E5E4" stroke={INK} strokeWidth="3.2" />
              <path d="M 44 10 C 62 10, 62 36, 44 36" fill="none" stroke={INK} strokeWidth="5" />
              {[0, 1].map((s) => {
                const sy = -14 - ((frame * 0.9 + s * 22) % 44);
                return (
                  <path
                    key={s}
                    d={`M ${14 + s * 16} ${sy} Q ${22 + s * 14} ${sy - 14}, ${12 + s * 16} ${sy - 28}`}
                    fill="none"
                    stroke="#E2E8F0"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    opacity={Math.max(0, 1 + sy / 58)}
                  />
                );
              })}
            </g>
            {/* Laptop encendida proyectando luz fría */}
            <g transform="translate(800 590)">
              <polygon points="0,114 280,114 252,-32 28,-32" fill="#38BDF8" opacity={0.14 + Math.sin(frame * 0.4) * 0.04} />
              <rect x="34" y="6" width="212" height="106" rx="8" fill="#1E293B" stroke={INK} strokeWidth="3.6" />
              <rect x="44" y="16" width="192" height="86" rx="4" fill="#38BDF8" opacity="0.72" />
              <rect x="10" y="106" width="260" height="14" rx="5" fill="#475569" stroke={INK} strokeWidth="3.4" />
            </g>
            {/* Lámpara de arquitecto articulada */}
            <g transform="translate(1390 704)">
              <ellipse cx="0" cy="-6" rx="52" ry="12" fill="#334155" stroke={INK} strokeWidth="3.4" />
              <line x1="0" y1="-12" x2="36" y2="-180" stroke="#94A3B8" strokeWidth="10" strokeLinecap="round" />
              <line x1="36" y1="-180" x2="-46" y2="-332" stroke="#94A3B8" strokeWidth="10" strokeLinecap="round" />
              <circle cx="36" cy="-180" r="9" fill="#C99A3B" stroke={INK} strokeWidth="3" />
              <path d="M -86 -356 L -12 -320 L -60 -292 L -116 -336 Z" fill="#C99A3B" stroke={INK} strokeWidth="3.4" strokeLinejoin="round" />
              <ellipse cx="-82" cy="-314" rx="22" ry="8" fill="#FEF08A" />
            </g>

            {/* Tarjetas de notificación flotantes con spring */}
            {cards.map((c, i) => {
              const p = spring({ frame: Math.max(0, frame - c.delay), fps, config: { damping: 14, stiffness: 190 } });
              const bob = Math.sin(frame * 0.09 + i) * 6;
              return (
                <g
                  key={i}
                  transform={`translate(${c.x} ${(c.y + bob + (1 - p) * 28).toFixed(1)}) scale(${p.toFixed(3)})`}
                  opacity={Math.min(1, p)}
                >
                  <rect x={-c.w / 2} y="-36" width={c.w} height="72" rx="14" fill="#FAF5EA" stroke={INK} strokeWidth="3.6" />
                  <circle cx={-c.w / 2 + 36} cy="0" r="14" fill={c.col} stroke={INK} strokeWidth="2.8" />
                  <text x={-c.w / 2 + 64} y="8" fontFamily="Georgia, serif" fontSize="24" fontWeight="700" fill="#18181B">
                    {c.label}
                  </text>
                </g>
              );
            })}
          </g>
        );
      }

      case 'rain_walk_to_workshop': {
        const walkX = 360 + t * 500;
        return (
          <g>
            {/* Cielo tormentoso en 3 bandas planas */}
            <rect x="-40" y="-40" width="2000" height="580" fill="#172033" />
            <rect x="-40" y="300" width="2000" height="280" fill="#233047" />
            {/* Siluetas de casas lejanas */}
            <path
              d="M -40 580 L -40 390 L 140 350 L 320 400 L 520 340 L 720 388 L 940 355 L 1160 408 L 1160 580 Z"
              fill="#111827"
            />
            {/* Calle empedrada húmeda en perspectiva */}
            <rect x="-40" y="640" width="2000" height="480" fill="#1F2937" stroke={INK} strokeWidth="3.5" />
            <rect x="-40" y="640" width="2000" height="76" fill="#2D3748" />
            {/* Adoquines */}
            {Array.from({ length: 6 }, (_, r) =>
              Array.from({ length: 14 }, (_, c) => (
                <rect
                  key={`${r}-${c}`}
                  x={c * 148 + (r % 2) * 70 - 30}
                  y={742 + r * 58}
                  width="112"
                  height="32"
                  rx="8"
                  fill="#293548"
                  opacity="0.65"
                />
              )),
            )}

            {/* Fachada del taller de Don Mateo a la derecha */}
            <g transform="translate(1150 220)">
              {/* Techo de tejas */}
              <polygon points="-50,90 420,-40 820,90" fill="#5C2D1B" stroke={INK} strokeWidth="4" />
              <line x1="-20" y1="78" x2="790" y2="78" stroke="#3F1E12" strokeWidth="10" />
              {/* Muro */}
              <rect x="0" y="88" width="760" height="480" fill="#4A3628" stroke={INK} strokeWidth="4" />
              <rect x="0" y="88" width="120" height="480" fill="#3A291E" />
              {/* Letrero colgante */}
              <g transform="translate(210 112)">
                <line x1="20" y1="-24" x2="20" y2="12" stroke={INK} strokeWidth="4" />
                <line x1="200" y1="-24" x2="200" y2="12" stroke={INK} strokeWidth="4" />
                <rect x="0" y="10" width="220" height="58" rx="6" fill="#D6B588" stroke={INK} strokeWidth="3.5" />
                <text x="110" y="48" textAnchor="middle" fontFamily="Georgia, serif" fontSize="24" fontWeight="700" fill="#3E2723">
                  TALLER MATEO
                </text>
              </g>
              {/* Ventana cálida encendida */}
              <WorkshopWindow x={120} y={220} w={250} h={200} warm />
              {/* Resplandor ámbar hacia afuera */}
              <polygon points="120,420 370,420 480,680 -120,680" fill="#FDE68A" opacity="0.18" />
              {/* Puerta de madera pesada */}
              <rect x="460" y="210" width="190" height="358" fill="#6D4226" stroke={INK} strokeWidth="4" />
              <circle cx="496" cy="398" r="10" fill="#C99A3B" stroke={INK} strokeWidth="2.8" />
            </g>

            {/* Charco con reflejo dorado animado */}
            <ellipse cx="1360" cy="884" rx="280" ry="38" fill="#FDE68A" opacity="0.24" />
            <ellipse
              cx={1360}
              cy={884}
              rx={52 + ((frame * 2.2) % 90)}
              ry={8 + ((frame * 0.4) % 14)}
              fill="none"
              stroke="#FEF3C7"
              strokeWidth="2.8"
              opacity={Math.max(0, 1 - ((frame * 2.2) % 90) / 90)}
            />

            {/* Farola de hierro con halo */}
            <g transform="translate(880 180)">
              <rect x="-10" y="60" width="20" height="450" fill="#18181B" stroke={INK} strokeWidth="3" />
              <path d="M -36 16 L 36 16 L 26 70 L -26 70 Z" fill="#FDE68A" stroke={INK} strokeWidth="3.5" />
              <circle cx="0" cy="44" r="118" fill="#FDE68A" opacity="0.16" />
            </g>

            {/* Mateo caminando bajo la lluvia con ciclo de 2 segmentos */}
            <StudioCharacter
              role="young"
              x={walkX}
              y={888}
              scale={1.36}
              facing={1}
              expression="tired"
              frame={frame}
              lean={10}
              headTilt={10}
              walkPhase={frame * 0.24}
            />
          </g>
        );
      }

      case 'door_open_workshop': {
        const doorOpen = spring({ frame: Math.max(0, frame - 6), fps, config: { damping: 16, stiffness: 90 } });
        const doorScaleX = 1 - doorOpen * 0.72;
        return (
          <g>
            {/* Exterior nocturno */}
            <rect x="-40" y="-40" width="2000" height="1160" fill="#2A1F18" />
            {/* Marco e interior luminoso */}
            <rect x="650" y="130" width="660" height="710" fill="#F9E3B4" stroke={INK} strokeWidth="4" />
            {/* Interior visible detrás de la puerta */}
            <g clipPath="none">
              <rect x="650" y="130" width="660" height="530" fill="#E8D4B0" />
              <rect x="650" y="660" width="660" height="180" fill="#8C623E" />
              <rect x="650" y="130" width="660" height="44" fill="#5C3A21" />
              {/* Estante interior */}
              <rect x="700" y="290" width="220" height="18" fill="#6F4728" stroke={INK} strokeWidth="3" />
              <rect x="730" y="232" width="44" height="58" fill="#B45309" stroke={INK} strokeWidth="2.6" />
              <rect x="786" y="246" width="62" height="44" fill="#7C4A2B" stroke={INK} strokeWidth="2.6" />
              {/* Don Mateo dando la bienvenida */}
              <StudioCharacter
                role="elder"
                x={1060}
                y={836}
                scale={1.4}
                facing={-1}
                expression="smile"
                frame={frame}
                rightArm={{ shoulder: -54, elbow: -38, grip: 0.1 }}
                leftArm={{ shoulder: 12, elbow: -10, grip: 0.2 }}
              />
            </g>

            {/* Hoja de puerta girando hacia adentro con spring */}
            <g transform={`translate(650 130) scale(${doorScaleX.toFixed(3)} 1)`}>
              <rect x="0" y="0" width="660" height="710" fill="#5C361E" stroke={INK} strokeWidth="4" />
              <rect x="44" y="48" width="572" height="280" fill="#472814" stroke={INK} strokeWidth="3" />
              <rect x="44" y="374" width="572" height="292" fill="#472814" stroke={INK} strokeWidth="3" />
              <circle cx="584" cy="358" r="18" fill="#C99A3B" stroke={INK} strokeWidth="3.5" />
            </g>

            {/* Luz dorada derramándose hacia afuera */}
            <polygon points="650,840 1310,840 1720,1080 180,1080" fill="#FEF3C7" opacity={(0.24 * doorOpen).toFixed(2)} />

            {/* Piso exterior */}
            <rect x="-40" y="840" width="2000" height="280" fill="#231D1A" stroke={INK} strokeWidth="3.5" />
            {/* Mateo entrando desde la izquierda */}
            <StudioCharacter
              role="young"
              x={430}
              y={940}
              scale={1.58}
              facing={1}
              expression="curious"
              frame={frame}
              headTilt={-4}
              leftArm={{ shoulder: 8, elbow: -12 }}
              rightArm={{ shoulder: -18, elbow: -26 }}
            />
          </g>
        );
      }

      case 'carpenter_planing': {
        const strokePhase = frame * 0.14;
        const planeX = 830 + Math.sin(strokePhase) * 145;
        return (
          <g>
            <WorkshopWallBack />
            <WorkshopWindow x={150} y={136} w={300} h={340} warm />
            <WorkshopPegboard x={1180} y={162} />
            {/* Haces diagonales de sol */}
            <polygon points="150,136 450,136 1240,860 680,860" fill="#FEF08A" opacity="0.16" />

            {/* Don Mateo detrás del banco inclinado sobre el cepillo */}
            <StudioCharacter
              role="elder"
              x={planeX - 96}
              y={882}
              scale={1.52}
              facing={1}
              expression="serene"
              frame={frame}
              lean={18 + Math.sin(strokePhase) * 6}
              headTilt={10}
              lookX={0.5}
              lookY={0.5}
              hideLegs
              leftArm={{ shoulder: -46 + Math.sin(strokePhase) * 12, elbow: -16, grip: 0.9 }}
              rightArm={{ shoulder: -62 + Math.sin(strokePhase) * 14, elbow: -10, grip: 0.9 }}
            />

            {/* Banco de carpintero */}
            <OakWorkbench x={420} y={644} width={1080} showVise />

            {/* Tablón de pino sobre el banco */}
            <rect x="520" y="612" width="840" height="32" rx="4" fill="#D4A373" stroke={INK} strokeWidth="3.4" />
            <line x1="540" y1="628" x2="1340" y2="628" stroke="#A67449" strokeWidth="2.4" />

            {/* Cepillo manual vintage en movimiento */}
            <g transform={`translate(${planeX.toFixed(1)} 564)`}>
              <rect x="-58" y="20" width="128" height="32" rx="5" fill="#7C3F23" stroke={INK} strokeWidth="3.4" />
              <rect x="-44" y="0" width="18" height="28" rx="6" fill="#5C2D18" stroke={INK} strokeWidth="3" />
              <path d="M 10 -12 L 26 -12 L 8 24 L -4 24 Z" fill="#CBD5E1" stroke={INK} strokeWidth="2.8" />
              <circle cx="48" cy="14" r="14" fill="#5C2D18" stroke={INK} strokeWidth="3" />
            </g>

            {/* Virutas doradas parabólicas saltando */}
            {[0, 1, 2, 3, 4].map((i) => {
              const p = ((frame * 0.08 + i * 0.2) % 1);
              const sx = planeX + 24 + p * (95 + i * 26);
              const sy = 568 - Math.sin(p * Math.PI) * (58 + i * 16);
              return (
                <path
                  key={i}
                  d={`M ${sx.toFixed(1)} ${sy.toFixed(1)} q 14 -18 22 0 q -4 14 -14 10`}
                  fill="none"
                  stroke="#F3D5A5"
                  strokeWidth="6"
                  strokeLinecap="round"
                  opacity={1 - p * 0.8}
                />
              );
            })}
          </g>
        );
      }

      case 'grab_bottle_lift': {
        // Coreografía real de 3 pasos: bajar mano -> agarrar -> levantar horizontalmente
        const phase = Math.min(1, t * 1.15);
        const reach = Math.min(1, phase / 0.38);
        const lift = Math.max(0, Math.min(1, (phase - 0.38) / 0.62));
        const shoulderDeg = -28 - reach * 22 - lift * 40;
        const elbowDeg = -18 + reach * 8 + lift * 10;
        const slosh = lift > 0 ? Math.sin(frame * 0.28) * (7 * lift + 2) : 1.5;

        return (
          <g>
            <WorkshopWallBack />
            <WorkshopWindow x={120} y={132} w={250} h={310} warm />
            <WorkshopPegboard x={1280} y={154} />
            <polygon points="120,132 370,132 1080,820 560,820" fill="#FEF08A" opacity="0.14" />

            {/* Mateo joven sentado en taburete mirando con curiosidad */}
            <g transform="translate(1330 740)">
              <rect x="-56" y="0" width="112" height="22" rx="6" fill="#784D2B" stroke={INK} strokeWidth="3.5" />
              <line x1="-38" y1="22" x2="-52" y2="174" stroke="#5C3A21" strokeWidth="14" strokeLinecap="round" />
              <line x1="38" y1="22" x2="52" y2="174" stroke="#5C3A21" strokeWidth="14" strokeLinecap="round" />
            </g>
            <StudioCharacter
              role="young"
              x={1330}
              y={882}
              scale={1.36}
              facing={-1}
              expression="curious"
              frame={frame}
              seated
              lean={6}
              lookX={0.6}
            />

            {/* Banco de trabajo */}
            <OakWorkbench x={640} y={662} width={470} showVise={false} />

            {/* Botella reposando en mesa antes de levantar */}
            {lift < 0.02 ? (
              <StudioWaterBottle x={860} y={598} scale={0.95} sloshPhase={frame * 0.1} sloshAmp={2} />
            ) : null}

            {/* Don Mateo levantando la botella con brazo articulado (sin solapar el banco) */}
            <StudioCharacter
              role="elder"
              x={510}
              y={916}
              scale={1.48}
              facing={1}
              expression="serene"
              frame={frame}
              lean={4 * (1 - lift)}
              leftArm={{ shoulder: 10, elbow: -14 }}
              rightArm={{
                shoulder: shoulderDeg,
                elbow: elbowDeg,
                grip: phase > 0.34 ? 0.92 : 0.2,
              }}
              handProp={
                lift >= 0.02 ? (
                  <g transform={`rotate(${(-(shoulderDeg + elbowDeg)).toFixed(1)})`}>
                    <StudioWaterBottle x={2} y={-8} scale={0.86} sloshPhase={frame * 0.22} sloshAmp={slosh} />
                  </g>
                ) : null
              }
            />
          </g>
        );
      }

      case 'bottle_closeup_water': {
        const bobY = Math.sin(frame * 0.08) * 14;
        const tilt = Math.sin(frame * 0.09) * 4.5;
        return (
          <g>
            {/* Fondo cálido desenfocado del taller (profundidad de campo cinematográfica) */}
            <g filter={`url(#${blurId})`}>
              <WorkshopWallBack wallTone="#E7D6B8" />
              <WorkshopWindow x={180} y={100} w={360} h={420} warm />
              <WorkshopPegboard x={1220} y={160} />
              <polygon points="180,100 540,100 1320,1080 540,1080" fill="#FEF08A" opacity="0.22" />
            </g>
            <rect x="-40" y="-40" width="2000" height="1160" fill="#1C1917" opacity="0.16" />

            {/* Mano detallada en primer plano agarrando la botella */}
            <StudioHeroHand
              x={960}
              y={560 + bobY}
              scale={1.85}
              rotation={tilt * 0.35}
              grip={0.92}
              role="elder"
              mode="hold"
              betweenProp={
                <StudioWaterBottle
                  x={12}
                  y={-76}
                  scale={1.72}
                  rotation={-tilt * 0.4}
                  sloshPhase={frame * 0.16}
                  sloshAmp={9.5}
                  labelOffsetY={-22}
                />
              }
            />
          </g>
        );
      }

      case 'arm_hold_steady': {
        return (
          <g>
            <WorkshopWallBack />
            <WorkshopWindow x={1380} y={128} w={300} h={340} warm />
            <WorkshopClock x={1020} y={250} minutes={1 + t} label="1 MINUTO" />
            <OakWorkbench x={920} y={716} width={720} showVise={false} />
            <StudioCharacter
              role="elder"
              x={590}
              y={924}
              scale={1.58}
              facing={1}
              expression="serene"
              frame={frame}
              leftArm={{ shoulder: 10, elbow: -12 }}
              rightArm={{ shoulder: -88, elbow: -2, grip: 0.92 }}
              handProp={
                <g transform="rotate(90)">
                  <StudioWaterBottle x={0} y={-8} scale={0.9} sloshPhase={frame * 0.12} sloshAmp={3.2} />
                </g>
              }
            />
          </g>
        );
      }

      case 'arm_tremble_hour': {
        const shake = 0.72 + Math.sin(frame * 0.35) * 0.25;
        return (
          <g>
            <WorkshopWallBack wallTone="#E5CAA8" plankTone="#D6B18B" />
            <WorkshopClock x={1300} y={250} minutes={58 + t * 4} label="1 HORA" />
            {/* Tensión cálida en la pared */}
            <rect x="-40" y="-40" width="2000" height="1160" fill="#9A3412" opacity={0.08 + Math.sin(frame * 0.28) * 0.04} />

            {/* Líneas cómic editoriales de vibración alrededor del brazo */}
            <g transform="translate(940 536)" stroke="#B45309" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.72">
              <path d="M -80 -44 Q -20 -66 40 -42" />
              <path d="M -70 46 Q -10 68 50 44" />
              <path d="M 96 -74 L 122 -90" />
              <path d="M 104 60 L 130 76" />
            </g>

            <StudioCharacter
              role="elder"
              x={640}
              y={1048}
              scale={1.96}
              facing={1}
              expression="strain"
              frame={frame}
              lean={6}
              headTilt={8}
              strainShake={shake}
              sweatAmount={1}
              hideLegs
              leftArm={{ shoulder: 18, elbow: -26 }}
              rightArm={{ shoulder: -84, elbow: 6, grip: 1 }}
              handProp={
                <g transform="rotate(78)">
                  <StudioWaterBottle x={0} y={-6} scale={0.94} sloshPhase={frame * 0.55} sloshAmp={11} />
                </g>
              }
            />
          </g>
        );
      }

      case 'arm_collapse_day': {
        return (
          <g>
            {/* Atmósfera pesada y dramática pizarra/ámbar */}
            <rect x="-40" y="-40" width="2000" height="1160" fill="#2A2624" />
            <rect x="-40" y="760" width="2000" height="360" fill="#1C1917" stroke={INK} strokeWidth="3.5" />
            <WorkshopClock x={1360} y={248} minutes={0} label="UN DÍA ENTERO" />
            {/* Líneas verticales de peso sobre el brazo */}
            {Array.from({ length: 7 }, (_, i) => (
              <line
                key={i}
                x1={840 + i * 56}
                y1={140 + ((frame * 1.6 + i * 35) % 140)}
                x2={840 + i * 56}
                y2={310 + ((frame * 1.6 + i * 35) % 140)}
                stroke="#F59E0B"
                strokeWidth="3.5"
                opacity="0.3"
                strokeLinecap="round"
              />
            ))}
            {/* Sombra alargada dramática */}
            <ellipse cx="760" cy="924" rx="340" ry="26" fill="#09090B" opacity="0.58" />

            <StudioCharacter
              role="elder"
              x={640}
              y={924}
              scale={1.58}
              facing={1}
              expression="strain"
              frame={frame}
              lean={16}
              headTilt={18}
              strainShake={1}
              sweatAmount={1}
              leftArm={{ shoulder: 18, elbow: -22 }}
              rightArm={{ shoulder: -54, elbow: 22, grip: 1 }}
              handProp={
                <g transform="rotate(32)">
                  <StudioWaterBottle x={0} y={-6} scale={0.9} sloshPhase={frame * 0.6} sloshAmp={12} />
                </g>
              }
            />
          </g>
        );
      }

      case 'bottle_drop_table': {
        // Física real de gravedad + rebote en frame 24
        const releaseF = 12;
        const impactF = 24;
        const openGrip = frame < releaseF ? 0.92 : Math.max(0, 0.92 - (frame - releaseF) / 7);
        const startY = 396;
        const tableRestY = 640;
        let bottleY = startY;
        let bottleRot = 0;
        let sloshAmp = 3;

        if (frame >= releaseF && frame < impactF) {
          const u = (frame - releaseF) / (impactF - releaseF);
          bottleY = startY + u * u * (tableRestY - startY);
          bottleRot = u * 8;
          sloshAmp = 6 + u * 8;
        } else if (frame >= impactF) {
          const df = frame - impactF;
          const bounce = Math.abs(Math.sin(df * 0.45)) * Math.exp(-df / 9) * 38;
          bottleY = tableRestY - bounce;
          bottleRot = Math.sin(df * 0.55) * Math.exp(-df / 10) * 14;
          sloshAmp = 14 * Math.exp(-df / 14) + 2;
        }

        const waveProgress = frame >= impactF ? Math.min(1, (frame - impactF) / 22) : 0;

        return (
          <g>
            <WorkshopWallBack />
            <polygon points="100,0 600,0 1380,820 560,820" fill="#FEF08A" opacity="0.16" />
            <OakWorkbench x={280} y={760} width={1360} showVise={false} />

            {/* Onda expansiva de impacto en madera */}
            {waveProgress > 0 && waveProgress < 1 ? (
              <ellipse
                cx="960"
                cy="774"
                rx={90 + waveProgress * 390}
                ry={18 + waveProgress * 44}
                fill="none"
                stroke="#FEF3C7"
                strokeWidth={6 * (1 - waveProgress)}
                opacity={(1 - waveProgress) * 0.85}
              />
            ) : null}

            {/* Partículas de aserrín al impacto */}
            {frame >= impactF && frame < impactF + 26
              ? Array.from({ length: 10 }, (_, i) => {
                  const df = frame - impactF;
                  const dir = i % 2 === 0 ? 1 : -1;
                  const px = 960 + dir * (38 + i * 16 + df * 6.5);
                  const py = 758 - Math.sin((df / 26) * Math.PI) * (36 + (i % 4) * 20);
                  return (
                    <circle
                      key={i}
                      cx={px}
                      cy={py}
                      r={4 + (i % 3) * 2}
                      fill="#F3D5A5"
                      opacity={Math.max(0, 1 - df / 26)}
                    />
                  );
                })
              : null}

            {/* Mano abierta desde arriba soltando */}
            <StudioHeroHand
              x={960}
              y={294 - (frame >= releaseF ? Math.min(48, (frame - releaseF) * 4) : 0)}
              scale={1.48}
              grip={openGrip}
              role="elder"
              mode="drop"
            />

            {/* Botella cayendo y rebotando sobre la mesa */}
            <StudioWaterBottle
              x={960}
              y={bottleY}
              scale={1.82}
              rotation={bottleRot}
              sloshPhase={frame * 0.35}
              sloshAmp={sloshAmp}
            />
          </g>
        );
      }

      case 'push_bottle_away': {
        // Deslizamiento continuo suave con desaceleración por fricción
        const ease = 1 - Math.pow(1 - t, 2.3);
        const pushX = 640 + ease * 460;
        const slosh = 8 * (1 - ease * 0.65);

        return (
          <g>
            <WorkshopWallBack wallTone="#F3E5C8" plankTone="#E6D2AE" />
            {/* Rayo dorado de alivio que se ensancha */}
            <polygon points={`${280 - ease * 120},0 ${880 + ease * 260},0 1760,900 420,900`} fill="#FEF08A" opacity={0.18 + ease * 0.14} />
            <OakWorkbench x={240} y={724} width={1440} showVise={false} />

            {/* Líneas sutiles de deslizamiento sobre madera */}
            <line
              x1={600}
              y1={734}
              x2={pushX + 120}
              y2={734}
              stroke="#FEF3C7"
              strokeWidth="4"
              strokeDasharray="18 14"
              opacity="0.55"
            />

            {/* Mano empujando continuamente desde la izquierda */}
            <StudioHeroHand x={pushX - 2} y={626} scale={1.55} role="elder" mode="push" />

            {/* Botella deslizándose hacia la derecha */}
            <StudioWaterBottle
              x={pushX + 148}
              y={606}
              scale={1.82}
              rotation={ease < 0.85 ? -3.5 * (1 - ease) : 0}
              sloshPhase={frame * 0.24}
              sloshAmp={slosh}
            />
          </g>
        );
      }

      case 'dawn_walk_free': {
        const walkX = 480 + t * 560;
        return (
          <g>
            {/* Cielo de amanecer editorial en capas planas cálidas */}
            <rect x="-40" y="-40" width="2000" height="420" fill="#FDE68A" />
            <rect x="-40" y="210" width="2000" height="290" fill="#FDBA74" />
            <rect x="-40" y="420" width="2000" height="280" fill="#FB923C" />
            {/* Sol naciente con halo suave */}
            <circle cx="1360" cy="480" r="240" fill="#FEF9C3" opacity="0.28" />
            <circle cx="1360" cy="480" r="168" fill="#FEF08A" stroke={INK} strokeWidth="3.5" />
            {/* Nubes planas */}
            <path d="M 180 220 Q 250 180 340 210 Q 420 175 490 218 L 160 228 Z" fill="#FFF7ED" opacity="0.82" />
            <path d="M 900 180 Q 980 140 1070 172 Q 1140 146 1210 182 L 880 190 Z" fill="#FFF7ED" opacity="0.72" />
            {/* Pájaros suaves */}
            {[0, 1, 2].map((b) => {
              const bx = 660 + b * 76 + t * 140;
              const by = 260 - b * 24 + Math.sin(frame * 0.2 + b) * 8;
              return (
                <path
                  key={b}
                  d={`M ${bx - 18} ${by} Q ${bx - 8} ${by - 12} ${bx} ${by - 2} Q ${bx + 8} ${by - 12} ${bx + 18} ${by}`}
                  fill="none"
                  stroke="#3E2723"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              );
            })}
            {/* Tejados y colinas */}
            <path
              d="M -40 700 L -40 540 L 220 500 L 420 558 L 690 490 L 960 560 L 1220 520 L 1540 578 L 1960 512 L 1960 700 Z"
              fill="#5C3A28"
              stroke={INK}
              strokeWidth="3.2"
            />
            {/* Calle húmeda tranquila al amanecer */}
            <rect x="-40" y="700" width="2000" height="420" fill="#3B2B23" stroke={INK} strokeWidth="3.5" />
            <rect x="-40" y="700" width="2000" height="58" fill="#4D392E" />
            {/* Charco reflejando el amanecer */}
            <ellipse cx="1360" cy="898" rx="330" ry="30" fill="#FDBA74" opacity="0.55" />
            <ellipse cx="1360" cy="898" rx="220" ry="18" fill="#FEF08A" opacity="0.7" />
            <line x1="1220" y1="890" x2="1500" y2="890" stroke="#FFFBEB" strokeWidth="4" strokeLinecap="round" opacity="0.72" />
            <line x1="1280" y1="908" x2="1440" y2="908" stroke="#FFFBEB" strokeWidth="3" strokeLinecap="round" opacity="0.55" />

            {/* Mateo caminando libre y sereno */}
            <StudioCharacter
              role="young"
              x={walkX}
              y={892}
              scale={1.42}
              facing={1}
              expression="smile"
              frame={frame}
              lean={0}
              headTilt={-4}
              walkPhase={frame * 0.22}
            />
          </g>
        );
      }

      default:
        return null;
    }
  };

  return (
    <AbsoluteFill style={{ backgroundColor: isDarkScene ? '#14110F' : '#EAE0CC', overflow: 'hidden' }}>
      <Audio src={staticFile(defaultSfx)} volume={0.34} />

      <AbsoluteFill
        style={{
          transform: `translate(${camX.toFixed(2)}px, ${camY.toFixed(2)}px) scale(${(baseScale + t * zoomDelta + camExtraScale).toFixed(4)})`,
          transformOrigin: 'center center',
        }}
      >
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ display: 'block' }}>
          <defs>
            {/* Filtro sutil Boiling Line 8 fps para textura viva hecha a mano */}
            <filter id={boilId} x="-4%" y="-4%" width="108%" height="108%">
              <feTurbulence
                type="turbulence"
                baseFrequency="0.022"
                numOctaves="2"
                seed={Math.floor(frame / 4)}
                result="noise"
              />
              <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.05" />
            </filter>
            {/* Desenfoque óptico para primer plano macro */}
            <filter id={blurId} x="-10%" y="-10%" width="120%" height="120%">
              <feGaussianBlur stdDeviation="12" />
            </filter>
          </defs>

          <g filter={`url(#${boilId})`}>{renderScene()}</g>

          {/* FX: lluvia diagonal multicapa en exteriores nocturnos */}
          {isRain ? (
            <g>
              {RAIN_SEEDS.map((r, i) => {
                const rx = ((r.x * 19.2 - frame * (r.spd * 0.34)) % 2200 + 2200) % 2200 - 140;
                const ry = ((r.y * 10.8 + frame * r.spd) % 1240) - 80;
                return (
                  <line
                    key={i}
                    x1={rx}
                    y1={ry}
                    x2={rx - r.len * 0.32}
                    y2={ry + r.len}
                    stroke="#DBEAFE"
                    strokeWidth={r.far ? 1.6 : 2.8}
                    opacity={r.far ? 0.24 : 0.44}
                    strokeLinecap="round"
                  />
                );
              })}
            </g>
          ) : null}

          {/* FX: motas doradas de aserrín flotando en haces de luz */}
          {!isRain && !isDesk && !isDawn ? (
            <g>
              {DUST_SEEDS.map((d, i) => {
                const dx = (d.x * 19.2 + Math.sin(frame * 0.03 + d.phase) * 28) % 1920;
                const dy = (((d.y * 10.8 - frame * d.spd * 1.4) % 1080) + 1080) % 1080;
                const op = 0.28 + 0.32 * (0.5 + 0.5 * Math.sin(frame * 0.08 + d.phase));
                return <circle key={i} cx={dx} cy={dy} r={d.r} fill="#FEF3C7" opacity={op} />;
              })}
            </g>
          ) : null}
        </svg>
      </AbsoluteFill>

      {/* Viñeta cinematográfica suave */}
      <AbsoluteFill
        style={{
          pointerEvents: 'none',
          background: isStrain
            ? 'radial-gradient(ellipse at center, rgba(0,0,0,0) 46%, rgba(127, 29, 29, 0.36) 100%)'
            : 'radial-gradient(ellipse at center, rgba(0,0,0,0) 60%, rgba(12, 10, 9, 0.36) 100%)',
        }}
      />

      {/* Acento editorial limpio en Fraunces serif */}
      {accentText ? (
        <AbsoluteFill
          style={{
            justifyContent: 'flex-end',
            padding: '0 88px 54px',
            background:
              'linear-gradient(180deg, rgba(0,0,0,0) 68%, rgba(12,10,9,0.74) 100%)',
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              fontFamily: FONTS.serifDisplay,
              fontSize: 54,
              fontWeight: 700,
              color: '#FAF6EE',
              letterSpacing: '-0.02em',
              textShadow: '0 4px 16px rgba(0,0,0,0.8)',
              opacity: textFade,
              transform: `translateY(${(1 - textFade) * 14}px)`,
            }}
          >
            {accentText}
          </div>
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};
