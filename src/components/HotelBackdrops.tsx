import React from 'react';
import { FONTS } from '../fonts';

export const H_INK = '#0C0D12';

/** Fondo Art-Deco Noir con perspectiva arquitectónica real (1 punto de fuga) */
export const HotelLobbyBackdrop: React.FC<{
  frame: number;
  warmGlow?: number;
  showReceptionDesk?: boolean;
}> = ({ frame, warmGlow = 0.7, showReceptionDesk = true }) => {
  const flicker = 0.94 + Math.sin(frame * 0.28) * 0.06;

  return (
    <g>
      {/* Pared de fondo burdeos/azul petróleo oscuro con rayas verticales Art-Deco */}
      <rect x="-40" y="-40" width="2000" height="840" fill="#121622" />
      {Array.from({ length: 24 }, (_, i) => (
        <rect key={i} x={i * 84} y="0" width="28" height="800" fill="#171D2D" opacity="0.55" />
      ))}

      {/* Arcos arquitectónicos dorados de fondo */}
      {[260, 960, 1660].map((ax, i) => (
        <g key={i} transform={`translate(${ax} 0)`}>
          <path
            d="M -210 780 L -210 260 A 210 210 0 0 1 210 260 L 210 780 Z"
            fill="#0D111B"
            stroke="#C9963B"
            strokeWidth="4"
            opacity="0.72"
          />
          <path
            d="M -184 780 L -184 268 A 184 184 0 0 1 184 268 L 184 780"
            fill="none"
            stroke="#8B6424"
            strokeWidth="2.5"
            opacity="0.6"
          />
        </g>
      ))}

      {/* Muro central de casilleros con cientos de llaves doradas detrás de recepción */}
      <g transform="translate(960 210)">
        <rect x="-250" y="0" width="500" height="390" rx="8" fill="#1B1312" stroke="#C9963B" strokeWidth="4" />
        {Array.from({ length: 5 }, (_, row) =>
          Array.from({ length: 8 }, (_, col) => {
            const kx = -210 + col * 60;
            const ky = 36 + row * 70;
            const hasKey = (row * 7 + col * 3) % 4 !== 0;
            return (
              <g key={`${row}-${col}`} transform={`translate(${kx} ${ky})`}>
                <rect x="-20" y="-14" width="40" height="46" rx="3" fill="#0F0A0A" stroke="#5A3F1E" strokeWidth="1.5" />
                {hasKey ? (
                  <g>
                    <circle cx="0" cy="4" r="5" fill="#EAB308" opacity="0.82" />
                    <line x1="0" y1="9" x2="0" y2="23" stroke="#D99B26" strokeWidth="2.4" />
                  </g>
                ) : null}
              </g>
            );
          })
        )}
      </g>

      {/* Lámpara araña Art-Deco central con haces volumétricos cálidos */}
      <g transform="translate(960 0)">
        <polygon points="-480,790 -150,150 150,150 480,790" fill="#F59E0B" opacity={0.07 * warmGlow * flicker} />
        <line x1="0" y1="0" x2="0" y2="105" stroke="#C9963B" strokeWidth="6" />
        <path d="M -140 105 L 140 105 L 110 148 L -110 148 Z" fill="#FEF3C7" stroke={H_INK} strokeWidth="4" opacity="0.92" />
        <path d="M -88 148 L 88 148 L 62 182 L -62 182 Z" fill="#FDE68A" stroke={H_INK} strokeWidth="3.5" opacity="0.88" />
        <circle cx="0" cy="140" r={(195 * flicker).toFixed(1)} fill="#F59E0B" opacity={0.14 * warmGlow} />
      </g>

      {/* Apliques laterales Art-Deco */}
      {[120, 1800].map((lx, i) => (
        <g key={i} transform={`translate(${lx} 360)`}>
          <circle cx="0" cy="0" r={(120 * flicker).toFixed(1)} fill="#F59E0B" opacity={0.12 * warmGlow} />
          <polygon points="-24,-42 24,-42 14,34 -14,34" fill="#FEF08A" stroke={H_INK} strokeWidth="3.5" />
          <rect x="-18" y="34" width="36" height="16" rx="3" fill="#B4822C" stroke={H_INK} strokeWidth="3" />
        </g>
      ))}

      {/* Suelo de mármol ajedrezado en perspectiva real */}
      <rect x="-40" y="780" width="2000" height="340" fill="#11141E" stroke={H_INK} strokeWidth="4" />
      <g opacity="0.45">
        {Array.from({ length: 13 }, (_, i) => {
          const topX = 160 + i * 135;
          const botX = -420 + i * 230;
          return <line key={`v-${i}`} x1={topX} y1="780" x2={botX} y2="1120" stroke="#C9963B" strokeWidth="2.2" />;
        })}
        {[825, 882, 954, 1042].map((hy, i) => (
          <line key={`h-${i}`} x1="-40" y1={hy} x2="1960" y2={hy} stroke="#C9963B" strokeWidth="2" />
        ))}
      </g>

      {/* Mostrador de recepción de caoba y latón */}
      {showReceptionDesk ? (
        <g transform="translate(960 805)">
          <rect x="-340" y="-175" width="680" height="175" rx="8" fill="#3B1D1B" stroke={H_INK} strokeWidth="5" />
          <rect x="-354" y="-190" width="708" height="24" rx="5" fill="#592D28" stroke={H_INK} strokeWidth="4.5" />
          <rect x="-315" y="-150" width="630" height="125" rx="4" fill="none" stroke="#C9963B" strokeWidth="3" />
          {/* Timbre de latón */}
          <path d="M 195 -190 A 22 20 0 0 1 239 -190 Z" fill="#FBBF24" stroke={H_INK} strokeWidth="3" />
          <rect x="213" y="-216" width="8" height="7" fill="#D99B26" stroke={H_INK} strokeWidth="2" />
          {/* Libro de registro */}
          <polygon points="-240,-190 -130,-190 -116,-176 -254,-176" fill="#FAF6EE" stroke={H_INK} strokeWidth="3" />
        </g>
      ) : null}
    </g>
  );
};

