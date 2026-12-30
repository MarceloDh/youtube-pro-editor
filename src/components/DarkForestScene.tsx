import React, { useId } from 'react';
import {
  AbsoluteFill,
  Audio,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { FONTS } from '../fonts';
import { DarkForestCharacter, DarkForestLantern } from './DarkForestCharacters';
import { renderDarkForestExtraScene, type DarkForestExtraSceneId } from './DarkForestScenesExtra';

export type DarkForestSceneId =
  | 'df_night_forest_entry'
  | 'df_branch_snap_freeze'
  | 'df_elders_rule_silhouettes'
  | 'df_hiding_behind_trunk'
  | 'df_parallel_footsteps'
  | 'df_hunter_silhouette_mist'
  | 'df_paranoia_thoughts'
  | 'df_armor_wall_metaphor'
  | 'df_hunter_still_observation'
  | 'df_match_spark_closeup'
  | 'df_lantern_lift_glow'
  | 'df_hunter_hood_reveal'
  | 'df_clara_distant_light'
  | 'df_forest_dawn_together'
  | DarkForestExtraSceneId;

interface DarkForestSceneProps {
  sceneId: DarkForestSceneId;
  cameraShot?: 'wide' | 'medium' | 'closeup';
  beatPhase?: 'start' | 'mid' | 'climax';
  accentText?: string;
  sfxTrigger?: string;
}

const INK = '#0D0E12';

const FIREFLY_SEEDS = Array.from({ length: 24 }, (_, i) => ({
  x: (i * 151.3) % 100,
  y: 12 + ((i * 67.7) % 72),
  r: 2.2 + (i % 3) * 1.4,
  spd: 0.28 + (i % 5) * 0.12,
  phase: i * 1.9,
}));

const TREE_LAYOUT = [
  { x: 60, w: 66, lean: -14, depth: 0 },
  { x: 240, w: 48, lean: 12, depth: 1 },
  { x: 430, w: 82, lean: -10, depth: 0 },
  { x: 680, w: 52, lean: 16, depth: 1 },
  { x: 960, w: 44, lean: -8, depth: 1 },
  { x: 1210, w: 78, lean: 14, depth: 0 },
  { x: 1460, w: 56, lean: -12, depth: 1 },
  { x: 1690, w: 86, lean: 10, depth: 0 },
  { x: 1860, w: 62, lean: -14, depth: 0 },
];

/** Fondo multicapa de bosque oscuro con árboles retorcidos, niebla flotante y luna pálida */
const DarkForestBackdrop: React.FC<{
  frame: number;
  skyTop?: string;
  skyMid?: string;
  ground?: string;
  showMoon?: boolean;
  moonX?: number;
  mistOpacity?: number;
  warmGlow?: number;
}> = ({
  frame,
  skyTop = '#080D16',
  skyMid = '#111A2B',
  ground = '#0B1018',
  showMoon = true,
  moonX = 1480,
  mistOpacity = 0.16,
  warmGlow = 0,
}) => {
  const mistDrift = Math.sin(frame * 0.02) * 38;
  return (
    <g>
      <rect x="-40" y="-40" width="2000" height="620" fill={skyTop} />
      <rect x="-40" y="340" width="2000" height="520" fill={skyMid} />

      {showMoon ? (
        <g>
          <circle cx={moonX} cy="176" r="142" fill="#E2E8F0" opacity="0.06" />
          <circle cx={moonX} cy="176" r="88" fill="#FEF3C7" opacity="0.12" />
          <circle cx={moonX} cy="176" r="46" fill="#FAF5E4" opacity="0.82" />
          <circle cx={moonX + 14} cy="168" r="10" fill="#CBD5E1" opacity="0.32" />
        </g>
      ) : null}

      {warmGlow > 0 ? (
        <circle cx="960" cy="540" r={420 + warmGlow * 360} fill="#F59E0B" opacity={warmGlow * 0.16} />
      ) : null}

      {/* Árboles de fondo (lejanos) */}
      {TREE_LAYOUT.filter((tr) => tr.depth === 1).map((tr, i) => (
        <g key={`far-${i}`} opacity="0.52">
          <path
            d={`M ${tr.x} 860 Q ${tr.x + tr.lean} 480, ${tr.x + 6} -20 L ${tr.x + tr.w} -20 Q ${tr.x + tr.w + tr.lean * 0.6} 480, ${tr.x + tr.w + 14} 860 Z`}
            fill="#070B12"
          />
          <path
            d={`M ${tr.x + 12} ${260 + (i % 3) * 50} L ${tr.x - 90} ${180 + (i % 2) * 40}`}
            stroke="#070B12"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <path
            d={`M ${tr.x + tr.w - 8} ${330 + (i % 2) * 45} L ${tr.x + tr.w + 85} ${240 + (i % 3) * 35}`}
            stroke="#070B12"
            strokeWidth="10"
            strokeLinecap="round"
          />
        </g>
      ))}

      {/* Niebla media */}
      <ellipse cx={520 + mistDrift} cy="720" rx="680" ry="96" fill="#94A3B8" opacity={mistOpacity} />
      <ellipse cx={1420 - mistDrift} cy="740" rx="720" ry="104" fill="#94A3B8" opacity={mistOpacity * 0.85} />

      {/* Árboles cercanos */}
      {TREE_LAYOUT.filter((tr) => tr.depth === 0).map((tr, i) => (
        <g key={`near-${i}`} opacity="0.88">
          <path
            d={`M ${tr.x} 880 Q ${tr.x + tr.lean} 450, ${tr.x + 4} -30 L ${tr.x + tr.w} -30 Q ${tr.x + tr.w + tr.lean * 0.7} 450, ${tr.x + tr.w + 22} 880 Z`}
            fill="#05080E"
            stroke={INK}
            strokeWidth="3"
          />
          <path
            d={`M ${tr.x + 18} ${210 + (i % 2) * 70} L ${tr.x - 110} ${120 + (i % 3) * 40}`}
            stroke="#05080E"
            strokeWidth="16"
            strokeLinecap="round"
          />
        </g>
      ))}

      {/* Suelo del bosque */}
      <rect x="-40" y="810" width="2000" height="310" fill={ground} stroke={INK} strokeWidth="3.5" />
      <path d="M -40 822 Q 480 802, 960 826 T 1960 818" fill="none" stroke="#1E293B" strokeWidth="4" opacity="0.6" />
      {/* Maleza y piedras */}
      {[180, 560, 1080, 1520].map((bx, i) => (
        <path
          key={i}
          d={`M ${bx} 820 Q ${bx + 20} 790, ${bx + 44} 820 Q ${bx + 62} 796, ${bx + 84} 820 Z`}
          fill="#06090F"
        />
      ))}
    </g>
  );
};

export const DarkForestScene: React.FC<DarkForestSceneProps> = ({
  sceneId,
  cameraShot = 'medium',
  beatPhase = 'mid',
  accentText,
  sfxTrigger,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const uid = useId().replace(/:/g, '');
  const t = Math.min(1, frame / Math.max(1, durationInFrames));

  const roughInkId = `df-scene-ink-${uid}`;
  const grainId = `df-scene-grain-${uid}`;

  const baseScale = cameraShot === 'closeup' ? 1.13 : cameraShot === 'wide' ? 1.0 : 1.06;
  const zoomDelta = beatPhase === 'climax' ? 0.06 : 0.04;
  let camX = beatPhase === 'start' ? -14 + t * 28 : beatPhase === 'climax' ? 12 - t * 24 : 0;
  let camY = (t - 0.5) * -8;

  const isTense =
    sceneId === 'df_branch_snap_freeze' ||
    sceneId === 'df_hunter_silhouette_mist' ||
    sceneId === 'df_paranoia_thoughts' ||
    sceneId === 'df_ch1_soft_boots_leaves' ||
    sceneId === 'df_ch2_chill_spine' ||
    sceneId === 'df_ch2_hood_eyes_macro' ||
    sceneId === 'df_ch2_heartbeat_chest';

  if ((sceneId === 'df_branch_snap_freeze' || sceneId === 'df_ch1_soft_boots_leaves') && frame >= 10 && frame <= 26) {
    const d = frame - 10;
    const dec = Math.exp(-d / 5);
    camX += Math.sin(d * 3.8) * 9 * dec;
    camY += Math.cos(d * 4.4) * 7 * dec;
  }

  const defaultSfx =
    sfxTrigger ||
    (sceneId === 'df_branch_snap_freeze' || sceneId === 'df_ch1_soft_boots_leaves'
      ? 'sfx/impact.wav'
      : sceneId === 'df_match_spark_closeup' ||
          sceneId === 'df_ch4_hands_pocket_match' ||
          sceneId === 'df_ch4_lantern_wick_door'
        ? 'sfx/pop.wav'
        : sceneId === 'df_lantern_lift_glow' ||
            sceneId === 'df_clara_distant_light' ||
            sceneId === 'df_ch5_distant_spark_pines' ||
            sceneId === 'df_ch5_hills_stream_lights'
          ? 'sfx/bell_phase.wav'
          : isTense
            ? 'sfx/tick.wav'
            : 'sfx/swoosh_soft.wav');

  const textFade = spring({
    frame: Math.max(0, frame - 5),
    fps,
    config: { damping: 18, stiffness: 120 },
  });

  const renderScene = () => {
    switch (sceneId) {
      case 'df_night_forest_entry': {
        const walkX = 480 + t * 380;
        return (
          <g>
            <DarkForestBackdrop frame={frame} moonX={1520} mistOpacity={0.18} />
            <DarkForestCharacter
              role="elias"
              x={walkX}
              y={882}
              scale={1.48}
              facing={1}
              expression="cautious"
              frame={frame}
              lean={5}
              holdLantern
              lanternLit={false}
              rightArm={{ shoulder: -14, elbow: -16 }}
              walkPhase={frame * 0.22}
            />
          </g>
        );
      }

      case 'df_branch_snap_freeze': {
        const snap = frame >= 10;
        const shock = snap ? Math.min(1, (frame - 10) / 14) : 0;
        return (
          <g>
            <DarkForestBackdrop frame={frame} skyTop="#060A12" skyMid="#0D1422" mistOpacity={0.22} />
            {/* Rama seca quebrándose en el suelo */}
            <g transform="translate(1160 854)">
              <path
                d={snap ? 'M -70 0 L -8 -16' : 'M -70 0 L 70 0'}
                stroke="#5C3A21"
                strokeWidth="12"
                strokeLinecap="round"
              />
              {snap ? (
                <path d="M 8 -14 L 74 4" stroke="#5C3A21" strokeWidth="12" strokeLinecap="round" />
              ) : null}
              {snap && shock < 1 ? (
                <g stroke="#FEF3C7" strokeWidth="5" strokeLinecap="round" opacity={1 - shock}>
                  <line x1="0" y1="-28" x2="0" y2={-62 - shock * 40} />
                  <line x1="-26" y1="-22" x2={-52 - shock * 30} y2={-48 - shock * 28} />
                  <line x1="26" y1="-22" x2={52 + shock * 30} y2={-48 - shock * 28} />
                </g>
              ) : null}
            </g>

            <DarkForestCharacter
              role="elias"
              x={760}
              y={888}
              scale={1.68}
              facing={1}
              expression="fear"
              frame={frame}
              lean={snap ? -6 : 4}
              headTilt={snap ? -5 : 4}
              lookX={0.8}
              holdLantern
              lanternLit={false}
              rightArm={{ shoulder: -22, elbow: -24 }}
            />
          </g>
        );
      }

      case 'df_elders_rule_silhouettes': {
        return (
          <g>
            <DarkForestBackdrop frame={frame} skyTop="#090D16" skyMid="#141E30" moonX={960} mistOpacity={0.2} />
            {/* Siluetas sombrías de los ancianos advirtiendo en círculo */}
            {[360, 620, 1300, 1560].map((ex, i) => (
              <g key={i} transform={`translate(${ex} 878) scale(${i < 2 ? 1.35 : -1.35} 1.35)`} opacity="0.82">
                <path d="M -46 0 L -36 -170 C -26 -210, 26 -210, 36 -170 L 48 0 Z" fill="#070A10" stroke={INK} strokeWidth="4" />
                <circle cx="0" cy="-214" r="34" fill="#070A10" stroke={INK} strokeWidth="4" />
                <circle cx="10" cy="-218" r="5" fill="#FDE68A" opacity="0.72" />
              </g>
            ))}
            {/* Elías pequeño en el centro escuchando la regla */}
            <DarkForestCharacter
              role="elias"
              x={960}
              y={892}
              scale={1.36}
              facing={1}
              expression="cautious"
              frame={frame}
              holdLantern
              lanternLit={false}
              rightArm={{ shoulder: -10, elbow: -18 }}
            />
          </g>
        );
      }

      case 'df_hiding_behind_trunk': {
        const owlX = 1800 - t * 1400;
        const owlY = 190 + Math.sin(frame * 0.25) * 18;
        return (
          <g>
            <DarkForestBackdrop frame={frame} moonX={1480} mistOpacity={0.22} />
            {/* Búho cruzando el cielo nocturno */}
            <g transform={`translate(${owlX.toFixed(1)} ${owlY.toFixed(1)})`} opacity="0.72">
              <path
                d={`M -42 ${Math.sin(frame * 0.35) * 14} Q -18 -18, 0 0 Q 18 -18, 42 ${Math.sin(frame * 0.35) * 14}`}
                fill="none"
                stroke="#070A10"
                strokeWidth="8"
                strokeLinecap="round"
              />
            </g>

            {/* Elías escondido asomando desde detrás de un tronco enorme */}
            <DarkForestCharacter
              role="elias"
              x={746}
              y={892}
              scale={1.62}
              facing={1}
              expression="fear"
              frame={frame}
              lean={8}
              lookX={0.85}
              holdLantern
              lanternLit={false}
              rightArm={{ shoulder: -12, elbow: -22 }}
            />

            {/* Tronco gigante retorcido en primer plano cubriendo la izquierda */}
            <path
              d="M 480 1080 Q 520 560, 500 -40 L 705 -40 Q 735 560, 725 1080 Z"
              fill="#141822"
              stroke={INK}
              strokeWidth="5"
            />
            <path d="M 520 1080 Q 550 560, 535 -40 L 590 -40 L 595 1080 Z" fill="#0B0E14" />
            <path d="M 650 220 Q 670 460, 645 720" fill="none" stroke={INK} strokeWidth="4" opacity="0.6" />
          </g>
        );
      }

      case 'df_parallel_footsteps': {
        const shift = (t * 280) % 280;
        return (
          <g>
            <DarkForestBackdrop frame={frame} mistOpacity={0.28} showMoon={false} />
            {/* Plano bajo cinematográfico de dos pares de pasos en paralelo */}
            <DarkForestCharacter
              role="elias"
              x={560 + shift * 0.6}
              y={900}
              scale={1.72}
              facing={1}
              expression="cautious"
              frame={frame}
              holdLantern
              lanternLit={false}
              walkPhase={frame * 0.18}
            />
            <g opacity="0.72">
              <DarkForestCharacter
                role="hunter"
                x={1240 + shift * 0.55}
                y={852}
                scale={1.36}
                facing={1}
                expression="suspicious"
                hooded
                holdStaff
                frame={frame}
                walkPhase={frame * 0.18 + 0.5}
              />
            </g>
            {/* Capa de niebla frontal baja */}
            <ellipse cx={960 - shift} cy="920" rx="920" ry="88" fill="#94A3B8" opacity="0.18" />
          </g>
        );
      }

      case 'df_hunter_silhouette_mist': {
        return (
          <g>
            <DarkForestBackdrop frame={frame} skyTop="#05080F" skyMid="#0E1525" moonX={960} mistOpacity={0.3} />
            {/* El Cazador encapuchado emergiendo entre la niebla con bastón y ojos brillantes */}
            <DarkForestCharacter
              role="hunter"
              x={1160}
              y={888}
              scale={1.78}
              facing={-1}
              expression="suspicious"
              hooded
              holdStaff
              frame={frame}
              lean={6}
              lookX={0.6}
            />
            {/* Elías al frente a la izquierda en silueta tensa */}
            <DarkForestCharacter
              role="elias"
              x={460}
              y={920}
              scale={1.45}
              facing={1}
              expression="fear"
              frame={frame}
              holdLantern
              lanternLit={false}
              rightArm={{ shoulder: -18, elbow: -18 }}
            />
            <ellipse cx={960 + Math.sin(frame * 0.04) * 45} cy="870" rx="820" ry="74" fill="#CBD5E1" opacity="0.15" />
          </g>
        );
      }

      case 'df_paranoia_thoughts': {
        const thoughts = [
          { x: 460, y: 270, text: '¿Por qué lleva capucha?' },
          { x: 1440, y: 250, text: '¿Me está siguiendo?' },
          { x: 430, y: 470, text: '¿Y ese bastón?' },
          { x: 1460, y: 460, text: 'No bajes la guardia...' },
        ];
        return (
          <g>
            <DarkForestBackdrop frame={frame} skyTop="#05070C" skyMid="#0B101C" showMoon={false} mistOpacity={0.22} />
            {/* Ramas sombrías cerrándose desde las esquinas */}
            <path d="M -20 120 Q 260 200, 440 310" stroke="#030508" strokeWidth="26" strokeLinecap="round" fill="none" />
            <path d="M 1940 140 Q 1640 220, 1460 320" stroke="#030508" strokeWidth="26" strokeLinecap="round" fill="none" />

            {/* Primer plano grande de Elías con ojos R&M temblando */}
            <DarkForestCharacter
              role="elias"
              x={960}
              y={1090}
              scale={2.45}
              facing={1}
              expression="fear"
              frame={frame}
              headTilt={Math.sin(frame * 0.25) * 3}
              lookX={Math.sin(frame * 0.14) * 0.7}
              noFloorShadow
            />

            {/* Pensamientos intrusivos flotando en la oscuridad */}
            {thoughts.map((th, i) => {
              const p = spring({ frame: Math.max(0, frame - i * 9), fps, config: { damping: 16, stiffness: 150 } });
              return (
                <g key={i} transform={`translate(${th.x} ${(th.y + Math.sin(frame * 0.1 + i) * 8).toFixed(1)})`} opacity={p * 0.92}>
                  <text
                    x="0"
                    y="0"
                    textAnchor="middle"
                    fontFamily={FONTS.handwritten}
                    fontSize="44"
                    fontWeight="700"
                    fill="#FDE68A"
                  >
                    {th.text}
                  </text>
                </g>
              );
            })}
          </g>
        );
      }

      case 'df_armor_wall_metaphor': {
        const wallGrow = spring({ frame: Math.max(0, frame - 4), fps, config: { damping: 16, stiffness: 110 } });
        return (
          <g>
            <DarkForestBackdrop frame={frame} skyTop="#090D16" skyMid="#121927" showMoon={false} mistOpacity={0.14} />
            {/* Luz cálida dorada intentando entrar desde la derecha pero bloqueada por el muro */}
            <polygon points="1920,100 1920,920 1180,920 1180,260" fill="#FBBF24" opacity="0.22" />

            {/* Elías encogido dentro de su fortaleza/muro de armadura */}
            <DarkForestCharacter
              role="elias"
              x={780}
              y={888}
              scale={1.55}
              facing={1}
              expression="vulnerable"
              frame={frame}
              lean={6}
              holdLantern
              lanternLit={false}
              rightArm={{ shoulder: -10, elbow: -16 }}
            />

            {/* Muro / escudo oscuro de piedra y hierro bloqueando tanto el frío como el calor */}
            <g transform={`translate(1090 ${(890 - wallGrow * 520).toFixed(1)})`}>
              <rect x="0" y="0" width="94" height="530" rx="8" fill="#1E293B" stroke={INK} strokeWidth="5" />
              <rect x="0" y="0" width="32" height="530" fill="#0F172A" />
              {[80, 190, 300, 410].map((ry, i) => (
                <g key={i}>
                  <line x1="0" y1={ry} x2="94" y2={ry} stroke={INK} strokeWidth="4" />
                  <circle cx="48" cy={ry - 36} r="7" fill="#475569" stroke={INK} strokeWidth="2.5" />
                </g>
              ))}
            </g>
          </g>
        );
      }

      case 'df_hunter_still_observation': {
        return (
          <g>
            <DarkForestBackdrop frame={frame} moonX={1120} mistOpacity={0.22} />
            {/* El Cazador quieto, encogido, sin atacar — también tiene miedo */}
            <DarkForestCharacter
              role="hunter"
              x={1060}
              y={886}
              scale={1.72}
              facing={-1}
              expression="vulnerable"
              hooded
              holdStaff
              frame={frame}
              lean={10}
              headTilt={8}
            />
          </g>
        );
      }

      case 'df_match_spark_closeup': {
        const lit = frame >= 16;
        const flare = lit ? spring({ frame: frame - 16, fps, config: { damping: 10, stiffness: 200 } }) : 0;
        const flicker = 1 + Math.sin(frame * 0.45) * 0.1;
        return (
          <g>
            <rect x="-40" y="-40" width="2000" height="1160" fill="#06080D" />
            {lit ? (
              <g>
                <circle cx="960" cy="490" r={(420 * flare * flicker).toFixed(1)} fill="#F59E0B" opacity="0.16" />
                <circle cx="960" cy="490" r={(230 * flare * flicker).toFixed(1)} fill="#FBBF24" opacity="0.24" />
                <circle cx="960" cy="490" r={(110 * flare * flicker).toFixed(1)} fill="#FEF08A" opacity="0.35" />
              </g>
            ) : null}

            {/* Mano en primer plano sosteniendo el fósforo */}
            <g transform="translate(960 540)">
              {/* Palito del fósforo */}
              <path
                d="M -220 140 L 0 -30"
                stroke="#D6B588"
                strokeWidth="22"
                strokeLinecap="round"
              />
              <path d="M -220 140 L 0 -30" stroke={INK} strokeWidth="4" strokeLinecap="round" />
              {/* Cabeza del fósforo */}
              <ellipse cx="4" cy="-34" rx="22" ry="16" fill="#991B1B" stroke={INK} strokeWidth="4" transform="rotate(-38 4 -34)" />
              {/* Llama viva */}
              {lit ? (
                <g transform={`translate(6 -56) scale(${(flare * flicker * 1.45).toFixed(2)})`}>
                  <path d="M 0 -92 C 36 -38, 38 6, 0 24 C -38 6, -36 -38, 0 -92 Z" fill="#F97316" stroke={INK} strokeWidth="3.5" />
                  <path d="M 0 -58 C 20 -22, 22 4, 0 16 C -22 4, -20 -22, 0 -58 Z" fill="#FEF08A" />
                </g>
              ) : null}
              {/* Chispas saltando al encender */}
              {lit && frame < 34
                ? Array.from({ length: 8 }, (_, i) => {
                    const df = frame - 16;
                    const a = (i * Math.PI * 2) / 8;
                    const dist = 40 + df * 16;
                    return (
                      <circle
                        key={i}
                        cx={Math.cos(a) * dist}
                        cy={-44 + Math.sin(a) * dist}
                        r={5}
                        fill="#FEF08A"
                        opacity={Math.max(0, 1 - df / 18)}
                      />
                    );
                  })
                : null}
            </g>
          </g>
        );
      }

      case 'df_lantern_lift_glow': {
        const lift = spring({ frame: Math.max(0, frame - 6), fps, config: { damping: 14, stiffness: 120 } });
        const shoulderDeg = -28 - lift * 64;
        return (
          <g>
            <DarkForestBackdrop frame={frame} moonX={1520} mistOpacity={0.14} warmGlow={lift} />
            {/* Halo expansivo de luz cálida empujando la oscuridad */}
            <circle cx={960 + 115} cy={610 - lift * 90} r={140 + lift * 420} fill="#F59E0B" opacity={0.12 * lift} />
            <circle cx={960 + 115} cy={610 - lift * 90} r={90 + lift * 220} fill="#FEF08A" opacity={0.18 * lift} />

            <DarkForestCharacter
              role="elias"
              x={840}
              y={888}
              scale={1.64}
              facing={1}
              expression="wonder"
              frame={frame}
              holdLantern
              lanternLit={true}
              rightArm={{ shoulder: shoulderDeg, elbow: -24 }}
            />
          </g>
        );
      }

      case 'df_hunter_hood_reveal': {
        const revealed = frame >= 24;
        return (
          <g>
            <DarkForestBackdrop frame={frame} skyTop="#0D1422" skyMid="#1A2438" mistOpacity={0.14} warmGlow={0.85} />
            {/* Luz cálida desde el farol de Elías a la izquierda iluminando al Cazador */}
            <DarkForestCharacter
              role="elias"
              x={640}
              y={888}
              scale={1.54}
              facing={1}
              expression="wonder"
              frame={frame}
              holdLantern
              lanternLit={true}
              rightArm={{ shoulder: -76, elbow: -24 }}
            />
            <DarkForestCharacter
              role="hunter"
              x={1240 - t * 90}
              y={888}
              scale={1.56}
              facing={-1}
              expression={revealed ? 'vulnerable' : 'suspicious'}
              hooded={!revealed}
              holdStaff
              frame={frame}
              lean={revealed ? 0 : 6}
            />
          </g>
        );
      }

      case 'df_clara_distant_light': {
        const spark = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14, stiffness: 120 } });
        return (
          <g>
            <DarkForestBackdrop frame={frame} skyTop="#0A101D" skyMid="#141F33" moonX={380} mistOpacity={0.16} warmGlow={0.6 * spark} />
            {/* Pequeñas luces extra encendiéndose en las colinas lejanas */}
            {[
              { x: 340, y: 540, d: 18 },
              { x: 640, y: 490, d: 28 },
              { x: 1580, y: 520, d: 22 },
            ].map((pt, i) => {
              const p = spring({ frame: Math.max(0, frame - pt.d), fps, config: { damping: 15, stiffness: 140 } });
              return (
                <g key={i} opacity={p}>
                  <circle cx={pt.x} cy={pt.y} r={42 * p} fill="#F59E0B" opacity="0.22" />
                  <circle cx={pt.x} cy={pt.y} r={10 * p} fill="#FEF08A" />
                </g>
              );
            })}

            {/* Clara levantando su farol cálido desde el otro lado del claro */}
            <DarkForestCharacter
              role="clara"
              x={1180}
              y={884}
              scale={1.56}
              facing={-1}
              expression="smile"
              frame={frame}
              holdLantern
              lanternLit={true}
              rightArm={{ shoulder: -88 * spark - 14, elbow: -26 }}
            />
            <DarkForestCharacter
              role="elias"
              x={540}
              y={892}
              scale={1.38}
              facing={1}
              expression="smile"
              frame={frame}
              holdLantern
              lanternLit={true}
              rightArm={{ shoulder: -68, elbow: -24 }}
            />
          </g>
        );
      }

      case 'df_forest_dawn_together': {
        const walkShift = t * 220;
        return (
          <g>
            {/* Amanecer cálido disipando la niebla del bosque */}
            <rect x="-40" y="-40" width="2000" height="440" fill="#FDE68A" />
            <rect x="-40" y="240" width="2000" height="340" fill="#FDBA74" />
            <rect x="-40" y="480" width="2000" height="360" fill="#9A5B40" />
            <circle cx="1460" cy="480" r="240" fill="#FEF9C3" opacity="0.32" />
            <circle cx="1460" cy="480" r="154" fill="#FEF08A" stroke={INK} strokeWidth="3.5" />

            {/* Árboles en contraluz cálido */}
            {[110, 420, 1520, 1780].map((tx, i) => (
              <rect key={i} x={tx} y="-20" width={64 + (i % 2) * 18} height="860" fill="#2A1F1E" opacity="0.72" />
            ))}
            <rect x="-40" y="810" width="2000" height="310" fill="#261C1A" stroke={INK} strokeWidth="3.5" />

            {/* Los 3 personajes caminando tranquilos juntos hacia el amanecer */}
            <DarkForestCharacter
              role="hunter"
              x={520 + walkShift}
              y={882}
              scale={1.38}
              facing={1}
              expression="calm"
              hooded={false}
              holdStaff
              frame={frame}
              walkPhase={frame * 0.18 + 1.2}
            />
            <DarkForestCharacter
              role="elias"
              x={780 + walkShift}
              y={892}
              scale={1.42}
              facing={1}
              expression="smile"
              holdLantern
              lanternLit={true}
              rightArm={{ shoulder: -22, elbow: -18 }}
              frame={frame}
              walkPhase={frame * 0.18}
            />
            <DarkForestCharacter
              role="clara"
              x={1040 + walkShift}
              y={884}
              scale={1.38}
              facing={1}
              expression="smile"
              holdLantern
              lanternLit={true}
              rightArm={{ shoulder: -20, elbow: -18 }}
              frame={frame}
              walkPhase={frame * 0.18 + 2.4}
            />
          </g>
        );
      }

      default:
        return renderDarkForestExtraScene(sceneId as DarkForestExtraSceneId, frame, fps, t);
    }
  };

  return (
    <AbsoluteFill style={{ backgroundColor: '#080C14', overflow: 'hidden' }}>
      <Audio src={staticFile(defaultSfx)} volume={0.34} />

      <AbsoluteFill
        style={{
          transform: `translate(${camX.toFixed(2)}px, ${camY.toFixed(2)}px) scale(${(baseScale + t * zoomDelta).toFixed(4)})`,
          transformOrigin: 'center center',
        }}
      >
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ display: 'block' }}>
          <defs>
            {/* Bordes granulados de tinta orgánica tétrica (8 fps) */}
            <filter id={roughInkId} x="-5%" y="-5%" width="110%" height="110%">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.058"
                numOctaves="3"
                seed={Math.floor(frame / 4)}
                result="roughNoise"
              />
              <feDisplacementMap
                in="SourceGraphic"
                in2="roughNoise"
                scale="2.8"
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>
            <filter id={grainId}>
              <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" stitchTiles="stitch" />
              <feColorMatrix type="saturate" values="0" />
            </filter>
          </defs>

          <g filter={`url(#${roughInkId})`}>{renderScene()}</g>

          {/* Motas / luciérnagas sutiles flotando en el bosque */}
          <g>
            {FIREFLY_SEEDS.map((d, i) => {
              const dx = (d.x * 19.2 + Math.sin(frame * 0.03 + d.phase) * 32) % 1920;
              const dy = (((d.y * 10.8 - frame * d.spd * 1.1) % 920) + 920) % 920;
              const op = 0.22 + 0.38 * (0.5 + 0.5 * Math.sin(frame * 0.09 + d.phase));
              return (
                <circle
                  key={i}
                  cx={dx}
                  cy={dy}
                  r={d.r}
                  fill={sceneId === 'df_forest_dawn_together' || sceneId === 'df_clara_distant_light' ? '#FEF08A' : '#CBD5E1'}
                  opacity={op}
                />
              );
            })}
          </g>

          {/* Grano cinematográfico sutil */}
          <rect x="0" y="0" width="1920" height="1080" filter={`url(#${grainId})`} opacity="0.06" />
        </svg>
      </AbsoluteFill>

      {/* Viñeta oscura cinematográfica */}
      <AbsoluteFill
        style={{
          pointerEvents: 'none',
          background:
            'radial-gradient(ellipse at center, rgba(0,0,0,0) 52%, rgba(5, 7, 12, 0.56) 100%)',
        }}
      />

      {/* Acento editorial limpio en Fraunces serif */}
      {accentText ? (
        <AbsoluteFill
          style={{
            justifyContent: 'flex-end',
            padding: '0 88px 54px',
            background: 'linear-gradient(180deg, rgba(0,0,0,0) 68%, rgba(5,7,12,0.78) 100%)',
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              fontFamily: FONTS.serifDisplay,
              fontSize: 54,
              fontWeight: 700,
              color: '#FAF6EE',
              letterSpacing: '-0.02em',
              textShadow: '0 4px 16px rgba(0,0,0,0.85)',
              opacity: textFade,
              transform: `translateY(${(1 - textFade) * 14}px)`,
            }}
          >
            {accentText}
          </div>
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};
