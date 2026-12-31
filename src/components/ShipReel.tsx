import React, { useId } from 'react';
import {
  AbsoluteFill,
  Audio,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { FONTS } from '../fonts';
import { FilmGrain } from './FilmGrain';
import { AnimatedSailboat, NewYearHarborBackdrop } from './ShipBackdrops';
import { S_INK, ShipCharacter } from './ShipCharacters';

interface ShipReelBeat {
  id: string;
  startSec: number;
  endSec: number;
  caption?: string;
  sfx?: string | null;
}

const SHIP_REEL_BEATS: ShipReelBeat[] = [
  { id: 'dec31',      startSec: 0.0,   endSec: 3.6,   caption: '31 de diciembre · 23:55',        sfx: 'sfx/harbor_waves.wav' },
  { id: 'promise',    startSec: 3.6,   endSec: 8.0,   caption: '«Mañana seré otra persona»',     sfx: 'sfx/pop.wav' },
  { id: 'theseus',    startSec: 8.0,   endSec: 14.15, caption: 'La Paradoja de Teseo',           sfx: 'sfx/swoosh_soft.wav' },
  { id: 'february',   startSec: 14.15, endSec: 16.2,  caption: 'Mueren antes de febrero',        sfx: 'sfx/impact.wav' },
  { id: 'one_by_one', startSec: 16.2,  endSec: 24.4,  caption: 'Una tabla nueva navegando',      sfx: 'sfx/hammer_nail.wav' },
  { id: 'midnight',   startSec: 24.4,  endSec: 30.0,  caption: 'Si cambias las 15 a las 00:00…', sfx: 'sfx/midnight_chimes.wav' },
  { id: 'sink',       startSec: 30.0,  endSec: 32.75, caption: 'El barco se hunde',              sfx: 'sfx/impact.wav' },
  { id: 'gabriel',    startSec: 32.75, endSec: 38.8,  caption: 'No te hundas esta medianoche',   sfx: 'sfx/swoosh_soft.wav' },
  { id: 'nail_sail',  startSec: 38.8,  endSec: 42.25, caption: 'Elige 1 tabla y suelta amarras', sfx: 'sfx/hammer_nail.wav' },
  { id: 'cta',        startSec: 42.25, endSec: 50.0,  sfx: 'sfx/fireworks_distant.wav' },
];

const ShipBeatStage: React.FC<{ beat: ShipReelBeat; durationInFrames: number }> = ({ beat, durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const uid = useId().replace(/:/g, '');
  const roughId = `sr-${uid}`;
  const t = Math.min(1, frame / Math.max(1, durationInFrames));
  const pop = spring({ frame: Math.max(0, frame - 3), fps, config: { damping: 16, stiffness: 135 } });
  const zoom = 1.0 + t * 0.055;

  const renderGraphic = () => {
    switch (beat.id) {
      case 'dec31':
        return (
          <g>
            <g transform="translate(-860 120) scale(1.45)">
              <NewYearHarborBackdrop frame={frame} mood="pre_midnight" fireworks={0.4} showClockTower clockHour={11} clockMin={55} />
            </g>
            <AnimatedSailboat x={540} y={1180} scale={1.55} frame={frame} sailsUp={false} newPlanksCount={0} />
          </g>
        );
      case 'promise':
        return (
          <g>
            <g transform="translate(-620 120) scale(1.45)">
              <NewYearHarborBackdrop frame={frame} mood="pre_midnight" fireworks={0.3} />
            </g>
            <ShipCharacter role="mateo" x={540} y={1545} scale={3.1} facing={1} expression="frustrated" frame={frame} holdNotebook />
          </g>
        );
      case 'theseus':
        return (
          <g>
            <g transform="translate(-620 120) scale(1.45)">
              <NewYearHarborBackdrop frame={frame} mood="pre_midnight" showPier={false} />
            </g>
            <AnimatedSailboat x={420 + t * 240} y={1160} scale={1.65} frame={frame} sailsUp newPlanksCount={3} />
          </g>
        );
      case 'february':
        return (
          <g>
            <rect x="0" y="0" width="1080" height="1920" fill="#070C17" />
            <g transform="translate(540 1020)">
              <rect x="-320" y="-330" width="640" height="660" rx="28" fill="#FAF3E0" stroke={S_INK} strokeWidth="10" />
              <rect x="-320" y="-330" width="640" height="150" rx="24" fill="#7F1D1D" stroke={S_INK} strokeWidth="8" />
              <text x="0" y="-235" textAnchor="middle" fontFamily={FONTS.serifDisplay} fontSize="66" fontWeight="800" fill="#FAF6EE">
                FEBRERO
              </text>
              <text x="0" y="92" textAnchor="middle" fontFamily={FONTS.serifDisplay} fontSize="220" fontWeight="800" fill="#991B1B">
                02
              </text>
              <path d="M -210 -80 L 210 220 M 210 -80 L -210 220" stroke="#DC2626" strokeWidth="22" strokeLinecap="round" opacity="0.78" />
            </g>
          </g>
        );
      case 'one_by_one': {
        const planks = Math.min(6, Math.floor(t * 7));
        return (
          <g>
            <g transform="translate(-620 120) scale(1.45)">
              <NewYearHarborBackdrop frame={frame} mood="pre_midnight" fireworks={0.4} showPier={false} />
            </g>
            <circle cx="540" cy="1120" r="340" fill="#F59E0B" opacity="0.16" />
            <AnimatedSailboat x={540} y={1160} scale={1.72} frame={frame} sailsUp newPlanksCount={planks} />
          </g>
        );
      }
      case 'midnight':
        return (
          <g>
            <g transform="translate(-620 120) scale(1.45)">
              <NewYearHarborBackdrop frame={frame} mood="midnight" fireworks={0.85} showPier={false} />
            </g>
            <AnimatedSailboat x={540} y={1150} scale={1.68} frame={frame} sailsUp={false} newPlanksCount={0} scatterSinking={0.18 + t * 0.35} />
          </g>
        );
      case 'sink':
        return (
          <g>
            <g transform="translate(-620 120) scale(1.45)">
              <NewYearHarborBackdrop frame={frame} mood="midnight" fireworks={0.5} showPier={false} />
            </g>
            <AnimatedSailboat x={540} y={1170} scale={1.68} frame={frame} sailsUp={false} newPlanksCount={0} scatterSinking={0.55 + t * 0.55} />
            <path d="M -40 1350 Q 540 1270, 1120 1350 L 1120 1940 L -40 1940 Z" fill="#071123" opacity="0.92" />
          </g>
        );
      case 'gabriel':
        return (
          <g>
            <g transform="translate(-620 120) scale(1.45)">
              <NewYearHarborBackdrop frame={frame} mood="midnight" fireworks={0.75} />
            </g>
            <ShipCharacter role="mateo" x={335} y={1545} scale={2.55} facing={1} expression="curious" frame={frame} holdPlank />
            <ShipCharacter role="gabriel" x={755} y={1545} scale={2.6} facing={-1} expression="wise" frame={frame} holdMallet />
          </g>
        );
      case 'nail_sail':
        return (
          <g>
            <g transform="translate(-620 120) scale(1.45)">
              <NewYearHarborBackdrop frame={frame} mood="dawn" fireworks={0.7} showPier={false} />
            </g>
            <AnimatedSailboat x={420 + t * 240} y={1160} scale={1.7} frame={frame} sailsUp newPlanksCount={2} />
          </g>
        );
      default:
        return (
          <g>
            <g transform="translate(-620 120) scale(1.45)">
              <NewYearHarborBackdrop frame={frame} mood="midnight" fireworks={1.0} />
            </g>
            <ShipCharacter role="mateo" x={280} y={1555} scale={2.35} facing={1} expression="peaceful" frame={frame} holdSparkler />
            <ShipCharacter role="valeria" x={540} y={1555} scale={2.35} facing={-1} expression="warm" frame={frame} holdSparkler />
            <ShipCharacter role="gabriel" x={800} y={1555} scale={2.38} facing={-1} expression="wise" frame={frame} holdLantern />
          </g>
        );
    }
  };

  return (
    <AbsoluteFill style={{ backgroundColor: '#050914', overflow: 'hidden' }}>
      {beat.sfx ? (
        <Audio
          src={staticFile(beat.sfx)}
          volume={beat.sfx === 'sfx/midnight_chimes.wav' ? 0.85 : beat.sfx === 'sfx/fireworks_distant.wav' ? 0.6 : 0.45}
        />
      ) : null}
      <AbsoluteFill style={{ transform: `scale(${zoom.toFixed(4)})`, transformOrigin: 'center center' }}>
        <svg width="1080" height="1920" viewBox="0 0 1080 1920">
          <defs>
            <filter id={roughId} x="-5%" y="-5%" width="110%" height="110%">
              <feTurbulence type="fractalNoise" baseFrequency="0.048" numOctaves="3" seed={Math.floor(frame / 4)} result="n" />
              <feDisplacementMap in="SourceGraphic" in2="n" scale="2.2" xChannelSelector="R" yChannelSelector="G" />
            </filter>
          </defs>
          <g filter={`url(#${roughId})`}>{renderGraphic()}</g>
        </svg>
      </AbsoluteFill>

      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 520,
          background: 'linear-gradient(180deg, rgba(4,8,16,0.9) 0%, rgba(4,8,16,0.42) 55%, rgba(4,8,16,0) 100%)',
          pointerEvents: 'none',
        }}
      />

      {beat.caption ? (
        <div
          style={{
            position: 'absolute',
            top: 220,
            left: 68,
            right: 68,
            textAlign: 'center',
            fontFamily: FONTS.serifDisplay,
            fontSize: 72,
            fontWeight: 800,
            color: '#FAF6EE',
            lineHeight: 1.06,
            textShadow: '0 8px 28px rgba(0,0,0,0.95)',
            opacity: pop,
            transform: `translateY(${(1 - pop) * 18}px)`,
          }}
        >
          {beat.caption}
        </div>
      ) : null}

      {beat.id === 'cta' ? (
        <div style={{ position: 'absolute', top: 215, left: 72, right: 72, textAlign: 'center', opacity: pop }}>
          <div style={{ fontFamily: FONTS.subtitle, fontSize: 32, fontWeight: 800, letterSpacing: '0.18em', color: '#FDE68A', marginBottom: 18 }}>
            ¡FELIZ AÑO NUEVO! · BRRUMARIO
          </div>
          <div style={{ fontFamily: FONTS.serifDisplay, fontSize: 68, fontWeight: 800, color: '#FAF6EE', lineHeight: 1.08, textShadow: '0 8px 28px rgba(0,0,0,0.95)' }}>
            Mira la parábola completa en el video relacionado ↓
          </div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

export const ShipReel: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ backgroundColor: '#050914' }}>
      <Audio src={staticFile('audio/pm06_reel_voice.mp3')} volume={1.0} />
      <Sequence from={0} durationInFrames={Math.round(24.3 * fps)}>
        <Audio src={staticFile('music/pm06/01_pm06_harbor_night_piano.mp3')} volume={0.14} />
      </Sequence>
      {/* Silencio total en 24.3s–32.75s (campanadas + barco hundiéndose), luego claridad */}
      <Sequence from={Math.round(32.75 * fps)} durationInFrames={Math.round(9.5 * fps)}>
        <Audio src={staticFile('music/pm06/03_pm06_midnight_clarity.mp3')} volume={0.14} />
      </Sequence>
      <Sequence from={Math.round(42.25 * fps)} durationInFrames={Math.round(7.75 * fps)}>
        <Audio src={staticFile('music/pm06/04_pm06_newyear_warm.mp3')} volume={0.17} />
      </Sequence>

      {SHIP_REEL_BEATS.map((b) => {
        const from = Math.round(b.startSec * fps);
        const dur = Math.max(1, Math.round((b.endSec - b.startSec) * fps));
        return (
          <Sequence key={b.id} from={from} durationInFrames={dur}>
            <ShipBeatStage beat={b} durationInFrames={dur} />
          </Sequence>
        );
      })}
      <FilmGrain opacity={0.055} />
    </AbsoluteFill>
  );
};
