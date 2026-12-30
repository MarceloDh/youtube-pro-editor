import React from 'react';
import { spring } from 'remotion';
import { PocketWatchProp, TimeCoinProp, TimeGiverCharacter } from './TimeGiverCharacters';
import {
  ClockTownBackdrop,
  HAND_FONT,
  InteriorBackdrop,
  SANS_FONT,
  SERIF_FONT,
  StoneBenchProp,
  StylizedHand,
  TG_INK,
  TownSilhouette,
  WoodenDoorProp,
} from './TimeGiverShared';

export type TimeGiverSceneIdA =
  // Prólogo (7 SVG únicas)
  | 'tg_pro_cobble_town'
  | 'tg_pro_pocket_watch_open'
  | 'tg_pro_twelve_glow'
  | 'tg_pro_walk_build_rest'
  | 'tg_pro_coin_handover'
  | 'tg_pro_smile_cracks'
  | 'tg_pro_silhouette_clocktower'
  // Capítulo I (13 SVG únicas)
  | 'tg_ch1_martin_greet'
  | 'tg_ch1_baker_favor'
  | 'tg_ch1_martin_closed_shop'
  | 'tg_ch1_aurelio_knock'
  | 'tg_ch1_aurelio_smile_macro'
  | 'tg_ch1_martin_swallow_coin'
  | 'tg_ch1_childhood_rule'
  | 'tg_ch1_boundary_fear'
  | 'tg_ch1_disappear_chair'
  | 'tg_ch1_late_for_self'
  | 'tg_ch1_plaza_applause'
  | 'tg_ch1_guarded_watches'
  | 'tg_ch1_applause_vs_love';

