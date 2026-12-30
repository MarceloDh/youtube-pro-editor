import React, { useId } from 'react';
import {
  AbsoluteFill,
  Audio,
  OffthreadVideo,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { FONTS } from '../fonts';
import { DarkForestCharacter, DarkForestLantern } from './DarkForestCharacters';
import { FilmGrain } from './FilmGrain';

const INK = '#0D0E12';

interface ReelBeat {
  id: string;
  startSec: number;
  endSec: number;
  caption?: string;
  sfx?: string;
}

const REEL_BEATS: ReelBeat[] = [
  { id: 'entry', startSec: 0.0, endSec: 3.8, caption: 'Un bosque tan oscuro...', sfx: 'sfx/swoosh_soft.wav' },
  { id: 'snap', startSec: 3.8, endSec: 7.6, caption: 'Cruje una rama.', sfx: 'sfx/impact.wav' },
  { id: 'question', startSec: 7.6, endSec: 11.6, caption: '¿Enciendes o callas?', sfx: 'sfx/tick.wav' },
  { id: 'rule', startSec: 11.6, endSec: 15.6, caption: 'El que hace ruido pierde', sfx: 'sfx/swoosh_soft.wav' },
  { id: 'hide', startSec: 15.6, endSec: 19.8, caption: 'Escondido en silencio', sfx: 'sfx/tick.wav' },
  { id: 'hunter', startSec: 19.8, endSec: 24.2, caption: 'Una sombra en la niebla', sfx: 'sfx/whoosh.wav' },
  { id: 'paranoia', startSec: 24.2, endSec: 28.0, caption: 'El miedo escribe el guion', sfx: 'sfx/tick.wav' },
  { id: 'armor', startSec: 28.0, endSec: 32.2, caption: 'Bloquea el golpe... y el calor', sfx: 'sfx/impact.wav' },
  { id: 'split', startSec: 32.2, endSec: 36.2, sfx: 'sfx/whoosh.wav' },
  { id: 'match', startSec: 36.2, endSec: 40.0, caption: 'Una chispa temblorosa', sfx: 'sfx/pop.wav' },
  { id: 'lantern', startSec: 40.0, endSec: 43.8, caption: 'Levantó su farol', sfx: 'sfx/bell_phase.wav' },
  { id: 'reveal', startSec: 43.8, endSec: 48.2, caption: 'No era un monstruo', sfx: 'sfx/swoosh_soft.wav' },
  { id: 'clara', startSec: 48.2, endSec: 51.6, caption: 'Solo otra persona con miedo', sfx: 'sfx/bell_phase.wav' },
  { id: 'cta', startSec: 51.6, endSec: 55.5, sfx: 'sfx/swoosh_soft.wav' },
];

const VerticalForestBg: React.FC<{ frame: number; warmGlow?: number; dawn?: boolean }> = ({
  frame,
  warmGlow = 0,
  dawn = false,
}) => {
  const drift = Math.sin(frame * 0.03) * 34;
  if (dawn) {
    return (
      <g>
        <rect x="-20" y="-20" width="1120" height="760" fill="#FDE68A" />
        <rect x="-20" y="540" width="1120" height="580" fill="#FDBA74" />
        <rect x="-20" y="960" width="1120" height="540" fill="#9A5B40" />
        <circle cx="540" cy="860" r="240" fill="#FEF9C3" opacity="0.34" />
        <circle cx="540" cy="860" r="148" fill="#FEF08A" stroke={INK} strokeWidth="4" />
        {[60, 210, 810, 960].map((tx, i) => (
          <rect key={i} x={tx} y="-20" width="58" height="1480" fill="#2A1F1E" opacity="0.72" />
        ))}
        <rect x="-20" y="1420" width="1120" height="540" fill="#221918" stroke={INK} strokeWidth="4" />
      </g>
    );
  }
  return (
    <g>
      <rect x="-20" y="-20" width="1120" height="1060" fill="#070C15" />
      <rect x="-20" y="680" width="1120" height="820" fill="#0F1828" />
      <circle cx="840" cy="280" r="120" fill="#E2E8F0" opacity="0.06" />
      <circle cx="840" cy="280" r="54" fill="#FAF5E4" opacity="0.82" />
      {warmGlow > 0 ? (
        <circle cx="540" cy="1080" r={300 + warmGlow * 340} fill="#F59E0B" opacity={0.2 * warmGlow} />
      ) : null}
      {[40, 190, 380, 680, 860, 990].map((tx, i) => (
        <path
          key={i}
          d={`M ${tx} 1460 Q ${tx + (i % 2 ? 14 : -14)} 740, ${tx + 4} -20 L ${tx + 46 + (i % 3) * 16} -20 Q ${tx + 54} 740, ${tx + 64} 1460 Z`}
          fill="#04070C"
          opacity={i % 2 === 0 ? 0.88 : 0.5}
        />
      ))}
      <ellipse cx={320 + drift} cy="1340" rx="580" ry="120" fill="#94A3B8" opacity="0.16" />
      <ellipse cx={780 - drift} cy="1380" rx="580" ry="110" fill="#94A3B8" opacity="0.14" />
      <rect x="-20" y="1420" width="1120" height="540" fill="#090D15" stroke={INK} strokeWidth="4" />
    </g>
  );
};

const ReelBeatView: React.FC<{ beat: ReelBeat; durationInFrames: number }> = ({ beat, durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const uid = useId().replace(/:/g, '');
  const roughId = `reel-ink-${uid}`;
  const t = Math.min(1, frame / Math.max(1, durationInFrames));

  const capSpring = spring({ frame: Math.max(0, frame - 3), fps, config: { damping: 15, stiffness: 170 } });
  const zoom = 1.0 + t * 0.06;
  const shakeX = beat.id === 'snap' && frame >= 8 && frame <= 22 ? Math.sin((frame - 8) * 3.8) * 11 * Math.exp(-(frame - 8) / 5) : 0;

  // Escena B-roll vertical limpia para "question"
  if (beat.id === 'question') {
    return (
      <AbsoluteFill style={{ backgroundColor: '#070B13', overflow: 'hidden' }}>
        {beat.sfx ? <Audio src={staticFile(beat.sfx)} volume={0.34} /> : null}
        <OffthreadVideo
          src={staticFile('broll/pm02_night_woods.mp4')}
          muted
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: `scale(${(1.06 + t * 0.08).toFixed(3)})`,
            filter: 'brightness(0.76) contrast(1.14)',
          }}
        />
        <AbsoluteFill
          style={{
            background: 'radial-gradient(ellipse at center, rgba(0,0,0,0.12) 35%, rgba(5,8,14,0.82) 100%)',
          }}
        />
        <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', padding: '0 80px' }}>
          <div
            style={{
              fontFamily: FONTS.serifDisplay,
              fontSize: 108,
              fontWeight: 800,
              color: '#FAF6EE',
              textAlign: 'center',
              lineHeight: 0.98,
              textShadow: '0 8px 34px rgba(0,0,0,0.9)',
              transform: `scale(${0.86 + capSpring * 0.14})`,
              opacity: capSpring,
            }}
          >
            ¿LUZ O<br />
            <span style={{ color: '#FDE68A', fontStyle: 'italic' }}>SILENCIO?</span>
          </div>
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }

  // Split vertical cinematográfico en 2 tiempos (arriba Farol apagado / abajo Farol encendido)
  if (beat.id === 'split') {
    const topIn = spring({ frame, fps, config: { damping: 16, stiffness: 140 } });
    const botIn = spring({ frame: Math.max(0, frame - 34), fps, config: { damping: 15, stiffness: 130 } });
    return (
      <AbsoluteFill style={{ backgroundColor: '#060A12', overflow: 'hidden' }}>
        {beat.sfx ? <Audio src={staticFile(beat.sfx)} volume={0.32} /> : null}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '50%',
            padding: '150px 72px 72px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
            background: 'linear-gradient(180deg, #080E1A 0%, #0E1729 100%)',
            opacity: topIn,
          }}
        >
          <div style={{ fontFamily: FONTS.subtitle, fontSize: 30, fontWeight: 800, letterSpacing: '0.18em', color: '#94A3B8' }}>
            FAROL APAGADO
          </div>
          <svg width="240" height="240" viewBox="-70 -20 140 130" style={{ overflow: 'visible' }}>
            <DarkForestLantern lit={false} frame={frame} scale={1.7} />
          </svg>
          <div style={{ fontFamily: FONTS.serifDisplay, fontSize: 74, fontWeight: 800, color: '#E2E8F0', textAlign: 'center' }}>
            Intacto, pero vacío
          </div>
        </div>

        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: '50%',
            padding: '72px 72px 150px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
            background: 'radial-gradient(circle at 50% 48%, rgba(245,158,11,0.34) 0%, rgba(120,53,15,0.44) 55%, #0C0A0E 100%)',
            opacity: botIn,
            transform: `translateY(${(1 - botIn) * 60}px)`,
          }}
        >
          <div style={{ fontFamily: FONTS.subtitle, fontSize: 30, fontWeight: 800, letterSpacing: '0.18em', color: '#FDE68A' }}>
            FAROL ENCENDIDO
          </div>
          <svg width="260" height="240" viewBox="-90 -20 180 135" style={{ overflow: 'visible' }}>
            <DarkForestLantern lit={true} frame={frame} scale={1.7} />
          </svg>
          <div style={{ fontFamily: FONTS.serifDisplay, fontSize: 74, fontWeight: 800, color: '#FEF3C7', textAlign: 'center' }}>
            Visible, pero libre
          </div>
        </div>

        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: 80,
            right: 80,
            height: 3,
            backgroundColor: '#FDE68A',
            boxShadow: '0 0 22px rgba(251,191,36,0.8)',
            opacity: botIn,
          }}
        />
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill style={{ backgroundColor: '#070B13', overflow: 'hidden' }}>
      {beat.sfx ? <Audio src={staticFile(beat.sfx)} volume={0.34} /> : null}
      <AbsoluteFill
        style={{
          transform: `translateX(${shakeX.toFixed(1)}px) scale(${zoom.toFixed(4)})`,
          transformOrigin: 'center center',
        }}
      >
        <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ display: 'block' }}>
          <defs>
            <filter id={roughId} x="-6%" y="-6%" width="112%" height="112%">
              <feTurbulence type="fractalNoise" baseFrequency="0.058" numOctaves="3" seed={Math.floor(frame / 4)} result="n" />
              <feDisplacementMap in="SourceGraphic" in2="n" scale="2.8" xChannelSelector="R" yChannelSelector="G" />
            </filter>
          </defs>

          <g filter={`url(#${roughId})`}>
            <VerticalForestBg
              frame={frame}
              warmGlow={beat.id === 'lantern' || beat.id === 'reveal' || beat.id === 'clara' ? 0.9 : 0}
              dawn={beat.id === 'cta'}
            />

            {beat.id === 'entry' ? (
              <DarkForestCharacter
                role="elias"
                x={360 + t * 240}
                y={1495}
                scale={2.05}
                facing={1}
                expression="cautious"
                holdLantern
                lanternLit={false}
                rightArm={{ shoulder: -14, elbow: -16 }}
                walkPhase={frame * 0.24}
              />
            ) : null}

            {beat.id === 'snap' ? (
              <>
                <path
                  d={frame >= 8 ? 'M 630 1475 L 700 1455 M 716 1455 L 785 1480' : 'M 630 1475 L 785 1475'}
                  stroke="#5C3A21"
                  strokeWidth="14"
                  strokeLinecap="round"
                />
                <DarkForestCharacter
                  role="elias"
                  x={430}
                  y={1500}
                  scale={2.25}
                  facing={1}
                  expression="fear"
                  holdLantern
                  lanternLit={false}
                  rightArm={{ shoulder: -22, elbow: -22 }}
                  lookX={0.85}
                />
              </>
            ) : null}

            {beat.id === 'rule' ? (
              <>
                {[180, 350, 730, 900].map((ex, i) => (
                  <g key={i} transform={`translate(${ex} 1450) scale(1.4)`} opacity="0.82">
                    <path d="M -42 0 L -32 -165 C -22 -205, 22 -205, 32 -165 L 44 0 Z" fill="#06090F" stroke={INK} strokeWidth="4" />
                    <circle cx="0" cy="-208" r="32" fill="#06090F" stroke={INK} strokeWidth="4" />
                    <circle cx={i < 2 ? 10 : -10} cy="-212" r="5" fill="#FDE68A" opacity="0.72" />
                  </g>
                ))}
                <DarkForestCharacter role="elias" x={540} y={1505} scale={1.85} facing={1} expression="cautious" holdLantern lanternLit={false} />
              </>
            ) : null}

            {beat.id === 'hide' ? (
              <>
                <DarkForestCharacter
                  role="elias"
                  x={510}
                  y={1500}
                  scale={2.25}
                  facing={1}
                  expression="fear"
                  holdLantern
                  lanternLit={false}
                  rightArm={{ shoulder: -14, elbow: -20 }}
                  lookX={0.85}
                />
                <path d="M 110 1920 Q 150 960, 120 -40 L 420 -40 Q 450 960, 430 1920 Z" fill="#141822" stroke={INK} strokeWidth="6" />
              </>
            ) : null}

            {beat.id === 'hunter' ? (
              <>
                <DarkForestCharacter role="hunter" x={660} y={1495} scale={2.45} facing={-1} expression="suspicious" hooded holdStaff lean={7} />
                <DarkForestCharacter role="elias" x={230} y={1530} scale={1.65} facing={1} expression="fear" holdLantern lanternLit={false} />
              </>
            ) : null}

            {beat.id === 'paranoia' ? (
              <DarkForestCharacter
                role="elias"
                x={540}
                y={1620}
                scale={3.35}
                facing={1}
                expression="fear"
                headTilt={Math.sin(frame * 0.28) * 3.5}
                lookX={Math.sin(frame * 0.16) * 0.75}
                noFloorShadow
              />
            ) : null}

            {beat.id === 'armor' ? (
              <>
                <polygon points="1080,260 1080,1520 680,1520 680,520" fill="#FBBF24" opacity="0.24" />
                <DarkForestCharacter role="elias" x={380} y={1498} scale={2.1} facing={1} expression="vulnerable" holdLantern lanternLit={false} />
                <rect x="650" y="680" width="96" height="820" rx="10" fill="#1E293B" stroke={INK} strokeWidth="5" />
              </>
            ) : null}

            {beat.id === 'match' ? (
              <g transform="translate(540 960)">
                <circle cx="0" cy="-60" r={160 + t * 240} fill="#F59E0B" opacity="0.22" />
                <circle cx="0" cy="-60" r={90 + t * 110} fill="#FEF08A" opacity="0.34" />
                <path d="M -210 150 L 0 -30" stroke="#D6B588" strokeWidth="24" strokeLinecap="round" />
                <circle cx="4" cy="-36" r="20" fill="#991B1B" stroke={INK} strokeWidth="4" />
                <path d="M 4 -148 C 48 -78, 48 -12, 4 12 C -40 -12, -40 -78, 4 -148 Z" fill="#F97316" stroke={INK} strokeWidth="4" />
                <path d="M 4 -102 C 26 -54, 26 -12, 4 4 C -18 -12, -18 -54, 4 -102 Z" fill="#FEF08A" />
              </g>
            ) : null}

            {beat.id === 'lantern' ? (
              <DarkForestCharacter
                role="elias"
                x={460}
                y={1500}
                scale={2.25}
                facing={1}
                expression="wonder"
                holdLantern
                lanternLit={true}
                rightArm={{ shoulder: -84, elbow: -24 }}
              />
            ) : null}

            {beat.id === 'reveal' ? (
              <>
                <DarkForestCharacter role="elias" x={290} y={1505} scale={1.9} facing={1} expression="wonder" holdLantern lanternLit rightArm={{ shoulder: -76, elbow: -24 }} />
                <DarkForestCharacter
                  role="hunter"
                  x={780 - t * 60}
                  y={1505}
                  scale={1.95}
                  facing={-1}
                  expression={frame >= 22 ? 'vulnerable' : 'suspicious'}
                  hooded={frame < 22}
                  holdStaff
                />
              </>
            ) : null}

            {beat.id === 'clara' ? (
              <>
                <DarkForestCharacter role="elias" x={280} y={1510} scale={1.75} facing={1} expression="smile" holdLantern lanternLit rightArm={{ shoulder: -68, elbow: -22 }} />
                <DarkForestCharacter role="clara" x={780} y={1505} scale={1.95} facing={-1} expression="smile" holdLantern lanternLit rightArm={{ shoulder: -92, elbow: -26 }} />
              </>
            ) : null}

            {beat.id === 'cta' ? (
              <>
                <DarkForestCharacter role="hunter" x={250} y={1495} scale={1.68} facing={1} expression="calm" hooded={false} holdStaff walkPhase={frame * 0.16} />
                <DarkForestCharacter role="elias" x={540} y={1510} scale={1.78} facing={1} expression="smile" holdLantern lanternLit walkPhase={frame * 0.16 + 1} />
                <DarkForestCharacter role="clara" x={820} y={1498} scale={1.68} facing={1} expression="smile" holdLantern lanternLit walkPhase={frame * 0.16 + 2} />
              </>
            ) : null}
          </g>
        </svg>
      </AbsoluteFill>

      {/* Viñeta vertical */}
      <AbsoluteFill
        style={{
          pointerEvents: 'none',
          background:
            'linear-gradient(180deg, rgba(5,8,14,0.52) 0%, rgba(0,0,0,0) 24%, rgba(0,0,0,0) 70%, rgba(5,8,14,0.86) 100%)',
        }}
      />

      {/* Acento corto superior/inferior (zona segura vertical) */}
      {beat.caption ? (
        <div
          style={{
            position: 'absolute',
            left: 64,
            right: 64,
            bottom: 240,
            textAlign: 'center',
            fontFamily: FONTS.serifDisplay,
            fontSize: 66,
            fontWeight: 800,
            color: '#FAF6EE',
            lineHeight: 1.05,
            letterSpacing: '-0.02em',
            textShadow: '0 6px 26px rgba(0,0,0,0.92)',
            opacity: capSpring,
            transform: `translateY(${(1 - capSpring) * 18}px)`,
          }}
        >
          {beat.caption}
        </div>
      ) : null}

      {/* Tarjeta CTA final limpia */}
      {beat.id === 'cta' ? (
        <div
          style={{
            position: 'absolute',
            top: 230,
            left: 64,
            right: 64,
            textAlign: 'center',
            opacity: capSpring,
            transform: `scale(${0.92 + capSpring * 0.08})`,
          }}
        >
          <div
            style={{
              fontFamily: FONTS.subtitle,
              fontSize: 30,
              fontWeight: 800,
              letterSpacing: '0.18em',
              color: '#FDE68A',
              textShadow: '0 4px 18px rgba(0,0,0,0.85)',
              marginBottom: 18,
            }}
          >
            HISTORIA COMPLETA EN EL CANAL
          </div>
          <div
            style={{
              fontFamily: FONTS.serifDisplay,
              fontSize: 82,
              fontWeight: 800,
              color: '#FAF6EE',
              lineHeight: 0.98,
              textShadow: '0 8px 32px rgba(0,0,0,0.9)',
            }}
          >
            La Parábola del<br />
            <span style={{ color: '#FDE68A', fontStyle: 'italic' }}>Bosque Oscuro</span>
          </div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

export const DarkForestReel: React.FC = () => {
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: '#070B13', overflow: 'hidden' }}>
      {/* Narración chilena rápida (Gemini 3.8 TTS) */}
      <Audio src={staticFile('audio/pm02_reel_voice.mp3')} volume={1} />
      {/* Música atmosférica sin copyright con ducking suave */}
      <Audio src={staticFile('music/pm02/01_prologue_bluedream.mp3')} volume={0.12} />

      {REEL_BEATS.map((beat) => {
        const from = Math.round(beat.startSec * fps);
        const dur = Math.max(1, Math.round((beat.endSec - beat.startSec) * fps));
        return (
          <Sequence key={beat.id} from={from} durationInFrames={dur}>
            <ReelBeatView beat={beat} durationInFrames={dur} />
          </Sequence>
        );
      })}

      <FilmGrain opacity={0.05} />
    </AbsoluteFill>
  );
};
