import React from 'react';
import { FONTS } from '../fonts';

export const TG_INK = '#0D0E12';

export type TownMood = 'night' | 'fog' | 'sepia' | 'morning' | 'sunset' | 'dawn';

/** Fondo multicapa del pueblo empedrado con torre del reloj, faroles, tejados y niebla */
export const ClockTownBackdrop: React.FC<{
  frame: number;
  mood?: TownMood;
  showTower?: boolean;
  towerHour?: number;
  mistOpacity?: number;
  warmGlow?: number;
  showLampX?: number[];
}> = ({
  frame,
  mood = 'night',
  showTower = true,
  towerHour = 10,
  mistOpacity = 0.16,
  warmGlow = 0,
  showLampX = [260, 1660],
}) => {
  const drift = Math.sin(frame * 0.02) * 38;
  const flicker = 0.92 + Math.sin(frame * 0.35) * 0.08;

  const palettes: Record<TownMood, { top: string; mid: string; far: string; near: string; ground: string; cobble: string }> = {
    night:   { top: '#080C15', mid: '#121B2D', far: '#0A0F1A', near: '#070A12', ground: '#101520', cobble: '#1D2536' },
    fog:     { top: '#0D131D', mid: '#1C2636', far: '#111824', near: '#0A0E16', ground: '#131924', cobble: '#232D3F' },
    sepia:   { top: '#1A1410', mid: '#2E231A', far: '#18120D', near: '#110D0A', ground: '#211913', cobble: '#3B2D22' },
    morning: { top: '#182438', mid: '#314563', far: '#152031', near: '#0E1522', ground: '#171E2B', cobble: '#2A3447' },
    sunset:  { top: '#3B2430', mid: '#9A4E3A', far: '#281A22', near: '#1A1217', ground: '#241819', cobble: '#442C2B' },
    dawn:    { top: '#4B3A4E', mid: '#D98A4E', far: '#2A2230', near: '#1A151D', ground: '#231C1E', cobble: '#3E2F2C' },
  };
  const pal = palettes[mood];
  const hourAngle = (towerHour % 12) * 30;

  return (
    <g>
      <rect x="-40" y="-40" width="2000" height="580" fill={pal.top} />
      <rect x="-40" y="320" width="2000" height="540" fill={pal.mid} />

      {/* Sol / Luna según mood */}
      {mood === 'dawn' || mood === 'sunset' ? (
        <g>
          <circle cx="1440" cy="460" r="240" fill="#FEF08A" opacity="0.18" />
          <circle cx="1440" cy="460" r="135" fill="#FDE68A" opacity="0.82" />
        </g>
      ) : (
        <g>
          <circle cx="1540" cy="170" r="118" fill="#E2E8F0" opacity="0.06" />
          <circle cx="1540" cy="170" r="40" fill="#FAF5E4" opacity="0.72" />
        </g>
      )}

      {warmGlow > 0 ? (
        <circle cx="960" cy="540" r={360 + warmGlow * 380} fill="#F59E0B" opacity={warmGlow * 0.16} />
      ) : null}

      {/* Tejados lejanos */}
      <path
        d="M -40 820 L -40 520 L 110 440 L 260 520 L 260 470 L 420 470 L 420 550 L 660 550 L 760 465 L 860 550 L 1140 550 L 1260 450 L 1380 540 L 1540 490 L 1700 440 L 1850 510 L 1960 470 L 1960 820 Z"
        fill={pal.far}
        stroke={TG_INK}
        strokeWidth="3"
      />

      {/* Torre del reloj icónica del pueblo */}
      {showTower ? (
        <g transform="translate(960 0)">
          <path d="M -98 820 L -84 260 L 0 158 L 84 260 L 98 820 Z" fill={pal.near} stroke={TG_INK} strokeWidth="4" />
          <circle cx="0" cy="340" r="64" fill="#F59E0B" opacity={mood === 'night' || mood === 'fog' ? 0.16 : 0.24} />
          <circle cx="0" cy="340" r="44" fill="#FEF3C7" stroke={TG_INK} strokeWidth="4" />
          {[0, 90, 180, 270].map((d) => (
            <line key={d} x1="0" y1="302" x2="0" y2="311" stroke={TG_INK} strokeWidth="3" transform={`rotate(${d} 0 340)`} />
          ))}
          <line x1="0" y1="340" x2="0" y2="310" stroke={TG_INK} strokeWidth="4" strokeLinecap="round" transform={`rotate(${hourAngle} 0 340)`} />
          <line x1="0" y1="340" x2="22" y2="340" stroke={TG_INK} strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="0" cy="340" r="4" fill={TG_INK} />
        </g>
      ) : null}

      {/* Ventanas cálidas en casas lejanas */}
      {[120, 320, 520, 1340, 1590, 1780].map((wx, i) => (
        <rect
          key={i}
          x={wx}
          y={555 + (i % 3) * 28}
          width="32"
          height="46"
          rx="3"
          fill={i % 2 === 0 ? '#FDE68A' : '#94A3B8'}
          opacity={i % 2 === 0 ? 0.42 : 0.18}
          stroke={TG_INK}
          strokeWidth="2.5"
        />
      ))}

      {/* Niebla flotante media */}
      <ellipse cx={520 + drift} cy="730" rx="740" ry="96" fill="#94A3B8" opacity={mistOpacity} />
      <ellipse cx={1440 - drift} cy="748" rx="720" ry="102" fill="#94A3B8" opacity={mistOpacity * 0.85} />

      {/* Faroles callejeros de hierro forjado */}
      {showLampX.map((lx, i) => (
        <g key={i} transform={`translate(${lx} 810)`}>
          <rect x="-7" y="-330" width="14" height="330" fill="#11151E" stroke={TG_INK} strokeWidth="3" />
          <path d="M -24 -325 L 24 -325 L 18 -365 L -18 -365 Z" fill="#1A202E" stroke={TG_INK} strokeWidth="3" />
          <circle cx="0" cy="-342" r={(95 * flicker).toFixed(1)} fill="#F59E0B" opacity="0.13" />
          <circle cx="0" cy="-342" r={(44 * flicker).toFixed(1)} fill="#FEF08A" opacity="0.24" />
          <rect x="-12" y="-358" width="24" height="28" rx="3" fill="#FEF08A" stroke={TG_INK} strokeWidth="2.5" />
        </g>
      ))}

      {/* Calle empedrada */}
      <rect x="-40" y="808" width="2000" height="312" fill={pal.ground} stroke={TG_INK} strokeWidth="4" />
      {Array.from({ length: 18 }, (_, i) => (
        <rect
          key={i}
          x={-10 + i * 114 + (i % 2) * 28}
          y={836 + (i % 3) * 44}
          width="74"
          height="22"
          rx="6"
          fill={pal.cobble}
          opacity="0.55"
          stroke={TG_INK}
          strokeWidth="2"
        />
      ))}
    </g>
  );
};

