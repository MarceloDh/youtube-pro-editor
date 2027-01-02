import React from 'react';
import { AbsoluteFill, useVideoConfig } from 'remotion';
import { AudioMix, type MusicSegment } from './components/AudioMix';
import { CleanSubtitles } from './components/CleanSubtitles';
import { FilmGrain } from './components/FilmGrain';
import { SceneRenderer } from './components/SceneRenderer';
import { Scene01_Hook } from './scenes/Scene01_Hook';
import { Scene02_Minute1 } from './scenes/Scene02_Minute1';
import { Scene03_Hour1Physics } from './scenes/Scene03_Hour1Physics';
import { Scene04_Day1Alarm } from './scenes/Scene04_Day1Alarm';
import { Scene05_Week1Society } from './scenes/Scene05_Week1Society';
import { Scene06_SportsAndEnding } from './scenes/Scene06_SportsAndEnding';
import assetsManifestJson from './data/assets-manifest.json';
import episodeConfigJson from './data/episode-config.json';
import briefJson from './data/project-brief.json';
import storyboardJson from './data/storyboard.json';
import transcriptJson from './data/transcript.json';
import type {
  AssetsManifest,
  MusicSilenceRange,
  ProjectBrief,
  StoryboardData,
  TranscriptData,
} from './types';

interface EpisodeConfig {
  episodeId: string;
  durationSec: number;
  actTransitions: number[];
  musicSegments: MusicSegment[];
  musicSilences?: MusicSilenceRange[];
}

const brief = briefJson as ProjectBrief;
const storyboard = storyboardJson as StoryboardData;
const transcript = transcriptJson as TranscriptData;
const manifest = assetsManifestJson as AssetsManifest;
const episodeConfig = episodeConfigJson as EpisodeConfig;

const LEGACY_SCENES = new Set([
  'Scene01_Hook',
  'Scene02_Minute1',
  'Scene03_Hour1Physics',
  'Scene04_Day1Alarm',
  'Scene05_Week1Society',
  'Scene06_SportsAndEnding',
]);

export const VideoComposition: React.FC = () => {
  useVideoConfig();
  const byScene = (name: string) => storyboard.blocks.filter((b) => b.scene === name);
  const customBlocks = storyboard.blocks.filter((b) => !LEGACY_SCENES.has(b.scene));

  return (
    <AbsoluteFill style={{ backgroundColor: brief.palette.bg }}>
      <Scene01_Hook brief={brief} blocks={byScene('Scene01_Hook')} manifest={manifest} />
      <Scene02_Minute1 brief={brief} blocks={byScene('Scene02_Minute1')} manifest={manifest} />
      <Scene03_Hour1Physics brief={brief} blocks={byScene('Scene03_Hour1Physics')} manifest={manifest} />
      <Scene04_Day1Alarm brief={brief} blocks={byScene('Scene04_Day1Alarm')} manifest={manifest} />
      <Scene05_Week1Society brief={brief} blocks={byScene('Scene05_Week1Society')} manifest={manifest} />
      <Scene06_SportsAndEnding brief={brief} blocks={byScene('Scene06_SportsAndEnding')} manifest={manifest} />
      {customBlocks.length > 0 ? (
        <SceneRenderer brief={brief} blocks={customBlocks} manifest={manifest} />
      ) : null}

      {/* Subtítulos limpios adaptativos únicamente si enableSubtitles === true */}
      {brief.enableSubtitles === true ? (
        <CleanSubtitles
          words={transcript.words}
          accentColor={brief.palette.accent}
          blocks={storyboard.blocks}
        />
      ) : null}

      {/* Mezcla de locución (-15 LUFS) + música con ducking suave y silencios dramáticos */}
      <AudioMix
        voiceoverFile={manifest.voiceover}
        musicSegments={episodeConfig.musicSegments}
        musicSilences={episodeConfig.musicSilences}
        channel={brief.channel}
        words={transcript.words}
        blocks={storyboard.blocks}
      />

      {/* Capa global de grano de película (5%) */}
      <FilmGrain opacity={0.05} />
    </AbsoluteFill>
  );
};
