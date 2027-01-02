import React from 'react';
import { BrrumarioAtmosphere } from './BrrumarioAtmosphere';
import {
  CliffLighthouseBackdrop,
  CoastalRain,
  KitchenStoneBackdrop,
  LanternRoomBackdrop,
  StormBoatDeckBackdrop,
} from './LighthouseBackdrops';
import {
  LH_INK,
  LighthouseCharacter,
  LitMatchProp,
} from './LighthouseCharacters';

export type LighthouseSceneIdC =
  | 'lh_ch3_kitchen_stove_tea_med'
  | 'lh_ch3_tin_mug_steam_macro'
  | 'lh_ch3_rain_roof_window_cu'
  | 'lh_ch3_sebastian_freezes_cu'
  | 'lh_ch3_foghorn_waves_wide'
  | 'lh_ch3_foghorn_shock_macro'
  | 'lh_ch3_mug_drops_wood_macro'
  | 'lh_ch3_tea_spills_table_macro'
  | 'lh_ch3_sebastian_understands_cu'
  | 'lh_ch3_sprint_spiral_stairs_med'
  | 'lh_ch3_boots_racing_iron_macro'
  | 'lh_ch3_chest_burning_cu'
  | 'lh_ch3_push_lantern_hatch_med'
  | 'lh_ch3_trembling_matchbox_macro'
  | 'lh_ch3_first_match_snaps_macro'
  | 'lh_ch3_second_match_dies_macro'
  | 'lh_ch3_third_match_cupped_macro'
  | 'lh_ch3_spark_in_pupil_macro'
  | 'lh_ch3_flame_touches_wick_macro'
  | 'lh_ch3_raise_lever_force_cu'
  | 'lh_ch3_fresnel_blazes_med'
  | 'lh_ch3_gold_river_storm_wide'
  | 'lh_ch3_bow_near_white_foam_med'
  | 'lh_ch3_beam_reveals_rocks_wide'
  | 'lh_ch3_lucia_wrenches_helm_cu'
  | 'lh_ch3_hull_veers_spray_med'
  | 'lh_ch3_sebastian_glass_watches_cu'
  | 'lh_ch3_boat_safely_away_wide'
  | 'lh_ch3_waiting_horn_silence_cu'
  | 'lh_ch3_boat_never_stops_med'
  | 'lh_ch3_truth_dawns_eyes_macro';

