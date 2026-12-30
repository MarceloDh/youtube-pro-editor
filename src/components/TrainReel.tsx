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
import { MovingExpressTrainBackdrop } from './TrainBackdrops';
import {
  SteamingMugProp,
  T_INK,
  TrainCharacter,
  TrainTicketProp,
} from './TrainCharacters';

interface TrainReelBeat {
  id: string;
  startSec: number;
  endSec: number;
  caption?: string;
  sfx?: string | null;
}

const TRAIN_REEL_BEATS: TrainReelBeat[] = [
  { id: 'express',    startSec: 0.0,   endSec: 4.5,   caption: 'Un expreso en la noche nevada',      sfx: 'sfx/train_whistle.wav' },
  { id: 'rumor',      startSec: 4.5,   endSec: 10.95, caption: '«La fiesta está adelante»',          sfx: 'sfx/swoosh_soft.wav' },
  { id: 'empty_seat', startSec: 10.95, endSec: 13.5,  caption: 'Bruno no se sentó',                  sfx: 'sfx/pop.wav' },
  { id: 'clara_tea',  startSec: 13.5,  endSec: 18.4,  caption: 'Vagón 4: té caliente y nieve',       sfx: 'sfx/swoosh_soft.wav' },
  { id: 'walk_away',  startSec: 18.4,  endSec: 22.3,  caption: '«Primero llego adelante...»',        sfx: 'sfx/door_close.wav' },
  { id: 'inspector',  startSec: 22.3,  endSec: 29.4,  caption: '«Todos llegan a la misma hora»',     sfx: 'sfx/ticket_punch.wav' },
  { id: 'iron_door',  startSec: 29.4,  endSec: 36.25, caption: 'Empujó la puerta de hierro...',      sfx: 'sfx/iron_door.wav' },
  { id: 'furnace',    startSec: 36.25, endSec: 43.8,  caption: 'Solo carbón y una caldera',          sfx: 'sfx/impact.wav' },
  { id: 'terminal',   startSec: 43.8,  endSec: 46.6,  caption: 'Estación Terminal al alba',          sfx: 'sfx/train_brake.wav' },
  { id: 'realize',    startSec: 46.6,  endSec: 51.6,  caption: 'Cruzó el invierno sin sentarse',     sfx: 'sfx/swoosh_soft.wav' },
  { id: 'cta',        startSec: 51.6,  endSec: 56.7,  sfx: 'sfx/bell_phase.wav' },
];

const VerticalCarBg: React.FC<{ frame: number; warm?: boolean; dawn?: boolean }> = ({
  frame,
  warm = false,
  dawn = false,
}) => {
  const passX = (frame * 7.5) % 900;
  const swing = Math.sin(frame * 0.12) * 4;
  return (
    <g>
      <rect x="-20" y="-20" width="1120" height="1500" fill={warm ? '#321D16' : '#1E1A24'} />
      {/* Ventana vertical grande con paisaje nevado deslizándose */}
      <g transform="translate(130 500)">
        <defs>
          <clipPath id="trVertWin">
            <rect x="0" y="0" width="820" height="620" rx="18" />
          </clipPath>
        </defs>
        <rect x="0" y="0" width="820" height="620" rx="18" fill={dawn ? '#7C5A6E' : '#091122'} />
        <g clipPath="url(#trVertWin)">
          {dawn ? <rect x="0" y="300" width="820" height="340" fill="#E8A878" opacity="0.7" /> : null}
          {[0, 1].map((rep) => (
            <g key={rep} transform={`translate(${(rep * 900 - passX).toFixed(1)} 0)`}>
              <polygon points="0,620 180,290 410,440 660,250 900,420 900,620" fill={dawn ? '#382B41' : '#13203A'} />
              {[90, 260, 480, 710].map((px, pi) => (
                <polygon key={pi} points={`${px},390 ${px - 36},620 ${px + 36},620`} fill={dawn ? '#231D2B' : '#080F1E'} />
              ))}
            </g>
          ))}
          {Array.from({ length: 18 }, (_, k) => (
            <circle key={k} cx={((k * 53 - frame * 8) % 820 + 820) % 820} cy={(k * 71 + frame * 5) % 620} r="3.4" fill="#FAF6EE" opacity="0.62" />
          ))}
        </g>
        <rect x="0" y="0" width="66" height="620" fill="#5D1A25" stroke={T_INK} strokeWidth="4" />
        <rect x="754" y="0" width="66" height="620" fill="#5D1A25" stroke={T_INK} strokeWidth="4" />
        <rect x="0" y="0" width="820" height="620" rx="18" fill="none" stroke="#D99B26" strokeWidth="9" />
      </g>
      {/* Lámpara oscilante */}
      <g transform={`translate(540 0) rotate(${swing.toFixed(2)})`}>
        <line x1="0" y1="0" x2="0" y2="415" stroke="#D99B26" strokeWidth="6" />
        <circle cx="0" cy="450" r="195" fill="#F59E0B" opacity={warm ? 0.22 : 0.12} />
        <polygon points="-48,415 48,415 32,462 -32,462" fill="#FEF08A" stroke={T_INK} strokeWidth="4" />
      </g>
      <rect x="-20" y="1440" width="1120" height="500" fill="#181216" stroke={T_INK} strokeWidth="6" />
      <rect x="-20" y="1490" width="1120" height="360" fill="#5D1A25" opacity="0.88" />
      <line x1="-20" y1="1510" x2="1100" y2="1510" stroke="#D99B26" strokeWidth="5" />
    </g>
  );
};

