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
import { HotelCharacter, OrnateMasterKey } from './HotelCharacters';
import { H_INK } from './HotelBackdrops';

interface HotelReelBeat {
  id: string;
  startSec: number;
  endSec: number;
  caption?: string;
  sfx?: string | null;
}

const HOTEL_REEL_BEATS: HotelReelBeat[] = [
  { id: 'rain_hotel',  startSec: 0.0,   endSec: 5.3,   caption: 'Un hotel de mil puertas...',         sfx: 'sfx/swoosh_soft.wav' },
  { id: 'two_keys',    startSec: 5.3,   endSec: 8.3,   caption: 'Dos llaves sobre el mármol',         sfx: 'sfx/key_jingle.wav' },
  { id: 'room_101',    startSec: 8.3,   endSec: 13.5,  caption: 'Habitación 101: cama y fuego',       sfx: 'sfx/pop.wav' },
  { id: 'door_close',  startSec: 13.5,  endSec: 19.0,  caption: 'Si cierras, pierdes las demás',      sfx: 'sfx/door_close.wav' },
  { id: 'master_key',  startSec: 19.0,  endSec: 26.0,  caption: 'La llave maestra: mirar sin dormir', sfx: 'sfx/key_jingle.wav' },
  { id: 'elevator',    startSec: 26.0,  endSec: 32.3,  caption: 'Piso 10... 50... 70...',             sfx: 'sfx/elevator_ding.wav' },
  { id: 'corridor',    startSec: 32.3,  endSec: 38.3,  caption: '«El siguiente será perfecto»',       sfx: 'sfx/swoosh_soft.wav' },
  { id: 'suite_100',   startSec: 38.3,  endSec: 42.0,  caption: 'Piso 100: mármol y oro',             sfx: 'sfx/elevator_ding.wav' },
  { id: 'dawn_bell',   startSec: 42.0,  endSec: 46.0,  caption: 'Sonó la campana del alba',           sfx: 'sfx/hotel_bell.wav' },
  { id: 'checkout',    startSec: 46.0,  endSec: 54.25, caption: 'Mil puertas... ninguna cama',        sfx: 'sfx/impact.wav' },
  { id: 'cta',         startSec: 54.25, endSec: 59.3,  sfx: 'sfx/bell_phase.wav' },
];

