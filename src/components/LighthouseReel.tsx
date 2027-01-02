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
import reelTranscriptJson from '../data/pm07_reel_transcript.json';
import type { TranscriptData } from '../types';
import { CameraRig, type CameraMode } from './CameraRig';
import { FilmGrain } from './FilmGrain';
import { ShortSubtitles } from './ShortSubtitles';
import { BrrumarioAtmosphere } from './BrrumarioAtmosphere';
import { CliffLighthouseBackdrop, LanternRoomBackdrop, StormBoatDeckBackdrop } from './LighthouseBackdrops';
import {
  BrassCompassProp,
  LH_INK,
  LetterBundleProp,
  LighthouseCharacter,
  LitMatchProp,
} from './LighthouseCharacters';

const reelTranscript = reelTranscriptJson as TranscriptData;

interface ReelCut {
  id: string;
  startSec: number;
  endSec: number;
  cam: CameraMode;
  foley?: { file: string; volume: number };
}

// 21 cortes rápidos (1.74s – 3.17s; TODOS estrictamente <= 3.5s, cero wide->wide, >60% closeup/macro)
const REEL_CUTS: ReelCut[] = [
  { id: 'lever_hand',     startSec: 0.00,  endSec: 2.80,  cam: 'zoom_in',   foley: { file: 'sfx/rain_glass.wav',    volume: 0.22 } },
  { id: 'cliff_beam',     startSec: 2.80,  endSec: 5.80,  cam: 'pan_right' },
  { id: 'chalk_1460',     startSec: 5.80,  endSec: 8.90,  cam: 'zoom_in' },
  { id: 'weary_eyes',     startSec: 8.90,  endSec: 10.70, cam: 'zoom_out' },
  { id: 'empty_sea',      startSec: 10.70, endSec: 12.43, cam: 'pan_left',  foley: { file: 'sfx/coastal_wind.wav',  volume: 0.18 } },
  { id: 'forehead_glass', startSec: 12.43, endSec: 15.60, cam: 'zoom_in' },
  { id: 'pull_lever',     startSec: 15.60, endSec: 18.32, cam: 'zoom_out',  foley: { file: 'sfx/brass_lever.wav',   volume: 0.26 } },
  { id: 'tower_dark',     startSec: 18.32, endSec: 20.40, cam: 'pan_right' },
  { id: 'lucia_alarm',    startSec: 20.40, endSec: 22.50, cam: 'zoom_in',   foley: { file: 'sfx/harbor_waves.wav',  volume: 0.20 } },
  { id: 'rocks_foam',     startSec: 22.50, endSec: 24.58, cam: 'zoom_out' },
  { id: 'foghorn_shock',  startSec: 24.58, endSec: 27.10, cam: 'zoom_in',   foley: { file: 'sfx/foghorn_deep.wav',  volume: 0.34 } },
  { id: 'sprint_stairs',  startSec: 27.10, endSec: 29.60, cam: 'pan_left',  foley: { file: 'sfx/iron_steps.wav',    volume: 0.24 } },
  { id: 'match_pupil',    startSec: 29.60, endSec: 31.40, cam: 'zoom_in',   foley: { file: 'sfx/match_strike.wav',  volume: 0.26 } },
  { id: 'beam_rescue',    startSec: 31.40, endSec: 33.14, cam: 'zoom_out' },
  { id: 'lucia_helm',     startSec: 33.14, endSec: 35.40, cam: 'zoom_in',   foley: { file: 'sfx/ship_creak.wav',    volume: 0.24 } },
  { id: 'boat_leaves',    startSec: 35.40, endSec: 37.42, cam: 'pan_right' },
  { id: 'letters_table',  startSec: 37.42, endSec: 40.40, cam: 'zoom_in',   foley: { file: 'sfx/paper_rustle.wav',  volume: 0.22 } },
  { id: 'ernesto_truth',  startSec: 40.40, endSec: 43.51, cam: 'zoom_out' },
  { id: 'storm_survive',  startSec: 43.51, endSec: 45.85, cam: 'pan_left' },
  { id: 'silent_toast',   startSec: 45.85, endSec: 47.60, cam: 'zoom_in' },
  { id: 'cta_brrumario',  startSec: 47.60, endSec: 52.20, cam: 'zoom_in' },
];

