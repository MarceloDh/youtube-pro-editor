import React from 'react';
import { spring } from 'remotion';
import { PocketWatchProp, TimeGiverCharacter } from './TimeGiverCharacters';
import {
  ClockTownBackdrop,
  HAND_FONT,
  InteriorBackdrop,
  SERIF_FONT,
  StoneBenchProp,
  StylizedHand,
  TG_INK,
  WoodenDoorProp,
} from './TimeGiverShared';

export type TimeGiverSceneIdC =
  // Capítulo III final (3 SVG únicas)
  | 'tg_ch3_two_warm_mugs'
  | 'tg_ch3_sofia_looks_watch'
  | 'tg_ch3_sofia_truth_closeup'
  // Capítulo IV (11 SVG únicas)
  | 'tg_ch4_morning_four_hours'
  | 'tg_ch4_three_knocks'
  | 'tg_ch4_aurelio_papers'
  | 'tg_ch4_hand_to_pocket'
  | 'tg_ch4_fear_whispers'
  | 'tg_ch4_deep_breath_empty_hand'
  | 'tg_ch4_eye_to_eye_firm'
  | 'tg_ch4_three_sec_silence'
  | 'tg_ch4_aurelio_walks_away'
  | 'tg_ch4_house_still_standing'
  | 'tg_ch4_watch_ticks_color'
  // Epílogo (6 SVG únicas)
  | 'tg_epi_sofia_window'
  | 'tg_epi_martin_checks_watch'
  | 'tg_epi_fixing_together'
  | 'tg_epi_scale_yes_no'
  | 'tg_epi_martin_solid_reflection'
  | 'tg_epi_walk_dawn_peace';