const VerticalHotelBg: React.FC<{ frame: number; variant?: 'rain' | 'lobby' | 'corridor' | 'suite' | 'dawn' }> = ({
  frame,
  variant = 'lobby',
}) => {
  const flicker = 0.94 + Math.sin(frame * 0.24) * 0.06;

  if (variant === 'rain' || variant === 'dawn') {
    const isDawn = variant === 'dawn';
    return (
      <g>
        <rect x="-20" y="-20" width="1120" height="1140" fill={isDawn ? '#3E2D3D' : '#070B14'} />
        <rect x="-20" y="620" width="1120" height="900" fill={isDawn ? '#D48A5C' : '#101829'} />
        {isDawn ? (
          <circle cx="540" cy="860" r="240" fill="#FEF08A" opacity="0.34" />
        ) : (
          <circle cx="850" cy="240" r="56" fill="#E2E8F0" opacity="0.58" />
        )}
        {/* Torre Art-Deco vertical del Gran Hotel */}
        <rect x="210" y="420" width="660" height="1060" fill={isDawn ? '#221C25' : '#111623'} stroke={H_INK} strokeWidth="6" />
        <rect x="300" y="340" width="480" height="80" fill={isDawn ? '#29222C' : '#171E30'} stroke="#C9963B" strokeWidth="4" />
        <rect x="315" y="465" width="450" height="66" rx="8" fill="#181211" stroke="#D99B26" strokeWidth="4" />
        <text x="540" y="510" textAnchor="middle" fontFamily={FONTS.serifDisplay} fontSize="42" fontWeight="800" fill="#FEF3C7">
          GRAN HOTEL
        </text>
        {/* Ventanas medidas y limpias */}
        {Array.from({ length: 5 }, (_, row) =>
          Array.from({ length: 5 }, (_, col) => {
            const lit = (row * 3 + col * 2) % 4 === 1;
            return (
              <rect
                key={`${row}-${col}`}
                x={270 + col * 114}
                y={580 + row * 120}
                width="62"
                height="84"
                rx="4"
                fill={lit ? '#F59E0B' : '#090D16'}
                opacity={lit ? (isDawn ? 0.35 : 0.48 * flicker) : 0.85}
                stroke={H_INK}
                strokeWidth="3"
              />
            );
          })
        )}
        {/* Marquesina de entrada */}
        <path d="M 380 1480 L 380 1240 A 160 150 0 0 1 700 1240 L 700 1480 Z" fill="#F59E0B" opacity={0.28 * flicker} stroke="#D99B26" strokeWidth="5" />
        {/* Lluvia nocturna */}
        {!isDawn
          ? Array.from({ length: 34 }, (_, i) => {
              const rx = (i * 41 + frame * 11) % 1160 - 40;
              const ry = (i * 97 + frame * 36) % 1920;
              return <line key={i} x1={rx} y1={ry} x2={rx - 14} y2={ry + 44} stroke="#94A3B8" strokeWidth="2.2" opacity="0.34" />;
            })
          : null}
        <rect x="-20" y="1460" width="1120" height="500" fill={isDawn ? '#261D22' : '#0B0F1A'} stroke={H_INK} strokeWidth="5" />
      </g>
    );
  }

  if (variant === 'corridor') {
    return (
      <g>
        <rect x="-20" y="-20" width="1120" height="1960" fill="#0A0E17" />
        <polygon points="0,0 380,620 380,1260 0,1920" fill="#171E30" stroke={H_INK} strokeWidth="5" />
        <polygon points="1080,0 700,620 700,1260 1080,1920" fill="#131928" stroke={H_INK} strokeWidth="5" />
        <polygon points="0,0 1080,0 700,620 380,620" fill="#0F1421" stroke={H_INK} strokeWidth="4" />
        <polygon points="0,1920 380,1260 700,1260 1080,1920" fill="#1D171C" stroke={H_INK} strokeWidth="4" />
        <polygon points="170,1920 430,1260 650,1260 910,1920" fill="#631A27" stroke="#C9963B" strokeWidth="5" />
        {[
          { x0: 45, x1: 165, yT0: 420, yT1: 560, yB0: 1750, yB1: 1580 },
          { x0: 215, x1: 315, yT0: 615, yT1: 695, yB0: 1510, yB1: 1380 },
        ].map((d, i) => (
          <g key={i}>
            <polygon points={`${d.x0},${d.yT0} ${d.x1},${d.yT1} ${d.x1},${d.yB1} ${d.x0},${d.yB0}`} fill="#3D241C" stroke="#C9963B" strokeWidth="4" />
            <polygon points={`${1080 - d.x0},${d.yT0} ${1080 - d.x1},${d.yT1} ${1080 - d.x1},${d.yB1} ${1080 - d.x0},${d.yB0}`} fill="#331E18" stroke="#C9963B" strokeWidth="4" />
          </g>
        ))}
        <rect x="380" y="620" width="320" height="640" fill="#090C14" stroke="#C9963B" strokeWidth="4" />
        <circle cx="540" cy="940" r={(210 * flicker).toFixed(1)} fill="#F59E0B" opacity="0.2" />
      </g>
    );
  }

  if (variant === 'suite') {
    return (
      <g>
        <rect x="-20" y="-20" width="1120" height="1480" fill="#181F30" />
        {/* Columnas de mármol con ribete dorado */}
        <rect x="40" y="0" width="110" height="1460" fill="#E5DEC9" stroke={H_INK} strokeWidth="5" />
        <rect x="930" y="0" width="110" height="1460" fill="#E5DEC9" stroke={H_INK} strokeWidth="5" />
        <rect x="30" y="140" width="130" height="28" fill="#D99B26" stroke={H_INK} strokeWidth="3" />
        <rect x="920" y="140" width="130" height="28" fill="#D99B26" stroke={H_INK} strokeWidth="3" />
        {/* Ventanal gigante panorámico */}
        <rect x="195" y="420" width="690" height="720" rx="8" fill="#1B2A48" stroke="#D99B26" strokeWidth="6" />
        <line x1="540" y1="420" x2="540" y2="1140" stroke="#C9963B" strokeWidth="5" />
        <line x1="195" y1="780" x2="885" y2="780" stroke="#C9963B" strokeWidth="5" />
        {/* Candelabro dorado */}
        <circle cx="540" cy="360" r={(210 * flicker).toFixed(1)} fill="#FBBF24" opacity="0.2" />
        <path d="M 410 350 L 670 350 L 635 390 L 445 390 Z" fill="#FEF3C7" stroke="#D99B26" strokeWidth="4" />
        {/* Suelo mármol + cama imperial */}
        <rect x="-20" y="1440" width="1120" height="500" fill="#DDD5C2" stroke={H_INK} strokeWidth="5" />
        <rect x="230" y="1210" width="620" height="240" rx="14" fill="#631A27" stroke="#D99B26" strokeWidth="6" />
        <rect x="260" y="1140" width="560" height="90" rx="12" fill="#FAF6EE" stroke={H_INK} strokeWidth="4" />
      </g>
    );
  }

  // Lobby Art-Deco vertical
  return (
    <g>
      <rect x="-20" y="-20" width="1120" height="1480" fill="#121622" />
      <path d="M 180 1480 L 180 620 A 360 360 0 0 1 900 620 L 900 1480 Z" fill="#0D111B" stroke="#C9963B" strokeWidth="5" opacity="0.82" />
      <circle cx="540" cy="480" r={(260 * flicker).toFixed(1)} fill="#F59E0B" opacity="0.16" />
      <path d="M 380 440 L 700 440 L 660 490 L 420 490 Z" fill="#FEF3C7" stroke={H_INK} strokeWidth="4" />
      <rect x="-20" y="1460" width="1120" height="480" fill="#11141E" stroke={H_INK} strokeWidth="5" />
    </g>
  );
};

