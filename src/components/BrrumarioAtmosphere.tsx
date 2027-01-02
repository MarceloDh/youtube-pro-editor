import React, { useId } from 'react';

interface AtmosphericLayerProps {
  frame: number;
  width?: number;
  height?: number;
  /** Intensidad de niebla en movimiento (0..1) */
  mistOpacity?: number;
  /** Intensidad de luces bokeh desenfocadas en primer plano (0..1) */
  bokehOpacity?: number;
  /** Posición X de la fuente de luz cálida de rebote (0..width) */
  warmLightX?: number;
  /** Posición Y de la fuente de luz cálida de rebote (0..height) */
  warmLightY?: number;
  /** Intensidad de luz cálida de rebote vs sombra azul fría (0..1) */
  warmLightIntensity?: number;
}

/**
 * Capas atmosféricas cinematográficas para el canal Brrumario:
 * - Cero cuadrículas planas de ventanas amarillas ni fondos geométricos vacíos.
 * - Profundidad real por capas: cielo nocturno azul frío, siluetas lejanas suaves,
 *   niebla viva en movimiento, luz de rebote cálida localizada y bokeh desenfocado en primer plano.
 */
export const BrrumarioAtmosphere: React.FC<AtmosphericLayerProps> = ({
  frame,
  width = 1920,
  height = 1080,
  mistOpacity = 0.28,
  bokehOpacity = 0.32,
  warmLightX = 1280,
  warmLightY = 520,
  warmLightIntensity = 0.34,
}) => {
  const uid = useId().replace(/:/g, '');
  const skyId = `br-sky-${uid}`;
  const warmId = `br-warm-${uid}`;
  const vignetteId = `br-vig-${uid}`;
  const blurId = `br-bokeh-${uid}`;

  const driftA = ((frame * 0.45) % 420) - 210;
  const driftB = -((frame * 0.28) % 360) + 180;
  const warmPulse = 1 + Math.sin(frame * 0.09) * 0.06;

  const bokehOrbs = [
    { x: width * 0.12, y: height * 0.22, r: 46, c: '#F59E0B', speed: 0.18 },
    { x: width * 0.26, y: height * 0.78, r: 62, c: '#38BDF8', speed: -0.14 },
    { x: width * 0.78, y: height * 0.18, r: 52, c: '#FBBF24', speed: 0.22 },
    { x: width * 0.88, y: height * 0.74, r: 70, c: '#60A5FA', speed: -0.16 },
    { x: width * 0.52, y: height * 0.86, r: 38, c: '#F59E0B', speed: 0.12 },
  ];

  return (
    <g>
      <defs>
        <linearGradient id={skyId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#050A14" />
          <stop offset="55%" stopColor="#0B1628" />
          <stop offset="100%" stopColor="#122138" />
        </linearGradient>
        <radialGradient id={warmId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F59E0B" stopOpacity={warmLightIntensity} />
          <stop offset="45%" stopColor="#D97706" stopOpacity={warmLightIntensity * 0.38} />
          <stop offset="100%" stopColor="#0B1628" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={vignetteId} cx="50%" cy="48%" r="70%">
          <stop offset="52%" stopColor="#000000" stopOpacity="0" />
          <stop offset="100%" stopColor="#02050B" stopOpacity="0.62" />
        </radialGradient>
        <filter id={blurId} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="16" />
        </filter>
      </defs>

      {/* Base nocturna fría en capas */}
      <rect x="0" y="0" width={width} height={height} fill={`url(#${skyId})`} />

      {/* Contraste cálido localizado (luz de rebote ámbar vs sombra azul fría) */}
      <ellipse
        cx={warmLightX}
        cy={warmLightY}
        rx={460 * warmPulse}
        ry={380 * warmPulse}
        fill={`url(#${warmId})`}
      />

      {/* Niebla en movimiento (2 bandas de paralaje) */}
      {mistOpacity > 0 ? (
        <g opacity={mistOpacity} filter={`url(#${blurId})`}>
          <ellipse cx={width * 0.32 + driftA} cy={height * 0.72} rx={width * 0.42} ry={115} fill="#93C5FD" opacity="0.28" />
          <ellipse cx={width * 0.72 + driftB} cy={height * 0.80} rx={width * 0.48} ry={130} fill="#CBD5E1" opacity="0.22" />
        </g>
      ) : null}

      {/* Bokeh desenfocado en primer plano */}
      {bokehOpacity > 0 ? (
        <g opacity={bokehOpacity} filter={`url(#${blurId})`}>
          {bokehOrbs.map((orb, i) => (
            <circle
              key={i}
              cx={orb.x + Math.sin(frame * 0.02 + i * 1.7) * 18}
              cy={orb.y + Math.cos(frame * 0.018 + i) * 12}
              r={orb.r}
              fill={orb.c}
              opacity="0.35"
            />
          ))}
        </g>
      ) : null}

      {/* Viñeta cinematográfica suave */}
      <rect x="0" y="0" width={width} height={height} fill={`url(#${vignetteId})`} />
    </g>
  );
};