export const renderLighthouseSceneC = (sceneId: LighthouseSceneIdC, frame: number, t: number): React.ReactNode => {
  switch (sceneId) {
    case 'lh_ch3_kitchen_stove_tea_med':
      return (
        <g>
          <KitchenStoneBackdrop frame={frame} mood="night" />
          <LighthouseCharacter
            role="sebastian"
            x={820}
            y={940}
            scale={2.5}
            facing={1}
            expression="weary"
            frame={frame}
            warmRim
          />
          {/* Taza de lata tibia sobre la mesa */}
          <g transform="translate(960 685)">
            <rect x="-26" y="-20" width="52" height="58" rx="6" fill="#CBD5E1" stroke={LH_INK} strokeWidth="3.5" />
            <path d="M 26 -8 C 44 -8, 44 22, 26 22" fill="none" stroke={LH_INK} strokeWidth="4" />
            <path d={`M -6 -28 Q ${Math.sin(frame * 0.14) * 8} -52, -2 -74`} fill="none" stroke="#E2E8F0" strokeWidth="4" opacity="0.52" strokeLinecap="round" />
          </g>
        </g>
      );

    case 'lh_ch3_tin_mug_steam_macro':
      return (
        <g>
          <BrrumarioAtmosphere frame={frame} mistOpacity={0.14} bokehOpacity={0.28} warmLightX={740} warmLightY={620} warmLightIntensity={0.34} />
          <rect x="0" y="720" width="1920" height="360" fill="#3B2416" stroke={LH_INK} strokeWidth="5" />
          {/* Taza de lata esmaltada en macro entre manos */}
          <g transform="translate(960 560)">
            <rect x="-135" y="-120" width="270" height="285" rx="20" fill="#CBD5E1" stroke={LH_INK} strokeWidth="7" />
            <rect x="-135" y="-120" width="270" height="34" rx="10" fill="#1E3A5F" stroke={LH_INK} strokeWidth="6" />
            <path d="M 135 -58 C 215 -58, 215 88, 135 88" fill="none" stroke="#94A3B8" strokeWidth="22" strokeLinecap="round" />
            <path d="M 135 -58 C 215 -58, 215 88, 135 88" fill="none" stroke={LH_INK} strokeWidth="6" strokeLinecap="round" />
            {/* Vapor suave */}
            {[-45, 5, 52].map((vx, i) => (
              <path
                key={i}
                d={`M ${vx} -140 Q ${vx + Math.sin(frame * 0.12 + i) * 26} -220, ${vx - 10} -310`}
                fill="none"
                stroke="#E2E8F0"
                strokeWidth="9"
                strokeLinecap="round"
                opacity="0.38"
              />
            ))}
          </g>
        </g>
      );

    case 'lh_ch3_rain_roof_window_cu':
      return (
        <g>
          <KitchenStoneBackdrop frame={frame} mood="night" />
          <CoastalRain frame={frame} intensity={0.6} slant={-14} />
        </g>
      );

    case 'lh_ch3_sebastian_freezes_cu':
      return (
        <g>
          <KitchenStoneBackdrop frame={frame} mood="night" />
          <LighthouseCharacter
            role="sebastian"
            x={960}
            y={1310}
            scale={4.4}
            facing={1}
            expression="doubt"
            frame={frame}
            lookX={3}
            noFloorShadow
            warmRim
          />
        </g>
      );

    case 'lh_ch3_foghorn_waves_wide': {
      const r1 = 160 + ((frame * 14) % 900);
      const r2 = 160 + (((frame + 35) * 14) % 900);
      return (
        <g>
          <CliffLighthouseBackdrop frame={frame} mood="dark" beamOn={false} rain={0.82} distantBoatX={1420} />
          {/* Ondas sonoras sutiles de la sirena en la niebla */}
          <circle cx="1420" cy="755" r={r1} fill="none" stroke="#CBD5E1" strokeWidth="4" opacity={Math.max(0, 0.42 - r1 / 2200)} />
          <circle cx="1420" cy="755" r={r2} fill="none" stroke="#CBD5E1" strokeWidth="3" opacity={Math.max(0, 0.36 - r2 / 2200)} />
        </g>
      );
    }

    case 'lh_ch3_foghorn_shock_macro':
      return (
        <g>
          <KitchenStoneBackdrop frame={frame} mood="night" />
          <LighthouseCharacter
            role="sebastian"
            x={960}
            y={1520}
            scale={5.8}
            facing={1}
            expression="shock"
            frame={frame}
            lookX={2.5}
            noFloorShadow
            warmRim
          />
        </g>
      );

    case 'lh_ch3_mug_drops_wood_macro': {
      const fall = Math.min(1, t * 1.9);
      const bounce = fall >= 1 ? Math.abs(Math.sin((t - 0.5) * 14)) * 24 * (1 - t) : 0;
      return (
        <g>
          <BrrumarioAtmosphere frame={frame} mistOpacity={0.14} bokehOpacity={0.22} warmLightX={760} warmLightY={660} warmLightIntensity={0.28} />
          <rect x="0" y="720" width="1920" height="360" fill="#4A2F1D" stroke={LH_INK} strokeWidth="5" />
          <g transform={`translate(${940 + fall * 65} ${360 + fall * 310 - bounce}) rotate(${fall * 86})`}>
            <rect x="-110" y="-100" width="220" height="230" rx="18" fill="#CBD5E1" stroke={LH_INK} strokeWidth="7" />
            <rect x="-110" y="-100" width="220" height="28" rx="8" fill="#1E3A5F" stroke={LH_INK} strokeWidth="6" />
          </g>
        </g>
      );
    }

    case 'lh_ch3_tea_spills_table_macro': {
      const spread = 120 + t * 520;
      return (
        <g>
          <BrrumarioAtmosphere frame={frame} mistOpacity={0.12} bokehOpacity={0.2} warmLightIntensity={0.22} />
          <rect x="0" y="420" width="1920" height="660" fill="#4A2F1D" stroke={LH_INK} strokeWidth="5" />
          {/* Charco de té oscuro expandiéndose sobre la madera */}
          <ellipse cx={1080 + t * 160} cy="720" rx={spread} ry={95 + t * 55} fill="#261309" opacity="0.88" />
          <g transform={`translate(${760 - t * 45} 680) rotate(94)`}>
            <rect x="-95" y="-95" width="190" height="210" rx="16" fill="#CBD5E1" stroke={LH_INK} strokeWidth="6" />
            <rect x="-95" y="-95" width="190" height="26" rx="8" fill="#1E3A5F" stroke={LH_INK} strokeWidth="5" />
          </g>
        </g>
      );
    }

    case 'lh_ch3_sebastian_understands_cu':
      return (
        <g>
          <KitchenStoneBackdrop frame={frame} mood="night" />
          <LighthouseCharacter
            role="sebastian"
            x={960}
            y={1310}
            scale={4.4}
            facing={1}
            expression="alarmed"
            frame={frame}
            lean={-6}
            noFloorShadow
            warmRim
          />
        </g>
      );

    case 'lh_ch3_sprint_spiral_stairs_med':
      return (
        <g>
          <BrrumarioAtmosphere frame={frame} mistOpacity={0.18} bokehOpacity={0.12} warmLightIntensity={0.08} />
          <rect x="180" y="0" width="1560" height="1080" fill="#0D1524" opacity="0.9" />
          {[0, 1, 2, 3, 4, 5, 6].map((s) => (
            <path key={s} d={`M 380 ${180 + s * 135} L 1540 ${120 + s * 135} L 1540 ${168 + s * 135} L 380 ${228 + s * 135} Z`} fill="#192538" stroke={LH_INK} strokeWidth="3.5" />
          ))}
          <LighthouseCharacter
            role="sebastian"
            x={580 + t * 280}
            y={820 - t * 220}
            scale={2.45}
            facing={1}
            expression="alarmed"
            frame={frame}
            lean={12}
            walkPhase={frame * 0.42}
            warmRim={false}
          />
        </g>
      );

    case 'lh_ch3_boots_racing_iron_macro':
      return (
        <g>
          <BrrumarioAtmosphere frame={frame} mistOpacity={0.14} bokehOpacity={0.1} warmLightIntensity={0.06} />
          <rect x="0" y="0" width="1920" height="1080" fill="#0C1422" opacity="0.9" />
          <rect x="120" y="690" width="1680" height="58" rx="6" fill="#223044" stroke={LH_INK} strokeWidth="5" />
          <rect x="260" y="450" width="1540" height="54" rx="6" fill="#1A2638" stroke={LH_INK} strokeWidth="5" />
          <g transform={`translate(660 ${620 - Math.abs(Math.sin(frame * 0.36)) * 130}) rotate(-10)`}>
            <path d="M -68 -40 L 122 -40 C 150 -40, 150 56, 112 56 L -74 56 Z" fill="#2A1B14" stroke={LH_INK} strokeWidth="6" />
          </g>
          <g transform={`translate(1180 ${460 - Math.abs(Math.cos(frame * 0.36)) * 130}) rotate(-14)`}>
            <path d="M -68 -40 L 122 -40 C 150 -40, 150 56, 112 56 L -74 56 Z" fill="#2A1B14" stroke={LH_INK} strokeWidth="6" />
          </g>
        </g>
      );

    case 'lh_ch3_chest_burning_cu':
      return (
        <g>
          <BrrumarioAtmosphere frame={frame} mistOpacity={0.22} bokehOpacity={0.1} warmLightIntensity={0.06} />
          <LighthouseCharacter
            role="sebastian"
            x={960}
            y={1310}
            scale={4.5}
            facing={1}
            expression="alarmed"
            frame={frame * 1.8}
            lean={8}
            warmRim={false}
            noFloorShadow
          />
        </g>
      );

    case 'lh_ch3_push_lantern_hatch_med':
      return (
        <g>
          <LanternRoomBackdrop frame={frame} lampLit={false} leverDown={1} rain={0.85} />
          <LighthouseCharacter
            role="sebastian"
            x={640 + t * 140}
            y={940}
            scale={2.5}
            facing={1}
            expression="alarmed"
            frame={frame}
            lean={10}
            warmRim={false}
          />
        </g>
      );

    case 'lh_ch3_trembling_matchbox_macro': {
      const sh = Math.sin(frame * 0.7) * 6;
      return (
        <g>
          <BrrumarioAtmosphere frame={frame} mistOpacity={0.2} bokehOpacity={0.12} warmLightIntensity={0.08} />
          <g transform={`translate(${960 + sh} ${540 + Math.cos(frame * 0.6) * 4})`}>
            {/* Cajita húmeda de fósforos en macro */}
            <rect x="-240" y="-120" width="480" height="240" rx="18" fill="#8C3B2B" stroke={LH_INK} strokeWidth="7" />
            <rect x="-190" y="-76" width="380" height="152" rx="10" fill="#E8D7B4" stroke={LH_INK} strokeWidth="5" />
            <rect x="-240" y="90" width="480" height="32" rx="6" fill="#3B2318" stroke={LH_INK} strokeWidth="5" />
            {/* Dos fósforos asomando */}
            <line x1="210" y1="-20" x2="345" y2="-20" stroke="#D2A679" strokeWidth="18" strokeLinecap="round" />
            <circle cx="352" cy="-20" r="18" fill="#991B1B" stroke={LH_INK} strokeWidth="4" />
          </g>
        </g>
      );
    }

    case 'lh_ch3_first_match_snaps_macro':
      return (
        <g>
          <BrrumarioAtmosphere frame={frame} mistOpacity={0.2} bokehOpacity={0.08} warmLightIntensity={0.05} />
          {/* Fósforo partido en dos */}
          <g transform="translate(820 560) rotate(-18)">
            <rect x="-240" y="-14" width="250" height="28" rx="6" fill="#D2A679" stroke={LH_INK} strokeWidth="5" />
          </g>
          <g transform={`translate(${1080 + t * 50} ${575 + t * 80}) rotate(${28 + t * 22})`}>
            <rect x="-20" y="-14" width="220" height="28" rx="6" fill="#D2A679" stroke={LH_INK} strokeWidth="5" />
            <circle cx="204" cy="0" r="24" fill="#991B1B" stroke={LH_INK} strokeWidth="5" />
          </g>
        </g>
      );

    case 'lh_ch3_second_match_dies_macro': {
      const puff = t * 180;
      return (
        <g>
          <BrrumarioAtmosphere frame={frame} mistOpacity={0.24} bokehOpacity={0.12} warmLightX={960} warmLightY={520} warmLightIntensity={0.22 * (1 - t)} />
          <line x1="680" y1="680" x2="960" y2="520" stroke="#D2A679" strokeWidth="20" strokeLinecap="round" />
          <circle cx="966" cy="516" r="22" fill="#1E293B" stroke={LH_INK} strokeWidth="5" />
          {t < 0.35 ? (
            <circle cx="972" cy="500" r="42" fill="#F59E0B" opacity={0.8 - t * 2} />
          ) : (
            <path
              d={`M 970 505 Q ${1040 + puff} 460, ${1140 + puff * 1.2} 410`}
              fill="none"
              stroke="#94A3B8"
              strokeWidth="16"
              strokeLinecap="round"
              opacity="0.45"
            />
          )}
        </g>
      );
    }

    case 'lh_ch3_third_match_cupped_macro':
      return (
        <g>
          <BrrumarioAtmosphere frame={frame} mistOpacity={0.16} bokehOpacity={0.34} warmLightX={960} warmLightY={520} warmLightIntensity={0.62} />
          {/* Mangas desde abajo + palmas ahuecadas protegiendo la llama cálida */}
          <path d="M 460 1080 L 660 720 L 895 790 L 760 1080 Z" fill="#172538" stroke={LH_INK} strokeWidth="6" />
          <path d="M 1460 1080 L 1260 720 L 1025 790 L 1160 1080 Z" fill="#101B2A" stroke={LH_INK} strokeWidth="6" />
          <path d="M 650 760 C 620 480, 740 310, 910 340 C 820 450, 810 660, 890 810 Z" fill="#C9A287" stroke={LH_INK} strokeWidth="6" />
          <path d="M 1270 760 C 1300 480, 1180 310, 1010 340 C 1100 450, 1110 660, 1030 810 Z" fill="#E3C1A6" stroke={LH_INK} strokeWidth="6" />
          <LitMatchProp x={960} y={655} scale={6.4} frame={frame} />
        </g>
      );

    case 'lh_ch3_spark_in_pupil_macro': {
      const flick = 0.9 + Math.sin(frame * 0.5) * 0.14;
      return (
        <g>
          <BrrumarioAtmosphere frame={frame} mistOpacity={0.14} bokehOpacity={0.28} warmLightX={960} warmLightY={540} warmLightIntensity={0.44} />
          {/* Macro cinematográfico del ojo de Sebastián reflejando la llama naranja */}
          <rect x="0" y="0" width="1920" height="1080" fill="#B68E73" opacity="0.22" />
          <ellipse cx="960" cy="540" rx="340" ry="310" fill="#F8FAFC" stroke={LH_INK} strokeWidth="14" />
          {/* Pupila garabato gigante */}
          <circle cx="960" cy="540" r="138" fill={LH_INK} />
          {/* Chispa naranja reflejada viva dentro de la pupila */}
          <g transform={`translate(985 520) scale(${(2.4 * flick).toFixed(2)})`}>
            <circle cx="0" cy="0" r="24" fill="#F59E0B" opacity="0.45" />
            <path d="M 0 -22 C 11 -10, 10 8, 0 12 C -10 8, -11 -10, 0 -22 Z" fill="#FBBF24" />
            <path d="M 0 -13 C 5 -6, 4 4, 0 7 C -4 4, -5 -6, 0 -13 Z" fill="#FFFBEB" />
          </g>
          <path d="M 590 220 Q 960 150, 1330 225" fill="none" stroke={LH_INK} strokeWidth="26" strokeLinecap="round" />
        </g>
      );
    }

    case 'lh_ch3_flame_touches_wick_macro': {
      const ignite = Math.min(1, t * 1.45);
      return (
        <g>
          <BrrumarioAtmosphere frame={frame} mistOpacity={0.16} bokehOpacity={0.42} warmLightX={960} warmLightY={540} warmLightIntensity={0.35 + ignite * 0.45} />
          <rect x="850" y="690" width="220" height="220" rx="16" fill="#B58024" stroke={LH_INK} strokeWidth="6" />
          <rect x="932" y="610" width="56" height="86" rx="8" fill="#1E293B" stroke={LH_INK} strokeWidth="5" />
          <LitMatchProp x={810 + ignite * 145} y={620} scale={5.2} frame={frame} />
          {ignite > 0.45 ? (
            <g opacity={(ignite - 0.45) * 1.8}>
              <circle cx="960" cy="540" r={180 * ignite} fill="#F59E0B" opacity="0.34" />
              <path d="M 960 340 C 1030 450, 1020 590, 960 612 C 900 590, 890 450, 960 340 Z" fill="#FDE047" stroke={LH_INK} strokeWidth="5" />
            </g>
          ) : null}
        </g>
      );
    }

    case 'lh_ch3_raise_lever_force_cu': {
      const lift = Math.min(1, t * 1.35);
      return (
        <g>
          <LanternRoomBackdrop frame={frame} lampLit leverDown={1 - lift} rain={0.8} />
          <LighthouseCharacter
            role="sebastian"
            x={960}
            y={1280}
            scale={4.1}
            facing={1}
            expression="focused"
            frame={frame}
            rightArm={{ shoulder: -20 - lift * 62, elbow: -35 }}
            warmRim
            noFloorShadow
          />
        </g>
      );
    }

    case 'lh_ch3_fresnel_blazes_med':
      return (
        <g>
          <LanternRoomBackdrop frame={frame} lampLit leverDown={0} rain={0.75} />
          <circle cx="960" cy="420" r={280 + t * 160} fill="#FEF08A" opacity={0.28 + Math.sin(frame * 0.25) * 0.08} />
          <LighthouseCharacter
            role="sebastian"
            x={520}
            y={940}
            scale={2.5}
            facing={1}
            expression="wonder"
            frame={frame}
            warmRim
          />
        </g>
      );

    case 'lh_ch3_gold_river_storm_wide':
      return <CliffLighthouseBackdrop frame={frame} mood="rescue" beamOn beamAngle={-6 + t * 24} rain={0.8} distantBoatX={1380} />;

    case 'lh_ch3_bow_near_white_foam_med':
      return <StormBoatDeckBackdrop frame={frame} reefDanger={0.88} rescueBeam={0.15} />;

    case 'lh_ch3_beam_reveals_rocks_wide':
      return <StormBoatDeckBackdrop frame={frame} reefDanger={0.95} rescueBeam={0.45 + t * 0.55} />;

    case 'lh_ch3_lucia_wrenches_helm_cu': {
      const turn = t * 145;
      return (
        <g>
          <StormBoatDeckBackdrop frame={frame} reefDanger={0.8} rescueBeam={0.9} />
          <LighthouseCharacter
            role="lucia"
            x={960}
            y={1285}
            scale={4.25}
            facing={1}
            expression="focused"
            frame={frame}
            lean={-8 + t * 16}
            warmRim
            noFloorShadow
          />
          <g transform={`translate(960 910) rotate(${turn.toFixed(1)})`}>
            <circle cx="0" cy="0" r="245" fill="none" stroke="#5A3923" strokeWidth="28" />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((d) => (
              <line key={d} x1="0" y1="0" x2="0" y2="-290" stroke="#6E472B" strokeWidth="16" strokeLinecap="round" transform={`rotate(${d})`} />
            ))}
          </g>
        </g>
      );
    }

    case 'lh_ch3_hull_veers_spray_med':
      return (
        <g>
          <CliffLighthouseBackdrop frame={frame} mood="rescue" beamOn beamAngle={10} rain={0.75} showTower={false} distantBoatX={1360 - t * 340} />
          {/* Ola de espuma saltando al virar */}
          <path d={`M ${1260 - t * 340} 800 Q ${1340 - t * 340} 710, ${1420 - t * 340} 790`} fill="none" stroke="#F8FAFC" strokeWidth="14" strokeLinecap="round" opacity="0.72" />
        </g>
      );

    case 'lh_ch3_sebastian_glass_watches_cu':
      return (
        <g>
          <LanternRoomBackdrop frame={frame} lampLit rain={0.68} />
          <LighthouseCharacter
            role="sebastian"
            x={1060}
            y={1295}
            scale={4.35}
            facing={1}
            expression="wonder"
            frame={frame}
            lookX={3}
            warmRim
            noFloorShadow
          />
        </g>
      );

    case 'lh_ch3_boat_safely_away_wide':
      return <CliffLighthouseBackdrop frame={frame} mood="rescue" beamOn beamAngle={16} rain={0.55} distantBoatX={1240 - t * 240} />;

    case 'lh_ch3_waiting_horn_silence_cu':
      return (
        <g>
          <LanternRoomBackdrop frame={frame} lampLit rain={0.48} />
          <LighthouseCharacter
            role="sebastian"
            x={960}
            y={1310}
            scale={4.4}
            facing={1}
            expression="doubt"
            frame={frame}
            lookX={2.8}
            warmRim
            noFloorShadow
          />
        </g>
      );

    case 'lh_ch3_boat_never_stops_med':
      return <CliffLighthouseBackdrop frame={frame} mood="storm" beamOn beamAngle={18} rain={0.45} showTower={false} distantBoatX={960 - t * 280} />;

    case 'lh_ch3_truth_dawns_eyes_macro':
      return (
        <g>
          <LanternRoomBackdrop frame={frame} lampLit rain={0.35} />
          <LighthouseCharacter
            role="sebastian"
            x={960}
            y={1530}
            scale={5.8}
            facing={1}
            expression="peaceful"
            frame={frame}
            lookX={1.2}
            warmRim
            noFloorShadow
          />
        </g>
      );
  }
};