const ReelCutStage: React.FC<{ cut: ReelCut; durationInFrames: number }> = ({ cut, durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const uid = useId().replace(/:/g, '');
  const roughId = `lhr-${uid}`;
  const t = Math.min(1, frame / Math.max(1, durationInFrames - 1));
  const ctaPop = spring({ frame: Math.max(0, frame - 4), fps, config: { damping: 16, stiffness: 140 } });

  const renderVerticalArt = () => {
    switch (cut.id) {
      case 'lever_hand':
        return (
          <g>
            <g transform="translate(-420 120) scale(1.65)">
              <LanternRoomBackdrop frame={frame} lampLit leverDown={0.05} rain={0.85} />
            </g>
            <g transform="translate(540 940) scale(2.1)">
              <rect x="-42" y="-36" width="84" height="118" rx="10" fill="#1F2C3E" stroke={LH_INK} strokeWidth="4" />
              <g transform="rotate(-34)">
                <line x1="0" y1="0" x2="132" y2="-36" stroke="#D59E36" strokeWidth="18" strokeLinecap="round" />
                <circle cx="138" cy="-38" r="24" fill="#991B1B" stroke={LH_INK} strokeWidth="4" />
                <ellipse cx="132" cy="-38" rx="34" ry="26" fill="#D9B79E" stroke={LH_INK} strokeWidth="4" />
              </g>
            </g>
          </g>
        );
      case 'cliff_beam':
        return (
          <g transform="translate(-420 140) scale(1.62)">
            <CliffLighthouseBackdrop frame={frame} mood="storm" beamOn beamAngle={-18 + t * 40} rain={0.75} distantBoatX={1120} />
          </g>
        );
      case 'chalk_1460':
        return (
          <g>
            <BrrumarioAtmosphere frame={frame} width={1080} height={1920} mistOpacity={0.2} bokehOpacity={0.2} warmLightX={540} warmLightY={760} warmLightIntensity={0.3} />
            <rect x="90" y="420" width="900" height="760" rx="22" fill="#182230" stroke="#5C3B21" strokeWidth="24" />
            <text x="540" y="760" textAnchor="middle" fontFamily={FONTS.handwritten} fontSize="195" fontWeight="700" fill="#FAF6EE">
              1.460
            </text>
            <text x="540" y="885" textAnchor="middle" fontFamily={FONTS.subtitle} fontSize="42" fontWeight="700" fill="#94A3B8" letterSpacing="5">
              NOCHES SIN UN GRACIAS
            </text>
          </g>
        );
      case 'weary_eyes':
        return (
          <g>
            <g transform="translate(-520 140) scale(1.6)">
              <LanternRoomBackdrop frame={frame} lampLit rain={0.7} />
            </g>
            <LighthouseCharacter role="sebastian" x={540} y={1820} scale={5.6} facing={1} expression="weary" frame={frame} noFloorShadow warmRim />
          </g>
        );
      case 'empty_sea':
        return (
          <g transform="translate(-460 120) scale(1.65)">
            <CliffLighthouseBackdrop frame={frame} mood="dark" beamOn={false} rain={0.65} showTower={false} />
          </g>
        );
      case 'forehead_glass':
        return (
          <g>
            <g transform="translate(-420 140) scale(1.6)">
              <LanternRoomBackdrop frame={frame} lampLit rain={0.8} />
            </g>
            <LighthouseCharacter role="sebastian" x={560} y={1680} scale={4.8} facing={1} expression="bitter" frame={frame} lean={8} headTilt={7} noFloorShadow warmRim />
          </g>
        );
      case 'pull_lever': {
        const pull = Math.min(1, t * 1.25);
        return (
          <g>
            <g transform="translate(-420 120) scale(1.65)">
              <LanternRoomBackdrop frame={frame} lampLit={pull < 0.72} leverDown={pull} rain={0.8} />
            </g>
            <g transform="translate(500 940) scale(2.15)">
              <rect x="-42" y="-36" width="84" height="118" rx="10" fill="#1F2C3E" stroke={LH_INK} strokeWidth="4" />
              <g transform={`rotate(${(-36 + pull * 82).toFixed(1)})`}>
                <line x1="0" y1="0" x2="132" y2="-36" stroke="#D59E36" strokeWidth="18" strokeLinecap="round" />
                <circle cx="138" cy="-38" r="24" fill="#991B1B" stroke={LH_INK} strokeWidth="4" />
                <ellipse cx="132" cy="-38" rx="34" ry="26" fill="#D9B79E" stroke={LH_INK} strokeWidth="4" />
              </g>
            </g>
          </g>
        );
      }
      case 'tower_dark':
        return (
          <g transform="translate(-390 120) scale(1.65)">
            <CliffLighthouseBackdrop frame={frame} mood="dark" beamOn={false} rain={0.82} />
          </g>
        );
      case 'lucia_alarm':
        return (
          <g>
            <g transform="translate(-440 120) scale(1.65)">
              <StormBoatDeckBackdrop frame={frame} reefDanger={0.55} />
            </g>
            <LighthouseCharacter role="lucia" x={540} y={1680} scale={4.9} facing={1} expression="alarmed" frame={frame} warmRim={false} noFloorShadow />
            <BrassCompassProp x={780} y={1180} scale={4.2} frame={frame * 2.5} />
          </g>
        );
      case 'rocks_foam':
        return (
          <g>
            <BrrumarioAtmosphere frame={frame} width={1080} height={1920} mistOpacity={0.44} bokehOpacity={0.1} warmLightIntensity={0.05} />
            <path d="M -40 1920 L 220 960 L 460 1160 L 680 820 L 940 1080 L 1140 1920 Z" fill="#080F1B" stroke={LH_INK} strokeWidth="6" />
            <path d={`M -40 1320 Q 340 1210, 560 1290 T 1120 1260`} fill="none" stroke="#E2E8F0" strokeWidth="20" strokeLinecap="round" opacity={0.7 + Math.sin(frame * 0.3) * 0.2} />
          </g>
        );
      case 'foghorn_shock':
        return (
          <g>
            <BrrumarioAtmosphere frame={frame} width={1080} height={1920} mistOpacity={0.28} bokehOpacity={0.12} warmLightIntensity={0.1} />
            <LighthouseCharacter role="sebastian" x={540} y={1820} scale={5.7} facing={1} expression="shock" frame={frame} noFloorShadow warmRim />
          </g>
        );
      case 'sprint_stairs':
        return (
          <g>
            <BrrumarioAtmosphere frame={frame} width={1080} height={1920} mistOpacity={0.2} bokehOpacity={0.1} warmLightIntensity={0.08} />
            {[0, 1, 2, 3, 4, 5, 6].map((s) => (
              <path key={s} d={`M 80 ${420 + s * 190} L 1000 ${340 + s * 190} L 1000 ${400 + s * 190} L 80 ${480 + s * 190} Z`} fill="#192538" stroke={LH_INK} strokeWidth="4" />
            ))}
            <LighthouseCharacter role="sebastian" x={440 + t * 220} y={1420 - t * 240} scale={3.1} facing={1} expression="alarmed" frame={frame} lean={12} walkPhase={frame * 0.45} warmRim={false} />
          </g>
        );
      case 'match_pupil': {
        const flick = 0.9 + Math.sin(frame * 0.55) * 0.14;
        return (
          <g>
            <BrrumarioAtmosphere frame={frame} width={1080} height={1920} mistOpacity={0.14} bokehOpacity={0.34} warmLightX={540} warmLightY={900} warmLightIntensity={0.54} />
            <ellipse cx="540" cy="880" rx="340" ry="300" fill="#F8FAFC" stroke={LH_INK} strokeWidth="14" />
            <circle cx="540" cy="880" r="142" fill={LH_INK} />
            <g transform={`translate(565 860) scale(${(2.4 * flick).toFixed(2)})`}>
              <circle cx="0" cy="0" r="24" fill="#F59E0B" opacity="0.45" />
              <path d="M 0 -22 C 11 -10, 10 8, 0 12 C -10 8, -11 -10, 0 -22 Z" fill="#FBBF24" />
              <path d="M 0 -13 C 5 -6, 4 4, 0 7 C -4 4, -5 -6, 0 -13 Z" fill="#FFFBEB" />
            </g>
          </g>
        );
      }
      case 'beam_rescue':
        return (
          <g transform="translate(-390 120) scale(1.65)">
            <CliffLighthouseBackdrop frame={frame} mood="rescue" beamOn beamAngle={-6 + t * 26} rain={0.8} distantBoatX={1160} />
          </g>
        );
      case 'lucia_helm':
        return (
          <g>
            <g transform="translate(-440 120) scale(1.65)">
              <StormBoatDeckBackdrop frame={frame} reefDanger={0.75} rescueBeam={0.95} />
            </g>
            <LighthouseCharacter role="lucia" x={540} y={1620} scale={4.6} facing={1} expression="focused" frame={frame} lean={-8 + t * 18} warmRim noFloorShadow />
            <g transform={`translate(540 1220) rotate(${(t * 140).toFixed(1)})`}>
              <circle cx="0" cy="0" r="245" fill="none" stroke="#5A3923" strokeWidth="28" />
              {[0, 60, 120, 180, 240, 300].map((d) => (
                <line key={d} x1="0" y1="0" x2="0" y2="-290" stroke="#6E472B" strokeWidth="16" strokeLinecap="round" transform={`rotate(${d})`} />
              ))}
            </g>
          </g>
        );
      case 'boat_leaves':
        return (
          <g transform="translate(-460 120) scale(1.65)">
            <CliffLighthouseBackdrop frame={frame} mood="rescue" beamOn beamAngle={16} rain={0.5} showTower={false} distantBoatX={1180 - t * 260} />
          </g>
        );
      case 'letters_table':
        return (
          <g>
            <BrrumarioAtmosphere frame={frame} width={1080} height={1920} mistOpacity={0.16} bokehOpacity={0.32} warmLightX={540} warmLightY={900} warmLightIntensity={0.44} />
            <rect x="0" y="960" width="1080" height="960" fill="#5A3923" stroke={LH_INK} strokeWidth="6" />
            <LetterBundleProp x={540} y={920} scale={9.4} />
          </g>
        );
      case 'ernesto_truth':
        return (
          <g>
            <BrrumarioAtmosphere frame={frame} width={1080} height={1920} mistOpacity={0.16} bokehOpacity={0.28} warmLightX={540} warmLightY={860} warmLightIntensity={0.4} />
            <LighthouseCharacter role="ernesto" x={540} y={1710} scale={5.1} facing={-1} expression="kind" frame={frame} warmRim noFloorShadow />
          </g>
        );
      case 'storm_survive':
        return (
          <g>
            <g transform="translate(-440 120) scale(1.65)">
              <StormBoatDeckBackdrop frame={frame} reefDanger={0.2} rescueBeam={1} />
            </g>
            <LighthouseCharacter role="lucia" x={540} y={1420} scale={3.1} facing={1} expression="grateful" frame={frame} warmRim />
          </g>
        );
      case 'silent_toast':
        return (
          <g>
            <g transform="translate(-390 120) scale(1.65)">
              <CliffLighthouseBackdrop frame={frame} mood="dawn" beamOn beamAngle={10} rain={0} />
            </g>
            <g transform={`translate(540 ${1120 - t * 85})`}>
              <rect x="-90" y="-88" width="180" height="205" rx="18" fill="#CBD5E1" stroke={LH_INK} strokeWidth="6" />
              <rect x="-90" y="-88" width="180" height="28" rx="8" fill="#1E3A5F" stroke={LH_INK} strokeWidth="5" />
              <path d="M 90 -42 C 150 -42, 150 64, 90 64" fill="none" stroke="#94A3B8" strokeWidth="16" strokeLinecap="round" />
            </g>
          </g>
        );
      default:
        return (
          <g>
            <g transform="translate(-390 120) scale(1.65)">
              <CliffLighthouseBackdrop frame={frame} mood="storm" beamOn beamAngle={-6 + t * 22} rain={0} distantTownGlow />
            </g>
            <LitMatchProp x={540} y={1080} scale={4.2} frame={frame} />
          </g>
        );
    }
  };

  return (
    <AbsoluteFill style={{ backgroundColor: '#050A14', overflow: 'hidden' }}>
      {cut.foley ? <Audio src={staticFile(cut.foley.file)} volume={cut.foley.volume} /> : null}
      <CameraRig mode={cut.cam} zoomAmount={0.048}>
        <svg width="1080" height="1920" viewBox="0 0 1080 1920">
          <defs>
            <filter id={roughId} x="-5%" y="-5%" width="110%" height="110%">
              <feTurbulence type="fractalNoise" baseFrequency="0.044" numOctaves="2" seed={Math.floor(frame / 4)} result="n" />
              <feDisplacementMap in="SourceGraphic" in2="n" scale="1.75" xChannelSelector="R" yChannelSelector="G" />
            </filter>
          </defs>
          <g filter={`url(#${roughId})`}>{renderVerticalArt()}</g>
        </svg>
      </CameraRig>

      {/* Cierre limpio con marca unificada "Brrumario" únicamente en el CTA final */}
      {cut.id === 'cta_brrumario' ? (
        <AbsoluteFill
          style={{
            justifyContent: 'center',
            alignItems: 'center',
            background: 'linear-gradient(180deg, rgba(5,10,20,0.45) 0%, rgba(5,10,20,0.72) 100%)',
            padding: '0 88px',
            textAlign: 'center',
            opacity: ctaPop,
            transform: `translateY(${((1 - ctaPop) * 20).toFixed(1)}px)`,
          }}
        >
          <div style={{ fontFamily: FONTS.subtitle, fontSize: 28, fontWeight: 700, letterSpacing: '0.26em', color: '#F59E0B', marginBottom: 18 }}>
            BRRUMARIO
          </div>
          <div style={{ fontFamily: FONTS.serifDisplay, fontSize: 74, fontWeight: 800, color: '#FAF6EE', lineHeight: 1.04, textShadow: '0 8px 28px rgba(0,0,0,0.9)' }}>
            El Farero que Apagó su Luz
          </div>
          <div style={{ fontFamily: FONTS.subtitle, fontSize: 34, fontWeight: 600, color: '#FDE68A', marginTop: 28 }}>
            Historia completa abajo ↓
          </div>
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};

export const LighthouseReel: React.FC = () => {
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: '#050A14' }}>
      {/* Voz protagonista normalizada a -15 LUFS */}
      <Audio src={staticFile('audio/pm07_reel_voice.mp3')} volume={1} />

      {/* Música nocturna minimalista con ducking suave + silencio dramático (24.4s–25.8s) antes de la sirena */}
      <Audio
        src={staticFile('music/pm07/01_pm07_cliff_night_piano.mp3')}
        loop
        volume={(f) => {
          const sec = f / fps;
          if (sec >= 24.4 && sec <= 25.8) return 0;
          if (sec > 24.2 && sec < 24.4) return 0.095 * ((24.4 - sec) / 0.2);
          if (sec > 25.8 && sec < 26.0) return 0.095 * ((sec - 25.8) / 0.2);
          if (sec > 50.8) return Math.max(0, 0.14 * ((52.2 - sec) / 1.4));
          return 0.095;
        }}
      />

      {REEL_CUTS.map((cut) => {
        const from = Math.round(cut.startSec * fps);
        const durationInFrames = Math.max(1, Math.round((cut.endSec - cut.startSec) * fps));
        return (
          <Sequence key={cut.id} from={from} durationInFrames={durationInFrames}>
            <ReelCutStage cut={cut} durationInFrames={durationInFrames} />
          </Sequence>
        );
      })}

      {/* Regla 6: Subtítulos limpios de 3–5 palabras en zona segura sincronizados a la voz (sin titulares largos arriba) */}
      <ShortSubtitles words={reelTranscript.words} accentColor="#F59E0B" hideAfterSec={47.6} maxWordsPerChunk={4} />

      <FilmGrain opacity={0.05} />
    </AbsoluteFill>
  );
};