/** Pasillo infinito Art-Deco en perspectiva real de 1 punto de fuga con alfombra carmesí y puertas numeradas */
export const HotelCorridorBackdrop: React.FC<{
  frame: number;
  floorLabel?: string;
  warmth?: number;
}> = ({ frame, floorLabel = 'PISO 14', warmth = 0.5 }) => {
  const flicker = 0.94 + Math.sin(frame * 0.24) * 0.06;
  return (
    <g>
      <rect x="-40" y="-40" width="2000" height="1160" fill="#0B0E17" />
      {/* Paredes convergentes izquierda y derecha */}
      <polygon points="0,0 740,360 740,740 0,1080" fill="#181F30" stroke={H_INK} strokeWidth="5" />
      <polygon points="1920,0 1180,360 1180,740 1920,1080" fill="#141A29" stroke={H_INK} strokeWidth="5" />
      {/* Techo artesonado convergente */}
      <polygon points="0,0 1920,0 1180,360 740,360" fill="#0F1421" stroke={H_INK} strokeWidth="4" />
      {/* Suelo + alfombra carmesí con ribete dorado */}
      <polygon points="0,1080 740,740 1180,740 1920,1080" fill="#1E181C" stroke={H_INK} strokeWidth="4" />
      <polygon points="310,1080 810,740 1110,740 1610,1080" fill="#631A27" stroke="#C9963B" strokeWidth="5" />
      <polygon points="370,1080 830,740 1090,740 1550,1080" fill="none" stroke="#F59E0B" strokeWidth="2.5" opacity="0.6" />

      {/* Puertas en perspectiva a ambos lados */}
      {[
        { x0: 110, x1: 310, yT0: 185, yT1: 270, yB0: 990, yB1: 905, num: '401' },
        { x0: 410, x1: 550, yT0: 300, yT1: 350, yB0: 865, yB1: 810, num: '402' },
        { x0: 615, x1: 700, yT0: 365, yT1: 392, yB0: 785, yB1: 755, num: '403' },
      ].map((d, i) => (
        <g key={`L-${i}`}>
          <polygon
            points={`${d.x0},${d.yT0} ${d.x1},${d.yT1} ${d.x1},${d.yB1} ${d.x0},${d.yB0}`}
            fill="#3D241C"
            stroke="#C9963B"
            strokeWidth="4"
          />
          {/* Espejo lado derecho */}
          <polygon
            points={`${1920 - d.x0},${d.yT0} ${1920 - d.x1},${d.yT1} ${1920 - d.x1},${d.yB1} ${1920 - d.x0},${d.yB0}`}
            fill="#331E18"
            stroke="#C9963B"
            strokeWidth="4"
          />
        </g>
      ))}

      {/* Fondo del pasillo: arco lejano con luz cálida misteriosa */}
      <rect x="740" y="360" width="440" height="380" fill="#090C14" stroke="#C9963B" strokeWidth="4" />
      <circle cx="960" cy="540" r={(190 * flicker).toFixed(1)} fill="#F59E0B" opacity={0.14 * warmth} />
      {/* Placa de piso elegante (solo si hay etiqueta) */}
      {floorLabel ? (
        <g transform="translate(960 285)">
          <rect x="-118" y="-32" width="236" height="64" rx="8" fill="#181211" stroke="#D99B26" strokeWidth="3.5" />
          <text x="0" y="12" textAnchor="middle" fontFamily={FONTS.serifDisplay} fontSize="34" fontWeight="700" fill="#FEF3C7">
            {floorLabel}
          </text>
        </g>
      ) : null}
    </g>
  );
};

