import React, { useId } from 'react';
import { BrrumarioAtmosphere } from './BrrumarioAtmosphere';
import { LH_INK } from './LighthouseCharacters';

/** Lluvia cinematográfica en 2 profundidades */
export const CoastalRain: React.FC<{ frame: number; intensity?: number; slant?: number }> = ({
  frame,
  intensity = 0.7,
  slant = -18,
}) => {
  if (intensity <= 0.02) return null;
  const count = Math.round(52 * intensity);
  return (
    <g pointerEvents="none">
      {Array.from({ length: count }).map((_, i) => {
        const speed = i % 3 === 0 ? 34 : 24;
        const x = ((i * 97 + frame * (slant * 0.45)) % 2080 + 2080) % 2080 - 80;
        const y = ((i * 131 + frame * speed) % 1240) - 100;
        const len = i % 3 === 0 ? 44 : 28;
        const op = (i % 3 === 0 ? 0.34 : 0.18) * intensity;
        return (
          <line
            key={i}
            x1={x}
            y1={y}
            x2={x + slant}
            y2={y + len}
            stroke="#CBD5E1"
            strokeWidth={i % 3 === 0 ? 2.1 : 1.3}
            strokeLinecap="round"
            opacity={op}
          />
        );
      })}
    </g>
  );
};

