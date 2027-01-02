import React from 'react';
import { FONTS } from '../fonts';
import { BrrumarioAtmosphere } from './BrrumarioAtmosphere';
import {
  CliffLighthouseBackdrop,
  CoastalRain,
  LanternRoomBackdrop,
} from './LighthouseBackdrops';
import {
  BrassOilCanProp,
  LH_INK,
  LighthouseCharacter,
  LighthouseLogbookProp,
  LitMatchProp,
} from './LighthouseCharacters';

export type LighthouseSceneIdA =
  | 'lh_pro_hand_on_lever_macro'
  | 'lh_pro_rain_curved_glass_cu'
  | 'lh_pro_climb_iron_stairs_med'
  | 'lh_pro_boots_steps_macro'
  | 'lh_pro_wipe_salty_glass_cu'
  | 'lh_pro_oil_can_pour_macro'
  | 'lh_pro_gears_brass_macro'
  | 'lh_pro_fresnel_spin_med'
  | 'lh_pro_beam_cuts_fog_wide'
  | 'lh_pro_sebastian_weary_cu'
  | 'lh_pro_empty_horizon_wide'
  | 'lh_pro_cold_stone_path_med'
  | 'lh_pro_eyes_behind_glass_macro'
  | 'lh_ch1_chalk_1460_macro'
  | 'lh_ch1_slate_wall_med'
  | 'lh_ch1_railing_distant_town_wide'
  | 'lh_ch1_tavern_applause_med'
  | 'lh_ch1_hands_clapping_macro'
  | 'lh_ch1_fisherman_praised_med'
  | 'lh_ch1_invisible_lighthouse_wide'
  | 'lh_ch1_quiet_family_table_med'
  | 'lh_ch1_calm_hands_fixing_macro'
  | 'lh_ch1_craft_bench_alone_med'
  | 'lh_ch1_heavy_shoulders_cu'
  | 'lh_ch1_whisper_doubt_macro'
  | 'lh_ch1_forehead_on_glass_cu'
  | 'lh_ch1_empty_sea_no_sail_wide'
  | 'lh_ch1_logbook_slam_macro'
  | 'lh_ch1_last_look_flame_cu'
  | 'lh_ch1_one_night_murmur_cu';

