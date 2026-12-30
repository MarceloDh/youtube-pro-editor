import React from 'react';
import { spring } from 'remotion';
import { FONTS } from '../fonts';
import { MovingExpressTrainBackdrop, TrainCarBackdrop, TrainCorridorBackdrop } from './TrainBackdrops';
import {
  SteamingMugProp,
  T_INK,
  TrainCharacter,
  TrainHandArm,
  TrainTicketProp,
} from './TrainCharacters';
import { HotelCharacter } from './HotelCharacters';

export function renderTrainSceneA(
  variant: string,
  frame: number,
  fps: number,
  t: number
): React.ReactNode | null {
  const pop = spring({ frame: Math.max(0, frame - 4), fps, config: { damping: 16, stiffness: 120 } });
  const sway = Math.sin(frame * 0.14) * 3.5;

  switch (variant) {
    // #2 — Expreso nocturno completo cruzando viaducto de piedra bajo luna llena con vapor y bielas girando
    case 't_pro_express_viaduct':
      return (
        <MovingExpressTrainBackdrop
          frame={frame}
          mood="bridge"
          trainOffsetX={-120 + t * 240}
          trainScale={1.02}
          speed={1.05}
        />
      );

    // #4 — Plano medio lateral de la locomotora expulsando vapor blanco contra cielo índigo
    case 't_pro_loco_steam_side':
      return (
        <g transform="translate(-860 -285) scale(1.68)">
          <MovingExpressTrainBackdrop frame={frame} mood="night" trainOffsetX={-40 + t * 90} speed={1.25} />
        </g>
      );

    // #5 — Andén nevado: Bruno sube al vagón 12 sacudiéndose nieve de los hombros
    case 't_pro_bruno_boards_12':
      return (
        <g>
          <rect x="-40" y="-40" width="2000" height="1160" fill="#080F1E" />
          {/* Costado del Vagón 12 en el andén */}
          <rect x="760" y="120" width="1200" height="690" fill="#3D1A22" stroke={T_INK} strokeWidth="6" />
          <rect x="760" y="640" width="1200" height="22" fill="#D99B26" stroke={T_INK} strokeWidth="3.5" />
          {/* Puerta abierta del vagón con placa 12 y luz tibia saliendo */}
          <rect x="860" y="210" width="260" height="580" fill="#1D1412" stroke="#D99B26" strokeWidth="6" />
          <rect x="880" y="230" width="220" height="540" fill="#F59E0B" opacity="0.22" />
          <rect x="920" y="135" width="140" height="54" rx="6" fill="#161110" stroke="#D99B26" strokeWidth="3.5" />
          <text x="990" y="173" textAnchor="middle" fontFamily={FONTS.serifDisplay} fontSize="34" fontWeight="800" fill="#FEF3C7">
            VAGÓN 12
          </text>
          {/* Farol del andén nevado */}
          <g transform="translate(360 170)">
            <rect x="-10" y="90" width="20" height="570" fill="#1E293B" stroke={T_INK} strokeWidth="4" />
            <circle cx="0" cy="60" r="160" fill="#FEF08A" opacity="0.16" />
            <polygon points="-38,24 38,24 24,90 -24,90" fill="#FEF08A" stroke={T_INK} strokeWidth="4" />
          </g>
          {/* Andén cubierto de nieve */}
          <rect x="-40" y="805" width="2000" height="310" fill="#192234" stroke={T_INK} strokeWidth="5" />
          <path d="M -40 825 Q 420 808, 920 828 L 920 1120 L -40 1120 Z" fill="#CBD5E1" opacity="0.25" />
          <TrainCharacter
            role="bruno"
            x={540 + t * 260}
            y={875}
            scale={1.85}
            facing={1}
            expression="tired"
            frame={frame}
            holdSatchel
            walkPhase={frame * 0.18}
          />
          {/* Copos de nieve cayendo en primer plano */}
          {Array.from({ length: 28 }, (_, i) => {
            const nx = ((i * 73 - frame * 5) % 1920 + 1920) % 1920;
            const ny = (i * 89 + frame * 6) % 1080;
            return <circle key={i} cx={nx} cy={ny} r={i % 3 === 0 ? 4 : 2.5} fill="#FAF6EE" opacity="0.65" />;
          })}
        </g>
      );

    // #6 — Interior vagón 12: la puerta corrediza se cierra detrás de Bruno
    case 't_pro_door_slides_shut': {
      const closeX = pop * 220;
      return (
        <g>
          <TrainCarBackdrop frame={frame} variant="vagon_12" showTable={false} />
          {/* Marco y puerta corrediza cerrándose a la izquierda */}
          <rect x="140" y="130" width="320" height="640" fill="#0B1324" stroke="#D99B26" strokeWidth="6" />
          <rect x={140 - (220 - closeX)} y="138" width="304" height="624" fill="#3B2118" stroke={T_INK} strokeWidth="5" />
          <rect x={182 - (220 - closeX)} y="200" width="220" height="260" rx="8" fill="#0C172D" stroke="#C9963B" strokeWidth="4" />
          <TrainCharacter role="bruno" x={780} y={880} scale={1.92} facing={1} expression="curious" frame={frame} holdSatchel holdTicket />
        </g>
      );
    }

    // #7 — Pasajeros susurrando en el pasillo señalando hacia adelante (personaje completo de alta calidad)
    case 't_pro_corridor_whispers':
      return (
        <g>
          <TrainCorridorBackdrop frame={frame} carLabel="VAGÓN 12" warmth={0.55} />
          <HotelCharacter
            role="guest_coat"
            x={1240}
            y={885}
            scale={1.85}
            facing={-1}
            expression="sly"
            frame={frame}
            rightArm={{ shoulder: -76, elbow: -14 }}
          />
          <TrainCharacter role="bruno" x={660} y={885} scale={1.85} facing={1} expression="curious" frame={frame} holdTicket holdSatchel lookX={0.8} />
          <text x="1220" y="340" textAnchor="middle" fontFamily={FONTS.handwritten} fontSize="48" fontWeight="700" fill="#FDE68A" opacity={pop}>
            «La fiesta está adelante...»
          </text>
        </g>
      );

    // #8 — Macro mano orgánica de Bruno sosteniendo el boleto de tren crema
    case 't_pro_ticket_macro':
      return (
        <g>
          <TrainCarBackdrop frame={frame} variant="vagon_12" showTable={false} />
          <rect x="0" y="0" width="1920" height="1080" fill="#070B14" opacity="0.58" />
          <circle cx="1050" cy="520" r="240" fill="#F59E0B" opacity="0.16" />
          <TrainHandArm
            x={860}
            y={585 + sway}
            rotation={-6}
            scale={1.85}
            pose="pinch"
            prop={<TrainTicketProp x={64} y={-24} scale={2.55} rotation={-10} />}
          />
        </g>
      );

    // #9 — Asiento vacío y acogedor junto a ventana nevada con lámpara encendida
    case 't_pro_empty_window_seat':
      return (
        <g transform="translate(-140 -90) scale(1.15)">
          <TrainCarBackdrop frame={frame} variant="vagon_4" showTable speed={1.15} />
          {/* Halo cálido invitando a sentarse */}
          <circle cx="715" cy="665" r="145" fill="#F59E0B" opacity={0.14 + Math.sin(frame * 0.14) * 0.04} />
        </g>
      );

    // #12 — Bruno avanzando por el pasillo estrecho sujetándose de los respaldos mientras el tren se mece
    case 't_ch1_narrow_aisle_walk':
      return (
        <g transform={`translate(${(sway * 1.4).toFixed(1)} 0)`}>
          <TrainCorridorBackdrop frame={frame} carLabel="VAGÓN 11" warmth={0.62} />
          <TrainCharacter
            role="bruno"
            x={720 + t * 340}
            y={890}
            scale={1.85}
            facing={1}
            expression="hurried"
            frame={frame}
            holdSatchel
            walkPhase={frame * 0.24}
            lean={6}
            rightArm={{ shoulder: -54, elbow: -16 }}
          />
        </g>
      );

    // #13 — Placa de bronce sobre dintel pasando rápido: VAGÓN 11 -> 10 -> 9
    case 't_ch1_car_numbers_pass': {
      const carNum = t < 0.33 ? 11 : t < 0.66 ? 10 : 9;
      return (
        <g>
          <rect x="0" y="0" width="1920" height="1080" fill="#1A110E" />
          {/* Dintel de madera de nogal + remaches */}
          <rect x="0" y="180" width="1920" height="680" fill="#2E1B14" stroke={T_INK} strokeWidth="6" />
          <line x1="0" y1="240" x2="1920" y2="240" stroke="#D99B26" strokeWidth="6" />
          <line x1="0" y1="800" x2="1920" y2="800" stroke="#D99B26" strokeWidth="6" />
          {/* Gran placa de bronce central cambiando de número */}
          <g transform={`translate(960 ${520 + sway})`}>
            <circle cx="0" cy="0" r="320" fill="#F59E0B" opacity="0.14" />
            <rect x="-360" y="-135" width="720" height="270" rx="22" fill="#171110" stroke="#D99B26" strokeWidth="10" />
            <rect x="-332" y="-108" width="664" height="216" rx="14" fill="none" stroke="#8B6424" strokeWidth="4" />
            <text x="0" y="34" textAnchor="middle" fontFamily={FONTS.serifDisplay} fontSize="126" fontWeight="800" fill="#FEF3C7">
              VAGÓN {carNum}
            </text>
          </g>
        </g>
      );
    }

    // #14 — Plano detalle de mano orgánica abriendo puerta corrediza de madera y latón
    case 't_ch1_sliding_door_hand': {
      const slide = pop * 220;
      return (
        <g>
          <TrainCarBackdrop frame={frame} variant="vagon_4" showTable={false} />
          {/* Puerta corrediza deslizándose hacia la derecha */}
          <g transform={`translate(${slide.toFixed(1)} 0)`}>
            <rect x="640" y="0" width="1320" height="1080" fill="#3B2118" stroke={T_INK} strokeWidth="8" />
            <rect x="740" y="130" width="640" height="460" rx="14" fill="#F59E0B" opacity="0.22" stroke="#D99B26" strokeWidth="8" />
            {/* Manija vertical de latón */}
            <rect x="676" y="450" width="34" height="210" rx="12" fill="#D99B26" stroke={T_INK} strokeWidth="5" />
          </g>
          <TrainHandArm x={645 + slide} y={555} rotation={-4} scale={1.72} pose="grip" />
        </g>
      );
    }

    // #16 — Bruno entra al Vagón 4: lámparas de bronce oscilando con luz ámbar cálida
    case 't_ch1_enter_car4_warmth':
      return (
        <g>
          <TrainCarBackdrop frame={frame} variant="vagon_4" showTable speed={1.0} />
          <circle cx="960" cy="480" r="560" fill="#F59E0B" opacity="0.14" />
          <TrainCharacter role="bruno" x={390 + t * 140} y={880} scale={1.82} facing={1} expression="curious" frame={frame} holdSatchel walkPhase={frame * 0.16} />
          <TrainCharacter role="clara" x={1220} y={872} scale={1.78} facing={-1} expression="warm" frame={frame} holdMug />
        </g>
      );

    // #17 — Plano medio de Clara junto a la mesa mirando caer la nieve por la ventana
    case 't_ch1_clara_at_window':
      return (
        <g transform="translate(-490 -205) scale(1.42)">
          <TrainCarBackdrop frame={frame} variant="vagon_4" showTable speed={0.95} />
          <TrainCharacter role="clara" x={1150} y={868} scale={1.82} facing={-1} expression="peaceful" frame={frame} holdMug lookX={-0.3} />
        </g>
      );

    // #18 — Vista desde la ventana: tren cruzando puente iluminado sobre río nevado
    case 't_ch1_bridge_view_window':
      return (
        <g>
          <MovingExpressTrainBackdrop frame={frame} mood="bridge" trainOffsetX={-340 + t * 180} trainScale={0.86} speed={0.85} />
          {/* Marco de ventana interior del vagón en primer plano */}
          <path
            d="M 0 0 H 1920 V 1080 H 0 Z M 130 95 V 985 H 1790 V 95 Z"
            fill="#241410"
            fillRule="evenodd"
          />
          <rect x="130" y="95" width="1660" height="890" rx="18" fill="none" stroke="#D99B26" strokeWidth="10" />
          <rect x="130" y="95" width="105" height="890" fill="#5D1A25" stroke={T_INK} strokeWidth="4" />
          <rect x="1685" y="95" width="105" height="890" fill="#5D1A25" stroke={T_INK} strokeWidth="4" />
        </g>
      );

    // #19 — Clara levanta la mirada con sonrisa cálida y señala el asiento libre
    case 't_ch1_clara_invites':
      return (
        <g>
          <TrainCarBackdrop frame={frame} variant="vagon_4" showTable speed={0.9} />
          <TrainCharacter
            role="clara"
            x={1195}
            y={875}
            scale={1.92}
            facing={-1}
            expression="warm"
            frame={frame}
            holdMug
            leftArm={{ shoulder: -54, elbow: -20 }}
            lookX={0.5}
          />
          <TrainCharacter role="bruno" x={580} y={880} scale={1.86} facing={1} expression="curious" frame={frame} holdSatchel />
          <text x="1190" y="255" textAnchor="middle" fontFamily={FONTS.handwritten} fontSize="48" fontWeight="700" fill="#FEF3C7" opacity={pop}>
            «Siéntate, queda té caliente»
          </text>
        </g>
      );

    // #20 — Plano detalle sobre la mesa: tetera y taza de té de canela humeando
    case 't_ch1_tea_kettle_macro':
      return (
        <g>
          <rect x="0" y="0" width="1920" height="1080" fill="#1F1310" />
          {/* Ventana nevada desenfocada detrás */}
          <rect x="260" y="60" width="1400" height="580" rx="22" fill="#0B1427" stroke="#C9963B" strokeWidth="8" />
          {Array.from({ length: 24 }, (_, i) => (
            <circle key={i} cx={((i * 71 - frame * 8) % 1360 + 1360) % 1360 + 280} cy={(i * 53 + frame * 4) % 540 + 80} r="4" fill="#FAF6EE" opacity="0.55" />
          ))}
          {/* Superficie de mesa de nogal cálida */}
          <rect x="0" y="620" width="1920" height="460" fill="#4A2A1C" stroke={T_INK} strokeWidth="7" />
          <circle cx="960" cy="600" r="380" fill="#F59E0B" opacity="0.16" />
          {/* Tetera de cerámica y latón a la izquierda */}
          <g transform="translate(740 695)">
            <ellipse cx="0" cy="54" rx="145" ry="26" fill="#180D0A" opacity="0.55" />
            <path d="M 110 -40 C 195 -85, 200 10, 120 25" fill="none" stroke="#9A5B3A" strokeWidth="26" strokeLinecap="round" />
            <path d="M -115 -35 C -195 -35, -195 55, -110 55" fill="none" stroke="#7A4428" strokeWidth="22" strokeLinecap="round" />
            <ellipse cx="0" cy="0" rx="128" ry="105" fill="#9A5B3A" stroke={T_INK} strokeWidth="6" />
            <ellipse cx="0" cy="-98" rx="68" ry="20" fill="#D99B26" stroke={T_INK} strokeWidth="5" />
            <circle cx="0" cy="-125" r="18" fill="#B4822C" stroke={T_INK} strokeWidth="4.5" />
          </g>
          {/* Taza grande humeante a la derecha */}
          <SteamingMugProp x={1210} y={705} scale={6.8} frame={frame} />
        </g>
      );

    // #21 — Primer plano de Bruno dudando, mirando entre la silla tibia y el pasillo
    case 't_ch1_bruno_hesitates': {
      const lookDir = Math.sin(frame * 0.08);
      return (
        <g>
          <TrainCarBackdrop frame={frame} variant="vagon_4" showTable={false} speed={0.85} />
          <rect x="0" y="0" width="1920" height="1080" fill="#080B14" opacity="0.38" />
          <TrainCharacter
            role="bruno"
            x={960}
            y={1210}
            scale={3.45}
            facing={1}
            expression="anxious"
            frame={frame}
            lookX={lookDir}
            noFloorShadow
          />
        </g>
      );
    }

    // #22 — Un pasajero apurado cruza por detrás susurrando «en el vagón uno hay música»
    case 't_ch1_hurried_rumor':
      return (
        <g>
          <TrainCarBackdrop frame={frame} variant="vagon_4" showTable={false} speed={1.05} />
          <HotelCharacter
            role="guest_coat"
            x={320 + t * 1240}
            y={878}
            scale={1.82}
            facing={1}
            expression="anxious"
            frame={frame}
            walkPhase={frame * 0.25}
            lean={6}
          />
          <TrainCharacter role="bruno" x={760} y={888} scale={1.88} facing={1} expression="curious" frame={frame} holdSatchel lookX={0.85} />
          <text x="960" y="255" textAnchor="middle" fontFamily={FONTS.handwritten} fontSize="48" fontWeight="700" fill="#FDE68A" opacity={pop}>
            «¡En el Vagón 1 hay música en vivo!»
          </text>
        </g>
      );

    // #23 — Bruno sonríe con disculpa a Clara levantando la mano: «Primero llego adelante»
    case 't_ch1_bruno_apologizes':
      return (
        <g>
          <TrainCarBackdrop frame={frame} variant="vagon_4" showTable speed={0.95} />
          <TrainCharacter
            role="bruno"
            x={720}
            y={882}
            scale={1.88}
            facing={1}
            expression="anxious"
            frame={frame}
            holdSatchel
            rightArm={{ shoulder: -76, elbow: -48 }}
          />
          <TrainCharacter role="clara" x={1210} y={874} scale={1.84} facing={-1} expression="peaceful" frame={frame} holdMug />
        </g>
      );

    // #24 — Clara asiente tranquila tomando su taza; Bruno ya de perfil hacia la salida
    case 't_ch1_clara_nods_calm':
      return (
        <g>
          <TrainCarBackdrop frame={frame} variant="vagon_4" showTable speed={0.95} />
          <TrainCharacter role="clara" x={760} y={876} scale={1.88} facing={1} expression="warm" frame={frame} holdMug headTilt={Math.sin(frame * 0.14) * 5} />
          <TrainCharacter
            role="bruno"
            x={1320 + t * 280}
            y={884}
            scale={1.82}
            facing={1}
            expression="hurried"
            frame={frame}
            holdSatchel
            walkPhase={frame * 0.22}
          />
        </g>
      );

    // #25 — Puerta del Vagón 4 cerrándose detrás de Bruno; la calidez queda atrás
    case 't_ch1_car4_door_closes': {
      const shut = Math.min(1, t * 1.35);
      return (
        <g>
          <rect x="0" y="0" width="1920" height="1080" fill="#141016" />
          {/* Luz cálida del Vagón 4 reduciéndose al cerrarse la puerta */}
          <rect x="640" y="130" width="640" height="790" fill="#F59E0B" opacity={0.42 * (1 - shut * 0.65)} />
          <rect x={640 - (1 - shut) * 440} y="130" width="640" height="790" fill="#361E16" stroke={T_INK} strokeWidth="7" />
          <rect x={760 - (1 - shut) * 440} y="220" width="400" height="330" rx="12" fill="#F59E0B" opacity={0.18 * (1 - shut * 0.5)} stroke="#D99B26" strokeWidth="6" />
          <g transform={`translate(${960 - (1 - shut) * 440} 180)`}>
            <rect x="-110" y="-30" width="220" height="60" rx="8" fill="#161110" stroke="#D99B26" strokeWidth="4" />
            <text x="0" y="12" textAnchor="middle" fontFamily={FONTS.serifDisplay} fontSize="34" fontWeight="800" fill="#FEF3C7">
              VAGÓN 4
            </text>
          </g>
        </g>
      );
    }

    default:
      return null;
  }
}
