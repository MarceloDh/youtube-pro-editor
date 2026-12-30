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
import { PocketWatchProp, TimeCoinProp, TimeGiverCharacter } from './TimeGiverCharacters';
import { StoneBenchProp, TG_INK, TownSilhouette, WoodenDoorProp } from './TimeGiverShared';

interface ReelBeat {
  id: string;
  startSec: number;
  endSec: number;
  caption?: string;
  sfx?: string | null;
}

const REEL_BEATS: ReelBeat[] = [
  { id: 'town',    startSec: 0.0,  endSec: 3.9,  caption: 'En un pueblo sin billeteras...', sfx: 'sfx/swoosh_soft.wav' },
  { id: 'watch12', startSec: 3.9,  endSec: 7.9,  caption: 'Tu reloj marca 12 horas', sfx: 'sfx/pop.wav' },
  { id: 'coin',    startSec: 7.9,  endSec: 12.2, caption: 'Martín regalaba las suyas', sfx: 'sfx/coin_clink.wav' },
  { id: 'aurelio', startSec: 12.2, endSec: 16.4, caption: '«Solo un favorcito rápido»', sfx: 'sfx/door_knock.wav' },
  { id: 'grey',    startSec: 16.4, endSec: 20.6, caption: 'Su reloj se volvió gris', sfx: 'sfx/tick.wav' },
  { id: 'mirror',  startSec: 20.6, endSec: 25.0, caption: 'Su reflejo era transparente', sfx: 'sfx/impact.wav' },
  { id: 'slam',    startSec: 25.0, endSec: 29.2, caption: 'Cuando pidió ayuda: puerta cerrada', sfx: 'sfx/door_close.wav' },
  { id: 'sofia',   startSec: 29.2, endSec: 33.8, caption: '«Tú te abandonaste hace meses»', sfx: 'sfx/swoosh_soft.wav' },
  { id: 'no',      startSec: 33.8, endSec: 38.4, caption: '«Hoy no puedo, Aurelio.»', sfx: null },
  { id: 'tictac',  startSec: 38.4, endSec: 43.0, caption: 'Tic... tac.', sfx: 'sfx/clock_tictac.wav' },
  { id: 'cta',     startSec: 43.0, endSec: 48.6, sfx: 'sfx/bell_phase.wav' },
];

const VerticalTownBg: React.FC<{ frame: number; warm?: boolean; fog?: number }> = ({ frame, warm = false, fog = 0.2 }) => {
  const drift = Math.sin(frame * 0.03) * 32;
  return (
    <g>
      <rect x="-20" y="-20" width="1120" height="1060" fill={warm ? '#3D2B38' : '#080C15'} />
      <rect x="-20" y="680" width="1120" height="820" fill={warm ? '#C47743' : '#121B2E'} />
      {warm ? (
        <circle cx="540" cy="840" r="220" fill="#FEF08A" opacity="0.34" />
      ) : (
        <circle cx="840" cy="270" r="56" fill="#FAF5E4" opacity="0.76" />
      )}
      {/* Torre del reloj centrada */}
      <path d="M 455 1420 L 468 580 L 540 460 L 612 580 L 625 1420 Z" fill={warm ? '#231A22' : '#070A12'} stroke={TG_INK} strokeWidth="4" />
      <circle cx="540" cy="680" r="46" fill="#FEF3C7" stroke={TG_INK} strokeWidth="4" opacity="0.82" />
      <line x1="540" y1="680" x2="540" y2="650" stroke={TG_INK} strokeWidth="4" />
      <line x1="540" y1="680" x2="562" y2="680" stroke={TG_INK} strokeWidth="3.5" />
      <ellipse cx={300 + drift} cy="1340" rx="580" ry="120" fill="#94A3B8" opacity={fog} />
      <rect x="-20" y="1420" width="1120" height="540" fill={warm ? '#241A1C' : '#0E131E'} stroke={TG_INK} strokeWidth="4" />
    </g>
  );
};

