import React from 'react';
import { FONTS } from '../fonts';
import { BrrumarioAtmosphere } from './BrrumarioAtmosphere';
import {
  CliffLighthouseBackdrop,
  CoastalRain,
  LanternRoomBackdrop,
  StormBoatDeckBackdrop,
} from './LighthouseBackdrops';
import {
  BrassCompassProp,
  LH_INK,
  LighthouseCharacter,
} from './LighthouseCharacters';

export type LighthouseSceneIdB =
  | 'lh_ch2_both_hands_pull_lever_macro'
  | 'lh_ch2_mechanism_clank_macro'
  | 'lh_ch2_wick_smoke_curl_macro'
  | 'lh_ch2_tower_swallowed_dark_wide'
  | 'lh_ch2_beam_vanishes_sea_wide'
  | 'lh_ch2_sebastian_walks_down_med'
  | 'lh_ch2_hand_cold_rail_macro'
  | 'lh_ch2_relief_face_dark_cu'
  | 'lh_ch2_dark_tower_silhouette_wide'
  | 'lh_ch2_two_miles_out_fog_wide'
  | 'lh_ch2_fishing_boat_mist_med'
  | 'lh_ch2_lucia_at_helm_cu'
  | 'lh_ch2_wet_parka_eyes_macro'
  | 'lh_ch2_compass_tremble_macro'
  | 'lh_ch2_twenty_meters_fog_wide'
  | 'lh_ch2_lucia_knows_curve_med'
  | 'lh_ch2_waiting_north_ridge_cu'
  | 'lh_ch2_count_one_to_four_macro'
  | 'lh_ch2_count_ten_anxiety_cu'
  | 'lh_ch2_count_twenty_alarm_macro'
  | 'lh_ch2_sleeve_wipes_glass_cu'
  | 'lh_ch2_pitch_black_waves_med'
  | 'lh_ch2_submerged_rocks_foam_macro'
  | 'lh_ch2_no_reference_wheel_med'
  | 'lh_ch2_sharp_basalt_reef_wide'
  | 'lh_ch2_lucia_grips_wheel_macro';

