import React from 'react';
import { Audio, Sequence, staticFile, useVideoConfig } from 'remotion';
import type { StoryboardBlock, WordTimestamp } from '../types';

export interface MusicSegment {
  file: string;
  startSec: number;
  endSec: number;
}

interface AudioMixProps {
  voiceoverFile?: string | null;
  musicSegments: MusicSegment[];
  words: WordTimestamp[];
  blocks: StoryboardBlock[];
}

/**
 * Mezcla automática con ducking + cambios de pista entre actos:
 * - Durante `meme_cutaway` con audio viral -> música en 0 (hard cut)
 * - Con voz activa -> música en 0.11 (-19 dB)
 * - En pausas dramáticas (>0.3s sin voz) -> sube suavemente a 0.34
 */
export const AudioMix: React.FC<AudioMixProps> = ({
  voiceoverFile,
  musicSegments,
  words,
  blocks,
}) => {
  const { fps } = useVideoConfig();

  const memeRanges = blocks
    .filter((b) => b.type === 'meme_cutaway')
    .map((b) => ({ start: b.startSec, end: b.endSec }));

  const isVoiceActive = (sec: number): boolean =>
    words.some((w) => sec >= w.start - 0.08 && sec <= w.end + 0.2);

  return (
    <>
      {voiceoverFile ? <Audio src={staticFile(voiceoverFile)} volume={1} /> : null}

      {musicSegments.map((seg, idx) => {
        const from = Math.round(seg.startSec * fps);
        const durationInFrames = Math.max(1, Math.round((seg.endSec - seg.startSec) * fps));

        return (
          <Sequence key={`${seg.file}-${idx}`} from={from} durationInFrames={durationInFrames}>
            <Audio
              src={staticFile(seg.file)}
              loop
              volume={(localFrame) => {
                const globalSec = (from + localFrame) / fps;
                if (memeRanges.some((r) => globalSec >= r.start && globalSec <= r.end)) {
                  return 0;
                }
                const fadeIn = Math.min(1, localFrame / (fps * 0.6));
                const fadeOut = Math.min(1, (durationInFrames - localFrame) / (fps * 0.6));
                const base = isVoiceActive(globalSec) ? 0.11 : 0.34;
                return base * Math.max(0, Math.min(fadeIn, fadeOut));
              }}
            />
          </Sequence>
        );
      })}
    </>
  );
};
