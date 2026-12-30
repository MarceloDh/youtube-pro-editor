import React from 'react';
import { spring } from 'remotion';
import { FONTS } from '../fonts';
import {
  H_INK,
  HotelCorridorBackdrop,
  HotelElevatorBackdrop,
  HotelRoomBackdrop,
  KeyholeOverlay,
} from './HotelBackdrops';
import { AnatomicalHandArm, HotelCharacter, OrnateMasterKey } from './HotelCharacters';

export type HotelSceneIdB =
  // Capítulo II (13 SVG únicas)
  | 'h_ch2_floor14_door'
  | 'h_ch2_floor14_balcony'
  | 'h_ch2_what_about_30'
  | 'h_ch2_press_up_button'
  | 'h_ch2_elevator_to_48'
  | 'h_ch2_floor48_piano'
  | 'h_ch2_drop_and_lift_bag'
  | 'h_ch2_fifty_floors_left'
  | 'h_ch2_escalation_triptych'
  | 'h_ch2_floor70_curtains'
  | 'h_ch2_thirty_tabs_browser'
  | 'h_ch2_postponed_desk'
  | 'h_ch2_one_foot_outside'
  // Capítulo III primera mitad (7 SVG únicas)
  | 'h_ch3_4am_clock_hall'
  | 'h_ch3_floor89_lonely_steps'
  | 'h_ch3_tired_travelers_pass'
  | 'h_ch3_comparing_doors'
  | 'h_ch3_elevator_hits_100'
  | 'h_ch3_trembling_key_100'
  | 'h_ch3_suite100_marble_gold';

