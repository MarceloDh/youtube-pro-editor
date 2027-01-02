import React from 'react';
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { FONTS } from '../fonts';
import { BrrumarioAtmosphere } from './BrrumarioAtmosphere';
import { LH_INK } from './LighthouseCharacters';

export type LighthouseMgPreset =
  | 'lh_chapter_card'
  | 'lh_mg_effort_vs_invisible'
  | 'lh_mg_applause_vs_beacon'
  | 'lh_outro_endscreen';

interface LighthouseMgProps {
  preset: LighthouseMgPreset;
  title?: string;
}

/**
 * Motion Graphics cinematográficos para Brrumario pm07 (Sección 5F + 5G):
 * - Cero fondos planos PowerPoint/Canva; todo hereda la atmósfera nocturna del faro.
 * - Curva trazada en vivo (`stroke-dashoffset`) con punto focal ámbar y cero colisiones.
 * - Split-Screen en 2 tiempos con metáfora visual 75/25 y márgenes seguros >= 90px.
 * - Marca unificada "Brrumario".
 */
export const LighthouseMotionGraphic: React.FC<LighthouseMgProps> = ({ preset, title }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  if (preset === 'lh_chapter_card') {
    const enter = spring({ frame, fps, config: { damping: 18, stiffness: 110 } });
    const fadeOut = interpolate(frame, [Math.max(10, durationInFrames - 14), durationInFrames], [1, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const parts = (title || 'I · El Silencio del Aplauso').split('·').map((s) => s.trim());
    const numeral = parts.length > 1 ? parts[0] : 'CAPÍTULO';
    const heading = parts.length > 1 ? parts.slice(1).join(' · ') : parts[0];

    return (
      <AbsoluteFill style={{ backgroundColor: '#050A14', opacity: fadeOut }}>
        <svg width="1920" height="1080" viewBox="0 0 1920 1080">
          <BrrumarioAtmosphere frame={frame} mistOpacity={0.34} bokehOpacity={0.28} warmLightX={960} warmLightY={540} warmLightIntensity={0.24} />
          <g transform={`translate(960 520) translate(0 ${((1 - enter) * 24).toFixed(1)})`} opacity={enter}>
            <text x="0" y="-76" textAnchor="middle" fontFamily={FONTS.subtitle} fontSize="28" fontWeight="700" fill="#F59E0B" letterSpacing="7">
              {numeral.toUpperCase()}
            </text>
            <line
              x1={(-140 * enter).toFixed(1)}
              y1="-42"
              x2={(140 * enter).toFixed(1)}
              y2="-42"
              stroke="#F59E0B"
              strokeWidth="2.5"
              opacity="0.72"
            />
            <text x="0" y="34" textAnchor="middle" fontFamily={FONTS.serifDisplay} fontSize="78" fontWeight="800" fill="#FAF6EE">
              {heading}
            </text>
            <text x="0" y="108" textAnchor="middle" fontFamily={FONTS.subtitle} fontSize="22" fontWeight="600" fill="#94A3B8" letterSpacing="5">
              BRRUMARIO
            </text>
          </g>
        </svg>
      </AbsoluteFill>
    );
  }

  if (preset === 'lh_mg_effort_vs_invisible') {
    const drawProg = interpolate(frame, [8, Math.max(24, durationInFrames - 18)], [0, 1], {
      easing: Easing.out(Easing.cubic),
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const curveLen = 1320;
    const tipX = 290 + drawProg * 1240;
    const tipY = 760 - Math.pow(drawProg, 1.85) * 430;

    return (
      <AbsoluteFill style={{ backgroundColor: '#050A14' }}>
        <svg width="1920" height="1080" viewBox="0 0 1920 1080">
          <defs>
            <linearGradient id="lh-mg-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
            </linearGradient>
          </defs>
          <BrrumarioAtmosphere frame={frame} mistOpacity={0.3} bokehOpacity={0.25} warmLightX={1380} warmLightY={360} warmLightIntensity={0.28} />

          {/* Título principal >= 58px sin subtítulo largo debajo */}
          <text x="960" y="148" textAnchor="middle" fontFamily={FONTS.serifDisplay} fontSize="60" fontWeight="800" fill="#FAF6EE">
            Aplausos visibles vs. Impacto real
          </text>

          {/* Ejes limpios */}
          <line x1="280" y1="810" x2="1620" y2="810" stroke="#475569" strokeWidth="3" />
          <line x1="280" y1="260" x2="280" y2="810" stroke="#475569" strokeWidth="3" />

          {/* Hitos eje X >= 30px */}
          <text x="310" y="868" fontFamily={FONTS.subtitle} fontSize="30" fontWeight="600" fill="#94A3B8">Noche 1</text>
          <text x="950" y="868" textAnchor="middle" fontFamily={FONTS.subtitle} fontSize="30" fontWeight="600" fill="#94A3B8">Año 2</text>
          <text x="1550" y="868" textAnchor="end" fontFamily={FONTS.subtitle} fontSize="30" fontWeight="600" fill="#FDE68A">Noche 1.460</text>

          {/* Línea plana gris: Aplausos recibidos */}
          <line
            x1="290"
            y1="742"
            x2={290 + drawProg * 1240}
            y2="742"
            stroke="#64748B"
            strokeWidth="5"
            strokeDasharray="14 12"
          />
          <text x="1530" y="710" textAnchor="end" fontFamily={FONTS.subtitle} fontSize="30" fontWeight="700" fill="#94A3B8" opacity={drawProg}>
            Aplausos que escuchas
          </text>

          {/* Área suave bajo la curva dorada */}
          <path
            d="M 290 760 C 660 735, 1080 595, 1530 330 L 1530 810 L 290 810 Z"
            fill="url(#lh-mg-fill)"
            opacity={drawProg * 0.85}
          />

          {/* Curva dorada trazada en vivo */}
          <path
            d="M 290 760 C 660 735, 1080 595, 1530 330"
            fill="none"
            stroke="#F59E0B"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={curveLen}
            strokeDashoffset={curveLen * (1 - drawProg)}
          />

          {/* Chispa cálida en la punta */}
          <circle cx={tipX} cy={tipY} r="24" fill="#F59E0B" opacity="0.32" />
          <circle cx={tipX} cy={tipY} r="10" fill="#FFFBEB" stroke="#F59E0B" strokeWidth="4" />

          {/* Etiqueta con margen limpio POR ENCIMA del punto final (cero colisión) */}
          <text
            x="1530"
            y="272"
            textAnchor="end"
            fontFamily={FONTS.serifDisplay}
            fontSize="36"
            fontWeight="800"
            fill="#FDE68A"
            opacity={interpolate(drawProg, [0.55, 1], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}
          >
            Rumbos salvados en silencio
          </text>
        </svg>
      </AbsoluteFill>
    );
  }

  if (preset === 'lh_mg_applause_vs_beacon') {
    const leftIn = spring({ frame, fps, config: { damping: 16, stiffness: 130 } });
    const rightDelay = Math.round(fps * 1.45);
    const rightIn = spring({ frame: Math.max(0, frame - rightDelay), fps, config: { damping: 16, stiffness: 120 } });
    const flicker = 0.45 + Math.sin(frame * 0.4) * 0.2;

    return (
      <AbsoluteFill style={{ backgroundColor: '#050A14' }}>
        <svg width="1920" height="1080" viewBox="0 0 1920 1080">
          <defs>
            <radialGradient id="lh-split-warm" cx="50%" cy="54%" r="48%">
              <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.46" />
              <stop offset="55%" stopColor="#D97706" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#07101E" stopOpacity="0" />
            </radialGradient>
            <clipPath id="lh-right-clip">
              <rect x={960 + (1 - rightIn) * 960} y="0" width="960" height="1080" />
            </clipPath>
          </defs>

          <BrrumarioAtmosphere frame={frame} mistOpacity={0.32} bokehOpacity={0.22} warmLightX={1440} warmLightY={540} warmLightIntensity={0.36 * rightIn} />

          {/* MITAD IZQUIERDA (entra primero): Foco efímero dependiente del público */}
          <g opacity={leftIn}>
            <rect x="0" y="0" width="960" height="1080" fill="#07101E" opacity="0.62" />
            {/* Elemento visual 75/25: foco teatral apagándose + silueta */}
            <g transform="translate(480 610)" opacity={0.85}>
              <polygon points="0,-165 -195,210 195,210" fill="#64748B" opacity={0.14 * flicker} />
              <rect x="-34" y="-190" width="68" height="36" rx="8" fill="#1E293B" stroke={LH_INK} strokeWidth="4" />
              <ellipse cx="0" cy="185" rx="145" ry="22" fill="#334155" opacity={0.25 * flicker} />
              <circle cx="0" cy="70" r="26" fill="#1E293B" stroke={LH_INK} strokeWidth="3.5" />
              <path d="M -32 182 L -22 102 L 22 102 L 32 182 Z" fill="#1E293B" stroke={LH_INK} strokeWidth="3.5" />
            </g>
            <text x="480" y="168" textAnchor="middle" fontFamily={FONTS.subtitle} fontSize="26" fontWeight="700" fill="#94A3B8" letterSpacing="4">
              BUSCAR APLAUSOS
            </text>
            <text x="480" y="268" textAnchor="middle" fontFamily={FONTS.serifDisplay} fontSize="62" fontWeight="800" fill="#CBD5E1">
              Si nadie mira,
            </text>
            <text x="480" y="340" textAnchor="middle" fontFamily={FONTS.serifDisplay} fontSize="62" fontWeight="800" fill="#94A3B8">
              se apaga
            </text>
          </g>

          {/* MITAD DERECHA (reveal en segundo tiempo): Faro iluminando el horizonte */}
          <g clipPath="url(#lh-right-clip)">
            <rect x="960" y="0" width="960" height="1080" fill="url(#lh-split-warm)" />
            {/* Elemento visual 75/25: silueta de faro con haz radial ámbar real */}
            <g transform="translate(1440 615)">
              <polygon points="0,-118 480,-250 480,40 0,-84" fill="#F59E0B" opacity="0.24" />
              <polygon points="0,-118 -420,-220 -420,20 0,-84" fill="#F59E0B" opacity="0.16" />
              <path d="M -42 188 L -28 -70 L 28 -70 L 42 188 Z" fill="#253447" stroke={LH_INK} strokeWidth="4" />
              <rect x="-26" y="-128" width="52" height="58" rx="6" fill="#FEF08A" stroke={LH_INK} strokeWidth="4" />
              <circle cx="0" cy="-99" r="68" fill="#F59E0B" opacity="0.32" />
              <path d="M -34 -128 C -30 -158, 30 -158, 34 -128 Z" fill="#1E293B" stroke={LH_INK} strokeWidth="4" />
            </g>
            <text x="1440" y="168" textAnchor="middle" fontFamily={FONTS.subtitle} fontSize="26" fontWeight="700" fill="#F59E0B" letterSpacing="4">
              SER UN FARO
            </text>
            <text x="1440" y="268" textAnchor="middle" fontFamily={FONTS.serifDisplay} fontSize="62" fontWeight="800" fill="#FAF6EE">
              Brilla aunque
            </text>
            <text x="1440" y="340" textAnchor="middle" fontFamily={FONTS.serifDisplay} fontSize="62" fontWeight="800" fill="#FDE68A">
              nadie aplauda
            </text>
          </g>

          {/* Línea divisoria luminosa */}
          <line x1="960" y1="96" x2="960" y2="984" stroke="#F59E0B" strokeWidth="3" opacity={0.68 * rightIn} />
        </svg>
      </AbsoluteFill>
    );
  }

  // Outro oficial de 7s de Brrumario con espacio para tarjetas finales de YouTube
  const enter = spring({ frame, fps, config: { damping: 18, stiffness: 110 } });
  const beamSweep = -12 + Math.sin(frame * 0.03) * 14;

  return (
    <AbsoluteFill style={{ backgroundColor: '#050A14' }}>
      <svg width="1920" height="1080" viewBox="0 0 1920 1080">
        <BrrumarioAtmosphere frame={frame} mistOpacity={0.3} bokehOpacity={0.32} warmLightX={960} warmLightY={210} warmLightIntensity={0.34} />
        <g transform={`translate(960 155) rotate(${beamSweep.toFixed(1)})`} opacity="0.16">
          <polygon points="0,0 1100,-180 1100,180" fill="#F59E0B" />
          <polygon points="0,0 -1100,-180 -1100,180" fill="#F59E0B" />
        </g>

        <g opacity={enter}>
          <text x="960" y="148" textAnchor="middle" fontFamily={FONTS.serifDisplay} fontSize="64" fontWeight="800" fill="#FAF6EE" letterSpacing="4">
            BRRUMARIO
          </text>
          <text x="960" y="204" textAnchor="middle" fontFamily={FONTS.subtitle} fontSize="28" fontWeight="600" fill="#CBD5E1">
            Sigue la historia con otra parábola nocturna
          </text>

          {/* Dos marcos limpios para End-Screen cards de YouTube */}
          <rect x="210" y="310" width="660" height="372" rx="14" fill="#0B1628" fillOpacity="0.58" stroke="#F59E0B" strokeWidth="2.5" strokeOpacity="0.55" />
          <text x="540" y="726" textAnchor="middle" fontFamily={FONTS.subtitle} fontSize="24" fontWeight="600" fill="#94A3B8">
            Siguiente parábola recomendada
          </text>

          <rect x="1050" y="310" width="660" height="372" rx="14" fill="#0B1628" fillOpacity="0.58" stroke="#F59E0B" strokeWidth="2.5" strokeOpacity="0.55" />
          <text x="1380" y="726" textAnchor="middle" fontFamily={FONTS.subtitle} fontSize="24" fontWeight="600" fill="#94A3B8">
            Más historias en Brrumario
          </text>

          <text x="960" y="920" textAnchor="middle" fontFamily={FONTS.serifDisplay} fontSize="34" fontStyle="italic" fill="#FDE68A" opacity="0.9">
            «Hay luces que nacen para que alguien más llegue a casa.»
          </text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
