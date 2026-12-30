import React from 'react';
import { spring } from 'remotion';
import { FONTS } from '../fonts';
import {
  LocomotiveCabBackdrop,
  MovingExpressTrainBackdrop,
  TrainCarBackdrop,
  TrainCorridorBackdrop,
} from './TrainBackdrops';
import {
  SteamingMugProp,
  T_INK,
  TrainCharacter,
  TrainHandArm,
} from './TrainCharacters';

export function renderTrainSceneC(
  variant: string,
  frame: number,
  fps: number,
  t: number
): React.ReactNode | null {
  const pop = spring({ frame: Math.max(0, frame - 4), fps, config: { damping: 16, stiffness: 120 } });

  switch (variant) {
    // #55 — Interior de la locomotora: caldera ardiendo, vapor espeso y carbón
    case 't_ch4_locomotive_furnace':
      return (
        <g>
          <LocomotiveCabBackdrop frame={frame} />
          <TrainCharacter role="fogonero" x={1180} y={885} scale={1.85} facing={-1} expression="peaceful" frame={frame} holdShovel />
        </g>
      );

    // #57 — Bruno congelado en el umbral en shock absoluto, sin violines ni fiesta
    case 't_ch4_bruno_shock_doorway':
      return (
        <g>
          <LocomotiveCabBackdrop frame={frame} />
          <TrainCharacter role="bruno" x={960} y={910} scale={2.2} facing={-1} expression="shock" frame={frame} holdSatchel />
        </g>
      );

    // #58 — El Fogonero levanta la mirada desde su pala con sonrisa tranquila y tiznada
    case 't_ch4_fogonero_smiles':
      return (
        <g>
          <LocomotiveCabBackdrop frame={frame} />
          <rect x="0" y="0" width="1920" height="1080" fill="#0B0C10" opacity="0.35" />
          <TrainCharacter role="fogonero" x={1020} y={1180} scale={3.25} facing={-1} expression="peaceful" frame={frame} holdShovel noFloorShadow />
        </g>
      );

    // #59 — Contraplano: El Fogonero pregunta «¿Tú también venías buscando la fiesta?»
    case 't_ch4_fogonero_question':
      return (
        <g>
          <LocomotiveCabBackdrop frame={frame} />
          <TrainCharacter role="bruno" x={660} y={890} scale={1.88} facing={1} expression="tired" frame={frame} holdSatchel />
          <TrainCharacter role="fogonero" x={1310} y={890} scale={1.92} facing={-1} expression="peaceful" frame={frame} holdShovel />
          <text x="1280" y="250" textAnchor="middle" fontFamily={FONTS.handwritten} fontSize="46" fontWeight="700" fill="#FDE68A" opacity={pop}>
            «¿También buscabas la fiesta?»
          </text>
        </g>
      );

    // #60 — Bruno se acerca en silencio a la ventanilla frontal de la locomotora
    case 't_ch4_bruno_front_window':
      return (
        <g>
          <LocomotiveCabBackdrop frame={frame} showTerminal />
          <TrainCharacter
            role="bruno"
            x={1080 + t * 220}
            y={890}
            scale={1.85}
            facing={1}
            expression="tired"
            frame={frame}
            holdSatchel
            walkPhase={frame * 0.14}
            lookY={-0.3}
          />
        </g>
      );

    // #61 — Vista subjetiva frontal: vías convergiendo hacia cielo azul pálido del alba
    case 't_ch4_tracks_pale_dawn':
      return (
        <g>
          <defs>
            <linearGradient id="frontDawnSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1B2845" />
              <stop offset="58%" stopColor="#6E82A8" />
              <stop offset="100%" stopColor="#E6C3A5" />
            </linearGradient>
          </defs>
          <rect x="0" y="0" width="1920" height="620" fill="url(#frontDawnSky)" />
          <rect x="0" y="620" width="1920" height="460" fill="#1C263B" />
          {/* Vías convergiendo con durmientes acercándose */}
          <polygon points="180,1080 900,620 1020,620 1740,1080" fill="#111724" />
          {Array.from({ length: 10 }, (_, i) => {
            const p = ((i * 0.1 + frame * 0.025) % 1);
            const y = 620 + p * p * 460;
            const halfW = 60 + p * p * 740;
            return <line key={i} x1={960 - halfW} y1={y} x2={960 + halfW} y2={y} stroke="#2A201E" strokeWidth={4 + p * 16} />;
          })}
          <line x1="360" y1="1080" x2="915" y2="620" stroke="#CBD5E1" strokeWidth="10" />
          <line x1="1560" y1="1080" x2="1005" y2="620" stroke="#CBD5E1" strokeWidth="10" />
          {/* Marco de ventanilla de cabina */}
          <path d="M 0 0 H 1920 V 1080 H 0 Z M 110 85 V 995 H 1810 V 85 Z" fill="#13161E" fillRule="evenodd" />
        </g>
      );

    // #62 — A lo lejos brillan las luces amarillas de ESTACIÓN TERMINAL
    case 't_ch4_terminal_lights': {
      const grow = 0.85 + t * 0.35;
      return (
        <g>
          <defs>
            <linearGradient id="termSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1B2845" />
              <stop offset="65%" stopColor="#7C6E85" />
              <stop offset="100%" stopColor="#E6B898" />
            </linearGradient>
          </defs>
          <rect x="0" y="0" width="1920" height="1080" fill="url(#termSky)" />
          <rect x="0" y="640" width="1920" height="440" fill="#1A2233" />
          <line x1="480" y1="1080" x2="910" y2="640" stroke="#CBD5E1" strokeWidth="8" />
          <line x1="1440" y1="1080" x2="1010" y2="640" stroke="#CBD5E1" strokeWidth="8" />
          <g transform={`translate(960 635) scale(${grow.toFixed(3)})`}>
            <rect x="-320" y="-170" width="640" height="170" fill="#141926" stroke={T_INK} strokeWidth="6" />
            <polygon points="-350,-170 0,-265 350,-170" fill="#1E2538" stroke="#D99B26" strokeWidth="5" />
            {/* Faroles encendidos */}
            {[-230, 0, 230].map((lx, i) => (
              <g key={i} transform={`translate(${lx} -45)`}>
                <circle cx="0" cy="0" r="65" fill="#FDE047" opacity="0.28" />
                <circle cx="0" cy="0" r="18" fill="#FEF08A" />
              </g>
            ))}
            <rect x="-240" y="-145" width="480" height="62" rx="8" fill="#101218" stroke="#D99B26" strokeWidth="4" />
            <text x="0" y="-102" textAnchor="middle" fontFamily={FONTS.serifDisplay} fontSize="38" fontWeight="800" fill="#FEF3C7">
              ESTACIÓN TERMINAL
            </text>
          </g>
        </g>
      );
    }

    // #63 — Plano bajo épico macro: ruedas de hierro gigantes con biela sacando chispas al frenar
    case 't_ch4_braking_wheels_sparks':
      return (
        <g transform="translate(-2620 -1140) scale(2.95)">
          <MovingExpressTrainBackdrop frame={frame} mood="braking" speed={Math.max(0.18, 1.0 - t * 0.78)} />
        </g>
      );

    // #64 — Primer plano de Bruno abatido viendo pasar el último kilómetro de nieve
    case 't_ch4_bruno_heartbroken':
      return (
        <g>
          <LocomotiveCabBackdrop frame={frame} showTerminal />
          <rect x="0" y="0" width="1920" height="1080" fill="#0B111E" opacity="0.46" />
          <TrainCharacter role="bruno" x={960} y={1200} scale={3.4} facing={1} expression="tired" frame={frame} lookY={0.4} noFloorShadow />
        </g>
      );

    // #68 — Plano lateral épico: el tren reduce la marcha suavemente bajo el amanecer dorado
    case 't_epi_express_slows_dawn':
      return (
        <MovingExpressTrainBackdrop
          frame={frame}
          mood="dawn"
          trainOffsetX={-100 + t * 180}
          trainScale={1.04}
          speed={Math.max(0.25, 0.72 - t * 0.35)}
        />
      );

    // #70 — Bruno cierra con calma la puerta de hierro y camina de vuelta sin prisa
    case 't_epi_walk_back_calm':
      return (
        <g>
          <TrainCorridorBackdrop frame={frame} carLabel="" ironDoorEnd warmth={0.62} />
          <TrainCharacter
            role="bruno"
            x={1080 - t * 240}
            y={900}
            scale={1.85}
            facing={-1}
            expression="peaceful"
            frame={frame}
            holdSatchel
            walkPhase={frame * 0.14}
          />
        </g>
      );

    // #71 — Bruno cruza de regreso los vagones 1, 2 y 3 mirando por fin las ventanas
    case 't_epi_pass_windows_back':
      return (
        <g>
          <TrainCarBackdrop frame={frame} variant="vagon_4_dawn" showTable={false} speed={0.45} />
          <TrainCharacter
            role="bruno"
            x={1360 - t * 520}
            y={882}
            scale={1.85}
            facing={-1}
            expression="peaceful"
            frame={frame}
            holdSatchel
            walkPhase={frame * 0.13}
            lookY={-0.35}
          />
        </g>
      );

    // #73 — Regreso al Vagón 4: Clara sigue tranquila junto a la ventana nevada
    case 't_epi_return_car4_clara':
      return (
        <g>
          <TrainCarBackdrop frame={frame} variant="vagon_4_dawn" showTable speed={0.35} />
          <TrainCharacter role="clara" x={1210} y={874} scale={1.86} facing={-1} expression="warm" frame={frame} holdMug />
          <TrainCharacter role="bruno" x={450 + t * 220} y={880} scale={1.84} facing={1} expression="peaceful" frame={frame} holdSatchel walkPhase={frame * 0.13} />
        </g>
      );

    // #74 — Plano bajo detalle: Bruno deja su maletín gastado en el suelo con alivio
    case 't_epi_drop_satchel_floor': {
      const dropY = 580 + pop * 165;
      return (
        <g>
          <rect x="0" y="0" width="1920" height="1080" fill="#1C1414" />
          <rect x="0" y="690" width="1920" height="390" fill="#581A24" stroke={T_INK} strokeWidth="6" />
          <line x1="0" y1="735" x2="1920" y2="735" stroke="#D99B26" strokeWidth="5" />
          <ellipse cx="1020" cy="835" rx={145 + pop * 35} ry="28" fill="#090709" opacity="0.52" />
          <TrainHandArm x={860} y={dropY - 115} rotation={12} scale={1.55} pose="open" />
          <g transform={`translate(1020 ${dropY.toFixed(1)})`}>
            <path d="M -68 -96 C -68 -148, 68 -148, 68 -96" fill="none" stroke="#3D2214" strokeWidth="18" strokeLinecap="round" />
            <rect x="-165" y="-96" width="330" height="205" rx="22" fill="#5D3721" stroke={T_INK} strokeWidth="7" />
            <rect x="-165" y="-96" width="330" height="72" rx="18" fill="#73452A" stroke={T_INK} strokeWidth="6" />
            <rect x="-95" y="-42" width="28" height="48" rx="5" fill="#D99B26" stroke={T_INK} strokeWidth="4" />
            <rect x="67" y="-42" width="28" height="48" rx="5" fill="#D99B26" stroke={T_INK} strokeWidth="4" />
          </g>
        </g>
      );
    }

    // #75 — Bruno se sienta frente a Clara con una sonrisa en paz
    case 't_epi_bruno_sits_peace':
      return (
        <g>
          <TrainCarBackdrop frame={frame} variant="vagon_4_dawn" showTable speed={0.32} />
          <TrainCharacter role="bruno" x={720} y={880} scale={1.86} facing={1} expression="peaceful" frame={frame} holdMug />
          <TrainCharacter role="clara" x={1200} y={874} scale={1.86} facing={-1} expression="warm" frame={frame} holdMug />
        </g>
      );

    // #76 — Plano detalle de dos tazas humeantes sobre la mesa de madera con luz del alba
    case 't_epi_two_mugs_dawn':
      return (
        <g>
          <defs>
            <linearGradient id="mugDawn" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3B2B3D" />
              <stop offset="60%" stopColor="#D48B5C" />
              <stop offset="100%" stopColor="#FEF08A" />
            </linearGradient>
          </defs>
          <rect x="0" y="0" width="1920" height="650" fill="url(#mugDawn)" />
          <rect x="0" y="620" width="1920" height="460" fill="#4A2A1C" stroke={T_INK} strokeWidth="7" />
          <circle cx="960" cy="560" r="420" fill="#FEF08A" opacity="0.2" />
          <SteamingMugProp x={735} y={705} scale={6.8} frame={frame} />
          <SteamingMugProp x={1185} y={705} scale={6.8} frame={frame + 12} />
        </g>
      );

    // #78 — Plano medio desde afuera de la ventana: Bruno y Clara conversando mientras cae la nieve
    case 't_epi_window_outside_pair':
      return (
        <g>
          <rect x="0" y="0" width="1920" height="1080" fill="#3D1A22" />
          <rect x="0" y="885" width="1920" height="32" fill="#D99B26" stroke={T_INK} strokeWidth="4" />
          {/* Gran ventana cálida del vagón vista desde afuera */}
          <rect x="330" y="135" width="1260" height="685" rx="22" fill="#352018" stroke="#D99B26" strokeWidth="12" />
          <circle cx="960" cy="460" r="440" fill="#F59E0B" opacity="0.22" />
          <TrainCharacter role="bruno" x={730} y={845} scale={1.9} facing={1} expression="peaceful" frame={frame} holdMug noFloorShadow />
          <TrainCharacter role="clara" x={1190} y={845} scale={1.9} facing={-1} expression="warm" frame={frame} holdMug noFloorShadow />
          {/* Reflejo exterior + nieve cayendo frente al vidrio */}
          <polygon points="420,135 580,135 330,520 330,360" fill="#FAF6EE" opacity="0.08" />
          {Array.from({ length: 24 }, (_, i) => {
            const sx = ((i * 83 - frame * 6) % 1920 + 1920) % 1920;
            const sy = (i * 67 + frame * 4) % 1080;
            return <circle key={i} cx={sx} cy={sy} r="3.4" fill="#FAF6EE" opacity="0.58" />;
          })}
        </g>
      );

    // #80 — Plano general final épico: el expreso avanzando sereno hacia la mañana dorada
    case 't_epi_final_train_morning':
      return (
        <MovingExpressTrainBackdrop
          frame={frame}
          mood="dawn"
          trainOffsetX={-160 + t * 240}
          trainScale={0.96}
          speed={0.55}
        />
      );

    default:
      return null;
  }
}