/** Fachada exterior Art-Deco del Hotel bajo la lluvia nocturna */
export const HotelExteriorBackdrop: React.FC<{
  frame: number;
  mood?: 'rain' | 'dawn';
}> = ({ frame, mood = 'rain' }) => {
  const isDawn = mood === 'dawn';
  const flicker = 0.92 + Math.sin(frame * 0.35) * 0.08;

  return (
    <g>
      <rect x="-40" y="-40" width="2000" height="640" fill={isDawn ? '#3E2D3D' : '#070B14'} />
      <rect x="-40" y="320" width="2000" height="540" fill={isDawn ? '#D4834E' : '#101829'} />
      {isDawn ? (
        <circle cx="1520" cy="480" r="190" fill="#FEF08A" opacity="0.55" />
      ) : (
        <circle cx="340" cy="175" r="46" fill="#FAF5E4" opacity="0.72" />
      )}

      {/* Torre central del Hotel de los 100 Pisos (simetría Art-Deco impecable) */}
      <g transform="translate(960 820)">
        <rect x="-320" y="-760" width="640" height="760" fill="#131926" stroke={H_INK} strokeWidth="6" />
        <rect x="-470" y="-560" width="150" height="560" fill="#0F1420" stroke={H_INK} strokeWidth="5" />
        <rect x="320" y="-560" width="150" height="560" fill="#0F1420" stroke={H_INK} strokeWidth="5" />
        {/* Molduras verticales doradas */}
        {[-250, -130, 130, 250].map((mx) => (
          <line key={mx} x1={mx} y1="-750" x2={mx} y2="-220" stroke="#C9963B" strokeWidth="3" opacity="0.45" />
        ))}
        {/* Ventanas sutiles (menos ventanas amarillas brillantes para atmósfera cinematográfica) */}
        {Array.from({ length: 5 }, (_, row) =>
          [-200, -70, 70, 200].map((wx, col) => {
            const lit = (row * 5 + col * 3) % 4 === 1;
            return (
              <rect
                key={`${row}-${col}`}
                x={wx - 22}
                y={-720 + row * 74}
                width="44"
                height="48"
                rx="4"
                fill={lit ? '#D99B26' : '#192234'}
                opacity={lit ? 0.36 * flicker : 0.72}
                stroke={H_INK}
                strokeWidth="3"
              />
            );
          })
        )}
        {/* Marquesina elevada por encima de las cabezas para que nunca quede tapada */}
        <polygon points="-255,-320 255,-320 290,-260 -290,-260" fill="#4C1D24" stroke="#D99B26" strokeWidth="5" />
        <text x="0" y="-278" textAnchor="middle" fontFamily={FONTS.serifDisplay} fontSize="38" fontWeight="700" fill="#FEF3C7" letterSpacing="7">
          GRAN HOTEL
        </text>
        {/* Arco giratorio dorado de la entrada */}
        <path d="M -98 0 L -98 -135 A 98 98 0 0 1 98 -135 L 98 0 Z" fill="#FDE68A" opacity="0.62" stroke={H_INK} strokeWidth="5" />
        <line x1="0" y1="-260" x2="0" y2="0" stroke={H_INK} strokeWidth="4" opacity="0.55" />
      </g>

      {/* Acera húmeda con reflejo cálido */}
      <rect x="-40" y="812" width="2000" height="310" fill="#0D121D" stroke={H_INK} strokeWidth="4" />
      <ellipse cx="960" cy="905" rx="220" ry="38" fill="#F59E0B" opacity="0.18" />

      {/* Lluvia diagonal animada si mood='rain' */}
      {!isDawn ? (
        <g stroke="#94A3B8" strokeWidth="2.2" opacity="0.34" strokeLinecap="round">
          {Array.from({ length: 42 }, (_, i) => {
            const rx = ((i * 197 + frame * 18) % 2100) - 90;
            const ry = ((i * 131 + frame * 44) % 1200) - 100;
            return <line key={i} x1={rx} y1={ry} x2={rx - 14} y2={ry + 42} />;
          })}
        </g>
      ) : null}
    </g>
  );
};

