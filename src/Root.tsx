import React from 'react';
import { Composition } from 'remotion';
import { VideoComposition } from './VideoComposition';
import {
  ThumbEp02,
  ThumbEp03,
  ThumbEp04,
  ThumbPm01,
  ThumbPm01A,
  ThumbPm01B,
  ThumbPm01C,
  ThumbPm02A,
  ThumbPm02B,
  ThumbPm02C,
  ThumbPm03A,
  ThumbPm03B,
  ThumbPm04A,
  ThumbPm04B,
  ThumbPm05A,
  ThumbPm05B,
  ThumbPm06A,
  ThumbPm06B,
  ThumbPm07A,
  ThumbPm07B,
} from './components/Thumbnails';
import { DarkForestCharacterPreview } from './components/DarkForestCharacters';
import { TimeGiverCharacterPreview } from './components/TimeGiverCharacters';
import { HotelCharacterPreview } from './components/HotelCharacters';
import { TrainCharacterPreview } from './components/TrainCharacters';
import { ShipCharacterPreview } from './components/ShipCharacters';
import { LighthouseCharacterPreview } from './components/LighthouseCharacters';
import { DarkForestReel } from './components/DarkForestReel';
import { TimeGiverReel } from './components/TimeGiverReel';
import { HotelReel } from './components/HotelReel';
import { TrainReel } from './components/TrainReel';
import { ShipReel } from './components/ShipReel';
import { LighthouseReel } from './components/LighthouseReel';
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
      <Composition id="ThumbPm01A" component={ThumbPm01A} durationInFrames={1} fps={30} width={1280} height={720} />
      <Composition id="ThumbPm01B" component={ThumbPm01B} durationInFrames={1} fps={30} width={1280} height={720} />
      <Composition id="ThumbPm01C" component={ThumbPm01C} durationInFrames={1} fps={30} width={1280} height={720} />
      <Composition id="DarkForestCharacterPreview" component={DarkForestCharacterPreview} durationInFrames={60} fps={30} width={1920} height={1080} />
      <Composition id="TimeGiverCharacterPreview" component={TimeGiverCharacterPreview} durationInFrames={60} fps={30} width={1920} height={1080} />
      <Composition id="HotelCharacterPreview" component={HotelCharacterPreview} durationInFrames={60} fps={30} width={1920} height={1080} />
      <Composition id="TrainCharacterPreview" component={TrainCharacterPreview} durationInFrames={60} fps={30} width={1920} height={1080} />
      <Composition id="ShipCharacterPreview" component={ShipCharacterPreview} durationInFrames={60} fps={30} width={1920} height={1080} />
      <Composition id="LighthouseCharacterPreview" component={LighthouseCharacterPreview} durationInFrames={60} fps={30} width={1920} height={1080} />
      <Composition id="ThumbPm02A" component={ThumbPm02A} durationInFrames={1} fps={30} width={1280} height={720} />
      <Composition id="ThumbPm02B" component={ThumbPm02B} durationInFrames={1} fps={30} width={1280} height={720} />
      <Composition id="ThumbPm02C" component={ThumbPm02C} durationInFrames={1} fps={30} width={1280} height={720} />
      <Composition id="DarkForestReel" component={DarkForestReel} durationInFrames={1665} fps={30} width={1080} height={1920} />
      <Composition id="ThumbPm03A" component={ThumbPm03A} durationInFrames={1} fps={30} width={1280} height={720} />
      <Composition id="ThumbPm03B" component={ThumbPm03B} durationInFrames={1} fps={30} width={1280} height={720} />
      <Composition id="TimeGiverReel" component={TimeGiverReel} durationInFrames={1458} fps={30} width={1080} height={1920} />
      <Composition id="ThumbPm04A" component={ThumbPm04A} durationInFrames={1} fps={30} width={1280} height={720} />
      <Composition id="ThumbPm04B" component={ThumbPm04B} durationInFrames={1} fps={30} width={1280} height={720} />
      <Composition id="HotelReel" component={HotelReel} durationInFrames={1779} fps={30} width={1080} height={1920} />
      <Composition id="ThumbPm05A" component={ThumbPm05A} durationInFrames={1} fps={30} width={1280} height={720} />
      <Composition id="ThumbPm05B" component={ThumbPm05B} durationInFrames={1} fps={30} width={1280} height={720} />
      <Composition id="TrainReel" component={TrainReel} durationInFrames={1701} fps={30} width={1080} height={1920} />
      <Composition id="ThumbPm06A" component={ThumbPm06A} durationInFrames={1} fps={30} width={1280} height={720} />
      <Composition id="ThumbPm06B" component={ThumbPm06B} durationInFrames={1} fps={30} width={1280} height={720} />
      <Composition id="ShipReel" component={ShipReel} durationInFrames={1500} fps={30} width={1080} height={1920} />
      <Composition id="ThumbPm07A" component={ThumbPm07A} durationInFrames={1} fps={30} width={1280} height={720} />
      <Composition id="ThumbPm07B" component={ThumbPm07B} durationInFrames={1} fps={30} width={1280} height={720} />
      <Composition id="LighthouseReel" component={LighthouseReel} durationInFrames={1566} fps={30} width={1080} height={1920} />
    </>
  );
};
