import React from 'react';
import { spring } from 'remotion';
import { FONTS } from '../fonts';
import { DarkForestCharacter, DarkForestLantern } from './DarkForestCharacters';

export type DarkForestExtraSceneId =
  // Prólogo (7 nuevas)
  | 'df_pro_dark_hands'
  | 'df_pro_pocket_lantern'
  | 'df_pro_someone_there'
  | 'df_pro_two_choices'
  | 'df_pro_hold_breath'
  | 'df_pro_crowd_alone'
  | 'df_pro_title_moon'
  // Cap I (8 nuevas)
  | 'df_ch1_light_exposes'
  | 'df_ch1_voice_echo'
  | 'df_ch1_coat_buckle'
  | 'df_ch1_hip_lantern'
  | 'df_ch1_soft_boots_leaves'
  | 'df_ch1_wind_owl_canopy'
  | 'df_ch1_long_night_fog'
  | 'df_ch1_alert_senses'
  // Cap II (8 nuevas)
  | 'df_ch2_chill_spine'
  | 'df_ch2_boots_staff_detail'
  | 'df_ch2_fallen_tree_stop'
  | 'df_ch2_staff_closeup'
  | 'df_ch2_hood_eyes_macro'
  | 'df_ch2_heartbeat_chest'
  | 'df_ch2_grip_unlit_lantern'
  | 'df_ch2_retreat_bushes'
  // Cap III (9 nuevas)
  | 'df_ch3_modern_dialogue_bar'
  | 'df_ch3_unsaid_words'
  | 'df_ch3_irony_mask'
  | 'df_ch3_distance_bridge'
  | 'df_ch3_survival_shield'
  | 'df_ch3_empty_dawn_ghost'
  | 'df_ch3_slow_loss_shadow'
  | 'df_ch3_cold_trembling_hands'
  | 'df_ch3_hunter_hunched_fear'
  // Cap IV (8 nuevas)
  | 'df_ch4_question_mirror'
  | 'df_ch4_vertigo_pines'
  | 'df_ch4_deep_breath'
  | 'df_ch4_hands_pocket_match'
  | 'df_ch4_lantern_wick_door'
  | 'df_ch4_three_eternal_secs'
  | 'df_ch4_shadow_steps_forward'
  | 'df_ch4_staff_gently_touches'
  // Cap IV-V & Epílogo (6 nuevas)
  | 'df_ch4_hunter_three_days'
  | 'df_ch5_exhale_relief'
  | 'df_ch5_distant_spark_pines'
  | 'df_ch5_hills_stream_lights'
  | 'df_ch5_ordinary_travelers'
  | 'df_epi_prudence_vs_fortress'
  | 'df_epi_unspoken_call'
  | 'df_epi_small_lantern_night'
  | 'df_epi_horizon_peace';

const INK = '#0D0E12';

const MiniForestBg: React.FC<{
  frame: number;
  skyTop?: string;
  skyMid?: string;
  ground?: string;
  moonX?: number;
  showMoon?: boolean;
  warmGlow?: number;
  mist?: number;
}> = ({
  frame,
  skyTop = '#070B14',
  skyMid = '#10192A',
  ground = '#0A0F18',
  moonX = 1480,
  showMoon = true,
  warmGlow = 0,
  mist = 0.18,
}) => {
  const drift = Math.sin(frame * 0.022) * 36;
  return (
    <g>
      <rect x="-40" y="-40" width="2000" height="620" fill={skyTop} />
      <rect x="-40" y="340" width="2000" height="520" fill={skyMid} />
      {showMoon ? (
        <g>
          <circle cx={moonX} cy="176" r="134" fill="#E2E8F0" opacity="0.06" />
          <circle cx={moonX} cy="176" r="46" fill="#FAF5E4" opacity="0.8" />
        </g>
      ) : null}
      {warmGlow > 0 ? (
        <circle cx="960" cy="540" r={380 + warmGlow * 380} fill="#F59E0B" opacity={warmGlow * 0.18} />
      ) : null}
      {[80, 320, 620, 940, 1280, 1580, 1820].map((tx, i) => (
        <path
          key={i}
          d={`M ${tx} 870 Q ${tx + (i % 2 ? 14 : -14)} 450, ${tx + 6} -30 L ${tx + 54 + (i % 3) * 18} -30 Q ${tx + 60} 450, ${tx + 72} 870 Z`}
          fill="#05080E"
          opacity={i % 2 === 0 ? 0.86 : 0.48}
        />
      ))}
      <ellipse cx={540 + drift} cy="750" rx="680" ry="94" fill="#94A3B8" opacity={mist} />
      <ellipse cx={1420 - drift} cy="760" rx="700" ry="98" fill="#94A3B8" opacity={mist * 0.85} />
      <rect x="-40" y="812" width="2000" height="310" fill={ground} stroke={INK} strokeWidth="3.5" />
    </g>
  );
};

