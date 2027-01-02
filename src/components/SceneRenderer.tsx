import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile, useVideoConfig } from 'remotion';
import { BlueprintPhysicsGraphic } from './BlueprintPhysicsGraphic';
import { BrollShot } from './BrollShot';
import { CameraRig } from './CameraRig';
import { CreativeBackground } from './CreativeBackground';
import { EditorialCutout } from './EditorialCutout';
import { HandInkedScene } from './HandInkedScene';
import { KineticType } from './KineticType';
import { MemeCutaway } from './MemeCutaway';
import { NarrativeAnimationScene } from './NarrativeAnimationScene';
import { DarkForestScene, type DarkForestSceneId } from './DarkForestScene';
import { TimeGiverScene, type TimeGiverSceneId } from './TimeGiverScene';
import { TimeGiverMotionGraphic, type TimeGiverMgPreset } from './TimeGiverMotionGraphics';
import { HotelScene, type HotelSceneId } from './HotelScene';
import { HotelMotionGraphic, type HotelMgPreset } from './HotelMotionGraphics';
import { TrainScene, type TrainSceneId } from './TrainScene';
import { TrainMotionGraphic, type TrainMgPreset } from './TrainMotionGraphics';
import { ShipScene, type ShipSceneId } from './ShipScene';
import { ShipMotionGraphic, type ShipMgPreset } from './ShipMotionGraphics';
import { LighthouseScene, type LighthouseSceneId } from './LighthouseScene';
import { LighthouseMotionGraphic, type LighthouseMgPreset } from './LighthouseMotionGraphics';
import { PetMemePopup } from './PetMemePopup';
import { PhaseSeparator } from './PhaseSeparator';
import {
  BreakingNewsProp,
  PhoneNotificationProp,
  ViralSocialPostProp,
} from './RealWorldProps';
import type { AssetsManifest, ProjectBrief, StoryboardBlock } from '../types';

export interface ModularSceneProps {
  brief: ProjectBrief;
  blocks: StoryboardBlock[];
  manifest: AssetsManifest;
  defaultOutfitColor?: string;
}