const TrainBeatStage: React.FC<{ beat: TrainReelBeat; durationInFrames: number }> = ({ beat, durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const uid = useId().replace(/:/g, '');
  const roughId = `trr-${uid}`;
  const t = Math.min(1, frame / Math.max(1, durationInFrames));
  const pop = spring({ frame: Math.max(0, frame - 3), fps, config: { damping: 16, stiffness: 135 } });
  const zoom = 1.0 + t * 0.055;

  const renderGraphic = () => {
    switch (beat.id) {
      case 'express':
        return (
          <g transform="translate(-760 220) scale(1.38)">
            <MovingExpressTrainBackdrop frame={frame} mood="bridge" trainOffsetX={-160 + t * 240} speed={1.1} />
          </g>
        );
      case 'rumor':
        return (
          <g>
            <VerticalCarBg frame={frame} />
            <TrainCharacter
              role="bruno"
              x={340 + t * 240}
              y={1530}
              scale={2.55}
              facing={1}
              expression="curious"
              frame={frame}
              holdTicket
              holdSatchel
              walkPhase={frame * 0.2}
            />
          </g>
        );
      case 'empty_seat':
        return (
          <g>
            <VerticalCarBg frame={frame} warm />
            <circle cx="540" cy="1160" r="240" fill="#F59E0B" opacity="0.22" />
            <TrainTicketProp x={540} y={1180} scale={5.8} rotation={-10 + Math.sin(frame * 0.09) * 5} />
          </g>
        );
      case 'clara_tea':
        return (
          <g>
            <VerticalCarBg frame={frame} warm />
            <TrainCharacter role="bruno" x={315} y={1540} scale={2.45} facing={1} expression="curious" frame={frame} holdSatchel />
            <TrainCharacter role="clara" x={765} y={1535} scale={2.45} facing={-1} expression="warm" frame={frame} holdMug />
            <SteamingMugProp x={540} y={1200} scale={3.1} frame={frame} />
          </g>
        );
      case 'walk_away':
        return (
          <g>
            <VerticalCarBg frame={frame} />
            <TrainCharacter
              role="bruno"
              x={340 + t * 380}
              y={1540}
              scale={2.5}
              facing={1}
              expression="hurried"
              frame={frame}
              holdSatchel
              holdTicket
              walkPhase={frame * 0.25}
              lean={7}
            />
          </g>
        );
      case 'inspector':
        return (
          <g>
            <VerticalCarBg frame={frame} />
            <TrainCharacter role="bruno" x={315} y={1540} scale={2.42} facing={1} expression="anxious" frame={frame} holdTicket holdSatchel />
            <TrainCharacter role="inspector" x={765} y={1540} scale={2.48} facing={-1} expression="stern" frame={frame} holdLantern />
          </g>
        );
      case 'iron_door': {
        const openW = 40 + pop * 480;
        return (
          <g>
            <rect x="0" y="0" width="1080" height="1920" fill="#0B0E16" />
            <rect x={(540 - openW / 2).toFixed(1)} y="420" width={openW.toFixed(1)} height="1140" fill="#EA580C" opacity="0.9" />
            <ellipse cx="540" cy="1020" rx={(openW * 0.7).toFixed(1)} ry="340" fill="#FDE047" opacity="0.55" />
            <rect x="0" y="0" width={Math.max(0, 540 - openW / 2).toFixed(1)} height="1920" fill="#1C222D" stroke={T_INK} strokeWidth="8" />
            <rect x={(540 + openW / 2).toFixed(1)} y="0" width={Math.max(0, 540 - openW / 2).toFixed(1)} height="1920" fill="#1C222D" stroke={T_INK} strokeWidth="8" />
            <TrainCharacter role="bruno" x={540} y={1570} scale={2.5} facing={1} expression="shock" frame={frame} />
          </g>
        );
      }
      case 'furnace': {
        const fl = 0.88 + Math.sin(frame * 0.42) * 0.12;
        return (
          <g>
            <rect x="0" y="0" width="1080" height="1920" fill="#14171F" />
            {/* Caldera ardiente detrás */}
            <circle cx="540" cy="1040" r={(360 * fl).toFixed(1)} fill="#F97316" opacity="0.25" />
            <path d="M 220 1380 L 220 820 A 320 220 0 0 1 860 820 L 860 1380 Z" fill="#1C0C0A" stroke="#64748B" strokeWidth="12" />
            <path d={`M 290 1365 Q 400 ${790 * fl}, 540 940 Q 670 ${740 * fl}, 790 1365 Z`} fill="#EA580C" />
            <path d={`M 365 1365 Q 465 ${930 * fl}, 540 1060 Q 635 ${910 * fl}, 715 1365 Z`} fill="#FDE047" />
            <rect x="0" y="1380" width="1080" height="540" fill="#101218" stroke={T_INK} strokeWidth="6" />
            <TrainCharacter role="fogonero" x={720} y={1555} scale={2.5} facing={-1} expression="peaceful" frame={frame} holdShovel />
            <TrainCharacter role="bruno" x={335} y={1555} scale={2.45} facing={1} expression="shock" frame={frame} holdSatchel />
          </g>
        );
      }
      case 'terminal':
        return (
          <g transform="translate(-1420 190) scale(1.62)">
            <MovingExpressTrainBackdrop frame={frame} mood="braking" speed={Math.max(0.2, 1 - t * 0.7)} />
          </g>
        );
      case 'realize':
        return (
          <g>
            <VerticalCarBg frame={frame} dawn />
            <TrainCharacter role="bruno" x={540} y={1560} scale={2.7} facing={1} expression="tired" frame={frame} holdSatchel />
          </g>
        );
      default:
        return (
          <g>
            <g transform="translate(-760 220) scale(1.38)">
              <MovingExpressTrainBackdrop frame={frame} mood="dawn" trainOffsetX={-120 + t * 200} speed={0.55} />
            </g>
            <TrainCharacter role="bruno" x={370} y={1580} scale={2.35} facing={1} expression="peaceful" frame={frame} holdMug />
            <TrainCharacter role="clara" x={710} y={1580} scale={2.35} facing={-1} expression="warm" frame={frame} holdMug />
          </g>
        );
    }
  };

  return (
    <AbsoluteFill style={{ backgroundColor: '#070B14', overflow: 'hidden' }}>
      {beat.sfx ? (
        <Audio
          src={staticFile(beat.sfx)}
          volume={beat.sfx === 'sfx/iron_door.wav' || beat.sfx === 'sfx/train_brake.wav' ? 0.85 : 0.45}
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
          background: 'linear-gradient(180deg, rgba(6,9,18,0.9) 0%, rgba(6,9,18,0.42) 55%, rgba(6,9,18,0) 100%)',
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
        <div style={{ position: 'absolute', top: 230, left: 72, right: 72, textAlign: 'center', opacity: pop }}>
          <div style={{ fontFamily: FONTS.subtitle, fontSize: 30, fontWeight: 700, letterSpacing: '0.18em', color: '#FDE68A', marginBottom: 18 }}>
            BRRUMARIO · PARÁBOLAS MODERNAS
          </div>
          <div style={{ fontFamily: FONTS.serifDisplay, fontSize: 70, fontWeight: 800, color: '#FAF6EE', lineHeight: 1.08, textShadow: '0 8px 28px rgba(0,0,0,0.95)' }}>
            Mira la historia completa en el video relacionado ↓
          </div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

export const TrainReel: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ backgroundColor: '#070B14' }}>
      <Audio src={staticFile('audio/pm05_reel_voice.mp3')} volume={1.0} />
      {/* Piano invernal hasta el corte total en la puerta de hierro (29.4s) */}
      <Sequence from={0} durationInFrames={Math.round(29.3 * fps)}>
        <Audio src={staticFile('music/pm05/01_pm05_winter_express_piano.mp3')} volume={0.14} />
      </Sequence>
      {/* Silencio total en 29.3s–36.3s, luego piano frío en locomotora (36.3s–51.6s) */}
      <Sequence from={Math.round(36.3 * fps)} durationInFrames={Math.round(15.3 * fps)}>
        <Audio src={staticFile('music/pm05/03_pm05_terminal_dawn.mp3')} volume={0.13} />
      </Sequence>
      {/* Música cálida únicamente en el cierre/CTA de Brrumario */}
      <Sequence from={Math.round(51.6 * fps)} durationInFrames={Math.round(5.1 * fps)}>
        <Audio src={staticFile('music/pm05/04_pm05_warm_window.mp3')} volume={0.16} />
      </Sequence>

      {TRAIN_REEL_BEATS.map((b) => {
        const from = Math.round(b.startSec * fps);
        const dur = Math.max(1, Math.round((b.endSec - b.startSec) * fps));
        return (
          <Sequence key={b.id} from={from} durationInFrames={dur}>
            <TrainBeatStage beat={b} durationInFrames={dur} />
          </Sequence>
        );
      })}
      <FilmGrain opacity={0.055} />
    </AbsoluteFill>
  );
};