/** Fondo interior (taller, entrada o habitación nocturna) */
export const InteriorBackdrop: React.FC<{
  wallColor?: string;
  floorColor?: string;
  windowX?: number;
  windowTint?: string;
  warmLamp?: boolean;
}> = ({
  wallColor = '#161B26',
  floorColor = '#1E1713',
  windowX = 1420,
  windowTint = '#1E293B',
  warmLamp = true,
}) => (
  <g>
    <rect x="-40" y="-40" width="2000" height="860" fill={wallColor} />
    {/* Listones de madera / textura pared */}
    {Array.from({ length: 12 }, (_, i) => (
      <line key={i} x1={i * 170} y1="0" x2={i * 170} y2="820" stroke={TG_INK} strokeWidth="3" opacity="0.28" />
    ))}
    {/* Ventana */}
    {windowX > 0 ? (
      <g transform={`translate(${windowX} 180)`}>
        <rect x="0" y="0" width="280" height="340" rx="6" fill={windowTint} stroke={TG_INK} strokeWidth="6" />
        <line x1="140" y1="0" x2="140" y2="340" stroke={TG_INK} strokeWidth="5" />
        <line x1="0" y1="170" x2="280" y2="170" stroke={TG_INK} strokeWidth="5" />
        <rect x="-14" y="336" width="308" height="22" rx="4" fill="#2A1F1A" stroke={TG_INK} strokeWidth="4" />
      </g>
    ) : null}
    {warmLamp ? (
      <circle cx="960" cy="480" r="420" fill="#F59E0B" opacity="0.08" />
    ) : null}
    {/* Suelo de tablas */}
    <rect x="-40" y="810" width="2000" height="310" fill={floorColor} stroke={TG_INK} strokeWidth="4" />
    <line x1="-40" y1="885" x2="1960" y2="885" stroke={TG_INK} strokeWidth="3" opacity="0.45" />
    <line x1="-40" y1="965" x2="1960" y2="965" stroke={TG_INK} strokeWidth="3" opacity="0.45" />
  </g>
);

/** Puerta de madera detallada (abierta, entreabierta o cerrada) */
export const WoodenDoorProp: React.FC<{
  x: number;
  y?: number;
  openAmount?: number; // 0 = cerrada, 0.25 = rendija, 1 = abierta
  scale?: number;
  lightBehind?: boolean;
}> = ({ x, y = 815, openAmount = 0, scale = 1, lightBehind = false }) => {
  const leafW = Math.max(22, 220 * (1 - openAmount * 0.72));
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {/* Marco exterior */}
      <rect x="-125" y="-500" width="250" height="500" fill="#2A1D16" stroke={TG_INK} strokeWidth="6" />
      {/* Interior detrás de la puerta */}
      <rect x="-110" y="-484" width="220" height="484" fill={lightBehind ? '#FEF3C7' : '#06080E'} />
      {lightBehind && openAmount > 0.05 ? (
        <polygon points="-110,-484 110,-484 220,30 -20,30" fill="#F59E0B" opacity={0.18 * openAmount} />
      ) : null}
      {/* Hoja de puerta */}
      <rect x="-110" y="-484" width={leafW} height="484" fill="#4B2F21" stroke={TG_INK} strokeWidth="5" />
      {leafW > 90 ? (
        <>
          <rect x="-90" y="-450" width={leafW - 40} height="175" rx="4" fill="#3B2318" stroke={TG_INK} strokeWidth="3.5" />
          <rect x="-90" y="-245" width={leafW - 40} height="190" rx="4" fill="#3B2318" stroke={TG_INK} strokeWidth="3.5" />
        </>
      ) : null}
      {/* Perilla de latón */}
      <circle cx={-110 + leafW - 22} cy="-225" r="10" fill="#D99B26" stroke={TG_INK} strokeWidth="3" />
    </g>
  );
};

