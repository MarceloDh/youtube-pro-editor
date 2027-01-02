import React from 'react';
import { BrrumarioAtmosphere } from './BrrumarioAtmosphere';
import {
  CliffLighthouseBackdrop,
  KitchenStoneBackdrop,
  LanternRoomBackdrop,
  StormBoatDeckBackdrop,
} from './LighthouseBackdrops';
import {
  BrassOilCanProp,
  LH_INK,
  LetterBundleProp,
  LighthouseCharacter,
  LitMatchProp,
} from './LighthouseCharacters';

export type LighthouseSceneIdD =
  | 'lh_ch4_silver_dawn_cliff_wide'
  | 'lh_ch4_knock_heavy_door_macro'
  | 'lh_ch4_ernesto_doorway_med'
  | 'lh_ch4_ernesto_calm_smile_cu'
  | 'lh_ch4_leather_satchel_letters_macro'
  | 'lh_ch4_wax_bundle_on_table_macro'
  | 'lh_ch4_two_men_table_med'
  | 'lh_ch4_captains_night_voyage_wide'
  | 'lh_ch4_sailor_reunion_warm_med'
  | 'lh_ch4_harbor_post_office_cu'
  | 'lh_ch4_fingers_touch_paper_macro'
  | 'lh_ch4_sebastian_incredulous_cu'
  | 'lh_ch4_hand_on_shoulder_cu'
  | 'lh_ch4_ernesto_key_line_macro'
  | 'lh_ch4_surviving_storm_med'
  | 'lh_ch4_value_vs_visibility_cu'
  | 'lh_epi_next_blue_twilight_wide'
  | 'lh_epi_climb_calm_step_med'
  | 'lh_epi_sebastian_whole_face_cu'
  | 'lh_epi_oil_can_fill_calm_macro'
  | 'lh_epi_single_clean_match_macro'
  | 'lh_epi_amber_beam_opens_wide'
  | 'lh_epi_lucia_deck_calm_med'
  | 'lh_epi_lucia_silent_toast_cu'
  | 'lh_epi_mug_raised_horizon_macro'
  | 'lh_epi_final_beacon_home_wide';

