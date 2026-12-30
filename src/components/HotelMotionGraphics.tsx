import React from 'react';
import { AbsoluteFill, Audio, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { FONTS } from '../fonts';
import { OrnateMasterKey } from './HotelCharacters';
import { HotelCorridorBackdrop, HotelExteriorBackdrop, HotelLobbyBackdrop } from './HotelBackdrops';

export type HotelMgPreset =
  | 'h_chapter_card'
  | 'h_mg_options_vs_peace'
  | 'h_mg_corridor_vs_room'
  | 'h_outro_endscreen';

interface HotelMgProps {
  preset: HotelMgPreset;
  title?: string;
}

export const HotelMotionGraphic: React.FC<HotelMgProps> = ({ preset, title = '' }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // 1. Placa de capítulo Art-Deco Noir con doble marco geométrico dorado
  if (preset === 'h_chapter_card') {
    const enter = spring({ frame: Math.max(0, frame - 3), fps, config: { damping: 18, stiffness: 120 } });
    const lineW = interpolate(frame, [4, 24], [0, 360], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
    const isEpilogue = title.toLowerCase().includes('epílogo');

    return (
      <AbsoluteFill style={{ backgroundColor: '#080B14', overflow: 'hidden' }}>
        <Audio src={staticFile('sfx/elevator_ding.wav')} volume={0.34} />
        <AbsoluteFill style={{ filter: 'blur(7px) brightness(0.42)', transform: `scale(${1.05 + (frame / Math.max(1, durationInFrames)) * 0.04})` }}>
          <svg width="1920" height="1080" viewBox="0 0 1920 1080">
            {isEpilogue ? (
              <HotelExteriorBackdrop frame={frame} mood="dawn" />
            ) : (
              <HotelLobbyBackdrop frame={frame} warmGlow={0.75} showReceptionDesk={false} />
            )}
          </svg>
        </AbsoluteFill>
        <AbsoluteFill
          style={{
            background: 'radial-gradient(ellipse at center, rgba(10,14,24,0.22) 0%, rgba(5,7,12,0.88) 100%)',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '0 140px',
          }}
        >
          {/* Marco geométrico Art-Deco sutil */}
          <div
            style={{
              position: 'absolute',
              inset: 58,
              border: '2px solid rgba(217, 155, 38, 0.34)',
              borderRadius: 6,
              pointerEvents: 'none',
            }}
          />
          <div style={{ marginBottom: 24, opacity: enter, transform: `scale(${0.86 + enter * 0.14})` }}>
            <svg width="110" height="110" viewBox="-55 -55 110 110" style={{ overflow: 'visible' }}>
              <OrnateMasterKey x={0} y={8} scale={2.0} rotation={-18} frame={frame} />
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
              textShadow: '0 6px 26px rgba(0,0,0,0.88)',
              opacity: enter,
              transform: `translateY(${(1 - enter) * 18}px)`,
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

  // 2. MG #1 Cinematográfico: Curva "Opciones abiertas vs Paz real" sobre el pasillo Art-Deco desenfocado
  if (preset === 'h_mg_options_vs_peace') {
    const draw = interpolate(frame, [8, Math.min(82, durationInFrames - 16)], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const titlePop = spring({ frame: Math.max(0, frame - 2), fps, config: { damping: 18, stiffness: 120 } });
    // Curva cuadrática exacta Q(280,320 -> 930,415 -> 1580,720) — longitud real ~1382px
    const pathLen = 1382;
    const p0x = 280, p0y = 320;
    const p1x = 930, p1y = 415;
    const p2x = 1580, p2y = 720;
    const u = draw;
    const tipX = (1 - u) * (1 - u) * p0x + 2 * (1 - u) * u * p1x + u * u * p2x;
    const tipY = (1 - u) * (1 - u) * p0y + 2 * (1 - u) * u * p1y + u * u * p2y;

    return (
      <AbsoluteFill style={{ backgroundColor: '#080B14', overflow: 'hidden' }}>
        <Audio src={staticFile('sfx/swoosh_soft.wav')} volume={0.28} />
        <AbsoluteFill style={{ filter: 'blur(8px) brightness(0.35)', transform: `scale(${1.04 + draw * 0.04})` }}>
          <svg width="1920" height="1080" viewBox="0 0 1920 1080">
            <HotelCorridorBackdrop frame={frame} floorLabel="PISO 70" warmth={0.4} />
          </svg>
        </AbsoluteFill>
        <AbsoluteFill
          style={{
            background: 'radial-gradient(ellipse at center, rgba(12,18,30,0.22) 30%, rgba(5,7,12,0.88) 100%)',
          }}
        />
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'relative', zIndex: 2 }}>
          <defs>
            <linearGradient id="hCurveFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          <text
            x="960"
            y="214"
            textAnchor="middle"
            fontFamily={FONTS.serifDisplay}
            fontSize="60"
            fontWeight="700"
            fill="#FAF6EE"
            opacity={titlePop}
          >
            Opciones abiertas vs Paz real
          </text>

          <line x1="280" y1="280" x2="280" y2="775" stroke="#475569" strokeWidth="3.5" />
          <line x1="280" y1="775" x2="1620" y2="775" stroke="#475569" strokeWidth="3.5" />

          {/* Línea punteada ascendente de "Puertas comparadas" */}
          <path d="M 280 620 Q 920 455, 1580 345" fill="none" stroke="#94A3B8" strokeWidth="4" strokeDasharray="12 12" opacity="0.72" />
          <text x="1575" y="312" textAnchor="end" fontFamily={FONTS.subtitle} fontSize="30" fontWeight="700" fill="#CBD5E1">
            PUERTAS COMPARADAS
          </text>

          {/* Relleno y curva viva de "Satisfacción / Paz" */}
          <path d="M 280 320 Q 930 415, 1580 720 L 1580 775 L 280 775 Z" fill="url(#hCurveFill)" opacity={draw * 0.9} />
          <path
            d="M 280 320 Q 930 415, 1580 720"
            fill="none"
            stroke="#F59E0B"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={pathLen}
            strokeDashoffset={(1 - draw) * pathLen}
          />
          <circle cx={tipX} cy={tipY} r="28" fill="#F59E0B" opacity="0.28" />
          <circle cx={tipX} cy={tipY} r="11" fill="#FEF08A" stroke="#0C0D12" strokeWidth="3" />

          <text x="310" y="294" fontFamily={FONTS.subtitle} fontSize="32" fontWeight="700" fill="#FDE68A">
            Gratitud en Piso 1
          </text>
          {/* Etiqueta separada limpiamente POR ENCIMA de la curva amarilla (cero colisiones) */}
          <text
            x="1575"
            y="540"
            textAnchor="end"
            fontFamily={FONTS.subtitle}
            fontSize="34"
            fontWeight="700"
            fill="#FCA5A5"
            opacity={draw > 0.65 ? (draw - 0.65) / 0.35 : 0}
          >
            Vacío en Piso 100
          </text>

          <text x="320" y="838" textAnchor="middle" fontFamily={FONTS.subtitle} fontSize="30" fontWeight="600" fill="#CBD5E1">Piso 1</text>
          <text x="940" y="838" textAnchor="middle" fontFamily={FONTS.subtitle} fontSize="30" fontWeight="600" fill="#CBD5E1">Piso 48</text>
          <text x="1550" y="838" textAnchor="middle" fontFamily={FONTS.subtitle} fontSize="30" fontWeight="600" fill="#FDE68A">Piso 100</text>
        </svg>
      </AbsoluteFill>
    );
  }

  // 3. MG #2 Cinematográfico: Split en 2 tiempos "Vivir en el pasillo" vs "Cerrar la puerta"
  if (preset === 'h_mg_corridor_vs_room') {
    const leftIn = spring({ frame: Math.max(0, frame - 2), fps, config: { damping: 18, stiffness: 120 } });
    const rightIn = spring({ frame: Math.max(0, frame - Math.round(fps * 1.35)), fps, config: { damping: 16, stiffness: 115 } });
    const glow = 1 + Math.sin(frame * 0.16) * 0.06;

    return (
      <AbsoluteFill style={{ backgroundColor: '#080B14', overflow: 'hidden' }}>
        <Audio src={staticFile('sfx/swoosh_soft.wav')} volume={0.3} />
        <AbsoluteFill style={{ filter: 'blur(9px) brightness(0.3)' }}>
          <svg width="1920" height="1080" viewBox="0 0 1920 1080">
            <HotelCorridorBackdrop frame={frame} floorLabel="PISO 89" warmth={0.3} />
          </svg>
        </AbsoluteFill>

        {/* Mitad izquierda: EN EL PASILLO (margen superior +80px seguro) */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            width: '50%',
            height: '100%',
            background: 'radial-gradient(circle at 50% 52%, rgba(30,41,59,0.54) 0%, rgba(8,12,21,0.92) 78%)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '188px 72px 116px',
            opacity: leftIn,
            transform: `translateX(${(1 - leftIn) * -32}px)`,
          }}
        >
          <div style={{ fontFamily: FONTS.subtitle, fontSize: 30, fontWeight: 700, letterSpacing: '0.16em', color: '#94A3B8' }}>
            EN EL PASILLO
          </div>
          <svg width="260" height="260" viewBox="-130 -130 260 260" style={{ overflow: 'visible', opacity: 0.85 }}>
            <circle cx="0" cy="0" r="105" fill="#475569" opacity="0.16" />
            <OrnateMasterKey x={0} y={10} scale={3.9} rotation={-22} frame={frame} />
          </svg>
          <div style={{ fontFamily: FONTS.serifDisplay, fontSize: 64, fontWeight: 700, color: '#E2E8F0', textAlign: 'center', lineHeight: 1.1 }}>
            Mil puertas, cero descanso
          </div>
        </div>

        {/* Mitad derecha (2º tiempo): CERRAR LA PUERTA (margen superior +80px seguro) */}
        <div
          style={{
            position: 'absolute',
            right: 0,
            top: 0,
            width: '50%',
            height: '100%',
            background: 'radial-gradient(circle at 50% 52%, rgba(217,119,6,0.44) 0%, rgba(16,13,10,0.92) 76%)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '188px 72px 116px',
            opacity: rightIn,
            transform: `translateX(${(1 - rightIn) * 44}px)`,
          }}
        >
          <div style={{ fontFamily: FONTS.subtitle, fontSize: 30, fontWeight: 700, letterSpacing: '0.16em', color: '#FDE68A' }}>
            HABITACIÓN 101
          </div>
          <svg width="260" height="260" viewBox="-130 -130 260 260" style={{ overflow: 'visible' }}>
            <circle cx="0" cy="0" r={(128 * glow).toFixed(1)} fill="#F59E0B" opacity="0.22" />
            <rect x="-66" y="-96" width="132" height="192" rx="10" fill="#4A2B20" stroke="#FBBF24" strokeWidth="6" />
            <rect x="-44" y="-64" width="88" height="44" rx="6" fill="#181211" stroke="#FBBF24" strokeWidth="3.5" />
            <text x="0" y="-33" textAnchor="middle" fontFamily={FONTS.serifDisplay} fontSize="28" fontWeight="700" fill="#FEF3C7">101</text>
            <circle cx="42" cy="14" r="9" fill="#FEF08A" stroke="#0C0D12" strokeWidth="3" />
          </svg>
          <div style={{ fontFamily: FONTS.subtitle, fontSize: 62, fontWeight: 800, color: '#FEF3C7', textAlign: 'center', lineHeight: 1.1, letterSpacing: '-0.02em', textShadow: '0 4px 24px rgba(245,158,11,0.35)' }}>
            Elegir para habitar
          </div>
        </div>

        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: 90,
            bottom: 90,
            width: 3,
            marginLeft: -1.5,
            opacity: rightIn,
            background: 'linear-gradient(180deg, rgba(251,191,36,0), rgba(251,191,36,0.78), rgba(251,191,36,0))',
          }}
        />
      </AbsoluteFill>
    );
  }

  // 4. Outro de 7s de Brrumario (Pantalla Final YouTube Art-Deco)
  const enter = spring({ frame: Math.max(0, frame - 4), fps, config: { damping: 16, stiffness: 110 } });
  const cardPulse = 0.55 + 0.35 * (0.5 + 0.5 * Math.sin(frame * 0.12));

  return (
    <AbsoluteFill style={{ backgroundColor: '#0A0D14', overflow: 'hidden' }}>
      <AbsoluteFill style={{ filter: 'blur(7px) brightness(0.42)', transform: `scale(${1.04 + (frame / Math.max(1, durationInFrames)) * 0.04})` }}>
        <svg width="1920" height="1080" viewBox="0 0 1920 1080">
          <HotelExteriorBackdrop frame={frame} mood="dawn" />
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
            BRRUMARIO · PARÁBOLAS MODERNAS
          </div>
          <div style={{ fontFamily: FONTS.serifDisplay, fontSize: 60, fontWeight: 700, color: '#FAF6EE', marginTop: 10 }}>
            Abre otra historia antes de irte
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
              <OrnateMasterKey x={0} y={8} scale={2.6} rotation={-18} frame={frame} />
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
          Cierra una puerta y habítala · Nuevas parábolas cada semana en Brrumario
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