/** Escenario 1: Acantilado nocturno, océano bravo y torre del faro con haz giratorio */
export const CliffLighthouseBackdrop: React.FC<{
  frame: number;
  mood?: 'storm' | 'dark' | 'rescue' | 'dawn';
  beamOn?: boolean;
  beamAngle?: number;
  rain?: number;
  showTower?: boolean;
  distantTownGlow?: boolean;
  distantBoatX?: number | null;
}> = ({
  frame,
  mood = 'storm',
  beamOn = true,
  beamAngle,
  rain = 0.65,
  showTower = true,
  distantTownGlow = false,
  distantBoatX = null,
}) => {
  const uid = useId().replace(/:/g, '');
  const beamGradId = `lh-beam-${uid}`;
  const dawnSkyId = `lh-dawn-${uid}`;

  const autoAngle = Math.sin(frame * 0.045) * 26;
  const angle = beamAngle ?? autoAngle;
  const waveShift = Math.sin(frame * 0.07) * 22;
  const foamPulse = 0.55 + Math.sin(frame * 0.13) * 0.25;

  return (
    <g>
      <defs>
        <linearGradient id={beamGradId} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.65" />
          <stop offset="45%" stopColor="#F59E0B" stopOpacity="0.26" />
          <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={dawnSkyId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0C192E" />
          <stop offset="52%" stopColor="#1E344D" />
          <stop offset="82%" stopColor="#7C5A4A" />
          <stop offset="100%" stopColor="#C78A52" />
        </linearGradient>
      </defs>

      {mood === 'dawn' ? (
        <rect x="0" y="0" width="1920" height="1080" fill={`url(#${dawnSkyId})`} />
      ) : (
        <BrrumarioAtmosphere
          frame={frame}
          mistOpacity={mood === 'dark' ? 0.36 : 0.26}
          bokehOpacity={beamOn ? 0.28 : 0.12}
          warmLightX={showTower ? 495 : 960}
          warmLightY={showTower ? 275 : 420}
          warmLightIntensity={beamOn ? 0.38 : 0.05}
        />
      )}

      {/* Resplandor orgánico lejano del puerto (CERO cuadrículas amarillas planas) */}
      {distantTownGlow ? (
        <g opacity="0.55">
          <ellipse cx="1640" cy="705" rx="220" ry="48" fill="#F59E0B" opacity="0.18" />
          {[1530, 1565, 1598, 1625, 1662, 1690, 1735].map((tx, i) => (
            <circle
              key={i}
              cx={tx}
              cy={698 + (i % 3) * 6}
              r={2.5 + (i % 2) * 1.2}
              fill="#FDE68A"
              opacity={0.45 + Math.sin(frame * 0.09 + i) * 0.2}
            />
          ))}
        </g>
      ) : null}

      {/* Horizonte marino multicapa */}
      <rect x="0" y="700" width="1920" height="380" fill={mood === 'dawn' ? '#13263D' : '#050C18'} />
      <path
        d={`M -60 740 Q ${360 + waveShift} 715, 780 742 T 1560 738 T 2000 745 L 2000 1080 L -60 1080 Z`}
        fill={mood === 'dawn' ? '#19314C' : '#081324'}
      />
      <path
        d={`M -60 830 Q ${420 - waveShift} 800, 900 834 T 1740 826 T 2020 840 L 2020 1080 L -60 1080 Z`}
        fill={mood === 'dawn' ? '#102238' : '#040B16'}
      />

      {/* Espuma sobre arrecifes sumergidos a la derecha */}
      <path
        d={`M 1180 865 Q 1270 848, 1380 868 Q 1460 854, 1540 872`}
        fill="none"
        stroke="#94A3B8"
        strokeWidth="6"
        strokeLinecap="round"
        opacity={foamPulse * 0.55}
      />

      {/* Barco lejano si aplica */}
      {distantBoatX !== null ? (
        <g transform={`translate(${distantBoatX} ${770 + Math.sin(frame * 0.1) * 6})`}>
          <path d="M -52 0 L 56 0 L 42 22 L -40 22 Z" fill="#0B1220" stroke={LH_INK} strokeWidth="3" />
          <rect x="-18" y="-22" width="32" height="22" rx="2" fill="#162235" stroke={LH_INK} strokeWidth="2.5" />
          <line x1="16" y1="0" x2="16" y2="-48" stroke="#1E293B" strokeWidth="3.5" />
          {/* Luz roja de proa */}
          <circle cx="48" cy="-4" r="5" fill="#EF4444" />
          <circle cx="48" cy="-4" r="14" fill="#EF4444" opacity="0.28" />
        </g>
      ) : null}

      {/* Acantilado de basalto + Torre del Faro */}
      {showTower ? (
        <g>
          {/* Acantilado en 2 planos */}
          <path
            d="M -40 1080 L -40 760 L 180 725 L 355 680 L 650 688 L 785 770 L 890 930 L 960 1080 Z"
            fill="#0A1322"
            stroke={LH_INK}
            strokeWidth="4"
          />
          <path d="M 355 680 L 650 688 L 720 790 L 540 845 L 300 790 Z" fill="#142236" opacity="0.72" />

          {/* Haz de luz giratorio del faro */}
          {beamOn ? (
            <g transform={`translate(495 275) rotate(${angle.toFixed(1)})`}>
              <polygon points="18,-26 1480,-210 1480,210 18,26" fill={`url(#${beamGradId})`} />
              <polygon points="-18,-22 -900,-120 -900,120 -18,22" fill={`url(#${beamGradId})`} opacity="0.35" />
            </g>
          ) : null}

          {/* Torre de piedra */}
          <path
            d="M 432 695 L 456 322 L 534 322 L 558 695 Z"
            fill="#283548"
            stroke={LH_INK}
            strokeWidth="4"
            strokeLinejoin="round"
          />
          {/* Sombra lateral fría */}
          <path d="M 432 695 L 456 322 L 490 322 L 478 695 Z" fill="#172233" opacity="0.82" />
          {/* Bandas sutiles de mampostería */}
          <line x1="448" y1="450" x2="542" y2="450" stroke="#0F172A" strokeWidth="3" opacity="0.6" />
          <line x1="440" y1="575" x2="550" y2="575" stroke="#0F172A" strokeWidth="3" opacity="0.6" />
          {/* Balcón y baranda de hierro */}
          <rect x="436" y="308" width="118" height="16" rx="4" fill="#152030" stroke={LH_INK} strokeWidth="3.5" />
          <line x1="442" y1="292" x2="548" y2="292" stroke="#1E293B" strokeWidth="3" />
          {/* Sala de linterna acristalada */}
          <rect x="458" y="242" width="74" height="66" rx="6" fill={beamOn ? '#FDE68A' : '#1E293B'} stroke={LH_INK} strokeWidth="3.8" />
          {beamOn ? (
            <circle cx="495" cy="275" r="56" fill="#F59E0B" opacity="0.34" />
          ) : null}
          <line x1="482" y1="242" x2="482" y2="308" stroke={LH_INK} strokeWidth="2.8" />
          <line x1="508" y1="242" x2="508" y2="308" stroke={LH_INK} strokeWidth="2.8" />
          {/* Cúpula */}
          <path d="M 450 244 C 454 205, 536 205, 540 244 Z" fill="#1E293B" stroke={LH_INK} strokeWidth="3.8" />
          <line x1="495" y1="208" x2="495" y2="180" stroke={LH_INK} strokeWidth="4" strokeLinecap="round" />

          {/* Casa de piedra adosada al pie */}
          <path d="M 332 695 L 332 615 L 434 615 L 434 695 Z" fill="#1C293B" stroke={LH_INK} strokeWidth="3.5" />
          <polygon points="322,616 383,572 444,616" fill="#0F172A" stroke={LH_INK} strokeWidth="3.5" />
          <rect x="366" y="642" width="30" height="32" rx="3" fill={mood === 'dark' ? '#2A3546' : '#E59A3C'} stroke={LH_INK} strokeWidth="2.6" opacity={mood === 'dark' ? 0.5 : 0.85} />
        </g>
      ) : null}

      <CoastalRain frame={frame} intensity={rain} />
    </g>
  );
};

/** Escenario 2: Interior de la sala de la linterna (lente Fresnel, cristales con lluvia, palanca de latón) */
export const LanternRoomBackdrop: React.FC<{
  frame: number;
  lampLit?: boolean;
  leverDown?: number;
  rain?: number;
  showChalkSlate?: boolean;
}> = ({
  frame,
  lampLit = true,
  leverDown = 0,
  rain = 0.75,
  showChalkSlate = false,
}) => {
  const glowPulse = 0.92 + Math.sin(frame * 0.14) * 0.08;
  const lensShift = Math.sin(frame * 0.08) * 10;

  return (
    <g>
      <BrrumarioAtmosphere
        frame={frame}
        mistOpacity={0.22}
        bokehOpacity={lampLit ? 0.34 : 0.1}
        warmLightX={960}
        warmLightY={410}
        warmLightIntensity={lampLit ? 0.48 * glowPulse : 0.04}
      />

      {/* Lluvia exterior deslizándose tras el cristal curvo */}
      <CoastalRain frame={frame} intensity={rain} slant={-22} />

      {/* Estructura curva de hierro de la sala de linterna */}
      {[260, 620, 1300, 1660].map((mx, i) => (
        <rect key={i} x={mx} y="0" width="22" height="780" fill="#0E1624" stroke={LH_INK} strokeWidth="3" />
      ))}
      <rect x="0" y="0" width="1920" height="76" fill="#0B1320" stroke={LH_INK} strokeWidth="4" />
      <rect x="0" y="745" width="1920" height="335" fill="#131E30" stroke={LH_INK} strokeWidth="4" />
      <rect x="0" y="745" width="1920" height="22" fill="#24344C" stroke={LH_INK} strokeWidth="3" />

      {/* Pedestal + Gran Lente Fresnel central */}
      <g transform="translate(960 440)">
        {/* Halo cálido cuando está encendida */}
        {lampLit ? (
          <>
            <circle cx="0" cy="-20" r={270 * glowPulse} fill="#F59E0B" opacity="0.22" />
            <circle cx="0" cy="-20" r={150 * glowPulse} fill="#FDE68A" opacity="0.32" />
          </>
        ) : null}

        {/* Base de hierro y latón */}
        <path d="M -135 308 L -95 145 L 95 145 L 135 308 Z" fill="#1A2638" stroke={LH_INK} strokeWidth="4" />
        <rect x="-112" y="122" width="224" height="30" rx="6" fill="#B58024" stroke={LH_INK} strokeWidth="3.5" />

        {/* Anillos de prisma Fresnel */}
        <ellipse cx="0" cy="-20" rx="124" ry="155" fill={lampLit ? '#FEF3C7' : '#263447'} stroke={LH_INK} strokeWidth="4.5" opacity={lampLit ? 0.94 : 0.72} />
        <ellipse cx={lensShift} cy="-20" rx="82" ry="118" fill="none" stroke="#B58024" strokeWidth="6" />
        <ellipse cx={lensShift * 0.6} cy="-20" rx="44" ry="72" fill={lampLit ? '#FFFBEB' : '#1B2738'} stroke="#D59E36" strokeWidth="5" />
        <line x1="-124" y1="-20" x2="124" y2="-20" stroke="#9A6818" strokeWidth="5" />
        <line x1="0" y1="-175" x2="0" y2="135" stroke="#9A6818" strokeWidth="5" />

        {/* Palanca de latón lateral */}
        <g transform="translate(158 145)">
          <rect x="-18" y="-22" width="36" height="58" rx="6" fill="#2A3A4E" stroke={LH_INK} strokeWidth="3.2" />
          <g transform={`rotate(${(-38 + leverDown * 78).toFixed(1)})`}>
            <line x1="0" y1="0" x2="88" y2="-26" stroke="#D59E36" strokeWidth="10" strokeLinecap="round" />
            <line x1="0" y1="0" x2="88" y2="-26" stroke={LH_INK} strokeWidth="2.6" strokeLinecap="round" />
            <circle cx="92" cy="-27" r="14" fill="#991B1B" stroke={LH_INK} strokeWidth="3.2" />
          </g>
        </g>
      </g>

      {/* Pizarra húmeda de tiza opcional */}
      {showChalkSlate ? (
        <g transform="translate(1430 430)">
          <rect x="0" y="0" width="215" height="245" rx="8" fill="#18212E" stroke="#6E4726" strokeWidth="10" />
          <rect x="6" y="6" width="203" height="233" rx="4" fill="none" stroke={LH_INK} strokeWidth="3" />
          {[0, 1, 2, 3].map((row) => (
            <g key={row} transform={`translate(28 ${44 + row * 42})`}>
              {[0, 1, 2].map((grp) => (
                <g key={grp} transform={`translate(${grp * 54} 0)`}>
                  <line x1="0" y1="0" x2="0" y2="24" stroke="#E2E8F0" strokeWidth="3" opacity="0.82" />
                  <line x1="9" y1="0" x2="9" y2="24" stroke="#E2E8F0" strokeWidth="3" opacity="0.82" />
                  <line x1="18" y1="0" x2="18" y2="24" stroke="#E2E8F0" strokeWidth="3" opacity="0.82" />
                  <line x1="27" y1="0" x2="27" y2="24" stroke="#E2E8F0" strokeWidth="3" opacity="0.82" />
                  <line x1="-4" y1="20" x2="32" y2="4" stroke="#F8FAFC" strokeWidth="3" opacity="0.86" />
                </g>
              ))}
            </g>
          ))}
        </g>
      ) : null}
    </g>
  );
};

/** Escenario 3: Cubierta y timón del pesquero de Lucía en tormenta/niebla */
export const StormBoatDeckBackdrop: React.FC<{
  frame: number;
  reefDanger?: number;
  rescueBeam?: number;
  calmDawn?: boolean;
}> = ({ frame, reefDanger = 0, rescueBeam = 0, calmDawn = false }) => {
  const uid = useId().replace(/:/g, '');
  const mistBlurId = `sb-mist-${uid}`;
  const sway = Math.sin(frame * 0.08) * (calmDawn ? 1.2 : 3.4);
  const mistDrift = (frame * 1.4) % 420;

  return (
    <g transform={`rotate(${(sway * 0.35).toFixed(2)} 960 700)`}>
      <defs>
        <filter id={mistBlurId} x="-35%" y="-35%" width="170%" height="170%">
          <feGaussianBlur stdDeviation="46" />
        </filter>
      </defs>
      {calmDawn ? (
        <CliffLighthouseBackdrop frame={frame} mood="dawn" beamOn showTower={false} rain={0} />
      ) : (
        <BrrumarioAtmosphere
          frame={frame}
          mistOpacity={0.48}
          bokehOpacity={0.18}
          warmLightX={rescueBeam > 0 ? 1520 : 280}
          warmLightY={320}
          warmLightIntensity={rescueBeam > 0 ? 0.45 * rescueBeam : 0.14}
        />
      )}

      {/* Arrecifes oscuros y espuma amenazante en la niebla */}
      {reefDanger > 0 ? (
        <g opacity={reefDanger}>
          <path d="M 1180 650 L 1310 510 L 1435 585 L 1590 480 L 1760 660 Z" fill="#09101C" stroke={LH_INK} strokeWidth="4" />
          <path
            d="M 1110 660 Q 1290 618, 1465 655 Q 1620 622, 1810 662"
            fill="none"
            stroke="#E2E8F0"
            strokeWidth="12"
            strokeLinecap="round"
            opacity="0.72"
          />
        </g>
      ) : null}

      {/* Haz de rescate del faro rasgando la tormenta */}
      {rescueBeam > 0 ? (
        <polygon
          points="1960,120 260,520 260,790 1960,340"
          fill="#F59E0B"
          opacity={0.28 * rescueBeam}
        />
      ) : null}

      {/* Banco espeso de niebla móvil volumétrica (desenfoque gaussiano suave, cero óvalos duros) */}
      {!calmDawn ? (
        <g opacity="0.30" filter={`url(#${mistBlurId})`}>
          <ellipse cx={420 + mistDrift} cy="560" rx="640" ry="140" fill="#94A3B8" />
          <ellipse cx={1420 - mistDrift} cy="605" rx="680" ry="150" fill="#CBD5E1" />
        </g>
      ) : null}

      {/* Borda de madera del pesquero en primer plano */}
      <path d="M -80 760 L 1980 760 L 1980 1120 L -80 1120 Z" fill="#1E1815" stroke={LH_INK} strokeWidth="4" />
      <rect x="-80" y="730" width="2060" height="36" fill="#462F22" stroke={LH_INK} strokeWidth="4" />
      {/* Farol rojo de babor */}
      <g transform="translate(190 680)">
        <rect x="-18" y="-32" width="36" height="52" rx="6" fill="#7F1D1D" stroke={LH_INK} strokeWidth="3.2" />
        <circle cx="0" cy="-6" r="14" fill="#EF4444" />
        <circle cx="0" cy="-6" r="46" fill="#EF4444" opacity="0.22" />
      </g>

      {!calmDawn ? <CoastalRain frame={frame} intensity={0.78} slant={-24} /> : null}
    </g>
  );
};

/** Escenario 4: Cocina de piedra del faro (mesa de madera, estufa tibia, puerta pesada) */
export const KitchenStoneBackdrop: React.FC<{
  frame: number;
  mood?: 'night' | 'dawn';
  doorOpen?: boolean;
}> = ({ frame, mood = 'night', doorOpen = false }) => {
  const ember = 0.78 + Math.sin(frame * 0.16) * 0.22;
  return (
    <g>
      <BrrumarioAtmosphere
        frame={frame}
        mistOpacity={0.14}
        bokehOpacity={0.22}
        warmLightX={mood === 'dawn' ? 1420 : 420}
        warmLightY={520}
        warmLightIntensity={mood === 'dawn' ? 0.36 : 0.28}
      />

      {/* Paredes de mampostería cálida oscura */}
      <rect x="0" y="0" width="1920" height="790" fill={mood === 'dawn' ? '#1A2433' : '#101826'} opacity="0.88" />
      <rect x="0" y="790" width="1920" height="290" fill="#1C1714" stroke={LH_INK} strokeWidth="4" />

      {/* Ventana costera con lluvia o luz gris de amanecer */}
      <g transform="translate(1320 210)">
        <rect x="0" y="0" width="280" height="290" rx="8" fill={mood === 'dawn' ? '#64748B' : '#081222'} stroke="#3E2A1E" strokeWidth="14" />
        <line x1="140" y1="0" x2="140" y2="290" stroke="#3E2A1E" strokeWidth="10" />
        <line x1="0" y1="145" x2="280" y2="145" stroke="#3E2A1E" strokeWidth="10" />
        {mood === 'dawn' ? (
          <polygon points="0,290 280,290 120,620 -180,620" fill="#FDE68A" opacity="0.10" />
        ) : null}
      </g>

      {/* Estufa de hierro a la izquierda */}
      <g transform="translate(210 530)">
        <rect x="35" y="-530" width="28" height="545" fill="#1E2530" stroke={LH_INK} strokeWidth="3.5" />
        <rect x="0" y="0" width="140" height="260" rx="8" fill="#1A222E" stroke={LH_INK} strokeWidth="4" />
        <rect x="28" y="88" width="84" height="56" rx="5" fill="#9A3412" stroke={LH_INK} strokeWidth="3" opacity={ember} />
        <circle cx="70" cy="116" r="65" fill="#F59E0B" opacity={0.14 * ember} />
      </g>

      {/* Puerta de madera pesada a la derecha */}
      <g transform="translate(1660 290)">
        <rect x="0" y="0" width="195" height="500" rx="6" fill={doorOpen ? '#475569' : '#3B2518'} stroke={LH_INK} strokeWidth="5" />
        {!doorOpen ? (
          <>
            <line x1="65" y1="0" x2="65" y2="500" stroke={LH_INK} strokeWidth="2.5" opacity="0.6" />
            <line x1="130" y1="0" x2="130" y2="500" stroke={LH_INK} strokeWidth="2.5" opacity="0.6" />
            <circle cx="32" cy="260" r="10" fill="#D59E36" stroke={LH_INK} strokeWidth="2.5" />
          </>
        ) : null}
      </g>

      {/* Mesa de madera de roble al centro */}
      <g transform="translate(560 725)">
        <rect x="0" y="0" width="760" height="32" rx="6" fill="#5A3923" stroke={LH_INK} strokeWidth="4" />
        <rect x="46" y="32" width="32" height="230" fill="#412818" stroke={LH_INK} strokeWidth="3.5" />
        <rect x="682" y="32" width="32" height="230" fill="#412818" stroke={LH_INK} strokeWidth="3.5" />
      </g>
    </g>
  );
};
