import React from 'react';
import { spring } from 'remotion';
import { FONTS } from '../fonts';
import {
  H_INK,
  HotelCorridorBackdrop,
  HotelElevatorBackdrop,
  HotelExteriorBackdrop,
  HotelLobbyBackdrop,
  HotelRoomBackdrop,
  KeyholeOverlay,
} from './HotelBackdrops';
import { AnatomicalHandArm, HotelCharacter, OrnateMasterKey } from './HotelCharacters';

export type HotelSceneIdC =
  // Capítulo III clímax (4 SVG únicas)
  | 'h_ch3_step_toward_bed'
  | 'h_ch3_bronze_bell_rings'
  | 'h_ch3_curtains_open_dawn'
  | 'h_ch3_clock_7am_checkout'
  // Capítulo IV (8 SVG únicas)
  | 'h_ch4_concierge_threshold'
  | 'h_ch4_elevator_down_empty'
  | 'h_ch4_drag_suitcase_lobby'
  | 'h_ch4_elena_exits_101'
  | 'h_ch4_elena_rested_smile'
  | 'h_ch4_julian_returns_master'
  | 'h_ch4_concierge_hangs_key'
  | 'h_ch4_robs_whole_night'
  // Epílogo (6 SVG únicas)
  | 'h_epi_hotel_in_pocket'
  | 'h_epi_standing_in_hall'
  | 'h_epi_close_door_inside'
  | 'h_epi_drop_suitcase_home'
  | 'h_epi_imperfect_warm_room'
  | 'h_epi_dawn_hotel_peace';