export const renderLighthouseSceneD = (sceneId: LighthouseSceneIdD, frame: number, t: number): React.ReactNode => {
  switch (sceneId) {
    case 'lh_ch4_silver_dawn_cliff_wide':
      return <CliffLighthouseBackdrop frame={frame} mood="dawn" beamOn={false} rain={0} />;

    case 'lh_ch4_knock_heavy_door_macro': {
      const knock = Math.abs(Math.sin(frame * 0.45)) * 18;
      return (
        <g>
          <BrrumarioAtmosphere frame={frame} mistOpacity={0.2} bokehOpacity={0.18} warmLightX={1240} warmLightY={520} warmLightIntensity={0.26} />
          {/* Puerta pesada de madera + puño tocando en macro */}
          <rect x="640" y="0" width="1280" height="1080" fill="#3B2518" stroke={LH_INK} strokeWidth="6" />
          <line x1="940" y1="0" x2="940" y2="1080" stroke={LH_INK} strokeWidth="4" opacity="0.6" />
          <line x1="1260" y1="0" x2="1260" y2="1080" stroke={LH_INK} strokeWidth="4" opacity="0.6" />
          <g transform={`translate(${620 + knock} 540)`}>
            <rect x="-320" y="-56" width="270" height="112" rx="22" fill="#8E5327" stroke={LH_INK} strokeWidth="6" />
            <ellipse cx="-24" cy="0" rx="66" ry="56" fill="#E3C1A6" stroke={LH_INK} strokeWidth="6" />
          </g>
        </g>
      );
    }

    case 'lh_ch4_ernesto_doorway_med':
      return (
        <g>
          <KitchenStoneBackdrop frame={frame} mood="dawn" doorOpen />
          <LighthouseCharacter role="sebastian" x={760} y={940} scale={2.45} facing={1} expression="doubt" frame={frame} warmRim />
          <LighthouseCharacter role="ernesto" x={1320 - t * 90} y={940} scale={2.45} facing={-1} expression="kind" frame={frame} holdLetters warmRim />
        </g>
      );

    case 'lh_ch4_ernesto_calm_smile_cu':
      return (
        <g>
          <KitchenStoneBackdrop frame={frame} mood="dawn" doorOpen />
          <LighthouseCharacter
            role="ernesto"
            x={960}
            y={1310}
            scale={4.4}
            facing={-1}
            expression="kind"
            frame={frame}
            warmRim
            noFloorShadow
          />
        </g>
      );

    case 'lh_ch4_leather_satchel_letters_macro':
      return (
        <g>
          <BrrumarioAtmosphere frame={frame} mistOpacity={0.14} bokehOpacity={0.22} warmLightX={960} warmLightY={520} warmLightIntensity={0.34} />
          {/* Bolso de cuero abierto sacando el atado de cartas */}
          <rect x="520" y="540" width="880" height="440" rx="34" fill="#4B2A15" stroke={LH_INK} strokeWidth="7" />
          <rect x="560" y="560" width="800" height="90" rx="14" fill="#2A170B" stroke={LH_INK} strokeWidth="5" />
          <g transform={`translate(960 ${520 - t * 145}) scale(7.2)`}>
            <LetterBundleProp rotation={-4 + t * 4} />
          </g>
        </g>
      );

    case 'lh_ch4_wax_bundle_on_table_macro':
      return (
        <g>
          <BrrumarioAtmosphere frame={frame} mistOpacity={0.12} bokehOpacity={0.26} warmLightX={960} warmLightY={480} warmLightIntensity={0.38} />
          <rect x="0" y="580" width="1920" height="500" fill="#5A3923" stroke={LH_INK} strokeWidth="6" />
          <g transform="translate(960 560) scale(9.2)">
            <LetterBundleProp />
          </g>
        </g>
      );

    case 'lh_ch4_two_men_table_med':
      return (
        <g>
          <KitchenStoneBackdrop frame={frame} mood="dawn" />
          <LighthouseCharacter role="sebastian" x={640} y={940} scale={2.45} facing={1} expression="wonder" frame={frame} warmRim />
          <LighthouseCharacter role="ernesto" x={1280} y={940} scale={2.45} facing={-1} expression="kind" frame={frame} warmRim />
          <LetterBundleProp x={960} y={712} scale={2.4} />
        </g>
      );

    case 'lh_ch4_captains_night_voyage_wide':
      return <CliffLighthouseBackdrop frame={frame} mood="storm" beamOn beamAngle={-8 + t * 20} rain={0.35} distantBoatX={1160 + t * 150} />;

    case 'lh_ch4_sailor_reunion_warm_med':
      return (
        <g>
          <BrrumarioAtmosphere frame={frame} mistOpacity={0.18} bokehOpacity={0.38} warmLightX={960} warmLightY={480} warmLightIntensity={0.44} />
          <rect x="0" y="810" width="1920" height="270" fill="#1F1915" stroke={LH_INK} strokeWidth="4" />
          {/* Recuerdo cálido en el muelle: Lucía llegando sana y salva junto a Don Ernesto */}
          <LighthouseCharacter role="lucia" x={820} y={880} scale={2.5} facing={1} expression="grateful" frame={frame} warmRim />
          <LighthouseCharacter role="ernesto" x={1120} y={880} scale={2.5} facing={-1} expression="kind" frame={frame} holdLetters warmRim />
        </g>
      );

    case 'lh_ch4_harbor_post_office_cu':
      return (
        <g>
          <BrrumarioAtmosphere frame={frame} mistOpacity={0.14} bokehOpacity={0.28} warmLightX={960} warmLightY={460} warmLightIntensity={0.38} />
          <rect x="0" y="700" width="1920" height="380" fill="#462C1B" stroke={LH_INK} strokeWidth="5" />
          {/* Varios sobres apilados esperando en la oficina del muelle */}
          <LetterBundleProp x={720} y={660} scale={4.6} rotation={-8} />
          <LetterBundleProp x={980} y={640} scale={5.2} rotation={4} />
          <LetterBundleProp x={1230} y={665} scale={4.5} rotation={-5} />
        </g>
      );

    case 'lh_ch4_fingers_touch_paper_macro':
      return (
        <g>
          <BrrumarioAtmosphere frame={frame} mistOpacity={0.12} bokehOpacity={0.24} warmLightX={960} warmLightY={520} warmLightIntensity={0.38} />
          <rect x="0" y="600" width="1920" height="480" fill="#5A3923" stroke={LH_INK} strokeWidth="5" />
          <LetterBundleProp x={960} y={590} scale={8.2} />
          {/* Mano de Sebastián tocando suavemente el sobre con lacre */}
          <g transform={`translate(${640 + t * 180} ${480 + t * 55}) rotate(12)`}>
            <rect x="-260" y="-56" width="210" height="110" rx="22" fill="#172538" stroke={LH_INK} strokeWidth="6" />
            <ellipse cx="12" cy="4" rx="76" ry="52" fill="#D9B79E" stroke={LH_INK} strokeWidth="6" />
          </g>
        </g>
      );

    case 'lh_ch4_sebastian_incredulous_cu':
      return (
        <g>
          <KitchenStoneBackdrop frame={frame} mood="dawn" />
          <LighthouseCharacter
            role="sebastian"
            x={960}
            y={1310}
            scale={4.45}
            facing={1}
            expression="wonder"
            frame={frame}
            lookY={1.8}
            warmRim
            noFloorShadow
          />
        </g>
      );

    case 'lh_ch4_hand_on_shoulder_cu':
      return (
        <g>
          <KitchenStoneBackdrop frame={frame} mood="dawn" />
          <LighthouseCharacter role="sebastian" x={780} y={1180} scale={3.45} facing={1} expression="wonder" frame={frame} warmRim noFloorShadow />
          <LighthouseCharacter
            role="ernesto"
            x={1160}
            y={1180}
            scale={3.45}
            facing={-1}
            expression="kind"
            frame={frame}
            rightArm={{ shoulder: -54, elbow: -18 }}
            warmRim
            noFloorShadow
          />
        </g>
      );

    case 'lh_ch4_ernesto_key_line_macro':
      return (
        <g>
          <KitchenStoneBackdrop frame={frame} mood="dawn" />
          <LighthouseCharacter
            role="ernesto"
            x={960}
            y={1520}
            scale={5.7}
            facing={-1}
            expression="kind"
            frame={frame}
            warmRim
            noFloorShadow
          />
        </g>
      );

    case 'lh_ch4_surviving_storm_med':
      return (
        <g>
          <StormBoatDeckBackdrop frame={frame} reefDanger={0.25} rescueBeam={0.95} />
          <LighthouseCharacter role="lucia" x={960} y={940} scale={2.5} facing={1} expression="focused" frame={frame} warmRim />
        </g>
      );

    case 'lh_ch4_value_vs_visibility_cu':
      return (
        <g>
          <LanternRoomBackdrop frame={frame} lampLit rain={0.2} />
          <LighthouseCharacter
            role="sebastian"
            x={960}
            y={1310}
            scale={4.35}
            facing={1}
            expression="peaceful"
            frame={frame}
            warmRim
            noFloorShadow
          />
        </g>
      );

    case 'lh_epi_next_blue_twilight_wide':
      return <CliffLighthouseBackdrop frame={frame} mood="storm" beamOn={false} rain={0} />;

    case 'lh_epi_climb_calm_step_med':
      return (
        <g>
          <BrrumarioAtmosphere frame={frame} mistOpacity={0.18} bokehOpacity={0.26} warmLightX={1320} warmLightY={240} warmLightIntensity={0.42} />
          <rect x="180" y="0" width="1560" height="1080" fill="#131E30" opacity="0.88" />
          {[0, 1, 2, 3, 4, 5].map((s) => (
            <path key={s} d={`M 380 ${210 + s * 135} L 1540 ${160 + s * 135} L 1540 ${205 + s * 135} L 380 ${255 + s * 135} Z`} fill="#1D2A3F" stroke={LH_INK} strokeWidth="3.5" />
          ))}
          <LighthouseCharacter
            role="sebastian"
            x={640 + t * 140}
            y={790 - t * 110}
            scale={2.45}
            facing={1}
            expression="peaceful"
            frame={frame}
            walkPhase={frame * 0.16}
            holdOilCan
            warmRim
          />
        </g>
      );

    case 'lh_epi_sebastian_whole_face_cu':
      return (
        <g>
          <LanternRoomBackdrop frame={frame} lampLit rain={0} />
          <LighthouseCharacter
            role="sebastian"
            x={960}
            y={1310}
            scale={4.45}
            facing={1}
            expression="peaceful"
            frame={frame}
            warmRim
            noFloorShadow
          />
        </g>
      );

    case 'lh_epi_oil_can_fill_calm_macro':
      return (
        <g>
          <BrrumarioAtmosphere frame={frame} mistOpacity={0.14} bokehOpacity={0.36} warmLightX={980} warmLightY={560} warmLightIntensity={0.46} />
          <rect x="780" y="750" width="420" height="240" rx="18" fill="#B58024" stroke={LH_INK} strokeWidth="5" />
          <ellipse cx="990" cy="750" rx="210" ry="36" fill="#E3B34C" stroke={LH_INK} strokeWidth="5" />
          <path d="M 988 450 Q 992 600, 990 752" fill="none" stroke="#FBBF24" strokeWidth="14" strokeLinecap="round" />
          <BrassOilCanProp x={720} y={400} scale={5.2} rotation={32} />
        </g>
      );

    case 'lh_epi_single_clean_match_macro':
      return (
        <g>
          <BrrumarioAtmosphere frame={frame} mistOpacity={0.14} bokehOpacity={0.44} warmLightX={960} warmLightY={500} warmLightIntensity={0.62} />
          <LitMatchProp x={960} y={660} scale={7.5} frame={frame} />
        </g>
      );

    case 'lh_epi_amber_beam_opens_wide':
      return <CliffLighthouseBackdrop frame={frame} mood="storm" beamOn beamAngle={-12 + t * 28} rain={0} distantBoatX={1380 - t * 110} />;

    case 'lh_epi_lucia_deck_calm_med':
      return (
        <g>
          <StormBoatDeckBackdrop frame={frame} calmDawn />
          <LighthouseCharacter
            role="lucia"
            x={960}
            y={940}
            scale={2.55}
            facing={-1}
            expression="grateful"
            frame={frame}
            rightArm={{ shoulder: -68, elbow: -34 }}
            warmRim
          />
        </g>
      );

    case 'lh_epi_lucia_silent_toast_cu':
      return (
        <g>
          <StormBoatDeckBackdrop frame={frame} calmDawn />
          <LighthouseCharacter
            role="lucia"
            x={960}
            y={1310}
            scale={4.4}
            facing={-1}
            expression="grateful"
            frame={frame}
            warmRim
            noFloorShadow
          />
        </g>
      );

    case 'lh_epi_mug_raised_horizon_macro':
      return (
        <g>
          <CliffLighthouseBackdrop frame={frame} mood="dawn" beamOn beamAngle={10} rain={0} />
          {/* Taza tibia levantándose en primer plano hacia el faro lejano */}
          <g transform={`translate(1160 ${720 - t * 85})`}>
            <rect x="-78" y="-76" width="156" height="175" rx="14" fill="#CBD5E1" stroke={LH_INK} strokeWidth="6" />
            <rect x="-78" y="-76" width="156" height="24" rx="6" fill="#1E3A5F" stroke={LH_INK} strokeWidth="5" />
            <path d="M 78 -36 C 128 -36, 128 54, 78 54" fill="none" stroke="#94A3B8" strokeWidth="14" strokeLinecap="round" />
            <path d={`M -16 -92 Q ${Math.sin(frame * 0.12) * 14} -140, -6 -190`} fill="none" stroke="#F8FAFC" strokeWidth="6" opacity="0.45" strokeLinecap="round" />
          </g>
        </g>
      );

    case 'lh_epi_final_beacon_home_wide':
      return <CliffLighthouseBackdrop frame={frame} mood="storm" beamOn beamAngle={-6 + t * 22} rain={0} distantTownGlow distantBoatX={1460 - t * 140} />;
  }
};