/** Ascensor vintage Art-Deco de rejilla con indicador de piso en latón animado */
export const HotelElevatorBackdrop: React.FC<{
  frame: number;
  floorNum: number;
  rising?: boolean;
}> = ({ frame, floorNum, rising = true }) => {
  const beamShift = rising ? (frame * 22) % 360 : 0;
  // Aguja del semicírculo de pisos (-78deg = piso 1, +78deg = piso 100)
  const ratio = Math.max(0, Math.min(1, (floorNum - 1) / 99));
  const needleDeg = -78 + ratio * 156;

  return (
    <g>
      {/* Hueco del ascensor al fondo con vigas desplazándose */}
      <rect x="-40" y="-40" width="2000" height="1160" fill="#090C14" />
      {[-360, 0, 360, 720, 1080].map((by, i) => (
        <rect key={i} x="220" y={by + beamShift} width="1480" height="34" fill="#161D2C" opacity="0.72" />
      ))}

      {/* Cabina de madera caoba y latón */}
      <rect x="240" y="130" width="1440" height="840" fill="#1B1214" opacity="0.88" stroke="#C9963B" strokeWidth="7" />
      <rect x="268" y="158" width="1384" height="784" fill="none" stroke="#8B6424" strokeWidth="3" />

      {/* Rejilla de hierro en rombos (estilo ascensor clásico) */}
      <g stroke="#2C3445" strokeWidth="4" opacity="0.52">
        {Array.from({ length: 14 }, (_, i) => (
          <g key={i}>
            <line x1={270 + i * 104} y1="160" x2={270 + i * 104 + 180} y2="940" />
            <line x1={270 + i * 104 + 180} y1="160" x2={270 + i * 104} y2="940" />
          </g>
        ))}
      </g>

      {/* Semicírculo indicador de latón en el dintel superior */}
      <g transform="translate(960 225)">
        <path d="M -175 0 A 175 140 0 0 1 175 0 Z" fill="#131012" stroke="#D99B26" strokeWidth="6" />
        <path d="M -148 -8 A 148 115 0 0 1 148 -8" fill="none" stroke="#FDE68A" strokeWidth="2.5" opacity="0.55" />
        <text x="-126" y="-22" fontFamily={FONTS.subtitle} fontSize="22" fontWeight="700" fill="#CBD5E1">1</text>
        <text x="0" y="-102" textAnchor="middle" fontFamily={FONTS.subtitle} fontSize="24" fontWeight="700" fill="#FDE68A">50</text>
        <text x="108" y="-22" fontFamily={FONTS.subtitle} fontSize="22" fontWeight="700" fill="#FBBF24">100</text>
        {/* Aguja dorada viva */}
        <g transform={`rotate(${needleDeg.toFixed(1)})`}>
          <line x1="0" y1="0" x2="0" y2="-112" stroke="#F59E0B" strokeWidth="7" strokeLinecap="round" />
          <circle cx="0" cy="0" r="14" fill="#FEF08A" stroke={H_INK} strokeWidth="3.5" />
        </g>
        <rect x="-86" y="14" width="172" height="44" rx="8" fill="#0B0E16" stroke="#D99B26" strokeWidth="3" />
        <text x="0" y="45" textAnchor="middle" fontFamily={FONTS.serifDisplay} fontSize="28" fontWeight="700" fill="#FEF3C7">
          PISO {Math.round(floorNum)}
        </text>
      </g>

      {/* Suelo de cabina */}
      <rect x="-40" y="830" width="2000" height="290" fill="#141117" stroke={H_INK} strokeWidth="4" />
    </g>
  );
};