export const renderHotelSceneB = (
  sceneId: HotelSceneIdB,
  frame: number,
  fps: number,
  t: number
): React.ReactNode => {
  const pop = spring({ frame: Math.max(0, frame - 4), fps, config: { damping: 14, stiffness: 135 } });
  const pulse = Math.sin(frame * 0.24);

  switch (sceneId) {
    // #28 — Piso 14: Julián abriendo la puerta 402
    case 'h_ch2_floor14_door':
      return (
        <g>
          <HotelCorridorBackdrop frame={frame} floorLabel="PISO 14 · 402" warmth={0.65} />
          <HotelCharacter
            role="julian"
            x={820 + t * 90}
            y={905}
            scale={1.58}
            facing={1}
            expression="curious"
            frame={frame}
            holdMasterKey
            holdSatchel
            rightArm={{ shoulder: -56, elbow: -20 }}
          />
        </g>
      );

    // #29 — Habitación del Piso 14 con balcón lunar y sábanas de lino
    case 'h_ch2_floor14_balcony':
      return (
        <g>
          <HotelRoomBackdrop frame={frame} variant="lux_14" />
          <HotelCharacter
            role="julian"
            x={640}
            y={892}
            scale={1.65}
            facing={1}
            expression="smile"
            frame={frame}
            holdSatchel
            holdMasterKey
          />
        </g>
      );

    // #30 — Primer plano dudando: "¿Cómo será el piso 30?"
    case 'h_ch2_what_about_30':
      return (
        <g>
          <HotelRoomBackdrop frame={frame} variant="lux_14" />
          <rect x="0" y="0" width="1920" height="1080" fill="#070A12" opacity="0.52" />
          <HotelCharacter role="julian" x={760} y={1135} scale={2.85} facing={1} expression="curious" frame={frame} lookY={-0.8} noFloorShadow />
          <text x="1360" y="420" textAnchor="middle" fontFamily={FONTS.handwritten} fontSize="60" fontWeight="700" fill="#FDE68A" opacity={pop}>
            «¿Cómo será el 30...?»
          </text>
        </g>
      );

    // #31 — Macro mano anatómica orgánica apretando el botón dorado "SUBIR ▲" del ascensor
    case 'h_ch2_press_up_button': {
      const press = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 12, stiffness: 180 } });
      return (
        <g>
          <rect x="0" y="0" width="1920" height="1080" fill="#0F1420" />
          {/* Placa de latón del panel de ascensor */}
          <rect x="1060" y="180" width="420" height="720" rx="26" fill="#2A1F18" stroke="#D99B26" strokeWidth="8" />
          <rect x="1095" y="215" width="350" height="650" rx="18" fill="#181211" stroke="#8B6424" strokeWidth="3.5" />
          {/* Botón SUBIR iluminándose */}
          <circle cx="1270" cy="440" r="88" fill="#F59E0B" opacity={0.14 + press * 0.34} />
          <circle cx="1270" cy="440" r="64" fill={press > 0.6 ? '#FEF08A' : '#B4822C'} stroke={H_INK} strokeWidth="6" />
          <polygon points="1270,404 1304,462 1236,462" fill={H_INK} />
          {/* Botón BAJAR apagado */}
          <circle cx="1270" cy="650" r="56" fill="#334155" stroke={H_INK} strokeWidth="5" />
          <polygon points="1270,682 1300,632 1240,632" fill="#0F172A" />
          <AnatomicalHandArm x={980 + press * 135} y={455} rotation={-4} scale={1.65} pose="reach" />
        </g>
      );
    }

    // #32 — Ascensor subiendo rápido hacia el piso 48
    case 'h_ch2_elevator_to_48':
      return (
        <g>
          <HotelElevatorBackdrop frame={frame} floorNum={14 + t * 34} rising />
          <HotelCharacter role="julian" x={960} y={892} scale={1.68} facing={1} expression="greedy" frame={frame} holdMasterKey holdSatchel lookY={-0.8} />
        </g>
      );

    // #34 — Piso 48: ventanales panorámicos y piano de cola
    case 'h_ch2_floor48_piano':
      return (
        <g>
          <HotelRoomBackdrop frame={frame} variant="lux_48" />
          <HotelCharacter role="julian" x={580} y={890} scale={1.62} facing={1} expression="curious" frame={frame} holdMasterKey holdSatchel />
        </g>
      );

    // #35 — Plano cerrado bajo al bolso sobre la alfombra (totalmente distinto a b033!)
    case 'h_ch2_drop_and_lift_bag': {
      const lift = t > 0.5 ? (t - 0.5) * 2 : 0;
      const bagY = 720 - lift * 155;
      return (
        <g>
          <rect x="0" y="0" width="1920" height="1080" fill="#12141E" />
          {/* Alfombra carmesí en plano bajo */}
          <rect x="0" y="680" width="1920" height="400" fill="#4C1722" stroke={H_INK} strokeWidth="6" />
          <line x1="0" y1="720" x2="1920" y2="720" stroke="#C9963B" strokeWidth="5" opacity="0.65" />
          {/* Sombra del bolso sobre la alfombra */}
          <ellipse cx="1020" cy="810" rx={170 - lift * 35} ry="28" fill="#05070B" opacity={0.55 - lift * 0.2} />
          {/* Mano orgánica bajando y volviendo a levantar el bolso de cuero */}
          <AnatomicalHandArm x={860} y={bagY - 125} rotation={12 - lift * 18} scale={1.55} pose="hold_key" />
          <g transform={`translate(1020 ${bagY.toFixed(1)})`}>
            <path d="M -68 -96 C -68 -148, 68 -148, 68 -96" fill="none" stroke="#3D2214" strokeWidth="18" strokeLinecap="round" />
            <rect x="-165" y="-96" width="330" height="205" rx="22" fill="#5A3620" stroke={H_INK} strokeWidth="7" />
            <rect x="-165" y="-96" width="330" height="72" rx="18" fill="#6E4328" stroke={H_INK} strokeWidth="6" />
            <rect x="-95" y="-42" width="28" height="48" rx="5" fill="#D99B26" stroke={H_INK} strokeWidth="4" />
            <rect x="67" y="-42" width="28" height="48" rx="5" fill="#D99B26" stroke={H_INK} strokeWidth="4" />
          </g>
        </g>
      );
    }

    // #36 — Ojo de cerradura centrado: texto "QUEDAN 50 PISOS" centrado limpiamente DENTRO del círculo sin recortes
    case 'h_ch2_fifty_floors_left':
      return (
        <g>
          <HotelCorridorBackdrop frame={frame} floorLabel="" warmth={0.55} />
          <KeyholeOverlay openScale={1.12} />
          <g transform="translate(960 442)">
            <rect x="-192" y="-38" width="384" height="76" rx="10" fill="#120E10" stroke="#F59E0B" strokeWidth="4" />
            <text x="0" y="12" textAnchor="middle" fontFamily={FONTS.serifDisplay} fontSize="32" fontWeight="700" fill="#FEF3C7">
              QUEDAN 50 PISOS
            </text>
          </g>
        </g>
      );

    // #38 — Triptych escalando Pisos 1 -> 48 -> 70 (subtítulos grandes >= 38px para legibilidad móvil)
    case 'h_ch2_escalation_triptych':
      return (
        <g>
          <rect x="0" y="0" width="1920" height="1080" fill="#080B14" />
          {[
            { x: 90, f: 'PISO 1', mood: 'peaceful' as const, note: 'Gratitud total' },
            { x: 690, f: 'PISO 48', mood: 'curious' as const, note: 'Dura 10 segundos' },
            { x: 1290, f: 'PISO 70', mood: 'tired' as const, note: 'Ya busca defectos' },
          ].map((c, i) => (
            <g key={i} transform={`translate(${c.x} 118)`}>
              <rect x="0" y="0" width="540" height="820" rx="18" fill="#131928" stroke={i === 2 ? '#64748B' : '#D99B26'} strokeWidth="4.5" />
              <text x="270" y="78" textAnchor="middle" fontFamily={FONTS.serifDisplay} fontSize="48" fontWeight="700" fill="#FEF3C7">{c.f}</text>
              <HotelCharacter role="julian" x={270} y={565} scale={1.98} facing={1} expression={c.mood} frame={frame} noFloorShadow />
              <text x="270" y="735" textAnchor="middle" fontFamily={FONTS.subtitle} fontSize="40" fontWeight="800" fill={i === 0 ? '#FDE68A' : '#FAF6EE'}>
                {c.note}
              </text>
            </g>
          ))}
        </g>
      );

    // #39 — Primer plano cerrado al rostro crítico de Julián inspeccionando pliegues de cortinas (distinto a b029!)
    case 'h_ch2_floor70_curtains':
      return (
        <g>
          <rect x="0" y="0" width="1920" height="1080" fill="#111726" />
          {/* Cortinas pesadas de terciopelo en primer plano a la derecha */}
          <g transform="translate(1220 0)">
            <rect x="0" y="0" width="700" height="1080" fill="#4C1D2B" stroke={H_INK} strokeWidth="6" />
            {[110, 240, 380, 530].map((cx, i) => (
              <path key={i} d={`M ${cx} 0 Q ${cx - 32} 540, ${cx + 18} 1080`} fill="none" stroke="#2D0F18" strokeWidth="18" opacity="0.72" />
            ))}
            <rect x="-24" y="0" width="38" height="1080" fill="#D99B26" opacity="0.65" />
          </g>
          <HotelCharacter role="julian" x={660} y={1145} scale={3.05} facing={1} expression="anxious" frame={frame} lookX={0.85} noFloorShadow />
          <text x="1550" y="340" textAnchor="middle" fontFamily={FONTS.handwritten} fontSize="54" fontWeight="700" fill="#FEF3C7" opacity={pop}>
            «No me convence el tono...»
          </text>
        </g>
      );

    // #40 — INNOVACIÓN MODERNA PRO: Interfaz elegante de 30 pestañas abiertas en laptop/streaming sin elegir película
    case 'h_ch2_thirty_tabs_browser':
      return (
        <g>
          <rect x="0" y="0" width="1920" height="1080" fill="#080C15" />
          <polygon points="1020,520 560,260 560,860" fill="#38BDF8" opacity="0.12" />
          <HotelCharacter role="julian" x={480} y={965} scale={2.15} facing={1} expression="tired" frame={frame} lookX={0.85} />
          {/* Pantalla laptop moderna modo oscuro con decenas de pestañas abiertas */}
          <g transform={`translate(860 ${(195 + (1 - pop) * 24).toFixed(1)})`} opacity={pop}>
            <rect x="0" y="0" width="880" height="580" rx="22" fill="#1E293B" stroke="#475569" strokeWidth="5" />
            <rect x="16" y="16" width="848" height="548" rx="14" fill="#0B1220" />
            {/* Barra saturada de 14 pestañas diminutas */}
            <rect x="16" y="16" width="848" height="44" rx="10" fill="#111A2E" />
            {Array.from({ length: 12 }, (_, i) => (
              <rect key={i} x={28 + i * 68} y="24" width="60" height="28" rx="6" fill={i === 11 ? '#1E293B' : '#172033'} stroke="#334155" strokeWidth="1.5" />
            ))}
            <text x="54" y="110" fontFamily={FONTS.subtitle} fontSize="28" fontWeight="700" fill="#F8FAFC">
              32 opciones abiertas · Sin elegir
            </text>
            {/* Grilla de tarjetas de catálogo que escrollean sin parar */}
            {[0, 1, 2].map((row) =>
              [0, 1, 2, 3].map((col) => (
                <rect
                  key={`${row}-${col}`}
                  x={52 + col * 198}
                  y={144 + row * 130}
                  width="176"
                  height="108"
                  rx="10"
                  fill={row === 1 && col === 2 ? '#1E3A5F' : '#172033'}
                  stroke={row === 1 && col === 2 ? '#F59E0B' : '#28354D'}
                  strokeWidth="2.5"
                />
              ))
            )}
          </g>
        </g>
      );

    // #41 — Escritorio con proyecto a medias esperando "la idea perfecta"
    case 'h_ch2_postponed_desk':
      return (
        <g>
          <rect x="0" y="0" width="1920" height="1080" fill="#0C101A" />
          <rect x="260" y="680" width="1400" height="36" rx="8" fill="#3B241C" stroke={H_INK} strokeWidth="5" />
          {/* Hoja en blanco con borrador tachado */}
          <g transform="translate(960 440)">
            <rect x="-220" y="-210" width="440" height="380" rx="8" fill="#FAF6EE" stroke={H_INK} strokeWidth="5" />
            <text x="0" y="-120" textAnchor="middle" fontFamily={FONTS.serifDisplay} fontSize="34" fontWeight="700" fill="#1E293B">
              Borrador v14...
            </text>
            <line x1="-150" y1="-60" x2="140" y2="-60" stroke="#94A3B8" strokeWidth="6" />
            <line x1="-150" y1="-20" x2="110" y2="-20" stroke="#94A3B8" strokeWidth="6" />
            <line x1="-165" y1="-40" x2="165" y2="-40" stroke="#EF4444" strokeWidth="6" />
            <text x="0" y="74" textAnchor="middle" fontFamily={FONTS.handwritten} fontSize="34" fontWeight="700" fill="#475569">
              «Esperando la idea perfecta»
            </text>
          </g>
        </g>
      );

    // #42 — Un pie fuera de la puerta en un vínculo (Julián mirando hacia afuera mientras Elena espera adentro)
    case 'h_ch2_one_foot_outside':
      return (
        <g>
          <HotelRoomBackdrop frame={frame} variant="cozy_101" />
          <HotelCharacter role="elena" x={1220} y={880} scale={1.58} facing={-1} expression="tired" frame={frame} />
          {/* Marco de puerta abierta a la izquierda con Julián mirando afuera */}
          <rect x="260" y="180" width="260" height="635" fill="#090D16" stroke="#C9963B" strokeWidth="6" />
          <HotelCharacter role="julian" x={450} y={885} scale={1.62} facing={-1} expression="anxious" frame={frame} holdSatchel holdMasterKey />
        </g>
      );

    // #44 — 4:00 AM: Reloj de pasillo Art-Deco marcando las 4:00 en silencio frío
    case 'h_ch3_4am_clock_hall':
      return (
        <g>
          <HotelCorridorBackdrop frame={frame} floorLabel="04:00 AM" warmth={0.25} />
          <circle cx="960" cy="540" r="175" fill="#0F1522" stroke="#C9963B" strokeWidth="8" />
          <circle cx="960" cy="540" r="148" fill="#182032" stroke={H_INK} strokeWidth="4" />
          <line x1="960" y1="540" x2="960" y2="425" stroke="#FAF6EE" strokeWidth="8" strokeLinecap="round" />
          <line x1="960" y1="540" x2="1045" y2="590" stroke="#F59E0B" strokeWidth="10" strokeLinecap="round" />
          <circle cx="960" cy="540" r="12" fill="#FDE68A" />
        </g>
      );

    // #45 — Piso 89: Pasos solitarios de Julián sobre la alfombra carmesí
    case 'h_ch3_floor89_lonely_steps':
      return (
        <g>
          <HotelCorridorBackdrop frame={frame} floorLabel="PISO 89" warmth={0.3} />
          <HotelCharacter
            role="julian"
            x={960}
            y={930 - t * 90}
            scale={1.55 - t * 0.16}
            facing={1}
            expression="empty"
            frame={frame}
            lean={8}
            holdSatchel
            holdMasterKey
            walkPhase={frame * 0.14}
          />
        </g>
      );

    // #46 — Otros huéspedes detallados (0 blobs!) cruzándose en el pasillo con ojeras y llave maestra
    case 'h_ch3_tired_travelers_pass':
      return (
        <g>
          <HotelCorridorBackdrop frame={frame} floorLabel="PISO 92" warmth={0.28} />
          <HotelCharacter
            role="guest_coat"
            x={540 + t * 140}
            y={902}
            scale={1.55}
            facing={1}
            expression="empty"
            frame={frame}
            lean={10}
            holdSatchel
            holdMasterKey
            walkPhase={frame * 0.13}
          />
          <HotelCharacter
            role="julian"
            x={1010}
            y={910}
            scale={1.62}
            facing={-1}
            expression="empty"
            frame={frame}
            holdSatchel
            holdMasterKey
          />
          <HotelCharacter
            role="guest_coat"
            x={1450 - t * 130}
            y={898}
            scale={1.48}
            facing={-1}
            expression="tired"
            frame={frame}
            holdSatchel
            holdMasterKey
            walkPhase={frame * 0.13 + 1.5}
          />
        </g>
      );

    // #48 — Dos viajeros frente a dos puertas entreabiertas comparando sin atreverse a cerrar
    case 'h_ch3_comparing_doors':
      return (
        <g>
          <HotelCorridorBackdrop frame={frame} floorLabel="PISO 96" warmth={0.32} />
          <HotelCharacter role="julian" x={660} y={895} scale={1.62} facing={-1} expression="anxious" frame={frame} holdMasterKey lookX={0.8} />
          <HotelCharacter role="guest_coat" x={1260} y={895} scale={1.6} facing={1} expression="empty" frame={frame} holdMasterKey lookX={-0.8} />
        </g>
      );

    // #49 — El indicador del ascensor llega y se clava exactamente en PISO 100
    case 'h_ch3_elevator_hits_100': {
      const f100 = t < 0.3 ? 95 + (t / 0.3) * 5 : 100;
      return (
        <g>
          <HotelElevatorBackdrop frame={frame} floorNum={f100} rising={t < 0.3} />
          <HotelCharacter role="julian" x={960} y={892} scale={1.68} facing={1} expression="anxious" frame={frame} holdMasterKey holdSatchel />
        </g>
      );
    }

    // #50 — Macro mano anatómica orgánica temblando metiendo la llave en la puerta 1000
    case 'h_ch3_trembling_key_100': {
      const tremble = Math.sin(frame * 1.4) * 3.5;
      const push = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 16, stiffness: 120 } });
      return (
        <g>
          <rect x="0" y="0" width="1920" height="1080" fill="#181214" />
          {/* Placa dorada 1000 y cerradura imperial a la derecha */}
          <rect x="1080" y="160" width="660" height="760" rx="18" fill="#2A1B18" stroke="#FBBF24" strokeWidth="7" />
          <rect x="1220" y="250" width="240" height="90" rx="12" fill="#140E0D" stroke="#F59E0B" strokeWidth="4" />
          <text x="1340" y="312" textAnchor="middle" fontFamily={FONTS.serifDisplay} fontSize="54" fontWeight="700" fill="#FEF3C7">1000</text>
          <circle cx="1220" cy="560" r="46" fill="#D99B26" stroke={H_INK} strokeWidth="5" />
          <circle cx="1220" cy="552" r="14" fill="#0A0D14" />
          <polygon points="1210,558 1230,558 1235,586 1205,586" fill="#0A0D14" />
          <AnatomicalHandArm x={790 + push * 135 + tremble} y={565 + tremble * 0.6} rotation={-4} scale={1.65} pose="hold_key" />
          <OrnateMasterKey x={1065 + push * 130 + tremble} y={560 + tremble * 0.5} scale={4.6} rotation={90} frame={frame} />
        </g>
      );
    }

    // #51 — Suite del Piso 100: inmensa, de mármol y oro bajo las nubes nocturnas
    case 'h_ch3_suite100_marble_gold':
      return (
        <g>
          <HotelRoomBackdrop frame={frame} variant="suite_100" curtainOpen={0.18} />
          <HotelCharacter role="julian" x={620} y={892} scale={1.58} facing={1} expression="smile" frame={frame} holdSatchel holdMasterKey />
        </g>
      );
  }
};