export const renderDarkForestExtraScene = (
  sceneId: DarkForestExtraSceneId,
  frame: number,
  fps: number,
  t: number
): React.ReactNode => {
  const pulse = Math.sin(frame * 0.24);
  const pop = spring({ frame: Math.max(0, frame - 4), fps, config: { damping: 14, stiffness: 140 } });

  switch (sceneId) {
    // ==================== PRÓLOGO ====================
    case 'df_pro_dark_hands': {
      // Mano extendida tanteando en la oscuridad casi total ("no alcanzas a ver ni tu propia mano")
      return (
        <g>
          <rect x="-40" y="-40" width="2000" height="1160" fill="#04060B" />
          <circle cx="960" cy="540" r="340" fill="#1E293B" opacity="0.16" />
          <g transform={`translate(${(910 + Math.sin(frame * 0.08) * 18).toFixed(1)} ${(560 + Math.cos(frame * 0.06) * 14).toFixed(1)}) rotate(${(-8 + Math.sin(frame * 0.07) * 5).toFixed(1)})`}>
            {/* Manga abrigo musgo */}
            <path d="M -520 140 L -80 30 L -60 110 L -500 240 Z" fill="#172A29" stroke={INK} strokeWidth="5" />
            {/* Palma abierta y 5 dedos tanteando */}
            <path
              d="M -78 24 C -40 -26, 20 -44, 52 -36 C 68 -118, 96 -122, 92 -34 C 122 -114, 152 -106, 134 -18 C 166 -78, 192 -66, 162 10 C 194 -22, 214 -4, 172 48 C 138 96, 62 126, -60 108 Z"
              fill="#B9967B"
              fillOpacity="0.48"
              stroke="#64748B"
              strokeWidth="4.2"
              strokeLinejoin="round"
            />
          </g>
        </g>
      );
    }

    case 'df_pro_pocket_lantern': {
      // Primer plano detalle del abrigo verde musgo: farol apagado + fósforo seco
      return (
        <g>
          <MiniForestBg frame={frame} showMoon={false} mist={0.1} />
          <rect x="460" y="120" width="1000" height="840" rx="28" fill="#1C3533" stroke={INK} strokeWidth="6" />
          <rect x="460" y="120" width="240" height="840" fill="#132524" opacity="0.85" />
          {/* Bolsillo cosido */}
          <path d="M 640 460 L 1280 460 L 1240 820 L 680 820 Z" fill="#234240" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
          <line x1="665" y1="490" x2="1255" y2="490" stroke="#94A3B8" strokeWidth="3" strokeDasharray="12 10" opacity="0.5" />
          {/* Farol apagado asomando */}
          <g transform={`translate(840 ${(350 + Math.sin(frame * 0.08) * 6).toFixed(1)}) rotate(-6)`}>
            <DarkForestLantern lit={false} frame={frame} scale={2.45} />
          </g>
          {/* Fósforo seco junto al bolsillo */}
          <g transform={`translate(1110 ${(395 - Math.sin(frame * 0.08) * 5).toFixed(1)}) rotate(18)`}>
            <rect x="-12" y="-120" width="24" height="230" rx="8" fill="#D6B588" stroke={INK} strokeWidth="4.5" />
            <ellipse cx="0" cy="-126" rx="20" ry="28" fill="#991B1B" stroke={INK} strokeWidth="4.5" />
          </g>
        </g>
      );
    }

    case 'df_pro_someone_there': {
      // Bosque lejano con dos pequeños ojos pálidos apareciendo entre los troncos
      return (
        <g>
          <MiniForestBg frame={frame} skyTop="#04070E" skyMid="#0B1220" moonX={960} mist={0.26} />
          <g transform="translate(1060 660)" opacity={Math.min(1, pop)}>
            <path d="M -48 160 L -36 -50 C -24 -95, 24 -95, 36 -50 L 52 160 Z" fill="#05070B" stroke={INK} strokeWidth="4" />
            <circle cx="-12" cy="-42" r="7" fill="#FEF3C7" opacity={0.75 + pulse * 0.2} />
            <circle cx="14" cy="-42" r="7" fill="#FEF3C7" opacity={0.75 + pulse * 0.2} />
          </g>
        </g>
      );
    }

    case 'df_pro_two_choices': {
      // Contraste simbólico: a la izq Elías alzando luz, a la der silueta congelada en sombras
      return (
        <g>
          <MiniForestBg frame={frame} showMoon={false} warmGlow={0.35} />
          <line x1="960" y1="80" x2="960" y2="920" stroke="#94A3B8" strokeWidth="3" strokeDasharray="14 14" opacity="0.45" />
          <DarkForestCharacter role="elias" x={520} y={886} scale={1.55} facing={1} expression="wonder" holdLantern lanternLit rightArm={{ shoulder: -78, elbow: -24 }} frame={frame} />
          <g opacity="0.62">
            <DarkForestCharacter role="elias" x={1400} y={886} scale={1.55} facing={-1} expression="fear" holdLantern lanternLit={false} rightArm={{ shoulder: -10, elbow: -18 }} frame={frame} />
          </g>
        </g>
      );
    }

    case 'df_pro_hold_breath': {
      // Primerísimo plano de Elías conteniendo la respiración con pequeña nube de vaho
      const vapor = (frame % 75) / 75;
      return (
        <g>
          <MiniForestBg frame={frame} skyTop="#04070D" skyMid="#0B111E" showMoon={false} mist={0.2} />
          <DarkForestCharacter role="elias" x={860} y={1140} scale={2.85} facing={1} expression="fear" frame={frame} lookX={0.8} noFloorShadow />
          <ellipse cx={1080 + vapor * 120} cy={610 - vapor * 40} rx={24 + vapor * 48} ry={14 + vapor * 24} fill="#CBD5E1" opacity={Math.max(0, 0.35 * (1 - vapor))} />
        </g>
      );
    }

    case 'df_pro_crowd_alone': {
      // Muchas personas juntas en la niebla pero cada una con su propio farol apagado mirando aparte
      return (
        <g>
          <MiniForestBg frame={frame} skyTop="#080D18" skyMid="#121B2E" moonX={960} mist={0.24} />
          {[320, 620, 960, 1290, 1600].map((px, i) => (
            <g key={i} opacity={i === 2 ? 1 : 0.62}>
              <DarkForestCharacter
                role={i % 3 === 1 ? 'clara' : i % 3 === 2 ? 'hunter' : 'elias'}
                x={px}
                y={878 + (i % 2) * 14}
                scale={i === 2 ? 1.38 : 1.18}
                facing={i % 2 === 0 ? 1 : -1}
                expression="vulnerable"
                hooded={false}
                holdLantern={i !== 1}
                lanternLit={false}
                frame={frame}
                blinkOffset={i * 23}
              />
            </g>
          ))}
        </g>
      );
    }

    case 'df_pro_title_moon': {
      // Gran plano general cinematográfico de la luna iluminando el sendero del bosque
      return (
        <g>
          <MiniForestBg frame={frame} skyTop="#050811" skyMid="#0F182A" moonX={960} mist={0.28} />
          <polygon points="880,220 1040,220 1420,900 500,900" fill="#FEF3C7" opacity="0.09" />
          <DarkForestCharacter role="elias" x={960} y={890} scale={1.12} facing={1} expression="cautious" holdLantern lanternLit={false} frame={frame} />
        </g>
      );
    }

    // ==================== CAPÍTULO I ====================
    case 'df_ch1_light_exposes': {
      // Metáfora: una luz encendida en el centro rodeada de 6 pares de ojos ocultos mirando desde la sombra
      return (
        <g>
          <MiniForestBg frame={frame} skyTop="#04070D" skyMid="#0B111E" showMoon={false} warmGlow={0.45} />
          <DarkForestCharacter role="elias" x={960} y={892} scale={1.34} facing={1} expression="fear" holdLantern lanternLit rightArm={{ shoulder: -76, elbow: -24 }} frame={frame} />
          {[220, 440, 660, 1260, 1480, 1700].map((ex, i) => (
            <g key={i} transform={`translate(${ex} ${620 + (i % 2) * 55})`}>
              <circle cx="-11" cy="0" r="7" fill="#FDE68A" opacity="0.82" />
              <circle cx="11" cy="0" r="7" fill="#FDE68A" opacity="0.82" />
            </g>
          ))}
        </g>
      );
    }

    case 'df_ch1_voice_echo': {
      // Ondas concéntricas de sonido expandiéndose desde Elías entre los pinos
      return (
        <g>
          <MiniForestBg frame={frame} moonX={1540} mist={0.2} />
          {[0, 1, 2].map((r) => {
            const p = ((frame * 0.025 + r * 0.33) % 1);
            return (
              <circle
                key={r}
                cx="820"
                cy="580"
                r={70 + p * 540}
                fill="none"
                stroke="#FDE68A"
                strokeWidth={5 * (1 - p)}
                opacity={(1 - p) * 0.55}
              />
            );
          })}
          <DarkForestCharacter role="elias" x={780} y={890} scale={1.52} facing={1} expression="wonder" holdLantern lanternLit={false} frame={frame} />
        </g>
      );
    }

    case 'df_ch1_coat_buckle': {
      // PEDIDO EXPLÍCITO CAP I: Plano detalle de Elías abrochando el abrigo hasta el cuello y ajustando la hebilla de la mochila
      const tighten = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14, stiffness: 120 } });
      return (
        <g>
          <MiniForestBg frame={frame} showMoon={false} mist={0.14} />
          {/* Primer plano del torso/cuello de Elías abrochando el abrigo y ajustando correa */}
          <DarkForestCharacter
            role="elias"
            x={820}
            y={1240}
            scale={2.75}
            facing={1}
            expression="cautious"
            frame={frame}
            leftArm={{ shoulder: -54 - tighten * 14, elbow: -76 }}
            rightArm={{ shoulder: -46 - tighten * 16, elbow: -82 }}
            noFloorShadow
          />
          {/* Zoom circular de detalle a la hebilla metálica ajustándose a la derecha */}
          <g transform={`translate(1390 480) scale(${(0.92 + tighten * 0.08).toFixed(3)})`}>
            <circle cx="0" cy="0" r="196" fill="#132224" stroke="#FDE68A" strokeWidth="5" />
            {/* Correa de cuero */}
            <rect x="-150" y="-32" width="300" height="64" rx="10" fill="#5B3720" stroke={INK} strokeWidth="5" />
            {/* Hebilla de latón cerrando */}
            <rect x={(-42 + tighten * 16).toFixed(1)} y="-48" width="84" height="96" rx="12" fill="none" stroke="#C99A3B" strokeWidth="14" />
            <line x1={(-8 + tighten * 16).toFixed(1)} y1="-44" x2={(-8 + tighten * 16).toFixed(1)} y2="44" stroke="#C99A3B" strokeWidth="8" />
          </g>
        </g>
      );
    }

    case 'df_ch1_hip_lantern': {
      // Plano detalle: farol de latón bien apagado sujeto junto a la cadera
      return (
        <g>
          <MiniForestBg frame={frame} showMoon={false} mist={0.15} />
          <DarkForestCharacter
            role="elias"
            x={860}
            y={940}
            scale={2.35}
            facing={1}
            expression="cautious"
            holdLantern
            lanternLit={false}
            rightArm={{ shoulder: -4, elbow: -10 }}
            frame={frame}
            noFloorShadow
          />
        </g>
      );
    }

    case 'df_ch1_soft_boots_leaves': {
      // PEDIDO EXPLÍCITO CAP I: Plano bajo de botas pisando hojas húmedas junto a un árbol caído + rama partiéndose
      const step = Math.sin(frame * 0.14);
      const snap = frame >= 24;
      return (
        <g>
          <rect x="-40" y="-40" width="2000" height="720" fill="#0B1320" />
          <rect x="-40" y="640" width="2000" height="480" fill="#090D14" stroke={INK} strokeWidth="4" />
          {/* Árbol caído cubierto de musgo al fondo */}
          <path d="M 140 660 L 1780 610 L 1790 735 L 150 770 Z" fill="#1F242C" stroke={INK} strokeWidth="6" />
          <path d="M 280 658 Q 520 626, 760 648 Q 1080 618, 1380 634" fill="none" stroke="#2D4F43" strokeWidth="18" strokeLinecap="round" opacity="0.8" />
          {/* Hojas húmedas en el suelo */}
          {[340, 560, 820, 1080, 1340, 1520].map((lx, i) => (
            <ellipse key={i} cx={lx} cy={835 + (i % 3) * 32} rx="42" ry="14" fill={i % 2 ? '#4A3628' : '#2C3D34'} stroke={INK} strokeWidth="3" transform={`rotate(${(i % 2 ? 12 : -14)} ${lx} ${835 + (i % 3) * 32})`} />
          ))}
          {/* Rama partiéndose */}
          <g transform="translate(1010 855)">
            <path d={snap ? 'M -130 0 L -14 -24' : 'M -130 0 L 130 0'} stroke="#6B4226" strokeWidth="16" strokeLinecap="round" />
            {snap ? <path d="M 14 -22 L 136 8" stroke="#6B4226" strokeWidth="16" strokeLinecap="round" /> : null}
          </g>
          {/* Botas grandes en plano bajo acercándose */}
          <g transform={`translate(${(640 + t * 240).toFixed(1)} ${(760 - Math.max(0, step) * 36).toFixed(1)})`}>
            <rect x="-42" y="-220" width="84" height="220" fill="#1A1D26" stroke={INK} strokeWidth="6" />
            <path d="M -52 0 L 58 0 L 66 24 C 102 36, 140 44, 148 80 L 148 104 L -60 104 Z" fill="#3B261C" stroke={INK} strokeWidth="6" strokeLinejoin="round" />
            <rect x="-60" y="84" width="208" height="22" rx="6" fill="#634737" stroke={INK} strokeWidth="4" />
          </g>
        </g>
      );
    }

    case 'df_ch1_wind_owl_canopy': {
      // PEDIDO EXPLÍCITO CAP I: Plano medio de ramas moviéndose con el viento + silueta de búho en la copa ante la luna
      const sway = Math.sin(frame * 0.1) * 14;
      const wing = Math.sin(frame * 0.3) * 26;
      const owlX = 1480 - t * 920;
      const owlY = 300 + Math.sin(frame * 0.16) * 24;
      return (
        <g>
          <rect x="-40" y="-40" width="2000" height="1160" fill="#060B15" />
          {/* Gran luna pálida detrás de las copas */}
          <circle cx="960" cy="380" r="240" fill="#FEF3C7" opacity="0.1" />
          <circle cx="960" cy="380" r="142" fill="#FAF5E4" opacity="0.86" />
          {/* Copas y ramas oscilando con el viento */}
          <g transform={`rotate(${(sway * 0.18).toFixed(2)} 180 1080)`}>
            <path d="M 80 1120 L 180 160 L 340 1120 Z" fill="#04070D" />
            <path d="M 190 420 Q 420 350, 620 400" stroke="#04070D" strokeWidth="26" strokeLinecap="round" fill="none" />
            <path d="M 220 260 Q 440 200, 660 250" stroke="#04070D" strokeWidth="18" strokeLinecap="round" fill="none" />
          </g>
          <g transform={`rotate(${(-sway * 0.16).toFixed(2)} 1740 1080)`}>
            <path d="M 1560 1120 L 1720 120 L 1880 1120 Z" fill="#04070D" />
            <path d="M 1710 380 Q 1480 310, 1260 370" stroke="#04070D" strokeWidth="24" strokeLinecap="round" fill="none" />
          </g>
          {/* Silueta detallada de búho cruzando el cielo lunar */}
          <g transform={`translate(${owlX.toFixed(1)} ${owlY.toFixed(1)})`}>
            <ellipse cx="0" cy="0" rx="34" ry="20" fill="#070B12" stroke={INK} strokeWidth="4" />
            <circle cx="-30" cy="-6" r="18" fill="#070B12" />
            <circle cx="-36" cy="-8" r="3.5" fill="#FDE68A" />
            <path d={`M -8 -6 Q -70 ${-70 + wing}, -148 ${-20 + wing * 1.4} Q -80 12, -8 8 Z`} fill="#070B12" stroke={INK} strokeWidth="3.5" />
            <path d={`M 8 -6 Q 70 ${-70 + wing}, 148 ${-20 + wing * 1.4} Q 80 12, 8 8 Z`} fill="#070B12" stroke={INK} strokeWidth="3.5" />
          </g>
        </g>
      );
    }

    case 'df_ch1_long_night_fog': {
      // Gran plano frío de niebla azul espesa descendiendo entre los pinos interminables
      return (
        <g>
          <MiniForestBg frame={frame} skyTop="#050914" skyMid="#0D1628" moonX={380} mist={0.34} />
          <DarkForestCharacter role="elias" x={620 + t * 180} y={892} scale={1.18} facing={1} expression="cautious" holdLantern lanternLit={false} walkPhase={frame * 0.16} frame={frame} />
          <ellipse cx={960 + Math.sin(frame * 0.03) * 80} cy="860" rx="960" ry="110" fill="#94A3B8" opacity="0.24" />
        </g>
      );
    }

    case 'df_ch1_alert_senses': {
      // Primer plano ojos alertas escaneando izquierda/derecha en la oscuridad
      return (
        <g>
          <MiniForestBg frame={frame} skyTop="#050810" skyMid="#0C1322" showMoon={false} mist={0.2} />
          <DarkForestCharacter role="elias" x={960} y={1140} scale={2.7} facing={1} expression="cautious" lookX={Math.sin(frame * 0.12) * 0.9} frame={frame} noFloorShadow />
        </g>
      );
    }

    // ==================== CAPÍTULO II ====================
    case 'df_ch2_chill_spine': {
      // Escalofrio: bufanda volando hacia atrás mientras Elías mira sobre su hombro
      return (
        <g>
          <MiniForestBg frame={frame} skyTop="#04070F" skyMid="#0B1324" moonX={1520} mist={0.24} />
          <DarkForestCharacter role="elias" x={860} y={910} scale={1.78} facing={-1} expression="fear" headTilt={-6} lookX={0.85} holdLantern lanternLit={false} frame={frame} />
        </g>
      );
    }

    case 'df_ch2_boots_staff_detail': {
      // PEDIDO EXPLÍCITO CAP II: Plano detalle de pasos paralelos en la niebla (solo botas y punta del bastón nudoso)
      const shift = t * 220;
      const stepL = Math.max(0, Math.sin(frame * 0.18)) * 34;
      const stepR = Math.max(0, Math.sin(frame * 0.18 + Math.PI)) * 34;
      return (
        <g>
          <rect x="-40" y="-40" width="2000" height="720" fill="#0A111E" />
          <rect x="-40" y="680" width="2000" height="440" fill="#080C13" stroke={INK} strokeWidth="4" />
          {/* Botas de Elías a la izquierda */}
          <g transform={`translate(${(430 + shift).toFixed(1)} ${(770 - stepL).toFixed(1)})`}>
            <rect x="-34" y="-210" width="68" height="210" fill="#1C1E26" stroke={INK} strokeWidth="5" />
            <path d="M -42 0 L 46 0 L 54 22 C 84 32, 114 38, 120 68 L 120 88 L -48 88 Z" fill="#3B261C" stroke={INK} strokeWidth="5" />
          </g>
          {/* Botas oscuras + PUNTA DEL BASTÓN NUDOSO del Cazador a la derecha */}
          <g transform={`translate(${(1120 + shift).toFixed(1)} ${(770 - stepR).toFixed(1)})`}>
            <rect x="-34" y="-210" width="68" height="210" fill="#13151E" stroke={INK} strokeWidth="5" />
            <path d="M -42 0 L 46 0 L 54 22 C 84 32, 114 38, 120 68 L 120 88 L -48 88 Z" fill="#241D19" stroke={INK} strokeWidth="5" />
          </g>
          {/* Punta del bastón de madera nudosa golpeando el suelo en paralelo */}
          <g transform={`translate(${(1340 + shift).toFixed(1)} ${(750 - stepL * 0.8).toFixed(1)})`}>
            <path d="M -12 -520 Q 8 -220, -4 0 L 18 110 L -14 110 L -26 0 Q -14 -220, -34 -520 Z" fill="#4E301B" stroke={INK} strokeWidth="5" />
            <ellipse cx="2" cy="112" rx="46" ry="12" fill="#04060A" opacity="0.7" />
          </g>
          {/* Niebla baja espesa cubriendo tobillos */}
          <ellipse cx={960 - shift * 0.5} cy="840" rx="1080" ry="110" fill="#94A3B8" opacity="0.22" />
        </g>
      );
    }

    case 'df_ch2_fallen_tree_stop': {
      // Elías deteniéndose cuidadosamente detrás de un tronco caído
      return (
        <g>
          <MiniForestBg frame={frame} moonX={1420} mist={0.22} />
          <DarkForestCharacter role="elias" x={760} y={874} scale={1.52} facing={1} expression="cautious" holdLantern lanternLit={false} frame={frame} />
          <path d="M 480 830 L 1460 800 L 1480 910 L 490 935 Z" fill="#1C2029" stroke={INK} strokeWidth="5" />
        </g>
      );
    }

    case 'df_ch2_staff_closeup': {
      // Primer plano dramático del bastón grueso de madera nudosa en mano enguantada/oscura
      return (
        <g>
          <MiniForestBg frame={frame} skyTop="#050810" skyMid="#0D1424" showMoon={false} mist={0.24} />
          <g transform={`translate(960 540) rotate(${(-6 + Math.sin(frame * 0.08) * 2).toFixed(2)})`}>
            <path d="M -28 -520 Q 16 -120, -14 260 Q -26 420, 4 560 L 56 560 Q 32 410, 42 260 Q 72 -120, 30 -520 Z" fill="#4E301B" stroke={INK} strokeWidth="6" />
            <path d="M 24 -260 L 118 -340" stroke="#4E301B" strokeWidth="26" strokeLinecap="round" />
            {/* Mano sosteniendo el bastón */}
            <rect x="-120" y="-44" width="180" height="94" rx="28" fill="#1D2230" stroke={INK} strokeWidth="6" />
            <rect x="-32" y="-36" width="110" height="78" rx="24" fill="#C2936D" stroke={INK} strokeWidth="5" />
          </g>
        </g>
      );
    }

    case 'df_ch2_hood_eyes_macro': {
      // Macro inquietante de los dos ojos pálidos estilo Rick & Morty bajo la capucha oscura
      return (
        <g>
          <rect x="-40" y="-40" width="2000" height="1160" fill="#04060B" />
          <DarkForestCharacter role="hunter" x={960} y={1380} scale={3.6} facing={-1} expression="suspicious" hooded frame={frame} lookX={0.25} noFloorShadow />
        </g>
      );
    }

    case 'df_ch2_heartbeat_chest': {
      // Elías sujetándose el pecho con pulsos visuales de latido
      const beat = Math.exp(-((frame % 26) / 7));
      return (
        <g>
          <MiniForestBg frame={frame} skyTop="#06080F" skyMid="#121422" showMoon={false} mist={0.18} />
          <circle cx="960" cy="640" r={90 + beat * 190} fill="none" stroke="#EF4444" strokeWidth="5" opacity={beat * 0.48} />
          <DarkForestCharacter
            role="elias"
            x={960}
            y={1140}
            scale={2.45}
            facing={1}
            expression="fear"
            rightArm={{ shoulder: -46, elbow: -96 }}
            frame={frame}
            noFloorShadow
          />
        </g>
      );
    }

    case 'df_ch2_grip_unlit_lantern': {
      // Plano detalle: mano de Elías apretando el farol apagado en la oscuridad
      return (
        <g>
          <MiniForestBg frame={frame} skyTop="#04070D" skyMid="#0B111E" showMoon={false} mist={0.2} />
          <g transform={`translate(960 ${(430 + Math.sin(frame * 0.35) * 4).toFixed(1)})`}>
            <DarkForestLantern lit={false} frame={frame} scale={3.4} />
          </g>
        </g>
      );
    }

    case 'df_ch2_retreat_bushes': {
      // Elías mirando hacia atrás hacia los matorrales pensando en escapar
      return (
        <g>
          <MiniForestBg frame={frame} moonX={420} mist={0.24} />
          <DarkForestCharacter role="elias" x={1120 - t * 140} y={892} scale={1.48} facing={-1} expression="fear" holdLantern lanternLit={false} frame={frame} />
          <path d="M 140 920 Q 260 720, 420 860 Q 520 740, 640 920 Z" fill="#060A10" stroke={INK} strokeWidth="5" />
        </g>
      );
    }

    // ==================== CAPÍTULO III ====================
    case 'df_ch3_modern_dialogue_bar': {
      // PEDIDO EXPLÍCITO CAP II/III: Dos siluetas frente a frente con faroles apagados y una barrera sutil entre ambos
      return (
        <g>
          <MiniForestBg frame={frame} skyTop="#070C16" skyMid="#111A2C" showMoon={false} mist={0.18} />
          <DarkForestCharacter role="elias" x={580} y={892} scale={1.54} facing={1} expression="cautious" holdLantern lanternLit={false} rightArm={{ shoulder: -14, elbow: -16 }} frame={frame} />
          <DarkForestCharacter role="clara" x={1340} y={892} scale={1.54} facing={-1} expression="cautious" holdLantern lanternLit={false} rightArm={{ shoulder: -14, elbow: -16 }} frame={frame} />
          {/* Barrera translúcida sutil de vidrio/hielo entre ambos */}
          <rect x="942" y="180" width="36" height="710" rx="18" fill="#94A3B8" fillOpacity="0.22" stroke="#CBD5E1" strokeWidth="3.5" strokeOpacity="0.6" />
          <line x1="960" y1="200" x2="960" y2="870" stroke="#E2E8F0" strokeWidth="2" strokeDasharray="16 14" opacity="0.5" />
        </g>
      );
    }

    case 'df_ch3_unsaid_words': {
      // Dos figuras dándose media vuelta mientras palabras no dichas se disuelven en niebla
      return (
        <g>
          <MiniForestBg frame={frame} skyTop="#080C17" skyMid="#121A2C" moonX={960} mist={0.22} />
          <DarkForestCharacter role="elias" x={660 - t * 60} y={892} scale={1.48} facing={-1} expression="vulnerable" holdLantern lanternLit={false} frame={frame} />
          <DarkForestCharacter role="clara" x={1260 + t * 60} y={892} scale={1.48} facing={1} expression="vulnerable" holdLantern lanternLit={false} frame={frame} />
          <circle cx="960" cy={460 - t * 50} r="44" fill="#94A3B8" opacity={0.24 * (1 - t * 0.5)} />
          <circle cx="1010" cy={410 - t * 70} r="26" fill="#94A3B8" opacity={0.18 * (1 - t * 0.5)} />
        </g>
      );
    }

    case 'df_ch3_irony_mask': {
      // Máscara teatral fría/irónica flotando frente al rostro ansioso
      return (
        <g>
          <MiniForestBg frame={frame} skyTop="#070B14" skyMid="#101828" showMoon={false} mist={0.16} />
          <DarkForestCharacter role="elias" x={760} y={960} scale={1.9} facing={1} expression="vulnerable" frame={frame} />
          {/* Máscara sonriente fría de hierro/porcelana delante */}
          <g transform={`translate(${(1020 - pop * 95).toFixed(1)} 470)`}>
            <path d="M -95 -110 C -95 -170, 95 -170, 95 -110 L 85 50 C 70 130, -70 130, -85 50 Z" fill="#CBD5E1" stroke={INK} strokeWidth="6" />
            <line x1="-46" y1="-36" x2="-14" y2="-36" stroke={INK} strokeWidth="8" strokeLinecap="round" />
            <line x1="14" y1="-36" x2="46" y2="-36" stroke={INK} strokeWidth="8" strokeLinecap="round" />
            <path d="M -38 44 Q 0 68 38 44" fill="none" stroke={INK} strokeWidth="7" strokeLinecap="round" />
          </g>
        </g>
      );
    }

    case 'df_ch3_distance_bridge': {
      // Abismo de niebla separando dos figuras que esperan a que el otro dé el primer paso
      return (
        <g>
          <MiniForestBg frame={frame} skyTop="#060A13" skyMid="#0F1729" moonX={960} mist={0.28} />
          <rect x="640" y="810" width="640" height="280" fill="#04060B" />
          <DarkForestCharacter role="elias" x={460} y={840} scale={1.22} facing={1} expression="cautious" holdLantern lanternLit={false} frame={frame} />
          <DarkForestCharacter role="clara" x={1460} y={840} scale={1.22} facing={-1} expression="cautious" holdLantern lanternLit={false} frame={frame} />
        </g>
      );
    }

    case 'df_ch3_survival_shield': {
      // Escudo oscuro de supervivencia apoyado contra un tronco musgoso
      return (
        <g>
          <MiniForestBg frame={frame} skyTop="#070B14" skyMid="#101828" moonX={1480} mist={0.18} />
          <g transform="translate(960 580)">
            <path d="M -170 -220 L 170 -220 L 155 40 C 140 165, 0 245, 0 245 C 0 245, -140 165, -155 40 Z" fill="#1E293B" stroke={INK} strokeWidth="8" strokeLinejoin="round" />
            <path d="M -170 -220 L 0 -220 L 0 245 C 0 245, -140 165, -155 40 Z" fill="#0F172A" opacity="0.85" />
            <line x1="0" y1="-210" x2="0" y2="230" stroke="#475569" strokeWidth="6" />
            <line x1="-150" y1="-30" x2="150" y2="-30" stroke="#475569" strokeWidth="6" />
          </g>
        </g>
      );
    }

    case 'df_ch3_empty_dawn_ghost': {
      // Amanecer frío grisáceo: llegar intacto pero completamente solo
      return (
        <g>
          <MiniForestBg frame={frame} skyTop="#1E293B" skyMid="#334155" ground="#111827" showMoon={false} mist={0.3} />
          <DarkForestCharacter role="elias" x={960} y={890} scale={1.32} facing={1} expression="vulnerable" holdLantern lanternLit={false} frame={frame} />
        </g>
      );
    }

    case 'df_ch3_slow_loss_shadow': {
      // Sombra larga alargándose sobre el suelo del bosque
      return (
        <g>
          <MiniForestBg frame={frame} skyTop="#060A13" skyMid="#101828" moonX={320} mist={0.2} />
          <polygon points="780,886 850,886 1720,970 1560,995" fill="#04060A" opacity="0.72" />
          <DarkForestCharacter role="elias" x={810} y={890} scale={1.48} facing={1} expression="vulnerable" holdLantern lanternLit={false} frame={frame} />
        </g>
      );
    }

    case 'df_ch3_cold_trembling_hands': {
      // Primer plano de Elías mirando sus propias manos temblando de frío
      const jx = Math.sin(frame * 2.1) * 4.5;
      const jy = Math.cos(frame * 2.5) * 3.5;
      return (
        <g>
          <MiniForestBg frame={frame} skyTop="#050912" skyMid="#0C1424" showMoon={false} mist={0.18} />
          <g transform={`translate(${(960 + jx).toFixed(1)} ${(580 + jy).toFixed(1)})`}>
            {/* Dos manos temblando juntas */}
            <path d="M -280 280 L -110 40 C -130 -60, -60 -130, -20 -60 C -4 -120, 44 -110, 32 -20 C 52 50, -10 140, -160 320 Z" fill="#EAD2BC" stroke={INK} strokeWidth="6" strokeLinejoin="round" />
            <path d="M 280 280 L 110 40 C 130 -60, 60 -130, 20 -60 C 4 -120, -44 -110, -32 -20 C -52 50, 10 140, 160 320 Z" fill="#D7B498" stroke={INK} strokeWidth="6" strokeLinejoin="round" />
          </g>
        </g>
      );
    }

    case 'df_ch3_hunter_hunched_fear': {
      // PEDIDO EXPLÍCITO CAP II/III: Primer plano del Cazador en penumbra con hombros encogidos/tensos mostrando que ÉL TAMBIÉN tiene miedo
      const tremble = Math.sin(frame * 1.6) * 2.6;
      return (
        <g>
          <MiniForestBg frame={frame} skyTop="#050912" skyMid="#0E1729" moonX={1480} mist={0.26} />
          <DarkForestCharacter
            role="hunter"
            x={960 + tremble}
            y={1140}
            scale={2.35}
            facing={-1}
            expression="fear"
            hooded
            holdStaff
            lean={13}
            headTilt={10}
            rightArm={{ shoulder: -18, elbow: -38 }}
            frame={frame}
            noFloorShadow
          />
          {/* Pequeñas líneas de tensión en los hombros encogidos */}
          <g stroke="#94A3B8" strokeWidth="4" strokeLinecap="round" opacity="0.55">
            <path d="M 780 420 Q 820 390 860 405" fill="none" />
            <path d="M 1140 420 Q 1100 390 1060 405" fill="none" />
          </g>
        </g>
      );
    }

    // ==================== CAPÍTULO IV ====================
    case 'df_ch4_question_mirror': {
      // Espejo simbólico: Elías y el Cazador exactamente en la misma postura encogida de miedo
      return (
        <g>
          <MiniForestBg frame={frame} skyTop="#060A14" skyMid="#101829" moonX={960} mist={0.24} />
          <DarkForestCharacter role="elias" x={580} y={892} scale={1.55} facing={1} expression="fear" holdLantern lanternLit={false} lean={10} frame={frame} />
          <DarkForestCharacter role="hunter" x={1340} y={892} scale={1.55} facing={-1} expression="fear" hooded holdStaff lean={10} frame={frame} />
        </g>
      );
    }

    case 'df_ch4_vertigo_pines': {
      // Contrapicado mirando hacia las copas altísimas de los pinos ("la idea daba vértigo")
      return (
        <g>
          <rect x="-40" y="-40" width="2000" height="1160" fill="#050912" />
          <circle cx="960" cy="540" r="320" fill="#1E293B" opacity="0.34" />
          <circle cx="960" cy="540" r="105" fill="#FEF3C7" opacity="0.72" />
          {Array.from({ length: 10 }, (_, i) => {
            const ang = (i * 36 * Math.PI) / 180;
            const x1 = 960 + Math.cos(ang) * 1120;
            const y1 = 540 + Math.sin(ang) * 1120;
            const x2 = 960 + Math.cos(ang) * 280;
            const y2 = 540 + Math.sin(ang) * 280;
            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#04070C" strokeWidth={52 + (i % 3) * 14} />;
          })}
        </g>
      );
    }

    case 'df_ch4_deep_breath': {
      // Perfil cercano de Elías respirando hondo antes de arriesgarse
      const br = Math.sin(frame * 0.12) * 8;
      return (
        <g>
          <MiniForestBg frame={frame} skyTop="#060A14" skyMid="#0F182A" showMoon={false} mist={0.18} />
          <DarkForestCharacter role="elias" x={960} y={1140 + br} scale={2.55} facing={1} expression="calm" frame={frame} noFloorShadow />
        </g>
      );
    }

    case 'df_ch4_hands_pocket_match': {
      // PEDIDO EXPLÍCITO CAP III/IV: Primer plano de manos temblando de frío sacando el fósforo y raspando la caja
      const strike = Math.min(1, frame / 34);
      const sparked = frame >= 30;
      const shake = sparked ? 0 : Math.sin(frame * 2.4) * 5;
      const mx = 740 + strike * 340 + shake;
      const my = 560 - strike * 60;
      return (
        <g>
          <rect x="-40" y="-40" width="2000" height="1160" fill="#05080F" />
          {sparked ? (
            <g>
              <circle cx={mx + 80} cy={my - 20} r="280" fill="#F59E0B" opacity="0.22" />
              <circle cx={mx + 80} cy={my - 20} r="130" fill="#FEF08A" opacity="0.34" />
            </g>
          ) : null}
          {/* Caja de fósforos sostenida a la izquierda */}
          <g transform="translate(860 610) rotate(-12)">
            <rect x="-240" y="-95" width="380" height="190" rx="14" fill="#9A3412" stroke={INK} strokeWidth="6" />
            <rect x="-240" y="-95" width="380" height="44" rx="6" fill="#451A03" stroke={INK} strokeWidth="5" />
            <rect x="-170" y="-20" width="240" height="82" rx="8" fill="#FAF5E4" stroke={INK} strokeWidth="4" />
          </g>
          {/* Fósforo raspando contra la banda rugosa */}
          <g transform={`translate(${mx.toFixed(1)} ${my.toFixed(1)}) rotate(-24)`}>
            <rect x="-260" y="-14" width="330" height="28" rx="8" fill="#D6B588" stroke={INK} strokeWidth="5" />
            <ellipse cx="82" cy="0" rx="26" ry="20" fill="#991B1B" stroke={INK} strokeWidth="5" />
            {sparked ? (
              <g transform="translate(92 -12)">
                <path d="M 0 -70 C 32 -28, 34 8, 0 22 C -34 8, -32 -28, 0 -70 Z" fill="#F97316" stroke={INK} strokeWidth="3.5" />
                <path d="M 0 -42 C 18 -14, 18 6, 0 14 C -18 6, -18 -14, 0 -42 Z" fill="#FEF08A" />
              </g>
            ) : null}
          </g>
        </g>
      );
    }

    case 'df_ch4_lantern_wick_door': {
      // PEDIDO EXPLÍCITO CAP III/IV: Plano detalle de la llama acercándose a la mecha del farol y cerrando la puertecita de vidrio
      const lit = frame >= 24;
      const doorClose = lit ? Math.min(1, (frame - 24) / 22) : 0;
      const matchX = 690 + Math.min(1, frame / 24) * 230;
      return (
        <g>
          <rect x="-40" y="-40" width="2000" height="1160" fill="#060910" />
          {lit ? (
            <g>
              <circle cx="960" cy="540" r={380 + doorClose * 120} fill="#F59E0B" opacity="0.22" />
              <circle cx="960" cy="540" r="210" fill="#FEF08A" opacity="0.28" />
            </g>
          ) : null}
          {/* Gran farol en primer plano */}
          <g transform="translate(960 320)">
            <DarkForestLantern lit={lit} frame={frame} scale={4.6} />
          </g>
          {/* Fósforo acercándose a la mecha y retirándose al cerrarse la puerta */}
          {doorClose < 0.8 ? (
            <g transform={`translate(${matchX.toFixed(1)} 560) rotate(-18)`} opacity={1 - doorClose}>
              <rect x="-260" y="-12" width="270" height="24" rx="6" fill="#D6B588" stroke={INK} strokeWidth="5" />
              <path d="M 12 -52 C 34 -20, 34 8, 12 18 C -10 8, -10 -20, 12 -52 Z" fill="#F97316" />
              <path d="M 12 -32 C 22 -12, 22 4, 12 10 C 2 4, 2 -12, 12 -32 Z" fill="#FEF08A" />
            </g>
          ) : null}
          {/* Marco de puertecita de latón cerrándose */}
          <rect
            x="960"
            y="412"
            width={(68 * (1 - doorClose * 0.85)).toFixed(1)}
            height="150"
            fill="#FEF3C7"
            fillOpacity="0.16"
            stroke="#C99A3B"
            strokeWidth="7"
          />
        </g>
      );
    }

    case 'df_ch4_three_eternal_secs': {
      // Gran plano silencioso: Elías completamente visible dentro del círculo dorado en medio del bosque oscuro
      return (
        <g>
          <MiniForestBg frame={frame} skyTop="#050810" skyMid="#0B111E" moonX={1520} mist={0.16} warmGlow={0.7} />
          <circle cx="960" cy="640" r="320" fill="#F59E0B" opacity="0.16" />
          <DarkForestCharacter role="elias" x={910} y={890} scale={1.48} facing={1} expression="cautious" holdLantern lanternLit rightArm={{ shoulder: -82, elbow: -24 }} frame={frame} />
        </g>
      );
    }

    case 'df_ch4_shadow_steps_forward': {
      // La silueta oscura da un paso al frente hacia el borde de la luz; Elías no retrocede
      return (
        <g>
          <MiniForestBg frame={frame} skyTop="#060A13" skyMid="#0F1729" mist={0.18} warmGlow={0.75} />
          <DarkForestCharacter role="elias" x={640} y={892} scale={1.54} facing={1} expression="calm" holdLantern lanternLit rightArm={{ shoulder: -80, elbow: -22 }} frame={frame} />
          <DarkForestCharacter role="hunter" x={1360 - t * 180} y={892} scale={1.56} facing={-1} expression="cautious" hooded holdStaff walkPhase={frame * 0.14} frame={frame} />
        </g>
      );
    }

    case 'df_ch4_staff_gently_touches': {
      // PEDIDO EXPLÍCITO CAP IV: Plano detalle del bastón apoyándose suavemente en el suelo como báculo de caminante cansado
      const touch = Math.min(1, frame / 28);
      const staffY = 480 + touch * 240;
      return (
        <g>
          <rect x="-40" y="-40" width="2000" height="720" fill="#131926" />
          <circle cx="960" cy="680" r="460" fill="#F59E0B" opacity="0.18" />
          <rect x="-40" y="720" width="2000" height="400" fill="#10131A" stroke={INK} strokeWidth="5" />
          {/* Hojarasca iluminada cálidamente */}
          {[760, 920, 1080, 1180].map((lx, i) => (
            <ellipse key={i} cx={lx} cy={768 + (i % 2) * 18} rx="46" ry="12" fill="#4A3628" stroke={INK} strokeWidth="3" />
          ))}
          {/* Bastón descendiendo suavemente sin golpe agresivo */}
          <g transform={`translate(960 ${staffY.toFixed(1)})`}>
            <path d="M -22 -640 Q 10 -320, -10 0 L 20 20 L 32 -640 Z" fill="#5C3A21" stroke={INK} strokeWidth="6" />
            {touch >= 0.95 ? (
              <ellipse cx="4" cy="24" rx={48 + (frame - 28) * 3} ry={12 + (frame - 28) * 0.6} fill="none" stroke="#FEF3C7" strokeWidth="3" opacity={Math.max(0, 0.6 - (frame - 28) / 40)} />
            ) : null}
          </g>
        </g>
      );
    }

    case 'df_ch4_hunter_three_days': {
      // Recuerdo del desconocido caminando agotado apoyándose en el bastón durante 3 días sin fuego
      return (
        <g>
          <MiniForestBg frame={frame} skyTop="#090E18" skyMid="#151E2E" moonX={460} mist={0.28} />
          <DarkForestCharacter role="hunter" x={660 + t * 220} y={890} scale={1.52} facing={1} expression="vulnerable" hooded={false} holdStaff lean={14} walkPhase={frame * 0.14} frame={frame} />
        </g>
      );
    }

    // ==================== CAPÍTULO V & EPÍLOGO ====================
    case 'df_ch5_exhale_relief': {
      // Elías y el desconocido descubierto soltando el aire aliviados bajo la luz cálida del farol
      return (
        <g>
          <MiniForestBg frame={frame} skyTop="#0D1422" skyMid="#192438" mist={0.14} warmGlow={0.9} />
          <DarkForestCharacter role="elias" x={720} y={892} scale={1.56} facing={1} expression="calm" holdLantern lanternLit rightArm={{ shoulder: -54, elbow: -26 }} frame={frame} />
          <DarkForestCharacter role="hunter" x={1180} y={892} scale={1.56} facing={-1} expression="calm" hooded={false} holdStaff frame={frame} />
        </g>
      );
    }

    case 'df_ch5_distant_spark_pines': {
      // Chispa cálida encendiéndose entre dos pinos altos al otro lado del claro
      const bloom = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14, stiffness: 120 } });
      return (
        <g>
          <MiniForestBg frame={frame} skyTop="#09101D" skyMid="#141F34" moonX={420} mist={0.18} warmGlow={0.4 * bloom} />
          <g transform="translate(1240 690)" opacity={bloom}>
            <circle cx="0" cy="0" r={160 * bloom} fill="#F59E0B" opacity="0.22" />
            <circle cx="0" cy="0" r={72 * bloom} fill="#FEF08A" opacity="0.38" />
            <circle cx="0" cy="0" r={18 * bloom} fill="#FFFBEB" />
          </g>
          <DarkForestCharacter role="elias" x={520} y={894} scale={1.34} facing={1} expression="wonder" holdLantern lanternLit rightArm={{ shoulder: -62, elbow: -24 }} frame={frame} />
        </g>
      );
    }

    case 'df_ch5_hills_stream_lights': {
      // PEDIDO EXPLÍCITO CAP V: Plano general del bosque donde se enciende Clara y luego múltiples luces en la colina y junto al arroyo
      const lights = [
        { x: 1180, y: 690, d: 2, r: 16 },  // Clara
        { x: 460, y: 490, d: 14, r: 13 },  // Colina izq
        { x: 760, y: 430, d: 24, r: 12 },  // Colina alta
        { x: 1480, y: 520, d: 32, r: 14 }, // Colina der
        { x: 960, y: 760, d: 40, r: 15 },  // Junto al arroyo
        { x: 1680, y: 660, d: 46, r: 12 }, // Más allá
      ];
      return (
        <g>
          <rect x="-40" y="-40" width="2000" height="600" fill="#0B1324" />
          <rect x="-40" y="340" width="2000" height="440" fill="#131E33" />
          {/* Colinas del bosque */}
          <path d="M -40 760 Q 380 420, 820 560 Q 1280 380, 1960 660 L 1960 1100 L -40 1100 Z" fill="#0B111C" stroke={INK} strokeWidth="4" />
          {/* Arroyo reflectante serpenteando abajo */}
          <path d="M 740 1080 Q 860 900, 980 800 Q 1080 730, 1180 710" fill="none" stroke="#1E3A5F" strokeWidth="64" strokeLinecap="round" opacity="0.65" />
          <path d="M 760 1080 Q 880 900, 990 800" fill="none" stroke="#FDE68A" strokeWidth="10" strokeLinecap="round" opacity="0.38" />
          {/* Múltiples faroles encendiéndose secuencialmente */}
          {lights.map((l, i) => {
            const p = spring({ frame: Math.max(0, frame - l.d), fps, config: { damping: 14, stiffness: 130 } });
            return (
              <g key={i} transform={`translate(${l.x} ${l.y})`} opacity={p}>
                <circle cx="0" cy="0" r={l.r * 7 * p} fill="#F59E0B" opacity="0.18" />
                <circle cx="0" cy="0" r={l.r * 3.2 * p} fill="#FEF08A" opacity="0.34" />
                <circle cx="0" cy="0" r={l.r * p} fill="#FFFBEB" />
              </g>
            );
          })}
          <DarkForestCharacter role="elias" x={360} y={910} scale={1.2} facing={1} expression="smile" holdLantern lanternLit frame={frame} />
        </g>
      );
    }

    case 'df_ch5_ordinary_travelers': {
      // Claro cálido con varios viajeros comunes sosteniendo sus pequeños faroles
      return (
        <g>
          <MiniForestBg frame={frame} skyTop="#101829" skyMid="#1D2940" mist={0.14} warmGlow={1.0} />
          <DarkForestCharacter role="hunter" x={460} y={888} scale={1.36} facing={1} expression="calm" hooded={false} holdStaff frame={frame} />
          <DarkForestCharacter role="elias" x={860} y={894} scale={1.46} facing={1} expression="smile" holdLantern lanternLit frame={frame} />
          <DarkForestCharacter role="clara" x={1260} y={888} scale={1.4} facing={-1} expression="smile" holdLantern lanternLit frame={frame} />
        </g>
      );
    }

    case 'df_epi_prudence_vs_fortress': {
      // Sendero abierto iluminado vs fortaleza cerrada de sospecha
      return (
        <g>
          <MiniForestBg frame={frame} skyTop="#1C2638" skyMid="#3A3134" ground="#1B181C" showMoon={false} warmGlow={0.8} />
          {/* Fortaleza cerrada a la izquierda */}
          <rect x="260" y="340" width="280" height="480" fill="#182030" stroke={INK} strokeWidth="6" />
          <rect x="240" y="300" width="320" height="48" fill="#0F172A" stroke={INK} strokeWidth="5" />
          {/* Camino iluminado con Elías caminando libre hacia la derecha */}
          <DarkForestCharacter role="elias" x={1060 + t * 220} y={892} scale={1.45} facing={1} expression="smile" holdLantern lanternLit walkPhase={frame * 0.18} frame={frame} />
        </g>
      );
    }

    case 'df_epi_unspoken_call': {
      // Dos personas extendiendo su farol / mano al amanecer ("te extraño", "necesito ayuda")
      return (
        <g>
          <MiniForestBg frame={frame} skyTop="#4A3644" skyMid="#9A5B40" ground="#241A1C" showMoon={false} warmGlow={0.9} />
          <DarkForestCharacter role="elias" x={760} y={894} scale={1.5} facing={1} expression="smile" holdLantern lanternLit rightArm={{ shoulder: -66, elbow: -22 }} frame={frame} />
          <DarkForestCharacter role="clara" x={1160} y={894} scale={1.5} facing={-1} expression="smile" holdLantern lanternLit rightArm={{ shoulder: -66, elbow: -22 }} frame={frame} />
        </g>
      );
    }

    case 'df_epi_small_lantern_night': {
      // Plano íntimo: una sola luz pequeña sostenida con honestidad
      return (
        <g>
          <rect x="-40" y="-40" width="2000" height="1160" fill="#0B111E" />
          <circle cx="960" cy="520" r={320 + Math.sin(frame * 0.12) * 24} fill="#F59E0B" opacity="0.2" />
          <g transform="translate(960 350)">
            <DarkForestLantern lit frame={frame} scale={3.6} />
          </g>
        </g>
      );
    }

    case 'df_epi_horizon_peace': {
      // Gran amanecer dorado sereno sobre el valle del bosque
      return (
        <g>
          <rect x="-40" y="-40" width="2000" height="440" fill="#FDE68A" />
          <rect x="-40" y="240" width="2000" height="360" fill="#FDBA74" />
          <rect x="-40" y="500" width="2000" height="340" fill="#B45309" />
          <circle cx="960" cy="560" r="260" fill="#FEF9C3" opacity="0.34" />
          <circle cx="960" cy="560" r="156" fill="#FEF08A" stroke={INK} strokeWidth="4" />
          <path d="M -40 860 Q 420 620, 960 740 Q 1480 610, 1960 840 L 1960 1120 L -40 1120 Z" fill="#1F1818" stroke={INK} strokeWidth="4" />
        </g>
      );
    }

    default:
      return null;
  }
};
