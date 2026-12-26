import React from 'react';
import { AbsoluteFill, Sequence, useVideoConfig } from 'remotion';
import { BlueprintPhysicsGraphic } from './BlueprintPhysicsGraphic';
import { BrollShot } from './BrollShot';
import { CreativeBackground } from './CreativeBackground';
import { EditorialCutout } from './EditorialCutout';
import { HandInkedScene } from './HandInkedScene';
import { KineticType } from './KineticType';
import { MemeCutaway } from './MemeCutaway';
import { PetMemePopup } from './PetMemePopup';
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

  return (
    <AbsoluteFill>
      {blocks.map((block, idx) => {
        const from = Math.round(block.startSec * fps);
        const durationInFrames = Math.max(1, Math.round((block.endSec - block.startSec) * fps));
        const bgTheme = block.background ?? 'boiling_paper';
        const brollSrc = block.assetId ? manifest.broll[block.assetId] : undefined;
        const memeSrc = block.memeId ? manifest.memes[block.memeId] : undefined;
        const petFile =
          block.petMemeOverlay?.file ??
          (block.petMemeOverlay ? manifest.pets[block.petMemeOverlay.emotion] : undefined);

        return (
          <Sequence key={block.id} from={from} durationInFrames={durationInFrames}>
            {block.type !== 'broll_video' && block.type !== 'meme_cutaway' ? (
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
                prop={block.propPreset ?? 'floating_coffee'}
                framing={block.framing ?? 'full'}
                accentText={block.accentText}
                inkColor={brief.palette.ink}
                accentColor={brief.palette.accent}
              />
            ) : null}

            {block.type === 'motion_graphic_visual' ? (
              <BlueprintPhysicsGraphic
                preset={block.blueprintPreset ?? 'gravity_drop'}
                accentColor={brief.palette.accent}
                accentText={block.accentText}
                brollBg={block.brollBgId ? manifest.broll[block.brollBgId] : undefined}
              />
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

            {block.type === 'meme_cutaway' && memeSrc ? (
              <MemeCutaway src={memeSrc} />
            ) : null}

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
        );
      })}
    </AbsoluteFill>
  );
};
