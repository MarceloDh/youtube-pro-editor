import React from 'react';
import { spring } from 'remotion';
import { FONTS } from '../fonts';
import {
  AnimatedSailboat,
  NewYearHarborBackdrop,
  ShipyardWorkshopBackdrop,
} from './ShipBackdrops';
import {
  MalletProp,
  ResolutionBookProp,
  S_INK,
  ShipCharacter,
  ShipHandArm,
} from './ShipCharacters';

export function renderShipSceneA(
  variant: string,
  frame: number,
  fps: number,
  t: number
): React.ReactNode | null {
  const pop = spring({ frame: Math.max(0, frame - 4), fps, config: { damping: 16, stiffness: 120 } });

  switch (variant) {
    // #2 — Torre del reloj del puerto marcando las 23:30 del 31 de diciembre
    case 's_pro_clock_2330':
      return (
        <g>
          <NewYearHarborBackdrop frame={frame} mood="pre_midnight" showClockTower clockHour={11} clockMin={30 + t * 2} />
          <AnimatedSailboat x={620} y={650} scale={0.92} frame={frame} sailsUp={false} newPlanksCount={0} />
        </g>
      );

    // #4 — Macro de mano abriendo un cuaderno de propósitos en blanco sobre mesa cálida
    case 's_pro_blank_notebook':
      return (
        <g>
          <rect x="0" y="0" width="1920" height="1080" fill="#1C1310" />
          <circle cx="960" cy="540" r="460" fill="#F59E0B" opacity="0.14" />
          {/* Cuaderno abierto grande */}
          <g transform="translate(960 540)">
            <rect x="-420" y="-270" width="840" height="540" rx="16" fill="#6B1C2A" stroke={S_INK} strokeWidth="9" />
            <rect x="-392" y="-245" width="386" height="490" rx="6" fill="#FAF3E0" stroke={S_INK} strokeWidth="5" />
            <rect x="6" y="-245" width="386" height="490" rx="6" fill="#F5EBCE" stroke={S_INK} strokeWidth="5" />
            <text x="-200" y="-170" textAnchor="middle" fontFamily={FONTS.serifDisplay} fontSize="34" fontWeight="800" fill="#6B1C2A">
              31 DE DICIEMBRE
            </text>
            {[0, 1, 2, 3, 4].map((li) => (
              <line key={li} x1="-345" y1={-110 + li * 62} x2="-55" y2={-110 + li * 62} stroke="#CBD5E1" strokeWidth="4" />
            ))}
            <text x="195" y="-170" textAnchor="middle" fontFamily={FONTS.handwritten} fontSize="42" fontWeight="700" fill="#1B2D45" opacity={pop}>
              «Persona nueva...»
            </text>
          </g>
          <ShipHandArm x={1280 - pop * 90} y={640} rotation={8} scale={1.5} flipX pose="pinch" />
        </g>
      );

    // #5 — Ventanas iluminadas de casas nocturnas en el puerto
    case 's_pro_new_person_vow':
      return (
        <g>
          <NewYearHarborBackdrop frame={frame} mood="pre_midnight" fireworks={0.22} showPier={false} />
          {/* Primer plano de casas portuarias con ventanas cálidas */}
          {[180, 560, 960, 1360, 1680].map((hx, i) => (
            <g key={i} transform={`translate(${hx} 615)`}>
              <rect x="-140" y={-230 - (i % 2) * 55} width="280" height={260 + (i % 2) * 55} fill="#141926" stroke={S_INK} strokeWidth="5" />
              <polygon points={`-155,${-230 - (i % 2) * 55} 0,${-315 - (i % 2) * 55} 155,${-230 - (i % 2) * 55}`} fill="#1C2336" stroke={S_INK} strokeWidth="4" />
              {[-68, 22].map((wx, wi) => (
                <rect key={wi} x={wx} y={-170 - (i % 2) * 35} width="48" height="68" rx="4" fill="#FEF08A" opacity={0.75 + (wi % 2) * 0.15} stroke="#D99B26" strokeWidth="3.5" />
              ))}
            </g>
          ))}
        </g>
      );

    // #6 — Velero antiguo de Mateo amarrado al muelle mecido por olas nocturnas
    case 's_pro_old_boat_pier':
      return (
        <g>
          <NewYearHarborBackdrop frame={frame} mood="pre_midnight" />
          <AnimatedSailboat x={1150} y={660} scale={1.15} frame={frame} sailsUp={false} newPlanksCount={0} />
          <ShipCharacter role="mateo" x={480} y={880} scale={1.9} facing={1} expression="tired" frame={frame} holdNotebook />
        </g>
      );

    // #7 — Plano detalle del casco raspado por el salitre y cicatrices de tormenta
    case 's_pro_scraped_planks':
      return (
        <g>
          <NewYearHarborBackdrop frame={frame} mood="pre_midnight" showPier={false} />
          <AnimatedSailboat x={960} y={630} scale={2.25} frame={frame} sailsUp={false} newPlanksCount={0} />
        </g>
      );

    // #8 — Primer plano de Mateo frustrado apretando su cuaderno junto al muelle
    case 's_pro_mateo_angry_book':
      return (
        <g>
          <NewYearHarborBackdrop frame={frame} mood="pre_midnight" />
          <rect x="0" y="0" width="1920" height="1080" fill="#050914" opacity="0.4" />
          <ShipCharacter role="mateo" x={960} y={1185} scale={3.25} facing={1} expression="frustrated" frame={frame} holdNotebook noFloorShadow />
        </g>
      );

    // #9 — Mateo mirando el agua oscura: «Esta noche lo hundo y empiezo de cero»
    case 's_pro_sink_thought':
      return (
        <g>
          <NewYearHarborBackdrop frame={frame} mood="pre_midnight" />
          <AnimatedSailboat x={1280} y={670} scale={1.05} frame={frame} sailsUp={false} newPlanksCount={0} />
          <ShipCharacter role="mateo" x={580} y={882} scale={1.95} facing={1} expression="frustrated" frame={frame} holdNotebook lean={6} />
          <text x="640" y="340" textAnchor="middle" fontFamily={FONTS.handwritten} fontSize="50" fontWeight="700" fill="#FCA5A5" opacity={pop}>
            «Esta noche lo hundo...»
          </text>
        </g>
      );

    // #12 — Don Gabriel en el astillero dejando el cepillo sobre el banco
    case 's_ch1_gabriel_workshop':
      return (
        <g>
          <ShipyardWorkshopBackdrop frame={frame} />
          <ShipCharacter role="gabriel" x={660} y={880} scale={1.95} facing={1} expression="wise" frame={frame} holdLantern />
        </g>
      );

    // #13 — Don Gabriel saliendo al muelle con su farol de latón iluminando a Mateo
    case 's_ch1_gabriel_lantern':
      return (
        <g>
          <NewYearHarborBackdrop frame={frame} mood="pre_midnight" />
          <AnimatedSailboat x={1350} y={660} scale={0.95} frame={frame} sailsUp={false} newPlanksCount={0} />
          <ShipCharacter role="mateo" x={520} y={880} scale={1.86} facing={1} expression="curious" frame={frame} holdNotebook />
          <ShipCharacter role="gabriel" x={980 - t * 140} y={880} scale={1.9} facing={-1} expression="wise" frame={frame} holdLantern walkPhase={frame * 0.14} />
        </g>
      );

    // #14 — Primer plano cálido de Don Gabriel sonriendo con calma tras cincuenta inviernos
    case 's_ch1_fifty_winters':
      return (
        <g>
          <ShipyardWorkshopBackdrop frame={frame} />
          <rect x="0" y="0" width="1920" height="1080" fill="#080A12" opacity="0.4" />
          <ShipCharacter role="gabriel" x={960} y={1185} scale={3.25} facing={-1} expression="wise" frame={frame} noFloorShadow />
        </g>
      );

    // #16 — El Barco clásico de Teseo navegando bajo cielo azul profundo con velas desplegadas
    case 's_ch1_athens_theseus':
      return (
        <g>
          <NewYearHarborBackdrop frame={frame} mood="pre_midnight" showPier={false} />
          <AnimatedSailboat x={740 + t * 440} y={640} scale={1.28} frame={frame} sailsUp newPlanksCount={0} />
        </g>
      );

    // #17 — Animación literal macro: una tabla podrida saliendo del casco y una tabla nueva encajando
    case 's_ch1_rot_plank_out': {
      const swap = pop;
      return (
        <g>
          <rect x="0" y="0" width="1920" height="1080" fill="#18110E" />
          {/* Sección ampliada del casco de madera */}
          {[220, 390, 560, 730].map((py, i) => (
            <rect key={i} x="220" y={py} width="1480" height="142" rx="10" fill="#4E3426" stroke={S_INK} strokeWidth="7" />
          ))}
          {/* Hueco donde se reemplaza la tabla central */}
          <rect x="520" y="390" width="880" height="142" fill="#0B0E16" stroke={S_INK} strokeWidth="6" />
          {/* Tabla vieja podrida cayendo abajo */}
          <g transform={`translate(0 ${(swap * 240).toFixed(1)}) rotate(${(swap * 11).toFixed(1)} 960 460)`} opacity={Math.max(0.15, 1 - swap * 0.85)}>
            <rect x="525" y="395" width="870" height="132" rx="8" fill="#36241B" stroke={S_INK} strokeWidth="6" />
          </g>
          {/* Tabla nueva dorada de roble entrando limpiamente desde arriba */}
          <g transform={`translate(0 ${((1 - swap) * -230).toFixed(1)})`}>
            <circle cx="960" cy="460" r="240" fill="#F59E0B" opacity="0.18" />
            <rect x="525" y="395" width="870" height="132" rx="8" fill="#C58747" stroke={S_INK} strokeWidth="7" />
            <line x1="560" y1="460" x2="1360" y2="460" stroke="#E8B979" strokeWidth="4" opacity="0.7" />
          </g>
        </g>
      );
    }

    // #18 — Animación literal macro: martillo de latón clavando la tabla nueva
    case 's_ch1_hammer_first_nail': {
      const strike = Math.abs(Math.sin(frame * 0.28));
      return (
        <g>
          <rect x="0" y="0" width="1920" height="1080" fill="#18110E" />
          <rect x="180" y="540" width="1560" height="220" rx="12" fill="#C58747" stroke={S_INK} strokeWidth="8" />
          <rect x="180" y="760" width="1560" height="220" rx="12" fill="#4E3426" stroke={S_INK} strokeWidth="8" />
          {/* Clavo hundéndose */}
          <rect x="948" y={495 + t * 42} width="24" height="65" fill="#94A3B8" stroke={S_INK} strokeWidth="5" />
          <rect x="932" y={485 + t * 42} width="56" height="16" rx="4" fill="#CBD5E1" stroke={S_INK} strokeWidth="5" />
          {/* Chispas al golpear */}
          {strike < 0.25 ? (
            <circle cx="960" cy="495" r="78" fill="#FEF08A" opacity="0.45" />
          ) : null}
          <ShipHandArm
            x={1240}
            y={460 - strike * 125}
            rotation={-12 + strike * 26}
            scale={1.75}
            flipX
            sleeveColor="#4A5568"
            sleeveShadow="#2D3748"
            pose="grip"
            prop={<MalletProp x={76} y={-24} scale={3.1} rotation={-38} />}
          />
        </g>
      );
    }

    // #19 — El barco de Teseo con medio casco renovado (3/6 tablas nuevas)
    case 's_ch1_mast_renewed':
      return (
        <g>
          <NewYearHarborBackdrop frame={frame} mood="pre_midnight" showPier={false} />
          <AnimatedSailboat x={960} y={640} scale={1.32} frame={frame} sailsUp newPlanksCount={3} />
        </g>
      );

    // #20 — Velas blancas nuevas inflándose con el viento y casco 5/6 renovado
    case 's_ch1_sails_oars_new':
      return (
        <g>
          <NewYearHarborBackdrop frame={frame} mood="pre_midnight" showPier={false} />
          <AnimatedSailboat x={820 + t * 280} y={640} scale={1.32} frame={frame} sailsUp newPlanksCount={5} />
        </g>
      );

    // #21 — Barco 100% renovado (6/6 tablas nuevas doradas) brillando en mar abierto
    case 's_ch1_zero_old_wood':
      return (
        <g>
          <NewYearHarborBackdrop frame={frame} mood="pre_midnight" fireworks={0.3} showPier={false} />
          <circle cx="960" cy="610" r="340" fill="#F59E0B" opacity="0.16" />
          <AnimatedSailboat x={960} y={640} scale={1.38} frame={frame} sailsUp newPlanksCount={6} />
        </g>
      );

    // #22 — Escena simbólica: Barco A (madera original) vs Barco B (madera nueva) con ?
    case 's_ch1_philosophers_riddle':
      return (
        <g>
          <NewYearHarborBackdrop frame={frame} mood="pre_midnight" showPier={false} />
          <AnimatedSailboat x={470} y={660} scale={0.94} frame={frame} sailsUp newPlanksCount={0} />
          <AnimatedSailboat x={1450} y={660} scale={0.94} frame={frame} sailsUp newPlanksCount={6} facing={-1} />
          <g transform="translate(960 440)">
            <circle cx="0" cy="0" r="95" fill="#131926" stroke="#F59E0B" strokeWidth="6" />
            <text x="0" y="34" textAnchor="middle" fontFamily={FONTS.serifDisplay} fontSize="106" fontWeight="800" fill="#FEF08A">
              ?
            </text>
          </g>
          <text x="470" y="835" textAnchor="middle" fontFamily={FONTS.subtitle} fontSize="34" fontWeight="800" fill="#CBD5E1">
            MADERA ORIGINAL
          </text>
          <text x="1450" y="835" textAnchor="middle" fontFamily={FONTS.subtitle} fontSize="34" fontWeight="800" fill="#FDE68A">
            100% PIEZAS NUEVAS
          </text>
        </g>
      );

    // #24 — Primer plano de Mateo pensativo mirando el mar y su barco
    case 's_ch1_same_or_different':
      return (
        <g>
          <NewYearHarborBackdrop frame={frame} mood="pre_midnight" />
          <rect x="0" y="0" width="1920" height="1080" fill="#050914" opacity="0.4" />
          <ShipCharacter role="mateo" x={960} y={1185} scale={3.25} facing={1} expression="curious" frame={frame} lookX={0.5} noFloorShadow />
        </g>
      );

    // #25 — Don Gabriel señalando el velero de Mateo mientras le explica el acertijo
    case 's_ch1_gabriel_points_hull':
      return (
        <g>
          <NewYearHarborBackdrop frame={frame} mood="pre_midnight" />
          <AnimatedSailboat x={1350} y={660} scale={1.0} frame={frame} sailsUp={false} newPlanksCount={0} />
          <ShipCharacter role="mateo" x={480} y={880} scale={1.86} facing={1} expression="curious" frame={frame} holdNotebook />
          <ShipCharacter
            role="gabriel"
            x={820}
            y={880}
            scale={1.9}
            facing={1}
            expression="wise"
            frame={frame}
            rightArm={{ shoulder: -72, elbow: -12 }}
          />
        </g>
      );

    // #26 — Plano medio en el muelle: Mateo baja la guardia y escucha al viejo carpintero
    case 's_ch1_mateo_listens':
      return (
        <g>
          <NewYearHarborBackdrop frame={frame} mood="pre_midnight" />
          <ShipCharacter role="mateo" x={700} y={882} scale={1.95} facing={1} expression="curious" frame={frame} holdNotebook />
          <ShipCharacter role="gabriel" x={1220} y={882} scale={1.95} facing={-1} expression="wise" frame={frame} holdLantern />
        </g>
      );

    default:
      return null;
  }
}