/** Interiores arquitectónicos de habitaciones: 101 (chimenea cálida), Piso 14, Piso 48 (piano), Suite 100 (noche/alba) */
export const HotelRoomBackdrop: React.FC<{
  frame: number;
  variant: 'cozy_101' | 'lux_14' | 'lux_48' | 'suite_100' | 'suite_100_dawn';
  curtainOpen?: number; // 0..1 para amanecer en suite 100
}> = ({ frame, variant, curtainOpen = 0 }) => {
  const flame = 1 + Math.sin(frame * 0.38) * 0.12;
  const isDawn = variant === 'suite_100_dawn';
  const wall =
    variant === 'cozy_101'
      ? '#211917'
      : variant === 'lux_14'
        ? '#161D2C'
        : variant === 'lux_48'
          ? '#1A1726'
          : isDawn
            ? '#324159'
            : '#1B1822';

  return (
    <g>
      <rect x="-40" y="-40" width="2000" height="860" fill={wall} />
      {/* Molduras elegantes de pared */}
      <rect x="60" y="70" width="1800" height="690" fill="none" stroke="#C9963B" strokeWidth="3" opacity="0.28" />

      {variant === 'cozy_101' ? (
        <g>
          {/* Chimenea encendida cálida a la derecha */}
          <g transform="translate(1410 815)">
            <rect x="-175" y="-340" width="350" height="340" fill="#3B2520" stroke={H_INK} strokeWidth="5" />
            <rect x="-195" y="-364" width="390" height="28" rx="4" fill="#52332B" stroke={H_INK} strokeWidth="5" />
            <path d="M -98 0 L -98 -165 A 98 95 0 0 1 98 -165 L 98 0 Z" fill="#0B090C" stroke={H_INK} strokeWidth="5" />
            {/* Fuego vivo + halo ámbar */}
            <circle cx="0" cy="-76" r={(240 * flame).toFixed(1)} fill="#F59E0B" opacity="0.2" />
            <path d={`M 0 ${(-150 * flame).toFixed(1)} C 56 -88, 54 -14, 0 -4 C -54 -14, -56 -88, 0 ${(-150 * flame).toFixed(1)} Z`} fill="#F97316" stroke={H_INK} strokeWidth="3" />
            <path d={`M 0 ${(-102 * flame).toFixed(1)} C 28 -58, 28 -16, 0 -8 C -28 -16, -28 -58, 0 ${(-102 * flame).toFixed(1)} Z`} fill="#FEF08A" />
          </g>
          {/* Cama tibia a la izquierda */}
          <g transform="translate(460 815)">
            <rect x="-260" y="-210" width="36" height="210" rx="6" fill="#4A2E21" stroke={H_INK} strokeWidth="5" />
            <rect x="-230" y="-125" width="460" height="90" rx="14" fill="#9A3B2E" stroke={H_INK} strokeWidth="5" />
            <rect x="-215" y="-155" width="130" height="52" rx="14" fill="#FAF6EE" stroke={H_INK} strokeWidth="4" />
            <rect x="-240" y="-42" width="480" height="42" fill="#3B251B" stroke={H_INK} strokeWidth="4.5" />
          </g>
        </g>
      ) : null}

      {variant === 'lux_14' ? (
        <g>
          {/* Ventanal de balcón con luz de luna */}
          <g transform="translate(960 120)">
            <path d="M -220 695 L -220 140 A 220 140 0 0 1 220 140 L 220 695 Z" fill="#111C30" stroke="#D99B26" strokeWidth="6" />
            <circle cx="95" cy="145" r="42" fill="#FAF5E4" opacity="0.82" />
            <line x1="0" y1="0" x2="0" y2="695" stroke="#D99B26" strokeWidth="5" />
            <line x1="-220" y1="360" x2="220" y2="360" stroke="#D99B26" strokeWidth="4" />
            {/* Cortinas de terciopelo */}
            <path d="M -255 0 L -150 0 Q -185 350, -230 695 L -255 695 Z" fill="#4C1D2B" stroke={H_INK} strokeWidth="4" />
            <path d="M 255 0 L 150 0 Q 185 350, 230 695 L 255 695 Z" fill="#4C1D2B" stroke={H_INK} strokeWidth="4" />
          </g>
        </g>
      ) : null}

      {variant === 'lux_48' ? (
        <g>
          {/* Ventanales panorámicos con skyline nocturno + piano de cola */}
          <rect x="260" y="130" width="1400" height="460" rx="8" fill="#0B1324" stroke="#D99B26" strokeWidth="6" />
          {[320, 460, 610, 780, 960, 1140, 1340, 1510].map((bx, i) => (
            <rect key={i} x={bx} y={320 + (i % 3) * 45} width={86} height={270 - (i % 3) * 45} fill="#060A14" />
          ))}
          {/* Piano de cola elegante a la derecha */}
          <g transform="translate(1320 815)">
            <path d="M -240 -145 C -240 -215, 40 -235, 190 -165 C 240 -140, 240 -95, 190 -95 L -240 -95 Z" fill="#0D0F16" stroke="#C9963B" strokeWidth="5" />
            <rect x="-220" y="-120" width="150" height="24" fill="#FAF6EE" stroke={H_INK} strokeWidth="3" />
            <rect x="-215" y="-95" width="22" height="95" fill="#0D0F16" stroke={H_INK} strokeWidth="4" />
            <rect x="165" y="-95" width="22" height="95" fill="#0D0F16" stroke={H_INK} strokeWidth="4" />
          </g>
        </g>
      ) : null}

      {variant === 'suite_100' || variant === 'suite_100_dawn' ? (
        <g>
          <defs>
            <linearGradient id="suiteDawnSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1E293B" />
              <stop offset="48%" stopColor="#64748B" />
              <stop offset="82%" stopColor="#FDBA74" />
              <stop offset="100%" stopColor="#FEF3C7" />
            </linearGradient>
            <linearGradient id="suiteNightSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#070B16" />
              <stop offset="100%" stopColor="#172036" />
            </linearGradient>
          </defs>

          {/* Columnas estriadas de mármol y capiteles dorados Art-Deco */}
          {[140, 1780].map((cx, i) => (
            <g key={i} transform={`translate(${cx} 0)`}>
              <rect x="-56" y="40" width="112" height="770" fill="#D6D3CD" stroke={H_INK} strokeWidth="5" />
              <line x1="-24" y1="60" x2="-24" y2="790" stroke="#A8A29E" strokeWidth="3.5" />
              <line x1="0" y1="60" x2="0" y2="790" stroke="#A8A29E" strokeWidth="3.5" />
              <line x1="24" y1="60" x2="24" y2="790" stroke="#A8A29E" strokeWidth="3.5" />
              <rect x="-70" y="40" width="140" height="36" rx="4" fill="#D99B26" stroke={H_INK} strokeWidth="4" />
              <rect x="-70" y="774" width="140" height="36" rx="4" fill="#B4822C" stroke={H_INK} strokeWidth="4" />
            </g>
          ))}

          {/* Ventanal imperial del piso 100 con degradado de amanecer y montantes arquitectónicos */}
          <rect x="240" y="95" width="1440" height="620" rx="10" fill={isDawn ? 'url(#suiteDawnSky)' : 'url(#suiteNightSky)'} stroke="#F59E0B" strokeWidth="7" />
          {/* Skyline lejano de la ciudad bajo las nubes */}
          <path
            d="M 245 710 L 245 565 L 350 565 L 350 495 L 440 495 L 440 585 L 580 585 L 580 460 L 680 460 L 680 560 L 850 560 L 850 440 L 960 440 L 960 555 L 1120 555 L 1120 480 L 1260 480 L 1260 570 L 1430 570 L 1430 510 L 1560 510 L 1560 580 L 1675 580 L 1675 710 Z"
            fill={isDawn ? '#334155' : '#060A14'}
            opacity={isDawn ? 0.48 : 0.85}
          />
          {isDawn ? (
            <g>
              <circle cx="960" cy="520" r="145" fill="#FEF08A" opacity={0.35 + curtainOpen * 0.45} />
              <polygon points="320,95 1600,95 1920,1080 0,1080" fill="#FEF3C7" opacity={0.14 * (0.4 + curtainOpen)} />
            </g>
          ) : (
            <g>
              {[340, 560, 820, 1120, 1410, 1560].map((cx, i) => (
                <circle key={i} cx={cx} cy={195 + (i % 3) * 65} r="4" fill="#FEF08A" opacity="0.72" />
              ))}
            </g>
          )}
          {/* Montantes dorados del ventanal imperial */}
          {[590, 960, 1330].map((mx) => (
            <line key={mx} x1={mx} y1="95" x2={mx} y2="715" stroke="#C9963B" strokeWidth="5" opacity="0.65" />
          ))}
          <line x1="240" y1="360" x2="1680" y2="360" stroke="#C9963B" strokeWidth="5" opacity="0.65" />

          {/* Cortinas gigantes abriéndose lateralmente */}
          <rect x="240" y="95" width={Math.max(110, 720 * (1 - curtainOpen * 0.82))} height="620" fill="#5C1B28" stroke={H_INK} strokeWidth="5" />
          <rect x={1680 - Math.max(110, 720 * (1 - curtainOpen * 0.82))} y="95" width={Math.max(110, 720 * (1 - curtainOpen * 0.82))} height="620" fill="#5C1B28" stroke={H_INK} strokeWidth="5" />

          {/* Lámpara araña imperial dorada colgando del techo */}
          <g transform="translate(960 0)">
            <line x1="0" y1="0" x2="0" y2="95" stroke="#FBBF24" strokeWidth="6" />
            <path d="M -185 95 L 185 95 L 145 145 L -145 145 Z" fill="#FEF3C7" stroke="#D99B26" strokeWidth="4.5" opacity="0.92" />
            <path d="M -115 145 L 115 145 L 82 186 L -82 186 Z" fill="#FDE68A" stroke="#D99B26" strokeWidth="4" />
            <circle cx="0" cy="140" r="210" fill="#F59E0B" opacity={isDawn ? 0.08 : 0.18} />
          </g>

          {/* Cama imperial de terciopelo y cabecero dorado */}
          <g transform="translate(1280 820)">
            <path d="M -255 -245 Q 0 -300, 255 -245 L 255 -130 L -255 -130 Z" fill="#B4822C" stroke={H_INK} strokeWidth="5" />
            <rect x="-240" y="-135" width="480" height="95" rx="14" fill="#7C2D3C" stroke="#FBBF24" strokeWidth="5" />
            <rect x="-215" y="-168" width="170" height="48" rx="12" fill="#FAF6EE" stroke={H_INK} strokeWidth="4" />
            <rect x="-250" y="-42" width="500" height="42" fill="#D99B26" stroke={H_INK} strokeWidth="4.5" />
          </g>
        </g>
      ) : null}

      {/* Suelo de madera o mármol con vetas reales */}
      <rect
        x="-40"
        y="810"
        width="2000"
        height="310"
        fill={variant === 'suite_100' || isDawn ? '#CBC6BC' : '#1E1614'}
        stroke={H_INK}
        strokeWidth="4"
      />
      {variant === 'suite_100' || isDawn ? (
        <g stroke="#948E84" strokeWidth="3" opacity="0.45" fill="none">
          <path d="M 120 845 Q 340 885, 520 855 T 960 910" />
          <path d="M 1080 840 Q 1340 905, 1620 870 T 1890 935" />
          <path d="M 280 960 Q 620 990, 940 950 T 1560 1010" />
        </g>
      ) : null}
    </g>
  );
};