/** Banco de plaza de hierro y madera */
export const StoneBenchProp: React.FC<{ x: number; y?: number; scale?: number }> = ({ x, y = 845, scale = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <rect x="-210" y="-128" width="420" height="32" rx="6" fill="#433026" stroke={TG_INK} strokeWidth="4" />
    <rect x="-210" y="-86" width="420" height="28" rx="6" fill="#36261E" stroke={TG_INK} strokeWidth="4" />
    <rect x="-220" y="-46" width="440" height="26" rx="5" fill="#4B362B" stroke={TG_INK} strokeWidth="4" />
    <rect x="-185" y="-134" width="16" height="145" fill="#181C24" stroke={TG_INK} strokeWidth="3.5" />
    <rect x="169" y="-134" width="16" height="145" fill="#181C24" stroke={TG_INK} strokeWidth="3.5" />
  </g>
);

/** Silueta de vecino anónimo del pueblo */
export const TownSilhouette: React.FC<{
  x: number;
  y?: number;
  scale?: number;
  facing?: 1 | -1;
  hasHat?: boolean;
  opacity?: number;
}> = ({ x, y = 865, scale = 1.35, facing = 1, hasHat = false, opacity = 0.85 }) => (
  <g transform={`translate(${x} ${y}) scale(${scale * facing} ${scale})`} opacity={opacity}>
    <ellipse cx="0" cy="4" rx="28" ry="8" fill="#05070B" opacity="0.5" />
    <path d="M -24 -110 Q 0 -118, 24 -110 L 30 -24 L -30 -24 Z" fill="#131823" stroke={TG_INK} strokeWidth="3.5" />
    <rect x="-16" y="-28" width="12" height="30" rx="4" fill="#0E121A" stroke={TG_INK} strokeWidth="3" />
    <rect x="4" y="-28" width="12" height="30" rx="4" fill="#0E121A" stroke={TG_INK} strokeWidth="3" />
    <circle cx="0" cy="-136" r="26" fill="#1A202E" stroke={TG_INK} strokeWidth="3.5" />
    {hasHat ? (
      <path d="M -32 -152 L 32 -152 L 22 -176 L -22 -176 Z" fill="#0D1018" stroke={TG_INK} strokeWidth="3" />
    ) : null}
  </g>
);

/** Mano con antebrazo y hombro conectado (nunca flotando en el aire) para planos macro */
export const StylizedHand: React.FC<{
  x: number;
  y: number;
  rotation?: number;
  scale?: number;
  skin?: string;
  sleeve?: string;
  vest?: string;
  flipX?: boolean;
  noShoulder?: boolean;
}> = ({ x, y, rotation = 0, scale = 1, skin = '#EBD3BE', sleeve = '#2E3642', vest, flipX = false, noShoulder = false }) => (
  <g transform={`translate(${x} ${y}) scale(${flipX ? -scale : scale} ${scale}) rotate(${rotation})`}>
    {/* Hombro / torso conectado fuera de plano para que el brazo nunca flote */}
    {!noShoulder ? (
      <>
        <path
          d="M -680 -130 L -230 -95 C -195 -88, -185 -45, -195 0 L -205 145 L -680 180 Z"
          fill={sleeve}
          stroke={TG_INK}
          strokeWidth="6"
          strokeLinejoin="round"
        />
        {vest ? (
          <path d="M -680 -95 L -280 -75 L -295 135 L -680 155 Z" fill={vest} stroke={TG_INK} strokeWidth="4" />
        ) : null}
      </>
    ) : null}
    {/* Brazo y manga continua */}
    <rect x="-280" y="-44" width="232" height="88" rx="22" fill={sleeve} stroke={TG_INK} strokeWidth="5" />
    {/* Puño de camisa */}
    <rect x="-70" y="-37" width="32" height="74" rx="6" fill="#EDE4D3" stroke={TG_INK} strokeWidth="4" />
    {/* Mano expresiva con pulgar */}
    <path
      d="M -42 -32 L 48 -36 C 72 -36, 78 -16, 54 -14 L 84 -10 C 102 -8, 102 12, 82 14 L 74 28 C 72 44, 52 46, 36 44 L -42 36 Z"
      fill={skin}
      stroke={TG_INK}
      strokeWidth="5"
      strokeLinejoin="round"
    />
  </g>
);

export const HAND_FONT = FONTS.handwritten;
export const SERIF_FONT = FONTS.serifDisplay;
export const SANS_FONT = FONTS.subtitle;