export const SceneRenderer: React.FC<ModularSceneProps> = ({
  brief,
  blocks,
  manifest,
  defaultOutfitColor = '#2563EB',
}) => {
  const { fps } = useVideoConfig();
  const isBrrumario = brief.channel === 'parabolas_modernas';
  const brrumarioCamCycle = ['zoom_in', 'pan_right', 'zoom_out', 'pan_left'] as const;

  return (
    <AbsoluteFill>
      {blocks.map((block, idx) => {
        const legacyShot = block.cameraShot === 'macro' ? 'closeup' : block.cameraShot;
        const from = Math.round(block.startSec * fps);
        const durationInFrames = Math.max(1, Math.round((block.endSec - block.startSec) * fps));
        const bgTheme = block.background ?? 'boiling_paper';
        const brollSrc = block.assetId ? manifest.broll[block.assetId] : undefined;
        const brollBgSrc = block.brollBgId ? manifest.broll[block.brollBgId] : undefined;
        const memeSrc = block.memeId ? manifest.memes[block.memeId] : undefined;
        const petFile =
          block.petMemeOverlay?.file ??
          (block.petMemeOverlay ? manifest.pets[block.petMemeOverlay.emotion] : undefined);

        const skipCamera = block.type === 'meme_cutaway' || block.type === 'phase_separator';
        const needBaseBg =
          block.type !== 'broll_video' &&
          block.type !== 'meme_cutaway' &&
          block.type !== 'vector_character_scene' &&
          block.type !== 'narrative_animation' &&
          block.type !== 'phase_separator';

        // J-Cut: whoosh sutil 0.3s (9 frames) antes de cada separador de fase
        const jCutStart = Math.max(0, from - 9);

        const inner = (
          <>
            {needBaseBg ? (
              <CreativeBackground
                theme={bgTheme}
                baseColor={brief.palette.bg}
                inkColor={brief.palette.ink}
                accentColor={brief.palette.accent}
                paperTextures={manifest.textures}
              />
            ) : null}

            {block.type === 'broll_video' ? (
              <BrollShot
                src={brollSrc}
                accentText={block.accentText}
                accentColor={brief.palette.accent}
                durationInFrames={durationInFrames}
              />
            ) : null}

            {block.type === 'vector_character_scene' ? (
              <HandInkedScene
                action={block.characterAction ?? 'explain'}
                isTalking={block.characterAction === 'talk'}
                outfitColor={block.outfitColor ?? defaultOutfitColor}
                flipX={idx % 2 === 1}
                prop={block.propPreset ?? 'truth_bubble'}
                framing={block.framing ?? 'full'}
                bgVariant={block.bgVariant ?? 'parallax_25d'}
                brollBg={brollBgSrc}
                phaseColor={block.phaseColor ?? '#E0E7FF'}
                comicColor={block.comicColor ?? '#D97706'}
                accentText={block.accentText}
                inkColor={brief.palette.ink}
                accentColor={brief.palette.accent}
              />
            ) : null}

            {block.type === 'narrative_animation' && block.narrativeScene ? (
              block.narrativeScene.startsWith('df_') ? (
                <DarkForestScene
                  sceneId={block.narrativeScene as DarkForestSceneId}
                  cameraShot={legacyShot}
                  beatPhase={block.beatPhase}
                  accentText={block.accentText}
                  sfxTrigger={block.sfxTrigger}
                />
              ) : block.narrativeScene.startsWith('tg_') ? (
                <TimeGiverScene
                  sceneId={block.narrativeScene as TimeGiverSceneId}
                  cameraShot={legacyShot}
                  beatPhase={block.beatPhase}
                  accentText={block.accentText}
                  sfxTrigger={block.sfxTrigger}
                />
              ) : block.narrativeScene.startsWith('h_') ? (
                <HotelScene
                  sceneId={block.narrativeScene as HotelSceneId}
                  cameraShot={legacyShot}
                  beatPhase={block.beatPhase}
                  accentText={block.accentText}
                  sfxTrigger={block.sfxTrigger}
                />
              ) : block.narrativeScene.startsWith('t_') ? (
                <TrainScene
                  sceneId={block.narrativeScene as TrainSceneId}
                  cameraShot={legacyShot}
                  beatPhase={block.beatPhase}
                  accentText={block.accentText}
                  sfxTrigger={block.sfxTrigger}
                />
              ) : block.narrativeScene.startsWith('s_') ? (
                <ShipScene
                  sceneId={block.narrativeScene as ShipSceneId}
                  cameraShot={legacyShot}
                  beatPhase={block.beatPhase}
                  accentText={block.accentText}
                  sfxTrigger={block.sfxTrigger}
                />
              ) : block.narrativeScene.startsWith('lh_') ? (
                <LighthouseScene
                  sceneId={block.narrativeScene as LighthouseSceneId}
                  cameraShot={block.cameraShot}
                  beatPhase={block.beatPhase}
                  accentText={block.accentText}
                  sfxTrigger={block.sfxTrigger}
                />
              ) : (
                <NarrativeAnimationScene
                  sceneId={block.narrativeScene as Exclude<typeof block.narrativeScene, DarkForestSceneId | TimeGiverSceneId | HotelSceneId | TrainSceneId | ShipSceneId | LighthouseSceneId>}
                  cameraShot={legacyShot}
                  beatPhase={block.beatPhase}
                  accentText={block.accentText}
                  sfxTrigger={block.sfxTrigger}
                />
              )
            ) : null}

            {block.type === 'motion_graphic_visual' ? (
              String(block.blueprintPreset || '').startsWith('tg_') ? (
                <TimeGiverMotionGraphic
                  preset={block.blueprintPreset as TimeGiverMgPreset}
                  title={block.accentText}
                />
              ) : String(block.blueprintPreset || '').startsWith('h_') ? (
                <HotelMotionGraphic
                  preset={block.blueprintPreset as HotelMgPreset}
                  title={block.accentText}
                />
              ) : String(block.blueprintPreset || '').startsWith('t_') ? (
                <TrainMotionGraphic
                  preset={block.blueprintPreset as TrainMgPreset}
                  title={block.accentText}
                />
              ) : String(block.blueprintPreset || '').startsWith('s_') ? (
                <ShipMotionGraphic
                  preset={block.blueprintPreset as ShipMgPreset}
                  title={block.accentText}
                />
              ) : String(block.blueprintPreset || '').startsWith('lh_') ? (
                <LighthouseMotionGraphic
                  preset={block.blueprintPreset as LighthouseMgPreset}
                  title={block.accentText}
                />
              ) : (
                <BlueprintPhysicsGraphic
                  preset={(block.blueprintPreset ?? 'gravity_drop') as Exclude<NonNullable<typeof block.blueprintPreset>, TimeGiverMgPreset | HotelMgPreset | TrainMgPreset | ShipMgPreset | LighthouseMgPreset>}
                  accentColor={brief.palette.accent}
                  accentText={block.accentText}
                  brollBg={brollBgSrc}
                  timelineStages={block.timelineStages}
                />
              )
            ) : null}

            {block.type === 'editorial_cutout' && block.headline ? (
              <EditorialCutout
                headline={block.headline}
                accentText={block.accentText}
                inkColor={brief.palette.ink}
                accentColor={brief.palette.accent}
                variant={block.editorialVariant ?? 'forum'}
              />
            ) : null}

            {block.type === 'kinetic_type' && block.headline ? (
              <KineticType
                headline={block.headline}
                inkColor={brief.palette.ink}
                accentColor={brief.palette.accent}
              />
            ) : null}

            {block.type === 'phase_separator' ? (
              <PhaseSeparator
                phaseTitle={block.headline ?? 'FASE'}
                phaseSubtitle={block.phaseSubtitle ?? 'SIGUIENTE NIVEL'}
                phaseIndex={block.phaseIndex ?? 1}
                bgColor={block.phaseColor ?? '#0F766E'}
              />
            ) : null}

            {block.type === 'phone_notification' ? (
              <PhoneNotificationProp
                appName={block.appName ?? 'MENSAJES'}
                sender={block.sender ?? 'Contacto'}
                message={block.message ?? block.headline ?? ''}
                accentColor={brief.palette.accent}
              />
            ) : null}

            {block.type === 'breaking_news' ? (
              <BreakingNewsProp
                headline={block.headline ?? 'ÚLTIMA HORA'}
                kicker={block.accentText ?? 'ÚLTIMA HORA'}
                stampText={block.stampText ?? 'EN VIVO'}
                accentColor={brief.palette.accent}
              />
            ) : null}

            {block.type === 'viral_post' ? (
              <ViralSocialPostProp
                handle={block.handle ?? '@sin_filtro'}
                content={block.message ?? block.headline ?? ''}
                accentColor={brief.palette.accent}
              />
            ) : null}

            {block.type === 'meme_cutaway' && memeSrc ? <MemeCutaway src={memeSrc} /> : null}
          </>
        );

        return (
          <React.Fragment key={block.id}>
            {/* J-Cut de fase: solo Canal B (en Brrumario prohibidos whooshes/pops/pings de app) */}
            {!isBrrumario && block.type === 'phase_separator' && from > 9 ? (
              <Sequence from={jCutStart} durationInFrames={14}>
                <Audio src={staticFile('sfx/whoosh.wav')} volume={0.30} />
              </Sequence>
            ) : null}

            <Sequence from={from} durationInFrames={durationInFrames}>
              {/* Auto Micro-SFX táctiles SOLO en Canal B (en Brrumario solo foley diegético realista debajo de la voz) */}
              {!isBrrumario && block.type === 'broll_video' && (idx === 0 || blocks[idx - 1].type !== 'broll_video') ? (
                <Audio src={staticFile('sfx/swoosh_soft.wav')} volume={0.28} />
              ) : null}
              {!isBrrumario && block.type === 'vector_character_scene' ? (
                <Audio src={staticFile('sfx/pop.wav')} volume={0.32} />
              ) : null}
              {!isBrrumario && block.cameraShake === true ? (
                <Audio src={staticFile('sfx/impact.wav')} volume={0.36} />
              ) : null}
              {!isBrrumario && block.cameraPunch === true ? (
                <Audio src={staticFile('sfx/whoosh.wav')} volume={0.32} />
              ) : null}

              {skipCamera ? (
                inner
              ) : (
                <CameraRig
                  mode={
                    block.cameraMode ??
                    (block.blueprintPreset === 'cloud_vs_local' ||
                    block.blueprintPreset === 'car_vs_plane' ||
                    block.blueprintPreset === 'ad_honesty_split' ||
                    block.blueprintPreset === 'time_vs_pain_split' ||
                    block.blueprintPreset === 'armor_cost_split' ||
                    String(block.blueprintPreset || '').endsWith('_outro_endscreen')
                      ? 'zoom_in'
                      : isBrrumario
                        ? brrumarioCamCycle[idx % brrumarioCamCycle.length]
                        : idx % 3 === 0
                          ? 'pan'
                          : 'breathe')
                  }
                  zoomAmount={isBrrumario ? 0.048 : 0.04}
                  zoomPunch={Boolean(block.cameraPunch)}
                  microShake={Boolean(block.cameraShake)}
                >
                  {inner}
                </CameraRig>
              )}

              {brief.allowMemes && block.petMemeOverlay?.enabled && petFile ? (
                <Sequence
                  from={Math.round(block.petMemeOverlay.delaySec * fps)}
                  durationInFrames={Math.max(1, Math.round(block.petMemeOverlay.durationSec * fps))}
                >
                  <PetMemePopup
                    src={petFile}
                    position={idx % 2 === 0 ? 'bottom-right' : 'bottom-left'}
                    maxWidth={400}
                  />
                </Sequence>
              ) : null}
            </Sequence>
          </React.Fragment>
        );
      })}
    </AbsoluteFill>
  );
};
