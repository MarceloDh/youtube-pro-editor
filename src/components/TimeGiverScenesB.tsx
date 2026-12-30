import React from 'react';
import { spring } from 'remotion';
import { PocketWatchProp, TimeCoinProp, TimeGiverCharacter } from './TimeGiverCharacters';
import {
  ClockTownBackdrop,
  HAND_FONT,
  InteriorBackdrop,
  SERIF_FONT,
  StoneBenchProp,
  StylizedHand,
  TG_INK,
  TownSilhouette,
  WoodenDoorProp,
} from './TimeGiverShared';

export type TimeGiverSceneIdB =
  // Capítulo II (11 SVG únicas)
  | 'tg_ch2_unlocked_door'
  | 'tg_ch2_queue_demands'
  | 'tg_ch2_watch_turning_grey'
  | 'tg_ch2_noon_three_hours'
  | 'tg_ch2_hunched_bags'
  | 'tg_ch2_dusty_workshop'
  | 'tg_ch2_shopwindow_stop'
  | 'tg_ch2_transparent_reflection'
  | 'tg_ch2_modern_midnight_msg'
  | 'tg_ch2_carrying_other_stones'
  | 'tg_ch2_mask_good_person'
  // Capítulo III primera mitad (9 SVG únicas)
  | 'tg_ch3_fifteen_min_macro'
  | 'tg_ch3_cross_cold_street'
  | 'tg_ch3_knock_aurelio_door'
  | 'tg_ch3_crack_in_door'
  | 'tg_ch3_door_slams_shut'
  | 'tg_ch3_plaza_walk_ghost'
  | 'tg_ch3_ghost_through_mist'
  | 'tg_ch3_wet_bench_alone'
  | 'tg_ch3_sofia_arrives';