export const renderTimeGiverSceneC = (
  sceneId: TimeGiverSceneIdC,
  frame: number,
  fps: number,
  t: number
): React.ReactNode => {
  const pop = spring({ frame: Math.max(0, frame - 4), fps, config: { damping: 14, stiffness: 135 } });
  const pulse = Math.sin(frame * 0.24);

  switch (sceneId) {
    // #55 — Primer plano de Sofía entregándole una taza humeante sin pedir nada a cambio
    case 'tg_ch3_two_warm_mugs': {
      const offer = spring({ frame: Math.max(0, frame - 6), fps, config: { damping: 16, stiffness: 110 } });
      return (
        <g>
          <ClockTownBackdrop frame={frame} mood="night" showTower={false} mistOpacity={0.2} warmGlow={0.32} />
          <rect x="0" y="0" width="1920" height="1080" fill="#070A12" opacity="0.52" />
          <StylizedHand x={1320 - offer * 150} y={595} rotation={8} scale={1.55} sleeve="#7C5840" vest="#1E5B68" skin="#F0D8C6" flipX />
          <StylizedHand x={610 + offer * 110} y={635} rotation={-8} scale={1.55} sleeve="#2E3642" vest="#A8742A" />
          {/* Taza caliente con vapor subiendo */}
          <g transform={`translate(${(1050 - offer * 90).toFixed(1)} 535)`}>
            <circle cx="0" cy="0" r="145" fill="#F59E0B" opacity="0.16" />
            <rect x="-56" y="-42" width="112" height="114" rx="14" fill="#FAF6EE" stroke={TG_INK} strokeWidth="6" />
            <path d="M 56 -16 C 98 -16, 98 46, 56 46" fill="none" stroke={TG_INK} strokeWidth="10" />
            <path d={`M -22 -64 Q ${-38 + pulse * 10} -112, -16 -156`} fill="none" stroke="#FEF3C7" strokeWidth="6" strokeLinecap="round" opacity="0.7" />
            <path d={`M 18 -64 Q ${34 - pulse * 10} -118, 14 -162`} fill="none" stroke="#FEF3C7" strokeWidth="6" strokeLinecap="round" opacity="0.65" />
          </g>
        </g>
      );
    }

    // #56 — Sofía baja la vista hacia el reloj apagado sobre las manos de Martín
    case 'tg_ch3_sofia_looks_watch': {
      return (
        <g>
          <ClockTownBackdrop frame={frame} mood="night" showTower={false} mistOpacity={0.22} showLampX={[960]} />
          <StoneBenchProp x={960} y={860} scale={1.45} />
          <TimeGiverCharacter
            role="martin"
            x={770}
            y={860}
            scale={1.58}
            facing={1}
            expression="empty"
            frame={frame}
            headTilt={10}
            holdWatch
            watchHours={0.2}
            fadeOpacity={0.62}
            rightArm={{ shoulder: -34, elbow: -20 }}
          />
          <TimeGiverCharacter
            role="sofia"
            x={1150}
            y={860}
            scale={1.58}
            facing={-1}
            expression="concerned"
            frame={frame}
            headTilt={-10}
            lookX={0.6}
            lookY={0.7}
            holdMug
          />
        </g>
      );
    }

    // #57 — Primer plano sereno de Sofía hablando; Martín la mira con ojos abiertos en shock
    case 'tg_ch3_sofia_truth_closeup': {
      return (
        <g>
          <ClockTownBackdrop frame={frame} mood="night" showTower={false} mistOpacity={0.2} warmGlow={0.26} />
          <rect x="0" y="0" width="1920" height="1080" fill="#060910" opacity="0.45" />
          <TimeGiverCharacter
            role="sofia"
            x={1240}
            y={1095}
            scale={2.55}
            facing={-1}
            expression="concerned"
            frame={frame}
            lookX={0.5}
            noFloorShadow
          />
          <TimeGiverCharacter
            role="martin"
            x={640}
            y={1095}
            scale={2.45}
            facing={1}
            expression="empty"
            frame={frame}
            lookX={0.6}
            fadeOpacity={0.72}
            noFloorShadow
          />
        </g>
      );
    }

    // #60 — Mañana fresca: Martín despierta mirando su reloj con 4 horas tenues
    case 'tg_ch4_morning_four_hours': {
      return (
        <g>
          <InteriorBackdrop wallColor="#182233" floorColor="#201814" windowX={1320} windowTint="#3B5378" warmLamp={false} />
          <polygon points="1320,180 1600,180 1160,860 760,860" fill="#BAE6FD" opacity="0.12" />
          <TimeGiverCharacter
            role="martin"
            x={860}
            y={892}
            scale={1.72}
            facing={1}
            expression="tired"
            frame={frame}
            holdWatch
            watchHours={4}
            fadeOpacity={0.78}
            rightArm={{ shoulder: -54, elbow: -26 }}
          />
        </g>
      );
    }

    // #61 — Tres golpes secos vibrando en la puerta de madera (SFX: door_knock.wav)
    case 'tg_ch4_three_knocks': {
      const k1 = frame >= 6 && frame < 16 ? 1 : 0;
      const k2 = frame >= 19 && frame < 29 ? 1 : 0;
      const k3 = frame >= 32 && frame < 44 ? 1 : 0;
      const hit = k1 || k2 || k3;
      const vib = hit ? Math.sin(frame * 2.5) * 9 : 0;
      return (
        <g>
          <InteriorBackdrop wallColor="#151B28" windowX={0} />
          <g transform={`translate(${vib.toFixed(1)} 0)`}>
            <WoodenDoorProp x={960} y={880} openAmount={0} scale={1.36} />
          </g>
          {/* Ondas concéntricas visuales en cada uno de los 3 golpes */}
          {hit ? (
            <g stroke="#FEF08A" strokeWidth="6" fill="none" opacity="0.85">
              <circle cx="960" cy="495" r={60 + (frame % 12) * 14} />
              <circle cx="960" cy="495" r={28 + (frame % 12) * 10} />
            </g>
          ) : null}
        </g>
      );
    }

    // #62 — Don Aurelio en el umbral con pila gigante de papeles bajo el brazo
    case 'tg_ch4_aurelio_papers': {
      return (
        <g>
          <InteriorBackdrop wallColor="#161D2B" windowX={220} windowTint="#334766" />
          <WoodenDoorProp x={1280} y={830} openAmount={0.85} scale={1.08} lightBehind />
          <TimeGiverCharacter
            role="aurelio"
            x={1240}
            y={878}
            scale={1.72}
            facing={-1}
            expression="demanding"
            frame={frame}
            rightArm={{ shoulder: -54, elbow: -22 }}
          />
          {/* Pila gigante de papeles bajo el brazo */}
          <g transform="translate(1115 690)">
            <rect x="-58" y="-120" width="116" height="130" rx="5" fill="#E2E8F0" stroke={TG_INK} strokeWidth="4.5" />
            {[-95, -70, -45, -20, 0].map((py, i) => (
              <line key={i} x1="-42" y1={py} x2="42" y2={py} stroke="#64748B" strokeWidth="3.5" />
            ))}
          </g>
          <TimeGiverCharacter
            role="martin"
            x={720}
            y={888}
            scale={1.65}
            facing={1}
            expression="guilty"
            frame={frame}
            fadeOpacity={0.82}
          />
        </g>
      );
    }

    // #63 — Primer plano de la mano de Martín yendo por reflejo hacia el bolsillo del reloj
    case 'tg_ch4_hand_to_pocket': {
      const reach = spring({ frame: Math.max(0, frame - 6), fps, config: { damping: 14, stiffness: 120 } });
      return (
        <g>
          <rect x="0" y="0" width="1920" height="1080" fill="#0B0F18" />
          {/* Chaleco ocre de Martín en macro */}
          <rect x="520" y="120" width="880" height="840" rx="28" fill="#A8742A" stroke={TG_INK} strokeWidth="8" />
          <path d="M 760 490 L 1160 490 L 1160 760 C 1160 800, 760 800, 760 760 Z" fill="#744D18" stroke={TG_INK} strokeWidth="7" />
          {/* Cadena de latón */}
          <path d="M 960 495 Q 1120 630, 1290 420" fill="none" stroke="#FBBF24" strokeWidth="9" />
          {/* Mano bajando por costumbre hacia el bolsillo desde el hombro de Martín */}
          <StylizedHand
            x={690 + reach * 210}
            y={420 + reach * 115}
            rotation={22}
            scale={1.65}
            sleeve="#2E3642"
            vest="#A8742A"
          />
        </g>
      );
    }

    // #64 — Rostro de Martín rodeado de susurros escritos a mano: "se va a molestar", "quedarás mal"
    case 'tg_ch4_fear_whispers': {
      const notes = [
        { x: 430, y: 280, text: 'Se va a molestar...' },
        { x: 1490, y: 270, text: 'Vas a quedar mal...' },
        { x: 410, y: 540, text: 'Siempre dices sí...' },
        { x: 1500, y: 550, text: 'No seas egoísta...' },
      ];
      return (
        <g>
          <rect x="0" y="0" width="1920" height="1080" fill="#070A12" />
          <TimeGiverCharacter
            role="martin"
            x={960}
            y={1125}
            scale={2.95}
            facing={1}
            expression="guilty"
            frame={frame}
            lookX={Math.sin(frame * 0.16) * 0.7}
            noFloorShadow
          />
          {notes.map((n, i) => {
            const p = spring({ frame: Math.max(0, frame - i * 8), fps, config: { damping: 16, stiffness: 145 } });
            return (
              <text
                key={i}
                x={n.x}
                y={n.y + Math.sin(frame * 0.12 + i) * 8}
                textAnchor="middle"
                fontFamily={HAND_FONT}
                fontSize="50"
                fontWeight="700"
                fill="#FCA5A5"
                opacity={p * 0.88}
              >
                {n.text}
              </text>
            );
          })}
        </g>
      );
    }

    // #65 — Martín respira hondo y saca la mano del bolsillo... completamente vacía
    case 'tg_ch4_deep_breath_empty_hand': {
      const out = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 16, stiffness: 110 } });
      return (
        <g>
          <InteriorBackdrop wallColor="#141C2B" windowX={1450} windowTint="#354B6B" />
          <rect x="0" y="0" width="1920" height="1080" fill="#070A12" opacity="0.46" />
          {/* Mano abierta y vacía (sin moneda!) emergiendo desde el cuerpo de Martín */}
          <StylizedHand
            x={820 + out * 160}
            y={565 - out * 45}
            rotation={-12}
            scale={1.85}
            sleeve="#2E3642"
            vest="#A8742A"
          />
          <text
            x="960"
            y="775"
            textAnchor="middle"
            fontFamily={SERIF_FONT}
            fontSize="50"
            fontWeight="700"
            fill="#FEF3C7"
            opacity={out}
          >
            Sin moneda. Sin culpa.
          </text>
        </g>
      );
    }

    // #66 — Plano medio firme: Martín mirando a Don Aurelio a los ojos sin encogerse
    case 'tg_ch4_eye_to_eye_firm': {
      return (
        <g>
          <InteriorBackdrop wallColor="#162030" windowX={220} windowTint="#3D5578" />
          <TimeGiverCharacter
            role="martin"
            x={660}
            y={940}
            scale={2.05}
            facing={1}
            expression="firm"
            frame={frame}
            lean={0}
            fadeOpacity={0.94}
            rightArm={{ shoulder: -14, elbow: -12 }}
          />
          <TimeGiverCharacter
            role="aurelio"
            x={1290}
            y={940}
            scale={1.98}
            facing={-1}
            expression="demanding"
            frame={frame}
          />
        </g>
      );
    }

    // #68 — Plano general quieto de ambos en la puerta durante 3 segundos tensos (SILENCIO TOTAL DE MÚSICA)
    case 'tg_ch4_three_sec_silence': {
      return (
        <g>
          <InteriorBackdrop wallColor="#121826" windowX={260} windowTint="#2D3F59" warmLamp={false} />
          <WoodenDoorProp x={1310} y={830} openAmount={0.85} scale={1.06} />
          <TimeGiverCharacter
            role="martin"
            x={760}
            y={882}
            scale={1.58}
            facing={1}
            expression="firm"
            frame={frame}
            fadeOpacity={0.96}
          />
          <TimeGiverCharacter
            role="aurelio"
            x={1210}
            y={882}
            scale={1.56}
            facing={-1}
            expression="demanding"
            frame={frame}
          />
        </g>
      );
    }

    // #69 — Don Aurelio frunce el ceño, murmura y se da media vuelta alejándose
    case 'tg_ch4_aurelio_walks_away': {
      return (
        <g>
          <ClockTownBackdrop frame={frame} mood="morning" towerHour={9} mistOpacity={0.14} />
          <rect x="0" y="180" width="660" height="640" fill="#1B2232" stroke={TG_INK} strokeWidth="6" />
          <WoodenDoorProp x={460} y={820} openAmount={0.7} scale={0.98} />
          <TimeGiverCharacter
            role="martin"
            x={540}
            y={880}
            scale={1.5}
            facing={1}
            expression="firm"
            frame={frame}
          />
          <TimeGiverCharacter
            role="aurelio"
            x={1040 + t * 440}
            y={880}
            scale={1.52}
            facing={1}
            expression="demanding"
            frame={frame}
            walkPhase={frame * 0.24}
          />
        </g>
      );
    }

    // #70 — Plano amplio de la casa de Martín en calma bajo el cielo: nada se derrumbó
    case 'tg_ch4_house_still_standing': {
      return (
        <g>
          <ClockTownBackdrop frame={frame} mood="morning" towerHour={9} mistOpacity={0.1} warmGlow={0.28} showLampX={[320, 1600]} />
          {/* Casa/taller de Martín intacta y serena al centro */}
          <g transform="translate(960 820)">
            <rect x="-250" y="-360" width="500" height="360" fill="#232C3F" stroke={TG_INK} strokeWidth="6" />
            <polygon points="-285,-356 0,-510 285,-356" fill="#3B2520" stroke={TG_INK} strokeWidth="6" />
            <rect x="-52" y="-170" width="104" height="170" fill="#4B2F21" stroke={TG_INK} strokeWidth="5" />
            <rect x="-185" y="-270" width="90" height="100" rx="4" fill="#FEF3C7" stroke={TG_INK} strokeWidth="4.5" opacity="0.86" />
            <rect x="95" y="-270" width="90" height="100" rx="4" fill="#FEF3C7" stroke={TG_INK} strokeWidth="4.5" opacity="0.86" />
          </g>
        </g>
      );
    }

    // #72 — Macro del reloj reactivándose (tic... tac) mientras el color vuelve a las manos de Martín
    case 'tg_ch4_watch_ticks_color': {
      const awake = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14, stiffness: 120 } });
      const tickPulse = Math.abs(Math.sin(frame * 0.28));
      return (
        <g>
          <rect x="0" y="0" width="1920" height="1080" fill="#0B0E16" />
          <circle cx="960" cy="510" r={(220 + awake * 320 + tickPulse * 45).toFixed(1)} fill="#F59E0B" opacity={0.18 * awake} />
          <circle cx="960" cy="510" r={(140 + awake * 150).toFixed(1)} fill="#FEF08A" opacity={0.24 * awake} />
          <StylizedHand x={660} y={670} rotation={-12} scale={1.6} skin="#EBD3BE" sleeve="#2E3642" vest="#A8742A" />
          <PocketWatchProp x={960} y={510} scale={9.6} hoursLeft={4 + awake * 6.5} frame={frame} />
          <text
            x="1410"
            y="430"
            textAnchor="middle"
            fontFamily={SERIF_FONT}
            fontSize="68"
            fontWeight="700"
            fill="#FEF3C7"
            opacity={awake}
          >
            tic... tac.
          </text>
        </g>
      );
    }

    // #74 — Tarde cálida: Sofía junto a una ventana rota preguntando tranquila a Martín
    case 'tg_epi_sofia_window': {
      return (
        <g>
          <ClockTownBackdrop frame={frame} mood="sunset" showTower={false} mistOpacity={0.1} warmGlow={0.45} />
          {/* Ventana con listón suelto en fachada cálida */}
          <g transform="translate(1180 340)">
            <rect x="0" y="0" width="260" height="290" rx="6" fill="#2A1D1B" stroke={TG_INK} strokeWidth="6" />
            <rect x="18" y="18" width="224" height="254" fill="#FDBA74" opacity="0.52" stroke={TG_INK} strokeWidth="4" />
            <line x1="130" y1="18" x2="178" y2="270" stroke={TG_INK} strokeWidth="7" />
          </g>
          <TimeGiverCharacter
            role="sofia"
            x={1160}
            y={882}
            scale={1.58}
            facing={-1}
            expression="smile"
            frame={frame}
            rightArm={{ shoulder: -44, elbow: -22 }}
          />
          <TimeGiverCharacter
            role="martin"
            x={760}
            y={882}
            scale={1.6}
            facing={1}
            expression="kind"
            frame={frame}
            holdWatch
            watchHours={10}
          />
        </g>
      );
    }

    // #75 — Martín mira su reloj brillante, sonríe con calma y asiente
    case 'tg_epi_martin_checks_watch': {
      return (
        <g>
          <ClockTownBackdrop frame={frame} mood="sunset" showTower={false} mistOpacity={0.08} warmGlow={0.55} />
          <TimeGiverCharacter
            role="martin"
            x={960}
            y={1040}
            scale={2.4}
            facing={1}
            expression="smile"
            frame={frame}
            headTilt={Math.sin(frame * 0.14) * 4}
            holdWatch
            watchHours={11}
            rightArm={{ shoulder: -62, elbow: -26 }}
            noFloorShadow
          />
        </g>
      );
    }

    // #76 — Martín y Sofía reparando la ventana juntos con luz cálida de atardecer
    case 'tg_epi_fixing_together': {
      const hammer = Math.sin(frame * 0.35) * 18;
      return (
        <g>
          <ClockTownBackdrop frame={frame} mood="sunset" towerHour={6} mistOpacity={0.08} warmGlow={0.62} />
          <g transform="translate(960 440)">
            <rect x="-150" y="-120" width="300" height="240" rx="8" fill="#3B241D" stroke={TG_INK} strokeWidth="6" />
            <rect x="-132" y="-102" width="264" height="204" fill="#FEF3C7" opacity="0.68" stroke={TG_INK} strokeWidth="4" />
            <line x1="0" y1="-102" x2="0" y2="102" stroke={TG_INK} strokeWidth="6" />
            <line x1="-132" y1="0" x2="132" y2="0" stroke={TG_INK} strokeWidth="6" />
          </g>
          <TimeGiverCharacter
            role="martin"
            x={730}
            y={882}
            scale={1.58}
            facing={1}
            expression="smile"
            frame={frame}
            rightArm={{ shoulder: -76 + hammer, elbow: -22 }}
          />
          <TimeGiverCharacter
            role="sofia"
            x={1190}
            y={882}
            scale={1.56}
            facing={-1}
            expression="smile"
            frame={frame}
            rightArm={{ shoulder: -54, elbow: -20 }}
          />
        </g>
      );
    }

    // #78 — Metáfora visual limpia: una palabra "SÍ" que solo brilla cuando existe el "NO"
    case 'tg_epi_scale_yes_no': {
      const tilt = Math.sin(frame * 0.08) * 3.5;
      return (
        <g>
          <ClockTownBackdrop frame={frame} mood="dawn" showTower={false} mistOpacity={0.12} warmGlow={0.5} />
          <rect x="0" y="0" width="1920" height="1080" fill="#0B0D14" opacity="0.52" />
          {/* Balanza editorial en latón dorado */}
          <g transform="translate(960 590)">
            <rect x="-14" y="-190" width="28" height="390" rx="8" fill="#D99B26" stroke={TG_INK} strokeWidth="5" />
            <rect x="-140" y="185" width="280" height="34" rx="10" fill="#92400E" stroke={TG_INK} strokeWidth="5" />
            <g transform={`translate(0 -165) rotate(${tilt.toFixed(2)})`}>
              <line x1="-380" y1="0" x2="380" y2="0" stroke="#FBBF24" strokeWidth="14" strokeLinecap="round" />
              <circle cx="-380" cy="115" r="105" fill="#1E293B" stroke="#FBBF24" strokeWidth="6" />
              <text x="-380" y="138" textAnchor="middle" fontFamily={SERIF_FONT} fontSize="82" fontWeight="700" fill="#CBD5E1">
                NO
              </text>
              <circle cx="380" cy="115" r="112" fill="#F59E0B" opacity="0.24" />
              <circle cx="380" cy="115" r="105" fill="#78350F" stroke="#FEF08A" strokeWidth="6" />
              <text x="380" y="138" textAnchor="middle" fontFamily={SERIF_FONT} fontSize="82" fontWeight="700" fill="#FEF3C7">
                SÍ
              </text>
            </g>
          </g>
        </g>
      );
    }

    // #80 — Martín frente al mismo escaparate: ahora su reflejo es nítido, sólido y luminoso
    case 'tg_epi_martin_solid_reflection': {
      return (
        <g>
          <ClockTownBackdrop frame={frame} mood="dawn" showTower={false} mistOpacity={0.08} warmGlow={0.65} />
          <g transform="translate(1040 200)">
            <rect x="0" y="0" width="680" height="610" rx="8" fill="#2A201E" stroke={TG_INK} strokeWidth="7" />
            <rect x="26" y="26" width="628" height="558" fill="#4B382D" stroke={TG_INK} strokeWidth="4" />
            <circle cx="340" cy="300" r="220" fill="#F59E0B" opacity="0.22" />
            <TimeGiverCharacter
              role="martin"
              x={330}
              y={540}
              scale={1.5}
              facing={-1}
              expression="smile"
              frame={frame}
              holdWatch
              watchHours={12}
              fadeOpacity={0.95}
              noFloorShadow
            />
          </g>
          <TimeGiverCharacter
            role="martin"
            x={780}
            y={892}
            scale={1.68}
            facing={1}
            expression="smile"
            frame={frame}
            holdWatch
            watchHours={12}
          />
        </g>
      );
    }

    // #82 — Martín caminando sereno hacia el amanecer con su reloj encendido junto al corazón
    case 'tg_epi_walk_dawn_peace': {
      return (
        <g>
          <ClockTownBackdrop frame={frame} mood="dawn" towerHour={7} mistOpacity={0.08} warmGlow={0.78} showLampX={[]} />
          <TimeGiverCharacter
            role="martin"
            x={640 + t * 260}
            y={888}
            scale={1.58}
            facing={1}
            expression="smile"
            frame={frame}
            holdWatch
            watchHours={12}
            walkPhase={frame * 0.16}
            rightArm={{ shoulder: -46, elbow: -26 }}
          />
          <TimeGiverCharacter
            role="sofia"
            x={470 + t * 250}
            y={884}
            scale={1.52}
            facing={1}
            expression="smile"
            frame={frame}
            walkPhase={frame * 0.16 + 1.4}
          />
        </g>
      );
    }
  }
};
