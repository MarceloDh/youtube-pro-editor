import React from 'react';
import { spring } from 'remotion';
import { FONTS } from '../fonts';
import { TrainCarBackdrop, TrainCorridorBackdrop } from './TrainBackdrops';
import {
  SteamingMugProp,
  T_INK,
  TrainCharacter,
  TrainHandArm,
  TrainTicketProp,
} from './TrainCharacters';
import { HotelCharacter } from './HotelCharacters';

export function renderTrainSceneB(
  variant: string,
  frame: number,
  fps: number,
  t: number
): React.ReactNode | null {
  const pop = spring({ frame: Math.max(0, frame - 4), fps, config: { damping: 16, stiffness: 120 } });
  const sway = Math.sin(frame * 0.14) * 3.5;

  switch (variant) {
    // #28 — Vista en perspectiva del pasillo infinito de vagones con Bruno caminando
    case 't_ch2_infinite_aisle':
      return (
        <g>
          <TrainCorridorBackdrop frame={frame} carLabel="VAGÓN 3" warmth={0.48} />
          <TrainCharacter
            role="bruno"
            x={960}
            y={920 - t * 140}
            scale={1.95 - t * 0.42}
            facing={1}
            expression="hurried"
            frame={frame}
            holdSatchel
            holdTicket
            walkPhase={frame * 0.25}
          />
        </g>
      );

    // #29 — Vagón 3: Bruno ni voltea hacia el paisaje nevado espectacular a su izquierda
    case 't_ch2_car3_ignores_snow':
      return (
        <g>
          <TrainCarBackdrop frame={frame} variant="vagon_12" showTable={false} speed={1.35} />
          <TrainCharacter
            role="bruno"
            x={520 + t * 620}
            y={882}
            scale={1.85}
            facing={1}
            expression="hurried"
            frame={frame}
            holdSatchel
            walkPhase={frame * 0.25}
            lean={8}
            lookX={0.95}
          />
        </g>
      );

    // #30 — Plano bajo detalle de botas de Bruno pisando la alfombra carmesí a paso apurado
    case 't_ch2_boots_carpet_macro': {
      const step = Math.sin(frame * 0.34);
      return (
        <g>
          <rect x="0" y="0" width="1920" height="1080" fill="#181216" />
          <rect x="0" y="610" width="1920" height="470" fill="#5D1A25" stroke={T_INK} strokeWidth="7" />
          <line x1="0" y1="670" x2="1920" y2="670" stroke="#D99B26" strokeWidth="6" />
          <line x1="0" y1="970" x2="1920" y2="970" stroke="#D99B26" strokeWidth="6" />
          {/* Botas grandes animadas caminando rápido */}
          <g transform={`translate(${(640 + step * 115).toFixed(1)} ${(720 - Math.max(0, step) * 75).toFixed(1)})`}>
            <rect x="-55" y="-320" width="120" height="330" fill="#171C24" stroke={T_INK} strokeWidth="8" />
            <path d="M -70 -15 L 145 -15 L 165 78 L -70 78 Z" fill="#2E1E16" stroke={T_INK} strokeWidth="8" strokeLinejoin="round" />
          </g>
          <g transform={`translate(${(1160 - step * 115).toFixed(1)} ${(720 - Math.max(0, -step) * 75).toFixed(1)})`}>
            <rect x="-55" y="-320" width="120" height="330" fill="#12171F" stroke={T_INK} strokeWidth="8" />
            <path d="M -70 -15 L 145 -15 L 165 78 L -70 78 Z" fill="#261812" stroke={T_INK} strokeWidth="8" strokeLinejoin="round" />
          </g>
        </g>
      );
    }

    // #31 — Vagón 2: Bruno saluda apenas con la cabeza, ojos fijos en la puerta 1
    case 't_ch2_car2_eyes_on_1':
      return (
        <g>
          <TrainCorridorBackdrop frame={frame} carLabel="VAGÓN 2 → 1" warmth={0.5} />
          <TrainCharacter
            role="bruno"
            x={960}
            y={895}
            scale={1.95}
            facing={1}
            expression="anxious"
            frame={frame}
            holdSatchel
            holdTicket
            headTilt={4}
            lookX={0.85}
          />
        </g>
      );

    // #32 — Tríptico móvil-legible (>= 38px): Cuando termine / Cuando pague / Cuando ascienda
    case 't_ch2_waiting_triptych':
      return (
        <g>
          <rect x="0" y="0" width="1920" height="1080" fill="#080D18" />
          {[
            { x: 90, num: 'VAGÓN 3', title: '«Cuando termine»', sub: 'Recién descansaré' },
            { x: 690, num: 'VAGÓN 2', title: '«Cuando pague»', sub: 'Recién disfrutaré' },
            { x: 1290, num: 'VAGÓN 1', title: '«Cuando ascienda»', sub: 'Ahí empieza mi vida' },
          ].map((c, i) => {
            const cardPop = spring({ frame: Math.max(0, frame - i * 8), fps, config: { damping: 16, stiffness: 130 } });
            return (
              <g key={i} transform={`translate(${c.x} ${(125 + (1 - cardPop) * 35).toFixed(1)})`} opacity={cardPop}>
                <rect x="0" y="0" width="540" height="820" rx="18" fill="#131B2E" stroke="#D99B26" strokeWidth="4.5" />
                <text x="270" y="84" textAnchor="middle" fontFamily={FONTS.subtitle} fontSize="34" fontWeight="800" fill="#FDE68A" letterSpacing="0.14em">
                  {c.num}
                </text>
                {/* Puerta cerrada dorada minimalista */}
                <rect x="175" y="145" width="190" height="330" rx="10" fill="#3B2118" stroke="#D99B26" strokeWidth="5" />
                <circle cx="332" cy="315" r="11" fill="#FEF08A" />
                <text x="270" y="585" textAnchor="middle" fontFamily={FONTS.serifDisplay} fontSize="46" fontWeight="800" fill="#FAF6EE">
                  {c.title}
                </text>
                <text x="270" y="655" textAnchor="middle" fontFamily={FONTS.subtitle} fontSize="36" fontWeight="700" fill="#CBD5E1">
                  {c.sub}
                </text>
              </g>
            );
          })}
        </g>
      );

    // #34 — Reloj ferroviario antiguo de bronce marcando minutos que no regresan
    case 't_ch2_station_clock': {
      const minAng = frame * 4.5;
      const hrAng = frame * 0.45;
      return (
        <g>
          <rect x="0" y="0" width="1920" height="1080" fill="#090D17" />
          <circle cx="960" cy="535" r="390" fill="#F59E0B" opacity="0.1" />
          <g transform="translate(960 535)">
            <circle cx="0" cy="0" r="310" fill="#1A1310" stroke="#D99B26" strokeWidth="18" />
            <circle cx="0" cy="0" r="275" fill="#FAF5E6" stroke={T_INK} strokeWidth="7" />
            {Array.from({ length: 12 }, (_, i) => {
              const a = (i * Math.PI) / 6;
              return (
                <line
                  key={i}
                  x1={(Math.cos(a) * 222).toFixed(1)}
                  y1={(Math.sin(a) * 222).toFixed(1)}
                  x2={(Math.cos(a) * 255).toFixed(1)}
                  y2={(Math.sin(a) * 255).toFixed(1)}
                  stroke={T_INK}
                  strokeWidth={i % 3 === 0 ? '10' : '5'}
                  strokeLinecap="round"
                />
              );
            })}
            <line x1="0" y1="0" x2="0" y2="-140" stroke={T_INK} strokeWidth="14" strokeLinecap="round" transform={`rotate(${hrAng.toFixed(1)})`} />
            <line x1="0" y1="0" x2="0" y2="-210" stroke="#6B1C2A" strokeWidth="9" strokeLinecap="round" transform={`rotate(${minAng.toFixed(1)})`} />
            <circle cx="0" cy="0" r="16" fill="#D99B26" stroke={T_INK} strokeWidth="4" />
          </g>
        </g>
      );
    }

    // #37 — El Revisor aparece en el pasillo sosteniendo su linterna ferroviaria
    case 't_ch2_inspector_appears':
      return (
        <g>
          <TrainCorridorBackdrop frame={frame} carLabel="VAGÓN 2" warmth={0.58} />
          <TrainCharacter role="bruno" x={640} y={885} scale={1.85} facing={1} expression="anxious" frame={frame} holdTicket holdSatchel />
          <TrainCharacter role="inspector" x={1270} y={885} scale={1.92} facing={-1} expression="stern" frame={frame} holdLantern />
        </g>
      );

    // #38 — Plano detalle mano del Revisor perforando el boleto de Bruno
    case 't_ch2_ticket_punch_macro': {
      const punched = t > 0.48;
      return (
        <g>
          <TrainCorridorBackdrop frame={frame} carLabel="" warmth={0.45} />
          <rect x="0" y="0" width="1920" height="1080" fill="#070B14" opacity="0.62" />
          {/* Mano izquierda de Bruno sosteniendo boleto */}
          <TrainHandArm
            x={720}
            y={565}
            rotation={-4}
            scale={1.65}
            pose="pinch"
            prop={<TrainTicketProp x={112} y={-8} scale={3.1} rotation={-4} punched={punched} />}
          />
          {/* Mano derecha del Revisor acercando perforador metálico */}
          <TrainHandArm
            x={1360 - pop * 185}
            y={555}
            rotation={4}
            scale={1.65}
            flipX
            sleeveColor="#1B2A44"
            sleeveShadow="#101A2C"
            cuffColor="#D99B26"
            pose="grip"
          />
        </g>
      );
    }

    // #39 — Primer plano del Revisor hablando con gravedad serena a Bruno
    case 't_ch2_inspector_wisdom':
      return (
        <g>
          <TrainCorridorBackdrop frame={frame} carLabel="" warmth={0.5} />
          <rect x="0" y="0" width="1920" height="1080" fill="#070B14" opacity="0.45" />
          <TrainCharacter role="inspector" x={960} y={1205} scale={3.45} facing={-1} expression="stern" frame={frame} lookX={-0.3} noFloorShadow />
        </g>
      );

    // #41 — Bruno ignora el consejo: su mano empuja la puerta dorada del Vagón 1
    case 't_ch2_push_car1_door': {
      const push = pop * 120;
      return (
        <g>
          <rect x="0" y="0" width="1920" height="1080" fill="#101420" />
          <g transform={`translate(${push.toFixed(1)} 0)`}>
            <rect x="760" y="40" width="1080" height="1000" fill="#2A1816" stroke="#EAB308" strokeWidth="10" />
            <rect x="1030" y="185" width="320" height="96" rx="12" fill="#141010" stroke="#EAB308" strokeWidth="6" />
            <text x="1190" y="250" textAnchor="middle" fontFamily={FONTS.serifDisplay} fontSize="54" fontWeight="800" fill="#FEF3C7">
              VAGÓN 1
            </text>
            <rect x="815" y="465" width="40" height="220" rx="12" fill="#EAB308" stroke={T_INK} strokeWidth="5" />
          </g>
          <TrainHandArm x={745 + push} y={565} rotation={-3} scale={1.72} pose="push" />
        </g>
      );
    }

    // #43 — Vagón 1: salón lujoso con manteles blancos y arañas de vidrio, casi en silencio
    case 't_ch3_car1_silent_luxury':
      return (
        <g>
          <TrainCarBackdrop frame={frame} variant="vagon_1" showTable speed={0.95} />
          <TrainCharacter role="bruno" x={420 + t * 140} y={882} scale={1.82} facing={1} expression="curious" frame={frame} holdSatchel walkPhase={frame * 0.14} />
        </g>
      );

    // #44 — Pasajeros elegantes de pie sin celebrar, mirando tensos hacia el fondo (personajes completos detallados)
    case 't_ch3_anxious_guests':
      return (
        <g>
          <TrainCarBackdrop frame={frame} variant="vagon_1" showTable={false} speed={0.95} />
          <HotelCharacter role="guest_coat" x={540} y={882} scale={1.86} facing={1} expression="anxious" frame={frame} lookX={0.85} blinkOffset={5} />
          <HotelCharacter role="elena" x={960} y={880} scale={1.84} facing={1} expression="tired" frame={frame} lookX={0.85} blinkOffset={22} />
          <TrainCharacter role="bruno" x={1360} y={884} scale={1.84} facing={1} expression="anxious" frame={frame} holdSatchel lookX={0.85} blinkOffset={38} />
        </g>
      );

    // #45 — Plano general dramático: al fondo del lujo destaca la pesada puerta de hierro negro
    case 't_ch3_iron_door_looms':
      return (
        <g>
          <TrainCorridorBackdrop frame={frame} carLabel="" ironDoorEnd warmth={0.28} />
          <TrainCharacter role="bruno" x={960} y={915} scale={1.65} facing={1} expression="anxious" frame={frame} holdSatchel />
        </g>
      );

    // #46 — Primer plano de la placa de bronce remachada sin nombre, vibrando suavemente
    case 't_ch3_nameless_plaque': {
      const vib = Math.sin(frame * 1.9) * 2.2;
      return (
        <g transform={`translate(${vib.toFixed(1)} ${(-vib * 0.7).toFixed(1)})`}>
          <rect x="0" y="0" width="1920" height="1080" fill="#1C222D" />
          {/* Remaches grandes en hierro oscuro */}
          {[220, 620, 1300, 1700].map((rx, i) => (
            <g key={i}>
              <circle cx={rx} cy="175" r="24" fill="#475569" stroke={T_INK} strokeWidth="6" />
              <circle cx={rx} cy="905" r="24" fill="#475569" stroke={T_INK} strokeWidth="6" />
            </g>
          ))}
          {/* Placa de bronce vacía */}
          <rect x="520" y="395" width="880" height="270" rx="16" fill="#78531E" stroke={T_INK} strokeWidth="10" />
          <rect x="556" y="430" width="808" height="200" rx="10" fill="none" stroke="#B4822C" strokeWidth="4" />
          <circle cx="592" cy="530" r="14" fill="#334155" stroke={T_INK} strokeWidth="4" />
          <circle cx="1328" cy="530" r="14" fill="#334155" stroke={T_INK} strokeWidth="4" />
        </g>
      );
    }

    // #48 — Bruno camina solo entre las mesas intactas hacia la compuerta de hierro
    case 't_ch3_bruno_walks_tables':
      return (
        <g>
          <TrainCarBackdrop frame={frame} variant="vagon_1" showTable speed={1.0} />
          {/* Compuerta de hierro visible a la derecha */}
          <rect x="1660" y="135" width="260" height="635" fill="#1E2430" stroke={T_INK} strokeWidth="7" />
          <TrainCharacter
            role="bruno"
            x={480 + t * 560}
            y={885}
            scale={1.85}
            facing={1}
            expression="anxious"
            frame={frame}
            holdSatchel
            walkPhase={frame * 0.2}
          />
        </g>
      );

    // #49 — Flashback visual tenue en viñeta: Clara, la taza tibia y el puente nevado dejados atrás
    case 't_ch3_memory_vignette':
      return (
        <g>
          <rect x="0" y="0" width="1920" height="1080" fill="#070A12" />
          <g opacity="0.72">
            <TrainCarBackdrop frame={frame} variant="vagon_4" showTable speed={0.5} />
            <TrainCharacter role="clara" x={1190} y={874} scale={1.85} facing={-1} expression="warm" frame={frame} holdMug />
            <SteamingMugProp x={960} y={645} scale={2.4} frame={frame} />
          </g>
          {/* Viñeta de memoria ovalada */}
          <ellipse cx="960" cy="540" rx="880" ry="470" fill="none" stroke="#070A12" strokeWidth="260" opacity="0.82" />
        </g>
      );

    // #50 — Primer plano de ojos ansiosos de Bruno reflejando el brillo frío del metal
    case 't_ch3_bruno_eyes_metal':
      return (
        <g>
          <rect x="0" y="0" width="1920" height="1080" fill="#111724" />
          <TrainCharacter role="bruno" x={960} y={1395} scale={4.25} facing={1} expression="anxious" frame={frame} noFloorShadow />
          {/* Destello frío metálico */}
          <rect x="0" y="0" width="1920" height="1080" fill="#93C5FD" opacity="0.08" />
        </g>
      );

    // #51 — Bruno respira hondo frente a la puerta pesada (hombros tensos)
    case 't_ch3_deep_breath':
      return (
        <g>
          <TrainCorridorBackdrop frame={frame} carLabel="" ironDoorEnd warmth={0.22} />
          <TrainCharacter role="bruno" x={960} y={910} scale={2.05} facing={1} expression="anxious" frame={frame} holdSatchel lean={4} />
        </g>
      );

    // #52 — Macro manos orgánicas de Bruno apoyándose firmes sobre el hierro remachado
    case 't_ch3_hands_on_iron':
      return (
        <g>
          <rect x="0" y="0" width="1920" height="1080" fill="#1F2532" />
          <line x1="960" y1="0" x2="960" y2="1080" stroke={T_INK} strokeWidth="10" />
          {[360, 640, 1280, 1560].map((rx, i) => (
            <circle key={i} cx={rx} cy="240" r="18" fill="#475569" stroke={T_INK} strokeWidth="5" />
          ))}
          <TrainHandArm x={660 + pop * 110} y={560 + sway} rotation={-6} scale={1.75} pose="push" />
          <TrainHandArm x={1260 - pop * 110} y={560 - sway} rotation={6} scale={1.75} flipX pose="push" />
        </g>
      );

    // #53 — CLÍMAX (SILENCIO TOTAL): La pesada puerta de hierro se abre revelando resplandor naranja
    case 't_ch3_iron_door_opens': {
      const openW = 40 + pop * 640;
      return (
        <g>
          <rect x="0" y="0" width="1920" height="1080" fill="#0B0E16" />
          {/* Destello naranja vivo saliendo de la locomotora */}
          <rect x={(960 - openW / 2).toFixed(1)} y="80" width={openW.toFixed(1)} height="920" fill="#EA580C" opacity="0.88" />
          <ellipse cx="960" cy="560" rx={(openW * 0.7).toFixed(1)} ry="340" fill="#FDE047" opacity="0.55" />
          {/* Hojas de hierro abriéndose hacia los costados */}
          <rect x="0" y="0" width={Math.max(0, 960 - openW / 2).toFixed(1)} height="1080" fill="#1C222D" stroke={T_INK} strokeWidth="8" />
          <rect x={(960 + openW / 2).toFixed(1)} y="0" width={Math.max(0, 960 - openW / 2).toFixed(1)} height="1080" fill="#1C222D" stroke={T_INK} strokeWidth="8" />
          {/* Silueta oscura de Bruno recortada contra el fuego */}
          <TrainCharacter role="bruno" x={960} y={965} scale={1.85} facing={1} expression="shock" frame={frame} />
        </g>
      );
    }

    default:
      return null;
  }
}
