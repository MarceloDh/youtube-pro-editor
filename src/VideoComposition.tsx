import React from 'react';
import { AbsoluteFill, Sequence, useVideoConfig } from 'remotion';
import { AudioMix, type MusicSegment } from './components/AudioMix';
import { CleanSubtitles } from './components/CleanSubtitles';
import { FilmGrain } from './components/FilmGrain';
import { TornPaperTransition } from './components/TornPaperTransition';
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
  ProjectBrief,
  StoryboardData,
  TranscriptData,
} from './types';

interface EpisodeConfig {
  episodeId: string;
  durationSec: number;
  actTransitions: number[];
  musicSegments: MusicSegment[];
}

const brief = briefJson as ProjectBrief;
const storyboard = storyboardJson as StoryboardData;
const transcript = transcriptJson as TranscriptData;
const manifest = assetsManifestJson as AssetsManifest;
const episodeConfig = episodeConfigJson as EpisodeConfig;

export const VideoComposition: React.FC = () => {
  const { fps } = useVideoConfig();
  const byScene = (name: string) => storyboard.blocks.filter((b) => b.scene === name);

  return (
    <AbsoluteFill style={{ backgroundColor: brief.palette.bg }}>
      <Scene01_Hook brief={brief} blocks={byScene('Scene01_Hook')} manifest={manifest} />
      <Scene02_Minute1 brief={brief} blocks={byScene('Scene02_Minute1')} manifest={manifest} />
      <Scene03_Hour1Physics brief={brief} blocks={byScene('Scene03_Hour1Physics')} manifest={manifest} />
      <Scene04_Day1Alarm brief={brief} blocks={byScene('Scene04_Day1Alarm')} manifest={manifest} />
      <Scene05_Week1Society brief={brief} blocks={byScene('Scene05_Week1Society')} manifest={manifest} />
      <Scene06_SportsAndEnding brief={brief} blocks={byScene('Scene06_SportsAndEnding')} manifest={manifest} />

      {/* Transiciones de papel rasgado entre actos con SFX paper_tear */}
      {episodeConfig.actTransitions.map((sec, idx) => (
        <Sequence
          key={`tear-${idx}`}
          from={Math.max(0, Math.round(sec * fps) - 5)}
          durationInFrames={14}
        >
          <TornPaperTransition
            paperColor={brief.palette.bg}
            inkColor={brief.palette.ink}
          />
        </Sequence>
      ))}

      {/* Subtítulos limpios sin caja únicamente en bloques puntuales (showSubtitles: true) */}
      <CleanSubtitles
        words={transcript.words}
        accentColor={brief.palette.accent}
        blocks={storyboard.blocks}
      />

      {/* Mezcla de locución + 6 pistas musicales con ducking automático y silencio en memes */}
      <AudioMix
        voiceoverFile={manifest.voiceover}
        musicSegments={episodeConfig.musicSegments}
        words={transcript.words}
        blocks={storyboard.blocks}
      />

      {/* Capa global de grano de película (6%) */}
      <FilmGrain opacity={0.06} />
    </AbsoluteFill>
  );
};
