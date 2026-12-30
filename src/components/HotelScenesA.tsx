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

export type HotelSceneIdA =
  // Prólogo (7 SVG únicas)
  | 'h_pro_rain_exterior'
  | 'h_pro_lobby_two_keys'
  | 'h_pro_room_101_keyhole'
  | 'h_pro_master_key_macro'
  | 'h_pro_infinite_corridor'
  | 'h_pro_choice_julian'
  | 'h_pro_modern_overload'
  // Capítulo I (13 SVG únicas)
  | 'h_ch1_julian_enters'
  | 'h_ch1_concierge_presents_101'
  | 'h_ch1_julian_relief'
  | 'h_ch1_elena_fireplace'
  | 'h_ch1_elena_peace_closeup'
  | 'h_ch1_master_key_drop'
  | 'h_ch1_concierge_whisper'
  | 'h_ch1_question_in_mind'
  | 'h_ch1_world_teaches_more'
  | 'h_ch1_brighter_job_city'
  | 'h_ch1_hand_returns_101'
  | 'h_ch1_hand_takes_master'
  | 'h_ch1_enter_cage_elevator';

export const renderHotelSceneA = (
  sceneId: HotelSceneIdA,
  frame: number,
  fps: number,
  t: number
): React.ReactNode => {
  const pop = spring({ frame: Math.max(0, frame - 4), fps, config: { damping: 14, stiffness: 135 } });
  const pulse = Math.sin(frame * 0.22);

  switch (sceneId) {
    // #02 — Fachada Art-Deco del Hotel bajo la lluvia (Julián a la izquierda sin tapar GRAN HOTEL)
    case 'h_pro_rain_exterior':
      return (
        <g>
          <HotelExteriorBackdrop frame={frame} mood="rain" />
          <HotelCharacter
            role="julian"
            x={340 + t * 210}
            y={892}
            scale={1.38}
            facing={1}
            expression="tired"
            frame={frame}
            lean={8}
            holdSatchel
            walkPhase={frame * 0.18}
          />
        </g>
      );

    // #03 — Recepción Art-Deco: El Recepcionista tiende las dos llaves sobre el mostrador
    case 'h_pro_lobby_two_keys':
      return (
        <g>
          <HotelLobbyBackdrop frame={frame} warmGlow={0.85} showReceptionDesk />
          <HotelCharacter
            role="concierge"
            x={960}
            y={732}
            scale={1.55}
            facing={-1}
            expression="sly"
            frame={frame}
            holdMasterKey
            rightArm={{ shoulder: -58, elbow: -20 }}
            noFloorShadow
          />
          <HotelCharacter
            role="julian"
            x={510}
            y={892}
            scale={1.62}
            facing={1}
            expression="tired"
            frame={frame}
            holdSatchel
          />
        </g>
      );

    // #05 — INNOVACIÓN EDITORIAL: Ojo de cerradura (Keyhole Iris) mirando la tibia Habitación 101 con fuego y cama visibles
    case 'h_pro_room_101_keyhole': {
      const openScale = 1.05 + pop * 0.25;
      return (
        <g>
          <g transform="translate(-320 0)">
            <HotelRoomBackdrop frame={frame} variant="cozy_101" />
          </g>
          <KeyholeOverlay openScale={openScale} />
          <text x="960" y="118" textAnchor="middle" fontFamily={FONTS.serifDisplay} fontSize="46" fontWeight="700" fill="#FEF3C7" opacity={pop}>
            Habitación 101 · Calma inmediata
          </text>
        </g>
      );
    }

    // #06 — Macro mano anatómica orgánica (0 bloques) sosteniendo la Llave Maestra Dorada
    case 'h_pro_master_key_macro':
      return (
        <g>
          <HotelLobbyBackdrop frame={frame} warmGlow={0.6} showReceptionDesk={false} />
          <rect x="0" y="0" width="1920" height="1080" fill="#06080F" opacity="0.62" />
          <circle cx="1115" cy="520" r="245" fill="#F59E0B" opacity={0.18 + pop * 0.1} />
          <AnatomicalHandArm
            x={820 + pop * 40}
            y={585}
            rotation={-10}
            scale={1.65}
            sleeve="#6B1C2A"
            sleeveShadow="#420F18"
            cuff="#D99B26"
            skin="#FAF6EE"
            skinShadow="#D8D0C0"
            pose="hold_key"
          />
          <OrnateMasterKey x={1095} y={530} scale={5.2} rotation={18 + pulse * 3} frame={frame} />
        </g>
      );

    // #07 — Pasillo infinito en perspectiva real de 1 punto de fuga
    case 'h_pro_infinite_corridor':
      return (
        <g>
          <HotelCorridorBackdrop frame={frame} floorLabel="100 PISOS" warmth={0.7} />
          <HotelCharacter
            role="julian"
            x={960}
            y={920 - t * 60}
            scale={1.38 - t * 0.14}
            facing={1}
            expression="curious"
            frame={frame}
            holdMasterKey
            holdSatchel
            walkPhase={frame * 0.15}
          />
        </g>
      );

    // #08 — Primer plano expresivo de Julián dudando entre las dos llaves
    case 'h_pro_choice_julian':
      return (
        <g>
          <HotelLobbyBackdrop frame={frame} warmGlow={0.6} showReceptionDesk={false} />
          <rect x="0" y="0" width="1920" height="1080" fill="#070A12" opacity="0.56" />
          <HotelCharacter
            role="julian"
            x={960}
            y={1140}
            scale={3.05}
            facing={1}
            expression="curious"
            frame={frame}
            lookX={Math.sin(frame * 0.12) * 0.75}
            noFloorShadow
          />
          <g transform="translate(430 520)" opacity={pop}>
            <rect x="-78" y="-36" width="156" height="72" rx="12" fill="#181211" stroke="#FDE68A" strokeWidth="4" />
            <text x="0" y="14" textAnchor="middle" fontFamily={FONTS.serifDisplay} fontSize="42" fontWeight="700" fill="#FEF3C7">101</text>
          </g>
          <g transform="translate(1490 520)" opacity={pop}>
            <OrnateMasterKey x={0} y={8} scale={3.1} rotation={-14} frame={frame} />
          </g>
        </g>
      );

    // #10 — Triptych editorial moderno: demasiadas puertas brillantes rodeando a Julián
    case 'h_pro_modern_overload':
      return (
        <g>
          <rect x="0" y="0" width="1920" height="1080" fill="#090D16" />
          {[220, 480, 740, 1180, 1440, 1700].map((dx, i) => (
            <g key={i} transform={`translate(${dx} 540)`} opacity={0.45 + (i % 2) * 0.25}>
              <rect x="-86" y="-260" width="172" height="520" rx="10" fill="#1A2233" stroke="#C9963B" strokeWidth="4" />
              <circle cx="52" cy="14" r="9" fill="#FBBF24" />
            </g>
          ))}
          <HotelCharacter role="julian" x={960} y={900} scale={1.78} facing={1} expression="anxious" frame={frame} holdSatchel />
        </g>
      );

    // #12 — Julián entrando al lobby; a la derecha camina Elena tranquila hacia el Piso 1 (cero duplicado!)
    case 'h_ch1_julian_enters':
      return (
        <g>
          <HotelLobbyBackdrop frame={frame} warmGlow={0.75} showReceptionDesk />
          <HotelCharacter
            role="julian"
            x={320 + t * 250}
            y={892}
            scale={1.58}
            facing={1}
            expression="tired"
            frame={frame}
            holdSatchel
            walkPhase={frame * 0.18}
          />
          <HotelCharacter
            role="elena"
            x={1560 - t * 90}
            y={882}
            scale={1.5}
            facing={-1}
            expression="peaceful"
            frame={frame}
            walkPhase={frame * 0.14}
          />
        </g>
      );

    // #13 — El Recepcionista ofrece la llave 101 sobre la caoba
    case 'h_ch1_concierge_presents_101':
      return (
        <g>
          <HotelLobbyBackdrop frame={frame} warmGlow={0.85} showReceptionDesk />
          <HotelCharacter
            role="concierge"
            x={1080}
            y={732}
            scale={1.68}
            facing={-1}
            expression="smile"
            frame={frame}
            holdRoomKey
            rightArm={{ shoulder: -54, elbow: -22 }}
            noFloorShadow
          />
          <HotelCharacter role="julian" x={660} y={890} scale={1.68} facing={1} expression="curious" frame={frame} holdSatchel />
        </g>
      );

    // #14 — Alivio inmediato en el rostro de Julián mirando la llave 101
    case 'h_ch1_julian_relief':
      return (
        <g>
          <HotelLobbyBackdrop frame={frame} warmGlow={0.85} showReceptionDesk={false} />
          <rect x="0" y="0" width="1920" height="1080" fill="#0A0E16" opacity="0.45" />
          <HotelCharacter
            role="julian"
            x={960}
            y={1125}
            scale={2.95}
            facing={1}
            expression="peaceful"
            frame={frame}
            holdRoomKey
            rightArm={{ shoulder: -58, elbow: -26 }}
            noFloorShadow
          />
        </g>
      );

    // #15 — Elena sentada tranquila junto a la chimenea encendida del Piso 1
    case 'h_ch1_elena_fireplace':
      return (
        <g>
          <HotelRoomBackdrop frame={frame} variant="cozy_101" />
          <HotelCharacter
            role="elena"
            x={1040}
            y={878}
            scale={1.62}
            facing={1}
            expression="peaceful"
            frame={frame}
            rightArm={{ shoulder: -22, elbow: -24 }}
          />
        </g>
      );

    // #16 — Primer plano cálido de Elena descansando en paz con el resplandor del fuego
    case 'h_ch1_elena_peace_closeup':
      return (
        <g>
          <HotelRoomBackdrop frame={frame} variant="cozy_101" />
          <rect x="0" y="0" width="1920" height="1080" fill="#1A100B" opacity="0.34" />
          <HotelCharacter
            role="elena"
            x={960}
            y={1135}
            scale={3.0}
            facing={1}
            expression="peaceful"
            frame={frame}
            headTilt={3}
            noFloorShadow
          />
        </g>
      );

    // #17 — Macro de la Llave Maestra cayendo con destello dorado sobre el mostrador de caoba
    case 'h_ch1_master_key_drop': {
      const drop = spring({ frame: Math.max(0, frame - 6), fps, config: { damping: 12, stiffness: 180 } });
      return (
        <g>
          <rect x="0" y="0" width="1920" height="1080" fill="#1C100F" />
          <rect x="0" y="420" width="1920" height="660" fill="#3B1D1B" stroke={H_INK} strokeWidth="6" />
          <line x1="0" y1="450" x2="1920" y2="450" stroke="#C9963B" strokeWidth="4" opacity="0.6" />
          <circle cx="960" cy="640" r={(220 * drop).toFixed(1)} fill="#F59E0B" opacity="0.22" />
          <AnatomicalHandArm
            x={1360 - (1 - drop) * 90}
            y={470 - drop * 95}
            rotation={14}
            scale={1.45}
            sleeve="#6B1C2A"
            sleeveShadow="#420F18"
            cuff="#D99B26"
            skin="#FAF6EE"
            skinShadow="#D8D0C0"
            flipX
            pose="open_palm"
          />
          <OrnateMasterKey x={960} y={480 + drop * 175} scale={5.4} rotation={-68 + drop * 22} frame={frame} />
        </g>
      );
    }

    // #18 — Primer plano inquietante del Recepcionista susurrando la tentación
    case 'h_ch1_concierge_whisper':
      return (
        <g>
          <HotelLobbyBackdrop frame={frame} warmGlow={0.55} showReceptionDesk={false} />
          <rect x="0" y="0" width="1920" height="1080" fill="#06080F" opacity="0.55" />
          <HotelCharacter
            role="concierge"
            x={960}
            y={1145}
            scale={3.05}
            facing={-1}
            expression="sly"
            frame={frame}
            headTilt={-4}
            noFloorShadow
          />
          <text x="530" y="340" textAnchor="middle" fontFamily={FONTS.handwritten} fontSize="44" fontWeight="700" fill="#FDE68A" opacity={pop}>
            «Nunca se sabe qué vista hay arriba...»
          </text>
        </g>
      );

    // #20 — Una sola pregunta clavada en la mente de Julián
    case 'h_ch1_question_in_mind':
      return (
        <g>
          <HotelCorridorBackdrop frame={frame} floorLabel="¿Y SI HAY ALGO MEJOR?" warmth={0.45} />
          <rect x="0" y="0" width="1920" height="1080" fill="#06080F" opacity="0.52" />
          <HotelCharacter role="julian" x={960} y={1095} scale={2.55} facing={1} expression="anxious" frame={frame} lookY={-0.6} noFloorShadow />
        </g>
      );

    // #21 — Panel gráfico de 3 viñetas (innovación novela gráfica): Trabajo / Ciudad / Vínculo
    case 'h_ch1_world_teaches_more': {
      const p1 = spring({ frame: Math.max(0, frame - 2), fps, config: { damping: 16, stiffness: 135 } });
      const p2 = spring({ frame: Math.max(0, frame - 14), fps, config: { damping: 16, stiffness: 135 } });
      const p3 = spring({ frame: Math.max(0, frame - 26), fps, config: { damping: 16, stiffness: 135 } });
      const panels = [
        { x: 110, label: 'OTRO TRABAJO', sub: '«Más brillante»', p: p1, floor: 'PISO 22' },
        { x: 705, label: 'OTRA CIUDAD', sub: '«Más perfecta»', p: p2, floor: 'PISO 54' },
        { x: 1300, label: 'OTRO VÍNCULO', sub: '«Sin defectos»', p: p3, floor: 'PISO 88' },
      ];
      return (
        <g>
          <rect x="0" y="0" width="1920" height="1080" fill="#080B14" />
          {panels.map((pn, i) => (
            <g key={i} transform={`translate(${pn.x} ${(110 + (1 - pn.p) * 38).toFixed(1)})`} opacity={pn.p}>
              <rect x="0" y="0" width="510" height="820" rx="16" fill="#131928" stroke="#D99B26" strokeWidth="4.5" />
              <rect x="24" y="24" width="462" height="440" rx="10" fill="#0C111D" stroke="#334155" strokeWidth="2.5" />
              <text x="255" y="120" textAnchor="middle" fontFamily={FONTS.subtitle} fontSize="26" fontWeight="700" fill="#FDE68A">{pn.floor}</text>
              {/* Puerta dorada resplandeciente dentro de cada viñeta */}
              <rect x="175" y="160" width="160" height="270" rx="8" fill="#3D241C" stroke="#FBBF24" strokeWidth="4" />
              <circle cx="305" cy="300" r="9" fill="#FEF08A" />
              <text x="255" y="565" textAnchor="middle" fontFamily={FONTS.serifDisplay} fontSize="46" fontWeight="700" fill="#FAF6EE">{pn.label}</text>
              <text x="255" y="640" textAnchor="middle" fontFamily={FONTS.subtitle} fontSize="38" fontWeight="700" fill="#FDE68A">{pn.sub}</text>
            </g>
          ))}
        </g>
      );
    }

    // #23 — Encuadre contrapicado hacia las alturas de la torre (sin tapar GRAN HOTEL)
    case 'h_ch1_brighter_job_city':
      return (
        <g>
          <g transform="translate(0 135) scale(1.16)" style={{ transformOrigin: '960px 540px' }}>
            <HotelExteriorBackdrop frame={frame} mood="rain" />
          </g>
          <rect x="0" y="0" width="1920" height="1080" fill="#070A12" opacity="0.34" />
          <HotelCharacter role="julian" x={450} y={920} scale={1.72} facing={1} expression="curious" frame={frame} lookY={-0.9} headTilt={-12} holdSatchel />
        </g>
      );

    // #24 — Mano orgánica devolviendo la llave 101 al mostrador
    case 'h_ch1_hand_returns_101': {
      const push = spring({ frame: Math.max(0, frame - 6), fps, config: { damping: 16, stiffness: 120 } });
      return (
        <g>
          <rect x="0" y="0" width="1920" height="1080" fill="#180F10" />
          <rect x="0" y="470" width="1920" height="610" fill="#3B1D1B" stroke={H_INK} strokeWidth="6" />
          <AnatomicalHandArm x={680 + push * 180} y={560} rotation={6} scale={1.55} pose="open_palm" />
          <g transform={`translate(${(940 + push * 220).toFixed(1)} 595)`}>
            <rect x="-44" y="-22" width="88" height="44" rx="10" fill="#991B1B" stroke={H_INK} strokeWidth="4" />
            <text x="0" y="10" textAnchor="middle" fontFamily={FONTS.serifDisplay} fontSize="28" fontWeight="700" fill="#FEF3C7">101</text>
          </g>
        </g>
      );
    }

    // #25 — Mano orgánica tomando la Llave Maestra Dorada con brillo seductor
    case 'h_ch1_hand_takes_master': {
      const grab = spring({ frame: Math.max(0, frame - 6), fps, config: { damping: 14, stiffness: 130 } });
      return (
        <g>
          <rect x="0" y="0" width="1920" height="1080" fill="#140D0E" />
          <rect x="0" y="520" width="1920" height="560" fill="#3B1D1B" stroke={H_INK} strokeWidth="6" />
          <circle cx="1040" cy="540" r={(210 + grab * 80).toFixed(1)} fill="#F59E0B" opacity="0.24" />
          <AnatomicalHandArm x={740 + grab * 110} y={575 - grab * 35} rotation={-8} scale={1.65} pose="hold_key" />
          <OrnateMasterKey x={1020 + grab * 95} y={540 - grab * 45} scale={5.2} rotation={12} frame={frame} />
        </g>
      );
    }

    // #26 — Julián entrando al ascensor vintage de rejilla (Piso 1 -> subiendo)
    case 'h_ch1_enter_cage_elevator':
      return (
        <g>
          <HotelElevatorBackdrop frame={frame} floorNum={1 + t * 8} rising />
          <HotelCharacter
            role="julian"
            x={960}
            y={892}
            scale={1.68}
            facing={1}
            expression="curious"
            frame={frame}
            holdMasterKey
            holdSatchel
            rightArm={{ shoulder: -52, elbow: -24 }}
          />
        </g>
      );
  }
};