export const renderLighthouseSceneA = (sceneId: LighthouseSceneIdA, frame: number, t: number): React.ReactNode => {
  switch (sceneId) {
    // FRAME 0 (0:00): Apertura directa en acción — mano fría de Sebastián sobre palanca de latón con lluvia golpeando el cristal
    case 'lh_pro_hand_on_lever_macro': {
      const tremble = Math.sin(frame * 0.45) * 1.4;
      return (
        <g>
          <LanternRoomBackdrop frame={frame} lampLit leverDown={0.05} rain={0.85} />
          {/* Encuadre macro de la palanca de latón y mano enguantada/fría */}
          <g transform={`translate(960 560) scale(2.15)`}>
            <rect x="-42" y="-36" width="84" height="118" rx="10" fill="#1F2C3E" stroke={LH_INK} strokeWidth="4" />
            <g transform="rotate(-34)">
              <line x1="0" y1="0" x2="145" y2="-40" stroke="#D59E36" strokeWidth="18" strokeLinecap="round" />
              <line x1="0" y1="0" x2="145" y2="-40" stroke={LH_INK} strokeWidth="3.5" strokeLinecap="round" />
              <circle cx="152" cy="-42" r="26" fill="#991B1B" stroke={LH_INK} strokeWidth="4" />
              {/* Mano fría aferrando el pomo rojo */}
              <g transform={`translate(${146 + tremble} ${-46 + tremble * 0.5})`}>
                <path
                  d="M -22 -14 C -8 -34, 24 -32, 34 -12 L 58 34 L 22 48 L -14 14 Z"
                  fill="#D6B59C"
                  stroke={LH_INK}
                  strokeWidth="3.8"
                  strokeLinejoin="round"
                />
                <path d="M -8 -8 C 4 -16, 18 -14, 22 -4" fill="none" stroke={LH_INK} strokeWidth="3" strokeLinecap="round" />
                <path d="M -4 4 C 8 -2, 20 0, 24 8" fill="none" stroke={LH_INK} strokeWidth="3" strokeLinecap="round" />
                {/* Manga del abrigo azul marino */}
                <path d="M 16 32 L 74 14 L 122 108 L 46 132 Z" fill="#172538" stroke={LH_INK} strokeWidth="4" />
              </g>
            </g>
          </g>
          <CoastalRain frame={frame} intensity={0.75} slant={-26} />
        </g>
      );
    }

    case 'lh_pro_rain_curved_glass_cu':
      return (
        <g>
          <BrrumarioAtmosphere frame={frame} mistOpacity={0.34} bokehOpacity={0.32} warmLightX={420} warmLightY={520} warmLightIntensity={0.32} />
          {/* Gotas de lluvia resbalando por el cristal curvo en macro */}
          <rect x="640" y="0" width="28" height="1080" fill="#0B1320" stroke={LH_INK} strokeWidth="4" />
          <rect x="1320" y="0" width="28" height="1080" fill="#0B1320" stroke={LH_INK} strokeWidth="4" />
          {Array.from({ length: 18 }).map((_, i) => {
            const dx = 140 + ((i * 107) % 1640);
            const dy = ((i * 173 + frame * (5 + (i % 4) * 2)) % 1160) - 40;
            return (
              <g key={i} opacity="0.65">
                <line x1={dx} y1={dy - 46} x2={dx} y2={dy} stroke="#93C5FD" strokeWidth="2.4" opacity="0.45" />
                <ellipse cx={dx} cy={dy} rx="6" ry="10" fill="#E2E8F0" opacity="0.72" />
              </g>
            );
          })}
          {/* Mar negro lejano ondulando */}
          <path d={`M 0 820 Q ${480 + Math.sin(frame * 0.08) * 35} 785, 960 825 T 1920 818 L 1920 1080 L 0 1080 Z`} fill="#040A14" />
        </g>
      );

    case 'lh_pro_climb_iron_stairs_med':
      return (
        <g>
          <BrrumarioAtmosphere frame={frame} mistOpacity={0.18} bokehOpacity={0.22} warmLightX={1380} warmLightY={220} warmLightIntensity={0.34} />
          {/* Muro curvo de piedra y escalera de caracol */}
          <rect x="180" y="0" width="1560" height="1080" fill="#121C2C" opacity="0.88" />
          <rect x="920" y="0" width="54" height="1080" fill="#1E293B" stroke={LH_INK} strokeWidth="4" />
          {[0, 1, 2, 3, 4, 5, 6].map((s) => (
            <g key={s} transform={`translate(0 ${180 + s * 135})`}>
              <path d="M 380 0 L 920 -36 L 920 12 L 380 48 Z" fill="#1B2638" stroke={LH_INK} strokeWidth="3.5" />
              <line x1="400" y1="-80" x2="920" y2="-116" stroke="#334155" strokeWidth="6" />
            </g>
          ))}
          <LighthouseCharacter
            role="sebastian"
            x={640 + t * 90}
            y={790 - t * 95}
            scale={2.45}
            facing={1}
            expression="weary"
            frame={frame}
            walkPhase={frame * 0.17}
            holdOilCan
            warmRim
          />
        </g>
      );

    case 'lh_pro_boots_steps_macro':
      return (
        <g>
          <BrrumarioAtmosphere frame={frame} mistOpacity={0.14} bokehOpacity={0.16} warmLightX={960} warmLightY={260} warmLightIntensity={0.26} />
          <rect x="0" y="0" width="1920" height="1080" fill="#0F1826" opacity="0.85" />
          {/* Escalones de hierro en primer plano macro */}
          <rect x="140" y="640" width="1640" height="58" rx="6" fill="#233144" stroke={LH_INK} strokeWidth="5" />
          <rect x="240" y="420" width="1540" height="54" rx="6" fill="#1B2738" stroke={LH_INK} strokeWidth="5" />
          {/* Bota izquierda firme + bota derecha subiendo el peldaño */}
          <g transform="translate(640 580)">
            <rect x="-56" y="-260" width="118" height="230" rx="18" fill="#111824" stroke={LH_INK} strokeWidth="5" />
            <path d="M -64 -40 L 116 -40 C 145 -40, 148 56, 108 56 L -74 56 Z" fill="#2A1B14" stroke={LH_INK} strokeWidth="5.5" strokeLinejoin="round" />
          </g>
          <g transform={`translate(1160 ${440 - Math.abs(Math.sin(t * Math.PI)) * 68})`}>
            <rect x="-56" y="-260" width="118" height="230" rx="18" fill="#111824" stroke={LH_INK} strokeWidth="5" />
            <path d="M -64 -40 L 116 -40 C 145 -40, 148 56, 108 56 L -74 56 Z" fill="#2A1B14" stroke={LH_INK} strokeWidth="5.5" strokeLinejoin="round" />
          </g>
        </g>
      );

    case 'lh_pro_wipe_salty_glass_cu': {
      const wipeX = Math.sin(frame * 0.14) * 145;
      const wipeY = Math.cos(frame * 0.14) * 58;
      return (
        <g>
          <LanternRoomBackdrop frame={frame} lampLit rain={0.65} />
          <LighthouseCharacter
            role="sebastian"
            x={820}
            y={1280}
            scale={4.1}
            facing={1}
            expression="focused"
            frame={frame}
            rightArm={{ shoulder: -88 + wipeY * 0.15, elbow: -30 }}
            noFloorShadow
          />
          {/* Trapo gris limpiando el vidrio salado */}
          <g transform={`translate(${1160 + wipeX} ${470 + wipeY})`}>
            <ellipse cx="0" cy="0" rx="88" ry="62" fill="#94A3B8" stroke={LH_INK} strokeWidth="4" />
            <path d="M -42 -12 Q 0 -32, 46 -8" fill="none" stroke="#CBD5E1" strokeWidth="4" strokeLinecap="round" />
          </g>
        </g>
      );
    }

    case 'lh_pro_oil_can_pour_macro': {
      const pourDrop = (frame * 12) % 190;
      return (
        <g>
          <BrrumarioAtmosphere frame={frame} mistOpacity={0.18} bokehOpacity={0.34} warmLightX={980} warmLightY={620} warmLightIntensity={0.44} />
          {/* Depósito de latón abajo */}
          <rect x="780" y="760" width="420" height="220" rx="18" fill="#9A6818" stroke={LH_INK} strokeWidth="5" />
          <ellipse cx="990" cy="760" rx="210" ry="38" fill="#D59E36" stroke={LH_INK} strokeWidth="5" />
          <ellipse cx="990" cy="760" rx="115" ry="20" fill="#451A03" stroke={LH_INK} strokeWidth="4" />
          {/* Hilo dorado de aceite cayendo */}
          <path d="M 985 455 Q 992 610, 990 762" fill="none" stroke="#F59E0B" strokeWidth="14" strokeLinecap="round" opacity="0.92" />
          <circle cx="990" cy={490 + pourDrop} r="10" fill="#FEF08A" />
          {/* Aceitera de latón inclinada en macro */}
          <BrassOilCanProp x={720} y={400} scale={5.2} rotation={34 + Math.sin(frame * 0.08) * 3} />
        </g>
      );
    }

    case 'lh_pro_gears_brass_macro': {
      const rot1 = frame * 1.4;
      const rot2 = -frame * 1.9;
      return (
        <g>
          <BrrumarioAtmosphere frame={frame} mistOpacity={0.16} bokehOpacity={0.28} warmLightX={960} warmLightY={520} warmLightIntensity={0.38} />
          {/* Engranaje principal */}
          <g transform={`translate(760 560) rotate(${rot1.toFixed(1)})`}>
            <circle cx="0" cy="0" r="210" fill="#B58024" stroke={LH_INK} strokeWidth="6" />
            {Array.from({ length: 12 }).map((_, i) => (
              <rect key={i} x="-22" y="-248" width="44" height="52" rx="6" fill="#D59E36" stroke={LH_INK} strokeWidth="5" transform={`rotate(${i * 30})`} />
            ))}
            <circle cx="0" cy="0" r="126" fill="#0E1726" stroke={LH_INK} strokeWidth="5" />
            <circle cx="0" cy="0" r="44" fill="#E3B34C" stroke={LH_INK} strokeWidth="5" />
          </g>
          {/* Engranaje secundario acoplado */}
          <g transform={`translate(1150 470) rotate(${rot2.toFixed(1)})`}>
            <circle cx="0" cy="0" r="145" fill="#9A6818" stroke={LH_INK} strokeWidth="6" />
            {Array.from({ length: 10 }).map((_, i) => (
              <rect key={i} x="-18" y="-176" width="36" height="42" rx="5" fill="#C98F2B" stroke={LH_INK} strokeWidth="4.5" transform={`rotate(${i * 36})`} />
            ))}
            <circle cx="0" cy="0" r="68" fill="#0E1726" stroke={LH_INK} strokeWidth="5" />
          </g>
        </g>
      );
    }

    case 'lh_pro_fresnel_spin_med':
      return (
        <g>
          <LanternRoomBackdrop frame={frame} lampLit rain={0.6} />
          <LighthouseCharacter
            role="sebastian"
            x={540}
            y={940}
            scale={2.55}
            facing={1}
            expression="focused"
            frame={frame}
            holdOilCan
            warmRim
          />
        </g>
      );

    case 'lh_pro_beam_cuts_fog_wide':
      return <CliffLighthouseBackdrop frame={frame} mood="storm" beamOn beamAngle={-18 + t * 44} rain={0.7} distantBoatX={1480 - t * 90} />;

    case 'lh_pro_sebastian_weary_cu':
      return (
        <g>
          <LanternRoomBackdrop frame={frame} lampLit rain={0.75} />
          <LighthouseCharacter
            role="sebastian"
            x={960}
            y={1310}
            scale={4.55}
            facing={1}
            expression="weary"
            frame={frame}
            lookX={2.2}
            lookY={1.4}
            noFloorShadow
            warmRim
          />
        </g>
      );

    case 'lh_pro_empty_horizon_wide':
      return <CliffLighthouseBackdrop frame={frame} mood="storm" beamOn beamAngle={-6 + t * 18} rain={0.55} showTower={false} />;

    case 'lh_pro_cold_stone_path_med':
      return (
        <g>
          <CliffLighthouseBackdrop frame={frame} mood="storm" beamOn rain={0.72} showTower={false} />
          {/* Sendero empedrado vacío subiendo hacia el faro */}
          <path d="M 320 1080 Q 760 880, 1020 710 L 1160 710 Q 1080 910, 920 1080 Z" fill="#1C2738" stroke={LH_INK} strokeWidth="4" />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <ellipse key={i} cx={620 + i * 74} cy={1010 - i * 52} rx={58 - i * 6} ry={18 - i * 2} fill="#2A3A4F" stroke={LH_INK} strokeWidth="3" />
          ))}
        </g>
      );

    case 'lh_pro_eyes_behind_glass_macro':
      return (
        <g>
          <LanternRoomBackdrop frame={frame} lampLit rain={0.8} />
          <LighthouseCharacter
            role="sebastian"
            x={960}
            y={1520}
            scale={5.8}
            facing={1}
            expression="weary"
            frame={frame}
            lookX={0}
            lookY={0.8}
            noFloorShadow
            warmRim
          />
          {/* Reflejo diagonal sutil del cristal */}
          <polygon points="320,0 560,0 240,1080 60,1080" fill="#E2E8F0" opacity="0.06" />
        </g>
      );

    case 'lh_ch1_chalk_1460_macro': {
      const strokeProg = Math.min(1, t * 1.4);
      return (
        <g>
          <BrrumarioAtmosphere frame={frame} mistOpacity={0.14} bokehOpacity={0.18} warmLightX={560} warmLightY={480} warmLightIntensity={0.28} />
          {/* Pizarra húmeda en macro total */}
          <rect x="260" y="130" width="1400" height="820" rx="18" fill="#182230" stroke="#5C3B21" strokeWidth="26" />
          <rect x="285" y="155" width="1350" height="770" rx="8" fill="none" stroke={LH_INK} strokeWidth="4" />
          {/* Filas de marcas de tiza */}
          {[0, 1, 2].map((r) => (
            <g key={r} transform={`translate(390 ${250 + r * 140})`}>
              {[0, 1, 2, 3, 4, 5].map((g) => (
                <g key={g} transform={`translate(${g * 195} 0)`}>
                  {[0, 26, 52, 78].map((lx) => (
                    <line key={lx} x1={lx} y1="0" x2={lx} y2="74" stroke="#E2E8F0" strokeWidth="7" strokeLinecap="round" opacity="0.78" />
                  ))}
                  <line x1="-10" y1="62" x2="94" y2="12" stroke="#F8FAFC" strokeWidth="7" strokeLinecap="round" opacity="0.84" />
                </g>
              ))}
            </g>
          ))}
          {/* Última marca dibujándose + cifra 1.460 */}
          <text x="960" y="810" textAnchor="middle" fontFamily={FONTS.handwritten} fontSize="155" fontWeight="700" fill="#FAF6EE" opacity={0.35 + strokeProg * 0.65}>
            1.460 noches
          </text>
          {/* Mano sosteniendo tiza blanca */}
          <g transform={`translate(${1220 + strokeProg * 90} ${745 - strokeProg * 20})`}>
            <rect x="-42" y="-12" width="58" height="20" rx="5" fill="#F8FAFC" stroke={LH_INK} strokeWidth="3.5" transform="rotate(-24)" />
            <ellipse cx="44" cy="14" rx="46" ry="34" fill="#D9B9A0" stroke={LH_INK} strokeWidth="4" />
          </g>
        </g>
      );
    }

    case 'lh_ch1_slate_wall_med':
      return (
        <g>
          <LanternRoomBackdrop frame={frame} lampLit showChalkSlate rain={0.55} />
          <LighthouseCharacter
            role="sebastian"
            x={1240}
            y={940}
            scale={2.45}
            facing={1}
            expression="weary"
            frame={frame}
            lookX={2.5}
            rightArm={{ shoulder: -54, elbow: -40 }}
            warmRim
          />
        </g>
      );

    case 'lh_ch1_railing_distant_town_wide':
      return (
        <g>
          <CliffLighthouseBackdrop frame={frame} mood="storm" beamOn rain={0.45} showTower={false} distantTownGlow />
          {/* Baranda del balcón del faro en primer plano + Sebastián mirando al puerto */}
          <rect x="0" y="790" width="1920" height="290" fill="#0F1826" stroke={LH_INK} strokeWidth="4" />
          <line x1="0" y1="670" x2="1920" y2="670" stroke="#24344C" strokeWidth="14" />
          <LighthouseCharacter
            role="sebastian"
            x={520}
            y={985}
            scale={2.75}
            facing={1}
            expression="weary"
            frame={frame}
            lookX={3}
            warmRim
          />
        </g>
      );

    case 'lh_ch1_tavern_applause_med':
      return (
        <g>
          <BrrumarioAtmosphere frame={frame} mistOpacity={0.14} bokehOpacity={0.45} warmLightX={960} warmLightY={460} warmLightIntensity={0.52} />
          {/* Escenario cálido de taberna del puerto (siluetas orgánicas aplaudiendo) */}
          <rect x="0" y="760" width="1920" height="320" fill="#2A1B12" stroke={LH_INK} strokeWidth="4" />
          {/* Músico con guitarra en silueta cálida */}
          <g transform="translate(960 755)">
            <circle cx="0" cy="-255" r="46" fill="#3B2416" stroke={LH_INK} strokeWidth="4" />
            <path d="M -56 0 L -42 -195 L 42 -195 L 56 0 Z" fill="#4A2E1B" stroke={LH_INK} strokeWidth="4" />
            <ellipse cx="26" cy="-98" rx="46" ry="34" fill="#B45309" stroke={LH_INK} strokeWidth="4" transform="rotate(-18 26 -98)" />
            <line x1="-68" y1="-138" x2="32" y2="-102" stroke="#78350F" strokeWidth="12" strokeLinecap="round" />
          </g>
          {/* Público levantando las manos */}
          {[280, 480, 680, 1240, 1440, 1640].map((px, i) => {
            const clap = Math.sin(frame * 0.42 + i) * 14;
            return (
              <g key={i} transform={`translate(${px} ${890 + (i % 2) * 35})`}>
                <circle cx="0" cy="-120" r="38" fill="#181210" />
                <path d="M -46 80 L -36 -75 L 36 -75 L 46 80 Z" fill="#181210" />
                <line x1="-30" y1="-65" x2={-18 + clap * 0.3} y2={-155 + clap} stroke="#181210" strokeWidth="18" strokeLinecap="round" />
                <line x1="30" y1="-65" x2={18 - clap * 0.3} y2={-155 - clap} stroke="#181210" strokeWidth="18" strokeLinecap="round" />
              </g>
            );
          })}
        </g>
      );

    case 'lh_ch1_hands_clapping_macro': {
      const gap = Math.abs(Math.sin(frame * 0.36)) * 46;
      return (
        <g>
          <BrrumarioAtmosphere frame={frame} mistOpacity={0.12} bokehOpacity={0.48} warmLightX={960} warmLightY={540} warmLightIntensity={0.48} />
          {/* Brazos con mangas conectadas desde abajo + manos aplaudiendo */}
          <g transform={`translate(${910 - gap} 620) rotate(-14)`}>
            <rect x="-118" y="95" width="142" height="440" rx="24" fill="#3B2518" stroke={LH_INK} strokeWidth="6" />
            <path d="M -98 110 L -22 -145 C 14 -155, 48 -122, 44 -68 L 16 125 Z" fill="#E4C1A6" stroke={LH_INK} strokeWidth="5.5" strokeLinejoin="round" />
          </g>
          <g transform={`translate(${1010 + gap} 620) rotate(14)`}>
            <rect x="-24" y="95" width="142" height="440" rx="24" fill="#2A1B12" stroke={LH_INK} strokeWidth="6" />
            <path d="M 98 110 L 22 -145 C -14 -155, -48 -122, -44 -68 L -16 125 Z" fill="#D4AB8D" stroke={LH_INK} strokeWidth="5.5" strokeLinejoin="round" />
          </g>
          {gap < 14 ? (
            <g stroke="#FDE68A" strokeWidth="6" strokeLinecap="round" opacity="0.85">
              <line x1="960" y1="360" x2="960" y2="300" />
              <line x1="870" y1="390" x2="835" y2="340" />
              <line x1="1050" y1="390" x2="1085" y2="340" />
            </g>
          ) : null}
        </g>
      );
    }

    case 'lh_ch1_fisherman_praised_med':
      return (
        <g>
          <BrrumarioAtmosphere frame={frame} mistOpacity={0.22} bokehOpacity={0.34} warmLightX={960} warmLightY={500} warmLightIntensity={0.36} />
          <rect x="0" y="790" width="1920" height="290" fill="#1F1915" stroke={LH_INK} strokeWidth="4" />
          {/* Don Ernesto palmeando hombro de un marinero junto al muelle */}
          <LighthouseCharacter role="ernesto" x={780} y={850} scale={2.45} facing={1} expression="kind" frame={frame} rightArm={{ shoulder: -44, elbow: -26 }} />
          <LighthouseCharacter role="lucia" x={1120} y={850} scale={2.45} facing={-1} expression="grateful" frame={frame} />
        </g>
      );

    case 'lh_ch1_invisible_lighthouse_wide':
      return <CliffLighthouseBackdrop frame={frame} mood="storm" beamOn beamAngle={-10 + t * 24} rain={0.6} />;

    case 'lh_ch1_quiet_family_table_med':
      return (
        <g>
          <BrrumarioAtmosphere frame={frame} mistOpacity={0.14} bokehOpacity={0.26} warmLightX={960} warmLightY={460} warmLightIntensity={0.40} />
          {/* Metáfora cotidiana limpia: mesa nocturna iluminada por una sola lámpara cálida */}
          <rect x="0" y="750" width="1920" height="330" fill="#1E1714" stroke={LH_INK} strokeWidth="4" />
          <rect x="440" y="650" width="1040" height="34" rx="8" fill="#5C3B24" stroke={LH_INK} strokeWidth="4" />
          <line x1="960" y1="0" x2="960" y2="275" stroke="#334155" strokeWidth="5" />
          <path d="M 880 320 L 920 265 L 1000 265 L 1040 320 Z" fill="#D59E36" stroke={LH_INK} strokeWidth="4" />
          <polygon points="880,320 1040,320 1320,760 600,760" fill="#F59E0B" opacity="0.14" />
          {/* Tres platos ordenados + taza humeante sin nadie aplaudiendo */}
          {[680, 960, 1240].map((px, i) => (
            <ellipse key={i} cx={px} cy="642" rx="68" ry="16" fill="#E2E8F0" stroke={LH_INK} strokeWidth="3.5" />
          ))}
        </g>
      );

    case 'lh_ch1_calm_hands_fixing_macro':
      return (
        <g>
          <BrrumarioAtmosphere frame={frame} mistOpacity={0.15} bokehOpacity={0.24} warmLightX={960} warmLightY={520} warmLightIntensity={0.34} />
          {/* Brazos con mangas desde ambos lados ajustando pieza de latón sobre banco */}
          <rect x="0" y="690" width="1920" height="390" fill="#2A1D16" stroke={LH_INK} strokeWidth="4" />
          <g transform={`translate(960 540) rotate(${Math.sin(frame * 0.12) * 8})`}>
            <circle cx="0" cy="0" r="118" fill="#C98F2B" stroke={LH_INK} strokeWidth="6" />
            <circle cx="0" cy="0" r="46" fill="#182230" stroke={LH_INK} strokeWidth="5" />
            <rect x="-18" y="-170" width="36" height="125" rx="8" fill="#64748B" stroke={LH_INK} strokeWidth="5" />
          </g>
          {/* Brazo izquierdo conectado al borde */}
          <path d="M -40 520 L 710 510 L 710 620 L -40 660 Z" fill="#172538" stroke={LH_INK} strokeWidth="6" />
          <ellipse cx="770" cy="560" rx="108" ry="62" fill="#D9B79E" stroke={LH_INK} strokeWidth="5" transform="rotate(-10 770 560)" />
          {/* Brazo derecho conectado al borde */}
          <path d="M 1960 520 L 1210 510 L 1210 620 L 1960 660 Z" fill="#101B2A" stroke={LH_INK} strokeWidth="6" />
          <ellipse cx="1150" cy="560" rx="108" ry="62" fill="#C79F84" stroke={LH_INK} strokeWidth="5" transform="rotate(10 1150 560)" />
        </g>
      );

    case 'lh_ch1_craft_bench_alone_med':
      return (
        <g>
          <LanternRoomBackdrop frame={frame} lampLit rain={0.5} />
          <LighthouseCharacter
            role="sebastian"
            x={640}
            y={940}
            scale={2.5}
            facing={1}
            expression="weary"
            frame={frame}
            holdLogbook
            warmRim
          />
        </g>
      );

    case 'lh_ch1_heavy_shoulders_cu':
      return (
        <g>
          <LanternRoomBackdrop frame={frame} lampLit rain={0.7} />
          <LighthouseCharacter
            role="sebastian"
            x={960}
            y={1285}
            scale={4.2}
            facing={1}
            expression="bitter"
            frame={frame}
            lean={6}
            headTilt={6}
            noFloorShadow
            warmRim
          />
        </g>
      );

    case 'lh_ch1_whisper_doubt_macro':
      return (
        <g>
          <BrrumarioAtmosphere frame={frame} mistOpacity={0.34} bokehOpacity={0.18} warmLightX={1240} warmLightY={520} warmLightIntensity={0.22} />
          <LighthouseCharacter
            role="sebastian"
            x={960}
            y={1540}
            scale={5.9}
            facing={1}
            expression="doubt"
            frame={frame}
            lookX={-2.5}
            noFloorShadow
            warmRim
          />
        </g>
      );

    case 'lh_ch1_forehead_on_glass_cu':
      return (
        <g>
          <LanternRoomBackdrop frame={frame} lampLit rain={0.82} />
          <LighthouseCharacter
            role="sebastian"
            x={1080}
            y={1290}
            scale={4.35}
            facing={1}
            expression="weary"
            frame={frame}
            lean={10}
            headTilt={9}
            lookX={3}
            noFloorShadow
            warmRim
          />
          <rect x="1280" y="0" width="24" height="1080" fill="#0B1320" stroke={LH_INK} strokeWidth="4" />
        </g>
      );

    case 'lh_ch1_empty_sea_no_sail_wide':
      return <CliffLighthouseBackdrop frame={frame} mood="dark" beamOn={false} rain={0.62} showTower={false} />;

    case 'lh_ch1_logbook_slam_macro': {
      const shut = Math.min(1, t * 2.2);
      return (
        <g>
          <BrrumarioAtmosphere frame={frame} mistOpacity={0.16} bokehOpacity={0.2} warmLightX={960} warmLightY={480} warmLightIntensity={0.26} />
          <rect x="0" y="640" width="1920" height="440" fill="#2A1C14" stroke={LH_INK} strokeWidth="4" />
          <g transform={`translate(960 ${560 + shut * 60}) scale(6.2)`}>
            <LighthouseLogbookProp rotation={-12 * (1 - shut)} />
          </g>
        </g>
      );
    }

    case 'lh_ch1_last_look_flame_cu':
      return (
        <g>
          <BrrumarioAtmosphere frame={frame} mistOpacity={0.2} bokehOpacity={0.38} warmLightX={960} warmLightY={520} warmLightIntensity={0.56} />
          {/* Llama quieta detrás de los prismas Fresnel en primer plano */}
          <ellipse cx="960" cy="540" rx="280" ry="340" fill="#FEF3C7" stroke={LH_INK} strokeWidth="7" opacity="0.22" />
          <ellipse cx="960" cy="540" rx="175" ry="230" fill="none" stroke="#D59E36" strokeWidth="8" />
          <LitMatchProp x={960} y={650} scale={6.8} frame={frame} />
        </g>
      );

    case 'lh_ch1_one_night_murmur_cu':
      return (
        <g>
          <LanternRoomBackdrop frame={frame} lampLit rain={0.7} />
          <LighthouseCharacter
            role="sebastian"
            x={920}
            y={1310}
            scale={4.4}
            facing={1}
            expression="bitter"
            frame={frame}
            lookX={2}
            noFloorShadow
            warmRim
          />
        </g>
      );
  }
};