export const renderTimeGiverSceneB = (
  sceneId: TimeGiverSceneIdB,
  frame: number,
  fps: number,
  t: number
): React.ReactNode => {
  const pop = spring({ frame: Math.max(0, frame - 4), fps, config: { damping: 14, stiffness: 135 } });
  const pulse = Math.sin(frame * 0.25);

  switch (sceneId) {
    // #28 — Plano detalle de puerta sin cerrojo abriéndose sola con muchas manos entrando desde siluetas detrás
    case 'tg_ch2_unlocked_door': {
      const open = spring({ frame: Math.max(0, frame - 6), fps, config: { damping: 16, stiffness: 100 } });
      return (
        <g>
          <InteriorBackdrop wallColor="#121722" windowX={0} />
          <WoodenDoorProp x={960} y={840} openAmount={0.2 + open * 0.72} scale={1.18} lightBehind />
          {/* Siluetas de vecinos asomándose en el marco derecho para que los brazos salgan de cuerpos reales */}
          <g opacity={0.35 + open * 0.55}>
            <TownSilhouette x={1350} y={850} scale={1.85} facing={-1} hasHat opacity={0.9} />
            <TownSilhouette x={1495} y={870} scale={1.95} facing={-1} opacity={0.82} />
          </g>
          {/* Brazos entrando desde el umbral pidiendo */}
          {[
            { y: 465, d: 10, rot: -6 },
            { y: 560, d: 18, rot: 3 },
            { y: 655, d: 26, rot: 10 },
          ].map((h, i) => {
            const p = spring({ frame: Math.max(0, frame - h.d), fps, config: { damping: 14, stiffness: 130 } });
            return (
              <StylizedHand
                key={i}
                x={1340 - p * 235}
                y={h.y}
                rotation={h.rot}
                scale={0.95}
                sleeve={i === 1 ? '#5C1E2B' : '#1E2534'}
                skin="#D9B69E"
                flipX
                noShoulder
              />
            );
          })}
        </g>
      );
    }

    // #29 — Fila de vecinos frente a Martín estirando manos pidiendo monedas
    case 'tg_ch2_queue_demands': {
      return (
        <g>
          <ClockTownBackdrop frame={frame} mood="fog" towerHour={11} mistOpacity={0.24} />
          <TimeGiverCharacter
            role="martin"
            x={520}
            y={885}
            scale={1.55}
            facing={1}
            expression="tired"
            frame={frame}
            lean={6}
            holdCoin
            rightArm={{ shoulder: -52, elbow: -22 }}
          />
          <TimeGiverCharacter
            role="aurelio"
            x={980}
            y={880}
            scale={1.52}
            facing={-1}
            expression="demanding"
            frame={frame}
            rightArm={{ shoulder: -64, elbow: -16 }}
          />
          <TownSilhouette x={1220} y={874} scale={1.42} facing={-1} hasHat opacity={0.85} />
          <TownSilhouette x={1440} y={870} scale={1.36} facing={-1} opacity={0.75} />
          <TownSilhouette x={1650} y={866} scale={1.28} facing={-1} hasHat opacity={0.62} />
        </g>
      );
    }

    // #30 — Macro del reloj de Martín perdiendo color dorado y tornándose gris metálico
    case 'tg_ch2_watch_turning_grey': {
      const hours = Math.max(2.2, 10.5 - t * 8.2);
      return (
        <g>
          <rect x="0" y="0" width="1920" height="1080" fill="#080B12" />
          <circle cx="960" cy="520" r="320" fill="#64748B" opacity={0.08 + t * 0.08} />
          <PocketWatchProp x={960} y={520} scale={10.2} hoursLeft={hours} frame={frame} />
        </g>
      );
    }

    // #33 — Reloj de la torre marcando las 12:00 mientras el reloj de Martín ya marca solo 3h
    case 'tg_ch2_noon_three_hours': {
      return (
        <g>
          <ClockTownBackdrop frame={frame} mood="fog" towerHour={12} mistOpacity={0.22} />
          {/* Lupa circular en primer plano comparando sus 3 horas restantes */}
          <g transform="translate(1360 470)">
            <circle cx="0" cy="0" r="190" fill="#0F1522" stroke="#94A3B8" strokeWidth="6" />
            <PocketWatchProp x={0} y={10} scale={5.2} hoursLeft={3} frame={frame} />
            <text x="0" y="238" textAnchor="middle" fontFamily={SERIF_FONT} fontSize="42" fontWeight="700" fill="#FCA5A5">
              Solo 3 horas...
            </text>
          </g>
          <TimeGiverCharacter
            role="martin"
            x={640}
            y={892}
            scale={1.58}
            facing={1}
            expression="tired"
            frame={frame}
            lean={8}
            headTilt={10}
            holdWatch
            watchHours={3}
          />
        </g>
      );
    }

    // #34 — Martín caminando encorvado cargando cajas y papeles ajenos con ojeras
    case 'tg_ch2_hunched_bags': {
      const wx = 440 + t * 380;
      return (
        <g>
          <ClockTownBackdrop frame={frame} mood="fog" towerHour={5} mistOpacity={0.26} />
          {/* Pila pesada de cajas y carpetas ajenas en los brazos de Martín */}
          <TimeGiverCharacter
            role="martin"
            x={wx}
            y={895}
            scale={1.65}
            facing={1}
            expression="tired"
            frame={frame}
            lean={14}
            headTilt={8}
            walkPhase={frame * 0.14}
            rightArm={{ shoulder: -58, elbow: -38 }}
          />
          <g transform={`translate(${(wx + 95).toFixed(1)} ${(705 + Math.abs(Math.sin(frame * 0.14)) * -5).toFixed(1)})`}>
            <rect x="-56" y="-42" width="112" height="62" rx="6" fill="#6B4F37" stroke={TG_INK} strokeWidth="4" />
            <rect x="-48" y="-96" width="96" height="54" rx="5" fill="#7D5E42" stroke={TG_INK} strokeWidth="4" />
            <rect x="-40" y="-128" width="82" height="32" rx="3" fill="#CBD5E1" stroke={TG_INK} strokeWidth="3.5" />
            <line x1="-26" y1="-116" x2="26" y2="-116" stroke={TG_INK} strokeWidth="2.5" />
          </g>
        </g>
      );
    }

    // #35 — Interior del taller propio de Martín lleno de polvo, herramientas quietas y telarañas
    case 'tg_ch2_dusty_workshop': {
      return (
        <g>
          <InteriorBackdrop wallColor="#11151F" floorColor="#181310" windowX={1380} windowTint="#1E293B" warmLamp={false} />
          {/* Banco de carpintero/relojero cubierto de polvo */}
          <g transform="translate(820 810)">
            <rect x="-360" y="-180" width="720" height="36" rx="6" fill="#3D2B1F" stroke={TG_INK} strokeWidth="5" />
            <rect x="-320" y="-144" width="28" height="144" fill="#2A1D15" stroke={TG_INK} strokeWidth="4.5" />
            <rect x="292" y="-144" width="28" height="144" fill="#2A1D15" stroke={TG_INK} strokeWidth="4.5" />
            {/* Herramientas quietas + lámpara apagada */}
            <rect x="-240" y="-212" width="120" height="32" rx="5" fill="#64748B" stroke={TG_INK} strokeWidth="4" />
            <circle cx="150" cy="-215" r="36" fill="#334155" stroke={TG_INK} strokeWidth="4" />
            <rect x="132" y="-270" width="36" height="55" fill="#475569" stroke={TG_INK} strokeWidth="3.5" />
          </g>
          {/* Telarañas en las esquinas */}
          <g stroke="#CBD5E1" strokeWidth="2.5" opacity="0.48" fill="none">
            <path d="M 0 0 L 290 0 M 0 0 L 230 140 M 0 0 L 140 240 M 0 0 L 0 290" />
            <path d="M 90 0 Q 75 65, 0 90 M 180 0 Q 150 130, 0 180 M 255 0 Q 210 190, 0 255" />
            <path d="M 1920 0 L 1640 0 M 1920 0 L 1700 135 M 1920 0 L 1790 230" />
            <path d="M 1830 0 Q 1845 70, 1920 95 M 1730 0 Q 1765 140, 1920 190" />
          </g>
        </g>
      );
    }

    // #37 — Martín en martes de niebla deteniéndose frente a un escaparate iluminado
    case 'tg_ch2_shopwindow_stop': {
      return (
        <g>
          <ClockTownBackdrop frame={frame} mood="fog" showTower={false} mistOpacity={0.32} />
          {/* Escaparate iluminado a la derecha */}
          <g transform="translate(1060 220)">
            <rect x="0" y="0" width="660" height="590" rx="8" fill="#1E293B" stroke={TG_INK} strokeWidth="7" />
            <rect x="26" y="26" width="608" height="538" fill="#2A394F" stroke={TG_INK} strokeWidth="4" />
            {/* Reflejos diagonales del vidrio */}
            <polygon points="80,26 170,26 60,564 26,564" fill="#E2E8F0" opacity="0.12" />
            <polygon points="240,26 285,26 175,564 130,564" fill="#E2E8F0" opacity="0.08" />
            {/* Reflejo muy tenue de Martín dentro del vidrio */}
            <TimeGiverCharacter
              role="martin"
              x={310}
              y={530}
              scale={1.42}
              facing={-1}
              expression="empty"
              frame={frame}
              fadeOpacity={0.28}
              noFloorShadow
            />
          </g>
          <TimeGiverCharacter
            role="martin"
            x={820}
            y={892}
            scale={1.68}
            facing={1}
            expression="empty"
            frame={frame}
            lookX={0.8}
          />
        </g>
      );
    }

    // #38 — Primer plano impactante: en el vidrio, el reflejo de Martín es casi transparente
    case 'tg_ch2_transparent_reflection': {
      const fade = Math.max(0.18, 0.42 - t * 0.22);
      return (
        <g>
          <rect x="0" y="0" width="1920" height="1080" fill="#101826" />
          {/* Marco del escaparate */}
          <rect x="110" y="80" width="1700" height="920" fill="#1C283B" stroke={TG_INK} strokeWidth="10" />
          <polygon points="260,80 420,80 180,1000 110,1000" fill="#E2E8F0" opacity="0.08" />
          <polygon points="1340,80 1440,80 1200,1000 1100,1000" fill="#E2E8F0" opacity="0.06" />
          {/* Reflejo casi fantasma en primer plano gigante */}
          <TimeGiverCharacter
            role="martin"
            x={960}
            y={1145}
            scale={3.35}
            facing={1}
            expression="empty"
            frame={frame}
            fadeOpacity={fade}
            noFloorShadow
          />
        </g>
      );
    }

    // #40 — Plano simbólico moderno: personaje cansado respondiendo mensaje de noche con interfaz de celular profesional
    case 'tg_ch2_modern_midnight_msg': {
      const replyIn = spring({ frame: Math.max(0, frame - 26), fps, config: { damping: 16, stiffness: 140 } });
      return (
        <g>
          <InteriorBackdrop wallColor="#0B0F1A" floorColor="#12141E" windowX={1520} windowTint="#060912" warmLamp={false} />
          {/* Brillo frío azul de pantalla iluminando el rostro cansado de Martín */}
          <polygon points="1080,540 680,260 680,860" fill="#38BDF8" opacity="0.16" />
          <TimeGiverCharacter
            role="martin"
            x={640}
            y={965}
            scale={2.25}
            facing={1}
            expression="tired"
            frame={frame}
            lean={8}
            lookX={0.85}
            lookY={0.25}
            rightArm={{ shoulder: -54, elbow: -34 }}
          />
          {/* Celular moderno en modo oscuro (interfaz limpia tipo mensajería real) */}
          <g transform={`translate(1070 ${(195 + (1 - pop) * 28).toFixed(1)})`} opacity={pop}>
            {/* Sombra externa */}
            <rect x="14" y="18" width="464" height="690" rx="52" fill="#020617" opacity="0.68" />
            {/* Chasis metálico del smartphone */}
            <rect x="0" y="0" width="464" height="690" rx="50" fill="#1E293B" stroke="#475569" strokeWidth="5" />
            {/* Pantalla OLED oscura */}
            <rect x="16" y="16" width="432" height="658" rx="38" fill="#0B1220" stroke="#0F172A" strokeWidth="3" />
            {/* Dynamic island / notch */}
            <rect x="172" y="28" width="120" height="24" rx="12" fill="#020617" />
            {/* Barra de estado: 00:42 + señal + batería */}
            <text x="48" y="47" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="20" fontWeight="700" fill="#E2E8F0">
              00:42
            </text>
            <g transform="translate(352 33)">
              <rect x="0" y="8" width="5" height="8" rx="1" fill="#94A3B8" />
              <rect x="8" y="5" width="5" height="11" rx="1" fill="#94A3B8" />
              <rect x="16" y="2" width="5" height="14" rx="1" fill="#E2E8F0" />
              <rect x="30" y="2" width="32" height="14" rx="3" fill="none" stroke="#94A3B8" strokeWidth="2" />
              <rect x="33" y="5" width="10" height="8" rx="1" fill="#EF4444" />
            </g>

            {/* Header del chat */}
            <rect x="16" y="68" width="432" height="78" fill="#111A2E" />
            <line x1="16" y1="146" x2="448" y2="146" stroke="#1E293B" strokeWidth="2" />
            <circle cx="66" cy="107" r="24" fill="#5C1E2B" stroke="#94A3B8" strokeWidth="2" />
            <text x="66" y="115" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="20" fontWeight="700" fill="#FEF3C7">
              DA
            </text>
            <text x="106" y="102" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="23" fontWeight="700" fill="#F8FAFC">
              Trabajo · Urgente
            </text>
            <circle cx="112" cy="124" r="5" fill="#22C55E" />
            <text x="124" y="130" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="17" fill="#94A3B8">
              en línea ahora
            </text>

            {/* Pill de fecha */}
            <rect x="184" y="168" width="96" height="30" rx="15" fill="#172033" />
            <text x="232" y="189" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="16" fill="#94A3B8">
              HOY
            </text>

            {/* Burbuja entrante (izquierda) */}
            <g transform="translate(36 222)">
              <rect x="0" y="0" width="328" height="122" rx="20" fill="#1E293B" />
              <text x="22" y="42" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="23" fontWeight="600" fill="#F8FAFC">
                Martín, ¿puedes revisar
              </text>
              <text x="22" y="74" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="23" fontWeight="600" fill="#F8FAFC">
                esto hoy mismo? Es corto.
              </text>
              <text x="306" y="106" textAnchor="end" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="16" fill="#94A3B8">
                00:41
              </text>
            </g>

            {/* Burbuja saliente (derecha — entra con spring) */}
            <g transform={`translate(98 ${(376 + (1 - replyIn) * 18).toFixed(1)})`} opacity={replyIn}>
              <rect x="0" y="0" width="330" height="118" rx="20" fill="#0F4C5C" stroke="#38BDF8" strokeWidth="1.8" />
              <text x="22" y="42" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="23" fontWeight="600" fill="#FAF6EE">
                ¡Sí, claro! Sin problema,
              </text>
              <text x="22" y="74" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="23" fontWeight="600" fill="#FAF6EE">
                lo veo ahora mismo :)
              </text>
              <text x="292" y="102" textAnchor="end" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="16" fill="#BAE6FD">
                00:42 ✓✓
              </text>
            </g>

            {/* Barra de entrada inferior */}
            <rect x="34" y="592" width="332" height="54" rx="27" fill="#172033" stroke="#28354D" strokeWidth="2" />
            <text x="60" y="626" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="19" fill="#64748B">
              Escribe un mensaje...
            </text>
            <circle cx="404" cy="619" r="26" fill="#0284C7" />
            <polygon points="396,608 418,619 396,630" fill="#F8FAFC" />
          </g>
        </g>
      );
    }

    // #41 — Silueta cargando problemas ajenos para evitar 5 segundos de incomodidad
    case 'tg_ch2_carrying_other_stones': {
      const wobble = Math.sin(frame * 0.24) * 3;
      return (
        <g>
          <ClockTownBackdrop frame={frame} mood="fog" showTower={false} mistOpacity={0.28} />
          <TimeGiverCharacter
            role="martin"
            x={960}
            y={905}
            scale={1.72}
            facing={1}
            expression="tired"
            frame={frame}
            lean={16}
            fadeOpacity={0.72}
          />
          {/* Roca gigante simbólica sobre la espalda */}
          <g transform={`translate(935 ${(530 + wobble).toFixed(1)})`}>
            <path
              d="M -210 95 C -235 -35, -125 -150, 20 -145 C 165 -140, 240 -25, 205 95 C 150 130, -145 135, -210 95 Z"
              fill="#273042"
              stroke={TG_INK}
              strokeWidth="6"
            />
            <path d="M -170 55 C -180 -35, -90 -115, 20 -115 L -30 95 Z" fill="#1A2130" />
            <text x="0" y="12" textAnchor="middle" fontFamily={SERIF_FONT} fontSize="42" fontWeight="700" fill="#CBD5E1">
              Problemas ajenos
            </text>
          </g>
        </g>
      );
    }

    // #42 — Martín sosteniendo una máscara sonriente frente a su rostro agotado
    case 'tg_ch2_mask_good_person': {
      const lift = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 16, stiffness: 110 } });
      return (
        <g>
          <rect x="0" y="0" width="1920" height="1080" fill="#0A0E17" />
          <TimeGiverCharacter
            role="martin"
            x={960}
            y={1125}
            scale={3.05}
            facing={1}
            expression="empty"
            frame={frame}
            noFloorShadow
          />
          {/* Máscara sonriente desplazándose ligeramente a un costado para revelar las ojeras */}
          <g transform={`translate(${(960 + lift * 245).toFixed(1)} 565) rotate(${(lift * 12).toFixed(1)})`}>
            <line x1="0" y1="120" x2="0" y2="340" stroke="#78350F" strokeWidth="14" strokeLinecap="round" />
            <ellipse cx="0" cy="0" rx="115" ry="125" fill="#FAF6EE" stroke={TG_INK} strokeWidth="6" />
            <circle cx="-38" cy="-24" r="11" fill={TG_INK} />
            <circle cx="38" cy="-24" r="11" fill={TG_INK} />
            <path d="M -46 32 Q 0 74, 46 32" fill="none" stroke={TG_INK} strokeWidth="8" strokeLinecap="round" />
          </g>
        </g>
      );
    }

    // #44 — Macro del reloj de Martín con solo 15 minutos y aguja temblando
    case 'tg_ch3_fifteen_min_macro': {
      return (
        <g>
          <rect x="0" y="0" width="1920" height="1080" fill="#060910" />
          <circle cx="960" cy="520" r="240" fill="#DC2626" opacity={0.08 + Math.abs(pulse) * 0.08} />
          <PocketWatchProp x={960} y={520} scale={10.5} hoursLeft={0.35} frame={frame} />
          <text x="960" y="880" textAnchor="middle" fontFamily={SERIF_FONT} fontSize="58" fontWeight="700" fill="#FCA5A5">
            00:15 restantes
          </text>
        </g>
      );
    }

    // #46 — Martín débil cruzando la calle helada hacia la casa de Don Aurelio
    case 'tg_ch3_cross_cold_street': {
      return (
        <g>
          <ClockTownBackdrop frame={frame} mood="fog" towerHour={11} mistOpacity={0.34} showLampX={[340, 1520]} />
          <TimeGiverCharacter
            role="martin"
            x={460 + t * 440}
            y={892}
            scale={1.48}
            facing={1}
            expression="empty"
            frame={frame}
            lean={12}
            walkPhase={frame * 0.13}
            fadeOpacity={0.62}
            holdWatch
            watchHours={0.3}
          />
        </g>
      );
    }

    // #47 — Mano temblorosa de Martín golpeando la puerta grande de Don Aurelio
    case 'tg_ch3_knock_aurelio_door': {
      const tremble = Math.sin(frame * 1.1) * 4;
      const knockX = frame % 26 < 8 ? 38 : 0;
      return (
        <g>
          <ClockTownBackdrop frame={frame} mood="night" showTower={false} mistOpacity={0.22} />
          <rect x="920" y="100" width="1020" height="820" fill="#21161C" stroke={TG_INK} strokeWidth="7" />
          <WoodenDoorProp x={1320} y={910} openAmount={0} scale={1.38} />
          <StylizedHand
            x={1010 + knockX + tremble}
            y={540 + tremble * 0.5}
            rotation={-6}
            scale={1.65}
            sleeve="#2E3642"
            vest="#A8742A"
          />
        </g>
      );
    }

    // #48 — Don Aurelio abre apenas una rendija; se ve su reloj rebosante de luz dorada
    case 'tg_ch3_crack_in_door': {
      const crack = spring({ frame: Math.max(0, frame - 4), fps, config: { damping: 16, stiffness: 120 } });
      return (
        <g>
          <ClockTownBackdrop frame={frame} mood="night" showTower={false} mistOpacity={0.22} />
          <rect x="820" y="160" width="1120" height="680" fill="#1F151B" stroke={TG_INK} strokeWidth="6" />
          <WoodenDoorProp x={1150} y={840} openAmount={0.28 * crack} scale={1.15} lightBehind />
          {/* Don Aurelio asomándose con reloj rebosante */}
          <TimeGiverCharacter
            role="aurelio"
            x={1160}
            y={868}
            scale={1.65}
            facing={-1}
            expression="demanding"
            frame={frame}
            holdWatch
            watchHours={12}
            rightArm={{ shoulder: -54, elbow: -20 }}
          />
          <TimeGiverCharacter
            role="martin"
            x={640}
            y={885}
            scale={1.58}
            facing={1}
            expression="empty"
            frame={frame}
            fadeOpacity={0.58}
          />
        </g>
      );
    }

    // #49 — Puerta cerrándose en la cara de Martín; golpe seco + sombra fría
    case 'tg_ch3_door_slams_shut': {
      const slam = spring({ frame: Math.max(0, frame - 6), fps, config: { damping: 12, stiffness: 220 } });
      return (
        <g>
          <ClockTownBackdrop frame={frame} mood="night" showTower={false} mistOpacity={0.26} />
          <rect x="960" y="150" width="980" height="700" fill="#1A1217" stroke={TG_INK} strokeWidth="6" />
          <WoodenDoorProp x={1220} y={850} openAmount={Math.max(0, 0.35 * (1 - slam))} scale={1.18} lightBehind />
          {/* Líneas de golpe seco al cerrarse */}
          {slam > 0.7 ? (
            <g stroke="#E2E8F0" strokeWidth="6" strokeLinecap="round" opacity={Math.max(0, 1 - (frame - 16) / 14)}>
              <line x1="1060" y1="420" x2="1005" y2="380" />
              <line x1="1055" y1="510" x2="985" y2="510" />
              <line x1="1060" y1="600" x2="1005" y2="640" />
            </g>
          ) : null}
          <TimeGiverCharacter
            role="martin"
            x={690}
            y={888}
            scale={1.64}
            facing={1}
            expression="empty"
            frame={frame}
            lean={-4}
            fadeOpacity={0.52}
          />
        </g>
      );
    }

    // #50 — Martín caminando por la plaza entre vecinos que pasan de largo sin mirarlo
    case 'tg_ch3_plaza_walk_ghost': {
      return (
        <g>
          <ClockTownBackdrop frame={frame} mood="fog" towerHour={11} mistOpacity={0.32} />
          <TownSilhouette x={340 + t * 280} y={862} scale={1.45} facing={1} hasHat opacity={0.9} />
          <TownSilhouette x={1560 - t * 320} y={872} scale={1.5} facing={-1} opacity={0.9} />
          <TownSilhouette x={1240 - t * 220} y={858} scale={1.34} facing={-1} hasHat opacity={0.82} />
          <TimeGiverCharacter
            role="martin"
            x={940}
            y={892}
            scale={1.56}
            facing={1}
            expression="empty"
            frame={frame}
            fadeOpacity={0.38}
            rightArm={{ shoulder: -44, elbow: -16 }}
          />
        </g>
      );
    }

    // #51 — Martín semitransparente fundiéndose con la niebla como una sombra más
    case 'tg_ch3_ghost_through_mist': {
      return (
        <g>
          <ClockTownBackdrop frame={frame} mood="fog" showTower={false} mistOpacity={0.46} />
          <TimeGiverCharacter
            role="martin"
            x={960 + t * 90}
            y={905}
            scale={1.85}
            facing={1}
            expression="empty"
            frame={frame}
            lean={8}
            fadeOpacity={Math.max(0.2, 0.36 - t * 0.14)}
            walkPhase={frame * 0.12}
          />
          <ellipse cx={960 - t * 140} cy="780" rx="980" ry="150" fill="#94A3B8" opacity="0.34" />
        </g>
      );
    }

    // #53 — Martín sentado encogido en un banco húmedo mirando su reloj casi muerto
    case 'tg_ch3_wet_bench_alone': {
      return (
        <g>
          <ClockTownBackdrop frame={frame} mood="night" showTower={false} mistOpacity={0.28} showLampX={[520]} />
          <StoneBenchProp x={960} y={860} scale={1.42} />
          <TimeGiverCharacter
            role="martin"
            x={920}
            y={858}
            scale={1.52}
            facing={1}
            expression="empty"
            frame={frame}
            lean={14}
            headTilt={16}
            holdWatch
            watchHours={0.25}
            fadeOpacity={0.54}
          />
        </g>
      );
    }

    // #54 — Sofía aparece caminando tranquila por el sendero con bufanda azul y dos tazas
    case 'tg_ch3_sofia_arrives': {
      return (
        <g>
          <ClockTownBackdrop frame={frame} mood="night" showTower={false} mistOpacity={0.22} warmGlow={0.22} showLampX={[1420]} />
          <StoneBenchProp x={640} y={860} scale={1.32} />
          <TimeGiverCharacter
            role="martin"
            x={600}
            y={858}
            scale={1.46}
            facing={1}
            expression="empty"
            frame={frame}
            lean={12}
            fadeOpacity={0.56}
          />
          <TimeGiverCharacter
            role="sofia"
            x={1380 - t * 340}
            y={882}
            scale={1.56}
            facing={-1}
            expression="concerned"
            frame={frame}
            holdMug
            walkPhase={frame * 0.16}
            rightArm={{ shoulder: -44, elbow: -26 }}
          />
        </g>
      );
    }
  }
};