const BeatStage: React.FC<{ beat: ReelBeat; durationInFrames: number }> = ({ beat, durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const uid = useId().replace(/:/g, '');
  const roughId = `tgr-${uid}`;
  const t = Math.min(1, frame / Math.max(1, durationInFrames));
  const pop = spring({ frame: Math.max(0, frame - 3), fps, config: { damping: 16, stiffness: 135 } });
  const zoom = 1.0 + t * 0.055;

  const renderGraphic = () => {
    switch (beat.id) {
      case 'town':
        return (
          <g>
            <VerticalTownBg frame={frame} />
            <TimeGiverCharacter role="martin" x={320 + t * 340} y={1470} scale={2.5} facing={1} expression="kind" frame={frame} holdWatch watchHours={12} walkPhase={frame * 0.2} />
          </g>
        );
      case 'watch12':
        return (
          <g>
            <VerticalTownBg frame={frame} />
            <rect x="0" y="0" width="1080" height="1920" fill="#060910" opacity="0.55" />
            <PocketWatchProp x={540} y={960} scale={11.5} hoursLeft={12} frame={frame} />
          </g>
        );
      case 'coin':
        return (
          <g>
            <VerticalTownBg frame={frame} />
            <TimeGiverCharacter role="martin" x={320} y={1475} scale={2.45} facing={1} expression="guilty" frame={frame} holdCoin rightArm={{ shoulder: -56, elbow: -20 }} />
            <TownSilhouette x={790} y={1475} scale={2.35} facing={-1} hasHat />
            <TimeCoinProp x={540 + t * 140} y={1080 - Math.sin(t * Math.PI) * 90} scale={4.2} frame={frame} />
          </g>
        );
      case 'aurelio':
        return (
          <g>
            <VerticalTownBg frame={frame} />
            <TimeGiverCharacter role="aurelio" x={540} y={1560} scale={3.65} facing={-1} expression="demanding" frame={frame} holdWatch watchHours={12} noFloorShadow />
          </g>
        );
      case 'grey':
        return (
          <g>
            <rect x="0" y="0" width="1080" height="1920" fill="#070A12" />
            <PocketWatchProp x={540} y={960} scale={11.5} hoursLeft={Math.max(1, 9 - t * 8)} frame={frame} />
          </g>
        );
      case 'mirror':
        return (
          <g>
            <rect x="0" y="0" width="1080" height="1920" fill="#101826" />
            <rect x="90" y="340" width="900" height="1220" rx="14" fill="#1C283B" stroke={TG_INK} strokeWidth="10" />
            <polygon points="180,340 320,340 120,1560 90,1560" fill="#E2E8F0" opacity="0.09" />
            <TimeGiverCharacter role="martin" x={540} y={1510} scale={3.6} facing={1} expression="empty" frame={frame} fadeOpacity={0.28} noFloorShadow />
          </g>
        );
      case 'slam':
        return (
          <g>
            <VerticalTownBg frame={frame} fog={0.3} />
            <WoodenDoorProp x={760} y={1440} openAmount={Math.max(0, 0.35 * (1 - pop))} scale={1.35} lightBehind />
            <TimeGiverCharacter role="martin" x={330} y={1480} scale={2.45} facing={1} expression="empty" frame={frame} fadeOpacity={0.5} />
          </g>
        );
      case 'sofia':
        return (
          <g>
            <VerticalTownBg frame={frame} />
            <StoneBenchProp x={540} y={1460} scale={1.75} />
            <TimeGiverCharacter role="martin" x={350} y={1460} scale={2.35} facing={1} expression="empty" frame={frame} fadeOpacity={0.6} />
            <TimeGiverCharacter role="sofia" x={730} y={1460} scale={2.35} facing={-1} expression="concerned" frame={frame} holdMug />
          </g>
        );
      case 'no':
        return (
          <g>
            <VerticalTownBg frame={frame} fog={0.14} />
            <TimeGiverCharacter role="martin" x={330} y={1480} scale={2.55} facing={1} expression="firm" frame={frame} />
            <TimeGiverCharacter role="aurelio" x={770} y={1480} scale={2.48} facing={-1} expression="demanding" frame={frame} />
          </g>
        );
      case 'tictac':
        return (
          <g>
            <rect x="0" y="0" width="1080" height="1920" fill="#090C14" />
            <circle cx="540" cy="940" r={(260 + pop * 180).toFixed(1)} fill="#F59E0B" opacity={0.22 * pop} />
            <PocketWatchProp x={540} y={940} scale={12.0} hoursLeft={4 + pop * 8} frame={frame} />
          </g>
        );
      default:
        return (
          <g>
            <VerticalTownBg frame={frame} warm fog={0.1} />
            <TimeGiverCharacter role="martin" x={420 + t * 140} y={1480} scale={2.4} facing={1} expression="smile" frame={frame} holdWatch watchHours={12} walkPhase={frame * 0.16} />
            <TimeGiverCharacter role="sofia" x={660 + t * 140} y={1480} scale={2.3} facing={1} expression="smile" frame={frame} walkPhase={frame * 0.16 + 1.5} />
          </g>
        );
    }
  };

  return (
    <AbsoluteFill style={{ backgroundColor: '#080C14', overflow: 'hidden' }}>
      {beat.sfx ? <Audio src={staticFile(beat.sfx)} volume={beat.sfx === 'sfx/clock_tictac.wav' ? 0.78 : 0.4} /> : null}
      <AbsoluteFill style={{ transform: `scale(${zoom.toFixed(4)})`, transformOrigin: 'center center' }}>
        <svg width="1080" height="1920" viewBox="0 0 1080 1920">
          <defs>
            <filter id={roughId} x="-5%" y="-5%" width="110%" height="110%">
              <feTurbulence type="fractalNoise" baseFrequency="0.056" numOctaves="3" seed={Math.floor(frame / 4)} result="n" />
              <feDisplacementMap in="SourceGraphic" in2="n" scale="2.6" xChannelSelector="R" yChannelSelector="G" />
            </filter>
          </defs>
          <g filter={`url(#${roughId})`}>{renderGraphic()}</g>
        </svg>
      </AbsoluteFill>

      {beat.caption ? (
        <div
          style={{
            position: 'absolute',
            top: 230,
            left: 72,
            right: 72,
            textAlign: 'center',
            fontFamily: FONTS.serifDisplay,
            fontSize: 74,
            fontWeight: 800,
            color: '#FAF6EE',
            lineHeight: 1.06,
            textShadow: '0 6px 26px rgba(0,0,0,0.92)',
            opacity: pop,
            transform: `translateY(${(1 - pop) * 18}px)`,
          }}
        >
          {beat.caption}
        </div>
      ) : null}

      {beat.id === 'cta' ? (
        <div
          style={{
            position: 'absolute',
            top: 250,
            left: 74,
            right: 74,
            textAlign: 'center',
            opacity: pop,
          }}
        >
          <div style={{ fontFamily: FONTS.subtitle, fontSize: 30, fontWeight: 700, letterSpacing: '0.18em', color: '#FDE68A', marginBottom: 18 }}>
            BRRUMARIO · PARÁBOLAS MODERNAS
          </div>
          <div style={{ fontFamily: FONTS.serifDisplay, fontSize: 72, fontWeight: 800, color: '#FAF6EE', lineHeight: 1.08, textShadow: '0 8px 28px rgba(0,0,0,0.92)' }}>
            Mira la historia completa en el video relacionado ↓
          </div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

export const TimeGiverReel: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ backgroundColor: '#080C14' }}>
      <Audio src={staticFile('audio/pm03_reel_voice.mp3')} volume={1.0} />
      {/* Música melancólica hasta el silencio de "Hoy no puedo", luego cálida en CTA */}
      <Sequence from={0} durationInFrames={Math.round(33.8 * fps)}>
        <Audio src={staticFile('music/pm03/01_pm03_night_piano.mp3')} volume={0.14} />
      </Sequence>
      <Sequence from={Math.round(43.0 * fps)} durationInFrames={Math.round(5.6 * fps)}>
        <Audio src={staticFile('music/pm03/04_pm03_epilogue_warm.mp3')} volume={0.16} />
      </Sequence>
      {REEL_BEATS.map((b) => {
        const from = Math.round(b.startSec * fps);
        const dur = Math.max(1, Math.round((b.endSec - b.startSec) * fps));
        return (
          <Sequence key={b.id} from={from} durationInFrames={dur}>
            <BeatStage beat={b} durationInFrames={dur} />
          </Sequence>
        );
      })}
      <FilmGrain opacity={0.055} />
    </AbsoluteFill>
  );
};