const HotelBeatStage: React.FC<{ beat: HotelReelBeat; durationInFrames: number }> = ({ beat, durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const uid = useId().replace(/:/g, '');
  const roughId = `hr-${uid}`;
  const t = Math.min(1, frame / Math.max(1, durationInFrames));
  const pop = spring({ frame: Math.max(0, frame - 3), fps, config: { damping: 16, stiffness: 135 } });
  const zoom = 1.0 + t * 0.055;

  const renderGraphic = () => {
    switch (beat.id) {
      case 'rain_hotel':
        return (
          <g>
            <VerticalHotelBg frame={frame} variant="rain" />
            <HotelCharacter
              role="julian"
              x={290 + t * 240}
              y={1520}
              scale={2.45}
              facing={1}
              expression="tired"
              frame={frame}
              holdSatchel
              walkPhase={frame * 0.19}
            />
          </g>
        );
      case 'two_keys':
        return (
          <g>
            <VerticalHotelBg frame={frame} variant="lobby" />
            <HotelCharacter role="julian" x={295} y={1520} scale={2.45} facing={1} expression="curious" frame={frame} holdSatchel />
            <HotelCharacter
              role="concierge"
              x={795}
              y={1515}
              scale={2.45}
              facing={-1}
              expression="sly"
              frame={frame}
              rightArm={{ shoulder: -58, elbow: -20 }}
            />
            <OrnateMasterKey x={555} y={1080} scale={2.6} rotation={-12} frame={frame} />
          </g>
        );
      case 'room_101':
        return (
          <g>
            <rect x="-20" y="-20" width="1120" height="1960" fill="#291A16" />
            {/* Chimenea cálida encendida */}
            <rect x="240" y="640" width="600" height="620" rx="12" fill="#46281F" stroke={H_INK} strokeWidth="6" />
            <rect x="330" y="840" width="420" height="420" rx="16" fill="#140B09" stroke="#C9963B" strokeWidth="5" />
            <circle cx="540" cy="1080" r={(260 + Math.sin(frame * 0.25) * 18).toFixed(1)} fill="#F59E0B" opacity="0.28" />
            <path d="M 440 1240 Q 490 950, 540 1010 Q 595 920, 640 1240 Z" fill="#F97316" stroke={H_INK} strokeWidth="4" />
            <path d="M 480 1240 Q 515 1040, 540 1085 Q 570 1020, 600 1240 Z" fill="#FEF08A" />
            {/* Placa 101 dorada */}
            <rect x="420" y="510" width="240" height="86" rx="10" fill="#181211" stroke="#D99B26" strokeWidth="5" />
            <text x="540" y="570" textAnchor="middle" fontFamily={FONTS.serifDisplay} fontSize="54" fontWeight="800" fill="#FEF3C7">
              101
            </text>
            <rect x="-20" y="1440" width="1120" height="500" fill="#221411" stroke={H_INK} strokeWidth="5" />
            <HotelCharacter role="julian" x={540} y={1540} scale={2.4} facing={1} expression="peaceful" frame={frame} />
          </g>
        );
      case 'door_close':
        return (
          <g>
            <VerticalHotelBg frame={frame} variant="corridor" />
            {/* Puerta 101 cerrándose progresivamente */}
            <g transform={`translate(540 1120)`}>
              <rect x="-210" y="-440" width="420" height="720" rx="8" fill="#0B0F1A" stroke="#D99B26" strokeWidth="6" />
              <rect
                x="-196"
                y="-426"
                width={(392 * Math.max(0.22, 1 - pop * 0.72)).toFixed(1)}
                height="692"
                fill="#4A251B"
                stroke="#C9963B"
                strokeWidth="5"
              />
              <text x="0" y="-270" textAnchor="middle" fontFamily={FONTS.serifDisplay} fontSize="56" fontWeight="800" fill="#FEF3C7">
                101
              </text>
            </g>
          </g>
        );
      case 'master_key':
        return (
          <g>
            <rect x="-20" y="-20" width="1120" height="1960" fill="#090C14" />
            <circle cx="540" cy="1000" r={(340 + pop * 70).toFixed(1)} fill="#F59E0B" opacity="0.22" />
            <circle cx="540" cy="1000" r="190" fill="#FEF08A" opacity="0.16" />
            <OrnateMasterKey x={540} y={1030} scale={8.5} rotation={-18 + Math.sin(frame * 0.08) * 9} frame={frame} />
          </g>
        );
      case 'elevator': {
        const floorNum = Math.round(10 + t * 60);
        return (
          <g>
            <rect x="-20" y="-20" width="1120" height="1960" fill="#0E121C" />
            {/* Dial semicircular Art-Deco */}
            <g transform="translate(540 720)">
              <path d="M -270 0 A 270 250 0 0 1 270 0 Z" fill="#181211" stroke="#D99B26" strokeWidth="8" />
              <text x="0" y="-70" textAnchor="middle" fontFamily={FONTS.serifDisplay} fontSize="92" fontWeight="800" fill="#FDE68A">
                PISO {floorNum}
              </text>
            </g>
            {/* Reja dorada + Julián dentro */}
            <rect x="200" y="780" width="680" height="820" rx="10" fill="#1A151B" stroke="#C9963B" strokeWidth="7" />
            <HotelCharacter role="julian" x={540} y={1560} scale={2.55} facing={1} expression="anxious" frame={frame} holdMasterKey holdSatchel />
            {[310, 425, 540, 655, 770].map((gx, i) => (
              <line key={i} x1={gx} y1="780" x2={gx} y2="1600" stroke="#C9963B" strokeWidth="6" opacity="0.72" />
            ))}
          </g>
        );
      }
      case 'corridor':
        return (
          <g>
            <VerticalHotelBg frame={frame} variant="corridor" />
            <HotelCharacter
              role="julian"
              x={540}
              y={1580 - t * 140}
              scale={2.6 - t * 0.45}
              facing={1}
              expression="greedy"
              frame={frame}
              holdMasterKey
              holdSatchel
              walkPhase={frame * 0.24}
            />
          </g>
        );
      case 'suite_100':
        return (
          <g>
            <VerticalHotelBg frame={frame} variant="suite" />
            <HotelCharacter
              role="julian"
              x={380 + t * 120}
              y={1540}
              scale={2.35}
              facing={1}
              expression="greedy"
              frame={frame}
              holdMasterKey
              holdSatchel
              walkPhase={frame * 0.14}
            />
          </g>
        );
      case 'dawn_bell': {
        const shake = Math.sin(frame * 1.4) * Math.max(0, 14 - frame * 0.35);
        return (
          <g>
            <defs>
              <linearGradient id="hr-dawn-grad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#1D2640" />
                <stop offset="55%" stopColor="#946273" />
                <stop offset="100%" stopColor="#F1BA87" />
              </linearGradient>
            </defs>
            <rect x="-20" y="-20" width="1120" height="1960" fill="url(#hr-dawn-grad)" />
            {/* Gran campana de bronce sonando con ondas de impacto */}
            <g transform={`translate(${540 + shake} 1060)`}>
              {[180, 270, 360].map((r, i) => (
                <circle key={i} cx="0" cy="-40" r={(r + pop * 90).toFixed(1)} fill="none" stroke="#FEF08A" strokeWidth="5" opacity={Math.max(0, 0.55 - i * 0.16)} />
              ))}
              <path d="M -210 110 A 210 190 0 0 1 210 110 Z" fill="#FBBF24" stroke={H_INK} strokeWidth="9" />
              <rect x="-235" y="105" width="470" height="38" rx="10" fill="#B4822C" stroke={H_INK} strokeWidth="7" />
              <rect x="-26" y="-115" width="52" height="44" rx="8" fill="#D99B26" stroke={H_INK} strokeWidth="7" />
            </g>
          </g>
        );
      }
      case 'checkout':
        return (
          <g>
            <VerticalHotelBg frame={frame} variant="corridor" />
            <rect x="0" y="0" width="1080" height="1920" fill="#93C5FD" opacity="0.12" />
            <HotelCharacter
              role="julian"
              x={540}
              y={1560}
              scale={2.65}
              facing={-1}
              expression="empty"
              frame={frame}
              lean={7}
              holdMasterKey
              holdSatchel
            />
          </g>
        );
      default:
        return (
          <g>
            <VerticalHotelBg frame={frame} variant="dawn" />
            <HotelCharacter
              role="julian"
              x={430 + t * 140}
              y={1520}
              scale={2.35}
              facing={1}
              expression="peaceful"
              frame={frame}
              holdSatchel
              walkPhase={frame * 0.15}
            />
            <HotelCharacter role="elena" x={760} y={1520} scale={2.28} facing={-1} expression="smile" frame={frame} />
          </g>
        );
    }
  };

  return (
    <AbsoluteFill style={{ backgroundColor: '#080B13', overflow: 'hidden' }}>
      {beat.sfx ? (
        <Audio src={staticFile(beat.sfx)} volume={beat.sfx === 'sfx/hotel_bell.wav' ? 0.85 : 0.42} />
      ) : null}
      <AbsoluteFill style={{ transform: `scale(${zoom.toFixed(4)})`, transformOrigin: 'center center' }}>
        <svg width="1080" height="1920" viewBox="0 0 1080 1920">
          <defs>
            <filter id={roughId} x="-5%" y="-5%" width="110%" height="110%">
              <feTurbulence type="fractalNoise" baseFrequency="0.052" numOctaves="3" seed={Math.floor(frame / 4)} result="n" />
              <feDisplacementMap in="SourceGraphic" in2="n" scale="2.4" xChannelSelector="R" yChannelSelector="G" />
            </filter>
          </defs>
          <g filter={`url(#${roughId})`}>{renderGraphic()}</g>
        </svg>
      </AbsoluteFill>

      {/* Degradado superior suave para legibilidad impecable en móvil */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 520,
          background: 'linear-gradient(180deg, rgba(6,8,14,0.88) 0%, rgba(6,8,14,0.42) 55%, rgba(6,8,14,0) 100%)',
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
            fontSize: 74,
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
        <div
          style={{
            position: 'absolute',
            top: 230,
            left: 72,
            right: 72,
            textAlign: 'center',
            opacity: pop,
          }}
        >
          <div
            style={{
              fontFamily: FONTS.subtitle,
              fontSize: 30,
              fontWeight: 700,
              letterSpacing: '0.18em',
              color: '#FDE68A',
              marginBottom: 18,
            }}
          >
            BRRUMARIO · PARÁBOLAS MODERNAS
          </div>
          <div
            style={{
              fontFamily: FONTS.serifDisplay,
              fontSize: 70,
              fontWeight: 800,
              color: '#FAF6EE',
              lineHeight: 1.08,
              textShadow: '0 8px 28px rgba(0,0,0,0.95)',
            }}
          >
            Mira la historia completa en el video relacionado ↓
          </div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

export const HotelReel: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ backgroundColor: '#080B13' }}>
      <Audio src={staticFile('audio/pm04_reel_voice.mp3')} volume={1.0} />
      {/* Piano Art-Deco Noir hasta el corte total antes de la campana (42.0s) */}
      <Sequence from={0} durationInFrames={Math.round(41.8 * fps)}>
        <Audio src={staticFile('music/pm04/01_pm04_rainy_lobby_piano.mp3')} volume={0.14} />
      </Sequence>
      {/* Silencio total durante la campana (41.8s–46.2s), luego piano frío (46.2s–54.2s) */}
      <Sequence from={Math.round(46.2 * fps)} durationInFrames={Math.round(8.0 * fps)}>
        <Audio src={staticFile('music/pm04/03_pm04_dawn_aftermath.mp3')} volume={0.13} />
      </Sequence>
      {/* Música cálida únicamente en el cierre/CTA de Brrumario */}
      <Sequence from={Math.round(54.25 * fps)} durationInFrames={Math.round(5.1 * fps)}>
        <Audio src={staticFile('music/pm04/04_pm04_epilogue_warm.mp3')} volume={0.16} />
      </Sequence>

      {HOTEL_REEL_BEATS.map((b) => {
        const from = Math.round(b.startSec * fps);
        const dur = Math.max(1, Math.round((b.endSec - b.startSec) * fps));
        return (
          <Sequence key={b.id} from={from} durationInFrames={dur}>
            <HotelBeatStage beat={b} durationInFrames={dur} />
          </Sequence>
        );
      })}
      <FilmGrain opacity={0.055} />
    </AbsoluteFill>
  );
};