/** Máscara innovadora de Ojo de Cerradura de Latón (Keyhole Iris) para espiar habitaciones */
export const KeyholeOverlay: React.FC<{ openScale?: number }> = ({ openScale = 1 }) => (
  <g>
    <path
      d={`M -40 -40 H 1960 V 1120 H -40 Z
          M 960 ${(440 - 175 * openScale).toFixed(1)}
          A ${(175 * openScale).toFixed(1)} ${(175 * openScale).toFixed(1)} 0 1 0 ${(960 + 96 * openScale).toFixed(1)} ${(595 + 20 * openScale).toFixed(1)}
          L ${(960 + 165 * openScale).toFixed(1)} ${(910).toFixed(1)}
          L ${(960 - 165 * openScale).toFixed(1)} ${(910).toFixed(1)}
          L ${(960 - 96 * openScale).toFixed(1)} ${(595 + 20 * openScale).toFixed(1)}
          A ${(175 * openScale).toFixed(1)} ${(175 * openScale).toFixed(1)} 0 1 0 960 ${(440 - 175 * openScale).toFixed(1)} Z`}
      fill="#06080E"
      fillRule="evenodd"
      opacity="0.93"
    />
    <circle cx="960" cy="440" r={(182 * openScale).toFixed(1)} fill="none" stroke="#C9963B" strokeWidth="7" opacity="0.65" />
  </g>
);

