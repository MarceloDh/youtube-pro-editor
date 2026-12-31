import React from 'react';
import { spring } from 'remotion';
import { FONTS } from '../fonts';
import { AnimatedSailboat, NewYearHarborBackdrop } from './ShipBackdrops';
import {
  MalletProp,
  S_INK,
  ShipCharacter,
  ShipHandArm,
} from './ShipCharacters';

export function renderShipSceneB(
  variant: string,
  frame: number,
  fps: number,
  t: number
): React.ReactNode | null {
  const pop = spring({ frame: Math.max(0, frame - 4), fps, config: { damping: 16, stiffness: 120 } });

  switch (variant) {
    // #28 — Cuaderno abierto en grande con lista de 15 metas imposibles
    case 's_ch2_fifteen_resolutions':
      return (
        <g>
          <rect x="0" y="0" width="1920" height="1080" fill="#121622" />
          <g transform="translate(960 535)">
            <rect x="-460" y="-360" width="920" height="720" rx="18" fill="#FAF3E0" stroke={S_INK} strokeWidth="9" />
            <text x="0" y="-282" textAnchor="middle" fontFamily={FONTS.serifDisplay} fontSize="48" fontWeight="800" fill="#6B1C2A">
              MIS 15 PROPÓSITOS · 1 DE ENERO
            </text>
            <line x1="-380" y1="-252" x2="380" y2="-252" stroke="#D99B26" strokeWidth="4" />
            {[
              '1. Despertar a las 5:00 AM todos los días',
              '2. Entrenar 2 horas sin fallar jamás',
              '3. Leer 1 libro completo por semana',
              '4. Cero distracciones ni procrastinar',
              '5. Cambiar mi vida entera el lunes 1°',
            ].map((item, i) => (
              <text key={i} x="-360" y={-172 + i * 88} fontFamily={FONTS.subtitle} fontSize="36" fontWeight="700" fill="#1E293B">
                {item}
              </text>
            ))}
          </g>
        </g>
      );

    // #29 — Mateo imaginando un barco reluciente salido de fábrica a las 00:00
    case 's_ch2_factory_boat_dream':
      return (
        <g>
          <NewYearHarborBackdrop frame={frame} mood="pre_midnight" fireworks={0.4} showPier={false} />
          <circle cx="960" cy="560" r="390" fill="#FEF08A" opacity="0.16" />
          <AnimatedSailboat x={960} y={630} scale={1.36} frame={frame} sailsUp newPlanksCount={6} />
          <text x="960" y="185" textAnchor="middle" fontFamily={FONTS.serifDisplay} fontSize="54" fontWeight="800" fill="#FEF08A" opacity={pop}>
            «00:00 · Recién salido de fábrica»
          </text>
        </g>
      );

    // #30 — Mano tratando de arrancar todas las tablas del casco en una sola noche
    case 's_ch2_midnight_change_all':
      return (
        <g>
          <NewYearHarborBackdrop frame={frame} mood="pre_midnight" showPier={false} />
          <AnimatedSailboat x={1020} y={640} scale={1.5} frame={frame} sailsUp={false} newPlanksCount={0} scatterSinking={0.14 * pop} />
          <ShipHandArm x={640 + pop * 110} y={620} rotation={-8} scale={1.65} pose="grip" />
        </g>
      );

    // #31 — Animación literal épica: las 6 tablas del casco salen volando a la vez
    case 's_ch2_planks_flying_off':
      return (
        <g>
          <NewYearHarborBackdrop frame={frame} mood="pre_midnight" showPier={false} />
          <AnimatedSailboat x={960} y={625} scale={1.36} frame={frame} sailsUp={false} newPlanksCount={0} scatterSinking={0.15 + t * 0.45} />
        </g>
      );

    // #32 — Animación literal épica: el barco sin tablas se inclina y se hunde bajo las olas
    case 's_ch2_boat_sinking_sea':
      return (
        <g>
          <NewYearHarborBackdrop frame={frame} mood="pre_midnight" showPier={false} />
          <AnimatedSailboat x={960} y={635} scale={1.36} frame={frame} sailsUp={false} newPlanksCount={0} scatterSinking={0.55 + t * 0.6} />
          {/* Ola frontal tapando el casco que se hunde */}
          <path d="M -40 765 Q 480 710, 960 765 Q 1440 820, 1960 760 L 1960 1120 L -40 1120 Z" fill="#071123" opacity="0.92" />
        </g>
      );

    // #34 — Calendario grande pasando de 1 ENERO a FEBRERO con metas tachadas en rojo
    case 's_ch2_calendar_february': {
      const isFeb = t > 0.42;
      return (
        <g>
          <rect x="0" y="0" width="1920" height="1080" fill="#090E1A" />
          <g transform="translate(960 530)">
            <rect x="-320" y="-330" width="640" height="660" rx="26" fill="#FAF3E0" stroke={S_INK} strokeWidth="10" />
            <rect x="-320" y="-330" width="640" height="150" rx="22" fill={isFeb ? '#7F1D1D' : '#1B2D45'} stroke={S_INK} strokeWidth="8" />
            <text x="0" y="-235" textAnchor="middle" fontFamily={FONTS.serifDisplay} fontSize="66" fontWeight="800" fill="#FAF6EE">
              {isFeb ? 'FEBRERO' : 'ENERO'}
            </text>
            <text x="0" y="88" textAnchor="middle" fontFamily={FONTS.serifDisplay} fontSize="220" fontWeight="800" fill={isFeb ? '#991B1B' : '#1E293B'}>
              {isFeb ? '02' : '01'}
            </text>
            {isFeb ? (
              <path d="M -210 -80 L 210 220 M 210 -80 L -210 220" stroke="#DC2626" strokeWidth="20" strokeLinecap="round" opacity="0.72" />
            ) : null}
          </g>
        </g>
      );
    }

    // #37 — Silueta dividida: Mateo mirando su propio reflejo cansado en el agua del puerto
    case 's_ch2_kill_yesterday':
      return (
        <g>
          <NewYearHarborBackdrop frame={frame} mood="pre_midnight" />
          <ShipCharacter role="mateo" x={960} y={795} scale={1.85} facing={1} expression="frustrated" frame={frame} holdNotebook />
          {/* Reflejo invertido tenue en el agua */}
          <g transform="translate(0 1620) scale(1 -0.65)" opacity="0.28">
            <ShipCharacter role="mateo" x={960} y={795} scale={1.85} facing={1} expression="tired" frame={frame} noFloorShadow />
          </g>
        </g>
      );

    // #38 — Tríptico móvil-legible (>= 38px): 31 DIC / 1 ENE / 2 FEB
    case 's_ch2_hate_dec31':
      return (
        <g>
          <rect x="0" y="0" width="1920" height="1080" fill="#070C17" />
          {[
            { x: 90, date: '31 DIC', title: 'Culpa total', sub: '«Odiamos quien fuimos»', mood: 'frustrated' as const },
            { x: 690, date: '1 ENE', title: 'Exigencia extrema', sub: '«15 metas perfectas»', mood: 'anxious' as const },
            { x: 1290, date: '2 FEB', title: 'Abandono', sub: '«Volví a fracasar»', mood: 'tired' as const },
          ].map((c, i) => {
            const cp = spring({ frame: Math.max(0, frame - i * 8), fps, config: { damping: 16, stiffness: 125 } });
            return (
              <g key={i} transform={`translate(${c.x} ${(125 + (1 - cp) * 35).toFixed(1)})`} opacity={cp}>
                <rect x="0" y="0" width="540" height="820" rx="18" fill="#121A2D" stroke={i === 2 ? '#991B1B' : '#D99B26'} strokeWidth="4.5" />
                <text x="270" y="84" textAnchor="middle" fontFamily={FONTS.subtitle} fontSize="38" fontWeight="800" fill="#FDE68A">
                  {c.date}
                </text>
                <ShipCharacter role="mateo" x={270} y={485} scale={1.95} facing={1} expression={c.mood} frame={frame} noFloorShadow />
                <text x="270" y="610" textAnchor="middle" fontFamily={FONTS.serifDisplay} fontSize="46" fontWeight="800" fill="#FAF6EE">
                  {c.title}
                </text>
                <text x="270" y="678" textAnchor="middle" fontFamily={FONTS.subtitle} fontSize="34" fontWeight="700" fill="#CBD5E1">
                  {c.sub}
                </text>
              </g>
            );
          })}
        </g>
      );

    // #39 — Mateo mirando su cuaderno caído en el muelle con decepción
    case 's_ch2_first_stumble':
      return (
        <g>
          <NewYearHarborBackdrop frame={frame} mood="pre_midnight" />
          <ShipCharacter role="mateo" x={760} y={882} scale={1.95} facing={1} expression="tired" frame={frame} lookY={0.7} />
          <g transform="translate(1060 875) rotate(14)">
            <rect x="-56" y="-36" width="112" height="72" rx="6" fill="#6B1C2A" stroke={S_INK} strokeWidth="4.5" />
            <rect x="-46" y="-28" width="92" height="56" rx="3" fill="#FAF3E0" stroke={S_INK} strokeWidth="3" />
          </g>
        </g>
      );

    // #41 — Don Gabriel poniendo una mano cálida junto a Mateo para calmarlo
    case 's_ch2_gabriel_hand_shoulder':
      return (
        <g>
          <NewYearHarborBackdrop frame={frame} mood="pre_midnight" />
          <ShipCharacter role="mateo" x={760} y={884} scale={1.95} facing={1} expression="tired" frame={frame} />
          <ShipCharacter role="gabriel" x={1120} y={884} scale={1.98} facing={-1} expression="wise" frame={frame} rightArm={{ shoulder: -54, elbow: -16 }} />
        </g>
      );

    // #43 — Valeria caminando por el muelle con dos bengalas doradas chispeando
    case 's_ch3_valeria_sparklers':
      return (
        <g>
          <NewYearHarborBackdrop frame={frame} mood="pre_midnight" fireworks={0.28} />
          <ShipCharacter role="mateo" x={540} y={882} scale={1.86} facing={1} expression="curious" frame={frame} />
          <ShipCharacter role="gabriel" x={860} y={882} scale={1.9} facing={1} expression="wise" frame={frame} />
          <ShipCharacter role="valeria" x={1480 - t * 260} y={882} scale={1.9} facing={-1} expression="warm" frame={frame} holdSparkler walkPhase={frame * 0.16} />
        </g>
      );

    // #44 — Reflejos dorados temblando sobre las olas oscuras mientras empieza el conteo
    case 's_ch3_harbor_lights_water':
      return (
        <g>
          <NewYearHarborBackdrop frame={frame} mood="pre_midnight" fireworks={0.45} showClockTower clockHour={11} clockMin={56} showPier={false} />
          <AnimatedSailboat x={620} y={670} scale={1.08} frame={frame} sailsUp={false} newPlanksCount={0} />
        </g>
      );

    // #45 — Macro de manos: Don Gabriel poniendo UNA sola tabla limpia de roble en manos de Mateo
    case 's_ch3_one_oak_plank':
      return (
        <g>
          <NewYearHarborBackdrop frame={frame} mood="pre_midnight" showPier={false} />
          <rect x="0" y="0" width="1920" height="1080" fill="#060A14" opacity="0.58" />
          <circle cx="960" cy="540" r="280" fill="#F59E0B" opacity="0.16" />
          {/* Tabla limpia de roble central */}
          <rect x="650" y="478" width="620" height="118" rx="10" fill="#C58747" stroke={S_INK} strokeWidth="7" />
          <line x1="690" y1="538" x2="1230" y2="538" stroke="#E8B979" strokeWidth="4" opacity="0.7" />
          <ShipHandArm x={640} y={540} rotation={-4} scale={1.55} pose="grip" />
          <ShipHandArm x={1280} y={540} rotation={4} scale={1.55} flipX sleeveColor="#4A5568" sleeveShadow="#2D3748" pose="grip" />
        </g>
      );

    // #46 — Macro de manos: Don Gabriel entregando su martillo de carpintero de latón
    case 's_ch3_hands_mallet':
      return (
        <g>
          <NewYearHarborBackdrop frame={frame} mood="pre_midnight" showPier={false} />
          <rect x="0" y="0" width="1920" height="1080" fill="#060A14" opacity="0.58" />
          <circle cx="960" cy="520" r="250" fill="#F59E0B" opacity="0.18" />
          <ShipHandArm
            x={1240 - pop * 160}
            y={565}
            rotation={6}
            scale={1.68}
            flipX
            sleeveColor="#4A5568"
            sleeveShadow="#2D3748"
            pose="grip"
            prop={<MalletProp x={72} y={-20} scale={3.2} rotation={-18} />}
          />
          <ShipHandArm x={620 + pop * 120} y={575} rotation={-5} scale={1.68} pose="open" />
        </g>
      );

    // #48 — Velero de Teseo navegando veloz en mar abierto con 1 tabla brillando en dorado
    case 's_ch3_theseus_never_stopped':
      return (
        <g>
          <NewYearHarborBackdrop frame={frame} mood="pre_midnight" showPier={false} />
          <AnimatedSailboat x={680 + t * 480} y={640} scale={1.34} frame={frame} sailsUp newPlanksCount={1} />
        </g>
      );

    // #49 — Plano lateral del casco flotando firme sobre olas con la tabla nueva sellando el agua
    case 's_ch3_less_water_hull':
      return (
        <g>
          <NewYearHarborBackdrop frame={frame} mood="pre_midnight" showPier={false} />
          <AnimatedSailboat x={960} y={635} scale={1.72} frame={frame} sailsUp newPlanksCount={2} />
        </g>
      );

    // #50 — Primer plano dramático del reloj de la torre avanzando a 23:59
    case 's_ch3_clock_2359': {
      const minNow = 58 + t * 1.6;
      return (
        <g>
          <rect x="0" y="0" width="1920" height="1080" fill="#060B16" />
          <circle cx="960" cy="540" r="390" fill="#F59E0B" opacity="0.12" />
          <g transform="translate(960 540)">
            <circle cx="0" cy="0" r="315" fill="#141926" stroke="#D99B26" strokeWidth="18" />
            <circle cx="0" cy="0" r="280" fill="#FAF5E4" stroke={S_INK} strokeWidth="7" />
            {Array.from({ length: 12 }, (_, i) => {
              const a = (i * Math.PI) / 6;
              return <line key={i} x1={(Math.cos(a) * 224).toFixed(1)} y1={(Math.sin(a) * 224).toFixed(1)} x2={(Math.cos(a) * 258).toFixed(1)} y2={(Math.sin(a) * 258).toFixed(1)} stroke={S_INK} strokeWidth={i % 3 === 0 ? '11' : '5'} strokeLinecap="round" />;
            })}
            <line x1="0" y1="0" x2="0" y2="-155" stroke={S_INK} strokeWidth="14" strokeLinecap="round" transform={`rotate(${(11 * 30 + minNow * 0.5).toFixed(1)})`} />
            <line x1="0" y1="0" x2="0" y2="-225" stroke="#991B1B" strokeWidth="9" strokeLinecap="round" transform={`rotate(${(minNow * 6).toFixed(1)})`} />
            <circle cx="0" cy="0" r="18" fill="#D99B26" stroke={S_INK} strokeWidth="4" />
          </g>
        </g>
      );
    }

    // #51 — Mateo sosteniendo la tabla y el martillo mirando hacia arriba en calma
    case 's_ch3_mateo_holds_plank':
      return (
        <g>
          <NewYearHarborBackdrop frame={frame} mood="pre_midnight" showClockTower clockHour={11} clockMin={59} />
          <ShipCharacter role="mateo" x={820} y={884} scale={2.05} facing={1} expression="curious" frame={frame} holdPlank holdMallet lookY={-0.6} />
        </g>
      );

    // #52 — CLÍMAX (SILENCIO TOTAL): Las agujas se juntan arriba en 00:00 exactas
    case 's_ch3_silence_midnight':
      return (
        <g>
          <rect x="0" y="0" width="1920" height="1080" fill="#040710" />
          <circle cx="960" cy="540" r="420" fill="#F59E0B" opacity={0.14 + t * 0.14} />
          <g transform="translate(960 540)">
            <circle cx="0" cy="0" r="320" fill="#141926" stroke="#F59E0B" strokeWidth="18" />
            <circle cx="0" cy="0" r="284" fill="#FAF5E4" stroke={S_INK} strokeWidth="7" />
            {Array.from({ length: 12 }, (_, i) => {
              const a = (i * Math.PI) / 6;
              return <line key={i} x1={(Math.cos(a) * 226).toFixed(1)} y1={(Math.sin(a) * 226).toFixed(1)} x2={(Math.cos(a) * 260).toFixed(1)} y2={(Math.sin(a) * 260).toFixed(1)} stroke={S_INK} strokeWidth={i % 3 === 0 ? '12' : '5'} strokeLinecap="round" />;
            })}
            <line x1="0" y1="0" x2="0" y2="-165" stroke={S_INK} strokeWidth="15" strokeLinecap="round" />
            <line x1="0" y1="0" x2="0" y2="-235" stroke="#991B1B" strokeWidth="10" strokeLinecap="round" />
            <circle cx="0" cy="0" r="20" fill="#F59E0B" stroke={S_INK} strokeWidth="4" />
          </g>
        </g>
      );

    // #53 — CLÍMAX (midnight_chimes.wav): Gran campana de bronce de la torre resonando con estallido dorado
    case 's_ch3_twelve_chimes': {
      const shake = Math.sin(frame * 1.4) * Math.max(0, 14 - frame * 0.3);
      return (
        <g>
          <NewYearHarborBackdrop frame={frame} mood="midnight" fireworks={1.0} showPier={false} />
          <g transform={`translate(${(960 + shake).toFixed(1)} 535)`}>
            {[210, 310, 420].map((r, i) => (
              <circle key={i} cx="0" cy="0" r={(r + pop * 95).toFixed(1)} fill="none" stroke="#FEF08A" strokeWidth="5" opacity={Math.max(0, 0.55 - i * 0.16)} />
            ))}
            <path d="M -210 135 Q -170 -160, 0 -190 Q 170 -160, 210 135 Z" fill="#D99B26" stroke={S_INK} strokeWidth="10" />
            <ellipse cx="0" cy="135" rx="210" ry="34" fill="#8B5A18" stroke={S_INK} strokeWidth="8" />
            <circle cx="0" cy="155" r="34" fill="#FEF08A" stroke={S_INK} strokeWidth="6" />
          </g>
        </g>
      );
    }

    default:
      return null;
  }
}
