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

export function renderShipSceneC(
  variant: string,
  frame: number,
  fps: number,
  t: number
): React.ReactNode | null {
  const pop = spring({ frame: Math.max(0, frame - 4), fps, config: { damping: 16, stiffness: 120 } });

  switch (variant) {
    // #55 — Cielo nocturno del puerto iluminándose con fuegos artificiales dorados reflejados en el mar
    case 's_ch4_sky_gold_sparks':
      return (
        <g>
          <NewYearHarborBackdrop frame={frame} mood="midnight" fireworks={1.0} showClockTower clockHour={12} clockMin={0} />
          <AnimatedSailboat x={960} y={660} scale={1.15} frame={frame} sailsUp={false} newPlanksCount={0} />
        </g>
      );

    // #57 — Mateo mirando su velero iluminado por los destellos dorados, sin rabia
    case 's_ch4_mateo_keeps_boat':
      return (
        <g>
          <NewYearHarborBackdrop frame={frame} mood="midnight" fireworks={0.85} />
          <AnimatedSailboat x={1260} y={660} scale={1.1} frame={frame} sailsUp={false} newPlanksCount={0} />
          <ShipCharacter role="mateo" x={540} y={882} scale={1.92} facing={1} expression="wonder" frame={frame} holdNotebook />
        </g>
      );

    // #58 — Animación literal macro: cuaderno abierto donde se tachan 14 metas y queda 1 en oro
    case 's_ch4_cross_fourteen':
      return (
        <g>
          <rect x="0" y="0" width="1920" height="1080" fill="#121622" />
          <g transform="translate(960 535)">
            <rect x="-460" y="-360" width="920" height="720" rx="18" fill="#FAF3E0" stroke={S_INK} strokeWidth="9" />
            <text x="0" y="-282" textAnchor="middle" fontFamily={FONTS.serifDisplay} fontSize="48" fontWeight="800" fill="#1B2D45">
              AÑO NUEVO · UNA SOLA TABLA
            </text>
            {[
              'Despertar a las 5:00 AM',
              'Entrenar 2 horas diarias',
              'Leer 52 libros al año',
              'Nunca fallar ni un día',
            ].map((item, i) => (
              <g key={i}>
                <text x="-350" y={-170 + i * 82} fontFamily={FONTS.subtitle} fontSize="34" fontWeight="600" fill="#94A3B8">
                  {item}
                </text>
                <line x1="-360" y1={-182 + i * 82} x2={-360 + pop * 620} y2={-182 + i * 82} stroke="#DC2626" strokeWidth="6" strokeLinecap="round" />
              </g>
            ))}
            {/* Única meta resaltada en oro */}
            <rect x="-375" y="135" width="750" height="118" rx="14" fill="#FEF3C7" stroke="#D99B26" strokeWidth="6" opacity={pop} />
            <text x="0" y="210" textAnchor="middle" fontFamily={FONTS.serifDisplay} fontSize="48" fontWeight="800" fill="#78350F" opacity={pop}>
              1. Cambiar una tabla hoy.
            </text>
          </g>
        </g>
      );

    // #59 — Mateo junto a la proa del velero apoyando la primera tabla nueva
    case 's_ch4_kneel_at_bow':
      return (
        <g>
          <NewYearHarborBackdrop frame={frame} mood="midnight" fireworks={0.75} />
          <AnimatedSailboat x={1220} y={665} scale={1.18} frame={frame} sailsUp={false} newPlanksCount={1} />
          <ShipCharacter role="mateo" x={760} y={886} scale={1.92} facing={1} expression="peaceful" frame={frame} holdPlank holdMallet lean={8} />
        </g>
      );

    // #60 — Animación literal (hammer_nail.wav): Mateo clavando esa primera tabla nueva
    case 's_ch4_hammer_new_plank': {
      const hit = Math.abs(Math.sin(frame * 0.3));
      return (
        <g>
          <rect x="0" y="0" width="1920" height="1080" fill="#18110E" />
          <rect x="160" y="340" width="1600" height="185" rx="10" fill="#4E3426" stroke={S_INK} strokeWidth="7" />
          <rect x="160" y="535" width="1600" height="195" rx="10" fill="#C58747" stroke={S_INK} strokeWidth="8" />
          <rect x="160" y="740" width="1600" height="185" rx="10" fill="#4E3426" stroke={S_INK} strokeWidth="7" />
          <circle cx="960" cy="610" r={hit < 0.25 ? 115 : 45} fill="#FEF08A" opacity={hit < 0.25 ? 0.45 : 0.14} />
          <ShipHandArm
            x={1240}
            y={525 - hit * 130}
            rotation={-12 + hit * 28}
            scale={1.75}
            flipX
            pose="grip"
            prop={<MalletProp x={76} y={-24} scale={3.1} rotation={-38} />}
          />
        </g>
      );
    }

    // #61 — Gran brújula naval de latón girando y fijando el rumbo norte
    case 's_ch4_golden_compass': {
      const needleAng = Math.sin(frame * 0.08) * Math.max(2, 42 * (1 - t));
      return (
        <g>
          <rect x="0" y="0" width="1920" height="1080" fill="#060B16" />
          <circle cx="960" cy="540" r="400" fill="#F59E0B" opacity="0.14" />
          <g transform="translate(960 540)">
            <circle cx="0" cy="0" r="305" fill="#181210" stroke="#D99B26" strokeWidth="18" />
            <circle cx="0" cy="0" r="270" fill="#FAF3E0" stroke={S_INK} strokeWidth="7" />
            <text x="0" y="-205" textAnchor="middle" fontFamily={FONTS.serifDisplay} fontSize="54" fontWeight="800" fill="#991B1B">N</text>
            <text x="0" y="242" textAnchor="middle" fontFamily={FONTS.serifDisplay} fontSize="48" fontWeight="800" fill="#334155">S</text>
            <text x="218" y="18" textAnchor="middle" fontFamily={FONTS.serifDisplay} fontSize="48" fontWeight="800" fill="#334155">E</text>
            <text x="-218" y="18" textAnchor="middle" fontFamily={FONTS.serifDisplay} fontSize="48" fontWeight="800" fill="#334155">O</text>
            <g transform={`rotate(${needleAng.toFixed(1)})`}>
              <polygon points="0,-188 28,0 -28,0" fill="#B91C1C" stroke={S_INK} strokeWidth="5" />
              <polygon points="0,188 28,0 -28,0" fill="#1E293B" stroke={S_INK} strokeWidth="5" />
              <circle cx="0" cy="0" r="22" fill="#D99B26" stroke={S_INK} strokeWidth="5" />
            </g>
          </g>
        </g>
      );
    }

    // #62 — Velero avanzando siguiendo una línea dorada de rumbo bajo estrellas
    case 's_ch4_course_not_wood':
      return (
        <g>
          <NewYearHarborBackdrop frame={frame} mood="midnight" fireworks={0.65} showPier={false} />
          <line x1="220" y1="680" x2="1780" y2="680" stroke="#F59E0B" strokeWidth="6" strokeDasharray="18 16" opacity="0.65" />
          <AnimatedSailboat x={680 + t * 440} y={640} scale={1.25} frame={frame} sailsUp newPlanksCount={2} />
        </g>
      );

    // #63 — Plano detalle luminoso de las tablas viejas y la nueva brillando juntas
    case 's_ch4_scars_afloat':
      return (
        <g>
          <NewYearHarborBackdrop frame={frame} mood="midnight" fireworks={0.5} showPier={false} />
          <AnimatedSailboat x={960} y={635} scale={1.9} frame={frame} sailsUp={false} newPlanksCount={1} />
        </g>
      );

    // #64 — Primer plano emotivo de Mateo sonriendo en paz bajo el brillo de los fuegos artificiales
    case 's_ch4_mateo_smiles_midnight':
      return (
        <g>
          <NewYearHarborBackdrop frame={frame} mood="midnight" fireworks={1.0} />
          <rect x="0" y="0" width="1920" height="1080" fill="#060A14" opacity="0.32" />
          <ShipCharacter role="mateo" x={960} y={1185} scale={3.25} facing={1} expression="peaceful" frame={frame} noFloorShadow />
        </g>
      );

    // #68 — Mateo, Valeria y Don Gabriel juntos en el muelle mirando los fuegos artificiales
    case 's_epi_trio_fireworks':
      return (
        <g>
          <NewYearHarborBackdrop frame={frame} mood="midnight" fireworks={1.0} />
          <ShipCharacter role="mateo" x={640} y={882} scale={1.9} facing={1} expression="peaceful" frame={frame} />
          <ShipCharacter role="valeria" x={960} y={882} scale={1.9} facing={-1} expression="warm" frame={frame} holdSparkler />
          <ShipCharacter role="gabriel" x={1280} y={882} scale={1.92} facing={-1} expression="wise" frame={frame} holdLantern />
        </g>
      );

    // #70 — Valeria compartiendo una bengala dorada encendida con Mateo
    case 's_epi_valeria_shares_sparkler':
      return (
        <g>
          <NewYearHarborBackdrop frame={frame} mood="midnight" fireworks={0.9} />
          <ShipCharacter role="mateo" x={740} y={882} scale={2.05} facing={1} expression="warm" frame={frame} holdSparkler />
          <ShipCharacter role="valeria" x={1180} y={882} scale={2.05} facing={-1} expression="warm" frame={frame} holdSparkler />
        </g>
      );

    // #71 — Plano detalle de manos soltando la gruesa soga de amarre del bolardo
    case 's_epi_untie_rope':
      return (
        <g>
          <NewYearHarborBackdrop frame={frame} mood="dawn" showPier={false} />
          <rect x="0" y="660" width="1920" height="420" fill="#231612" stroke={S_INK} strokeWidth="6" />
          {/* Bolardo metálico grande + soga levantándose */}
          <rect x="860" y="450" width="200" height="250" rx="22" fill="#334155" stroke={S_INK} strokeWidth="8" />
          <rect x="820" y="420" width="280" height="58" rx="16" fill="#475569" stroke={S_INK} strokeWidth="8" />
          <ellipse cx="960" cy={565 - pop * 180} rx="155" ry="44" fill="none" stroke="#C59B5F" strokeWidth="26" />
          <ellipse cx="960" cy={565 - pop * 180} rx="155" ry="44" fill="none" stroke={S_INK} strokeWidth="4" />
          <ShipHandArm x={720 + pop * 130} y={555 - pop * 175} rotation={-12} scale={1.65} pose="grip" />
        </g>
      );

    // #73 — La vela mayor desplegándose e inflándose con el viento del 1 de enero
    case 's_epi_sail_rises':
      return (
        <g>
          <NewYearHarborBackdrop frame={frame} mood="dawn" fireworks={0.4} showPier={false} />
          <AnimatedSailboat x={960} y={645} scale={1.45} frame={frame} sailsUp newPlanksCount={2} />
        </g>
      );

    // #74 — El velero separándose del muelle con su primera tabla dorada reluciendo
    case 's_epi_one_plank_glint':
      return (
        <g>
          <NewYearHarborBackdrop frame={frame} mood="dawn" />
          <AnimatedSailboat x={960 + t * 380} y={655} scale={1.14} frame={frame} sailsUp newPlanksCount={2} />
          <ShipCharacter role="gabriel" x={360} y={880} scale={1.85} facing={1} expression="wise" frame={frame} />
          <ShipCharacter role="valeria" x={580} y={880} scale={1.85} facing={1} expression="warm" frame={frame} />
        </g>
      );

    // #75 — Don Gabriel y Valeria saludando felices desde el muelle iluminado
    case 's_epi_gabriel_valeria_wave':
      return (
        <g>
          <NewYearHarborBackdrop frame={frame} mood="dawn" fireworks={0.5} />
          <ShipCharacter role="gabriel" x={760} y={884} scale={2.05} facing={1} expression="wise" frame={frame} rightArm={{ shoulder: -130 + Math.sin(frame * 0.25) * 18, elbow: -18 }} />
          <ShipCharacter role="valeria" x={1160} y={884} scale={2.05} facing={-1} expression="warm" frame={frame} rightArm={{ shoulder: -130 - Math.sin(frame * 0.25) * 18, elbow: -18 }} />
        </g>
      );

    // #77 — Mateo al timón mirando el horizonte despejado con calma total
    case 's_epi_sailing_midnight_sea':
      return (
        <g>
          <NewYearHarborBackdrop frame={frame} mood="dawn" showPier={false} />
          {/* Cubierta y timón de madera en primer plano */}
          <rect x="0" y="790" width="1920" height="290" fill="#5A3620" stroke={S_INK} strokeWidth="6" />
          <g transform="translate(1190 790)">
            <circle cx="0" cy="0" r="145" fill="none" stroke="#8B5A2B" strokeWidth="22" />
            {Array.from({ length: 8 }, (_, i) => {
              const a = (i * Math.PI) / 4 + Math.sin(frame * 0.06) * 0.25;
              return <line key={i} x1="0" y1="0" x2={(Math.cos(a) * 175).toFixed(1)} y2={(Math.sin(a) * 175).toFixed(1)} stroke="#6E4427" strokeWidth="14" strokeLinecap="round" />;
            })}
            <circle cx="0" cy="0" r="24" fill="#D99B26" stroke={S_INK} strokeWidth="5" />
          </g>
          <ShipCharacter role="mateo" x={860} y={885} scale={2.12} facing={1} expression="peaceful" frame={frame} rightArm={{ shoulder: -64, elbow: -18 }} />
        </g>
      );

    // #78 — Velero navegando hacia el amanecer dorado con cielo iluminado
    case 's_epi_newyear_banner_sky':
      return (
        <g>
          <NewYearHarborBackdrop frame={frame} mood="dawn" fireworks={0.65} showPier={false} />
          <AnimatedSailboat x={640 + t * 460} y={645} scale={1.25} frame={frame} sailsUp newPlanksCount={4} />
        </g>
      );

    // #80 — Plano general final épico del velero navegando hacia el amanecer del Año Nuevo
    case 's_epi_final_happy_new_year':
      return (
        <g>
          <NewYearHarborBackdrop frame={frame} mood="dawn" fireworks={0.85} showPier={false} />
          <AnimatedSailboat x={820 + t * 240} y={655} scale={1.22} frame={frame} sailsUp newPlanksCount={6} />
          <text
            x="960"
            y="215"
            textAnchor="middle"
            fontFamily={FONTS.serifDisplay}
            fontSize="82"
            fontWeight="800"
            fill="#FAF6EE"
            opacity={pop}
          >
            ¡Feliz Año Nuevo!
          </text>
        </g>
      );

    default:
      return null;
  }
}