export const renderHotelSceneC = (
  sceneId: HotelSceneIdC,
  frame: number,
  fps: number,
  t: number
): React.ReactNode => {
  const pop = spring({ frame: Math.max(0, frame - 4), fps, config: { damping: 14, stiffness: 135 } });
  const pulse = Math.sin(frame * 0.25);

  switch (sceneId) {
    // #52 — SILENCIO TOTAL: Plano medio-cerrado hacia la cama imperial mientras Julián da un paso en paz (distinto a b054!)
    case 'h_ch3_step_toward_bed':
      return (
        <g>
          <g transform="translate(-390 -185) scale(1.36)">
            <HotelRoomBackdrop frame={frame} variant="suite_100" curtainOpen={0.22} />
          </g>
          <HotelCharacter
            role="julian"
            x={560 + t * 260}
            y={940}
            scale={2.02}
            facing={1}
            expression="peaceful"
            frame={frame}
            holdSatchel
            walkPhase={frame * 0.14}
          />
        </g>
      );

    // #53 — CAMPANA DE BRONCE RESONANDO EN TODO EL EDIFICIO (SFX: hotel_bell.wav!)
    case 'h_ch3_bronze_bell_rings': {
      const ring = frame >= 4 ? Math.sin((frame - 4) * 1.4) * Math.exp(-(frame - 4) / 14) * 14 : 0;
      return (
        <g>
          <rect x="0" y="0" width="1920" height="1080" fill="#0B0E17" />
          <circle cx="960" cy="520" r={(210 + t * 380).toFixed(1)} fill="none" stroke="#F59E0B" strokeWidth="7" opacity={Math.max(0, 0.85 - t * 0.8)} />
          <circle cx="960" cy="520" r={(130 + t * 280).toFixed(1)} fill="none" stroke="#FEF08A" strokeWidth="5" opacity={Math.max(0, 0.75 - t * 0.7)} />
          {/* Campana de bronce imperial en macro */}
          <g transform={`translate(960 540) rotate(${ring.toFixed(2)})`}>
            <rect x="-220" y="135" width="440" height="36" rx="10" fill="#3B1D1B" stroke={H_INK} strokeWidth="6" />
            <path d="M -175 135 A 175 155 0 0 1 175 135 Z" fill="#D99B26" stroke={H_INK} strokeWidth="7" />
            <path d="M -130 135 A 130 115 0 0 1 40 20" fill="none" stroke="#FEF08A" strokeWidth="10" strokeLinecap="round" opacity="0.55" />
            <rect x="-24" y="-48" width="48" height="34" rx="8" fill="#FBBF24" stroke={H_INK} strokeWidth="5" />
          </g>
          <text x="960" y="855" textAnchor="middle" fontFamily={FONTS.serifDisplay} fontSize="62" fontWeight="700" fill="#FEF3C7" opacity={pop}>
            DING...
          </text>
        </g>
      );
    }

    // #54 — Las cortinas se abren solas y la luz fría del amanecer inunda la Suite 100
    case 'h_ch3_curtains_open_dawn': {
      const open = spring({ frame: Math.max(0, frame - 4), fps, config: { damping: 18, stiffness: 90 } });
      return (
        <g>
          <HotelRoomBackdrop frame={frame} variant="suite_100_dawn" curtainOpen={0.1 + open * 0.9} />
          <HotelCharacter role="julian" x={760} y={892} scale={1.65} facing={1} expression="empty" frame={frame} holdSatchel />
        </g>
      );
    }

    // #55 — Reloj marcando las 7:00 AM · CHECK-OUT
    case 'h_ch3_clock_7am_checkout':
      return (
        <g>
          <HotelRoomBackdrop frame={frame} variant="suite_100_dawn" curtainOpen={1} />
          <rect x="0" y="0" width="1920" height="1080" fill="#0A101D" opacity="0.58" />
          <circle cx="960" cy="495" r="195" fill="#131B2C" stroke="#FBBF24" strokeWidth="9" />
          <circle cx="960" cy="495" r="165" fill="#FAF6EE" stroke={H_INK} strokeWidth="4" />
          <line x1="960" y1="495" x2="960" y2="365" stroke={H_INK} strokeWidth="9" strokeLinecap="round" />
          <line x1="960" y1="495" x2="885" y2="575" stroke="#B91C1C" strokeWidth="11" strokeLinecap="round" />
          <circle cx="960" cy="495" r="13" fill={H_INK} />
          <text x="960" y="805" textAnchor="middle" fontFamily={FONTS.serifDisplay} fontSize="64" fontWeight="700" fill="#FEF3C7">
            07:00 AM · Hora de salida
          </text>
        </g>
      );

    // #57 — El Recepcionista aparece en el umbral con la misma sonrisa educada
    case 'h_ch4_concierge_threshold':
      return (
        <g>
          <HotelRoomBackdrop frame={frame} variant="suite_100_dawn" curtainOpen={1} />
          <HotelCharacter role="concierge" x={1260} y={888} scale={1.72} facing={-1} expression="sly" frame={frame} rightArm={{ shoulder: -44, elbow: -20 }} />
          <HotelCharacter role="julian" x={660} y={892} scale={1.68} facing={1} expression="empty" frame={frame} holdSatchel />
        </g>
      );

    // #58 — Ascensor bajando y cerrando limpiamente en PISO 1
    case 'h_ch4_elevator_down_empty': {
      const f1 = t < 0.42 ? 20 - (t / 0.42) * 19 : 1;
      return (
        <g>
          <HotelElevatorBackdrop frame={frame} floorNum={f1} rising={false} />
          <HotelCharacter role="julian" x={960} y={892} scale={1.68} facing={1} expression="empty" frame={frame} lean={10} headTilt={12} holdSatchel holdMasterKey />
        </g>
      );
    }

    // #59 — Julián cruza el vestíbulo arrastrando su maleta más agotado que cuando llegó
    case 'h_ch4_drag_suitcase_lobby':
      return (
        <g>
          <HotelLobbyBackdrop frame={frame} warmGlow={0.45} showReceptionDesk />
          <HotelCharacter
            role="julian"
            x={1340 - t * 420}
            y={892}
            scale={1.6}
            facing={-1}
            expression="empty"
            frame={frame}
            lean={-10}
            holdSatchel
            walkPhase={frame * 0.13}
          />
        </g>
      );

    // #61 — Elena saliendo tranquila de la Habitación 101 descansada y abrigada
    case 'h_ch4_elena_exits_101':
      return (
        <g>
          <HotelCorridorBackdrop frame={frame} floorLabel="PISO 1 · 101" warmth={0.85} />
          <HotelCharacter role="elena" x={1120 - t * 140} y={892} scale={1.62} facing={-1} expression="peaceful" frame={frame} walkPhase={frame * 0.15} />
          <HotelCharacter role="julian" x={660} y={898} scale={1.62} facing={1} expression="empty" frame={frame} holdSatchel />
        </g>
      );

    // #62 — Primer plano luminoso de Elena sonriendo serena: durmió toda la noche
    case 'h_ch4_elena_rested_smile':
      return (
        <g>
          <HotelLobbyBackdrop frame={frame} warmGlow={0.95} showReceptionDesk={false} />
          <rect x="0" y="0" width="1920" height="1080" fill="#1C140E" opacity="0.28" />
          <HotelCharacter role="elena" x={960} y={1135} scale={3.0} facing={1} expression="smile" frame={frame} noFloorShadow />
        </g>
      );

    // #63 — Macro mano anatómica orgánica devolviendo la Llave Maestra sobre la madera
    case 'h_ch4_julian_returns_master': {
      const put = spring({ frame: Math.max(0, frame - 6), fps, config: { damping: 16, stiffness: 120 } });
      return (
        <g>
          <rect x="0" y="0" width="1920" height="1080" fill="#160F10" />
          <rect x="0" y="500" width="1920" height="580" fill="#3B1D1B" stroke={H_INK} strokeWidth="6" />
          <OrnateMasterKey x={1080} y={625} scale={5.2} rotation={-76} frame={frame} />
          <AnatomicalHandArm x={820 - put * 150} y={555 - put * 40} rotation={-6} scale={1.6} pose="open_palm" />
        </g>
      );
    }

    // #64 — El Recepcionista colgando la llave maestra de vuelta en el muro para el próximo viajero
    case 'h_ch4_concierge_hangs_key':
      return (
        <g>
          <HotelLobbyBackdrop frame={frame} warmGlow={0.65} showReceptionDesk />
          <HotelCharacter role="concierge" x={960} y={735} scale={1.62} facing={1} expression="sly" frame={frame} holdMasterKey rightArm={{ shoulder: -96, elbow: -26 }} noFloorShadow />
        </g>
      );

    // #66 — Plano abierto desde la izquierda (sin tapar GRAN HOTEL) mirando la torre al alba
    case 'h_ch4_robs_whole_night':
      return (
        <g>
          <g transform="translate(80 -35) scale(1.06)">
            <HotelExteriorBackdrop frame={frame} mood="dawn" />
          </g>
          <HotelCharacter role="julian" x={420} y={905} scale={1.62} facing={1} expression="tired" frame={frame} holdSatchel headTilt={-10} />
        </g>
      );

    // #69 — Metáfora moderna: Un smartphone elegante en mano orgánica mostrando un hotel de puertas infinitas
    case 'h_epi_hotel_in_pocket':
      return (
        <g>
          <rect x="0" y="0" width="1920" height="1080" fill="#090D16" />
          <AnatomicalHandArm x={810} y={630} rotation={-8} scale={1.55} pose="hold_key" />
          <g transform={`translate(930 ${(210 + (1 - pop) * 20).toFixed(1)})`} opacity={pop}>
            <rect x="0" y="0" width="380" height="640" rx="44" fill="#1E293B" stroke="#D99B26" strokeWidth="5" />
            <rect x="16" y="16" width="348" height="608" rx="34" fill="#0B1220" />
            <rect x="130" y="28" width="120" height="22" rx="11" fill="#020617" />
            <text x="190" y="106" textAnchor="middle" fontFamily={FONTS.serifDisplay} fontSize="30" fontWeight="700" fill="#FEF3C7">
              1.000 OPCIONES
            </text>
            {[0, 1, 2].map((r) =>
              [0, 1, 2].map((c) => (
                <g key={`${r}-${c}`} transform={`translate(${46 + c * 98} ${145 + r * 145})`}>
                  <rect x="0" y="0" width="84" height="122" rx="8" fill="#2A1E1C" stroke="#C9963B" strokeWidth="3" />
                  <circle cx="66" cy="64" r="5" fill="#FBBF24" />
                </g>
              ))
            )}
          </g>
        </g>
      );

    // #70 — Parado en el pasillo comparando con lo imaginario
    case 'h_epi_standing_in_hall':
      return (
        <g>
          <HotelCorridorBackdrop frame={frame} floorLabel="EL PASILLO" warmth={0.5} />
          <HotelCharacter role="julian" x={960} y={905} scale={1.65} facing={1} expression="tired" frame={frame} holdSatchel />
        </g>
      );

    // #72 — Mano orgánica girando la perilla de latón y cerrando la puerta por dentro con calidez
    case 'h_epi_close_door_inside': {
      const turn = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14, stiffness: 120 } });
      return (
        <g>
          <HotelRoomBackdrop frame={frame} variant="cozy_101" />
          <rect x="0" y="0" width="1920" height="1080" fill="#180F0B" opacity="0.48" />
          <rect x="1120" y="120" width="680" height="840" rx="16" fill="#3D241C" stroke="#D99B26" strokeWidth="7" />
          <circle cx="1260" cy="540" r="56" fill="#F59E0B" opacity="0.22" />
          <circle cx="1260" cy="540" r="36" fill="#FBBF24" stroke={H_INK} strokeWidth="5" />
          <AnatomicalHandArm x={980 + turn * 110} y={555} rotation={-6 + turn * 10} scale={1.65} pose="hold_key" />
        </g>
      );
    }

    // #74 — Julián soltando por fin su maleta dentro de una habitación tibia con chimenea
    case 'h_epi_drop_suitcase_home':
      return (
        <g>
          <HotelRoomBackdrop frame={frame} variant="cozy_101" />
          <g transform="translate(860 835)">
            <rect x="-46" y="-34" width="92" height="68" rx="10" fill="#5A3620" stroke={H_INK} strokeWidth="4.5" />
            <line x1="-46" y1="-10" x2="46" y2="-10" stroke="#D99B26" strokeWidth="4" />
          </g>
          <HotelCharacter role="julian" x={1020} y={885} scale={1.68} facing={1} expression="peaceful" frame={frame} />
        </g>
      );

    // #76 — Ojo de cerradura amplio enmarcando en paz a Julián y Elena dentro de la habitación cálida
    case 'h_epi_imperfect_warm_room': {
      const openScale = 1.48 - t * 0.14;
      return (
        <g>
          <HotelRoomBackdrop frame={frame} variant="cozy_101" />
          <HotelCharacter role="julian" x={885} y={760} scale={1.38} facing={1} expression="smile" frame={frame} />
          <HotelCharacter role="elena" x={1055} y={760} scale={1.35} facing={-1} expression="smile" frame={frame} />
          <KeyholeOverlay openScale={openScale} />
        </g>
      );
    }

    // #79 — Plano general amplio al amanecer con Julián y Elena caminando por el primer plano derecho (sin tapar GRAN HOTEL)
    case 'h_epi_dawn_hotel_peace':
      return (
        <g>
          <g transform="translate(-120 15) scale(0.96)" style={{ transformOrigin: '960px 540px' }}>
            <HotelExteriorBackdrop frame={frame} mood="dawn" />
          </g>
          <HotelCharacter role="julian" x={1180 + t * 180} y={902} scale={1.56} facing={1} expression="smile" frame={frame} walkPhase={frame * 0.16} />
          <HotelCharacter role="elena" x={1360 + t * 180} y={898} scale={1.52} facing={1} expression="peaceful" frame={frame} walkPhase={frame * 0.16 + 1.4} />
        </g>
      );
  }
};
