import React from 'react';
import { Composition } from 'remotion';
import { VideoComposition } from './VideoComposition';
import { ThumbEp02, ThumbEp03, ThumbEp04, ThumbPm01 } from './components/Thumbnails';
import briefJson from './data/project-brief.json';
import storyboardJson from './data/storyboard.json';
import transcriptJson from './data/transcript.json';
import type { ProjectBrief, StoryboardData, TranscriptData } from './types';

const brief = briefJson as ProjectBrief;
const storyboard = storyboardJson as StoryboardData;
const transcript = transcriptJson as TranscriptData;

export const RemotionRoot: React.FC = () => {
  const isVertical = brief.format === '9:16';
  const width = isVertical ? 1080 : 1920;
  const height = isVertical ? 1920 : 1080;
  const fps = brief.fps || 30;

  const lastBlockEnd = storyboard.blocks.reduce(
    (max, b) => Math.max(max, b.endSec),
    0
  );
  const totalSec = Math.max(lastBlockEnd, transcript.durationSec, 5);
  const durationInFrames = Math.ceil(totalSec * fps);

  return (
    <>
      <Composition
        id="MainVideo"
        component={VideoComposition}
        durationInFrames={durationInFrames}
        fps={fps}
        width={width}
        height={height}
      />
      <Composition id="ThumbEp04" component={ThumbEp04} durationInFrames={1} fps={30} width={1280} height={720} />
      <Composition id="ThumbEp03" component={ThumbEp03} durationInFrames={1} fps={30} width={1280} height={720} />
      <Composition id="ThumbEp02" component={ThumbEp02} durationInFrames={1} fps={30} width={1280} height={720} />
      <Composition id="ThumbPm01" component={ThumbPm01} durationInFrames={1} fps={30} width={1280} height={720} />
    </>
  );
};
