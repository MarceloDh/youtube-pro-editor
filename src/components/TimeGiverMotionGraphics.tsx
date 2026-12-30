import React from 'react';
import { AbsoluteFill, Audio, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { FONTS } from '../fonts';
import { PocketWatchProp } from './TimeGiverCharacters';
import { ClockTownBackdrop } from './TimeGiverShared';

export type TimeGiverMgPreset =
  | 'tg_chapter_card'
  | 'tg_mg_hours_drain_curve'
  | 'tg_mg_yes_fear_vs_no_peace'
  | 'tg_outro_endscreen';

interface TimeGiverMgProps {
  preset: TimeGiverMgPreset;
  title?: string;
}

export const TimeGiverMotionGraphic: React.FC<TimeGiverMgProps> = ({ preset, title = '' }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // 4. Outro de ~7s para Pantalla Final de YouTube (Brrumario · visitar otros videos)
  if (preset === 'tg_outro_endscreen') {
    const enter = spring({ frame: Math.max(0, frame - 4), fps, config: { damping: 16, stiffness: 110 } });
    const cardPulse = 0.55 + 0.35 * (0.5 + 0.5 * Math.sin(frame * 0.12));

    return (
      <AbsoluteFill style={{ backgroundColor: '#0A0D14', overflow: 'hidden' }}>
        <AbsoluteFill style={{ filter: 'blur(7px) brightness(0.42)', transform: `scale(${1.04 + (frame / Math.max(1, durationInFrames)) * 0.04})` }}>
          <svg width="1920" height="1080" viewBox="0 0 1920 1080">
            <ClockTownBackdrop frame={frame} mood="dawn" towerHour={7} mistOpacity={0.12} warmGlow={0.7} showLampX={[]} />
          </svg>
        </AbsoluteFill>
        <AbsoluteFill
          style={{
            background: 'radial-gradient(ellipse at center, rgba(16,13,10,0.34) 0%, rgba(5,7,12,0.88) 100%)',
            padding: '78px 110px 84px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          {/* Encabezado Brrumario */}
          <div style={{ textAlign: 'center', opacity: enter, transform: `translateY(${(1 - enter) * -14}px)` }}>
            <div
              style={{
                fontFamily: FONTS.subtitle,
                fontSize: 24,
                fontWeight: 700,
                letterSpacing: '0.22em',
                color: '#FDE68A',
                textTransform: 'uppercase',
              }}
            >
              BRRUMARIO · PARÁBOLAS MODERNAS
            </div>
            <div
              style={{
                fontFamily: FONTS.serifDisplay,
                fontSize: 60,
                fontWeight: 700,
                color: '#FAF6EE',
                marginTop: 10,
                textShadow: '0 4px 20px rgba(0,0,0,0.8)',
              }}
            >
              Sigue explorando otra historia
            </div>
          </div>

          {/* Dos marcos 16:9 limpios para tarjetas de Pantalla Final de YouTube + botón central */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 48,
              opacity: enter,
              transform: `scale(${0.95 + enter * 0.05})`,
            }}
          >
            {/* Espacio Video Recomendado 1 */}
            <div
              style={{
                width: 660,
                height: 372,
                borderRadius: 20,
                border: `3px solid rgba(251, 191, 36, ${cardPulse.toFixed(2)})`,
                background: 'rgba(12, 16, 26, 0.56)',
                boxShadow: '0 16px 48px rgba(0,0,0,0.55)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-end',
                alignItems: 'center',
                paddingBottom: 24,
              }}
            >
              <span style={{ fontFamily: FONTS.subtitle, fontSize: 24, fontWeight: 700, color: '#FDE68A', letterSpacing: '0.08em' }}>
                SIGUIENTE PARÁBOLA →
              </span>
            </div>

            {/* Sello central circular para elemento Suscribirse */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
              <svg width="164" height="164" viewBox="-82 -82 164 164" style={{ overflow: 'visible' }}>
                <circle cx="0" cy="0" r="76" fill="rgba(18,22,32,0.8)" stroke="#F59E0B" strokeWidth="4" />
                <PocketWatchProp x={0} y={6} scale={3.1} hoursLeft={12} frame={frame} />
              </svg>
              <div style={{ fontFamily: FONTS.serifDisplay, fontSize: 30, fontWeight: 700, color: '#FEF3C7' }}>
                Brrumario
              </div>
            </div>

            {/* Espacio Video Recomendado 2 */}
            <div
              style={{
                width: 660,
                height: 372,
                borderRadius: 20,
                border: `3px solid rgba(251, 191, 36, ${cardPulse.toFixed(2)})`,
                background: 'rgba(12, 16, 26, 0.56)',
                boxShadow: '0 16px 48px rgba(0,0,0,0.55)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-end',
                alignItems: 'center',
                paddingBottom: 24,
              }}
            >
              <span style={{ fontFamily: FONTS.subtitle, fontSize: 24, fontWeight: 700, color: '#FDE68A', letterSpacing: '0.08em' }}>
                OTRA HISTORIA PARA TI →
              </span>
            </div>
          </div>

          <div style={{ textAlign: 'center', fontFamily: FONTS.subtitle, fontSize: 24, color: '#CBD5E1', opacity: 0.85 }}>
            Cuida tu tiempo · Nuevas parábolas cada semana en Brrumario
          </div>
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }

  // 1. Placa de capítulo editorial sobre el pueblo nocturno desenfocado (cero PowerPoint)
  if (preset === 'tg_chapter_card') {
    const enter = spring({ frame: Math.max(0, frame - 3), fps, config: { damping: 18, stiffness: 120 } });
    const lineW = interpolate(frame, [4, 24], [0, 320], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
    const isEpilogue = title.toLowerCase().includes('epílogo');

    return (
      <AbsoluteFill style={{ backgroundColor: '#090D16', overflow: 'hidden' }}>
        <Audio src={staticFile('sfx/bell_phase.wav')} volume={0.32} />
        <AbsoluteFill style={{ filter: 'blur(7px) brightness(0.46)', transform: `scale(${1.05 + (frame / Math.max(1, durationInFrames)) * 0.04})` }}>
          <svg width="1920" height="1080" viewBox="0 0 1920 1080">
            <ClockTownBackdrop frame={frame} mood={isEpilogue ? 'dawn' : 'night'} mistOpacity={0.22} warmGlow={isEpilogue ? 0.6 : 0.15} />
          </svg>
        </AbsoluteFill>
        <AbsoluteFill
          style={{
            background: 'radial-gradient(ellipse at center, rgba(10,14,24,0.25) 0%, rgba(5,7,12,0.86) 100%)',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '0 140px',
          }}
        >
          <div style={{ marginBottom: 26, opacity: enter, transform: `scale(${0.86 + enter * 0.14})` }}>
            <svg width="110" height="110" viewBox="-55 -55 110 110">
              <PocketWatchProp x={0} y={4} scale={2.1} hoursLeft={isEpilogue ? 11 : 7} frame={frame} />
            </svg>
          </div>
          <div
            style={{
              fontFamily: FONTS.serifDisplay,
              fontSize: 74,
              fontWeight: 700,
              color: '#FAF6EE',
              textAlign: 'center',
              letterSpacing: '-0.02em',
              textShadow: '0 6px 26px rgba(0,0,0,0.85)',
              opacity: enter,
              transform: `translateY(${(1 - enter) * 20}px)`,
            }}
          >
            {title}
          </div>
          <div
            style={{
              marginTop: 24,
              width: lineW,
              height: 4,
              borderRadius: 99,
              background: 'linear-gradient(90deg, rgba(245,158,11,0), #F59E0B, rgba(245,158,11,0))',
            }}
          />
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }

  // 2. MG #1 Cinematográfico: Curva "Tus horas vs Aprobación ajena" sobre el pueblo nocturno desenfocado
  if (preset === 'tg_mg_hours_drain_curve') {
    const draw = interpolate(frame, [8, Math.min(82, durationInFrames - 18)], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const titlePop = spring({ frame: Math.max(0, frame - 2), fps, config: { damping: 18, stiffness: 120 } });
    // Curva cuadrática simple Q(280,305 -> 930,390 -> 1580,720) — longitud real ~1388px
    const hoursPathLen = 1388;
    const p0x = 280, p0y = 305;
    const p1x = 930, p1y = 390;
    const p2x = 1580, p2y = 720;
    const u = draw;
    const tipX = (1 - u) * (1 - u) * p0x + 2 * (1 - u) * u * p1x + u * u * p2x;
    const tipY = (1 - u) * (1 - u) * p0y + 2 * (1 - u) * u * p1y + u * u * p2y;

    return (
      <AbsoluteFill style={{ backgroundColor: '#090D16', overflow: 'hidden' }}>
        <Audio src={staticFile('sfx/swoosh_soft.wav')} volume={0.28} />
        {/* Fondo del pueblo nocturno oscurecido + blur + viñeta */}
        <AbsoluteFill style={{ filter: 'blur(8px) brightness(0.36)', transform: `scale(${1.04 + draw * 0.04})` }}>
          <svg width="1920" height="1080" viewBox="0 0 1920 1080">
            <ClockTownBackdrop frame={frame} mood="fog" mistOpacity={0.24} />
          </svg>
        </AbsoluteFill>
        <AbsoluteFill
          style={{
            background: 'radial-gradient(ellipse at center, rgba(12,18,30,0.22) 30%, rgba(5,7,12,0.88) 100%)',
          }}
        />

        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'relative', zIndex: 2 }}>
          <defs>
            <linearGradient id="tgDrainFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* Título principal >= 56px, sin subtítulo largo debajo */}
          <text
            x="960"
            y="148"
            textAnchor="middle"
            fontFamily={FONTS.serifDisplay}
            fontSize="60"
            fontWeight="700"
            fill="#FAF6EE"
            opacity={titlePop}
          >
            Tus horas vs Aprobación ajena
          </text>

          {/* Ejes limpios */}
          <line x1="280" y1="265" x2="280" y2="775" stroke="#475569" strokeWidth="3.5" />
          <line x1="280" y1="775" x2="1620" y2="775" stroke="#475569" strokeWidth="3.5" />

          {/* Línea punteada de "Aplauso ajeno" (sube leve y se estanca) */}
          <path
            d="M 280 555 Q 880 465, 1580 445"
            fill="none"
            stroke="#94A3B8"
            strokeWidth="4"
            strokeDasharray="12 12"
            opacity="0.72"
          />
          <text x="1575" y="410" textAnchor="end" fontFamily={FONTS.subtitle} fontSize="30" fontWeight="700" fill="#CBD5E1">
            APROBACIÓN AJENA
          </text>

          {/* Relleno degradado suave bajo la curva viva */}
          <path
            d="M 280 305 Q 930 390, 1580 720 L 1580 775 L 280 775 Z"
            fill="url(#tgDrainFill)"
            opacity={draw * 0.9}
          />

          {/* Curva dorada viva dibujándose en tiempo real */}
          <path
            d="M 280 305 Q 930 390, 1580 720"
            fill="none"
            stroke="#F59E0B"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={hoursPathLen}
            strokeDashoffset={(1 - draw) * hoursPathLen}
          />

          {/* Punto focal cálido en la punta */}
          <circle cx={tipX} cy={tipY} r="28" fill="#F59E0B" opacity="0.28" />
          <circle cx={tipX} cy={tipY} r="11" fill="#FEF08A" stroke="#0D0E12" strokeWidth="3" />

          {/* Etiquetas grandes (>= 30px) con margen limpio SIN colisiones */}
          <text x="310" y="275" fontFamily={FONTS.subtitle} fontSize="32" fontWeight="700" fill="#FDE68A">
            12 horas propias
          </text>
          <text
            x="1580"
            y="672"
            textAnchor="end"
            fontFamily={FONTS.subtitle}
            fontSize="32"
            fontWeight="700"
            fill="#FCA5A5"
            opacity={draw > 0.72 ? (draw - 0.72) / 0.28 : 0}
          >
            Tu reloj vacío
          </text>

          {/* 3 hitos claros en eje X (>= 30px) */}
          <text x="320" y="838" textAnchor="middle" fontFamily={FONTS.subtitle} fontSize="30" fontWeight="600" fill="#CBD5E1">
            Primer «sí»
          </text>
          <text x="940" y="838" textAnchor="middle" fontFamily={FONTS.subtitle} fontSize="30" fontWeight="600" fill="#CBD5E1">
            Semanas
          </text>
          <text x="1550" y="838" textAnchor="middle" fontFamily={FONTS.subtitle} fontSize="30" fontWeight="600" fill="#FDE68A">
            Meses
          </text>
        </svg>
      </AbsoluteFill>
    );
  }

  // 3. MG #2 Cinematográfico: Split Screen en 2 tiempos "SÍ por culpa" vs "NO tranquilo"
  const leftIn = spring({ frame: Math.max(0, frame - 2), fps, config: { damping: 18, stiffness: 120 } });
  const rightDelay = Math.round(fps * 1.4);
  const rightIn = spring({ frame: Math.max(0, frame - rightDelay), fps, config: { damping: 16, stiffness: 115 } });
  const glowPulse = 1 + Math.sin(frame * 0.16) * 0.06;

  return (
    <AbsoluteFill style={{ backgroundColor: '#090D16', overflow: 'hidden' }}>
      <Audio src={staticFile('sfx/swoosh_soft.wav')} volume={0.3} />
      {/* Fondo nocturno compartido muy suave */}
      <AbsoluteFill style={{ filter: 'blur(9px) brightness(0.32)' }}>
        <svg width="1920" height="1080" viewBox="0 0 1920 1080">
          <ClockTownBackdrop frame={frame} mood="night" mistOpacity={0.2} />
        </svg>
      </AbsoluteFill>

      {/* Mitad izquierda: SÍ POR CULPA (frío, reloj casi apagado) */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          width: '50%',
          height: '100%',
          background: 'radial-gradient(circle at 50% 48%, rgba(30,41,59,0.52) 0%, rgba(8,12,21,0.92) 78%)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '108px 72px 116px',
          opacity: leftIn,
          transform: `translateX(${(1 - leftIn) * -32}px)`,
        }}
      >
        <div
          style={{
            fontFamily: FONTS.subtitle,
            fontSize: 28,
            fontWeight: 700,
            letterSpacing: '0.16em',
            color: '#94A3B8',
            textTransform: 'uppercase',
          }}
        >
          SÍ POR CULPA
        </div>

        {/* Elemento visual dominante (reloj apagado y tenue) */}
        <svg width="280" height="280" viewBox="-140 -140 280 280" style={{ overflow: 'visible', opacity: 0.72 }}>
          <circle cx="0" cy="0" r="110" fill="#475569" opacity="0.14" />
          <PocketWatchProp x={0} y={8} scale={4.6} hoursLeft={0.6} frame={frame} />
        </svg>

        <div
          style={{
            fontFamily: FONTS.serifDisplay,
            fontSize: 66,
            fontWeight: 700,
            color: '#E2E8F0',
            textAlign: 'center',
            lineHeight: 1.12,
          }}
        >
          Te vas borrando
        </div>
      </div>

      {/* Mitad derecha (entra en el 2º tiempo): NO TRANQUILO (cálido, reloj luminoso vivo) */}
      <div
        style={{
          position: 'absolute',
          right: 0,
          top: 0,
          width: '50%',
          height: '100%',
          background: 'radial-gradient(circle at 50% 48%, rgba(217,119,6,0.44) 0%, rgba(16,13,10,0.92) 76%)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '108px 72px 116px',
          opacity: rightIn,
          transform: `translateX(${(1 - rightIn) * 44}px)`,
        }}
      >
        <div
          style={{
            fontFamily: FONTS.subtitle,
            fontSize: 28,
            fontWeight: 700,
            letterSpacing: '0.16em',
            color: '#FDE68A',
            textTransform: 'uppercase',
          }}
        >
          NO TRANQUILO
        </div>

        {/* Elemento visual dominante (reloj dorado radiante) */}
        <svg width="280" height="280" viewBox="-140 -140 280 280" style={{ overflow: 'visible' }}>
          <circle cx="0" cy="0" r={(135 * glowPulse).toFixed(1)} fill="#F59E0B" opacity="0.22" />
          <circle cx="0" cy="0" r={(88 * glowPulse).toFixed(1)} fill="#FEF08A" opacity="0.26" />
          <PocketWatchProp x={0} y={8} scale={4.6} hoursLeft={11.5} frame={frame} />
        </svg>

        <div
          style={{
            fontFamily: FONTS.serifDisplay,
            fontSize: 66,
            fontWeight: 700,
            color: '#FEF3C7',
            textAlign: 'center',
            lineHeight: 1.12,
            textShadow: '0 4px 24px rgba(245,158,11,0.35)',
          }}
        >
          Sigues existiendo
        </div>
      </div>

      {/* Línea divisoria luminosa central */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: 90,
          bottom: 90,
          width: 3,
          marginLeft: -1.5,
          opacity: rightIn,
          background: 'linear-gradient(180deg, rgba(251,191,36,0), rgba(251,191,36,0.75), rgba(251,191,36,0))',
        }}
      />
    </AbsoluteFill>
  );
};
