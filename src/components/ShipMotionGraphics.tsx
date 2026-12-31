import React from 'react';
import { AbsoluteFill, Audio, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { FONTS } from '../fonts';
import { AnimatedSailboat, NewYearHarborBackdrop } from './ShipBackdrops';
import { MalletProp, ResolutionBookProp } from './ShipCharacters';

export type ShipMgPreset =
  | 's_chapter_card'
  | 's_mg_jan1_vs_planks'
  | 's_mg_sink_vs_sail'
  | 's_outro_endscreen';

export const ShipMotionGraphic: React.FC<{ preset: ShipMgPreset; title?: string }> = ({ preset, title }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // 1. Placa de Capítulo Especial Año Nuevo
  if (preset === 's_chapter_card') {
    const enter = spring({ frame: Math.max(0, frame - 3), fps, config: { damping: 18, stiffness: 120 } });
    return (
      <AbsoluteFill style={{ backgroundColor: '#050914', overflow: 'hidden' }}>
        <Audio src={staticFile('sfx/bell_phase.wav')} volume={0.34} />
        <div style={{ position: 'absolute', inset: 0, filter: 'blur(9px) brightness(0.32)', transform: 'scale(1.06)' }}>
          <svg width="1920" height="1080" viewBox="0 0 1920 1080">
            <NewYearHarborBackdrop frame={frame} mood="midnight" fireworks={0.7} showPier={false} />
          </svg>
        </div>
        <AbsoluteFill
          style={{
            background: 'radial-gradient(ellipse at center, rgba(16,24,42,0.24) 0%, rgba(4,7,14,0.88) 100%)',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '0 140px',
            textAlign: 'center',
          }}
        >
          <div style={{ opacity: enter, transform: `translateY(${(1 - enter) * 18}px)` }}>
            <div style={{ fontFamily: FONTS.subtitle, fontSize: 24, fontWeight: 700, letterSpacing: '0.28em', color: '#FDE68A', marginBottom: 22 }}>
              BRRUMARIO · ESPECIAL DE AÑO NUEVO
            </div>
            <div style={{ fontFamily: FONTS.serifDisplay, fontSize: 78, fontWeight: 800, color: '#FAF6EE', lineHeight: 1.08, textShadow: '0 8px 34px rgba(0,0,0,0.88)' }}>
              {title || 'El Barco de Medianoche'}
            </div>
            <div style={{ width: Math.round(140 * enter), height: 3, backgroundColor: '#F59E0B', margin: '28px auto 0', opacity: 0.9 }} />
          </div>
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }

  // 2. Curva cinematográfica viva: "15 metas el 1 de enero vs 1 tabla por semana"
  if (preset === 's_mg_jan1_vs_planks') {
    const titlePop = spring({ frame: Math.max(0, frame - 4), fps, config: { damping: 18, stiffness: 120 } });
    const draw = interpolate(frame, [10, Math.min(durationInFrames - 18, 92)], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const endOp = interpolate(draw, [0.55, 0.92], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });

    const pathLen = 1520;
    const u = draw;
    const p0x = 280, p0y = 695;
    const p1x = 920, p1y = 540;
    const p2x = 1560, p2y = 335;
    const tipX = (1 - u) * (1 - u) * p0x + 2 * (1 - u) * u * p1x + u * u * p2x;
    const tipY = (1 - u) * (1 - u) * p0y + 2 * (1 - u) * u * p1y + u * u * p2y;

    return (
      <AbsoluteFill style={{ backgroundColor: '#050914', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, filter: 'blur(9px) brightness(0.28) saturate(0.8)', transform: 'scale(1.06)' }}>
          <svg width="1920" height="1080" viewBox="0 0 1920 1080">
            <NewYearHarborBackdrop frame={frame} mood="pre_midnight" showPier={false} />
          </svg>
        </div>
        <AbsoluteFill style={{ background: 'radial-gradient(circle at 50% 48%, rgba(8,14,27,0.18) 0%, rgba(4,7,14,0.84) 100%)' }} />

        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'relative', zIndex: 2 }}>
          <defs>
            <linearGradient id="shipCurveFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          <text x="960" y="206" textAnchor="middle" fontFamily={FONTS.serifDisplay} fontSize="60" fontWeight="700" fill="#FAF6EE" opacity={titlePop}>
            Cambiar todo hoy vs 1 tabla a la vez
          </text>

          <line x1="280" y1="285" x2="280" y2="785" stroke="#475569" strokeWidth="3.5" />
          <line x1="280" y1="785" x2="1620" y2="785" stroke="#475569" strokeWidth="3.5" />

          {/* Línea punteada cayendo: "15 propósitos el 1 de enero" */}
          <path d="M 280 345 Q 600 390, 820 720 L 1560 745" fill="none" stroke="#F87171" strokeWidth="4.5" strokeDasharray="12 12" opacity="0.78" />
          <text x="310" y="318" fontFamily={FONTS.subtitle} fontSize="30" fontWeight="700" fill="#FCA5A5">
            15 PROMESAS EL 1 DE ENERO (SE HUNDE EN FEBRERO)
          </text>

          {/* Curva viva ascendente: "1 tabla navegando" */}
          <path d="M 280 695 Q 920 540, 1560 335 L 1560 785 L 280 785 Z" fill="url(#shipCurveFill)" opacity={draw * 0.9} />
          <path
            d="M 280 695 Q 920 540, 1560 335"
            fill="none"
            stroke="#F59E0B"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={pathLen}
            strokeDashoffset={(1 - draw) * pathLen}
          />
          <circle cx={tipX} cy={tipY} r="28" fill="#F59E0B" opacity="0.28" />
          <circle cx={tipX} cy={tipY} r="11" fill="#FEF08A" stroke="#0B0D14" strokeWidth="3" />

          {/* Etiqueta separada limpiamente encima del extremo */}
          <text x="1560" y="295" textAnchor="end" fontFamily={FONTS.subtitle} fontSize="34" fontWeight="700" fill="#FEF08A" opacity={endOp}>
            1 tabla nueva cada mes
          </text>

          <text x="280" y="852" fontFamily={FONTS.subtitle} fontSize="32" fontWeight="700" fill="#CBD5E1">1 Enero</text>
          <text x="920" y="852" textAnchor="middle" fontFamily={FONTS.subtitle} fontSize="32" fontWeight="700" fill="#CBD5E1">Febrero</text>
          <text x="1560" y="852" textAnchor="end" fontFamily={FONTS.subtitle} fontSize="32" fontWeight="700" fill="#FDE68A">Diciembre</text>
        </svg>
      </AbsoluteFill>
    );
  }

  // 3. Split-Screen en 2 tiempos — "HUNDIR EL BARCO" vs "NAVEGAR Y CAMBIAR"
  if (preset === 's_mg_sink_vs_sail') {
    const leftPop = spring({ frame: Math.max(0, frame - 4), fps, config: { damping: 18, stiffness: 120 } });
    const rightDelay = Math.round(fps * 1.45);
    const rightPop = spring({ frame: Math.max(0, frame - rightDelay), fps, config: { damping: 17, stiffness: 115 } });
    const rightSlide = (1 - rightPop) * 90;

    return (
      <AbsoluteFill style={{ backgroundColor: '#050914', overflow: 'hidden', flexDirection: 'row' }}>
        <div style={{ position: 'relative', width: '50%', height: '100%', overflow: 'hidden', opacity: leftPop }}>
          <div style={{ position: 'absolute', inset: 0, filter: 'blur(7px) brightness(0.28) saturate(0.75)', transform: 'scale(1.06)' }}>
            <svg width="960" height="1080" viewBox="480 0 960 1080">
              <NewYearHarborBackdrop frame={frame} mood="pre_midnight" showPier={false} />
            </svg>
          </div>
          <AbsoluteFill style={{ background: 'radial-gradient(circle at 50% 48%, rgba(15,23,42,0.22) 0%, rgba(5,8,16,0.88) 100%)' }} />
          <AbsoluteFill style={{ padding: '176px 68px 116px', justifyContent: 'space-between', alignItems: 'center', textAlign: 'center' }}>
            <div style={{ fontFamily: FONTS.subtitle, fontSize: 30, fontWeight: 700, letterSpacing: '0.2em', color: '#94A3B8' }}>
              CAMBIAR TODO A LAS 00:00
            </div>
            <svg width="320" height="280" viewBox="-160 -140 320 280">
              <circle cx="0" cy="0" r="102" fill="#334155" opacity="0.28" />
              <ResolutionBookProp x={0} y={0} scale={3.3} rotation={-10} />
            </svg>
            <div style={{ fontFamily: FONTS.serifDisplay, fontSize: 64, fontWeight: 800, color: '#E2E8F0', lineHeight: 1.04 }}>
              Hunde tu barco
            </div>
          </AbsoluteFill>
        </div>

        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: 90,
            bottom: 90,
            width: 3,
            background: 'linear-gradient(180deg, rgba(251,191,36,0) 0%, rgba(251,191,36,0.82) 50%, rgba(251,191,36,0) 100%)',
            opacity: rightPop,
            zIndex: 4,
          }}
        />

        <div
          style={{
            position: 'relative',
            width: '50%',
            height: '100%',
            overflow: 'hidden',
            opacity: rightPop,
            transform: `translateX(${rightSlide.toFixed(1)}px)`,
          }}
        >
          <div style={{ position: 'absolute', inset: 0, filter: 'blur(7px) brightness(0.42) saturate(1.1)', transform: 'scale(1.06)' }}>
            <svg width="960" height="1080" viewBox="480 0 960 1080">
              <NewYearHarborBackdrop frame={frame} mood="midnight" fireworks={0.9} showPier={false} />
            </svg>
          </div>
          <AbsoluteFill style={{ background: 'radial-gradient(circle at 50% 48%, rgba(245,158,11,0.34) 0%, rgba(24,14,8,0.86) 100%)' }} />
          <AbsoluteFill style={{ padding: '176px 68px 116px', justifyContent: 'space-between', alignItems: 'center', textAlign: 'center' }}>
            <div style={{ fontFamily: FONTS.subtitle, fontSize: 30, fontWeight: 700, letterSpacing: '0.2em', color: '#FDE68A' }}>
              UNA TABLA CADA VEZ
            </div>
            <svg width="320" height="280" viewBox="-160 -140 320 280">
              <circle cx="0" cy="0" r="108" fill="#F59E0B" opacity="0.28" />
              <MalletProp x={0} y={12} scale={3.6} rotation={-18} />
            </svg>
            <div style={{ fontFamily: FONTS.subtitle, fontSize: 60, fontWeight: 800, color: '#FEF3C7', lineHeight: 1.06, textShadow: '0 4px 24px rgba(245,158,11,0.45)' }}>
              Sigue navegando
            </div>
          </AbsoluteFill>
        </div>
      </AbsoluteFill>
    );
  }

  // 4. Outro de 7s Especial de Año Nuevo — Brrumario
  const enter = spring({ frame: Math.max(0, frame - 4), fps, config: { damping: 16, stiffness: 110 } });
  const cardPulse = 0.55 + 0.35 * (0.5 + 0.5 * Math.sin(frame * 0.12));

  return (
    <AbsoluteFill style={{ backgroundColor: '#060A14', overflow: 'hidden' }}>
      <AbsoluteFill style={{ filter: 'blur(7px) brightness(0.45)', transform: `scale(${1.04 + (frame / Math.max(1, durationInFrames)) * 0.04})` }}>
        <svg width="1920" height="1080" viewBox="0 0 1920 1080">
          <NewYearHarborBackdrop frame={frame} mood="dawn" fireworks={0.6} showPier={false} />
          <AnimatedSailboat x={960} y={650} scale={0.9} frame={frame} newPlanksCount={6} />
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
        <div style={{ textAlign: 'center', opacity: enter, transform: `translateY(${(1 - enter) * -14}px)` }}>
          <div style={{ fontFamily: FONTS.subtitle, fontSize: 24, fontWeight: 700, letterSpacing: '0.22em', color: '#FDE68A' }}>
            BRRUMARIO · FELIZ AÑO NUEVO
          </div>
          <div style={{ fontFamily: FONTS.serifDisplay, fontSize: 60, fontWeight: 700, color: '#FAF6EE', marginTop: 10 }}>
            Empieza el año con otra parábola
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 48, opacity: enter, transform: `scale(${0.95 + enter * 0.05})` }}>
          <div
            style={{
              width: 660,
              height: 372,
              borderRadius: 20,
              border: `3px solid rgba(251, 191, 36, ${cardPulse.toFixed(2)})`,
              background: 'rgba(12, 16, 26, 0.56)',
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

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
            <svg width="164" height="164" viewBox="-82 -82 164 164" style={{ overflow: 'visible' }}>
              <circle cx="0" cy="0" r="76" fill="rgba(18,22,32,0.82)" stroke="#F59E0B" strokeWidth="4" />
              <MalletProp x={0} y={8} scale={1.9} rotation={-20} />
            </svg>
            <div style={{ fontFamily: FONTS.serifDisplay, fontSize: 30, fontWeight: 700, color: '#FEF3C7' }}>
              Brrumario
            </div>
          </div>

          <div
            style={{
              width: 660,
              height: 372,
              borderRadius: 20,
              border: `3px solid rgba(251, 191, 36, ${cardPulse.toFixed(2)})`,
              background: 'rgba(12, 16, 26, 0.56)',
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
          Cambia una tabla hoy y sigue navegando · Nuevas parábolas cada semana en Brrumario
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