export const renderLighthouseSceneB = (sceneId: LighthouseSceneIdB, frame: number, t: number): React.ReactNode => {
  switch (sceneId) {
    case 'lh_ch2_both_hands_pull_lever_macro': {
      const pull = Math.min(1, t * 1.25);
      return (
        <g>
          <LanternRoomBackdrop frame={frame} lampLit={pull < 0.78} leverDown={pull} rain={0.75} />
          <g transform="translate(960 560) scale(2.25)">
            <rect x="-44" y="-38" width="88" height="122" rx="10" fill="#1E293B" stroke={LH_INK} strokeWidth="4" />
            <g transform={`rotate(${(-36 + pull * 82).toFixed(1)})`}>
              <line x1="0" y1="0" x2="148" y2="-38" stroke="#D59E36" strokeWidth="18" strokeLinecap="round" />
              <circle cx="155" cy="-40" r="26" fill="#991B1B" stroke={LH_INK} strokeWidth="4" />
              <ellipse cx="148" cy="-40" rx="34" ry="26" fill="#D9B79E" stroke={LH_INK} strokeWidth="3.8" />
              <ellipse cx="122" cy="-24" rx="30" ry="24" fill="#C49B7F" stroke={LH_INK} strokeWidth="3.8" />
            </g>
          </g>
        </g>
      );
    }

    case 'lh_ch2_mechanism_clank_macro':
      return (
        <g>
          <BrrumarioAtmosphere frame={frame} mistOpacity={0.22} bokehOpacity={0.12} warmLightX={960} warmLightY={520} warmLightIntensity={0.12 * (1 - t)} />
          {/* Engranaje frenándose hasta quedar quieto en penumbra */}
          <g transform={`translate(960 540) rotate(${(1 - Math.min(1, t * 1.4)) * 22})`}>
            <circle cx="0" cy="0" r="240" fill="#6E5220" stroke={LH_INK} strokeWidth="6" />
            {Array.from({ length: 12 }).map((_, i) => (
              <rect key={i} x="-24" y="-282" width="48" height="54" rx="6" fill="#8A6526" stroke={LH_INK} strokeWidth="5" transform={`rotate(${i * 30})`} />
            ))}
            <circle cx="0" cy="0" r="145" fill="#0B1320" stroke={LH_INK} strokeWidth="6" />
            <rect x="135" y="-26" width="130" height="44" rx="8" fill="#334155" stroke={LH_INK} strokeWidth="5" />
          </g>
        </g>
      );

    case 'lh_ch2_wick_smoke_curl_macro': {
      const smokeY = t * 240;
      const sway = Math.sin(frame * 0.14) * 28;
      return (
        <g>
          <BrrumarioAtmosphere frame={frame} mistOpacity={0.24} bokehOpacity={0.08} warmLightX={960} warmLightY={640} warmLightIntensity={0.1 * (1 - t)} />
          {/* Mecha apagada soltando un hilo de humo gris */}
          <rect x="860" y="690" width="200" height="190" rx="14" fill="#8A6526" stroke={LH_INK} strokeWidth="5" />
          <rect x="936" y="620" width="48" height="75" rx="6" fill="#1E293B" stroke={LH_INK} strokeWidth="4" />
          <circle cx="960" cy="624" r="11" fill="#DC2626" opacity={Math.max(0, 1 - t * 1.4)} />
          <path
            d={`M 960 618 C ${920 + sway} ${500 - smokeY * 0.4}, ${1010 - sway} ${380 - smokeY * 0.7}, ${950 + sway * 0.6} ${200 - smokeY}`}
            fill="none"
            stroke="#94A3B8"
            strokeWidth="16"
            strokeLinecap="round"
            opacity="0.42"
          />
          <path
            d={`M 960 618 C ${940 - sway * 0.6} ${520 - smokeY * 0.3}, ${990 + sway * 0.5} ${410 - smokeY * 0.6}, ${975 - sway} ${260 - smokeY * 0.8}`}
            fill="none"
            stroke="#CBD5E1"
            strokeWidth="8"
            strokeLinecap="round"
            opacity="0.34"
          />
        </g>
      );
    }

    case 'lh_ch2_tower_swallowed_dark_wide':
      return <CliffLighthouseBackdrop frame={frame} mood="dark" beamOn={false} rain={0.78} />;

    case 'lh_ch2_beam_vanishes_sea_wide':
      return <CliffLighthouseBackdrop frame={frame} mood="dark" beamOn={t < 0.25} beamAngle={12} rain={0.72} showTower={false} />;

    case 'lh_ch2_sebastian_walks_down_med':
      return (
        <g>
          <BrrumarioAtmosphere frame={frame} mistOpacity={0.2} bokehOpacity={0.08} warmLightX={960} warmLightY={540} warmLightIntensity={0.05} />
          <rect x="200" y="0" width="1520" height="1080" fill="#0B121F" opacity="0.92" />
          {[0, 1, 2, 3, 4, 5].map((s) => (
            <path key={s} d={`M 360 ${240 + s * 135} L 1560 ${320 + s * 135} L 1560 ${365 + s * 135} L 360 ${285 + s * 135} Z`} fill="#141F30" stroke={LH_INK} strokeWidth="3.5" />
          ))}
          <LighthouseCharacter
            role="sebastian"
            x={760 + t * 140}
            y={640 + t * 110}
            scale={2.45}
            facing={1}
            expression="peaceful"
            frame={frame}
            walkPhase={frame * 0.14}
            warmRim={false}
          />
        </g>
      );

    case 'lh_ch2_hand_cold_rail_macro':
      return (
        <g>
          <BrrumarioAtmosphere frame={frame} mistOpacity={0.18} bokehOpacity={0.08} warmLightIntensity={0.05} />
          <rect x="0" y="0" width="1920" height="1080" fill="#0A111D" opacity="0.88" />
          {/* Pasamanos de hierro frío en diagonal + mano deslizándose */}
          <line x1="-60" y1="320" x2="1980" y2="820" stroke="#24344C" strokeWidth="42" strokeLinecap="round" />
          <line x1="-60" y1="320" x2="1980" y2="820" stroke={LH_INK} strokeWidth="6" />
          <g transform={`translate(${660 + t * 440} ${488 + t * 108}) rotate(14)`}>
            <ellipse cx="0" cy="0" rx="92" ry="52" fill="#C9A88E" stroke={LH_INK} strokeWidth="5" />
            <path d="M -210 -90 L -60 -35 L -78 24 L -235 -18 Z" fill="#172538" stroke={LH_INK} strokeWidth="5" />
          </g>
        </g>
      );

    case 'lh_ch2_relief_face_dark_cu':
      return (
        <g>
          <BrrumarioAtmosphere frame={frame} mistOpacity={0.2} bokehOpacity={0.1} warmLightIntensity={0.06} />
          <LighthouseCharacter
            role="sebastian"
            x={960}
            y={1310}
            scale={4.4}
            facing={1}
            expression="peaceful"
            frame={frame}
            warmRim={false}
            noFloorShadow
          />
        </g>
      );

    case 'lh_ch2_dark_tower_silhouette_wide':
      return <CliffLighthouseBackdrop frame={frame} mood="dark" beamOn={false} rain={0.68} distantTownGlow />;

    case 'lh_ch2_two_miles_out_fog_wide':
      return <CliffLighthouseBackdrop frame={frame} mood="dark" beamOn={false} rain={0.8} showTower={false} distantBoatX={1180 - t * 140} />;

    case 'lh_ch2_fishing_boat_mist_med':
      return (
        <g>
          <StormBoatDeckBackdrop frame={frame} reefDanger={0.12} />
          <LighthouseCharacter
            role="lucia"
            x={960}
            y={940}
            scale={2.5}
            facing={1}
            expression="focused"
            frame={frame}
            holdCompass
            warmRim={false}
          />
        </g>
      );

    case 'lh_ch2_lucia_at_helm_cu':
      return (
        <g>
          <StormBoatDeckBackdrop frame={frame} reefDanger={0.15} />
          {/* Timón de madera delante de Lucía */}
          <LighthouseCharacter
            role="lucia"
            x={960}
            y={1285}
            scale={4.2}
            facing={1}
            expression="focused"
            frame={frame}
            lookX={2.4}
            warmRim={false}
            noFloorShadow
          />
          <g transform={`translate(960 920) rotate(${Math.sin(frame * 0.1) * 8})`}>
            <circle cx="0" cy="0" r="245" fill="none" stroke="#5A3923" strokeWidth="28" />
            <circle cx="0" cy="0" r="245" fill="none" stroke={LH_INK} strokeWidth="5" />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <line key={deg} x1="0" y1="0" x2="0" y2="-290" stroke="#6E472B" strokeWidth="16" strokeLinecap="round" transform={`rotate(${deg})`} />
            ))}
          </g>
        </g>
      );

    case 'lh_ch2_wet_parka_eyes_macro':
      return (
        <g>
          <StormBoatDeckBackdrop frame={frame} />
          <LighthouseCharacter
            role="lucia"
            x={960}
            y={1520}
            scale={5.75}
            facing={1}
            expression="focused"
            frame={frame}
            lookX={2.8}
            warmRim={false}
            noFloorShadow
          />
        </g>
      );

    case 'lh_ch2_compass_tremble_macro': {
      const shake = Math.sin(frame * 0.55) * 9;
      return (
        <g>
          <BrrumarioAtmosphere frame={frame} mistOpacity={0.34} bokehOpacity={0.22} warmLightX={960} warmLightY={540} warmLightIntensity={0.2} />
          <g transform={`translate(${960 + shake * 0.5} ${540 + Math.cos(frame * 0.4) * 5})`}>
            <BrassCompassProp x={0} y={0} scale={13.5} frame={frame * 2.4} />
          </g>
          <CoastalRain frame={frame} intensity={0.65} />
        </g>
      );
    }

    case 'lh_ch2_twenty_meters_fog_wide':
      return <StormBoatDeckBackdrop frame={frame} reefDanger={0.25} />;

    case 'lh_ch2_lucia_knows_curve_med':
      return (
        <g>
          <StormBoatDeckBackdrop frame={frame} reefDanger={0.2} />
          <LighthouseCharacter
            role="lucia"
            x={720}
            y={940}
            scale={2.6}
            facing={1}
            expression="doubt"
            frame={frame}
            lookX={3}
            holdCompass
            warmRim={false}
          />
        </g>
      );

    case 'lh_ch2_waiting_north_ridge_cu':
      return (
        <g>
          <StormBoatDeckBackdrop frame={frame} />
          <LighthouseCharacter
            role="lucia"
            x={940}
            y={1285}
            scale={4.3}
            facing={1}
            expression="doubt"
            frame={frame}
            lookX={2.6}
            lookY={-1.5}
            warmRim={false}
            noFloorShadow
          />
        </g>
      );

    case 'lh_ch2_count_one_to_four_macro': {
      const num = Math.min(4, 1 + Math.floor(t * 4));
      return (
        <g>
          <BrrumarioAtmosphere frame={frame} mistOpacity={0.44} bokehOpacity={0.14} warmLightIntensity={0.08} />
          <text x="960" y="610" textAnchor="middle" fontFamily={FONTS.serifDisplay} fontSize="290" fontWeight="800" fill="#CBD5E1" opacity="0.88">
            0{num}
          </text>
          <text x="960" y="700" textAnchor="middle" fontFamily={FONTS.subtitle} fontSize="34" fontWeight="600" fill="#64748B" letterSpacing="6">
            SEGUNDOS SIN DESTELLO
          </text>
          <CoastalRain frame={frame} intensity={0.6} />
        </g>
      );
    }

    case 'lh_ch2_count_ten_anxiety_cu':
      return (
        <g>
          <StormBoatDeckBackdrop frame={frame} reefDanger={0.35} />
          <LighthouseCharacter
            role="lucia"
            x={960}
            y={1320}
            scale={4.55}
            facing={1}
            expression="alarmed"
            frame={frame}
            lookX={2}
            warmRim={false}
            noFloorShadow
          />
        </g>
      );

    case 'lh_ch2_count_twenty_alarm_macro': {
      const num = 11 + Math.floor(t * 10);
      return (
        <g>
          <BrrumarioAtmosphere frame={frame} mistOpacity={0.48} bokehOpacity={0.12} warmLightX={960} warmLightY={540} warmLightIntensity={0.06} />
          <text x="960" y="610" textAnchor="middle" fontFamily={FONTS.serifDisplay} fontSize="310" fontWeight="800" fill="#FCA5A5" opacity="0.92">
            {num}
          </text>
          <text x="960" y="700" textAnchor="middle" fontFamily={FONTS.subtitle} fontSize="34" fontWeight="700" fill="#EF4444" letterSpacing="6">
            OSCURIDAD TOTAL
          </text>
          <CoastalRain frame={frame} intensity={0.78} />
        </g>
      );
    }

    case 'lh_ch2_sleeve_wipes_glass_cu': {
      const sweep = -160 + t * 340;
      return (
        <g>
          <StormBoatDeckBackdrop frame={frame} reefDanger={0.42} />
          {/* Vaho sobre el cristal despejándose con brazo conectado de la parka verde de Lucía */}
          <rect x="0" y="0" width="1920" height="1080" fill="#94A3B8" opacity="0.22" />
          <g transform={`translate(${940 + sweep} 680) rotate(-22)`}>
            <rect x="-95" y="-210" width="190" height="720" rx="54" fill="#1D423A" stroke={LH_INK} strokeWidth="6" />
            <rect x="-95" y="-225" width="190" height="44" rx="12" fill="#2E5D52" stroke={LH_INK} strokeWidth="5" />
            <ellipse cx="0" cy="-265" rx="76" ry="56" fill="#E6C7B2" stroke={LH_INK} strokeWidth="6" />
          </g>
        </g>
      );
    }

    case 'lh_ch2_pitch_black_waves_med':
      return <StormBoatDeckBackdrop frame={frame} reefDanger={0.58} />;

    case 'lh_ch2_submerged_rocks_foam_macro':
      return (
        <g>
          <BrrumarioAtmosphere frame={frame} mistOpacity={0.42} bokehOpacity={0.1} warmLightIntensity={0.04} />
          {/* Macro de colmillos de basalto negro y espuma blanca rompiendo */}
          <path d="M 160 1080 L 420 560 L 640 720 L 960 410 L 1280 680 L 1540 500 L 1820 1080 Z" fill="#080F1B" stroke={LH_INK} strokeWidth="6" />
          <path
            d={`M -40 820 Q ${420 + Math.sin(frame * 0.25) * 35} 710, 960 800 T 1960 770 L 1960 1080 L -40 1080 Z`}
            fill="#0B182C"
            opacity="0.92"
          />
          <path
            d={`M 180 780 Q 520 675, 960 755 Q 1380 675, 1740 765`}
            fill="none"
            stroke="#E2E8F0"
            strokeWidth="18"
            strokeLinecap="round"
            opacity={0.65 + Math.sin(frame * 0.3) * 0.25}
          />
          <CoastalRain frame={frame} intensity={0.85} />
        </g>
      );

    case 'lh_ch2_no_reference_wheel_med':
      return (
        <g>
          <StormBoatDeckBackdrop frame={frame} reefDanger={0.65} />
          <LighthouseCharacter
            role="lucia"
            x={960}
            y={940}
            scale={2.55}
            facing={1}
            expression="alarmed"
            frame={frame}
            warmRim={false}
          />
        </g>
      );

    case 'lh_ch2_sharp_basalt_reef_wide':
      return <CliffLighthouseBackdrop frame={frame} mood="dark" beamOn={false} rain={0.85} showTower={false} distantBoatX={1160 + t * 180} />;

    case 'lh_ch2_lucia_grips_wheel_macro': {
      const shake = Math.sin(frame * 0.45) * 5;
      return (
        <g>
          <StormBoatDeckBackdrop frame={frame} reefDanger={0.72} />
          <g transform={`translate(${960 + shake} 580) rotate(${shake * 1.2})`}>
            <circle cx="0" cy="0" r="320" fill="none" stroke="#5A3923" strokeWidth="36" />
            <circle cx="0" cy="0" r="320" fill="none" stroke={LH_INK} strokeWidth="6" />
            {[0, 60, 120, 180, 240, 300].map((d) => (
              <line key={d} x1="0" y1="0" x2="0" y2="-368" stroke="#6E472B" strokeWidth="22" strokeLinecap="round" transform={`rotate(${d})`} />
            ))}
            {/* Dos manos aferradas con tensión al aro de madera */}
            <ellipse cx="-296" cy="-120" rx="58" ry="44" fill="#E6C7B2" stroke={LH_INK} strokeWidth="5" />
            <ellipse cx="296" cy="-120" rx="58" ry="44" fill="#D5B097" stroke={LH_INK} strokeWidth="5" />
          </g>
        </g>
      );
    }
  }
};