export const renderTimeGiverSceneA = (
  sceneId: TimeGiverSceneIdA,
  frame: number,
  fps: number,
  t: number
): React.ReactNode => {
  const pop = spring({ frame: Math.max(0, frame - 4), fps, config: { damping: 14, stiffness: 135 } });
  const pulse = Math.sin(frame * 0.22);

  switch (sceneId) {
    // #02 — Plano general del pueblo empedrado nocturno con torre del reloj
    case 'tg_pro_cobble_town': {
      return (
        <g>
          <ClockTownBackdrop frame={frame} mood="night" towerHour={11} mistOpacity={0.2} />
          <TownSilhouette x={420 + t * 90} y={852} scale={1.15} opacity={0.62} />
          <TownSilhouette x={1480 - t * 75} y={858} scale={1.2} facing={-1} hasHat opacity={0.66} />
          <TimeGiverCharacter
            role="martin"
            x={820 + t * 140}
            y={878}
            scale={1.38}
            facing={1}
            expression="kind"
            frame={frame}
            holdWatch
            watchHours={12}
            walkPhase={frame * 0.16}
            rightArm={{ shoulder: -34, elbow: -18 }}
          />
        </g>
      );
    }

    // #03 — Primer plano macro de mano abriendo un reloj de bolsillo de latón brillante
    case 'tg_pro_pocket_watch_open': {
      const lidOpen = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14, stiffness: 120 } });
      return (
        <g>
          <ClockTownBackdrop frame={frame} mood="night" showTower={false} mistOpacity={0.22} warmGlow={0.35 * lidOpen} />
          <rect x="0" y="0" width="1920" height="1080" fill="#060910" opacity="0.58" />
          <StylizedHand x={710} y={670} rotation={-14} scale={1.65} sleeve="#2E3642" vest="#A8742A" />
          {/* Tapa abriéndose */}
          <g transform={`translate(980 510) rotate(${(-115 * lidOpen).toFixed(1)} 0 -130)`}>
            <ellipse cx="0" cy="0" rx="135" ry="135" fill="#B8831F" stroke={TG_INK} strokeWidth="7" opacity={1 - lidOpen * 0.35} />
            <ellipse cx="0" cy="0" rx="108" ry="108" fill="none" stroke="#78350F" strokeWidth="4" />
          </g>
          <PocketWatchProp x={980} y={510} scale={8.2} hoursLeft={12} frame={frame} />
        </g>
      );
    }

    // #05 — Reloj amaneciendo: esfera se ilumina hasta marcar las 12 horas doradas
    case 'tg_pro_twelve_glow': {
      const glow = spring({ frame: Math.max(0, frame - 6), fps, config: { damping: 16, stiffness: 110 } });
      return (
        <g>
          <ClockTownBackdrop frame={frame} mood="morning" towerHour={12} mistOpacity={0.14} warmGlow={glow} />
          <rect x="0" y="0" width="1920" height="1080" fill="#090D16" opacity="0.45" />
          <circle cx="960" cy="500" r={(260 + glow * 260).toFixed(1)} fill="#F59E0B" opacity={0.15 * glow} />
          <circle cx="960" cy="500" r={(160 + glow * 130).toFixed(1)} fill="#FEF08A" opacity={0.22 * glow} />
          <PocketWatchProp x={960} y={500} scale={9.4} hoursLeft={Math.min(12, 2 + glow * 10)} frame={frame} />
          <text
            x="960"
            y="845"
            textAnchor="middle"
            fontFamily={SERIF_FONT}
            fontSize="64"
            fontWeight="700"
            fill="#FEF3C7"
            opacity={glow}
          >
            12:00 · Doce horas tuyas
          </text>
        </g>
      );
    }

    // #06 — Trípode visual minimal: Martín caminando / descansando / construyendo
    case 'tg_pro_walk_build_rest': {
      const p1 = spring({ frame: Math.max(0, frame - 2), fps, config: { damping: 16, stiffness: 140 } });
      const p2 = spring({ frame: Math.max(0, frame - 14), fps, config: { damping: 16, stiffness: 140 } });
      const p3 = spring({ frame: Math.max(0, frame - 26), fps, config: { damping: 16, stiffness: 140 } });
      const cards = [
        { x: 360, title: 'Caminar', p: p1, walk: true, pose: 'kind' as const },
        { x: 960, title: 'Descansar', p: p2, walk: false, pose: 'smile' as const },
        { x: 1560, title: 'Construir', p: p3, walk: false, pose: 'firm' as const },
      ];
      return (
        <g>
          <ClockTownBackdrop frame={frame} mood="night" showTower={false} mistOpacity={0.16} warmGlow={0.25} />
          {cards.map((c, i) => (
            <g key={i} opacity={c.p} transform={`translate(0 ${(1 - c.p) * 32})`}>
              <circle cx={c.x} cy="520" r="235" fill="#131B2C" stroke="#D99B26" strokeWidth="4.5" opacity="0.92" />
              {i === 1 ? <StoneBenchProp x={c.x} y={640} scale={0.72} /> : null}
              {i === 2 ? (
                <g transform={`translate(${c.x + 88} 605)`}>
                  <rect x="-56" y="-26" width="112" height="22" rx="4" fill="#6B4423" stroke={TG_INK} strokeWidth="3.5" />
                  <rect x="-46" y="-4" width="14" height="58" fill="#4A2F18" stroke={TG_INK} strokeWidth="3" />
                  <rect x="32" y="-4" width="14" height="58" fill="#4A2F18" stroke={TG_INK} strokeWidth="3" />
                </g>
              ) : null}
              <TimeGiverCharacter
                role="martin"
                x={i === 2 ? c.x - 30 : c.x}
                y={658}
                scale={1.38}
                facing={1}
                expression={c.pose}
                frame={frame}
                walkPhase={c.walk ? frame * 0.2 : undefined}
                holdWatch={i === 0}
                watchHours={11}
                rightArm={i === 2 ? { shoulder: -68 + pulse * 10, elbow: -20 } : { shoulder: -26, elbow: -16 }}
              />
              <text x={c.x} y="825" textAnchor="middle" fontFamily={SERIF_FONT} fontSize="42" fontWeight="700" fill="#FEF3C7">
                {c.title}
              </text>
            </g>
          ))}
        </g>
      );
    }

    // #07 — Mano saca una moneda dorada del reloj y la entrega a otra mano
    case 'tg_pro_coin_handover': {
      const move = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14, stiffness: 110 } });
      const coinX = 680 + move * 540;
      const coinY = 510 - Math.sin(move * Math.PI) * 95;
      return (
        <g>
          <ClockTownBackdrop frame={frame} mood="night" showTower={false} mistOpacity={0.2} warmGlow={0.3} />
          <rect x="0" y="0" width="1920" height="1080" fill="#070A12" opacity="0.56" />
          <StylizedHand x={600} y={560} rotation={-8} scale={1.55} sleeve="#2E3642" vest="#A8742A" />
          <StylizedHand x={1320} y={540} rotation={12} scale={1.55} sleeve="#5C1E2B" vest="#292226" skin="#E2BEA4" flipX />
          <PocketWatchProp x={500} y={670} scale={3.8} hoursLeft={10 - move * 2} frame={frame} />
          <TimeCoinProp x={coinX} y={coinY} scale={4.6} frame={frame} />
        </g>
      );
    }

    // #08 — Primer plano rostro de Martín: sonrisa externa mientras dentro grita "NO"
    case 'tg_pro_smile_cracks': {
      const shake = Math.sin(frame * 0.9) * 3.5;
      return (
        <g>
          <ClockTownBackdrop frame={frame} mood="fog" showTower={false} mistOpacity={0.24} />
          <rect x="0" y="0" width="1920" height="1080" fill="#06080F" opacity="0.62" />
          <TimeGiverCharacter
            role="martin"
            x={960}
            y={1095}
            scale={3.1}
            facing={1}
            expression="kind"
            frame={frame}
            lookX={0.3}
            noFloorShadow
          />
          {/* Ecos internos detrás de su cabeza: "NO" gritando en tinta áspera */}
          {[
            { x: 420, y: 290, sz: 96, rot: -12 },
            { x: 1490, y: 310, sz: 112, rot: 10 },
            { x: 380, y: 580, sz: 76, rot: 7 },
            { x: 1520, y: 590, sz: 88, rot: -9 },
          ].map((g, i) => (
            <text
              key={i}
              x={g.x + shake * (i % 2 ? 1 : -1)}
              y={g.y}
              textAnchor="middle"
              fontFamily={HAND_FONT}
              fontSize={g.sz}
              fontWeight="700"
              fill="#FCA5A5"
              opacity={0.4 + 0.35 * pop}
              transform={`rotate(${g.rot} ${g.x} ${g.y})`}
            >
              NO...
            </text>
          ))}
        </g>
      );
    }

    // #10 — Martín pequeño bajo la torre del reloj gigante entre la niebla
    case 'tg_pro_silhouette_clocktower': {
      return (
        <g>
          <ClockTownBackdrop frame={frame} mood="fog" towerHour={11} mistOpacity={0.28} />
          <TimeGiverCharacter
            role="martin"
            x={960}
            y={892}
            scale={1.18}
            facing={1}
            expression="tired"
            frame={frame}
            holdWatch
            watchHours={9}
            rightArm={{ shoulder: -28, elbow: -16 }}
          />
        </g>
      );
    }

    // #12 — Martín caminando por la calle saludando con gesto amable
    case 'tg_ch1_martin_greet': {
      return (
        <g>
          <ClockTownBackdrop frame={frame} mood="morning" towerHour={8} mistOpacity={0.14} warmGlow={0.25} />
          <TownSilhouette x={1320} y={860} scale={1.32} facing={-1} opacity={0.78} />
          <TownSilhouette x={1520} y={866} scale={1.25} facing={-1} hasHat opacity={0.7} />
          <TimeGiverCharacter
            role="martin"
            x={520 + t * 220}
            y={884}
            scale={1.58}
            facing={1}
            expression="smile"
            frame={frame}
            walkPhase={frame * 0.2}
            rightArm={{ shoulder: -115 + pulse * 14, elbow: -18 }}
          />
        </g>
      );
    }

    // #13 — Panadero apurado; Martín abre su reloj y le entrega 2 monedas doradas
    case 'tg_ch1_baker_favor': {
      const give = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 14, stiffness: 120 } });
      return (
        <g>
          <ClockTownBackdrop frame={frame} mood="morning" towerHour={8} mistOpacity={0.15} />
          {/* Silueta del panadero con gorro blanco y canasta */}
          <g transform="translate(1240 878) scale(-1.52 1.52)">
            <ellipse cx="0" cy="4" rx="34" ry="9" fill="#05070B" opacity="0.55" />
            <rect x="-26" y="-108" width="52" height="78" rx="12" fill="#E2E8F0" stroke={TG_INK} strokeWidth="3.5" />
            <rect x="-14" y="-32" width="12" height="32" rx="4" fill="#1E293B" stroke={TG_INK} strokeWidth="3" />
            <rect x="4" y="-32" width="12" height="32" rx="4" fill="#1E293B" stroke={TG_INK} strokeWidth="3" />
            <circle cx="0" cy="-136" r="30" fill="#E6C7B0" stroke={TG_INK} strokeWidth="3.5" />
            <path d="M -26 -158 C -34 -190, 34 -190, 26 -158 Z" fill="#FAF6EE" stroke={TG_INK} strokeWidth="3.5" />
            <circle cx="9" cy="-140" r="4" fill={TG_INK} />
            <circle cx="-6" cy="-140" r="4" fill={TG_INK} />
            <path d="M -6 -124 Q 4 -116, 12 -124" fill="none" stroke={TG_INK} strokeWidth="2.8" />
          </g>
          <TimeGiverCharacter
            role="martin"
            x={720}
            y={882}
            scale={1.58}
            facing={1}
            expression="kind"
            frame={frame}
            holdWatch
            watchHours={10}
            rightArm={{ shoulder: -56, elbow: -22 }}
          />
          <TimeCoinProp x={890 + give * 180} y={660 - Math.sin(give * Math.PI) * 55} scale={2.2} frame={frame} />
          <TimeCoinProp x={860 + give * 160} y={705 - Math.sin(give * Math.PI) * 40} scale={2.0} frame={frame} />
        </g>
      );
    }

    // #14 — Puerta del taller propio de Martín aún con el cartel "CERRADO"
    case 'tg_ch1_martin_closed_shop': {
      const sway = Math.sin(frame * 0.14) * 4.5;
      return (
        <g>
          <ClockTownBackdrop frame={frame} mood="night" showTower={false} mistOpacity={0.18} />
          <rect x="520" y="210" width="880" height="610" fill="#1C2230" stroke={TG_INK} strokeWidth="6" />
          <text x="960" y="285" textAnchor="middle" fontFamily={SERIF_FONT} fontSize="42" fontWeight="700" fill="#CBD5E1">
            TALLER DE MARTÍN
          </text>
          <WoodenDoorProp x={960} y={820} openAmount={0} scale={0.96} />
          {/* Cartel colgante CERRADO */}
          <g transform={`translate(960 515) rotate(${sway.toFixed(2)})`}>
            <line x1="-55" y1="0" x2="0" y2="-36" stroke="#CBD5E1" strokeWidth="3" />
            <line x1="55" y1="0" x2="0" y2="-36" stroke="#CBD5E1" strokeWidth="3" />
            <rect x="-108" y="0" width="216" height="68" rx="8" fill="#7F1D1D" stroke={TG_INK} strokeWidth="4.5" />
            <text x="0" y="45" textAnchor="middle" fontFamily={SANS_FONT} fontSize="34" fontWeight="700" fill="#FAF6EE">
              CERRADO
            </text>
          </g>
        </g>
      );
    }

    // #15 — Domingo: Don Aurelio con bombín y monóculo golpeando la puerta de Martín
    case 'tg_ch1_aurelio_knock': {
      const knock = Math.sin(frame * 0.45) * 14;
      return (
        <g>
          <ClockTownBackdrop frame={frame} mood="morning" showTower={false} mistOpacity={0.14} />
          <rect x="1080" y="190" width="860" height="630" fill="#1B212F" stroke={TG_INK} strokeWidth="6" />
          <WoodenDoorProp x={1270} y={820} openAmount={0} scale={1.02} />
          <TimeGiverCharacter
            role="aurelio"
            x={970}
            y={878}
            scale={1.72}
            facing={1}
            expression="demanding"
            frame={frame}
            rightArm={{ shoulder: -78 + knock, elbow: -32 }}
          />
        </g>
      );
    }

    // #16 — Primer plano de Don Aurelio sonriendo con gesto apurado ("solo un favorcito")
    case 'tg_ch1_aurelio_smile_macro': {
      return (
        <g>
          <InteriorBackdrop wallColor="#151923" windowX={140} windowTint="#223047" />
          <TimeGiverCharacter
            role="aurelio"
            x={960}
            y={1140}
            scale={3.15}
            facing={-1}
            expression="demanding"
            frame={frame}
            headTilt={Math.sin(frame * 0.14) * 3}
            lookX={-0.3}
            noFloorShadow
          />
          <text
            x="1440"
            y="340"
            textAnchor="middle"
            fontFamily={HAND_FONT}
            fontSize="54"
            fontWeight="700"
            fill="#FDE68A"
            opacity={pop}
          >
            «Solo un favorcito rápido...»
          </text>
        </g>
      );
    }

    // #17 — Martín traga saliva, finge sonrisa y saca otra moneda de su bolsillo
    case 'tg_ch1_martin_swallow_coin': {
      const pull = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 16, stiffness: 120 } });
      return (
        <g>
          <InteriorBackdrop wallColor="#141923" windowX={1480} />
          <TimeGiverCharacter
            role="martin"
            x={720}
            y={905}
            scale={1.85}
            facing={1}
            expression="guilty"
            frame={frame}
            lean={4}
            holdCoin
            rightArm={{ shoulder: -18 - pull * 48, elbow: -24 }}
          />
          <TimeGiverCharacter
            role="aurelio"
            x={1290}
            y={905}
            scale={1.8}
            facing={-1}
            expression="demanding"
            frame={frame}
            rightArm={{ shoulder: -44, elbow: -18 }}
          />
        </g>
      );
    }

    // #19 — Recuerdo en sepia: Martín niño escuchando siluetas grandes señalando ("no seas egoísta")
    case 'tg_ch1_childhood_rule': {
      return (
        <g>
          <ClockTownBackdrop frame={frame} mood="sepia" showTower={false} mistOpacity={0.2} showLampX={[]} />
          {/* Siluetas adultas gigantes inclinadas hacia el centro */}
          <TownSilhouette x={540} y={900} scale={2.35} facing={1} hasHat opacity={0.86} />
          <TownSilhouette x={1380} y={900} scale={2.35} facing={-1} opacity={0.86} />
          {/* Martín chiquito encogido en el medio */}
          <TimeGiverCharacter
            role="martin"
            x={960}
            y={892}
            scale={1.12}
            facing={1}
            expression="guilty"
            frame={frame}
            lean={8}
            headTilt={6}
            rightArm={{ shoulder: 8, elbow: -18 }}
          />
          <text x="960" y="210" textAnchor="middle" fontFamily={HAND_FONT} fontSize="58" fontWeight="700" fill="#FDE68A" opacity={pop * 0.85}>
            «Si dices que no, eres egoísta...»
          </text>
        </g>
      );
    }

    // #20 — Dos siluetas alejándose cuando alguien dibuja una línea en el suelo
    case 'tg_ch1_boundary_fear': {
      const walkAway = t * 230;
      return (
        <g>
          <ClockTownBackdrop frame={frame} mood="fog" showTower={false} mistOpacity={0.24} />
          {/* Línea brillante de límite en el suelo */}
          <line x1="960" y1="790" x2="960" y2="1060" stroke="#F59E0B" strokeWidth="8" strokeDasharray="16 10" />
          <TimeGiverCharacter
            role="martin"
            x={720}
            y={886}
            scale={1.55}
            facing={1}
            expression="guilty"
            frame={frame}
            lookX={0.8}
          />
          <TownSilhouette x={1220 + walkAway} y={880} scale={1.45} facing={1} hasHat opacity={Math.max(0.2, 0.88 - t * 0.65)} />
          <TownSilhouette x={1380 + walkAway * 1.15} y={885} scale={1.4} facing={1} opacity={Math.max(0.15, 0.82 - t * 0.65)} />
        </g>
      );
    }

    // #22 — Martín haciéndose pequeño al borde de una banca para que otros quepan cómodos
    case 'tg_ch1_disappear_chair': {
      return (
        <g>
          <ClockTownBackdrop frame={frame} mood="night" mistOpacity={0.2} />
          <StoneBenchProp x={960} y={860} scale={1.48} />
          <TownSilhouette x={840} y={825} scale={1.45} facing={1} hasHat opacity={0.9} />
          <TownSilhouette x={1060} y={825} scale={1.45} facing={-1} opacity={0.9} />
          {/* Martín apretado al extremo derecho y encogido */}
          <TimeGiverCharacter
            role="martin"
            x={1330}
            y={860}
            scale={1.22}
            facing={-1}
            expression="guilty"
            frame={frame}
            lean={-10}
            fadeOpacity={0.84}
          />
        </g>
      );
    }

    // #23 — Martín corriendo a tiempo para otros mientras su propia silla queda vacía
    case 'tg_ch1_late_for_self': {
      return (
        <g>
          <InteriorBackdrop wallColor="#131823" windowX={1420} />
          {/* Mesa y silla vacía de Martín a la izquierda */}
          <g transform="translate(460 810)">
            <rect x="-150" y="-130" width="300" height="24" rx="5" fill="#4A3222" stroke={TG_INK} strokeWidth="4" />
            <rect x="-130" y="-106" width="18" height="106" fill="#322116" stroke={TG_INK} strokeWidth="4" />
            <rect x="112" y="-106" width="18" height="106" fill="#322116" stroke={TG_INK} strokeWidth="4" />
            <PocketWatchProp x={0} y={-152} scale={1.6} hoursLeft={5} frame={frame} />
          </g>
          {/* Martín corriendo apresurado hacia la puerta a la derecha */}
          <WoodenDoorProp x={1600} y={820} openAmount={0.75} scale={0.95} />
          <TimeGiverCharacter
            role="martin"
            x={980 + t * 360}
            y={878}
            scale={1.52}
            facing={1}
            expression="tired"
            frame={frame}
            lean={12}
            walkPhase={frame * 0.34}
            holdCoin
            rightArm={{ shoulder: -54, elbow: -20 }}
          />
        </g>
      );
    }

    // #24 — Vecinos en la plaza aplaudiendo a Martín con sus propios relojes bien guardados
    case 'tg_ch1_plaza_applause': {
      const clap = Math.abs(Math.sin(frame * 0.45));
      return (
        <g>
          <ClockTownBackdrop frame={frame} mood="night" towerHour={6} mistOpacity={0.16} warmGlow={0.28} />
          {[420, 620, 1300, 1500].map((vx, i) => (
            <g key={i}>
              <TownSilhouette x={vx} y={872} scale={1.38} facing={vx < 960 ? 1 : -1} hasHat={i % 2 === 0} />
              {/* Onditas sutiles de aplauso */}
              <path
                d={`M ${vx + (vx < 960 ? 48 : -48)} ${705 - clap * 10} l 18 -14 m -6 24 l 22 -6`}
                stroke="#FDE68A"
                strokeWidth="4"
                strokeLinecap="round"
                opacity={0.4 + clap * 0.5}
              />
            </g>
          ))}
          <TimeGiverCharacter
            role="martin"
            x={960}
            y={885}
            scale={1.55}
            facing={1}
            expression="kind"
            frame={frame}
            holdWatch
            watchHours={7}
          />
        </g>
      );
    }

    // #25 — Detalle de 3 bolsillos ajenos cerrados con cadenas doradas intactas
    case 'tg_ch1_guarded_watches': {
      return (
        <g>
          <rect x="0" y="0" width="1920" height="1080" fill="#0B0F18" />
          {[420, 960, 1500].map((px, i) => (
            <g key={i} transform={`translate(${px} 540)`}>
              {/* Tela de chaleco/abrigo ajeno */}
              <rect x="-185" y="-260" width="370" height="520" rx="22" fill={i === 1 ? '#4C1D2A' : '#1E2534'} stroke={TG_INK} strokeWidth="6" />
              {/* Bolsillo abotonado cerrado */}
              <path d="M -110 -10 L 110 -10 L 110 155 C 110 185, -110 185, -110 155 Z" fill="#111622" stroke={TG_INK} strokeWidth="5" />
              <path d="M -115 -14 L 115 -14 L 95 45 L -95 45 Z" fill="#2A3346" stroke={TG_INK} strokeWidth="4.5" />
              <circle cx="0" cy="20" r="10" fill="#D99B26" stroke={TG_INK} strokeWidth="3" />
              {/* Cadena dorada brillante e intacta */}
              <path d="M -95 -12 Q 0 115, 130 -95" fill="none" stroke="#FBBF24" strokeWidth="7" strokeLinecap="round" />
              <PocketWatchProp x={0} y={-135} scale={2.4} hoursLeft={12} frame={frame} />
            </g>
          ))}
        </g>
      );
    }

    // #26 — Martín sonriendo solo bajo un farol confundiendo aplauso con cariño
    case 'tg_ch1_applause_vs_love': {
      return (
        <g>
          <ClockTownBackdrop frame={frame} mood="night" showTower={false} mistOpacity={0.22} showLampX={[960]} />
          <polygon points="960,468 740,860 1180,860" fill="#FEF08A" opacity="0.12" />
          <TimeGiverCharacter
            role="martin"
            x={960}
            y={892}
            scale={1.68}
            facing={1}
            expression="kind"
            frame={frame}
            holdWatch
            watchHours={6}
            rightArm={{ shoulder: -34, elbow: -20 }}
          />
        </g>
      );
    }
  }
};
